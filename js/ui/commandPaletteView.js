import { toolT } from "../core/i18nToolsLocales.js";
import { t, localizeGlossaryEntry } from "../core/i18n.js";
import { localizeStudyLesson } from "../core/studyGuide.js";
import { STUDIO_THEMES } from "../core/themes.js";
import { ARTISTIC_FORMS } from "./artisticFormRenderer.js";
// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
/**
 * Paleta de Comandos (K / Ctrl+K / /), Modal de Atalhos (?) e
 * Mini-Dock Global de Transporte de Áudio (Esc = Parar Tudo / Panic)
 * Migrado dos conceitos do String Atlas v7.8–v8.10 para o App Oud Visualizer (v3.10.0).
 */

import { showToast } from "./toastView.js";

function foldText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Cria e conecta a Paleta de Comandos (K), Modal de Atalhos (?) e Mini-Dock de Áudio.
 * @param {any} deps
 */
export function createCommandPaletteController(deps) {
  let paletteOpen = false;
  let shortcutsOpen = false;
  let activeIndex = 0;
  /** @type {any[]} */
  let filteredCommands = [];
  /** @type {number | null} */
  let dockPollTimer = null;

  const getLang = () => deps.getState?.()?.lang || "pt";
  const isEn = () => getLang() !== "pt";

  function isEditableTarget(el) {
    if (!el || !(el instanceof HTMLElement)) return false;
    const tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
  }

  function buildCommandCatalog() {
    const lg = getLang();
    const en = lg !== "pt";
    const DB = deps.DB || {};
    /** @type {any[]} */
    const list = [];

    const catAct = toolT(lg, "cpCatActions");
    list.push(
      {
        id: "act_stop_all",
        category: catAct,
        icon: "close",
        title: toolT(lg, "cpActPanic"),
        subtitle: "Esc",
        keywords: "stop parar silencio mute panic drone iqa",
        run: () => triggerPanicStop()
      },
      {
        id: "act_toggle_drone",
        category: catAct,
        icon: "volume",
        title: toolT(lg, "cpActDrone"),
        subtitle: "D",
        keywords: "drone pedal qarar tonica",
        run: () => deps.onToggleDrone?.()
      },
      {
        id: "act_toggle_iqa",
        category: catAct,
        icon: "rhythm",
        title: toolT(lg, "cpActIqa"),
        subtitle: "R",
        keywords: "ritmo iqa darbuka riq percussion",
        run: () => deps.onToggleIqa?.()
      },
      {
        id: "act_toggle_mic",
        category: catAct,
        icon: "mic",
        title: toolT(lg, "cpActTuner"),
        subtitle: "L",
        keywords: "mic microfone linha di interface afinador tuner strobe estrobo",
        run: () => deps.onToggleMic?.()
      },
      {
        id: "act_toggle_theme",
        category: catAct,
        icon: "palette",
        title: toolT(lg, "cpActTheme"),
        subtitle: "Layl ↔ Nahar",
        keywords: "tema claro escuro dark light layl nahar pergaminho",
        run: () => deps.onToggleTheme?.()
      },
      {
        id: "act_toggle_timbre",
        category: catAct,
        icon: "oud",
        title: toolT(lg, "cpActTimbre"),
        subtitle: toolT(lg, "cpActTimbreSub"),
        keywords: "timbre som sirio egipcio turco iraquiano bagda damasco cairo istambul syrian egyptian turkish iraqi karplus",
        run: () => deps.onToggleTimbre?.()
      },
      {
        id: "act_toggle_zen",
        category: catAct,
        icon: "zen",
        title: toolT(lg, "cpActZen"),
        subtitle: "F",
        keywords: "zen imersivo palco fullscreen foco",
        run: () => deps.onToggleZen?.()
      },
      {
        id: "act_export_png",
        category: catAct,
        icon: "image",
        title: toolT(lg, "cpActPng"),
        subtitle: "PNG 2×",
        keywords: "exportar prancha imagem png foto download",
        run: () => deps.onExportPng?.()
      },
      {
        id: "act_export_svg",
        category: catAct,
        icon: "regions",
        title: toolT(lg, "cpActSvg"),
        subtitle: "SVG",
        keywords: "exportar prancha vetor svg download",
        run: () => deps.onExportSvg?.()
      },
      {
        id: "act_snapshots",
        category: catAct,
        icon: "save",
        title: toolT(lg, "cpActSnap"),
        subtitle: "JSON",
        keywords: "snapshot sessao backup json salvar restaurar",
        run: () => deps.onOpenExportSnapshots?.()
      },
      {
        id: "act_melograph_rec",
        category: catAct,
        icon: "melograph",
        title: toolT(lg, "cpActMelo"),
        subtitle: "YIN · Heatmap",
        keywords: "melografo raio x taqsim heatmap intonacao cents gravar",
        run: () => deps.onToggleMelograph?.()
      },
      {
        id: "act_handsfree_pedal",
        cat: "Tools",
        icon: "pedal",
        title: toolT(lg, "hfHubTitle"),
        sub: toolT(lg, "hfHubSub"),
        keywords: "pedal midi bluetooth hid maos livres hands free page turner airturn",
        run: () => deps.onOpenHandsFreePedal?.()
      },
      {
        id: "act_double_course_mode",
        cat: "Tools",
        icon: "oud",
        title: toolT(lg, "dcTitle"),
        sub: `${toolT(lg, "dcSingle")} · ${toolT(lg, "dcSubtle")} · ${toolT(lg, "dcLuthier")}`,
        keywords: "ordens duplas double courses cordas fisicas karplus luthieria timbre",
        run: () => deps.onCycleDoubleCourseMode?.()
      },
      {
        id: "act_classical_repertoire",
        cat: "Tools",
        icon: "staff",
        title: toolT(lg, "cmdRepertoireTitle"),
        sub: toolT(lg, "cmdRepertoireSub"),
        keywords: "repertorio pecas khana taslim samai rast bayati kurd longa nahawand",
        run: () => deps.onOpenRepertoirePieces?.()
      },
      {
        id: "act_toggle_oud_tab",
        cat: "Tools",
        icon: "staff",
        title: toolT(lg, "cmdOudTabTitle"),
        sub: toolT(lg, "cmdOudTabSub"),
        keywords: "oud tab tablatura pauta cordas ordens leitura 24-tet",
        run: () => deps.onToggleOudTab?.()
      },
      {
        id: "act_taqsim_coach",
        cat: "Tools",
        icon: "dulab",
        title: toolT(lg, "cmdTaqsimTitle"),
        sub: toolT(lg, "cmdTaqsimSub"),
        keywords: "taqsim improviso arco istihlal intiqal dhirwa qafla coach 4 atos",
        run: () => deps.onToggleTaqsimCoach?.()
      },
      {
        id: "act_stage_setlist",
        cat: "Tools",
        icon: "folder",
        title: toolT(lg, "cmdSetlistTitle"),
        sub: toolT(lg, "cmdSetlistSub"),
        keywords: "setlist palco recital show zen stage ordem repertorio pedal",
        run: () => deps.onOpenSetlistStage?.()
      },
      {
        id: "act_export_oudpack",
        cat: "Tools",
        icon: "packageBox",
        title: toolT(lg, "cmdOudpackExpTitle"),
        sub: toolT(lg, "cmdOudpackExpSub"),
        keywords: "oudpack exportar pacote compartilhar setlist afinacao maqam professor",
        run: () => deps.onExportOudpack?.()
      },
      {
        id: "act_import_oudpack",
        cat: "Tools",
        icon: "upload",
        title: toolT(lg, "cmdOudpackImpTitle"),
        sub: toolT(lg, "cmdOudpackImpSub"),
        keywords: "oudpack importar pacote merge setlist afinacao maqam",
        run: () => deps.onImportOudpack?.()
      },
      {
        id: "act_import_musicxml",
        cat: "Tools",
        icon: "upload",
        title: toolT(lg, "cmdImportXmlTitle"),
        sub: toolT(lg, "cmdImportXmlSub"),
        keywords: "importar import musicxml xml partitura musescore dorico sibelius microtonal",
        run: () => deps.onOpenMusicXmlImport?.()
      },
      {
        id: "act_warmup_10m",
        category: catAct,
        icon: "timer",
        title: toolT(lg, "cpActRoutine"),
        subtitle: "3m + 4m + 3m",
        keywords: "aquecimento warmup rotina 10 min estudo guia licao",
        run: () => deps.onStartWarmup10Min?.()
      },
      {
        id: "act_chord_builder",
        category: catAct,
        icon: "chords",
        title: toolT(lg, "cpActChordBld"),
        subtitle: toolT(lg, "cpActChordBldSub"),
        keywords: "acorde chord builder construir montar voicing microtonal",
        run: () => deps.onOpenChordBuilder?.()
      },
      {
        id: "act_export_musicxml",
        category: catAct,
        icon: "file",
        title: toolT(lg, "cpActXml"),
        subtitle: toolT(lg, "cpActXmlSub"),
        keywords: "musicxml xml score partitura musescore dorico microtonal 24tet",
        run: () => deps.onExportMusicXml?.()
      },
      {
        id: "act_export_midi24",
        category: catAct,
        icon: "chords",
        title: toolT(lg, "cpActMidi"),
        subtitle: toolT(lg, "cpActMidiSub"),
        keywords: "midi mid export exportar daw microtonal pitch bend",
        run: () => deps.onExportMidi24?.()
      },
      {
        id: "act_ear_trainer",
        category: catAct,
        icon: "headphones",
        title: toolT(lg, "cpActEar"),
        subtitle: "b3 · 3- · 3 · Ajnas",
        keywords: "ear ouvido treino auditivo terca neutra sikah bayati hijaz rast",
        run: () => deps.onOpenEarTrainer?.()
      },
      {
        id: "act_custom_tunings",
        category: catAct,
        icon: "sparkle",
        title: toolT(lg, "cpActCustomTun"),
        subtitle: "6 ordens · 24-TET",
        keywords: "scordatura afinacao custom salvar tuning",
        run: () => deps.onOpenCustomTunings?.()
      },
      {
        id: "act_clarity_free",
        category: catAct,
        icon: "target",
        title: toolT(lg, "cpActClFree"),
        subtitle: toolT(lg, "cpActClFreeSub"),
        keywords: "clareza livre free clean cromatico",
        run: () => deps.onSetClarity?.("FREE")
      },
      {
        id: "act_clarity_pos",
        category: catAct,
        icon: "target",
        title: toolT(lg, "cpActClPos"),
        subtitle: toolT(lg, "cpActClPosSub"),
        keywords: "clareza posicao position janela",
        run: () => deps.onSetClarity?.("POSITION")
      },
      {
        id: "act_clarity_oct",
        category: catAct,
        icon: "target",
        title: toolT(lg, "cpActClOct"),
        subtitle: "0–12q",
        keywords: "clareza oitava octave 12",
        run: () => deps.onSetClarity?.("FIRST_OCTAVE")
      },
      {
        id: "act_clarity_full",
        category: catAct,
        icon: "target",
        title: toolT(lg, "cpActClFull"),
        subtitle: "0–24q",
        keywords: "clareza completo full neck espelho todo",
        run: () => deps.onSetClarity?.("FULL_NECK")
      },
      {
        id: "act_wf_tuning",
        category: catAct,
        icon: "oud",
        title: toolT(lg, "cpActProfTun"),
        subtitle: toolT(lg, "cpActProfTunSub"),
        keywords: "perfil studio afinacao luthieria tuner",
        run: () => deps.onApplyWorkflowPreset?.("TUNING")
      },
      {
        id: "act_wf_taqsim",
        category: catAct,
        icon: "dulab",
        title: toolT(lg, "cpActProfTaq"),
        subtitle: toolT(lg, "cpActProfTaqSub"),
        keywords: "perfil studio improviso taqsim sayr",
        run: () => deps.onApplyWorkflowPreset?.("TAQSIM")
      },
      {
        id: "act_wf_rhythm",
        category: catAct,
        icon: "rhythm",
        title: toolT(lg, "cpActProfRhy"),
        subtitle: toolT(lg, "cpActProfRhySub"),
        keywords: "perfil studio ritmo iqa ouvido ear",
        run: () => deps.onApplyWorkflowPreset?.("RHYTHM_EAR")
      },
      {
        id: "act_wf_zen",
        category: catAct,
        icon: "zen",
        title: toolT(lg, "cpActProfZen"),
        subtitle: toolT(lg, "cpActProfZenSub"),
        keywords: "perfil studio palco stage zen foco",
        run: () => deps.onApplyWorkflowPreset?.("ZEN")
      },
      {
        id: "act_scala_53tet",
        category: catAct,
        icon: "staff",
        title: toolT(lg, "cpActScala"),
        subtitle: toolT(lg, "cpActScalaSub"),
        keywords: "53tet 53-tet koma otomano turco scala scl entonacao microtonal temperamento",
        run: () => deps.onOpenModalLab?.("tuning")
      },
      {
        id: "act_modal_diff",
        category: catAct,
        icon: "scaleBalance",
        title: toolT(lg, "cpActDiff"),
        subtitle: toolT(lg, "cpActDiffSub"),
        keywords: "diff comparador comparar maqam contraste lab laboratorio",
        run: () => deps.onOpenModalLab?.("diff")
      },
      ...STUDIO_THEMES.map((th) => ({
        id: `act_theme_palette_${th.id}`,
        category: toolT(lg, "cpCatThemes"),
        icon: th.icon || "palette",
        title: `${toolT(lg, "cpThemePrefix")} ${t(lg, `theme_${th.id}_name`) || th.nameEn}`,
        subtitle: t(lg, `theme_${th.id}_sub`) || th.subtitleEn,
        keywords: `tema theme paleta ${th.id} ${th.artisticForm || ""} ${th.mode} ${th.namePt} ${th.nameEn}`,
        run: () => deps.onSelectThemePalette?.(th.id)
      })),
      {
        id: "act_artistic_form_auto",
        category: toolT(lg, "cpCatThemes"),
        icon: "luthierie",
        title: `${t(lg, "lblArtisticForm")}: ${t(lg, "artFormAuto")}`,
        subtitle: t(lg, "artFormAuto"),
        keywords: "forma form artistica silhueta auto tema instrument",
        run: () => deps.onSelectArtisticForm?.("auto")
      },
      ...ARTISTIC_FORMS.map((af) => {
        const keyCap = "artForm" + af.id.charAt(0).toUpperCase() + af.id.slice(1);
        const label = t(lg, keyCap) || af.nameEn;
        return {
          id: `act_artistic_form_${af.id}`,
          category: toolT(lg, "cpCatThemes"),
          icon: "luthierie",
          title: `${t(lg, "lblArtisticForm")}: ${label}`,
          subtitle: lg === "pt" ? af.subtitlePt : af.subtitleEn,
          keywords: `forma form artistica silhueta ${af.id} ${af.namePt} ${af.nameEn}`,
          run: () => deps.onSelectArtisticForm?.(af.id)
        };
      }),
      {
        id: "act_tap_tempo",
        category: catAct,
        icon: "timer",
        title: toolT(lg, "cpActTap"),
        subtitle: toolT(lg, "cpActTapSub"),
        keywords: "tap tempo bpm andamento ritmo iqa velocidade",
        run: () => deps.onTapTempo?.()
      },
      {
        id: "act_dulab_studio",
        category: catAct,
        icon: "note",
        title: toolT(lg, "cpActDulab"),
        subtitle: toolT(lg, "cpActDulabSub"),
        keywords: "dulab repertorio loop risha frase classico",
        run: () => deps.onOpenMotifStudio?.("dulab")
      },
      {
        id: "act_motif_recorder",
        category: catAct,
        icon: "record",
        title: toolT(lg, "cpActMotif"),
        subtitle: toolT(lg, "cpActMotifSub"),
        keywords: "gravar gravador motivo frase sequenciador loop recorder",
        run: () => deps.onOpenMotifRecorder?.()
      },
      {
        id: "act_modal_builder",
        category: catAct,
        icon: "lab",
        title: toolT(lg, "cpActJinsBld"),
        subtitle: toolT(lg, "cpActJinsBldSub"),
        keywords: "construtor builder jins maqam custom criar lab laboratorio",
        run: () => deps.onOpenModalLab?.("builder")
      },
      {
        id: "act_onboarding",
        category: catAct,
        icon: "sparkle",
        title: toolT(lg, "cpActTour"),
        subtitle: toolT(lg, "cpActTourSub"),
        keywords: "tour onboarding inicio guia introducao ajuda welcome",
        run: () => deps.onOpenOnboarding?.()
      },
      {
        id: "act_manual",
        category: catAct,
        icon: "books",
        title: toolT(lg, "cpActManual"),
        subtitle: toolT(lg, "cpActManualSub"),
        keywords: "manual instrucoes ajuda help guia pdf imprimir prancha cartao docs",
        run: () => deps.onOpenManual?.()
      },
      {
        id: "act_zahfa_snap",
        category: catAct,
        icon: "target",
        title: toolT(lg, "cpActZahfa"),
        subtitle: toolT(lg, "cpActZahfaSub"),
        keywords: "zahfa hazza slide glissando vibrato ima modal snap magnetico",
        run: () => deps.onToggleZahfaSnap?.()
      },
      {
        id: "act_diagnostics",
        category: catAct,
        icon: "diagnostics",
        title: toolT(lg, "cpActDiag"),
        subtitle: toolT(lg, "cpActDiagSub"),
        keywords: "diagnostico diagnostics audio latencia pwa cache performance fps",
        run: () => deps.onOpenDiagnostics?.()
      },
      {
        id: "act_shortcuts",
        category: catAct,
        icon: "keyboard",
        title: toolT(lg, "cpActShort"),
        subtitle: "?",
        keywords: "atalhos shortcuts teclado ajuda help",
        run: () => openShortcutsModal()
      }
    );

    (DB.maqamat || []).forEach((m) => {
      list.push({
        id: `maqam_${m.id}`,
        category: "Maqam",
        icon: "staff",
        title: m.name,
        subtitle: m.lower_jins ? `${m.lower_jins}` : "Maqam 24-TET",
        keywords: `maqam ${m.id} ${m.lower_jins || ""} ${m.description || ""}`,
        run: () => deps.onApplyEntity?.("MAQAM", m.id)
      });
    });

    (DB.ajnas || []).forEach((j) => {
      list.push({
        id: `jins_${j.id}`,
        category: "Jins",
        icon: "lab",
        title: j.name,
        subtitle: "Jins 24-TET",
        keywords: `jins ajnas ${j.id} ${j.description || ""}`,
        run: () => deps.onApplyEntity?.("JINS", j.id)
      });
    });

    (DB.scales || []).forEach((s) => {
      list.push({
        id: `scale_${s.id}`,
        category: toolT(lg, "cpCatScales"),
        icon: "globe",
        title: s.name,
        subtitle: s.bridge_text || "Scale",
        keywords: `escala scale modo mode ${s.id} ${s.bridge_text || ""} ${s.description || ""}`,
        run: () => deps.onApplyEntity?.("SCALE", s.id)
      });
    });

    (DB.chords || []).forEach((c) => {
      list.push({
        id: `chord_${c.id}`,
        category: toolT(lg, "cpCatChords"),
        icon: "sparkle",
        title: c.name,
        subtitle: c.short_symbol ? `(${c.short_symbol})` : "Voicing",
        keywords: `acorde chord voicing ${c.id} ${c.description || ""}`,
        run: () => deps.onApplyEntity?.("CHORD", c.id)
      });
    });

    (DB.tunings || []).forEach((tu) => {
      const courseStr = Array.isArray(tu.courses)
        ? tu.courses.map((c) => c.label).join("–")
        : "";
      list.push({
        id: `tuning_${tu.id}`,
        category: toolT(lg, "cpCatTunings"),
        icon: tu.isCustom ? "" : "",
        title: tu.name,
        subtitle: courseStr,
        keywords: `afinacao tuning mizan scordatura ${tu.id} ${courseStr}`,
        run: () => deps.onApplyTuning?.(tu.id)
      });
    });

    (DB.iqaat || []).forEach((iq) => {
      list.push({
        id: `iqa_${iq.id}`,
        category: toolT(lg, "cpCatRhythms"),
        icon: "rhythm",
        title: iq.name,
        subtitle: iq.default_bpm ? `${iq.default_bpm} BPM` : "Iqa'",
        keywords: `ritmo iqa iqaat groove ${iq.id}`,
        run: () => deps.onApplyIqa?.(iq.id)
      });
    });

    const lessons = typeof deps.getAllStudyLessons === "function" ? deps.getAllStudyLessons() : [];
    lessons.forEach((les, idx) => {
      const locLes = localizeStudyLesson(lg, les);
      const title = locLes?.title || (en ? (les.title_en || les.titleEn || les.title || les.id) : (les.titlePt || les.title || les.id));
      const sub = en
        ? `Lesson ${idx + 1}${les.level ? ` · ${les.level}` : ""}`
        : `Lição ${idx + 1}${les.level ? ` · ${les.level}` : ""}`;
      list.push({
        id: `lesson_${les.id}`,
        category: toolT(lg, "cpCatStudy"),
        icon: "study",
        title,
        subtitle: sub,
        keywords: `licao lesson aula estudo capitulo ${idx + 1} ${les.id} ${les.summary || ""}`,
        run: () => deps.onApplyLesson?.(les.id)
      });
    });

    const glossary = typeof deps.getGlossaryEntries === "function" ? deps.getGlossaryEntries() : [];
    glossary.forEach((g) => {
      const locG = localizeGlossaryEntry(lg, g);
      const term = locG?.term || (en ? (g.term_en || g.term || "") : (g.term || ""));
      list.push({
        id: `gloss_${g.id || term}`,
        category: toolT(lg, "cpCatGlossary"),
        icon: "book",
        title: term,
        subtitle: g.arabic || g.category || "Al-Mu'jam",
        keywords: `glossario glossary termo ${term} ${g.arabic || ""} ${g.category || ""}`,
        run: () => deps.onOpenGlossary?.(term)
      });
    });

    return list;
  }

  function triggerPanicStop() {
    deps.onPanicStopAll?.();
    updateAudioTransportDock();
    showToast(
      toolT(getLang(), "cpPanicToast"),
      { type: "info", icon: "close", durationMs: 1800 }
    );
  }

  function openPalette() {
    if (typeof document === "undefined") return;
    closeShortcutsModal();
    paletteOpen = true;
    activeIndex = 0;

    let root = document.getElementById("sa-command-palette-modal");
    if (!root) {
      root = document.createElement("div");
      root.id = "sa-command-palette-modal";
      root.className = "sa-modal-backdrop sa-palette-backdrop";
      document.body.appendChild(root);
    }

    const lg = getLang();
    const en = lg !== "pt";
    root.innerHTML = `
      <div class="sa-palette-card" role="dialog" aria-modal="true" aria-label="${toolT(lg, "cpTitle")}">
        <div class="sa-palette-input-row">
          <span class="sa-palette-search-icon" aria-hidden="true"></span>
          <input
            type="text"
            id="sa-palette-input"
            class="sa-palette-input"
            placeholder="${toolT(lg, "cpPlaceholder")}"
            autocomplete="off"
            spellcheck="false"
          />
          <kbd class="sa-kbd">Esc</kbd>
        </div>
        <div id="sa-palette-results" class="sa-palette-results" role="listbox"></div>
        <div class="sa-palette-footer">
          <span><kbd class="sa-kbd">↑↓</kbd> ${toolT(lg, "cpNavHint")}</span>
 <span><kbd class="sa-kbd"></kbd> ${toolT(lg, "cpRunHint")}</span>
          <span><kbd class="sa-kbd">?</kbd> ${toolT(lg, "cpShortHint")}</span>
        </div>
      </div>
    `;

    root.addEventListener("click", (ev) => {
      if (ev.target === root) closePalette();
    });

    const input = /** @type {HTMLInputElement | null} */ (document.getElementById("sa-palette-input"));
    const allCommands = buildCommandCatalog();

    const highlightActiveItem = () => {
      const resultsEl = document.getElementById("sa-palette-results");
      if (!resultsEl) return;
      resultsEl.querySelectorAll("[data-pal-idx]").forEach((el) => {
        const idx = Number(el.getAttribute("data-pal-idx"));
        const isSel = idx === activeIndex;
        el.classList.toggle("is-selected", isSel);
        el.setAttribute("aria-selected", isSel ? "true" : "false");
        if (isSel) el.scrollIntoView({ block: "nearest" });
      });
    };

    const executeCommandAt = (idx) => {
      const cmd = filteredCommands[idx];
      if (!cmd) return;
      closePalette();
      cmd.run();
    };

    const renderList = (queryText) => {
      const q = foldText(queryText);
      const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
      filteredCommands = tokens.length
        ? allCommands.filter((cmd) => {
            const hay = foldText(`${cmd.category} ${cmd.title} ${cmd.subtitle || ""} ${cmd.keywords || ""}`);
            return tokens.every((tok) => hay.includes(tok));
          })
        : allCommands.slice(0, 42);

      filteredCommands = filteredCommands.slice(0, 50);
      if (activeIndex >= filteredCommands.length) activeIndex = 0;

      const resultsEl = document.getElementById("sa-palette-results");
      if (!resultsEl) return;

      if (!filteredCommands.length) {
        resultsEl.innerHTML = `<div class="sa-palette-empty">${toolT(lg, "cpNoResults")}</div>`;
        return;
      }

      resultsEl.innerHTML = filteredCommands
        .map((cmd, idx) => {
          const selected = idx === activeIndex ? "is-selected" : "";
          return `
            <button type="button" class="sa-palette-item ${selected}" data-pal-idx="${idx}" role="option" aria-selected="${idx === activeIndex ? "true" : "false"}">
              <span class="sa-palette-item__icon" aria-hidden="true">${uiIcon(cmd.icon || "sparkle", { size: 15 })}</span>
              <span class="sa-palette-item__main">
                <span class="sa-palette-item__title">${escHtml(cmd.title)}</span>
                ${cmd.subtitle ? `<span class="sa-palette-item__sub">${escHtml(cmd.subtitle)}</span>` : ""}
              </span>
              <span class="sa-palette-item__cat">${escHtml(cmd.category)}</span>
            </button>
          `;
        })
        .join("");

      resultsEl.querySelectorAll("[data-pal-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          executeCommandAt(Number(btn.getAttribute("data-pal-idx")));
        });
        btn.addEventListener("mouseenter", () => {
          const idx = Number(btn.getAttribute("data-pal-idx"));
          if (Number.isFinite(idx) && idx !== activeIndex) {
            activeIndex = idx;
            highlightActiveItem();
          }
        });
      });
    };

    if (input) {
      input.addEventListener("input", () => {
        activeIndex = 0;
        renderList(input.value);
      });
      input.addEventListener("keydown", (ev) => {
        if (ev.key === "ArrowDown") {
          ev.preventDefault();
          if (filteredCommands.length) {
            activeIndex = (activeIndex + 1) % filteredCommands.length;
            highlightActiveItem();
          }
        } else if (ev.key === "ArrowUp") {
          ev.preventDefault();
          if (filteredCommands.length) {
            activeIndex = (activeIndex - 1 + filteredCommands.length) % filteredCommands.length;
            highlightActiveItem();
          }
        } else if (ev.key === "Enter") {
          ev.preventDefault();
          executeCommandAt(activeIndex);
        } else if (ev.key === "Escape") {
          ev.preventDefault();
          ev.stopPropagation();
          closePalette();
        }
      });
      renderList("");
      window.requestAnimationFrame(() => input.focus());
    }
  }

  function closePalette() {
    paletteOpen = false;
    document.getElementById("sa-command-palette-modal")?.remove();
  }

  function openShortcutsModal() {
    if (typeof document === "undefined") return;
    closePalette();
    shortcutsOpen = true;

    let modal = document.getElementById("sa-shortcuts-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sa-shortcuts-modal";
      modal.className = "sa-modal-backdrop";
      document.body.appendChild(modal);
    }

    const lg = getLang();
    const en = lg !== "pt";
    const rows = [
      ["K / Ctrl+K / /", toolT(lg, "cpShK")],
      ["?", toolT(lg, "cpShQ")],
      ["Esc", toolT(lg, "cpShEsc")],
      ["Space", toolT(lg, "cpShSpace")],
      ["D", toolT(lg, "cpActDrone")],
      ["R", toolT(lg, "cpActIqa")],
      ["L", toolT(lg, "cpActTuner")],
      ["F", toolT(lg, "cpActZen")],
      [toolT(lg, "cpShDblKey"), toolT(lg, "cpShDblDesc")]
    ];

    const rowsHtml = rows
      .map(
        ([k, desc]) => `
        <div class="sa-shortcut-row">
          <kbd class="sa-kbd sa-kbd--wide">${escHtml(k)}</kbd>
          <span>${escHtml(desc)}</span>
        </div>`
      )
      .join("");

    modal.innerHTML = `
      <div class="sa-modal-card sa-shortcuts-card" role="dialog" aria-modal="true" aria-label="${toolT(lg, "cpShortAria")}">
        <div class="sa-modal-header">
          <h3> ${toolT(lg, "cpShortTitle")}</h3>
          <button type="button" id="sa-close-shortcuts" class="sa-mini-chip">✕</button>
        </div>
        <div class="sa-shortcuts-list">${rowsHtml}</div>
      </div>
    `;

    modal.querySelector("#sa-close-shortcuts")?.addEventListener("click", closeShortcutsModal);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) closeShortcutsModal();
    });
  }

  function closeShortcutsModal() {
    shortcutsOpen = false;
    document.getElementById("sa-shortcuts-modal")?.remove();
  }

  let lastDockRenderKey = "";

  function updateAudioTransportDock() {
    if (typeof document === "undefined" || !document.body) return;
    const act = deps.getAudioActivity?.() || { drone: false, iqa: false, mic: false };
    const hasAny = Boolean(act.drone || act.iqa || act.mic);

    let dock = document.getElementById("sa-audio-transport-dock");
    if (!hasAny) {
      lastDockRenderKey = "";
      if (dock) dock.hidden = true;
      return;
    }

    if (!dock) {
      dock = document.createElement("div");
      dock.id = "sa-audio-transport-dock";
      dock.className = "sa-audio-dock";
      dock.setAttribute("role", "region");
      dock.setAttribute("aria-label", toolT(getLang(), "cpDockAria"));
      document.body.appendChild(dock);
    }

    const lg = getLang();
    const dockKey = `${act.drone ? 1 : 0}|${act.iqa ? 1 : 0}|${act.mic ? 1 : 0}|${lg}`;
    if (!dock.hidden && lastDockRenderKey === dockKey) return;
    lastDockRenderKey = dockKey;
    const badges = [];
    if (act.drone) {
      badges.push(`<button type="button" class="sa-dock-pill is-on" data-dock-act="drone"> Drone</button>`);
    }
    if (act.iqa) {
      badges.push(`<button type="button" class="sa-dock-pill is-on" data-dock-act="iqa"> Iqa'</button>`);
    }
    if (act.mic) {
      badges.push(`<button type="button" class="sa-dock-pill is-live" data-dock-act="mic">● ${toolT(lg, "cpDockLive")}</button>`);
    }

    dock.hidden = false;
    dock.innerHTML = `
      <div class="sa-dock-pills">${badges.join("")}</div>
      <button type="button" class="sa-dock-panic" id="sa-dock-panic-btn" title="Esc">
         ${toolT(lg, "cpDockStopAll")} <kbd class="sa-kbd">Esc</kbd>
      </button>
    `;

    dock.querySelector("[data-dock-act='drone']")?.addEventListener("click", () => {
      deps.onToggleDrone?.();
      window.setTimeout(updateAudioTransportDock, 40);
    });
    dock.querySelector("[data-dock-act='iqa']")?.addEventListener("click", () => {
      deps.onToggleIqa?.();
      window.setTimeout(updateAudioTransportDock, 40);
    });
    dock.querySelector("[data-dock-act='mic']")?.addEventListener("click", () => {
      deps.onToggleMic?.();
      window.setTimeout(updateAudioTransportDock, 70);
    });
    dock.querySelector("#sa-dock-panic-btn")?.addEventListener("click", triggerPanicStop);
  }

  function bindGlobalShortcuts() {
    if (typeof document === "undefined" || document.body?.dataset.saShortcutsBound === "1") return;
    if (document.body) document.body.dataset.saShortcutsBound = "1";

    document.addEventListener("keydown", (ev) => {
      const key = ev.key;
      const lower = key.toLowerCase();

      if ((ev.metaKey || ev.ctrlKey) && lower === "k") {
        ev.preventDefault();
        if (paletteOpen) closePalette();
        else openPalette();
        return;
      }

      if (key === "Escape") {
        if (paletteOpen) {
          ev.preventDefault();
          closePalette();
          return;
        }
        if (shortcutsOpen) {
          ev.preventDefault();
          closeShortcutsModal();
          return;
        }
        const earModal = document.getElementById("sa-ear-trainer-modal");
        if (earModal) {
          ev.preventDefault();
          earModal.remove();
          return;
        }
        const exportModal = document.getElementById("sa-export-snapshots-modal");
        if (exportModal) {
          ev.preventDefault();
          exportModal.remove();
          return;
        }
        const customModal = document.getElementById("sa-custom-tunings-modal");
        if (customModal) {
          ev.preventDefault();
          customModal.remove();
          return;
        }
        const act = deps.getAudioActivity?.() || { drone: false, iqa: false, mic: false };
        if (act.drone || act.iqa || act.mic) {
          triggerPanicStop();
        }
        return;
      }

      if (isEditableTarget(ev.target) || ev.metaKey || ev.ctrlKey || ev.altKey) {
        return;
      }

      if (key === "/") {
        ev.preventDefault();
        openPalette();
        return;
      }

      if (key === "?") {
        ev.preventDefault();
        if (shortcutsOpen) closeShortcutsModal();
        else openShortcutsModal();
        return;
      }

      if (paletteOpen || shortcutsOpen) return;

      if (key === " ") {
        if (ev.target instanceof HTMLElement && ev.target.tagName === "BUTTON") return;
        ev.preventDefault();
        deps.onPlayActive?.();
      } else if (lower === "d") {
        ev.preventDefault();
        deps.onToggleDrone?.();
        window.setTimeout(updateAudioTransportDock, 40);
      } else if (lower === "r") {
        ev.preventDefault();
        deps.onToggleIqa?.();
        window.setTimeout(updateAudioTransportDock, 40);
      } else if (lower === "l") {
        ev.preventDefault();
        deps.onToggleMic?.();
        window.setTimeout(updateAudioTransportDock, 80);
      }
    });
  }

  bindGlobalShortcuts();
  updateAudioTransportDock();

  function setPollingPaused(paused) {
    if (typeof window === "undefined") return;
    if (paused) {
      if (dockPollTimer !== null) {
        window.clearInterval(dockPollTimer);
        dockPollTimer = null;
      }
      return;
    }
    updateAudioTransportDock();
    if (dockPollTimer === null) {
      dockPollTimer = window.setInterval(updateAudioTransportDock, 600);
    }
  }

  if (typeof window !== "undefined") {
    setPollingPaused(typeof document !== "undefined" && document.visibilityState === "hidden");
  }

  return {
    openPalette,
    closePalette,
    openShortcutsModal,
    openShortcuts: openShortcutsModal,
    closeShortcutsModal,
    triggerPanicStop,
    updateAudioTransportDock,
    setPollingPaused,
    destroy: () => {
      setPollingPaused(true);
    }
  };
}
