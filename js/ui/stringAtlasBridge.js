// @ts-check
import { escapeHtml } from "../core/uiRuntime.js";
import { uiIcon, setIconButtonContent } from "./icons.js";
/**
 * String Atlas Bridge para o App Oud Visualizer (v3.8+)
 * Integra de forma não-invasiva e modular:
 * - Diapasão Global A4 (415–446 Hz + presets 415/432/440/442 Hz)
 * - Modo Estroboscópico (±4¢) + Rastro das últimas 5 notas (Trail) no HUD do afinador
 * - Seletor de Clareza do Braço (Livre / Posição / 1ª Oitava / Espelho Todo)
 * - Gerenciador de Afinações Customizadas Salvas (Scordaturas de 6 ordens)
 * - Feedback global via Toast (toastView.js)
 */

import {
  A4_PRESETS,
  MIN_A4_HZ,
  MAX_A4_HZ,
  STROBE_STORAGE_KEY,
  clampA4Hz,
  loadSavedA4Hz,
  saveA4Hz,
  computeStrobeTelemetry,
  NoteTrailTracker
} from "../core/pitchStabilizer.js";
import {
  NECK_CLARITY_LIST,
  NECK_CLARITY_MODES,
  loadNeckClarityMode,
  saveNeckClarityMode
} from "../core/neckClarity.js";
import {
  loadCustomTunings,
  saveCustomTuning,
  deleteCustomTuning,
  mergeCustomTuningsIntoDb,
  calcFreq440FromAbsQ,
  formatAbsQ24Label
} from "../core/customTunings.js";
import { showToast, showActionToast } from "./toastView.js";
import { createOnboardingController } from "./onboardingView.js";
import { createManualModalController } from "./manualModalView.js";
import { createModalLabController } from "./modalLabView.js";
import { createMotifStudioController } from "./motifStudioView.js";
import { createChordBuilderController } from "./chordBuilderView.js";
import { createMobileSessionGuard } from "../core/mobileAudioGuard.js";
import { createCommandPaletteController } from "./commandPaletteView.js";
import { createEarTrainerController } from "./earTrainerView.js";
import { buildMicrotonalMidiBytes, buildMidiEventsFromEntity, downloadMidiFile } from "../core/midiExporter.js";
import { buildMicrotonalMusicXml, downloadMusicXmlFile } from "../core/musicXmlExporter.js";
import { createStudyCoachController } from "./studyCoachView.js";
import { createMelographController } from "./melographView.js";
import { getActiveStructure } from "../core/modalEngine.js";
import { updateStaffZahfaLive } from "./staffRenderer.js";
import { createLiveNeckFxController } from "./liveNeckFx.js";
import { exportPlateAsPng, exportPlateAsSvg } from "../core/plateExporter.js";
import { loadSnapshots, saveSnapshot, deleteSnapshot, buildFullBackupJson, importFullBackupJson } from "../core/sessionSnapshots.js";
import { getAllStudyLessons, localizeStudyLesson } from "../core/studyGuide.js";
import { syncStateToUrl } from "../core/urlState.js";

/**
 * @typedef {{
 *   getState: () => any,
 *   DB: any,
 *   onA4Changed?: (a4Hz: number) => void,
 *   onClarityChanged?: (mode: string) => void,
 *   onCustomTuningsChanged?: (selectedTuningId?: string) => void
 * }} BridgeDeps
 */

/**
 * Inicializa o conjunto de recursos migrados do String Atlas no DOM do Oud Visualizer.
 * @param {BridgeDeps} deps
 */
