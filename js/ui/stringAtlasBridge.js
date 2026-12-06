// @ts-check
import { escapeHtml } from "../core/uiRuntime.js";
import { mountModal, hasOpenModal, registerModal } from "./modalManager.js";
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
import { getBassSubHarmonicBias, setBassSubHarmonicBias } from "../audio/pitchEngine.js";
import { getLivePitchOverlayPrefs, setLivePitchOverlayPrefs } from "./neckLivePitchOverlay.js";
import { createMobileSessionGuard } from "../core/mobileAudioGuard.js";
import { createCommandPaletteController } from "./commandPaletteView.js";
import { createStudyCoachController } from "./studyCoachView.js";
import { createHandsFreePedalController, HANDS_FREE_ACTIONS } from "../core/handsFreePedal.js";
import { getActiveStructure } from "../core/modalEngine.js";
import { t } from "../core/i18n.js";
import { toolT } from "../core/i18nToolsLocales.js";
import { updateStaffZahfaLive } from "./staffRenderer.js";
import { createLiveNeckFxController } from "./liveNeckFx.js";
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

  /** @type {number | null} */
  let resumeSessionTimerId = null;
  /** @type {(() => void) | null} */
  let syncRosettePulseTimerState = null;

  if (typeof document !== "undefined" && document.body?.dataset.saSessionGuardBound !== "1") {
    document.body.dataset.saSessionGuardBound = "1";
    const cancelResumeUiTimer = () => {
      if (resumeSessionTimerId !== null) {
        window.clearTimeout(resumeSessionTimerId);
        resumeSessionTimerId = null;
      }
    };
    const resumeSessionUi = (shouldRearm) => {
      sessionGuard.markResumedNow(performance.now());
      cancelResumeUiTimer();
      resumeSessionTimerId = window.setTimeout(() => {
        resumeSessionTimerId = null;
        if (document.visibilityState === "hidden") return;
        if (shouldRearm) {
          const act = deps.getAudioActivity?.() || { drone: false, iqa: false, mic: false };
          if (act.drone || act.iqa) {
            deps.onRearmAudio?.();
          }
        }
        syncSessionWakeLock();
        syncRosettePulseTimerState?.();
        paletteCtrl?.updateAudioTransportDock?.();
        liveFxCtrl?.renderInspectorStrip?.();
        coachCtrl?.renderCoachStrip?.();
        meloCtrl?.renderMelographBar?.();
        paletteCtrl?.setPollingPaused?.(false);
      }, 120);
    };

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        cancelResumeUiTimer();
        sessionGuard.releaseWakeLock();
        syncRosettePulseTimerState?.();
        paletteCtrl?.setPollingPaused?.(true);
      } else if (document.visibilityState === "visible") {
        resumeSessionUi(false);
      }
    });

    if (typeof window !== "undefined") {
      window.addEventListener("pagehide", () => {
        cancelResumeUiTimer();
        sessionGuard.releaseWakeLock();
        syncRosettePulseTimerState?.();
        paletteCtrl?.setPollingPaused?.(true);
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
  let pedalCtrl = null;
  let handsFreeModalCtrl = null;
  /** @type {any} */
  let liveFxCtrl = null;
  let a4PopoverOpen = false;
  let workflowPopoverOpen = false;
  let studioHubOpen = false;
  let onboardingCtrl = null;
  let manualCtrl = null;
  let modalLabCtrl = null;
  let motifCtrl = null;
  /** @type {any} */
  let taqsimCtrl = null;
  /** @type {any} */
  let setlistCtrl = null;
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
      const cbTxt = colorblindMode ? t(getLang(), "btnColorblindOn") : t(getLang(), "btnColorblindOff");
      setIconButtonContent(btn, "eye", " " + cbTxt.trim(), 14);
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
 ? toolT(getLang(), "sbCbOnToast")
        : toolT(getLang(), "sbCbOffToast"),
      { type: "info", icon: "eye", durationMs: 2600 }
    );
  }

  function openTeacherAssignmentModal() {
    if (typeof document === "undefined") return;
    const shell = mountModal({
      id: "teacherAssignment",
      domId: "sa-teacher-assignment-modal"
    });
    const modal = shell.el;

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
      `<option value="">${toolT(getLang(), "sbAssignNoLesson")}</option>`,
      ...lessons.map((l) => {
        const loc = localizeStudyLesson(st.lang || "pt", l);
        return `<option value="${l.id}" ${l.id === activeLesId ? "selected" : ""}>#${loc.number} — ${loc.title}</option>`;
      })
    ].join("");

    modal.innerHTML = `
      <div class="sa-modal-card sa-lab-card" role="dialog" aria-modal="true" aria-label="${toolT(getLang(), "sbAssignTitle")}">
        <div class="sa-modal-head">
          <h3>${uiIcon("study", { size: 14 })} ${toolT(getLang(), "sbAssignTitle")}</h3>
          <button type="button" class="sa-modal-close" id="sa-assign-close" aria-label="${toolT(getLang(), "msClose")}">✕</button>
        </div>
        <p class="sa-onb-text">
          ${en
            ? "Build a single link with the current Oud scale/rhythm, selected lesson, target BPM, and your weekly note. When your student opens it, everything loads automatically."
            : "Gere um link único com a escala/ritmo atuais, a lição escolhida, o BPM alvo e seu recado da semana. Ao abrir, o app do aluno configura tudo automaticamente."}
        </p>

        <div class="sa-assign-form">
          <label class="sa-lab-field">
            <span>${toolT(getLang(), "sbAssignLessonLbl")}</span>
            <select id="sa-assign-lesson" class="tuner-input-select">${lessonOpts}</select>
          </label>

          <div class="sa-assign-row-2">
            <label class="sa-lab-field">
              <span>${toolT(getLang(), "sbAssignTeacherLbl")}</span>
              <input type="text" id="sa-assign-teacher" class="sa-coach-note-input" maxlength="60" value="${escapeHtml(savedTeacher)}" placeholder="${en ? "e.g. Prof. Layla" : "Ex.: Prof. Tariq"}" />
            </label>
            <label class="sa-lab-field">
              <span>${toolT(getLang(), "sbAssignBpmLbl")}</span>
              <input type="number" id="sa-assign-bpm" class="sa-coach-note-input" min="50" max="175" value="${Number(st.bpm) || 90}" />
            </label>
          </div>

          <label class="sa-lab-field">
            <span>${toolT(getLang(), "sbAssignNoteLbl")}</span>
            <textarea id="sa-assign-note" class="sa-coach-note-textarea" rows="3" maxlength="280" placeholder="${toolT(getLang(), "sbAssignNotePh")}"></textarea>
          </label>

          <div id="sa-assign-preview-box" class="sa-assign-preview" hidden>
            <small>${toolT(getLang(), "sbAssignLinkLbl")}</small>
            <input type="text" id="sa-assign-url-out" class="sa-coach-note-input" readonly />
          </div>

          <div class="sa-modal-actions-end">
            <button type="button" class="sa-pill-btn" id="sa-assign-cancel">${toolT(getLang(), "msClose")}</button>
            <button type="button" class="sa-pill-btn is-active" id="sa-assign-copy">${uiIcon("link", { size: 14 })} ${toolT(getLang(), "sbAssignCopyBtn")}</button>
          </div>
        </div>
      </div>
    `;

    modal.hidden = false;
    const close = () => { shell.close("button"); };
    modal.querySelector("#sa-assign-close")?.addEventListener("click", close);
    modal.querySelector("#sa-assign-cancel")?.addEventListener("click", close);
    shell.focusFirst();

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
        assignmentNote: note || toolT(getLang(), "sbAssignDefaultNote"),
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
          showToast(toolT(getLang(), "sbAssignCopiedToast"), { type: "success", icon: "study", durationMs: 2400 });
        }).catch(() => {
          showToast(toolT(getLang(), "sbAssignGenToast"), { type: "info", icon: "link", durationMs: 2200 });
        });
      } else {
        showToast(toolT(getLang(), "sbAssignGenToast"), { type: "info", icon: "link", durationMs: 2200 });
      }
    });
  }

  const getLang = () => deps.getState?.()?.lang || "pt";
  const isEn = () => getLang() !== "pt";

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
        title: toolT(getLang(), "sbFreeExploration"),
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
    const lang = getLang();
    const clarityKeyMap = {
      FREE: "clarityFree",
      POSITION: "clarityPosition",
      FIRST_OCTAVE: "clarityFirstOctave",
      FULL_NECK: "clarityFullNeck"
    };
    const clarityButtonsHtml = NECK_CLARITY_LIST.map((item) => {
      const active = item.id === currentClarity ? "is-active" : "";
      const label = t(lang, clarityKeyMap[item.id] || "clarityPosition");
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
      <div class="sa-toolbar-group" role="group" aria-label="${toolT(getLang(), "sbClarityAria")}">
        <span class="sa-toolbar-label">${t(lang, "stageClarityLabel")}</span>
        <div class="sa-segmented">${clarityButtonsHtml}</div>
      </div>

      <div class="sa-toolbar-group sa-studio-hub-wrap">
        <button type="button" id="sa-btn-staff-toggle" class="sa-pill-btn ${staffVisible ? "is-active" : ""}" title="${toolT(getLang(), "sbStaffToggleTitle")}">
          ${uiIcon("staff", { size: 14 })} ${t(lang, "stageStaffBtn")}
        </button>

        <button type="button" id="sa-btn-studio-hub" class="sa-pill-btn ${studioHubOpen ? "is-active" : ""}" aria-haspopup="true" aria-expanded="${studioHubOpen ? "true" : "false"}" title="${en ? "Practice & creation tools" : "Ferramentas de prática, repertório e exportação"}">
          ${uiIcon("studio", { size: 14 })} ${t(lang, "stageToolsBtn")} ▾
        </button>

        <button type="button" id="sa-btn-palette" class="sa-mini-chip" title="${toolT(getLang(), "sbPaletteTitle")}">${uiIcon("command", { size: 14 })}K</button>
      </div>
    `;

    // Portal do popover de Ferramentas diretamente em document.body (evita containing block do backdrop-filter)
    let hubPop = document.getElementById("sa-studio-hub-popover");
    if (!hubPop) {
      hubPop = document.createElement("div");
      hubPop.id = "sa-studio-hub-popover";
      document.body.appendChild(hubPop);
    } else if (hubPop.parentElement !== document.body) {
      document.body.appendChild(hubPop);
    }
    hubPop.className = "sa-studio-hub-popover sa-tools-compact-popover";
    hubPop.hidden = !studioHubOpen;
    hubPop.innerHTML = `
      <div class="mobile-sheet-grabber" aria-hidden="true"></div>
      <div class="mobile-sheet-header">
        <strong class="mobile-sheet-title">${uiIcon("studio", { size: 16 })} ${t(lang, "stageStudioToolsTitle")}</strong>
        <button type="button" class="mobile-sheet-close" aria-label="${toolT(getLang(), "msClose")}">✕</button>
      </div>
      <div class="sa-a4-popover-title sa-hub-desktop-title">${t(lang, "stageStudioToolsTitle")}</div>
      <div class="sa-studio-hub-list">
        <button type="button" id="sa-btn-dulab-studio" class="sa-tool-row-btn">
          <span class="sa-tool-row-head">${uiIcon("dulab", { size: 15 })} <strong>${t(lang, "toolDulabTitle")}</strong></span>
          <small>${t(lang, "toolDulabSub")}</small>
        </button>
        <button type="button" id="sa-btn-chord-builder" class="sa-tool-row-btn">
          <span class="sa-tool-row-head">${uiIcon("chords", { size: 15 })} <strong>${t(lang, "toolChordBuilderTitle")}</strong></span>
          <small>${t(lang, "toolChordBuilderSub")}</small>
        </button>
        <button type="button" id="sa-btn-modal-lab" class="sa-tool-row-btn">
          <span class="sa-tool-row-head">${uiIcon("lab", { size: 15 })} <strong>${t(lang, "toolModalLabTitle")}</strong></span>
          <small>${t(lang, "toolModalLabSub")}</small>
        </button>
        <button type="button" id="sa-btn-hub-ear" class="sa-tool-row-btn">
          <span class="sa-tool-row-head">${uiIcon("ear", { size: 15 })} <strong>${t(lang, "toolEarTrainerTitle")}</strong></span>
          <small>${t(lang, "toolEarTrainerSub")}</small>
        </button>
        <button type="button" id="sa-btn-hub-melo" class="sa-tool-row-btn ${meloCtrl?.isPanelVisible?.() ? "is-active" : ""}">
          <span class="sa-tool-row-head">${uiIcon("melograph", { size: 15 })} <strong>${t(lang, "toolMelographTitle")}</strong></span>
          <small>${meloCtrl?.isPanelVisible?.()
            ? t(lang, "toolMelographOnSub")
            : t(lang, "toolMelographOffSub")}</small>
        </button>
        <button type="button" id="sa-btn-hub-pedal" class="sa-tool-row-btn">
          <span class="sa-tool-row-head">${uiIcon("pedal", { size: 15 })} <strong>${toolT(lang, "hfHubTitle")}</strong></span>
          <small>${toolT(lang, "hfHubSub")}</small>
        </button>
        <button type="button" id="sa-btn-hub-taqsim" class="sa-tool-row-btn ${taqsimCtrl?.isPanelVisible?.() ? "is-active" : ""}">
          <span class="sa-tool-row-head">${uiIcon("dulab", { size: 15 })} <strong>${toolT(lang, "tqHubTitle")}</strong></span>
          <small>${taqsimCtrl?.isPanelVisible?.() ? toolT(lang, "tqHubOnSub") : toolT(lang, "tqHubSub")}</small>
        </button>
        <button type="button" id="sa-btn-hub-setlist" class="sa-tool-row-btn">
          <span class="sa-tool-row-head">${uiIcon("folder", { size: 15 })} <strong>${toolT(lang, "slHubTitle")}</strong></span>
          <small>${toolT(lang, "slHubSub")}</small>
        </button>
        <button type="button" id="sa-btn-hub-scordatura" class="sa-tool-row-btn">
          <span class="sa-tool-row-head">${uiIcon("sparkle", { size: 15 })} <strong>${t(lang, "btnSavedTunings")}</strong></span>
          <small>${toolT(lang, "sbSaveTuningTitle")}</small>
        </button>
        <button type="button" id="sa-btn-hub-export" class="sa-tool-row-btn">
          <span class="sa-tool-row-head">${uiIcon("export", { size: 15 })} <strong>${t(lang, "toolExportTitle")}</strong></span>
          <small>${t(lang, "toolExportSub")}</small>
        </button>
      </div>
    `;

    // Popover 0 (Afinação & Qarar): botão contextual de Afinações Salvas
    const p0Slot = document.getElementById("popover-0-scordatura-slot");
    if (p0Slot) {
      p0Slot.innerHTML = `<button type="button" id="sa-btn-save-tuning" class="sa-mini-chip" title="${toolT(getLang(), "sbSaveTuningTitle")}">${uiIcon("sparkle", { size: 14 })} ${t(lang, "btnSavedTunings")}</button>`;
    }

    // Popover 3 (Ritmo & Áudio): Mixer Independente, Tap Tempo & Diapasão Global A4
    const p3Slot = document.getElementById("popover-3-studio-audio-slot");
    if (p3Slot) {
      p3Slot.innerHTML = `
        <div class="sa-popover-studio-title">
          <span>${uiIcon("sliders", { size: 14 })} ${t(lang, "lblStudioMixer")}</span>
          <button type="button" id="sa-btn-popover-tap" class="sa-mini-chip" title="${toolT(getLang(), "sbTapTitle")}">${uiIcon("timer", { size: 14 })} Tap Tempo</button>
        </div>
        <div class="sa-popover-mixer-grid">
          <label><span>Oud</span><input type="range" id="sa-mixer-oud" min="0" max="1.4" step="0.05" value="${Number(mixLevels.oud ?? 1).toFixed(2)}" /></label>
          <label><span>Drone</span><input type="range" id="sa-mixer-drone" min="0" max="1.4" step="0.05" value="${Number(mixLevels.drone ?? 1).toFixed(2)}" /></label>
          <label><span>${t(lang, "lblRhythmShort")}</span><input type="range" id="sa-mixer-iqa" min="0" max="1.4" step="0.05" value="${Number(mixLevels.iqa ?? 1).toFixed(2)}" /></label>
          <label><span>${t(lang, "lblRoomShort")}</span><input type="range" id="sa-mixer-room" min="0" max="1.4" step="0.05" value="${Number(mixLevels.room ?? 0.7).toFixed(2)}" /></label>
        </div>

        <div class="sa-popover-studio-title" style="margin-top:4px;">
          <span>${uiIcon("oud", { size: 14 })} ${toolT(lang, "dcTitle")}</span>
        </div>
        <div class="sa-dc-mode-row" role="group" aria-label="${toolT(lang, "dcTitle")}">
          ${(() => {
            const curDc = deps.getDoubleCourseMode?.() || "luthier";
            return [
              { id: "single", lbl: toolT(lang, "dcSingle") },
              { id: "subtle", lbl: toolT(lang, "dcSubtle") },
              { id: "luthier", lbl: toolT(lang, "dcLuthier") }
            ].map((item) => `<button type="button" class="sa-mini-chip ${curDc === item.id ? "is-active" : ""}" data-sa-dc-mode="${item.id}">${item.lbl}</button>`).join("");
          })()}
        </div>

        <div class="sa-popover-studio-title" style="margin-top:4px;">
          <span>${uiIcon("staff", { size: 14 })} ${t(lang, "lblConcertPitch")}</span>
          <strong id="sa-a4-pop-val">${a4Label}</strong>
        </div>
        <div class="sa-a4-presets">${a4PresetsHtml}</div>
        <div class="sa-a4-slider-row">
          <input type="range" id="sa-a4-slider" class="sa-a4-slider" min="${MIN_A4_HZ}" max="${MAX_A4_HZ}" step="0.5" value="${currentA4}" aria-label="A4 Hz" />
        </div>
      `;
    }

    const positionStudioHubPopover = () => {
      const hPop = document.getElementById("sa-studio-hub-popover");
      if (!hPop || hPop.hidden) return;
      const isMob = typeof window !== "undefined" && window.innerWidth <= 768;
      if (isMob) {
        hPop.classList.remove("is-desktop-portal");
        hPop.style.position = "";
        hPop.style.top = "";
        hPop.style.bottom = "";
        hPop.style.left = "";
        hPop.style.right = "";
        hPop.style.maxHeight = "";
        return;
      }
      hPop.classList.add("is-desktop-portal");
      const anchor = document.getElementById("sa-btn-studio-hub");
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const popW = Math.min(324, vw - 24);
      if (anchor) {
        const r = anchor.getBoundingClientRect();
        let left = r.right - popW;
        if (left < 12) left = 12;
        if (left + popW > vw - 12) left = vw - popW - 12;
        const spaceAbove = r.top - 16;
        const spaceBelow = vh - r.bottom - 16;
        hPop.style.position = "fixed";
        hPop.style.right = "auto";
        hPop.style.left = `${Math.round(left)}px`;
        if (spaceAbove >= 220 || spaceAbove >= spaceBelow) {
          hPop.style.top = "auto";
          hPop.style.bottom = `${Math.max(12, Math.round(vh - r.top + 10))}px`;
          hPop.style.maxHeight = `${Math.min(480, Math.max(180, Math.round(spaceAbove)))}px`;
        } else {
          hPop.style.bottom = "auto";
          hPop.style.top = `${Math.max(12, Math.round(r.bottom + 10))}px`;
          hPop.style.maxHeight = `${Math.min(480, Math.max(180, Math.round(spaceBelow)))}px`;
        }
      }
    };

    const setStudioHubState = (open) => {
      studioHubOpen = Boolean(open);
      if (studioHubOpen && typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("oud:close-mobile-sheets", { detail: { except: "studio-hub" } }));
      }
      const hPop = document.getElementById("sa-studio-hub-popover");
      const hBtn = document.getElementById("sa-btn-studio-hub");
      const mobToolsBtn = document.getElementById("btn-mob-tools");
      if (hPop) {
        hPop.hidden = !studioHubOpen;
        if (studioHubOpen) positionStudioHubPopover();
      }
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

    hubPop.querySelector("#sa-btn-chord-builder")?.addEventListener("click", () => {
      closeStudioHub();
      openChordBuilderModal();
    });
    hubPop.querySelector("#sa-btn-hub-ear")?.addEventListener("click", () => {
      closeStudioHub();
      openEarTrainerModal();
    });
    hubPop.querySelector("#sa-btn-hub-melo")?.addEventListener("click", () => {
      closeStudioHub();
      toggleMelographPanel();
    });
    hubPop.querySelector("#sa-btn-hub-pedal")?.addEventListener("click", () => {
      closeStudioHub();
      openHandsFreeModal();
    });
    document.getElementById("sa-btn-hub-taqsim")?.addEventListener("click", () => {
      studioHubOpen = false;
      toggleTaqsimPanel();
    });
    document.getElementById("sa-btn-hub-setlist")?.addEventListener("click", () => {
      studioHubOpen = false;
      mountStageClarityBar();
      openSetlistModal();
    });
    hubPop.querySelector("#sa-btn-hub-export")?.addEventListener("click", () => {
      closeStudioHub();
      openExportAndSnapshotsModal();
    });
    hubPop.querySelector("#sa-btn-hub-scordatura")?.addEventListener("click", () => {
      closeStudioHub();
      openCustomTuningsDrawer();
    });
    hubPop.querySelector("#sa-btn-hub-mixer")?.addEventListener("click", () => {
      closeStudioHub();
      const trig3 = /** @type {HTMLElement | null} */ (document.querySelector('.cmd-trigger[data-panel="3"]'));
      trig3?.click();
    });
    hubPop.querySelector(".mobile-sheet-close")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      closeStudioHub();
    });
    hubPop.querySelectorAll(".sa-studio-hub-list button").forEach((b) => {
      b.addEventListener("click", () => {
        window.setTimeout(closeStudioHub, 0);
      });
    });
    if (typeof window !== "undefined" && document.body && document.body.dataset.saHubPosBound !== "1") {
      document.body.dataset.saHubPosBound = "1";
      let hubPosRafId = 0;
      const scheduleHubPosition = (desktopOnly) => {
        if (!studioHubOpen) return;
        if (desktopOnly && window.innerWidth <= 768) return;
        if (hubPosRafId) return;
        hubPosRafId = window.requestAnimationFrame(() => {
          hubPosRafId = 0;
          if (studioHubOpen) positionStudioHubPopover();
        });
      };
      window.addEventListener("resize", () => scheduleHubPosition(false), { passive: true });
      window.addEventListener("scroll", () => scheduleHubPosition(true), { passive: true });
    }
    if (document.body && document.body.dataset.saMenuUtilsBound !== "1") {
      document.body.dataset.saMenuUtilsBound = "1";
      document.getElementById("sa-btn-popover-tap")?.addEventListener("click", () => {
        deps.onTapTempo?.();
      });
      document.getElementById("btn-open-chord-builder")?.addEventListener("click", () => {
        openChordBuilderModal();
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
        openManualModal();
      });
      document.getElementById("btn-menu-tutorial")?.addEventListener("click", () => {
        const headerDrop = document.getElementById("header-menu-popover");
        const headerBtn = document.getElementById("btn-header-menu");
        if (headerDrop?.classList.contains("open")) {
          headerBtn?.click();
        }
        openOnboardingModal(0);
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
    if (btnMenuManual) setIconButtonContent(btnMenuManual, "books", " " + t(lang, "btnMenuManual"), 14);
    if (btnMenuTut) setIconButtonContent(btnMenuTut, "compass", " " + t(lang, "btnMenuTutorial"), 14);
    if (btnMenuDiag) setIconButtonContent(btnMenuDiag, "diagnostics", " " + t(lang, "btnMenuDiagnostics"), 14);
    if (btnMenuShort) setIconButtonContent(btnMenuShort, "keyboard", " " + t(lang, "btnMenuShortcuts"), 14);
    if (btnMenuRearm) setIconButtonContent(btnMenuRearm, "refresh", " " + t(lang, "btnMenuRearmAudio"), 14);
    applyColorblindModeToDom();
    const btnMenuAssign = document.getElementById("btn-menu-assignment");
    if (btnMenuAssign) {
      setIconButtonContent(btnMenuAssign, "study", " " + t(lang, "btnMenuAssignment"), 14);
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
    document.querySelectorAll("[data-sa-dc-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-sa-dc-mode");
        if (!nextMode) return;
        const applied = deps.onSetDoubleCourseMode?.(nextMode) || nextMode;
        document.querySelectorAll("[data-sa-dc-mode]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-sa-dc-mode") === applied);
        });
        const lblKey = applied === "single" ? "dcSingle" : (applied === "subtle" ? "dcSubtle" : "dcLuthier");
        showToast(toolT(getLang(), "dcSwitchedToast", { mode: toolT(getLang(), lblKey) }), { type: "info", icon: "oud", durationMs: 1700 });
      });
    });

    const btnDulab = document.getElementById("sa-btn-dulab-studio");
    if (btnDulab) {
      btnDulab.addEventListener("click", () => openMotifModal("dulab"));
    }
    const btnModalLab = document.getElementById("sa-btn-modal-lab");
    if (btnModalLab) {
      btnModalLab.addEventListener("click", () => openModalLab());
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
            ? toolT(getLang(), "sbStaffOnToast")
            : toolT(getLang(), "sbStaffOffToast"),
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
    const syncAddonChipLabels = () => {
      const lang = getLang();
      const stBtn = document.getElementById("sa-btn-strobe-toggle");
      if (stBtn) {
        stBtn.textContent = `◎ ${toolT(lang, "sbStrobeBtn")}`;
        stBtn.classList.toggle("is-active", strobeEnabled);
      }

      const prefs = getLivePitchOverlayPrefs();
      const unisonBtn = document.getElementById("sa-btn-unison-mode");
      if (unisonBtn) {
        unisonBtn.textContent = `◈ ${toolT(lang, prefs.preferStopped ? "sbUnisonStopped" : "sbUnisonAuto")}`;
        unisonBtn.classList.toggle("is-active", prefs.preferStopped);
        unisonBtn.setAttribute("aria-pressed", prefs.preferStopped ? "true" : "false");
      }

      const bias = getBassSubHarmonicBias();
      const bassBtn = document.getElementById("sa-btn-bass-bias");
      if (bassBtn) {
        const key = bias === "BASS_BOOST"
          ? "sbBassBoost"
          : (bias === "STRICT_TREBLE" ? "sbBassTreble" : "sbBassBalanced");
        bassBtn.textContent = `◉ ${toolT(lang, key)}`;
        bassBtn.classList.toggle("is-active", bias !== "BALANCED");
      }

      const liveTrailBtn = document.getElementById("sa-btn-live-trail");
      if (liveTrailBtn) {
        liveTrailBtn.textContent = `◇ ${toolT(lang, prefs.showLiveTrail ? "sbLiveTrailOn" : "sbLiveTrailOff")}`;
        liveTrailBtn.classList.toggle("is-active", prefs.showLiveTrail);
        liveTrailBtn.setAttribute("aria-pressed", prefs.showLiveTrail ? "true" : "false");
      }

      const unisonRingsBtn = document.getElementById("sa-btn-unison-rings");
      if (unisonRingsBtn) {
        unisonRingsBtn.textContent = `◌ ${toolT(lang, prefs.showUnisonRings ? "sbUnisonRingsOn" : "sbUnisonRingsOff")}`;
        unisonRingsBtn.classList.toggle("is-active", prefs.showUnisonRings);
        unisonRingsBtn.setAttribute("aria-pressed", prefs.showUnisonRings ? "true" : "false");
      }

      const trailNode = document.getElementById("sa-note-trail");
      if (trailNode) trailNode.setAttribute("aria-label", toolT(lang, "sbTrailAria"));
    };

    if (!addon.dataset.mounted) {
      addon.dataset.mounted = "1";
      addon.innerHTML = `
        <div class="sa-strobe-row">
          <button type="button" id="sa-btn-strobe-toggle" class="sa-mini-chip ${strobeEnabled ? "is-active" : ""}">
            ◎ ${toolT(getLang(), "sbStrobeBtn")}
          </button>
          <button type="button" id="sa-btn-unison-mode" class="sa-mini-chip"></button>
          <button type="button" id="sa-btn-bass-bias" class="sa-mini-chip"></button>
          <button type="button" id="sa-btn-live-trail" class="sa-mini-chip"></button>
          <button type="button" id="sa-btn-unison-rings" class="sa-mini-chip"></button>
          <div id="sa-strobe-track" class="sa-strobe-track ${strobeEnabled ? "" : "is-hidden"}" aria-hidden="true">
            <div id="sa-strobe-bands" class="sa-strobe-bands"></div>
            <span id="sa-strobe-status" class="sa-strobe-status">±4¢</span>
          </div>
          <div id="sa-note-trail" class="sa-note-trail" aria-label="${toolT(getLang(), "sbTrailAria")}"></div>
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
              ? toolT(getLang(), "sbStrobeOn")
              : toolT(getLang(), "sbStrobeOff"),
            { type: "info", durationMs: 1600 }
          );
        });
      }

      const unisonBtn = document.getElementById("sa-btn-unison-mode");
      if (unisonBtn) {
        unisonBtn.addEventListener("click", () => {
          const cur = getLivePitchOverlayPrefs();
          const next = setLivePitchOverlayPrefs({ preferStopped: !cur.preferStopped });
          syncAddonChipLabels();
          showToast(
            toolT(getLang(), next.preferStopped ? "sbUnisonToastStopped" : "sbUnisonToastAuto"),
            { type: "info", durationMs: 1900 }
          );
        });
      }

      const bassBtn = document.getElementById("sa-btn-bass-bias");
      if (bassBtn) {
        bassBtn.addEventListener("click", () => {
          const cur = getBassSubHarmonicBias();
          const nextBias = cur === "BALANCED"
            ? "BASS_BOOST"
            : (cur === "BASS_BOOST" ? "STRICT_TREBLE" : "BALANCED");
          setBassSubHarmonicBias(nextBias);
          syncAddonChipLabels();
          const toastKey = nextBias === "BASS_BOOST"
            ? "sbBassToastBoost"
            : (nextBias === "STRICT_TREBLE" ? "sbBassToastTreble" : "sbBassToastBalanced");
          showToast(toolT(getLang(), toastKey), { type: "info", durationMs: 1900 });
        });
      }

      const liveTrailBtn = document.getElementById("sa-btn-live-trail");
      if (liveTrailBtn) {
        liveTrailBtn.addEventListener("click", () => {
          const cur = getLivePitchOverlayPrefs();
          const next = setLivePitchOverlayPrefs({ showLiveTrail: !cur.showLiveTrail });
          syncAddonChipLabels();
          showToast(
            toolT(getLang(), next.showLiveTrail ? "sbLiveTrailToastOn" : "sbLiveTrailToastOff"),
            { type: "info", durationMs: 1800 }
          );
        });
      }

      const unisonRingsBtn = document.getElementById("sa-btn-unison-rings");
      if (unisonRingsBtn) {
        unisonRingsBtn.addEventListener("click", () => {
          const cur = getLivePitchOverlayPrefs();
          const next = setLivePitchOverlayPrefs({ showUnisonRings: !cur.showUnisonRings });
          syncAddonChipLabels();
          showToast(
            toolT(getLang(), next.showUnisonRings ? "sbUnisonRingsToastOn" : "sbUnisonRingsToastOff"),
            { type: "info", durationMs: 1800 }
          );
        });
      }
    }

    syncAddonChipLabels();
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
        statusEl.textContent = toolT(getLang(), "sbLocked4c");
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
    taqsimCtrl?.onLiveDetection?.(detection);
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
      const { exportPlateAsPng } = await import("../core/plateExporter.js");
      const fname = await exportPlateAsPng(buildCurrentPlateMeta(), 2);
      showToast(toolT(getLang(), "sbPngToast", { fname }), { type: "success", icon: "camera" });
    } catch (err) {
      showToast(String(err?.message || err), { type: "error" });
    }
  }

  async function triggerExportSvg() {
    try {
      const { exportPlateAsSvg } = await import("../core/plateExporter.js");
      const fname = exportPlateAsSvg(buildCurrentPlateMeta());
      showToast(toolT(getLang(), "sbSvgToast", { fname }), { type: "success", icon: "regions" });
    } catch (err) {
      showToast(String(err?.message || err), { type: "error" });
    }
  }

  async function openStudioDiagnosticsModal() {
    if (typeof document === "undefined") return;
    const en = isEn();

    const shell = mountModal({
      id: "studioDiagnostics",
      domId: "sa-diagnostics-modal"
    });
    const modal = shell.el;
    modal.innerHTML = `
      <div class="sa-modal-card sa-diag-card" role="dialog" aria-modal="true" aria-label="${toolT(getLang(), "sbDiagTitle")}">
        <div class="sa-modal-header">
          <h3>${uiIcon("diagnostics", { size: 14 })} ${toolT(getLang(), "sbDiagTitle")}</h3>
          <button type="button" class="sa-modal-close" id="sa-diag-close" aria-label="${toolT(getLang(), "msClose")}">✕</button>
        </div>
        <div class="sa-modal-body" id="sa-diag-body">
          <p class="sa-empty-hint">${toolT(getLang(), "sbDiagCollecting")}</p>
        </div>
      </div>
    `;

    const closeModal = () => shell.close("button");
    modal.querySelector("#sa-diag-close")?.addEventListener("click", closeModal);
    shell.focusFirst();

    const renderData = async () => {
      const body = modal.querySelector("#sa-diag-body");
      if (!body) return;
      const report = typeof deps.collectDiagnostics === "function"
        ? await deps.collectDiagnostics()
        : null;
      if (!report) {
        body.innerHTML = `<p class="sa-empty-hint">${toolT(getLang(), "sbDiagUnavail")}</p>`;
        return;
      }

      const latStr = report.audio.baseLatencyMs !== null
        ? `${report.audio.baseLatencyMs} ms${report.audio.outputLatencyMs !== null ? ` / out ${report.audio.outputLatencyMs} ms` : ""}`
        : toolT(getLang(), "sbDiagNa");
      const srStr = report.audio.sampleRate ? `${report.audio.sampleRate} Hz` : "—";
      const cachesStr = report.pwa.cacheKeys.length ? report.pwa.cacheKeys.join(", ") : toolT(getLang(), "sbDiagNone");
      const fb = report.frameBudget;

      body.innerHTML = `
        <div class="sa-diag-grid">
          <div class="sa-diag-box">
            <h4>${uiIcon("volume", { size: 14 })} ${toolT(getLang(), "sbDiagAudioSec")}</h4>
            <dl class="sa-diag-list">
              <dt>AudioContext</dt><dd>${report.audio.state}</dd>
              <dt>${toolT(getLang(), "sbDiagSr")}</dt><dd>${srStr}</dd>
              <dt>${toolT(getLang(), "sbDiagLat")}</dt><dd>${latStr}</dd>
              <dt>A4 / Timbre</dt><dd>${report.audio.a4Hz} Hz · ${report.audio.timbreProfile}</dd>
              <dt>${toolT(getLang(), "sbDiagActive")}</dt><dd>Mic: ${report.audio.pitchListening ? "ON" : "OFF"} · Drone: ${report.audio.droneActive ? "ON" : "OFF"} · Iqa': ${report.audio.iqaActive ? "ON" : "OFF"}</dd>
            </dl>
          </div>
          <div class="sa-diag-box">
            <h4>${uiIcon("bolt", { size: 14 })} ${toolT(getLang(), "sbDiagRafSec")}</h4>
            <dl class="sa-diag-list">
              <dt>${toolT(getLang(), "sbDiagFrames")}</dt><dd>${fb.totalRecorded} (${fb.samples} ${toolT(getLang(), "sbDiagWindow")})</dd>
              <dt>${toolT(getLang(), "sbDiagAvgPeak")}</dt><dd>${fb.avgMs} ms / ${fb.maxMs} ms</dd>
              <dt>${toolT(getLang(), "sbDiagOver")}</dt><dd>${fb.overBudgetTotal}</dd>
              <dt>Viewport</dt><dd>${report.viewport}</dd>
            </dl>
          </div>
          <div class="sa-diag-box">
            <h4>${uiIcon("packageBox", { size: 14 })} ${toolT(getLang(), "sbDiagPwaSec")}</h4>
            <dl class="sa-diag-list">
              <dt>${toolT(getLang(), "sbDiagNet")}</dt><dd>${report.online ? "Online" : "Offline"}</dd>
              <dt>Service Worker</dt><dd>${report.pwa.swStatus}${report.pwa.swScript ? ` (${report.pwa.swScript})` : ""}</dd>
              <dt>Caches</dt><dd class="sa-diag-mono">${cachesStr}</dd>
            </dl>
          </div>
          <div class="sa-diag-box">
            <h4>${uiIcon("save", { size: 14 })} localStorage</h4>
            <dl class="sa-diag-list">
              <dt>${toolT(getLang(), "sbDiagKeys")}</dt><dd>${report.storage.oudKeys} / ${report.storage.totalKeys}</dd>
              <dt>${toolT(getLang(), "sbDiagUsage")}</dt><dd>${report.storage.oudBytesLabel} (total ${report.storage.totalBytesLabel})</dd>
            </dl>
          </div>
        </div>
        <div class="sa-diag-actions">
          <button type="button" class="sa-pill-btn" id="sa-diag-refresh">${uiIcon("refresh", { size: 14 })} ${toolT(getLang(), "sbDiagRefresh")}</button>
          <button type="button" class="sa-pill-btn is-active" id="sa-diag-copy">${uiIcon("clipboard", { size: 14 })} ${toolT(getLang(), "sbDiagCopy")}</button>
        </div>
      `;

      body.querySelector("#sa-diag-refresh")?.addEventListener("click", () => { renderData(); });
      body.querySelector("#sa-diag-copy")?.addEventListener("click", () => {
        const json = JSON.stringify(report, null, 2);
        navigator.clipboard?.writeText?.(json).catch(() => {});
        showToast(toolT(getLang(), "sbDiagCopied"), { type: "success", icon: "clipboard", durationMs: 1800 });
      });
    };

    await renderData();
  }

  async function triggerExportMusicXml() {
    try {
      const st = deps.getState?.() || {};
      let list = deps.DB?.maqamat || [];
      if (st.mode === "JINS") list = deps.DB?.ajnas || [];
      else if (st.mode === "SCALE") list = deps.DB?.scales || [];
      else if (st.mode === "CHORD") list = deps.DB?.chords || [];
      const entity = list.find((x) => x.id === st.entityId) || list[0];
      if (!entity) return;
      const [{ buildMidiEventsFromEntity }, { buildMicrotonalMusicXml, downloadMusicXmlFile }] = await Promise.all([
        import("../core/midiExporter.js"),
        import("../core/musicXmlExporter.js")
      ]);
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
        toolT(getLang(), "sbXmlExported"),
        { type: "success", icon: "staff", durationMs: 2000 }
      );
    } catch (err) {
      showToast(String(err?.message || err), { type: "error" });
    }
  }

  async function triggerExportMidi(useSayr = false) {
    try {
      const st = deps.getState?.() || {};
      let list = deps.DB?.maqamat || [];
      if (st.mode === "JINS") list = deps.DB?.ajnas || [];
      else if (st.mode === "SCALE") list = deps.DB?.scales || [];
      else if (st.mode === "CHORD") list = deps.DB?.chords || [];
      const entity = list.find((x) => x.id === st.entityId) || list[0];
      if (!entity) return;
      const { buildMidiEventsFromEntity, buildMicrotonalMidiBytes, downloadMidiFile } = await import("../core/midiExporter.js");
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
        toolT(getLang(), "sbMidiExported"),
        { type: "success", icon: "chords", durationMs: 2000 }
      );
    } catch (err) {
      showToast(String(err?.message || err), { type: "error" });
    }
  }

  function openExportAndSnapshotsModal() {
    if (typeof document === "undefined") return;
    const shell = mountModal({
      id: "exportSnapshots",
      domId: "sa-export-snapshots-modal"
    });
    const modal = shell.el;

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
              <strong>${escapeHtml(s.name)}</strong>
              <div class="sa-saved-tuning-sub">${escapeHtml(s.state.mode)} · A4 ${escapeHtml(s.a4Hz)} Hz · ${escapeHtml(s.state.bpm)} BPM</div>
            </div>
            <div class="sa-saved-tuning-actions">
              <button type="button" class="sa-mini-chip" data-sa-load-snap="${escapeHtml(s.id)}">${toolT(getLang(), "sbSnapLoad")}</button>
              <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-del-snap="${escapeHtml(s.id)}">✕</button>
            </div>
          </div>`
            )
            .join("")
        : `<p class="sa-empty-hint">${toolT(getLang(), "sbSnapEmpty")}</p>`;

      modal.innerHTML = `
        <div class="sa-modal-card" role="dialog" aria-modal="true" aria-label="${toolT(getLang(), "sbExpTitle")}">
          <div class="sa-modal-header">
            <h3>${uiIcon("camera", { size: 14 })} ${toolT(getLang(), "sbExpTitle")}</h3>
            <button type="button" id="sa-close-export-modal" class="sa-mini-chip">✕</button>
          </div>

          <div class="sa-modal-section">
            <div class="sa-toolbar-label">${toolT(getLang(), "sbExpPlateLbl")} · ${lbl.title}</div>
            <div class="sa-export-btn-row">
              <button type="button" id="sa-do-export-png" class="sa-pill-btn is-active">${uiIcon("image", { size: 14 })} ${toolT(getLang(), "sbExpPngBtn")}</button>
              <button type="button" id="sa-do-export-svg" class="sa-pill-btn">${uiIcon("regions", { size: 14 })} ${toolT(getLang(), "sbExpSvgBtn")}</button>
              <button type="button" id="sa-do-export-midi-scale" class="sa-pill-btn">${uiIcon("chords", { size: 14 })} ${toolT(getLang(), "sbExpMidiScale")}</button>
              <button type="button" id="sa-do-export-midi-sayr" class="sa-pill-btn">${uiIcon("staff", { size: 14 })} ${toolT(getLang(), "sbExpMidiSayr")}</button>
              <button type="button" id="sa-do-export-musicxml" class="sa-pill-btn">${uiIcon("file", { size: 14 })} ${toolT(getLang(), "sbExpXmlBtn")}</button>
            </div>
          </div>

          <div class="sa-modal-section">
            <div class="sa-toolbar-label">${toolT(getLang(), "sbSnapSection")}</div>
            <div class="sa-snap-create-row">
              <input type="text" id="sa-new-snap-name" placeholder="${toolT(getLang(), "sbSnapPh")}" maxlength="64" />
              <button type="button" id="sa-btn-save-snap" class="sa-pill-btn is-active">＋ ${toolT(getLang(), "sbSave")}</button>
            </div>
            <div class="sa-saved-tuning-list">${snapsHtml}</div>
          </div>

          <div class="sa-modal-section">
            <div class="sa-toolbar-label">${toolT(getLang(), "opSectionTitle")}</div>
            <div class="sa-export-btn-row">
              <button type="button" id="sa-btn-oudpack-export" class="sa-pill-btn is-active">${uiIcon("packageBox", { size: 14 })} ${toolT(getLang(), "opExportBtn")}</button>
              <button type="button" id="sa-btn-oudpack-import" class="sa-pill-btn">${uiIcon("upload", { size: 14 })} ${toolT(getLang(), "opImportBtn")}</button>
            </div>
          </div>

          <div class="sa-modal-section">
            <div class="sa-toolbar-label">${toolT(getLang(), "sbBackupSec")}</div>
            <div class="sa-export-btn-row">
              <button type="button" id="sa-btn-backup-json" class="sa-pill-btn">${uiIcon("download", { size: 14 })} ${toolT(getLang(), "sbBackupExp")}</button>
              <label class="sa-pill-btn sa-file-label">
                ${uiIcon("upload", { size: 14 })} ${toolT(getLang(), "sbBackupImp")}
                <input type="file" id="sa-input-import-json" accept="application/json,.json" hidden />
              </label>
            </div>
          </div>
        </div>
      `;

      modal.querySelector("#sa-close-export-modal")?.addEventListener("click", () => shell.close("button"));

      modal.querySelector("#sa-do-export-png")?.addEventListener("click", triggerExportPng);
      modal.querySelector("#sa-do-export-svg")?.addEventListener("click", triggerExportSvg);
      modal.querySelector("#sa-do-export-midi-scale")?.addEventListener("click", () => triggerExportMidi(false));
      modal.querySelector("#sa-do-export-midi-sayr")?.addEventListener("click", () => triggerExportMidi(true));
      modal.querySelector("#sa-do-export-musicxml")?.addEventListener("click", triggerExportMusicXml);
      modal.querySelector("#sa-btn-oudpack-export")?.addEventListener("click", () => { shell.close("replace"); openOudpackExport(); });
      modal.querySelector("#sa-btn-oudpack-import")?.addEventListener("click", () => { shell.close("replace"); openOudpackImport(); });

      modal.querySelector("#sa-btn-save-snap")?.addEventListener("click", () => {
        const inp = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-new-snap-name"));
        const name = (inp?.value || "").trim() || lbl.title;
        saveSnapshot({
          name,
          state: deps.getState?.() || {},
          a4Hz: currentA4,
          clarityMode: currentClarity
        });
        showToast(toolT(getLang(), "sbSnapSaved", { name }), { type: "success", icon: "save" });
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
          showToast(toolT(getLang(), "sbSnapLoaded", { name: snap.name }), { type: "success", icon: "sparkle" });
          modal.remove();
        });
      });

      modal.querySelectorAll("[data-sa-del-snap]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-sa-del-snap") || "";
          deleteSnapshot(id);
          showToast(toolT(getLang(), "sbSnapDel"), { type: "info" });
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
        showToast(toolT(getLang(), "sbBackupToast"), { type: "success", icon: "" });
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
          showToast(toolT(getLang(), "sbBackupErr"), { type: "error" });
        }
      });
    };

    renderBody();
  }

  function openCustomTuningsDrawer() {
    if (typeof document === "undefined") return;
    const shell = mountModal({
      id: "customTunings",
      domId: "sa-custom-tunings-modal"
    });
    const modal = shell.el;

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
              <strong>${escapeHtml(t.name)}</strong>
              <div class="sa-saved-tuning-sub">${t.courses.map((c) => escapeHtml(c.label)).join(" – ")}</div>
            </div>
            <div class="sa-saved-tuning-actions">
              <button type="button" class="sa-mini-chip" data-sa-apply-tuning="${escapeHtml(t.id)}">${toolT(getLang(), "sbTunApply")}</button>
              <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-del-tuning="${escapeHtml(t.id)}">✕</button>
            </div>
          </div>`
            )
            .join("")
        : `<p class="sa-empty-hint">${toolT(getLang(), "sbTunEmpty")}</p>`;

      const courseInputsHtml = baseCourses
        .map(
          (c, idx) => `
        <label class="sa-course-edit-cell">
          <span>${t(getLang(), `courseOrd${idx + 1}`)} ${t(getLang(), "courseWord")}</span>
          <input type="number" min="24" max="144" step="1" data-sa-course-q="${idx}" value="${c.open_q}" />
          <small data-sa-course-lbl="${idx}">${c.label}</small>
        </label>`
        )
        .join("");

      modal.innerHTML = `
        <div class="sa-modal-card" role="dialog" aria-modal="true" aria-label="${toolT(getLang(), "sbTunAria")}">
          <div class="sa-modal-header">
            <h3>${uiIcon("sparkle", { size: 14 })} ${toolT(getLang(), "sbTunTitle")}</h3>
            <button type="button" id="sa-close-tunings-modal" class="sa-mini-chip">✕</button>
          </div>
          <div class="sa-modal-section">
            <label class="sa-field-label">
              <span>${toolT(getLang(), "sbTunNameLbl")}</span>
              <input type="text" id="sa-new-tuning-name" placeholder="${toolT(getLang(), "sbTunNamePh")}" maxlength="60" />
            </label>
            <div class="sa-course-edit-grid">${courseInputsHtml}</div>
            <button type="button" id="sa-btn-create-tuning" class="sa-pill-btn is-active">
              ＋ ${toolT(getLang(), "sbTunSaveBtn")}
            </button>
          </div>
          <div class="sa-modal-section">
            <h4>${toolT(getLang(), "sbTunSavedLib")}</h4>
            <div class="sa-saved-tuning-list">${savedListHtml}</div>
          </div>
        </div>
      `;

      modal.querySelector("#sa-close-tunings-modal")?.addEventListener("click", () => {
        shell.close("button");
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
          showToast(toolT(getLang(), "sbTunNeedName"), { type: "warn" });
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
        showToast(toolT(getLang(), "sbTunSaved", { name: created.name }), { type: "success" });
        renderModalBody();
      });

      modal.querySelectorAll("[data-sa-apply-tuning]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-sa-apply-tuning") || "";
          if (deps.DB?.tunings) mergeCustomTuningsIntoDb(deps.DB.tunings);
          if (typeof deps.onCustomTuningsChanged === "function") {
            deps.onCustomTuningsChanged(id);
          }
          showToast(toolT(getLang(), "sbTunApplied"), { type: "success" });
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
          showToast(toolT(getLang(), "sbTunDeleted"), { type: "info" });
          renderModalBody();
        });
      });
    };

    renderModalBody();
  }

  /**
   * Monta a micro-legenda contextual das camadas visuais (exibição gerenciada por liveNeckFx + botão no cabeçalho).
   */
  function mountTierMicroLegend() {
    if (typeof document === "undefined") return;
    const host =
      document.getElementById("sa-stage-footer-bar") ||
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

    if (currentClarity === NECK_CLARITY_MODES.FREE) {
      leg.innerHTML = `
        <span class="sa-legend-item"><i class="sa-dot sa-dot--free-semi"></i>${toolT(getLang(), "sbLegFreeSemi")}</span>
        <span class="sa-legend-item"><i class="sa-dot sa-dot--free-micro"></i>${toolT(getLang(), "sbLegFreeMicro")}</span>
        <span class="sa-legend-item">${toolT(getLang(), "sbLegFreeHint")}</span>
      `;
      return;
    }
    const showGhostItem = currentClarity === NECK_CLARITY_MODES.POSITION;
    leg.innerHTML = `
      <span class="sa-legend-item"><i class="sa-dot sa-dot--t1"></i>${toolT(getLang(), "sbLegRoot")}</span>
      <span class="sa-legend-item"><i class="sa-dot sa-dot--t2"></i>${toolT(getLang(), "sbLegPivot")}</span>
      <span class="sa-legend-item"><i class="sa-dot sa-dot--t3"></i>${toolT(getLang(), "sbLegTier3")}</span>
      ${showGhostItem ? `<span class="sa-legend-item"><i class="sa-dot sa-dot--ghost"></i>${toolT(getLang(), "sbLegGhost")}</span>` : ""}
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
    const shortFree = toolT(getLang(), "sbFreeMode");
    const fullFree = toolT(getLang(), "sbFreeExploration");

    const v1 = document.getElementById("cmd-val-1");
    if (v1) v1.textContent = shortFree;

    const v2 = document.getElementById("cmd-val-2");
    if (v2) v2.textContent = toolT(getLang(), "sbFreeExploration");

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
        target.closest("#btn-apply-entity") ||
        target.closest("#btn-set-root-from-selection") ||
        target.closest("#btn-dock-set-tonic")
      ) {
        window.setTimeout(exitToPosition, 0);
      }
    }, true);

    if (typeof window !== "undefined") {
      window.addEventListener("oud:entity-applied", () => {
        exitToPosition();
      });
    }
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
      TUNING: toolT(getLang(), "sbProfTun"),
      TAQSIM: toolT(getLang(), "sbProfTaq"),
      RHYTHM_EAR: toolT(getLang(), "sbProfRhy"),
      ZEN: toolT(getLang(), "sbProfZen")
    };
    showToast(
      toolT(getLang(), "sbProfToast", { name: names[profileId] || profileId }),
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

  /** @type {Promise<any> | null} */
  let meloLoadPromise = null;
  function ensureMeloCtrl() {
    if (meloCtrl) return Promise.resolve(meloCtrl);
    if (!meloLoadPromise) {
      meloLoadPromise = import("./melographView.js")
        .then((mod) => {
          meloCtrl = mod.createMelographController({
            getState: deps.getState,
            getPitchClasses24: deps.getPitchClasses24,
            getActiveStructure: (st) => getActiveStructure(st),
            getA4Hz: () => currentA4,
            isPitchListening: () => Boolean(deps.isPitchListening?.()),
            getInputMediaStream: () => deps.getInputMediaStream?.() || null,
            onOpenLivePitch: () => deps.onOpenLivePitch?.(),
            onPanelToggle: (isOpen) => {
              const btn = document.getElementById("sa-btn-hub-melo");
              if (btn) btn.classList.toggle("is-active", Boolean(isOpen));
            }
          });
          return meloCtrl;
        })
        .catch((err) => {
          meloLoadPromise = null;
          throw err;
        });
    }
    return meloLoadPromise;
  }
  function toggleMelographPanel() {
    ensureMeloCtrl().then((ctrl) => {
      if (ctrl?.togglePanel) ctrl.togglePanel();
      else ctrl?.toggleRecording?.();
    }).catch(() => {});
  }
  function toggleMelographRecording() {
    ensureMeloCtrl().then((ctrl) => ctrl?.toggleRecording?.()).catch(() => {});
  }

  pedalCtrl = createHandsFreePedalController({
    onTriggerAction: (actionId) => {
      const actMeta = HANDS_FREE_ACTIONS.find((a) => a.id === actionId);
      const actLabel = actMeta ? toolT(getLang(), actMeta.labelKey) : actionId;
      switch (actionId) {
        case "toggle_iqa": deps.onToggleIqa?.(); break;
        case "toggle_drone": deps.onToggleDrone?.(); break;
        case "play_active": deps.onPlayActive?.(); break;
        case "melo_rec": toggleMelographRecording(); break;
        case "melo_replay": ensureMeloCtrl().then((ctrl) => ctrl?.toggleAudioReplay?.()).catch(() => {}); break;
        case "next_sayr": deps.onStepSayrPhrase?.(1); break;
        case "prev_sayr": deps.onStepSayrPhrase?.(-1); break;
        case "cycle_clarity": {
          const modes = [NECK_CLARITY_MODES.POSITION, NECK_CLARITY_MODES.FIRST_OCTAVE, NECK_CLARITY_MODES.FULL_NECK];
          const idx = modes.indexOf(currentClarity);
          setClarityProgrammatically(modes[(idx + 1) % modes.length]);
          break;
        }
        case "toggle_zen": deps.onToggleZen?.(); break;
        case "panic_stop":
          meloCtrl?.stopAudioReplay?.();
          deps.onPanicStopAll?.();
          break;
        default: break;
      }
      showToast(toolT(getLang(), "hfTriggeredToast", { action: actLabel }), { type: "info", icon: "pedal", durationMs: 1400 });
    },
    onStateChange: () => {
      handsFreeModalCtrl?.refresh?.();
    }
  });

  /** @type {Promise<any> | null} */
  let handsFreeModalLoadPromise = null;
  function ensureHandsFreeModalCtrl() {
    if (handsFreeModalCtrl) return Promise.resolve(handsFreeModalCtrl);
    if (!handsFreeModalLoadPromise) {
      handsFreeModalLoadPromise = import("./handsFreeModalView.js")
        .then((mod) => {
          handsFreeModalCtrl = mod.createHandsFreeModalController({
            getLang,
            pedalCtrl
          });
          return handsFreeModalCtrl;
        })
        .catch((err) => {
          handsFreeModalLoadPromise = null;
          throw err;
        });
    }
    return handsFreeModalLoadPromise;
  }
  function openHandsFreeModal() {
    ensureHandsFreeModalCtrl().then((ctrl) => ctrl?.openModal?.()).catch(() => {});
  }

  if (typeof window !== "undefined" && !/** @type {any} */ (window).__oudZahfaLiveBridgeBound) {
    /** @type {any} */ (window).__oudZahfaLiveBridgeBound = true;
    window.addEventListener("oud:zahfa-live", (ev) => {
      const detail = /** @type {CustomEvent} */ (ev)?.detail;
      updateStaffZahfaLive(detail);
      if (detail?.active) {
        meloCtrl?.onLiveDetection?.(detail);
        taqsimCtrl?.onLiveDetection?.(detail);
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

  /** @type {Promise<any> | null} */
  let chordBuilderLoadPromise = null;
  function ensureChordBuilderCtrl() {
    if (chordBuilderCtrl) return Promise.resolve(chordBuilderCtrl);
    if (!chordBuilderLoadPromise) {
      chordBuilderLoadPromise = import("./chordBuilderView.js")
        .then((mod) => {
          chordBuilderCtrl = mod.createChordBuilderController({
            getState: deps.getState,
            DB: deps.DB,
            getPitchClasses24: deps.getPitchClasses24,
            getA4Hz: () => currentA4,
            playFreq: (freqHz, durSec = 1.0) => deps.onPlayFreq?.(freqHz, durSec),
            onSuspendPitch: (ms) => deps.onSuspendPitch?.(ms),
            onApplyBuiltChord: (chordId, rQ) => deps.onApplyBuiltChord?.(chordId, rQ)
          });
          return chordBuilderCtrl;
        })
        .catch((err) => {
          chordBuilderLoadPromise = null;
          throw err;
        });
    }
    return chordBuilderLoadPromise;
  }
  function openChordBuilderModal() {
    ensureChordBuilderCtrl().then((ctrl) => ctrl?.openModal?.()).catch(() => {});
  }

  /** @type {Promise<any> | null} */
  let motifLoadPromise = null;
  function ensureMotifCtrl() {
    if (motifCtrl) return Promise.resolve(motifCtrl);
    if (!motifLoadPromise) {
      motifLoadPromise = import("./motifStudioView.js")
        .then((mod) => {
          motifCtrl = mod.createMotifStudioController({
            onLoadScoreOnStaff: (payload) => deps.onLoadScoreOnStaff?.(payload),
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
          return motifCtrl;
        })
        .catch((err) => {
          motifLoadPromise = null;
          throw err;
        });
    }
    return motifLoadPromise;
  }
  function openMotifModal(tab) {
    ensureMotifCtrl().then((ctrl) => ctrl?.openModal?.(tab)).catch(() => {});
  }

  /** @type {Promise<any> | null} */
  let modalLabLoadPromise = null;
  function ensureModalLabCtrl() {
    if (modalLabCtrl) return Promise.resolve(modalLabCtrl);
    if (!modalLabLoadPromise) {
      modalLabLoadPromise = import("./modalLabView.js")
        .then((mod) => {
          modalLabCtrl = mod.createModalLabController({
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
          return modalLabCtrl;
        })
        .catch((err) => {
          modalLabLoadPromise = null;
          throw err;
        });
    }
    return modalLabLoadPromise;
  }
  function openModalLab(tab) {
    ensureModalLabCtrl().then((ctrl) => ctrl?.openModal?.(tab)).catch(() => {});
  }

  /** @type {Promise<any> | null} */
  let manualLoadPromise = null;
  function ensureManualCtrl() {
    if (manualCtrl) return Promise.resolve(manualCtrl);
    if (!manualLoadPromise) {
      manualLoadPromise = import("./manualModalView.js")
        .then((mod) => {
          manualCtrl = mod.createManualModalController({
            getState: deps.getState,
            DB: deps.DB
          });
          return manualCtrl;
        })
        .catch((err) => {
          manualLoadPromise = null;
          throw err;
        });
    }
    return manualLoadPromise;
  }
  function openManualModal(chapterId) {
    ensureManualCtrl().then((ctrl) => ctrl?.openModal?.(chapterId)).catch(() => {});
  }

  /** @type {Promise<any> | null} */
  let onboardingLoadPromise = null;
  function ensureOnboardingCtrl() {
    if (onboardingCtrl) return Promise.resolve(onboardingCtrl);
    if (!onboardingLoadPromise) {
      onboardingLoadPromise = import("./onboardingView.js")
        .then((mod) => {
          onboardingCtrl = mod.createOnboardingController({
            getState: deps.getState,
            onOpenLivePitch: () => deps.onOpenLivePitch?.(),
            onOpenStudyTab: () => deps.onOpenStudyTab?.(),
            onOpenPalette: () => paletteCtrl?.openPalette?.()
          });
          return onboardingCtrl;
        })
        .catch((err) => {
          onboardingLoadPromise = null;
          throw err;
        });
    }
    return onboardingLoadPromise;
  }
  function openOnboardingModal(step = 0) {
    ensureOnboardingCtrl().then((ctrl) => ctrl?.open?.(step)).catch(() => {});
  }
  function maybeAutoShowOnboardingLazy() {
    try {
      if (typeof window === "undefined") return;
      if (window.localStorage?.getItem("oud_onboarding_done_v1") === "1") return;
      if (window.location.hash.includes("les=")) {
        window.localStorage?.setItem("oud_onboarding_done_v1", "1");
        return;
      }
      window.setTimeout(() => {
        try {
          if (window.localStorage?.getItem("oud_onboarding_done_v1") === "1") return;
        } catch {
          return;
        }
        openOnboardingModal(0);
      }, 900);
    } catch {
      // modo privado
    }
  }

  /** @type {Promise<any> | null} */
  let earLoadPromise = null;
  function ensureEarCtrl() {
    if (earCtrl) return Promise.resolve(earCtrl);
    if (!earLoadPromise) {
      earLoadPromise = import("./earTrainerView.js")
        .then((mod) => {
          earCtrl = mod.createEarTrainerController({
            getState: deps.getState,
            getPitchClasses24: deps.getPitchClasses24,
            getA4Hz: () => currentA4,
            playFreq: (freqHz, durSec = 0.8) => deps.onPlayFreq?.(freqHz, durSec),
            onSuspendPitch: (ms) => deps.onSuspendPitch?.(ms),
            onEnsureLivePitch: () => deps.onOpenLivePitch?.()
          });
          return earCtrl;
        })
        .catch((err) => {
          earLoadPromise = null;
          throw err;
        });
    }
    return earLoadPromise;
  }
  function openEarTrainerModal() {
    ensureEarCtrl().then((ctrl) => ctrl?.openModal?.()).catch(() => {});
  }

  /** @type {Promise<any> | null} */
  let taqsimLoadPromise = null;
  function ensureTaqsimCtrl() {
    if (taqsimCtrl) return Promise.resolve(taqsimCtrl);
    if (!taqsimLoadPromise) {
      taqsimLoadPromise = import("./taqsimCoachView.js")
        .then((mod) => {
          taqsimCtrl = mod.createTaqsimCoachController({
            getState: deps.getState,
            DB: deps.DB,
            getPitchClasses24: deps.getPitchClasses24,
            isPitchListening: () => Boolean(deps.isPitchListening?.()),
            onOpenLivePitch: () => deps.onOpenLivePitch?.(),
            onApplyModulation: (maqamId) => {
              if (currentClarity === NECK_CLARITY_MODES.FREE) {
                setClarityProgrammatically(NECK_CLARITY_MODES.POSITION);
              }
              deps.onApplyEntity?.("MAQAM", maqamId);
              mountStageClarityBar();
              mountTierMicroLegend();
            },
            onVisibilityChange: () => mountStageClarityBar()
          });
          return taqsimCtrl;
        })
        .catch((err) => {
          taqsimLoadPromise = null;
          throw err;
        });
    }
    return taqsimLoadPromise;
  }
  function toggleTaqsimPanel() {
    ensureTaqsimCtrl().then((ctrl) => {
      ctrl?.togglePanel?.();
      mountStageClarityBar();
    }).catch(() => {});
  }

  /** @type {Promise<any> | null} */
  let setlistLoadPromise = null;
  function ensureSetlistCtrl() {
    if (setlistCtrl) return Promise.resolve(setlistCtrl);
    if (!setlistLoadPromise) {
      setlistLoadPromise = import("./setlistStageView.js")
        .then((mod) => {
          setlistCtrl = mod.createSetlistStageController({
            getState: deps.getState,
            DB: deps.DB,
            getPitchClasses24: deps.getPitchClasses24,
            getA4Hz: () => currentA4,
            getClarityMode: () => currentClarity,
            getAudioActivity: deps.getAudioActivity,
            onApplySetlistItem: (item) => {
              if (!item) return;
              currentA4 = saveA4Hz(clampA4Hz(item.a4Hz || 440));
              deps.onA4Changed?.(currentA4);
              setClarityProgrammatically(item.clarityMode || NECK_CLARITY_MODES.POSITION);
              deps.onRestoreSnapshotState?.({
                tuningId: item.tuningId,
                mode: item.mode,
                entityId: item.entityId,
                rootQ: item.rootQ,
                iqaId: item.iqaId,
                bpm: item.bpm,
                showStaff: item.showStaff
              });
              const act = deps.getAudioActivity?.() || {};
              if (Boolean(item.droneOn) !== Boolean(act.drone)) {
                deps.onToggleDrone?.();
              }
              mountStageClarityBar();
              mountTierMicroLegend();
              taqsimCtrl?.renderBar?.();
            },
            onEnterZenStage: () => deps.onToggleZen?.(),
            onAfterOudpackImport: () => {
              deps.onCustomMaqamatChanged?.(null);
              deps.onRequestRefresh?.();
              mountStageClarityBar();
            }
          });
          return setlistCtrl;
        })
        .catch((err) => {
          setlistLoadPromise = null;
          throw err;
        });
    }
    return setlistLoadPromise;
  }
  function openSetlistModal() {
    ensureSetlistCtrl().then((ctrl) => ctrl?.openModal?.()).catch(() => {});
  }
  function openOudpackExport() {
    ensureSetlistCtrl().then((ctrl) => ctrl?.openOudpackExportModal?.()).catch(() => {});
  }
  function openOudpackImport() {
    ensureSetlistCtrl().then((ctrl) => ctrl?.openOudpackImportModal?.()).catch(() => {});
  }

  if (typeof document !== "undefined" && document.body && document.body.dataset.saZenSetlistWatch !== "1") {
    document.body.dataset.saZenSetlistWatch = "1";
    const zenSetlistObs = new MutationObserver(() => {
      if (document.body?.getAttribute("data-zen") !== "true") return;
      if (setlistCtrl) {
        setlistCtrl.renderZenSetlistHud?.();
        return;
      }
      try {
        const raw = window.localStorage?.getItem("oud_setlists_v1");
        if (raw && raw.length > 4) {
          ensureSetlistCtrl().then((ctrl) => ctrl?.renderZenSetlistHud?.()).catch(() => {});
        }
      } catch {
        // Ignora storage bloqueado
      }
    });
    zenSetlistObs.observe(document.body, { attributes: true, attributeFilter: ["data-zen"] });
  }

  // Ponte virtual: cliques em joias do braço SVG alimentam o Coach de Taqsim sem microfone
  if (typeof document !== "undefined" && !/** @type {any} */ (document).__oudTaqsimNeckClickBound) {
    /** @type {any} */ (document).__oudTaqsimNeckClickBound = true;
    document.addEventListener("click", (ev) => {
      const target = /** @type {HTMLElement | null} */ (ev.target);
      const gem = target?.closest?.("[data-absq], [data-abs-q]");
      if (!gem || !gem.closest("#oud-neck")) return;
      const rawQ = gem.getAttribute("data-absq") ?? gem.getAttribute("data-abs-q");
      const absQ = Number(rawQ);
      if (Number.isFinite(absQ)) {
        taqsimCtrl?.onVirtualNote?.({ absQ });
      }
    });
  }

  // Botão rápido de Setlist no Zen Stage HUD
  if (typeof document !== "undefined") {
    const zenHud = document.getElementById("zen-floating-hud");
    if (zenHud && !document.getElementById("sa-btn-zen-setlist")) {
      const btnZenSl = document.createElement("button");
      btnZenSl.type = "button";
      btnZenSl.id = "sa-btn-zen-setlist";
      btnZenSl.innerHTML = `${uiIcon("folder", { size: 14 })} ${toolT(getLang(), "slZenBtn")}`;
      btnZenSl.addEventListener("click", () => openSetlistModal());
      const exitBtn = document.getElementById("btn-zen-exit");
      if (exitBtn && exitBtn.parentElement === zenHud) {
        zenHud.insertBefore(btnZenSl, exitBtn);
      } else {
        zenHud.appendChild(btnZenSl);
      }
    }
  }

  paletteCtrl = createCommandPaletteController({
    onOpenManual: (ch) => openManualModal(ch),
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
      showToast(toolT(getLang(), "sbClarityToast", { mode }), { type: "info", durationMs: 1600 });
    },
    onApplyWorkflowPreset: (profileId) => applyWorkflowFromBridge(profileId),
    onOpenMotifStudio: (tab) => openMotifModal(tab),
    onOpenMotifRecorder: () => ensureMotifCtrl().then((ctrl) => ctrl?.openRecorderDock?.()).catch(() => {}),
    onOpenModalLab: (tab) => openModalLab(tab),
    onOpenOnboarding: () => openOnboardingModal(0),
    onOpenDiagnostics: openStudioDiagnosticsModal,
    onOpenCustomTunings: openCustomTuningsDrawer,
    onOpenExportSnapshots: openExportAndSnapshotsModal,
    onExportMidi24: () => triggerExportMidi(false),
    onExportMusicXml: () => triggerExportMusicXml(),
    onOpenEarTrainer: () => openEarTrainerModal(),
    onOpenChordBuilder: () => openChordBuilderModal(),
    onStartWarmup10Min: () => coachCtrl?.startWarmup10Min(),
    onToggleMelograph: () => toggleMelographRecording(),
    onOpenHandsFreePedal: () => openHandsFreeModal(),
    onOpenRepertoirePieces: () => openMotifModal("repertoire"),
    onOpenMusicXmlImport: () => ensureMotifCtrl().then((ctrl) => ctrl?.openMusicXmlImport?.()).catch(() => {}),
    onToggleTaqsimCoach: () => toggleTaqsimPanel(),
    onOpenSetlistStage: () => openSetlistModal(),
    onExportOudpack: () => openOudpackExport(),
    onImportOudpack: () => openOudpackImport(),
    onToggleOudTab: () => {
      const enabled = deps.onToggleOudTab?.();
      showToast(toolT(getLang(), enabled ? "oudTabOnToast" : "oudTabOffToast"), { type: "info", icon: "staff", durationMs: 1700 });
    },
    onCycleDoubleCourseMode: () => {
      const order = ["single", "subtle", "luthier"];
      const cur = deps.getDoubleCourseMode?.() || "luthier";
      const next = order[(order.indexOf(cur) + 1) % order.length];
      const applied = deps.onSetDoubleCourseMode?.(next) || next;
      mountStageClarityBar();
      const lblKey = applied === "single" ? "dcSingle" : (applied === "subtle" ? "dcSubtle" : "dcLuthier");
      showToast(toolT(getLang(), "dcSwitchedToast", { mode: toolT(getLang(), lblKey) }), { type: "info", icon: "oud", durationMs: 1800 });
    },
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
      if (studioHubOpen && !target?.closest?.(".sa-studio-hub-wrap, #sa-studio-hub-popover, #btn-mob-tools")) {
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
        showToast(toolT(getLang(), "sbStudyLinkToast"), { type: "success", icon: "link" });
      } else if (target.closest("#btn-toggle-timbre")) {
        window.setTimeout(() => {
          showToast(toolT(getLang(), "sbToneSwitched"), { type: "info", icon: "oud", durationMs: 2000 });
        }, 40);
      } else if (target.closest("#btn-theme-toggle") || target.closest("#btn-toggle-theme")) {
        window.setTimeout(() => {
          const isL = deps.getState?.()?.theme === "light";
          showToast(isL ? "Nahar · Pergaminho" : "Layl · Modo Escuro", { type: "info", icon: "contrast", durationMs: 1800 });
        }, 40);
      } else if (target.closest(".study-apply-btn") || target.closest("[data-lesson-apply]")) {
        showToast(toolT(getLang(), "sbLessonPreset"), { type: "success", icon: "study", durationMs: 2000 });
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
      showToast(toolT(getLang(), "sbNewRoot"), { type: "success", icon: "target", durationMs: 1800 });
    },
    onClearSelection: () => deps.onClearSelection?.()
  });

  function bindA11yKeyboardSupport() {
    if (typeof document === "undefined" || document.body?.dataset.saA11yBound === "1") return;
    if (document.body) document.body.dataset.saA11yBound = "1";

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (hasOpenModal()) return;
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

  // Registro canônico de todos os modais para acesso determinístico (Hub, Paleta ⌘K, atalhos e testes)
  registerModal("teacherAssignment", openTeacherAssignmentModal);
  registerModal("studioDiagnostics", openStudioDiagnosticsModal);
  registerModal("exportSnapshots", openExportAndSnapshotsModal);
  registerModal("customTunings", openCustomTuningsDrawer);
  registerModal("handsFree", openHandsFreeModal);
  registerModal("chordBuilder", openChordBuilderModal);
  registerModal("motifStudio", openMotifModal);
  registerModal("modalLab", openModalLab);
  registerModal("manual", openManualModal);
  registerModal("onboarding", openOnboardingModal);
  registerModal("earTrainer", openEarTrainerModal);
  registerModal("setlistStage", openSetlistModal);
  registerModal("oudpackExport", openOudpackExport);
  registerModal("oudpackImport", openOudpackImport);

  bindA11yKeyboardSupport();
  maybeAutoShowOnboardingLazy();
  mountHeaderControlsButton();
  mountStageClarityBar();
  mountTierMicroLegend();
  syncFocusedStageLayout();
  ensureTunerAddonBar();
  liveFxCtrl?.renderInspectorStrip?.();
  bindNativeToastsAndFocusStage();
  bindAutoExitFreeMode();
  window.setTimeout(syncFreeModeSummary, 40);

  // --- Redesign "Ateliê Acústico": Barra Flutuante na Base + Pulso na Roseta ---
  function initAtelierBottomDeck() {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    const deck = document.getElementById("studio-deck");
    const collapseBtn = document.getElementById("btn-deck-collapse");
    const deckBody = document.getElementById("deck-body");
    if (!deck) return;

    const isDeckCollapsed = () => (
      deck.classList.contains("is-collapsed") ||
      deck.classList.contains("collapsed") ||
      deck.classList.contains("deck-collapsed") ||
      deck.classList.contains("atelier-deck-collapsed") ||
      collapseBtn?.getAttribute("aria-expanded") === "false" ||
      Boolean(deckBody?.hidden)
    );

    const syncAtelierDeckClass = () => {
      const col =
        collapseBtn?.getAttribute("aria-expanded") === "false" ||
        deck.classList.contains("collapsed") ||
        deck.classList.contains("is-collapsed") ||
        deck.classList.contains("deck-collapsed") ||
        Boolean(deckBody?.hidden);
      deck.classList.toggle("atelier-deck-collapsed", col);
    };

    if (collapseBtn) {
      const mo = new MutationObserver(syncAtelierDeckClass);
      mo.observe(collapseBtn, { attributes: true, attributeFilter: ["aria-expanded"] });
      collapseBtn.addEventListener("click", () => window.setTimeout(syncAtelierDeckClass, 0));
    }

    // Inicia recolhido como cápsula flutuante no desktop após todos os listeners montarem
    window.setTimeout(() => {
      const hasDeepStudyHash = /lesson=|assign=/.test(window.location.hash || "");
      if (window.innerWidth > 768 && !hasDeepStudyHash && !isDeckCollapsed()) {
        if (collapseBtn) collapseBtn.click();
        else deck.classList.add("atelier-deck-collapsed");
      }
      syncAtelierDeckClass();
    }, 0);

    // Clicar em qualquer aba quando recolhido expande suavemente a folha editorial
    deck.querySelectorAll(".deck-tab-btn").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        if (isDeckCollapsed()) {
          if (collapseBtn) collapseBtn.click();
          else deck.classList.remove("atelier-deck-collapsed", "is-collapsed", "collapsed", "deck-collapsed");
          window.setTimeout(syncAtelierDeckClass, 0);
        }
      });
    });

    // Pulso orgânico na roseta quando Drone, Ritmo ou Microfone estiverem ativos (pausado em background)
    /** @type {number | null} */
    let rosettePulseIntervalId = null;
    const syncRosettePulse = () => {
      const live = Boolean(
        deps.getIsDronePlaying?.() ||
        deps.getIsIqaPlaying?.() ||
        deps.isPitchListening?.()
      );
      document.body.classList.toggle("atelier-audio-live", live);
    };
    syncRosettePulseTimerState = () => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") {
        if (rosettePulseIntervalId !== null) {
          window.clearInterval(rosettePulseIntervalId);
          rosettePulseIntervalId = null;
        }
        return;
      }
      if (rosettePulseIntervalId === null) {
        syncRosettePulse();
        rosettePulseIntervalId = window.setInterval(syncRosettePulse, 600);
      }
    };
    syncRosettePulseTimerState();
  }
  initAtelierBottomDeck();

  return {
    getA4Hz: () => currentA4,
    getClarityMode: () => currentClarity,
    isStrobeEnabled: () => strobeEnabled,
    updateLiveTelemetry,
    stopCoachPractice: () => coachCtrl?.stopCallResponse?.(true),
    refreshCoach: () => coachCtrl?.renderCoachStrip?.(),
    syncModalDiffOverlay: () => modalLabCtrl?.syncDiffOverlayOnStage?.(),
    stopMotifStudio: () => motifCtrl?.stopPlayback?.(true),
    loadMotifFromHash: (raw) => ensureMotifCtrl().then((ctrl) => ctrl?.loadMotifFromHashParam?.(raw)).catch(() => {}),
    getMotifController: () => motifCtrl,
    notifyPwaUpdateAvailable: (onApplyUpdate) => {
      const en = isEn();
      showActionToast(
        en
          ? "New studio version ready offline"
          : "Nova versão do estúdio pronta em segundo plano",
        {
          actionLabel: toolT(getLang(), "sbReloadNow"),
          dismissLabel: toolT(getLang(), "sbLater"),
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