export function initStringAtlasBridge(deps) {
  const trail = new NoteTrailTracker(5, 4800);
  let currentA4 = loadSavedA4Hz();
  let currentClarity = loadNeckClarityMode();
  let strobeEnabled = false;

  try {
    strobeEnabled = window.localStorage.getItem(STROBE_STORAGE_KEY) === "1";
  } catch {
    strobeEnabled = false;
  }

  let strobePhase = 0;

  const sessionGuard = createMobileSessionGuard();

  const syncSessionWakeLock = () => {
    const act = deps.getAudioActivity?.() || { drone: false, iqa: false, mic: false };
    const active = Boolean(act.drone || act.iqa || act.mic);
    sessionGuard.requestWakeLockIfNeeded(active);
  };

  if (typeof document !== "undefined" && document.body?.dataset.saSessionGuardBound !== "1") {
    document.body.dataset.saSessionGuardBound = "1";
    const resumeSessionUi = (shouldRearm) => {
      sessionGuard.markResumedNow(performance.now());
      window.setTimeout(() => {
        if (shouldRearm) {
          const act = deps.getAudioActivity?.() || { drone: false, iqa: false, mic: false };
          if (act.drone || act.iqa) {
            deps.onRearmAudio?.();
          }
        }
        syncSessionWakeLock();
        paletteCtrl?.updateAudioTransportDock?.();
        liveFxCtrl?.renderInspectorStrip?.();
        coachCtrl?.renderCoachStrip?.();
        meloCtrl?.renderMelographBar?.();
      }, 120);
    };

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        sessionGuard.releaseWakeLock();
      } else if (document.visibilityState === "visible") {
        resumeSessionUi(false);
      }
    });

    if (typeof window !== "undefined") {
      window.addEventListener("pagehide", () => {
        sessionGuard.releaseWakeLock();
      });
      window.addEventListener("pageshow", (ev) => {
        resumeSessionUi(Boolean(ev && ev.persisted));
      });
    }

    // No iOS/Android o SO pode soltar o Wake Lock após interrupções breves; reativa no próximo toque se houver áudio ativo
    document.addEventListener("pointerdown", () => {
      if (!sessionGuard.isWakeLockActive()) {
        syncSessionWakeLock();
      }
    }, { passive: true });
  }

  /** @type {any} */
  let paletteCtrl = null;
  /** @type {any} */
  let earCtrl = null;
  /** @type {any} */
  let coachCtrl = null;
  /** @type {any} */
  let meloCtrl = null;
  /** @type {any} */
  let liveFxCtrl = null;
  let a4PopoverOpen = false;
  let workflowPopoverOpen = false;
  let studioHubOpen = false;
  let onboardingCtrl = null;
  let manualCtrl = null;
  let modalLabCtrl = null;
  let motifCtrl = null;
  let chordBuilderCtrl = null;
  let controlsDrawerOpen = true;
  /** @type {boolean | null} */
  let staffUserOverride = null;

  const COLORBLIND_MODE_KEY = "oud_colorblind_mode_v1";
  const TEACHER_NAME_KEY = "oud_teacher_name_v1";
  let colorblindMode = (() => {
    try {
      return window.localStorage?.getItem(COLORBLIND_MODE_KEY) === "1";
    } catch {
      return false;
    }
  })();

  function applyColorblindModeToDom() {
    if (typeof document === "undefined" || !document.body) return;
    document.body.dataset.colorblind = colorblindMode ? "1" : "0";
    const btn = document.getElementById("btn-menu-colorblind");
    const en = isEn();
    if (btn) {
      btn.textContent = colorblindMode
        ? (en ? " Colorblind Shapes: ON" : " Formas & Daltonismo: ATIVO")
        : (en ? " Colorblind Shapes: OFF" : " Formas & Daltonismo: OFF");
      btn.classList.toggle("active-toggle", colorblindMode);
    }
  }

  function toggleColorblindMode() {
    colorblindMode = !colorblindMode;
    try {
      window.localStorage?.setItem(COLORBLIND_MODE_KEY, colorblindMode ? "1" : "0");
    } catch {
      // modo privado
    }
    applyColorblindModeToDom();
    deps.onRequestRefresh?.();
    const en = isEn();
    showToast(
      colorblindMode
 ? (en ? "Colorblind mode ON: ■ Root · ◆ Pivot · 1/4 Tone · ● Degree" : "Modo Daltonismo ATIVO: ■ Base · ◆ Apoio · 1/4 Tom · ● Grau")
        : (en ? "Standard neck visuals restored" : "Visual padrão do braço restaurado"),
      { type: "info", icon: "eye", durationMs: 2600 }
    );
  }

  function openTeacherAssignmentModal() {
    if (typeof document === "undefined") return;
    let modal = document.getElementById("sa-teacher-assignment-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sa-teacher-assignment-modal";
      modal.className = "sa-modal-backdrop";
      document.body.appendChild(modal);
    }

    const en = isEn();
    const st = deps.getState?.() || {};
    const lessons = getAllStudyLessons();
    const savedTeacher = (() => {
      try {
        return window.localStorage?.getItem(TEACHER_NAME_KEY) || "";
      } catch {
        return "";
      }
    })();
    const activeLesId = (() => {
      try {
        return window.localStorage?.getItem("oud_study_active_v3") || lessons[0]?.id || "";
      } catch {
        return lessons[0]?.id || "";
      }
    })();

    const lessonOpts = [
      `<option value="">${en ? "Current scale/setup only (no specific lesson)" : "Apenas escala/configuração atual (sem lição específica)"}</option>`,
      ...lessons.map((l) => {
        const loc = localizeStudyLesson(st.lang || "pt", l);
        return `<option value="${l.id}" ${l.id === activeLesId ? "selected" : ""}>#${loc.number} — ${loc.title}</option>`;
      })
    ].join("");

    modal.innerHTML = `
      <div class="sa-modal-card sa-lab-card" role="dialog" aria-modal="true" aria-label="${en ? "Create Teacher Assignment" : "Criar Tarefa do Professor"}">
        <div class="sa-modal-head">
          <h3>${uiIcon("study", { size: 14 })} ${en ? "Create Weekly Assignment Link" : "Criar Link de Tarefa (Professor)"}</h3>
          <button type="button" class="sa-modal-close" id="sa-assign-close" aria-label="${en ? "Close" : "Fechar"}">✕</button>
        </div>
        <p class="sa-onb-text">
          ${en
            ? "Build a single link with the current Oud scale/rhythm, selected lesson, target BPM, and your weekly note. When your student opens it, everything loads automatically."
            : "Gere um link único com a escala/ritmo atuais, a lição escolhida, o BPM alvo e seu recado da semana. Ao abrir, o app do aluno configura tudo automaticamente."}
        </p>

        <div class="sa-assign-form">
          <label class="sa-lab-field">
            <span>${en ? "Study Guide Lesson" : "Lição do Guia de Estudos"}</span>
            <select id="sa-assign-lesson" class="tuner-input-select">${lessonOpts}</select>
          </label>

          <div class="sa-assign-row-2">
            <label class="sa-lab-field">
              <span>${en ? "Teacher Name (optional)" : "Nome do Professor (opcional)"}</span>
              <input type="text" id="sa-assign-teacher" class="sa-coach-note-input" maxlength="60" value="${escapeHtml(savedTeacher)}" placeholder="${en ? "e.g. Prof. Layla" : "Ex.: Prof. Tariq"}" />
            </label>
            <label class="sa-lab-field">
              <span>${en ? "Target BPM" : "BPM Alvo"}</span>
              <input type="number" id="sa-assign-bpm" class="sa-coach-note-input" min="50" max="175" value="${Number(st.bpm) || 90}" />
            </label>
          </div>

          <label class="sa-lab-field">
            <span>${en ? "Weekly Instructions / Note for Student" : "Recado / Orientação da Semana para o Aluno"}</span>
            <textarea id="sa-assign-note" class="sa-coach-note-textarea" rows="3" maxlength="280" placeholder="${en ? "e.g. Practice alternating Risha (↓↑) slowly at 76 BPM, listening carefully to the neutral 3rd." : "Ex.: Pratique a frase 1 com Risha alternada (↓↑) em 76 BPM, cuidando da afinação da terça neutra."}"></textarea>
          </label>

          <div id="sa-assign-preview-box" class="sa-assign-preview" hidden>
            <small>${en ? "Generated assignment link:" : "Link da tarefa pronto para enviar:"}</small>
            <input type="text" id="sa-assign-url-out" class="sa-coach-note-input" readonly />
          </div>

          <div class="sa-modal-actions-end">
            <button type="button" class="sa-pill-btn" id="sa-assign-cancel">${en ? "Close" : "Fechar"}</button>
            <button type="button" class="sa-pill-btn is-active" id="sa-assign-copy">${uiIcon("link", { size: 14 })} ${en ? "Generate & Copy Assignment Link" : "Gerar e Copiar Link da Tarefa"}</button>
          </div>
        </div>
      </div>
    `;

    modal.hidden = false;
    const close = () => { modal.remove(); };
    modal.querySelector("#sa-assign-close")?.addEventListener("click", close);
    modal.querySelector("#sa-assign-cancel")?.addEventListener("click", close);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) close();
    });

    modal.querySelector("#sa-assign-copy")?.addEventListener("click", () => {
      const lesId = /** @type {HTMLSelectElement | null} */ (modal.querySelector("#sa-assign-lesson"))?.value || "";
      const teacher = (/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-assign-teacher"))?.value || "").trim();
      const targetBpm = Number(/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-assign-bpm"))?.value || st.bpm || 90);
      const note = (/** @type {HTMLTextAreaElement | null} */ (modal.querySelector("#sa-assign-note"))?.value || "").trim();

      try {
        if (teacher) window.localStorage?.setItem(TEACHER_NAME_KEY, teacher);
      } catch {
        // ignora
      }

      const shareUrl = syncStateToUrl(st, {
        lessonId: lesId || undefined,
        assignmentNote: note || (en ? "Practice this week's scale and exercise steadily." : "Pratique a escala e o exercício desta semana com calma."),
        assignmentBy: teacher || undefined,
        assignmentBpm: Number.isFinite(targetBpm) ? targetBpm : undefined,
      });

      const prevBox = modal.querySelector("#sa-assign-preview-box");
      const outInp = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-assign-url-out"));
      if (prevBox) prevBox.hidden = false;
      if (outInp) {
        outInp.value = shareUrl;
        outInp.focus();
        outInp.select();
      }

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(shareUrl).then(() => {
          showToast(en ? "Assignment link copied!" : "Link da tarefa copiado! Pronto para enviar ao aluno.", { type: "success", icon: "study", durationMs: 2400 });
        }).catch(() => {
          showToast(en ? "Link generated — copy it from the field above" : "Link gerado — copie no campo acima", { type: "info", icon: "link", durationMs: 2200 });
        });
      } else {
        showToast(en ? "Link generated — copy it from the field above" : "Link gerado — copie no campo acima", { type: "info", icon: "link", durationMs: 2200 });
      }
    });
  }

  const isEn = () => deps.getState?.()?.lang === "en";

  if (deps.DB?.tunings) {
    mergeCustomTuningsIntoDb(deps.DB.tunings);
  }

  if (typeof deps.onA4Changed === "function") {
    deps.onA4Changed(currentA4);
  }

  applyClarityToDom(currentClarity);
  if (typeof deps.onClarityChanged === "function") {
    deps.onClarityChanged(currentClarity);
  }

  /**
   * @param {string} mode
   */
  function applyClarityToDom(mode) {
    if (typeof document !== "undefined" && document.body) {
      document.body.setAttribute("data-neck-clarity", mode);
    }
  }

  /**
   * Monta ou atualiza a barra compacta de Clareza do Braço + Diapasão A4 acima do espelho.
   */

  /**
   * Padrão String Atlas v8.9 — Zero Menus Permanentes Acima do Braço:
   * - Recolhe .command-bar-shell por padrão (abre via  Controles ou clicando no título da escala no palco).
   * - No Modo Livre (FREE), recolhe #staff-stage-box até o usuário clicar em  Pauta ou escolher um Maqam/Lição.
   */
  function syncFocusedStageLayout() {
    if (typeof document === "undefined" || !document.body) return;
    document.body.setAttribute("data-sa-controls-open", "true");

    const cmdShell = document.querySelector(".command-bar-shell");
    if (cmdShell) {
      cmdShell.classList.remove("sa-controls-collapsed");
    }

    const appState = typeof deps?.getState === "function" ? deps.getState() : null;
    const shouldHideStaff = appState
      ? appState.showStaff === false
      : (staffUserOverride !== null ? !staffUserOverride : false);
    document.body.setAttribute("data-sa-staff-hidden", shouldHideStaff ? "true" : "false");

    const btnStaff = document.getElementById("sa-btn-staff-toggle");
    if (btnStaff) {
      btnStaff.classList.toggle("is-active", !shouldHideStaff);
    }
  }

  function toggleControlsDrawer(forceState) {
    controlsDrawerOpen = typeof forceState === "boolean" ? forceState : !controlsDrawerOpen;
    syncFocusedStageLayout();
  }

  /**
   * Injeta o botão compacto " Controles" diretamente em .header-actions (modelo String Atlas v8.9).
   */
  function mountHeaderControlsButton() {
    if (typeof document === "undefined") return;
  }

  function getStageHeaderLabels() {
    const en = isEn();
    const st = deps.getState?.() || {};
    const tuning = deps.DB?.tunings?.find((x) => x.id === st.tuningId) || deps.DB?.tunings?.[0];
    const tuningShort = tuning?.name
      ? String(tuning.name).split("—")[0].split("(")[0].trim().slice(0, 18)
      : "Oud 6c";

    if (currentClarity === NECK_CLARITY_MODES.FREE) {
      return {
        title: en ? "Free Exploration" : "Exploração Livre",
        tuning: tuningShort
      };
    }

    const pools = {
      MAQAM: deps.DB?.maqamat || [],
      JINS: deps.DB?.ajnas || [],
      SCALE: deps.DB?.scales || [],
      CHORD: deps.DB?.chords || [],
      CADENCE: deps.DB?.cadences || []
    };
    const pool = pools[st.mode] || pools.MAQAM;
    const ent = pool.find((x) => x.id === st.entityId) || pool[0];
    const pcs = deps.getPitchClasses24?.() || [];
    const rootName = pcs[((Number(st.rootQ) || 0) % 24 + 24) % 24]?.flat || "C";
    const entName = ent?.name ? String(ent.name).replace(/^\[.*?\]\s*/, "") : "Maqam";
    return {
      title: `${entName} (${rootName})`,
      tuning: tuningShort
    };
  }

  function mountStageClarityBar() {
    if (typeof document === "undefined") return;
    const host =
      document.querySelector(".neck-showcase") ||
      document.querySelector(".fretboard-panel") ||
      document.querySelector("main");
    if (!host) return;

    let bar = document.getElementById("sa-stage-toolbar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "sa-stage-toolbar";
      bar.className = "sa-stage-toolbar";
      host.prepend(bar);
    }

    const en = isEn();
    const clarityButtonsHtml = NECK_CLARITY_LIST.map((item) => {
      const active = item.id === currentClarity ? "is-active" : "";
      const label = en ? item.labelEn : item.labelPt;
      const hint = en ? item.hintEn : item.hintPt;
      return `<button type="button" class="sa-pill-btn ${active}" data-sa-clarity="${item.id}" title="${hint}">${label}</button>`;
    }).join("");

    const a4PresetsHtml = A4_PRESETS.map((hz) => {
      const active = Math.abs(currentA4 - hz) < 0.05 ? "is-active" : "";
      return `<button type="button" class="sa-mini-chip ${active}" data-sa-a4-preset="${hz}">${hz}</button>`;
    }).join("");

    const mixLevels = deps.getMixerLevels?.() || { oud: 1, drone: 1, iqa: 1 };
    const a4Label = `${currentA4.toFixed(1).replace(/\.0$/, "")} Hz`;

    const staffVisible = (typeof deps?.getState === "function" ? deps.getState()?.showStaff !== false : (staffUserOverride !== false));

    bar.innerHTML = `
      <div class="sa-toolbar-group" role="group" aria-label="${en ? "Fingerboard clarity" : "Clareza do braço"}">
        <span class="sa-toolbar-label">${en ? "Clarity" : "Clareza"}</span>
        <div class="sa-segmented">${clarityButtonsHtml}</div>
      </div>

      <div class="sa-toolbar-group sa-studio-hub-wrap">
        <button type="button" id="sa-btn-staff-toggle" class="sa-pill-btn ${staffVisible ? "is-active" : ""}" title="${en ? "Show/Hide 24-TET Staff" : "Exibir/Ocultar Pauta 24-TET"}">
          ${uiIcon("staff", { size: 14 })} ${en ? "Staff" : "Pauta"}
        </button>

        <button type="button" id="sa-btn-studio-hub" class="sa-pill-btn ${studioHubOpen ? "is-active" : ""}" aria-haspopup="true" aria-expanded="${studioHubOpen ? "true" : "false"}" title="${en ? "Practice & creation tools" : "Ferramentas de prática, repertório e exportação"}">
          ${uiIcon("studio", { size: 14 })} ${en ? "Tools" : "Ferramentas"} ▾
        </button>
        <div id="sa-studio-hub-popover" class="sa-studio-hub-popover sa-tools-compact-popover" ${studioHubOpen ? "" : "hidden"}>
          <div class="mobile-sheet-grabber" aria-hidden="true"></div>
          <div class="mobile-sheet-header">
            <strong class="mobile-sheet-title">${uiIcon("studio", { size: 16 })} ${en ? "Studio Tools" : "Ferramentas do Estúdio"}</strong>
            <button type="button" class="mobile-sheet-close" aria-label="${en ? "Close" : "Fechar"}">✕</button>
          </div>
          <div class="sa-a4-popover-title sa-hub-desktop-title">${en ? "Studio Tools" : "Ferramentas do Estúdio"}</div>
          <div class="sa-studio-hub-list">
            <button type="button" id="sa-btn-dulab-studio" class="sa-tool-row-btn">
              <span class="sa-tool-row-head">${uiIcon("dulab", { size: 15 })} <strong>${en ? "Dulab, Sama'i & Motifs" : "Dulab, Sama'i & Motivos"}</strong></span>
              <small>${en ? "Classical repertoire in sections + loop recorder" : "Repertório clássico em seções + gravador"}</small>
            </button>
            <button type="button" id="sa-btn-chord-builder" class="sa-tool-row-btn">
              <span class="sa-tool-row-head">${uiIcon("chords", { size: 15 })} <strong>${en ? "Chord Builder" : "Construtor de Acordes"}</strong></span>
              <small>${en ? "Build, audition, match Maqamat & save chords" : "Monte, ouça, ache Maqamat compatíveis e salve"}</small>
            </button>
            <button type="button" id="sa-btn-modal-lab" class="sa-tool-row-btn">
              <span class="sa-tool-row-head">${uiIcon("lab", { size: 15 })} <strong>${en ? "Modal Lab (Diff & 53-TET)" : "Lab Modal (Diff & 53-TET)"}</strong></span>
              <small>${en ? "Compare scales side by side & build custom scales" : "Comparar escalas, combinar blocos e afinações"}</small>
            </button>
            <button type="button" id="sa-btn-hub-ear" class="sa-tool-row-btn">
              <span class="sa-tool-row-head">${uiIcon("ear", { size: 15 })} <strong>${en ? "Ear Trainer" : "Treino de Ouvido"}</strong></span>
              <small>${en ? "Neutral 3rds, quarter-tones & scale blocks" : "Terças neutras, quartos de tom e blocos"}</small>
            </button>
            <button type="button" id="sa-btn-hub-melo" class="sa-tool-row-btn ${meloCtrl?.isPanelVisible?.() ? "is-active" : ""}">
              <span class="sa-tool-row-head">${uiIcon("melograph", { size: 15 })} <strong>${en ? "Pitch Graph (Melograph)" : "Gráfico de Afinação (Melógrafo)"}</strong></span>
              <small>${meloCtrl?.isPanelVisible?.()
                ? (en ? "Visible above fingerboard — click to hide" : "Visível acima do braço — clique para ocultar")
                : (en ? "Show/hide live pitch curve & cents heatmap" : "Exibir/ocultar curva de intonação ao vivo")}</small>
            </button>
            <button type="button" id="sa-btn-hub-export" class="sa-tool-row-btn">
              <span class="sa-tool-row-head">${uiIcon("export", { size: 15 })} <strong>${en ? "Export & Sessions" : "Exportar & Sessões"}</strong></span>
              <small>${en ? "PNG 2×, SVG, MIDI 24-TET, MusicXML & .json" : "PNG 2×, SVG, MIDI 24-TET, MusicXML & .json"}</small>
            </button>
          </div>
        </div>

        <button type="button" id="sa-btn-palette" class="sa-mini-chip" title="${en ? "Quick Search (K / /)" : "Busca Rápida (K / /)"}">${uiIcon("command", { size: 14 })}K</button>
      </div>
    `;

    // Popover 0 (Afinação & Qarar): botão contextual de Afinações Salvas
    const p0Slot = document.getElementById("popover-0-scordatura-slot");
    if (p0Slot) {
      p0Slot.innerHTML = `<button type="button" id="sa-btn-save-tuning" class="sa-mini-chip" title="${en ? "Save or manage custom Oud tunings" : "Salvar ou gerenciar afinações customizadas"}">${uiIcon("sparkle", { size: 14 })} ${en ? "Saved" : "Salvas"}</button>`;
    }

    // Popover 3 (Ritmo & Áudio): Mixer Independente, Tap Tempo & Diapasão Global A4
    const p3Slot = document.getElementById("popover-3-studio-audio-slot");
    if (p3Slot) {
      p3Slot.innerHTML = `
        <div class="sa-popover-studio-title">
          <span>${uiIcon("sliders", { size: 14 })} ${en ? "Studio Mixer (Oud · Drone · Rhythm · Room)" : "Mixer do Estúdio (Oud · Drone · Ritmo · Sala)"}</span>
          <button type="button" id="sa-btn-popover-tap" class="sa-mini-chip" title="${en ? "Tap Tempo (BPM)" : "Marcar andamento por toque"}">${uiIcon("timer", { size: 14 })} Tap Tempo</button>
        </div>
        <div class="sa-popover-mixer-grid">
          <label><span>Oud</span><input type="range" id="sa-mixer-oud" min="0" max="1.4" step="0.05" value="${Number(mixLevels.oud ?? 1).toFixed(2)}" /></label>
          <label><span>Drone</span><input type="range" id="sa-mixer-drone" min="0" max="1.4" step="0.05" value="${Number(mixLevels.drone ?? 1).toFixed(2)}" /></label>
          <label><span>${en ? "Rhythm" : "Ritmo"}</span><input type="range" id="sa-mixer-iqa" min="0" max="1.4" step="0.05" value="${Number(mixLevels.iqa ?? 1).toFixed(2)}" /></label>
          <label><span>${en ? "Room" : "Sala"}</span><input type="range" id="sa-mixer-room" min="0" max="1.4" step="0.05" value="${Number(mixLevels.room ?? 0.7).toFixed(2)}" /></label>
        </div>

        <div class="sa-popover-studio-title" style="margin-top:4px;">
          <span>${uiIcon("staff", { size: 14 })} ${en ? "Concert Pitch (A4)" : "Diapasão Global (A4)"}</span>
          <strong id="sa-a4-pop-val">${a4Label}</strong>
        </div>
        <div class="sa-a4-presets">${a4PresetsHtml}</div>
        <div class="sa-a4-slider-row">
          <input type="range" id="sa-a4-slider" class="sa-a4-slider" min="${MIN_A4_HZ}" max="${MAX_A4_HZ}" step="0.5" value="${currentA4}" aria-label="A4 Hz" />
        </div>
      `;
    }

    const setStudioHubState = (open) => {
      studioHubOpen = Boolean(open);
      if (studioHubOpen && typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("oud:close-mobile-sheets", { detail: { except: "studio-hub" } }));
      }
      const hPop = document.getElementById("sa-studio-hub-popover");
      const hBtn = document.getElementById("sa-btn-studio-hub");
      const mobToolsBtn = document.getElementById("btn-mob-tools");
      if (hPop) hPop.hidden = !studioHubOpen;
      if (hBtn) {
        hBtn.classList.toggle("is-active", studioHubOpen);
        hBtn.setAttribute("aria-expanded", studioHubOpen ? "true" : "false");
      }
      if (mobToolsBtn) {
        mobToolsBtn.classList.toggle("active-toggle", studioHubOpen);
        mobToolsBtn.setAttribute("aria-expanded", studioHubOpen ? "true" : "false");
      }
      const backdrop = document.getElementById("mobile-sheet-backdrop");
      if (backdrop) {
        const anyHeaderOpen = Boolean(
          document.getElementById("theme-picker-popover")?.classList.contains("open") ||
          document.getElementById("header-menu-popover")?.classList.contains("open")
        );
        backdrop.classList.toggle("open", studioHubOpen || anyHeaderOpen);
      }
    };

    const closeStudioHub = () => setStudioHubState(false);

    bar.querySelector("#sa-btn-studio-hub")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      setStudioHubState(!studioHubOpen);
    });

    if (document.body && document.body.dataset.saMobToolsBound !== "1") {
      document.body.dataset.saMobToolsBound = "1";
      document.getElementById("btn-mob-tools")?.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        setStudioHubState(!studioHubOpen);
      });
      window.addEventListener("oud:close-mobile-sheets", (ev) => {
        const except = /** @type {CustomEvent} */ (ev)?.detail?.except || "";
        if (except !== "studio-hub" && studioHubOpen) {
          setStudioHubState(false);
        }
      });
    }

    bar.querySelector("#sa-btn-chord-builder")?.addEventListener("click", () => {
      closeStudioHub();
      chordBuilderCtrl?.openModal?.();
    });
    bar.querySelector("#sa-btn-hub-ear")?.addEventListener("click", () => {
      closeStudioHub();
      earCtrl?.openModal?.();
    });
    bar.querySelector("#sa-btn-hub-melo")?.addEventListener("click", () => {
      closeStudioHub();
      meloCtrl?.togglePanel ? meloCtrl.togglePanel() : meloCtrl?.toggleRecording?.();
    });
    bar.querySelector("#sa-btn-hub-export")?.addEventListener("click", () => {
      closeStudioHub();
      openExportAndSnapshotsModal();
    });
    bar.querySelector("#sa-btn-hub-scordatura")?.addEventListener("click", () => {
      closeStudioHub();
      openCustomTuningsDrawer();
    });
    bar.querySelector("#sa-btn-hub-mixer")?.addEventListener("click", () => {
      closeStudioHub();
      const trig3 = /** @type {HTMLElement | null} */ (document.querySelector('.cmd-trigger[data-panel="3"]'));
      trig3?.click();
    });
    bar.querySelectorAll("#sa-studio-hub-popover button").forEach((b) => {
      b.addEventListener("click", () => {
        window.setTimeout(closeStudioHub, 0);
      });
    });
    document.getElementById("sa-btn-popover-tap")?.addEventListener("click", () => {
      deps.onTapTempo?.();
    });
    if (document.body && document.body.dataset.saMenuUtilsBound !== "1") {
      document.body.dataset.saMenuUtilsBound = "1";
      document.getElementById("btn-open-chord-builder")?.addEventListener("click", () => {
        chordBuilderCtrl?.openModal?.();
      });
      document.getElementById("btn-menu-diagnostics")?.addEventListener("click", () => {
        openDiagnosticsModal();
      });
      document.getElementById("btn-menu-colorblind")?.addEventListener("click", () => {
        toggleColorblindMode();
      });
      document.getElementById("btn-menu-assignment")?.addEventListener("click", () => {
        const headerDrop = document.getElementById("header-menu-popover");
        const headerBtn = document.getElementById("btn-header-menu");
        if (headerDrop?.classList.contains("open")) {
          headerBtn?.click();
        }
        openTeacherAssignmentModal();
      });
      document.getElementById("btn-menu-manual")?.addEventListener("click", () => {
        const headerDrop = document.getElementById("header-menu-popover");
        const headerBtn = document.getElementById("btn-header-menu");
        if (headerDrop?.classList.contains("open")) {
          headerBtn?.click();
        }
        manualCtrl?.openModal?.();
      });
      document.getElementById("btn-menu-tutorial")?.addEventListener("click", () => {
        const headerDrop = document.getElementById("header-menu-popover");
        const headerBtn = document.getElementById("btn-header-menu");
        if (headerDrop?.classList.contains("open")) {
          headerBtn?.click();
        }
        onboardingCtrl?.open?.(0);
      });
      document.getElementById("btn-menu-shortcuts")?.addEventListener("click", () => {
        paletteCtrl?.openShortcutsModal?.();
      });
      document.getElementById("btn-menu-rearm-audio")?.addEventListener("click", () => {
        deps.onRearmAudio?.();
        syncSessionWakeLock();
        paletteCtrl?.updateAudioTransportDock?.();
      });
    }
    const btnMenuManual = document.getElementById("btn-menu-manual");
    const btnMenuTut = document.getElementById("btn-menu-tutorial");
    const btnMenuDiag = document.getElementById("btn-menu-diagnostics");
    const btnMenuShort = document.getElementById("btn-menu-shortcuts");
    const btnMenuRearm = document.getElementById("btn-menu-rearm-audio");
    if (btnMenuManual) setIconButtonContent(btnMenuManual, "books", en ? " User Manual" : " Manual de Instruções", 14);
    if (btnMenuTut) setIconButtonContent(btnMenuTut, "compass", en ? " How to Use (Tutorial)" : " Como usar o app (Tutorial)", 14);
    if (btnMenuDiag) setIconButtonContent(btnMenuDiag, "diagnostics", en ? " Studio Diagnostics" : " Diagnóstico do Estúdio", 14);
    if (btnMenuShort) setIconButtonContent(btnMenuShort, "keyboard", en ? " Keyboard Shortcuts (?)" : " Atalhos de Teclado (?)", 14);
    if (btnMenuRearm) setIconButtonContent(btnMenuRearm, "refresh", en ? " Re-arm Audio" : " Reativar Áudio", 14);
    applyColorblindModeToDom();
    const btnMenuAssign = document.getElementById("btn-menu-assignment");
    if (btnMenuAssign) {
      setIconButtonContent(btnMenuAssign, "study", en ? " Create Assignment (Teacher)" : " Criar Tarefa (Professor)", 14);
    }

    bar.querySelectorAll("[data-sa-clarity]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-sa-clarity") || NECK_CLARITY_MODES.POSITION;
        currentClarity = saveNeckClarityMode(nextMode);
        applyClarityToDom(currentClarity);
        if (typeof deps.onClarityChanged === "function") {
          deps.onClarityChanged(currentClarity);
        }
        mountStageClarityBar();
        mountTierMicroLegend();
        syncFocusedStageLayout();
        window.setTimeout(syncFreeModeSummary, 25);
        const item = NECK_CLARITY_LIST.find((x) => x.id === currentClarity);
        showToast(
          en
            ? `Clarity: ${item?.labelEn || currentClarity}`
            : `Clareza do braço: ${item?.labelPt || currentClarity}`,
          { type: "info", durationMs: 1800 }
        );
      });
    });

    const commitA4 = (hzValue, silent = false) => {
      currentA4 = saveA4Hz(clampA4Hz(hzValue));
      const slider = /** @type {HTMLInputElement | null} */ (document.getElementById("sa-a4-slider"));
      const hzTxt = `${currentA4.toFixed(1).replace(/\.0$/, "")} Hz`;
      const popVal = document.getElementById("sa-a4-pop-val");
      if (popVal) popVal.textContent = hzTxt;
      liveFxCtrl?.renderInspectorStrip?.();
      if (slider) slider.value = String(currentA4);
      document.querySelectorAll("[data-sa-a4-preset]").forEach((el) => {
        const val = Number(el.getAttribute("data-sa-a4-preset"));
        el.classList.toggle("is-active", Math.abs(currentA4 - val) < 0.05);
      });
      if (typeof deps.onA4Changed === "function") {
        deps.onA4Changed(currentA4);
      }
      if (!silent) {
        showToast(`Diapasão A4 = ${currentA4} Hz`, { type: "success", durationMs: 1800 });
      }
    };

    document.querySelectorAll("[data-sa-a4-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        commitA4(Number(btn.getAttribute("data-sa-a4-preset")));
      });
    });

    const a4Slider = /** @type {HTMLInputElement | null} */ (document.getElementById("sa-a4-slider"));
    if (a4Slider) {
      a4Slider.addEventListener("input", () => commitA4(Number(a4Slider.value), true));
      a4Slider.addEventListener("change", () => commitA4(Number(a4Slider.value), false));
    }

    const bindMix = (id, key) => {
      const inp = /** @type {HTMLInputElement | null} */ (document.getElementById(id));
      inp?.addEventListener("input", () => {
        deps.onMixerChange?.({ [key]: parseFloat(inp.value) });
      });
    };
    bindMix("sa-mixer-oud", "oud");
    bindMix("sa-mixer-drone", "drone");
    bindMix("sa-mixer-iqa", "iqa");
    bindMix("sa-mixer-room", "room");

    const btnDulab = document.getElementById("sa-btn-dulab-studio");
    if (btnDulab) {
      btnDulab.addEventListener("click", () => motifCtrl?.openModal?.("dulab"));
    }
    const btnModalLab = document.getElementById("sa-btn-modal-lab");
    if (btnModalLab) {
      btnModalLab.addEventListener("click", () => modalLabCtrl?.openModal?.());
    }
    const btnSaveTuning = document.getElementById("sa-btn-save-tuning");
    if (btnSaveTuning) {
      btnSaveTuning.addEventListener("click", openCustomTuningsDrawer);
    }
    const btnStaffToggle = document.getElementById("sa-btn-staff-toggle");
    if (btnStaffToggle) {
      btnStaffToggle.addEventListener("click", () => {
        const curState = typeof deps?.getState === "function" ? deps.getState() : null;
        const currentlyVisible = curState
          ? curState.showStaff !== false
          : document.body?.getAttribute("data-sa-staff-hidden") !== "true";
        const nextVisible = !currentlyVisible;
        staffUserOverride = nextVisible;
        if (typeof deps?.onSetStaffVisible === "function") {
          deps.onSetStaffVisible(nextVisible);
        }
        syncFocusedStageLayout();
        showToast(
          nextVisible
            ? (isEn() ? "Sheet music visible" : "Partitura visível")
            : (isEn() ? "Sheet music hidden" : "Partitura oculta"),
          { type: "info", durationMs: 1500 }
        );
      });
    }
    const btnPalette = document.getElementById("sa-btn-palette");
    if (btnPalette) {
      btnPalette.addEventListener("click", () => paletteCtrl?.openPalette());
    }
  }

  /**
   * Injeta a faixa de Estrobo (±4¢) e Rastro de Notas (Trail) dentro do #live-tuner-bar.
   */
  function ensureTunerAddonBar() {
    if (typeof document === "undefined") return null;
    const tunerBar = document.getElementById("live-tuner-bar");
    if (!tunerBar) return null;

    let addon = document.getElementById("sa-tuner-addon");
    if (!addon) {
      addon = document.createElement("div");
      addon.id = "sa-tuner-addon";
      addon.className = "sa-tuner-addon";
      tunerBar.appendChild(addon);
    }

    const en = isEn();
    if (!addon.dataset.mounted) {
      addon.dataset.mounted = "1";
      addon.innerHTML = `
        <div class="sa-strobe-row">
          <button type="button" id="sa-btn-strobe-toggle" class="sa-mini-chip ${strobeEnabled ? "is-active" : ""}">
            ◎ ${en ? "Fine Tuning ±4¢" : "Precisão Fina (±4¢)"}
          </button>
          <div id="sa-strobe-track" class="sa-strobe-track ${strobeEnabled ? "" : "is-hidden"}" aria-hidden="true">
            <div id="sa-strobe-bands" class="sa-strobe-bands"></div>
            <span id="sa-strobe-status" class="sa-strobe-status">±4¢</span>
          </div>
          <div id="sa-note-trail" class="sa-note-trail" aria-label="${en ? "Recent notes trail" : "Rastro de notas recentes"}"></div>
        </div>
      `;

      const toggleBtn = document.getElementById("sa-btn-strobe-toggle");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          strobeEnabled = !strobeEnabled;
          try {
            window.localStorage.setItem(STROBE_STORAGE_KEY, strobeEnabled ? "1" : "0");
          } catch {
            // ignore
          }
          toggleBtn.classList.toggle("is-active", strobeEnabled);
          document.getElementById("sa-strobe-track")?.classList.toggle("is-hidden", !strobeEnabled);
          showToast(
            strobeEnabled
              ? (isEn() ? "Strobe mode (±4¢) enabled" : "Modo Estrobo (±4¢) ativado")
              : (isEn() ? "Strobe mode disabled" : "Modo Estrobo desativado"),
            { type: "info", durationMs: 1600 }
          );
        });
      }
    }
    return addon;
  }

  /**
   * Atualiza o Estrobo (±4¢) e o Rastro de Notas a cada frame de detecção do pitchEngine.js.
   * @param {any} detection
   */
  function updateLiveTelemetry(detection) {
    ensureTunerAddonBar();

    const track = document.getElementById("sa-strobe-track");
    const bands = document.getElementById("sa-strobe-bands");
    const statusEl = document.getElementById("sa-strobe-status");
    const trailEl = document.getElementById("sa-note-trail");

    if (!detection || !detection.active) {
      if (track) track.classList.remove("is-locked", "is-drifting");
      if (statusEl) statusEl.textContent = "±4¢";
      renderTrailChips(trailEl, trail.getAll());
      return;
    }

    const cents = Number.isFinite(detection.centsOff)
      ? detection.centsOff
      : (Number.isFinite(detection.cents) ? detection.cents : 0);

    const strobe = detection.strobe || computeStrobeTelemetry(cents);

    if (strobeEnabled && track && bands && statusEl) {
      track.classList.toggle("is-locked", strobe.locked);
      track.classList.toggle("is-drifting", !strobe.locked);
      if (!strobe.locked) {
        strobePhase = (strobePhase + strobe.driftDirection * (2 + strobe.bandSpeed * 12) + 360) % 360;
        bands.style.backgroundPosition = `${strobePhase.toFixed(1)}px 0`;
        statusEl.textContent = strobe.driftDirection > 0 ? "♯ +" : "♭ −";
      } else {
        statusEl.textContent = isEn() ? "LOCKED ±4¢" : "TRAVADO ±4¢";
      }
    }

    if (detection.status === "IN_TUNE" || detection.status === "CLOSE") {
      const label = detection.noteName || detection.courseLabel || "—";
      const key = `${label}_${detection.absQ ?? ""}`;
      trail.push({
        key,
        label,
        cents: Math.round(cents),
        status: detection.status,
        absQ: detection.absQ ?? null
      });
    }

    renderTrailChips(trailEl, trail.getAll());
    coachCtrl?.onLiveDetection?.(detection);
    meloCtrl?.onLiveDetection?.(detection);
    earCtrl?.onLiveDetection?.(detection);
  }

  /**
   * @param {HTMLElement | null} container
   * @param {{ label: string, cents: number, status: string }[]} items
   */
  function renderTrailChips(container, items) {
    if (!container) return;
    if (!items.length) {
      container.innerHTML = "";
      return;
    }
    container.innerHTML = items
      .map((item, idx) => {
        const opacity = Math.max(0.35, 1 - idx * 0.16).toFixed(2);
        const signed = item.cents > 0 ? `+${item.cents}¢` : `${item.cents}¢`;
        return `<span class="sa-trail-chip sa-trail-chip--${item.status.toLowerCase()}" style="opacity:${opacity}">${item.label} <small>${signed}</small></span>`;
      })
      .join("");
  }

  /**
   * Abre o modal leve de gerenciamento de Afinações Customizadas (6 ordens).
   */

  function buildCurrentPlateMeta() {
    const lbl = getStageHeaderLabels();
    const st = deps.getState?.() || {};
    const tradMap = { damascus: "Damasco", cairo: "Cairo / Bagdá", istanbul: "Istambul" };
    const tradName = tradMap[st.tradition] || st.tradition || "Damasco";
    return {
      title: lbl.title,
      subtitle: `${lbl.tuning} · A4 = ${currentA4} Hz · ${tradName}`,
      footerNote: `App Oud Visualizer · ${new Date().toLocaleDateString(isEn() ? "en-US" : "pt-BR")}`,
      isLight: st.theme === "light"
    };
  }

  async function triggerExportPng() {
    try {
      const fname = await exportPlateAsPng(buildCurrentPlateMeta(), 2);
      showToast(isEn() ? `PNG exported: ${fname}` : `Prancha PNG (2×) salva: ${fname}`, { type: "success", icon: "camera" });
    } catch (err) {
      showToast(String(err?.message || err), { type: "error" });
    }
  }

  function triggerExportSvg() {
    try {
      const fname = exportPlateAsSvg(buildCurrentPlateMeta());
      showToast(isEn() ? `SVG exported: ${fname}` : `Prancha SVG salva: ${fname}`, { type: "success", icon: "regions" });
    } catch (err) {
      showToast(String(err?.message || err), { type: "error" });
    }
  }

  async function openStudioDiagnosticsModal() {
    if (typeof document === "undefined") return;
    document.getElementById("sa-diagnostics-modal")?.remove();
    const en = isEn();

    const modal = document.createElement("div");
    modal.id = "sa-diagnostics-modal";
    modal.className = "sa-modal-backdrop";
    modal.innerHTML = `
      <div class="sa-modal-card sa-diag-card" role="dialog" aria-modal="true" aria-label="${en ? "Studio Diagnostics" : "Diagnóstico do Estúdio"}">
        <div class="sa-modal-header">
          <h3>${uiIcon("diagnostics", { size: 14 })} ${en ? "Studio Diagnostics" : "Diagnóstico do Estúdio"}</h3>
          <button type="button" class="sa-modal-close" id="sa-diag-close" aria-label="${en ? "Close" : "Fechar"}">✕</button>
        </div>
        <div class="sa-modal-body" id="sa-diag-body">
          <p class="sa-empty-hint">${en ? "Collecting local telemetry..." : "Coletando telemetria local..."}</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    modal.querySelector("#sa-diag-close")?.addEventListener("click", closeModal);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) closeModal();
    });

    const renderData = async () => {
      const body = modal.querySelector("#sa-diag-body");
      if (!body) return;
      const report = typeof deps.collectDiagnostics === "function"
        ? await deps.collectDiagnostics()
        : null;
      if (!report) {
        body.innerHTML = `<p class="sa-empty-hint">${en ? "Diagnostics provider unavailable." : "Coletor de diagnóstico indisponível."}</p>`;
        return;
      }

      const latStr = report.audio.baseLatencyMs !== null
        ? `${report.audio.baseLatencyMs} ms${report.audio.outputLatencyMs !== null ? ` / out ${report.audio.outputLatencyMs} ms` : ""}`
        : (en ? "N/A (starts on first sound)" : "N/D (inicia ao tocar)");
      const srStr = report.audio.sampleRate ? `${report.audio.sampleRate} Hz` : "—";
      const cachesStr = report.pwa.cacheKeys.length ? report.pwa.cacheKeys.join(", ") : (en ? "None" : "Nenhum");
      const fb = report.frameBudget;

      body.innerHTML = `
        <div class="sa-diag-grid">
          <div class="sa-diag-box">
            <h4>${uiIcon("volume", { size: 14 })} ${en ? "Web Audio Engine" : "Motor Web Audio"}</h4>
            <dl class="sa-diag-list">
              <dt>AudioContext</dt><dd>${report.audio.state}</dd>
              <dt>${en ? "Sample Rate" : "Taxa Amostragem"}</dt><dd>${srStr}</dd>
              <dt>${en ? "Latency" : "Latência"}</dt><dd>${latStr}</dd>
              <dt>A4 / Timbre</dt><dd>${report.audio.a4Hz} Hz · ${report.audio.timbreProfile}</dd>
              <dt>${en ? "Active" : "Ativos"}</dt><dd>Mic: ${report.audio.pitchListening ? "ON" : "OFF"} · Drone: ${report.audio.droneActive ? "ON" : "OFF"} · Iqa': ${report.audio.iqaActive ? "ON" : "OFF"}</dd>
            </dl>
          </div>
          <div class="sa-diag-box">
            <h4>${uiIcon("bolt", { size: 14 })} ${en ? "Render Budget (rAF)" : "Orçamento de Quadro (rAF)"}</h4>
            <dl class="sa-diag-list">
              <dt>${en ? "Live Frames" : "Quadros YIN"}</dt><dd>${fb.totalRecorded} (${fb.samples} ${en ? "window" : "janela"})</dd>
              <dt>${en ? "Avg / Peak" : "Média / Pico"}</dt><dd>${fb.avgMs} ms / ${fb.maxMs} ms</dd>
              <dt>${en ? "Over 16.7ms" : "Acima 16.7ms"}</dt><dd>${fb.overBudgetTotal}</dd>
              <dt>Viewport</dt><dd>${report.viewport}</dd>
            </dl>
          </div>
          <div class="sa-diag-box">
            <h4>${uiIcon("packageBox", { size: 14 })} ${en ? "PWA & Offline Cache" : "PWA & Cache Offline"}</h4>
            <dl class="sa-diag-list">
              <dt>${en ? "Network" : "Rede"}</dt><dd>${report.online ? "Online" : "Offline"}</dd>
              <dt>Service Worker</dt><dd>${report.pwa.swStatus}${report.pwa.swScript ? ` (${report.pwa.swScript})` : ""}</dd>
              <dt>Caches</dt><dd class="sa-diag-mono">${cachesStr}</dd>
            </dl>
          </div>
          <div class="sa-diag-box">
            <h4>${uiIcon("save", { size: 14 })} localStorage</h4>
            <dl class="sa-diag-list">
              <dt>${en ? "App Keys" : "Chaves do App"}</dt><dd>${report.storage.oudKeys} / ${report.storage.totalKeys}</dd>
              <dt>${en ? "App Usage" : "Uso do App"}</dt><dd>${report.storage.oudBytesLabel} (total ${report.storage.totalBytesLabel})</dd>
            </dl>
          </div>
        </div>
        <div class="sa-diag-actions">
          <button type="button" class="sa-pill-btn" id="sa-diag-refresh">${uiIcon("refresh", { size: 14 })} ${en ? "Refresh" : "Atualizar"}</button>
          <button type="button" class="sa-pill-btn is-active" id="sa-diag-copy">${uiIcon("clipboard", { size: 14 })} ${en ? "Copy JSON Report" : "Copiar Relatório JSON"}</button>
        </div>
      `;

      body.querySelector("#sa-diag-refresh")?.addEventListener("click", () => { renderData(); });
      body.querySelector("#sa-diag-copy")?.addEventListener("click", () => {
        const json = JSON.stringify(report, null, 2);
        navigator.clipboard?.writeText?.(json).catch(() => {});
        showToast(en ? "Diagnostics JSON copied" : "Relatório de diagnóstico copiado", { type: "success", icon: "clipboard", durationMs: 1800 });
      });
    };

    await renderData();
  }

  function triggerExportMusicXml() {
    const st = deps.getState?.() || {};
    let list = deps.DB?.maqamat || [];
    if (st.mode === "JINS") list = deps.DB?.ajnas || [];
    else if (st.mode === "SCALE") list = deps.DB?.scales || [];
    else if (st.mode === "CHORD") list = deps.DB?.chords || [];
    const entity = list.find((x) => x.id === st.entityId) || list[0];
    if (!entity) return;
    const events = buildMidiEventsFromEntity(entity, {
      rootQ: st.rootQ || 0,
      direction: st.direction || "ASC",
      useSayr: false,
      sayrPhraseIndex: 0
    });
    const xml = buildMicrotonalMusicXml(events, {
      title: `${entity.name || entity.id} (24-TET)`,
      bpm: st.bpm || 92
    });
    downloadMusicXmlFile(xml, `${entity.id || "oud-24tet"}.musicxml`);
    showToast(
      isEn() ? "24-TET MusicXML exported (.musicxml)" : "Partitura 24-TET exportada (.musicxml)!",
      { type: "success", icon: "staff", durationMs: 2000 }
    );
  }

  function triggerExportMidi(useSayr = false) {
    const st = deps.getState?.() || {};
    let list = deps.DB?.maqamat || [];
    if (st.mode === "JINS") list = deps.DB?.ajnas || [];
    else if (st.mode === "SCALE") list = deps.DB?.scales || [];
    else if (st.mode === "CHORD") list = deps.DB?.chords || [];
    const entity = list.find((x) => x.id === st.entityId) || list[0];
    if (!entity) return;
    const events = buildMidiEventsFromEntity(entity, {
      rootQ: st.rootQ || 0,
      direction: st.direction || "ASC",
      useSayr,
      sayrPhraseIndex: st.sayrPhraseIndex || 0
    });
    const bytes = buildMicrotonalMidiBytes(events, {
      bpm: st.bpm || 92,
      trackName: `${entity.name || entity.id}${useSayr ? " Sayr" : ""}`
    });
    const suffix = useSayr ? "-sayr" : "-scale";
    downloadMidiFile(bytes, `${entity.id || "oud-24tet"}${suffix}.mid`);
    showToast(
      isEn() ? "24-TET microtonal MIDI downloaded (.mid)" : "MIDI Microtonal 24-TET exportado (.mid)!",
      { type: "success", icon: "chords", durationMs: 2000 }
    );
  }

  function openExportAndSnapshotsModal() {
    if (typeof document === "undefined") return;
    let modal = document.getElementById("sa-export-snapshots-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sa-export-snapshots-modal";
      modal.className = "sa-modal-backdrop";
      document.body.appendChild(modal);
    }

    const renderBody = () => {
      const en = isEn();
      const lbl = getStageHeaderLabels();
      const snaps = loadSnapshots();

      const snapsHtml = snaps.length
        ? snaps
            .map(
              (s) => `
          <div class="sa-saved-tuning-row">
            <div>
              <strong>${s.name}</strong>
              <div class="sa-saved-tuning-sub">${s.state.mode} · A4 ${s.a4Hz} Hz · ${s.state.bpm} BPM</div>
            </div>
            <div class="sa-saved-tuning-actions">
              <button type="button" class="sa-mini-chip" data-sa-load-snap="${s.id}">${en ? "Load" : "Carregar"}</button>
              <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-del-snap="${s.id}">✕</button>
            </div>
          </div>`
            )
            .join("")
        : `<p class="sa-empty-hint">${en ? "No saved session snapshots yet." : "Nenhum snapshot de sessão salvo ainda."}</p>`;

      modal.innerHTML = `
        <div class="sa-modal-card" role="dialog" aria-modal="true" aria-label="${en ? "Editorial Plates & Session Snapshots" : "Pranchas Didáticas & Snapshots de Sessão"}">
          <div class="sa-modal-header">
            <h3>${uiIcon("camera", { size: 14 })} ${en ? "Editorial Plates & Session Snapshots" : "Pranchas Didáticas & Snapshots de Sessão"}</h3>
            <button type="button" id="sa-close-export-modal" class="sa-mini-chip">✕</button>
          </div>

          <div class="sa-modal-section">
            <div class="sa-toolbar-label">${en ? "Export Fingerboard Plate" : "Exportar Prancha do Braço"} · ${lbl.title}</div>
            <div class="sa-export-btn-row">
              <button type="button" id="sa-do-export-png" class="sa-pill-btn is-active">${uiIcon("image", { size: 14 })} ${en ? "Download PNG (2× Retina)" : "Baixar PNG (2× Retina)"}</button>
              <button type="button" id="sa-do-export-svg" class="sa-pill-btn">${uiIcon("regions", { size: 14 })} ${en ? "Download Vector SVG" : "Baixar SVG Vetorial"}</button>
              <button type="button" id="sa-do-export-midi-scale" class="sa-pill-btn">${uiIcon("chords", { size: 14 })} ${en ? "MIDI 24-TET (Scale)" : "MIDI 24-TET (Escala)"}</button>
              <button type="button" id="sa-do-export-midi-sayr" class="sa-pill-btn">${uiIcon("staff", { size: 14 })} ${en ? "MIDI 24-TET (Sayr)" : "MIDI 24-TET (Sayr)"}</button>
              <button type="button" id="sa-do-export-musicxml" class="sa-pill-btn">${uiIcon("file", { size: 14 })} ${en ? "MusicXML 24-TET" : "MusicXML 24-TET"}</button>
            </div>
          </div>

          <div class="sa-modal-section">
            <div class="sa-toolbar-label">${en ? "Session Snapshots" : "Snapshots da Sessão Atual"}</div>
            <div class="sa-snap-create-row">
              <input type="text" id="sa-new-snap-name" placeholder="${en ? "e.g. Hijaz D · Aleppo Practice" : "ex.: Hijaz D · Estudo Alepo"}" maxlength="64" />
              <button type="button" id="sa-btn-save-snap" class="sa-pill-btn is-active">＋ ${en ? "Save" : "Salvar"}</button>
            </div>
            <div class="sa-saved-tuning-list">${snapsHtml}</div>
          </div>

          <div class="sa-modal-section">
            <div class="sa-toolbar-label">${en ? "Full Studio Backup (.json)" : "Backup Completo do Estúdio (.json)"}</div>
            <div class="sa-export-btn-row">
              <button type="button" id="sa-btn-backup-json" class="sa-pill-btn">${uiIcon("download", { size: 14 })} ${en ? "Export Backup .json" : "Exportar Backup .json"}</button>
              <label class="sa-pill-btn sa-file-label">
                ${uiIcon("upload", { size: 14 })} ${en ? "Import .json" : "Importar .json"}
                <input type="file" id="sa-input-import-json" accept="application/json,.json" hidden />
              </label>
            </div>
          </div>
        </div>
      `;

      modal.querySelector("#sa-close-export-modal")?.addEventListener("click", () => modal.remove());
      modal.addEventListener("click", (ev) => {
        if (ev.target === modal) modal.remove();
      });

      modal.querySelector("#sa-do-export-png")?.addEventListener("click", triggerExportPng);
      modal.querySelector("#sa-do-export-svg")?.addEventListener("click", triggerExportSvg);
      modal.querySelector("#sa-do-export-midi-scale")?.addEventListener("click", () => triggerExportMidi(false));
      modal.querySelector("#sa-do-export-midi-sayr")?.addEventListener("click", () => triggerExportMidi(true));
      modal.querySelector("#sa-do-export-musicxml")?.addEventListener("click", triggerExportMusicXml);

      modal.querySelector("#sa-btn-save-snap")?.addEventListener("click", () => {
        const inp = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-new-snap-name"));
        const name = (inp?.value || "").trim() || lbl.title;
        saveSnapshot({
          name,
          state: deps.getState?.() || {},
          a4Hz: currentA4,
          clarityMode: currentClarity
        });
        showToast(en ? `Snapshot saved: ${name}` : `Snapshot salvo: ${name}`, { type: "success", icon: "save" });
        renderBody();
      });

      modal.querySelectorAll("[data-sa-load-snap]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-sa-load-snap");
          const snap = loadSnapshots().find((x) => x.id === id);
          if (!snap) return;
          currentA4 = saveA4Hz(clampA4Hz(snap.a4Hz));
          deps.onA4Changed?.(currentA4);
          setClarityProgrammatically(snap.clarityMode || NECK_CLARITY_MODES.POSITION);
          deps.onRestoreSnapshotState?.(snap.state);
          showToast(en ? `Loaded: ${snap.name}` : `Sessão carregada: ${snap.name}`, { type: "success", icon: "sparkle" });
          modal.remove();
        });
      });

      modal.querySelectorAll("[data-sa-del-snap]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-sa-del-snap") || "";
          deleteSnapshot(id);
          showToast(en ? "Snapshot deleted" : "Snapshot removido", { type: "info" });
          renderBody();
        });
      });

      modal.querySelector("#sa-btn-backup-json")?.addEventListener("click", () => {
        const json = buildFullBackupJson();
        const blob = new Blob([json], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `oud-visualizer-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast(en ? "Backup JSON exported" : "Backup .json exportado!", { type: "success", icon: "" });
      });

      modal.querySelector("#sa-input-import-json")?.addEventListener("change", async (ev) => {
        const file = /** @type {HTMLInputElement} */ (ev.target).files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          const res = importFullBackupJson(text);
          if (deps.DB?.tunings) mergeCustomTuningsIntoDb(deps.DB.tunings);
          deps.onCustomTuningsChanged?.();
          showToast(
            en
              ? `Imported ${res.snapshotsImported} snapshots & ${res.tuningsImported} tunings`
              : `Importados: ${res.snapshotsImported} snapshots e ${res.tuningsImported} afinações`,
            { type: "success", icon: "" }
          );
          renderBody();
        } catch {
          showToast(en ? "Invalid JSON backup file" : "Arquivo JSON inválido", { type: "error" });
        }
      });
    };

    renderBody();
  }

  function openCustomTuningsDrawer() {
    if (typeof document === "undefined") return;
    let modal = document.getElementById("sa-custom-tunings-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sa-custom-tunings-modal";
      modal.className = "sa-modal-backdrop";
      document.body.appendChild(modal);
    }

    const state = deps.getState?.() || {};
    const activeTuning =
      deps.DB?.tunings?.find((t) => t.id === state.tuningId) || deps.DB?.tunings?.[0];
    const baseCourses = activeTuning?.courses || [
      { course: 1, label: "C4", open_q: 96, freq_hz: 261.63 },
      { course: 2, label: "G3", open_q: 82, freq_hz: 196.0 },
      { course: 3, label: "D3", open_q: 68, freq_hz: 146.83 },
      { course: 4, label: "A2", open_q: 54, freq_hz: 110.0 },
      { course: 5, label: "F2", open_q: 44, freq_hz: 87.31 },
      { course: 6, label: "C2", open_q: 34, freq_hz: 65.41 }
    ];

    const renderModalBody = () => {
      const en = isEn();
      const saved = loadCustomTunings();

      const savedListHtml = saved.length
        ? saved
            .map(
              (t) => `
          <div class="sa-saved-tuning-row">
            <div>
              <strong>${t.name}</strong>
              <div class="sa-saved-tuning-sub">${t.courses.map((c) => c.label).join(" – ")}</div>
            </div>
            <div class="sa-saved-tuning-actions">
              <button type="button" class="sa-mini-chip" data-sa-apply-tuning="${t.id}">${en ? "Apply" : "Aplicar"}</button>
              <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-del-tuning="${t.id}">✕</button>
            </div>
          </div>`
            )
            .join("")
        : `<p class="sa-empty-hint">${en ? "No custom tunings saved yet." : "Nenhuma afinação customizada salva ainda."}</p>`;

      const courseInputsHtml = baseCourses
        .map(
          (c, idx) => `
        <label class="sa-course-edit-cell">
          <span>${idx + 1}ª ${en ? "Course" : "Ordem"}</span>
          <input type="number" min="24" max="144" step="1" data-sa-course-q="${idx}" value="${c.open_q}" />
          <small data-sa-course-lbl="${idx}">${c.label}</small>
        </label>`
        )
        .join("");

      modal.innerHTML = `
        <div class="sa-modal-card" role="dialog" aria-modal="true" aria-label="${en ? "Saved Oud Tunings" : "Afinações Salvas do Oud"}">
          <div class="sa-modal-header">
            <h3>${uiIcon("sparkle", { size: 14 })} ${en ? "Custom Oud Tunings (6 Courses · 24-TET)" : "Afinações Customizadas do Oud (6 Ordens · 24-TET)"}</h3>
            <button type="button" id="sa-close-tunings-modal" class="sa-mini-chip">✕</button>
          </div>
          <div class="sa-modal-section">
            <label class="sa-field-label">
              <span>${en ? "Tuning Name" : "Nome da Afinação"}</span>
              <input type="text" id="sa-new-tuning-name" placeholder="${en ? "e.g. Aleppo Low B / C-F-A-d-g-c" : "ex.: Alepo Grave B / C-F-A-d-g-c"}" maxlength="60" />
            </label>
            <div class="sa-course-edit-grid">${courseInputsHtml}</div>
            <button type="button" id="sa-btn-create-tuning" class="sa-pill-btn is-active">
              ＋ ${en ? "Save Custom Tuning" : "Salvar Afinação Customizada"}
            </button>
          </div>
          <div class="sa-modal-section">
            <h4>${en ? "Saved Library" : "Biblioteca Salva"}</h4>
            <div class="sa-saved-tuning-list">${savedListHtml}</div>
          </div>
        </div>
      `;

      modal.querySelector("#sa-close-tunings-modal")?.addEventListener("click", () => {
        modal.remove();
      });

      modal.addEventListener("click", (ev) => {
        if (ev.target === modal) modal.remove();
      });

      modal.querySelectorAll("[data-sa-course-q]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const idx = inp.getAttribute("data-sa-course-q");
          const q = Number(/** @type {HTMLInputElement} */ (inp).value);
          const lbl = modal.querySelector(`[data-sa-course-lbl="${idx}"]`);
          if (lbl && Number.isFinite(q)) {
            lbl.textContent = formatAbsQ24Label(q);
          }
        });
      });

      modal.querySelector("#sa-btn-create-tuning")?.addEventListener("click", () => {
        const nameInput = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-new-tuning-name"));
        const name = (nameInput?.value || "").trim();
        if (!name) {
          showToast(en ? "Enter a name for the tuning." : "Informe um nome para a afinação.", { type: "warn" });
          return;
        }
        const courses = Array.from(modal.querySelectorAll("[data-sa-course-q]")).map((el, idx) => {
          const openQ = Math.round(Number(/** @type {HTMLInputElement} */ (el).value));
          return {
            course: idx + 1,
            open_q: openQ,
            label: formatAbsQ24Label(openQ),
            freq_hz: calcFreq440FromAbsQ(openQ)
          };
        });

        const created = saveCustomTuning({ name, courses, tradition: state.tradition || "damascus" });
        if (deps.DB?.tunings) mergeCustomTuningsIntoDb(deps.DB.tunings);
        if (typeof deps.onCustomTuningsChanged === "function") {
          deps.onCustomTuningsChanged(created.id);
        }
        showToast(en ? `Saved: ${created.name}` : `Afinação salva: ${created.name}`, { type: "success" });
        renderModalBody();
      });

      modal.querySelectorAll("[data-sa-apply-tuning]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-sa-apply-tuning") || "";
          if (deps.DB?.tunings) mergeCustomTuningsIntoDb(deps.DB.tunings);
          if (typeof deps.onCustomTuningsChanged === "function") {
            deps.onCustomTuningsChanged(id);
          }
          showToast(en ? "Custom tuning applied" : "Afinação customizada aplicada", { type: "success" });
          modal.remove();
        });
      });

      modal.querySelectorAll("[data-sa-del-tuning]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-sa-del-tuning") || "";
          deleteCustomTuning(id);
          if (deps.DB?.tunings) mergeCustomTuningsIntoDb(deps.DB.tunings);
          if (typeof deps.onCustomTuningsChanged === "function") {
            deps.onCustomTuningsChanged();
          }
          showToast(en ? "Tuning deleted" : "Afinação removida", { type: "info" });
          renderModalBody();
        });
      });
    };

    renderModalBody();
  }

  /**
   * Monta uma micro-legenda contextual das 3 camadas visuais no rodapé do espelho.
   */
  function mountTierMicroLegend() {
    if (typeof document === "undefined") return;
    const host =
      document.querySelector(".neck-showcase") ||
      document.querySelector(".fretboard-panel") ||
      document.querySelector("main");
    if (!host) return;

    let leg = document.getElementById("sa-tier-micro-legend");
    if (!leg) {
      leg = document.createElement("div");
      leg.id = "sa-tier-micro-legend";
      leg.className = "sa-tier-micro-legend";
      host.appendChild(leg);
    }

    const en = isEn();
    if (currentClarity === NECK_CLARITY_MODES.FREE) {
      leg.innerHTML = `
        <span class="sa-legend-item"><i class="sa-dot sa-dot--free-semi"></i>${en ? "Free Mode · Semitones (click any note)" : "Modo Livre · Semitons (clique em qualquer nota)"}</span>
        <span class="sa-legend-item"><i class="sa-dot sa-dot--free-micro"></i>${en ? "Quarter-tones (50¢)" : "Quartos de tom (50¢)"}</span>
        <span class="sa-legend-item">${en ? "Pick a Maqam/Lesson or click Position to map a mode" : "Escolha um Maqam/Lição ou clique em Posição para mapear um modo"}</span>
      `;
      return;
    }
    const showGhostItem = currentClarity === NECK_CLARITY_MODES.POSITION;
    leg.innerHTML = `
      <span class="sa-legend-item"><i class="sa-dot sa-dot--t1"></i>${en ? "Root Note (Qarar)" : "Nota Base (Qarar)"}</span>
      <span class="sa-legend-item"><i class="sa-dot sa-dot--t2"></i>${en ? "Pivot / Microtone" : "Nota de Apoio / Microtom"}</span>
      <span class="sa-legend-item"><i class="sa-dot sa-dot--t3"></i>${en ? "Tier 3 · Scale Degrees" : "Nível 3 · Demais Graus"}</span>
      ${showGhostItem ? `<span class="sa-legend-item"><i class="sa-dot sa-dot--ghost"></i>${en ? "Outside Position" : "Fora da Posição"}</span>` : ""}
    `;
  }

  /**
   * Enquanto estiver no Modo Livre (FREE), exibe rótulos neutros ("Livre · 24-TET")
   * na Barra de Comando, Deck e Zen HUD para não parecer que Maqam Rast C está selecionado.
   */
  function syncFreeModeSummary() {
    if (typeof document === "undefined") return;
    if (currentClarity !== NECK_CLARITY_MODES.FREE) return;
    const en = isEn();
    const shortFree = en ? "Free Mode" : "Modo Livre";
    const fullFree = en ? "Free Exploration" : "Exploração Livre";

    const v1 = document.getElementById("cmd-val-1");
    if (v1) v1.textContent = shortFree;

    const v2 = document.getElementById("cmd-val-2");
    if (v2) v2.textContent = en ? "Free Exploration" : "Exploração Livre";

    const deckStatus = document.getElementById("deck-mini-status");
    if (deckStatus) deckStatus.textContent = fullFree;

    const zenEntity = document.getElementById("zen-badge-entity");
    if (zenEntity) zenEntity.textContent = fullFree;
  }

  /**
   * Sai automaticamente do Modo Livre para "Posição" quando o usuário escolhe
   * explicitamente um Maqam, Jins, Escala, Acorde, Modulação ou Lição do Guia.
   */
  function bindAutoExitFreeMode() {
    if (typeof document === "undefined" || document.body?.dataset.saAutoExitBound === "1") return;
    if (document.body) document.body.dataset.saAutoExitBound = "1";

    const exitToPosition = () => {
      if (currentClarity !== NECK_CLARITY_MODES.FREE) return;
      currentClarity = saveNeckClarityMode(NECK_CLARITY_MODES.POSITION);
      applyClarityToDom(currentClarity);
      mountStageClarityBar();
      mountTierMicroLegend();
      if (typeof deps.onClarityChanged === "function") {
        deps.onClarityChanged(currentClarity);
      }
    };

    const exitPreservingShape = (nextClarity) => {
      if (currentClarity !== NECK_CLARITY_MODES.FREE) return;
      currentClarity = saveNeckClarityMode(nextClarity);
      applyClarityToDom(currentClarity);
      mountStageClarityBar();
      mountTierMicroLegend();
      deps.onRequestRefresh?.();
    };

    document.addEventListener("change", (ev) => {
      const target = /** @type {HTMLElement | null} */ (ev.target);
      if (!target) return;
      if (target.id === "select-entity" || target.id === "select-root") {
        window.setTimeout(exitToPosition, 0);
      } else if (target.id === "select-shape") {
        const val = /** @type {HTMLSelectElement} */ (target).value;
        const nextClarity = val === "FULL_NECK" ? NECK_CLARITY_MODES.FULL_NECK : NECK_CLARITY_MODES.POSITION;
        window.setTimeout(() => exitPreservingShape(nextClarity), 0);
      }
    }, true);

    document.addEventListener("click", (ev) => {
      const target = /** @type {HTMLElement | null} */ (ev.target);
      if (!target) return;
      if (
        target.closest("[data-mode]") ||
        target.closest(".tab-btn") ||
        target.closest(".btn-apply-mod") ||
        target.closest(".study-apply-btn") ||
        target.closest("[data-lesson-apply]") ||
        target.closest("#btn-play-scale") ||
        target.closest("#btn-play-taqsim") ||
        target.closest("#btn-arp-chord") ||
        target.closest("#btn-strum-step") ||
        target.closest("#btn-chord-voicing") ||
        target.closest("#btn-chord-all") ||
        target.closest("#btn-set-root-from-selection") ||
        target.closest("#btn-dock-set-tonic")
      ) {
        window.setTimeout(exitToPosition, 0);
      }
    }, true);
  }

  /**
   * Aplica um dos 4 Perfis de Estúdio coordenando clareza do braço e controlador principal.
   * @param {string} profileId
   */
  function applyWorkflowFromBridge(profileId) {
    const en = isEn();
    if (profileId === "TUNING") {
      setClarityProgrammatically(NECK_CLARITY_MODES.FREE);
    } else if (profileId === "RHYTHM_EAR") {
      setClarityProgrammatically(NECK_CLARITY_MODES.FIRST_OCTAVE);
    } else {
      setClarityProgrammatically(NECK_CLARITY_MODES.POSITION);
    }
    deps.onApplyWorkflowPreset?.(profileId);
    const names = {
      TUNING: en ? "Tuning & Luthier" : "Afinação & Luthieria",
      TAQSIM: en ? "Improvisation / Taqsim" : "Improviso / Taqsim",
      RHYTHM_EAR: en ? "Rhythm & Ear" : "Ritmo & Ouvido",
      ZEN: en ? "Stage / Zen" : "Palco / Zen"
    };
    showToast(
      en ? `Studio profile: ${names[profileId] || profileId}` : `Perfil de Estúdio: ${names[profileId] || profileId}`,
      { type: "success", icon: "sliders", durationMs: 2000 }
    );
  }

  function setClarityProgrammatically(nextMode) {
    currentClarity = saveNeckClarityMode(nextMode);
    applyClarityToDom(currentClarity);
    if (typeof deps.onClarityChanged === "function") {
      deps.onClarityChanged(currentClarity);
    }
    mountStageClarityBar();
    mountTierMicroLegend();
    window.setTimeout(syncFreeModeSummary, 25);
  }

  meloCtrl = createMelographController({
    getState: deps.getState,
    getPitchClasses24: deps.getPitchClasses24,
    getActiveStructure: (st) => getActiveStructure(st),
    getA4Hz: () => currentA4,
    isPitchListening: () => Boolean(deps.isPitchListening?.()),
    onOpenLivePitch: () => deps.onOpenLivePitch?.(),
    onPanelToggle: (isOpen) => {
      const btn = document.getElementById("sa-btn-hub-melo");
      if (btn) btn.classList.toggle("is-active", Boolean(isOpen));
    }
  });

  if (typeof window !== "undefined" && !/** @type {any} */ (window).__oudZahfaLiveBridgeBound) {
    /** @type {any} */ (window).__oudZahfaLiveBridgeBound = true;
    window.addEventListener("oud:zahfa-live", (ev) => {
      const detail = /** @type {CustomEvent} */ (ev)?.detail;
      updateStaffZahfaLive(detail);
      if (detail?.active) {
        meloCtrl?.onLiveDetection?.(detail);
      }
    });
  }

  coachCtrl = createStudyCoachController({
    getState: deps.getState,
    getPitchClasses24: deps.getPitchClasses24,
    getActiveLessonId: deps.getActiveLessonId,
    getAllStudyLessons: deps.getAllStudyLessons,
    getA4Hz: () => currentA4,
    getActiveMotif: deps.getActiveMotif,
    onSuspendPitch: (ms) => deps.onSuspendPitch?.(ms),
    isPitchListening: () => Boolean(deps.isPitchListening?.()),
    onOpenLivePitch: () => deps.onOpenLivePitch?.(),
    playFreq: (freqHz, durSec = 0.8) => deps.onPlayFreq?.(freqHz, durSec),
    onApplyLesson: (lessonId) => deps.onApplyLesson?.(lessonId)
  });

  chordBuilderCtrl = createChordBuilderController({
    getState: deps.getState,
    DB: deps.DB,
    getPitchClasses24: deps.getPitchClasses24,
    getA4Hz: () => currentA4,
    playFreq: (freqHz, durSec = 1.0) => deps.onPlayFreq?.(freqHz, durSec),
    onSuspendPitch: (ms) => deps.onSuspendPitch?.(ms),
    onApplyBuiltChord: (chordId, rQ) => deps.onApplyBuiltChord?.(chordId, rQ)
  });

  motifCtrl = createMotifStudioController({
    getState: deps.getState,
    DB: deps.DB,
    getPitchClasses24: deps.getPitchClasses24,
    getA4Hz: () => currentA4,
    playFreq: (freqHz, durSec = 0.6) => deps.onPlayFreq?.(freqHz, durSec),
    onSuspendPitch: (ms) => deps.onSuspendPitch?.(ms),
    onApplyDulabContext: (dulab) => {
      if (currentClarity === NECK_CLARITY_MODES.FREE) {
        setClarityProgrammatically(NECK_CLARITY_MODES.POSITION);
      }
      deps.onApplyDulabContext?.(dulab);
    },
    onToggleIqa: () => deps.onToggleIqa?.(),
    getIsIqaPlaying: () => Boolean(deps.getAudioActivity?.()?.iqa),
    onTapTempo: () => deps.onTapTempo?.(),
    getSpeedTrainer: () => deps.getSpeedTrainer?.(),
    onConfigureSpeedTrainer: (patch) => deps.onConfigureSpeedTrainer?.(patch),
    onAdvanceSpeedTrainer: () => deps.onAdvanceSpeedTrainer?.(),
    onCopyMotifLink: (motifParam) => deps.onCopyMotifLink?.(motifParam)
  });

  modalLabCtrl = createModalLabController({
    getState: deps.getState,
    DB: deps.DB,
    getPitchClasses24: deps.getPitchClasses24,
    getA4Hz: () => currentA4,
    playFreq: (freqHz, durSec = 0.7) => deps.onPlayFreq?.(freqHz, durSec),
    onApplyMaqam: (maqamId) => {
      if (currentClarity === NECK_CLARITY_MODES.FREE) {
        setClarityProgrammatically(NECK_CLARITY_MODES.POSITION);
      }
      deps.onApplyEntity?.("MAQAM", maqamId);
    },
    onCustomMaqamatChanged: (selectedId) => {
      if (selectedId && currentClarity === NECK_CLARITY_MODES.FREE) {
        setClarityProgrammatically(NECK_CLARITY_MODES.POSITION);
      }
      deps.onCustomMaqamatChanged?.(selectedId);
    },
    onCopyCustomMaqamLink: (maqamObj) => deps.onCopyCustomMaqamLink?.(maqamObj),
    onTemperamentChanged: () => deps.onRequestRefresh?.()
  });

  manualCtrl = createManualModalController({
    getState: deps.getState,
    DB: deps.DB
  });

  onboardingCtrl = createOnboardingController({
    getState: deps.getState,
    onOpenLivePitch: () => deps.onOpenLivePitch?.(),
    onOpenStudyTab: () => deps.onOpenStudyTab?.(),
    onOpenPalette: () => paletteCtrl?.openPalette?.()
  });

  earCtrl = createEarTrainerController({
    getState: deps.getState,
    getPitchClasses24: deps.getPitchClasses24,
    getA4Hz: () => currentA4,
    playFreq: (freqHz, durSec = 0.8) => deps.onPlayFreq?.(freqHz, durSec),
    onSuspendPitch: (ms) => deps.onSuspendPitch?.(ms),
    onEnsureLivePitch: () => deps.onOpenLivePitch?.()
  });

  paletteCtrl = createCommandPaletteController({
    onOpenManual: () => manualCtrl?.openModal?.(),
    onToggleTaperedNeck: () => document.getElementById("btn-tapered-neck")?.click(),
    onToggleZahfaSnap: () => document.getElementById("btn-zahfa-snap")?.click(),
    getState: deps.getState,
    DB: deps.DB,
    getAllStudyLessons: deps.getAllStudyLessons,
    getGlossaryEntries: deps.getGlossaryEntries,
    onApplyEntity: (mode, entityId) => {
      if (currentClarity === NECK_CLARITY_MODES.FREE) {
        currentClarity = saveNeckClarityMode(NECK_CLARITY_MODES.POSITION);
        applyClarityToDom(currentClarity);
      }
      deps.onApplyEntity?.(mode, entityId);
      mountStageClarityBar();
      mountTierMicroLegend();
    },
    onApplyTuning: (tuningId) => deps.onApplyTuning?.(tuningId),
    onApplyIqa: (iqaId) => deps.onApplyIqa?.(iqaId),
    onApplyLesson: (lessonId) => {
      if (currentClarity === NECK_CLARITY_MODES.FREE) {
        currentClarity = saveNeckClarityMode(NECK_CLARITY_MODES.POSITION);
        applyClarityToDom(currentClarity);
      }
      deps.onApplyLesson?.(lessonId);
      mountStageClarityBar();
      mountTierMicroLegend();
    },
    onOpenGlossary: (q) => deps.onOpenGlossary?.(q),
    onSetClarity: (mode) => {
      setClarityProgrammatically(mode);
      showToast(isEn() ? `Clarity: ${mode}` : `Clareza: ${mode}`, { type: "info", durationMs: 1600 });
    },
    onApplyWorkflowPreset: (profileId) => applyWorkflowFromBridge(profileId),
    onOpenMotifStudio: (tab) => motifCtrl?.openModal?.(tab),
    onOpenMotifRecorder: () => motifCtrl?.openRecorderDock?.(),
    onOpenModalLab: (tab) => modalLabCtrl?.openModal?.(tab),
    onOpenOnboarding: () => onboardingCtrl?.open(0),
    onOpenDiagnostics: openStudioDiagnosticsModal,
    onOpenCustomTunings: openCustomTuningsDrawer,
    onOpenExportSnapshots: openExportAndSnapshotsModal,
    onExportMidi24: () => triggerExportMidi(false),
    onExportMusicXml: () => triggerExportMusicXml(),
    onOpenEarTrainer: () => earCtrl?.openModal(),
    onOpenChordBuilder: () => chordBuilderCtrl?.openModal(),
    onStartWarmup10Min: () => coachCtrl?.startWarmup10Min(),
    onToggleMelograph: () => meloCtrl?.toggleRecording(),
    onExportPng: triggerExportPng,
    onExportSvg: triggerExportSvg,
    onPanicStopAll: deps.onPanicStopAll,
    onToggleDrone: deps.onToggleDrone,
    onToggleIqa: deps.onToggleIqa,
    onToggleMic: deps.onToggleMic,
    onPlayActive: deps.onPlayActive,
    onTapTempo: () => deps.onTapTempo?.(),
    onToggleTheme: deps.onToggleTheme,
    onSelectThemePalette: deps.onSelectThemePalette,
    onToggleTimbre: deps.onToggleTimbre,
    onToggleZen: deps.onToggleZen,
    getAudioActivity: deps.getAudioActivity
  });

  function bindNativeToastsAndFocusStage() {
    if (typeof document === "undefined" || document.body?.dataset.saUxBound === "1") return;
    if (document.body) document.body.dataset.saUxBound = "1";

    document.addEventListener("click", (ev) => {
      const target = /** @type {HTMLElement | null} */ (ev.target);
      if (studioHubOpen && !target?.closest?.(".sa-studio-hub-wrap, #btn-mob-tools")) {
        studioHubOpen = false;
        const hPop = document.getElementById("sa-studio-hub-popover");
        const hBtn = document.getElementById("sa-btn-studio-hub");
        const mobToolsBtn = document.getElementById("btn-mob-tools");
        if (hPop) hPop.hidden = true;
        if (hBtn) {
          hBtn.classList.remove("is-active");
          hBtn.setAttribute("aria-expanded", "false");
        }
        if (mobToolsBtn) {
          mobToolsBtn.classList.remove("active-toggle");
          mobToolsBtn.setAttribute("aria-expanded", "false");
        }
        const backdrop = document.getElementById("mobile-sheet-backdrop");
        if (backdrop) {
          const anyHeaderOpen = Boolean(
            document.getElementById("theme-picker-popover")?.classList.contains("open") ||
            document.getElementById("header-menu-popover")?.classList.contains("open")
          );
          backdrop.classList.toggle("open", anyHeaderOpen);
        }
      }

      if (!target) return;
      if (target.closest("#btn-share") || target.closest("#btn-copy-link")) {
        showToast(isEn() ? "Study link copied to clipboard" : "Link do estudo copiado!", { type: "success", icon: "link" });
      } else if (target.closest("#btn-toggle-timbre")) {
        window.setTimeout(() => {
          showToast(isEn() ? "Oud tone profile switched" : "Timbre do Oud alternado (Sírio / Egípcio)", { type: "info", icon: "oud", durationMs: 2000 });
        }, 40);
      } else if (target.closest("#btn-theme-toggle") || target.closest("#btn-toggle-theme")) {
        window.setTimeout(() => {
          const isL = deps.getState?.()?.theme === "light";
          showToast(isL ? "Nahar · Pergaminho" : "Layl · Modo Escuro", { type: "info", icon: "contrast", durationMs: 1800 });
        }, 40);
      } else if (target.closest(".study-apply-btn") || target.closest("[data-lesson-apply]")) {
        showToast(isEn() ? "Lesson preset applied to Oud" : "Preset da lição aplicado no Oud", { type: "success", icon: "study", durationMs: 2000 });
      }
    });

    // Foco inicial limpo (String Atlas v8.9): recolhe o Deck inferior ao abrir em Modo Livre
    if (currentClarity === NECK_CLARITY_MODES.FREE) {
      window.setTimeout(() => {
        const collapseBtn = document.getElementById("btn-deck-collapse");
        if (collapseBtn && collapseBtn.getAttribute("aria-expanded") === "true") {
          collapseBtn.click();
        }
      }, 90);
    }
  }

  liveFxCtrl = createLiveNeckFxController({
    getState: deps.getState,
    getPitchClasses24: deps.getPitchClasses24,
    getA4Hz: () => currentA4,
    onPlayFreq: (freq) => deps.onPlayFreq?.(freq),
    onMakeRoot: (info) => {
      if (currentClarity === NECK_CLARITY_MODES.FREE) {
        currentClarity = saveNeckClarityMode(NECK_CLARITY_MODES.POSITION);
        applyClarityToDom(currentClarity);
        mountStageClarityBar();
        mountTierMicroLegend();
      }
      deps.onMakeRootFromInspector?.(info);
      showToast(isEn() ? "New Root Note set" : "Nova Nota Base definida", { type: "success", icon: "target", durationMs: 1800 });
    },
    onClearSelection: () => deps.onClearSelection?.()
  });

  function bindA11yKeyboardSupport() {
    if (typeof document === "undefined" || document.body?.dataset.saA11yBound === "1") return;
    if (document.body) document.body.dataset.saA11yBound = "1";

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        document.getElementById("sa-diagnostics-modal")?.remove();
        modalLabCtrl?.closeModal?.();
        motifCtrl?.closeModal?.();
        onboardingCtrl?.close(true);
        manualCtrl?.closeModal?.();
        return;
      }
      if (ev.key === "Enter" || ev.key === " ") {
        const active = /** @type {HTMLElement | null} */ (document.activeElement);
        if (active && active.matches('svg [tabindex="0"], .note-node[tabindex="0"], .peg-btn[tabindex="0"]')) {
          ev.preventDefault();
          active.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
        }
      }
    });
  }

  bindA11yKeyboardSupport();
  onboardingCtrl?.maybeAutoShow();
  mountHeaderControlsButton();
  mountStageClarityBar();
  mountTierMicroLegend();
  syncFocusedStageLayout();
  ensureTunerAddonBar();
  liveFxCtrl?.renderInspectorStrip?.();
  bindNativeToastsAndFocusStage();
  bindAutoExitFreeMode();
  window.setTimeout(syncFreeModeSummary, 40);

  return {
    getA4Hz: () => currentA4,
    getClarityMode: () => currentClarity,
    isStrobeEnabled: () => strobeEnabled,
    updateLiveTelemetry,
    stopCoachPractice: () => coachCtrl?.stopCallResponse?.(true),
    refreshCoach: () => coachCtrl?.renderCoachStrip?.(),
    syncModalDiffOverlay: () => modalLabCtrl?.syncDiffOverlayOnStage?.(),
    stopMotifStudio: () => motifCtrl?.stopPlayback?.(true),
    loadMotifFromHash: (raw) => motifCtrl?.loadMotifFromHashParam?.(raw),
    getMotifController: () => motifCtrl,
    notifyPwaUpdateAvailable: (onApplyUpdate) => {
      const en = isEn();
      showActionToast(
        en
          ? "New studio version ready offline"
          : "Nova versão do estúdio pronta em segundo plano",
        {
          actionLabel: en ? "Reload now" : "Atualizar agora",
          dismissLabel: en ? "Later" : "Depois",
          icon: "refresh",
          type: "info",
          onAction: () => onApplyUpdate?.()
        }
      );
    },
    notifyLessonLinkCopied: (lessonTitle) => {
      const en = isEn();
      showToast(
        en
          ? `Direct link copied: ${lessonTitle}`
          : `Link direto da lição copiado: ${lessonTitle}`,
        { type: "success", icon: "link", durationMs: 2200 }
      );
    },
    notifyTuningLocked: (tuningName) => {
      const en = isEn();
      showToast(
        en
          ? `Physical tuning locked (${tuningName}) — lesson applied without retuning`
          : `Afinação física mantida (${tuningName}) — lição aplicada sem trocar afinação`,
        { type: "info", icon: "lock", durationMs: 2400 }
      );
    },
    clearTrail: () => {
      trail.clear();
      renderTrailChips(document.getElementById("sa-note-trail"), []);
    },
    syncFreeModeSummary,
    refreshUi: () => {
      mountStageClarityBar();
      mountTierMicroLegend();
      ensureTunerAddonBar();
      mountHeaderControlsButton();
      syncFocusedStageLayout();
      syncSessionWakeLock();
      syncFreeModeSummary();
      liveFxCtrl?.renderInspectorStrip?.();
      coachCtrl?.renderCoachStrip?.();
    },
    showToast
  };
}
