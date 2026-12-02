// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
import {
  loadPracticeStats,
  loadMasteryMap,
  computeLessonReviewInfo,
  getDueReviews,
  formatRelativePracticeAge
} from "../core/spacedReview.js";

/**
 * Cria view de renderização do Guia de Estudos, dossiês teóricos e estudos técnicos.
 * @param {any} deps
 */
export function createStudyGuideView(deps) {
  const {
    getState,
    getActiveStudyModuleId,
    setActiveStudyModuleId,
    getActiveStudyLessonId,
    setActiveStudyLessonId,
    getAppliedStudyLessonId,
    getCompletedStudyLessons,
    getEtudePlaybackTimers,
    setEtudePlaybackTimers,
    getStudyModules,
    getAllStudyLessons,
    getStudyLessonById,
    getNextStudyLesson,
    localizeStudyModule,
    localizeStudyLesson,
    getLocalizedStudyDossier,
    getAvailableEtudeKinds,
    generateTechnicalEtude,
    getEtudeKindFilter,
    setEtudeKindFilter,
    getEtudeRootOverrideQ,
    setEtudeRootOverrideQ,
    getLockPhysicalTuning,
    setLockPhysicalTuning,
    copyStudyLessonLink,
    applyStudyLessonPreset,
    playStudyLessonExample,
    toggleStudyLessonComplete,
    saveStudyProgress,
    syncCommandBarSummaries,
    syncLiveTunerUI,
    openLiveTunerBar,
    toggleDroneAudio,
    toggleIqaPlayback,
    setActiveDeckTab,
    openGlossary,
    playPluckedNote,
    playCountInClick,
    clearSequenceTimers,
    suspendPitchDetection,
    escapeHtml,
    safeT,
  } = deps;
  let activeEtudeKind = typeof deps?.getActiveEtudeKind === "function" ? deps.getActiveEtudeKind() : "ALL";
  let activeStudyLevelFilter = typeof deps?.getActiveStudyLevelFilter === "function" ? deps.getActiveStudyLevelFilter() : "ALL";
  const STUDY_MODULES = typeof deps?.getStudyModules === "function" ? deps.getStudyModules() : [];

  const state = new Proxy({}, {
    get(_, prop) {
      const cur = getState();
      return cur[prop];
    },
    set(_, prop, val) {
      const cur = getState();
      cur[prop] = val;
      return true;
    },
  });

  let activeStudyModuleId = getActiveStudyModuleId();
  let activeStudyLessonId = getActiveStudyLessonId();
  let appliedStudyLessonId = getAppliedStudyLessonId();
  let completedStudyLessons = getCompletedStudyLessons();
  let etudeKindFilter = getEtudeKindFilter ? getEtudeKindFilter() : "ALL";
  let etudeRootOverrideQ = getEtudeRootOverrideQ ? getEtudeRootOverrideQ() : null;

  
  let _localHighlightedSequenceStep = typeof deps?.getHighlightedSequenceStep === "function" ? deps.getHighlightedSequenceStep() : -1;
  const readHighlightedStep = () =>
    typeof deps?.getHighlightedSequenceStep === "function"
      ? deps.getHighlightedSequenceStep()
      : _localHighlightedSequenceStep;
  const writeHighlightedStep = (v) => {
    _localHighlightedSequenceStep = v;
    if (typeof deps?.setHighlightedSequenceStep === "function") {
      deps.setHighlightedSequenceStep(v);
    }
  };
  let isEtudeLoopPlaying = typeof deps?.getIsEtudeLoopPlaying === "function" ? deps.getIsEtudeLoopPlaying() : false;
  let activeEtudeSpeed = typeof deps?.getActiveEtudeSpeed === "function" ? deps.getActiveEtudeSpeed() : 0.85;
  let etudeCountInEnabled = true;
  let etudeAutoRampEnabled = false;
  let etudeRampCycleCount = 0;
  let etudeEffectiveSpeed = activeEtudeSpeed;
  let etudeCountInBeat = 0;

  const isPitchListening = typeof deps?.isPitchListening === "function" ? deps.isPitchListening : () => false;
  const getOudTimbreProfile = typeof deps?.getOudTimbreProfile === "function" ? deps.getOudTimbreProfile : () => "syrian";
  const toggleOudTimbreProfileWithPreview = typeof deps?.toggleOudTimbreProfileWithPreview === "function" ? deps.toggleOudTimbreProfileWithPreview : () => {};
  const commitStatePatch = typeof deps?.commitStatePatch === "function" ? deps.commitStatePatch : () => {};
  const toggleZenMode = typeof deps?.toggleZenMode === "function" ? deps.toggleZenMode : () => {};
  const refreshAll = typeof deps?.refreshAll === "function" ? deps.refreshAll : () => {};
  const syncControlsWithState = typeof deps?.syncControlsWithState === "function" ? deps.syncControlsWithState : () => {};
  const clearAllActivePlayback = typeof deps?.clearAllActivePlayback === "function" ? deps.clearAllActivePlayback : () => {};
  const setAppliedStudyLessonId = typeof deps?.setAppliedStudyLessonId === "function"
    ? deps.setAppliedStudyLessonId
    : (v) => { appliedStudyLessonId = v; };

    let activeStudySubTab = "lesson";
  let lessonReadMode = "mission"; // "mission" | "dossier"
  let courseDrawerOpen = false;
  let isStudyDossierOpen = typeof deps?.getIsStudyDossierOpen === "function" ? Boolean(deps.getIsStudyDossierOpen()) : false;
  function getStudyPaneElement() {
    return /** @type {HTMLElement | null} */ (
      document.getElementById("deck-pane-study") ||
      document.querySelector('[data-deck-pane="study"]') ||
      document.querySelector('[data-deck-pane="guide"]')
    );
  }

function buildStudyDossierHtml(lessonId, isEn) {
  const dossier = getLocalizedStudyDossier(state.lang, lessonId);
  if (!dossier) return "";

  const tagsHtml = dossier.tags
    .map(tag => `<span class="study-dossier-chip">${tag}</span>`)
    .join("");

  const repertoireHtml = dossier.repertoire.map(ref => `
    <div class="study-rep-card">
      <div class="study-rep-head">
        <div>
          <div class="study-rep-piece">${ref.piece}</div>
          <div class="study-rep-artist">${ref.artist}</div>
        </div>
        <a class="ghost-btn compact-btn study-rep-link" href="${ref.searchUrl}" target="_blank" rel="noopener noreferrer" title="${isEn ? "Search reference recording on YouTube" : "Buscar gravação de referência no YouTube"}">
          ▶ ${isEn ? "Listen Ref" : "Buscar Áudio"}
        </a>
      </div>
      <div class="study-rep-note">
        <strong>${isEn ? "What to listen for:" : "O que observar na gravação:"}</strong> ${ref.listenFor}
      </div>
    </div>
  `).join("");

  return `
    <div class="study-dossier-shell ${isStudyDossierOpen ? "is-open" : ""}">
      <button type="button" class="study-dossier-toggle" aria-expanded="${isStudyDossierOpen ? "true" : "false"}">
        <span class="study-dossier-toggle-left">
          <span>${uiIcon("books", { size: 14 })}</span>
          <span>${isEn ? "Theoretical Dossier, Intonation & Repertoire" : "Dossiê Teórico, Intonação & Repertório"}</span>
        </span>
        <span class="study-dossier-toggle-right">
          ${isStudyDossierOpen
            ? (isEn ? "▾ Hide Dossier" : "▾ Recolher Dossiê")
            : (isEn ? "▸ Deep Dive" : "▸ Aprofundar")}
        </span>
      </button>

      ${isStudyDossierOpen ? `
        <div class="study-dossier-body">
          <div class="study-dossier-chips">${tagsHtml}</div>

          <div class="study-dossier-grid">
            <div class="study-dossier-card">
              <div class="study-dossier-card-title">${uiIcon("regions", { size: 14 })} ${isEn ? "Architecture & Modal Gravity" : "Arquitetura & Gravidade Modal"}</div>
              <p>${dossier.structure}</p>
            </div>
            <div class="study-dossier-card">
              <div class="study-dossier-card-title">${uiIcon("sliders", { size: 14 })} ${isEn ? "Intonation, Schools & Acoustics" : "Intonação, Escolas & Acústica"}</div>
              <p>${dossier.temperament}</p>
            </div>
            <div class="study-dossier-card is-pitfall">
              <div class="study-dossier-card-title">${uiIcon("warning", { size: 14 })} ${isEn ? "Common Pitfall & Fix" : "Armadilha Comum & Correção"}</div>
              <p>${dossier.pitfall}</p>
            </div>
          </div>

          <div class="study-rep-section">
            <div class="study-rep-section-title">${uiIcon("headphones", { size: 14 })} ${isEn ? "Guided Listening — Classic Repertoire & Masters" : "Escuta Guiada — Repertório & Mestres"}</div>
            <div class="study-rep-list">
              ${repertoireHtml}
            </div>
          </div>
        </div>
      ` : ""}
    </div>
  `;
}

function syncEtudeStepChips(activeIdx) {
  const pane = getStudyPaneElement();
  if (!pane) return;
  pane.querySelectorAll(".study-etude-step-chip").forEach((chip, i) => {
    chip.classList.toggle("is-playing", activeIdx === i);
  });
}

function stopTechnicalEtudePlayback(shouldRefresh = false) {
  const activeTimers = getEtudePlaybackTimers() || [];
  activeTimers.forEach(id => window.clearTimeout(id));
  setEtudePlaybackTimers([]);
  const hadStep = readHighlightedStep() !== -1 || isEtudeLoopPlaying;
  isEtudeLoopPlaying = false;
  if (typeof deps?.setIsEtudeLoopPlaying === "function") deps.setIsEtudeLoopPlaying(false);
  writeHighlightedStep(-1);
  syncEtudeStepChips(-1);
  if (shouldRefresh && hadStep) {
    refreshAll();
  }
}

function getEtudeKindLabel(kind, isEn) {
  if (kind === "BROKEN_THIRDS") return isEn ? "Broken 3rds" : "Terças (1-3-2)";
  if (kind === "GROUPS_OF_3") return isEn ? "3-Note Groups" : "Grupos de 3";
  if (kind === "BARIOLAGE_PEDAL") return isEn ? "Pedal & Risha" : "Pedal & Risha";
  return isEn ? "Microtonal Focus" : "Foco Microtonal";
}

function syncEtudeCountInBadge(beatNum) {
  etudeCountInBeat = beatNum;
  document.querySelectorAll(".study-etude-live-status").forEach((el) => {
    const isEn = state.lang !== "pt";
    if (beatNum > 0) {
      setIconButtonContent(el, "bell", isEn ? ` Count-in: ${beatNum} / 4` : ` Contagem: ${beatNum} / 4`, 14);
      el.classList.add("is-counting");
      el.classList.remove("is-ramping");
    } else if (isEtudeLoopPlaying && etudeAutoRampEnabled) {
      el.textContent = isEn
        ? `${uiIcon("bolt", { size: 14 })} Auto-speed active: ${etudeEffectiveSpeed.toFixed(2)}×`
        : `${uiIcon("bolt", { size: 14 })} Aceleração ativa: ${etudeEffectiveSpeed.toFixed(2)}×`;
      el.classList.remove("is-counting");
      el.classList.add("is-ramping");
    } else {
      el.textContent = "";
      el.classList.remove("is-counting", "is-ramping");
    }
  });
}

function playTechnicalEtudeSequence(lessonId, loop = false) {
  const lesson = getStudyLessonById(lessonId);
  if (!lesson) return;

  if (getAppliedStudyLessonId() !== lesson.id) {
    applyStudyLessonPreset(lesson.id, { playConfirmTone: false, scrollToStage: false });
  }

  clearAllActivePlayback();
  stopTechnicalEtudePlayback(false);

  const avail = getAvailableEtudeKinds(lesson);
  const chosenKind = avail.includes(activeEtudeKind) ? activeEtudeKind : avail[0];
  const spec = generateTechnicalEtude(state, lesson, chosenKind);
  if (!spec.steps.length) return;

  isEtudeLoopPlaying = Boolean(loop);
  if (typeof deps?.setIsEtudeLoopPlaying === "function") deps.setIsEtudeLoopPlaying(isEtudeLoopPlaying);
  etudeRampCycleCount = 0;
  etudeEffectiveSpeed = Math.max(0.45, Math.min(1.4, activeEtudeSpeed || 0.85));

  const runCycle = () => {
    const prevTimers = getEtudePlaybackTimers() || [];
    prevTimers.forEach(id => window.clearTimeout(id));
    const nextTimers = [];
    setEtudePlaybackTimers(nextTimers);

    const speedFactor = Math.max(0.45, Math.min(1.4, etudeEffectiveSpeed));
    syncEtudeCountInBadge(0);
    let elapsedMs = 0;

    spec.steps.forEach((st, idx) => {
      const dur = Math.max(135, Math.round(st.baseDurMs / speedFactor));
      const tId = window.setTimeout(() => {
        writeHighlightedStep(idx);
        syncEtudeStepChips(idx);
        const freq = 65.41 * Math.pow(2, (st.absQ * 50 + st.centsDev) / 1200);
        const vel = st.risha === "UP" ? 0.25 : 0.35;
        playPluckedNote(freq, Math.max(0.55, dur / 320), vel, { risha: st.risha });
        refreshAll();
      }, elapsedMs);
      nextTimers.push(tId);
      elapsedMs += dur;
    });

    const totalMs = elapsedMs + 180;
    suspendPitchDetection(totalMs + 350);

    const endId = window.setTimeout(() => {
      if (isEtudeLoopPlaying) {
        etudeRampCycleCount += 1;
        if (etudeAutoRampEnabled && etudeRampCycleCount % 2 === 0 && etudeEffectiveSpeed < 1.35) {
          etudeEffectiveSpeed = Number(Math.min(1.35, etudeEffectiveSpeed + 0.05).toFixed(2));
        }
        runCycle();
      } else {
        writeHighlightedStep(-1);
        syncEtudeStepChips(-1);
        syncEtudeCountInBadge(0);
        refreshAll();
      }
    }, totalMs);
    nextTimers.push(endId);
  };

  syncControlsWithState();
  renderStudyGuidePane();

  if (etudeCountInEnabled) {
    const firstBase = spec.steps[0]?.baseDurMs || 380;
    const beatMs = Math.max(260, Math.min(680, Math.round(firstBase / Math.max(0.5, etudeEffectiveSpeed))));
    const countTimers = [];
    setEtudePlaybackTimers(countTimers);
    suspendPitchDetection(beatMs * 4 + 300);

    for (let b = 0; b < 4; b++) {
      const tId = window.setTimeout(() => {
        syncEtudeCountInBadge(b + 1);
        if (typeof playCountInClick === "function") {
          playCountInClick(b === 0);
        }
      }, b * beatMs);
      countTimers.push(tId);
    }

    const startId = window.setTimeout(() => {
      runCycle();
    }, beatMs * 4);
    countTimers.push(startId);
  } else {
    runCycle();
  }
}

function buildTechnicalEtudesHtml(lesson, isEn) {
  if (!lesson) return "";
  const avail = getAvailableEtudeKinds(lesson);
  const chosenKind = avail.includes(activeEtudeKind) ? activeEtudeKind : avail[0];
  const spec = generateTechnicalEtude(state, lesson, chosenKind);

  const kindBtnsHtml = avail.map(k => `
    <button type="button" class="study-etude-kind-btn ${k === chosenKind ? "selected" : ""}" data-etude-kind="${k}">
      ${getEtudeKindLabel(k, isEn)}
    </button>
  `).join("");

  const speeds = [0.65, 0.85, 1.0];
  const speedBtnsHtml = speeds.map(sp => `
    <button type="button" class="study-etude-speed-btn ${Math.abs(activeEtudeSpeed - sp) < 0.02 ? "selected" : ""}" data-etude-speed="${sp}">
      ${sp.toFixed(2).replace(/\.00$/, ".0")}×
    </button>
  `).join("");

  const stepsStripHtml = spec.steps.slice(0, 12).map((st, idx) => {
    const arrow = st.risha === "DOWN" ? "↓" : "↑";
    const isHi = readHighlightedStep() === idx;
    return `
      <span class="study-etude-step-chip ${st.risha === "DOWN" ? "is-down" : "is-up"} ${isHi ? "is-playing" : ""}">
        <span class="risha-arrow">${arrow}</span>
        <strong>${st.noteName}</strong>
        ${st.degree ? `<small>${st.degree}</small>` : ""}
      </span>
    `;
  }).join("");

  return `
    <div class="study-etude-box">
      <div class="study-etude-top">
        <div>
          <div class="study-etude-kicker">${uiIcon("risha", { size: 14 })} ${isEn ? "Risha Exercise" : "Exercício de Risha"} · ${spec.title}</div>
          <div class="study-etude-sub">${spec.subtitle}</div>
        </div>
        <div class="segmented-pills">
          <div class="segmented-pills" role="group" aria-label="${isEn ? "Tempo speed" : "Velocidade"}">
            ${speedBtnsHtml}
          </div>
          <button type="button" class="plum-btn compact-btn btn-etude-play">
            ${isEn ? "▶ Play Etude" : "▶ Tocar Estudo"}
          </button>
          <button type="button" class="ghost-btn compact-btn btn-etude-loop ${isEtudeLoopPlaying ? "active-toggle" : ""}">
            ${isEtudeLoopPlaying ? (isEn ? " Stop Loop" : " Parar Loop") : " Loop"}
          </button>
          <button type="button" class="ghost-btn compact-btn btn-etude-countin ${etudeCountInEnabled ? "active-toggle" : ""}" title="${isEn ? "Audible 4-beat count-in before starting" : "Contagem prévia audível de 4 tempos antes de começar"}">
            ${uiIcon("bell", { size: 14 })} ${isEn ? "Count-in" : "Contagem"}
          </button>
          <button type="button" class="ghost-btn compact-btn btn-etude-ramp ${etudeAutoRampEnabled ? "active-toggle" : ""}" title="${isEn ? "Gradually increase speed (+5% every 2 loops)" : "Aumentar velocidade gradualmente (+5% a cada 2 loops)"}">
            ${uiIcon("bolt", { size: 14 })} ${isEn ? "Auto-Speed" : "Acelerar"}
          </button>
        </div>
      </div>

      <div class="study-etude-subrow">
        <div class="segmented-pills">
          ${kindBtnsHtml}
        </div>
        <span class="study-etude-live-status" aria-live="polite"></span>
      </div>

      ${stepsStripHtml ? `<div class="study-etude-steps">${stepsStripHtml}</div>` : ""}

      ${spec.focusTip ? `
        <div class="study-etude-tip">
          <strong>Risha &amp; ${isEn ? "Mechanics:" : "Mecânica:"}</strong> ${spec.focusTip}
        </div>
      ` : ""}
    </div>
  `;
}

function renderStudyGuidePane() {
  const pane = getStudyPaneElement();
  if (!pane) return;

  if (typeof deps?.getActiveStudyModuleId === "function") activeStudyModuleId = deps.getActiveStudyModuleId();
  if (typeof deps?.getActiveStudyLessonId === "function") activeStudyLessonId = deps.getActiveStudyLessonId();
  if (typeof deps?.getAppliedStudyLessonId === "function") appliedStudyLessonId = deps.getAppliedStudyLessonId();
  completedStudyLessons = getCompletedStudyLessons();
  const isIqaPlaying = typeof deps?.getIsIqaPlaying === "function" ? Boolean(deps.getIsIqaPlaying()) : false;
  const isTuningLocked = typeof getLockPhysicalTuning === "function" ? Boolean(getLockPhysicalTuning()) : false;

  const isEn = state.lang !== "pt";
  const allLessons = getAllStudyLessons();
  const totalCount = allLessons.length;
  const doneCount = completedStudyLessons.size;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const practiceStatsMap = loadPracticeStats();
  const masteryStageMap = loadMasteryMap();
  const dueReviews = getDueReviews(allLessons, practiceStatsMap, masteryStageMap, completedStudyLessons);

  const studyCountBadge =
    document.getElementById("deck-study-count");
  if (studyCountBadge) {
    studyCountBadge.textContent = `${doneCount}/${totalCount}`;
  }

  const currentMod = STUDY_MODULES.find(m => m.id === activeStudyModuleId) || STUDY_MODULES[0];
  const locMod = localizeStudyModule(state.lang, currentMod);

  let currentLesson = getStudyLessonById(activeStudyLessonId);
  if (!currentLesson || currentLesson.moduleId !== currentMod.id) {
    currentLesson = currentMod.lessons[0];
    if (currentLesson) {
      activeStudyLessonId = currentLesson.id;
      setActiveStudyLessonId(currentLesson.id);
    }
  }
  const locLesson = currentLesson ? localizeStudyLesson(state.lang, currentLesson) : null;
  const nextLesson = currentLesson ? getNextStudyLesson(currentLesson.id) : null;
  const isCurrentDone = currentLesson ? completedStudyLessons.has(currentLesson.id) : false;
  const isCurrentApplied = currentLesson ? appliedStudyLessonId === currentLesson.id : false;

  const visibleModules = activeStudyLevelFilter === "ALL"
    ? STUDY_MODULES
    : STUDY_MODULES.filter(m => m.level === activeStudyLevelFilter);

  const levelFilters = [
    { id: "ALL", pt: `Todos os níveis (${STUDY_MODULES.length} caps.)`, en: `All levels (${STUDY_MODULES.length} ch.)` },
    { id: "foundation", pt: " Base (Cap. 1–2)", en: " Foundation (Ch. 1–2)" },
    { id: "intermediate", pt: " Intermediário (Cap. 3–4)", en: " Intermediate (Ch. 3–4)" },
    { id: "advanced", pt: " Avançado (Cap. 5–7)", en: " Advanced (Ch. 5–7)" },
    { id: "mastery", pt: " Mestre (Cap. 8–10 · 18–19)", en: " Mastery (Ch. 8–10 · 18–19)" },
    { id: "world", pt: " Mundo & Estúdio (Cap. 11–17 · 20–21)", en: " World & Studio (Ch. 11–17 · 20–21)" }
  ];

  const levelOptionsHtml = levelFilters.map(lf => `
    <option value="${lf.id}" ${activeStudyLevelFilter === lf.id ? "selected" : ""}>${isEn ? lf.en : lf.pt}</option>
  `).join("");

  const curModIdx = Math.max(0, visibleModules.findIndex(m => m.id === currentMod.id));
  const prevMod = curModIdx > 0 ? visibleModules[curModIdx - 1] : null;
  const nextMod = curModIdx < visibleModules.length - 1 ? visibleModules[curModIdx + 1] : null;
  const chapterOptionsHtml = visibleModules.map(rawMod => {
    const m = localizeStudyModule(state.lang, rawMod);
    const modDone = rawMod.lessons.filter(l => completedStudyLessons.has(l.id)).length;
    const sel = rawMod.id === currentMod.id ? "selected" : "";
 return `<option value="${rawMod.id}" ${sel}>${m.title} (${modDone}/${rawMod.lessons.length})</option>`;
  }).join("");

  const lessonStepperHtml = currentMod.lessons.map(rawLes => {
    const les = localizeStudyLesson(state.lang, rawLes);
    const isSelected = currentLesson && rawLes.id === currentLesson.id;
    const isDone = completedStudyLessons.has(rawLes.id);
    const isApplied = appliedStudyLessonId === rawLes.id;

    return `
      <button type="button" class="study-lesson-pill ${isSelected ? "is-selected" : ""} ${isDone ? "is-done" : ""}" data-study-select="${rawLes.id}" aria-pressed="${isSelected ? "true" : "false"}">
        <span class="study-pill-status ${isDone ? "is-done" : ""}">${isDone ? "✓" : `#${les.number}`}</span>
        <span class="study-pill-text">
          <strong>${les.title}</strong>
          <small>${les.duration}</small>
        </span>
        ${isApplied ? `<span class="study-pill-live-dot" title="${isEn ? "Active on Oud" : "Ativa no Oud"}"></span>` : ""}
      </button>
    `;
  }).join("");

  // Normaliza 3 abas principais ("lesson" | "practice" | "notes")
  if (!["lesson", "practice", "notes"].includes(activeStudySubTab)) {
    activeStudySubTab = "lesson";
  }

  const etudeContentHtml = currentLesson ? buildTechnicalEtudesHtml(currentLesson, isEn) : "";

  const prevDossierOpen = isStudyDossierOpen;
  isStudyDossierOpen = true;
  const dossierContentHtml = currentLesson ? buildStudyDossierHtml(currentLesson.id, isEn) : "";
  isStudyDossierOpen = prevDossierOpen;

  const mainTabsMeta = [
    { id: "lesson", icon: "book", pt: "Guia da Lição", en: "Lesson Guide" },
    { id: "practice", icon: "target", pt: "Praticar", en: "Practice" },
    { id: "notes", icon: "pencil", pt: "Meu Progresso", en: "My Progress" }
  ];
  const mainTabsHtml = mainTabsMeta.map(tb => `
    <button type="button" class="study-subtab-btn ${activeStudySubTab === tb.id ? "is-active" : ""}" data-study-subtab="${tb.id}" role="tab" aria-selected="${activeStudySubTab === tb.id ? "true" : "false"}">
      <span class="ui-ico-slot" aria-hidden="true">${uiIcon(tb.icon, { size: 14 })}</span>
      <span>${isEn ? tb.en : tb.pt}</span>
    </button>
  `).join("");

  const lessonBodyHtml = locLesson && currentLesson ? `
    <div class="study-read-toolbar">
      <div class="study-read-switch" role="tablist" aria-label="${isEn ? "Lesson reading view" : "Modo de leitura da lição"}">
        <button type="button" class="study-read-pill ${lessonReadMode === "mission" ? "is-active" : ""}" data-lesson-read="mission" role="tab" aria-selected="${lessonReadMode === "mission" ? "true" : "false"}">
          <span>${uiIcon("oud", { size: 14 })}</span> <span>${isEn ? "Practical Mission" : "Missão Prática"}</span>
        </button>
        <button type="button" class="study-read-pill ${lessonReadMode === "dossier" ? "is-active" : ""}" data-lesson-read="dossier" role="tab" aria-selected="${lessonReadMode === "dossier" ? "true" : "false"}">
          <span>${uiIcon("books", { size: 14 })}</span> <span>${isEn ? "Deep Dive" : "Aprofundamento"}</span>
        </button>
      </div>
      <div class="study-read-links">
        <button type="button" class="ghost-btn compact-btn btn-study-glossary" data-term="${currentLesson.glossaryTerm}">
          ${uiIcon("book", { size: 14 })} ${isEn ? "Glossary" : "Ver no Glossário"}
        </button>
        ${currentLesson.openRadarHint ? `
          <button type="button" class="ghost-btn compact-btn btn-study-open-radar">
            ${uiIcon("compass", { size: 14 })} ${isEn ? "Related Scales" : "Escalas Vizinhas"}
          </button>
        ` : ""}
      </div>
    </div>

    ${lessonReadMode === "mission" ? `
      <div class="study-mission-grid">
        <article class="study-mission-card is-task">
          <div class="study-mission-label">${uiIcon("oud", { size: 14 })} ${isEn ? "What to practice on the Oud" : "O que praticar no braço"}</div>
          <p>${locLesson.task}</p>
        </article>
        <article class="study-mission-card is-ear">
          <div class="study-mission-label">${uiIcon("ear", { size: 14 })} ${isEn ? "Ear & technique tip" : "Dica de ouvido e técnica"}</div>
          <p>${locLesson.earTip}</p>
        </article>
      </div>
    ` : `
      <div class="study-dossier-clean-wrap">${dossierContentHtml}</div>
    `}
  ` : "";

  const teacherAssignment = typeof deps?.getTeacherAssignment === "function" ? deps.getTeacherAssignment() : null;
  const teacherAssignmentHtml = teacherAssignment ? `
    <aside class="study-teacher-assignment-banner" role="region" aria-label="${isEn ? "Teacher Assignment" : "Tarefa do Professor"}">
      <div class="study-assignment-head">
        <div class="study-assignment-title">
          <strong>${uiIcon("study", { size: 14 })} ${isEn ? "Weekly Assignment" : "Tarefa da Semana"}</strong>
          ${teacherAssignment.teacherName ? `<span class="study-assignment-by">${isEn ? "From" : "Prof."} ${escapeHtml(teacherAssignment.teacherName)}</span>` : ""}
          ${teacherAssignment.targetBpm ? `<span class="study-assignment-bpm">${uiIcon("target", { size: 14 })} ${teacherAssignment.targetBpm} BPM</span>` : ""}
        </div>
        <div class="study-assignment-actions">
          ${teacherAssignment.targetBpm ? `<button type="button" class="ghost-btn compact-btn btn-assignment-apply-bpm" data-bpm="${teacherAssignment.targetBpm}">${uiIcon("timer", { size: 14 })} ${isEn ? "Use BPM" : "Usar BPM"}</button>` : ""}
          <button type="button" class="ghost-btn compact-btn btn-assignment-dismiss" aria-label="${isEn ? "Dismiss assignment" : "Dispensar aviso"}">✕</button>
        </div>
      </div>
      ${teacherAssignment.note ? `<p class="study-assignment-note">${escapeHtml(teacherAssignment.note)}</p>` : ""}
    </aside>
  ` : "";

  const activeWorkspaceHtml = locLesson && currentLesson ? `
    <section class="study-workspace-card" aria-label="${locLesson.title}">
      ${teacherAssignmentHtml}
      <header class="study-workspace-head">
        <div class="study-workspace-title-block">
          <div class="study-workspace-kicker">
            <span class="ui-inline-label">${uiIcon(locMod.icon || "book", { size: 14 })} <span>${locMod.title}</span></span> · ${isEn ? `Lesson ${locLesson.number}/${totalCount}` : `Lição ${locLesson.number}/${totalCount}`}
            ${isCurrentApplied ? ` · <span class="study-live-tag">${isEn ? "Active" : "Ativa"}</span>` : ""}
          </div>
          <h3>${locLesson.title}</h3>
          <p class="study-workspace-summary">${locLesson.summary}</p>
        </div>

        <div class="study-workspace-actions">
          <button type="button" class="primary compact-btn btn-study-apply" data-lesson-id="${currentLesson.id}">
            ${isCurrentApplied ? (isEn ? " Reapply" : " Reaplicar") : (isEn ? "▶ Apply to Oud" : "▶ Aplicar no Oud")}
          </button>
          <button type="button" class="plum-btn compact-btn btn-study-audio" data-lesson-id="${currentLesson.id}">
            ${uiIcon("volume", { size: 14 })} ${isEn ? "Example" : "Exemplo"}
          </button>
          <button type="button" class="ghost-btn compact-btn btn-study-toggle-done ${isCurrentDone ? "selected" : ""}" data-lesson-id="${currentLesson.id}">
            ${isCurrentDone ? (isEn ? "✓ Done" : "✓ Concluída") : (isEn ? "○ Complete" : "○ Concluir")}
          </button>
          <span class="study-actions-sep" aria-hidden="true"></span>
          <button type="button" class="ghost-btn compact-btn study-icon-btn btn-study-lock-tuning ${isTuningLocked ? "selected active-toggle" : ""}" aria-pressed="${isTuningLocked ? "true" : "false"}" title="${isTuningLocked ? (isEn ? "Physical tuning locked" : "Afinação física travada") : (isEn ? "Lock physical Oud tuning" : "Manter afinação física")}">
            ${isTuningLocked ? "" : ""}
          </button>
          <button type="button" class="ghost-btn compact-btn study-icon-btn btn-study-copy-link" data-lesson-id="${currentLesson.id}" title="${isEn ? "Copy lesson link" : "Copiar link da lição"}">
            ${uiIcon("link", { size: 14 })}
          </button>
          ${nextLesson ? `
            <button type="button" class="ghost-btn compact-btn study-icon-btn btn-study-next" data-next-id="${nextLesson.id}" title="${isEn ? "Next lesson" : "Próxima lição"}">
              →
            </button>
          ` : ""}
        </div>
      </header>

      <div class="study-subtabs" role="tablist" aria-label="${isEn ? "Lesson workspace tabs" : "Abas da lição"}">
        ${mainTabsHtml}
      </div>

      <div class="study-subpane study-subpane-${activeStudySubTab}">
        ${activeStudySubTab === "lesson" ? lessonBodyHtml : ""}
        ${activeStudySubTab === "practice" ? `
          <div id="study-coach-host-slot" class="study-coach-host-slot" data-coach-tab="practice"></div>
          <div id="study-etude-source-pool" hidden>${etudeContentHtml}</div>
          <div id="study-etude-render-slot" class="study-etude-render-slot" hidden></div>
        ` : ""}
        ${activeStudySubTab === "notes" ? `
          <div id="study-coach-host-slot" class="study-coach-host-slot" data-coach-tab="notes"></div>
        ` : ""}
      </div>
    </section>
  ` : "";

  const courseDrawerHtml = courseDrawerOpen ? `
    <div class="study-course-drawer">
      <div class="study-nav-bar" style="margin-bottom:8px;">
        <div class="study-nav-selectors">
          <select id="study-level-select" class="study-level-select" aria-label="${isEn ? "Filter by level" : "Filtrar por nível"}">
            ${levelOptionsHtml}
          </select>
          <div class="study-chapter-nav">
            <button type="button" class="ghost-btn compact-btn" id="btn-study-prev-mod" ${prevMod ? `data-target-mod="${prevMod.id}"` : "disabled"} title="${isEn ? "Previous chapter" : "Capítulo anterior"}">◀</button>
            <select id="study-chapter-select" class="study-chapter-select" aria-label="${isEn ? "Select chapter" : "Selecionar capítulo"}">
              ${chapterOptionsHtml}
            </select>
            <button type="button" class="ghost-btn compact-btn" id="btn-study-next-mod" ${nextMod ? `data-target-mod="${nextMod.id}"` : "disabled"} title="${isEn ? "Next chapter" : "Próximo capítulo"}">▶</button>
          </div>
        </div>
        <div class="study-nav-progress">
          ${dueReviews.length > 0 ? `
            <button type="button" class="plum-btn compact-btn btn-study-jump-review" data-review-lesson-id="${dueReviews[0].lesson.id}">
              ${uiIcon("refresh", { size: 14 })} ${isEn ? `Review (${dueReviews.length})` : `Revisar (${dueReviews.length})`}
            </button>
          ` : ""}
          ${doneCount > 0 ? `
            <button type="button" class="ghost-btn compact-btn btn-study-reset" title="${isEn ? "Reset progress" : "Reiniciar progresso"}">
              ${uiIcon("undo", { size: 14 })} ${isEn ? "Reset" : "Zerar"}
            </button>
          ` : ""}
        </div>
      </div>
      <div class="study-lesson-stepper" role="group" aria-label="${locMod.title}">
        ${lessonStepperHtml}
      </div>
    </div>
  ` : "";

  pane.innerHTML = `
    <div class="study-topbar-slim">
      <button type="button" id="btn-toggle-course-drawer" class="ghost-btn compact-btn ${courseDrawerOpen ? "is-active" : ""}" aria-expanded="${courseDrawerOpen ? "true" : "false"}">
        ${uiIcon("books", { size: 14 })} ${isEn ? "Chapters & Index" : "Capítulos & Índice"} ${courseDrawerOpen ? "▴" : "▾"}
      </button>

      <div class="study-quick-stepper">
        <button type="button" class="ghost-btn compact-btn study-icon-btn" id="btn-study-prev-mod" ${prevMod ? `data-target-mod="${prevMod.id}"` : "disabled"} title="${isEn ? "Previous chapter" : "Capítulo anterior"}">◀</button>
        <div class="study-quick-pills">${lessonStepperHtml}</div>
        <button type="button" class="ghost-btn compact-btn study-icon-btn" id="btn-study-next-mod" ${nextMod ? `data-target-mod="${nextMod.id}"` : "disabled"} title="${isEn ? "Next chapter" : "Próximo capítulo"}">▶</button>
      </div>

      <div class="study-progress-meter" title="${doneCount}/${totalCount} (${pct}%)">
        <div class="study-progress-meta">
          <span>${doneCount}/${totalCount}</span>
          <strong>${pct}%</strong>
        </div>
        <div class="study-progress-track">
          <div class="study-progress-fill" style="width:${pct}%;"></div>
        </div>
      </div>
    </div>

    ${courseDrawerHtml}

    ${activeWorkspaceHtml}
  `;

  pane.querySelectorAll(".study-etude-kind-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = /** @type {any} */ (/** @type {HTMLElement} */ (btn).dataset.etudeKind);
      if (!k) return;
      stopTechnicalEtudePlayback(false);
      activeEtudeKind = k;
      if (typeof deps?.setActiveEtudeKind === "function") deps.setActiveEtudeKind(activeEtudeKind);
      renderStudyGuidePane();
    });
  });

  pane.querySelectorAll(".study-etude-speed-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const sp = parseFloat(/** @type {HTMLElement} */ (btn).dataset.etudeSpeed || "0.85");
      if (!Number.isFinite(sp)) return;
      activeEtudeSpeed = sp;
      if (typeof deps?.setActiveEtudeSpeed === "function") deps.setActiveEtudeSpeed(activeEtudeSpeed);
      if (isEtudeLoopPlaying && currentLesson) {
        playTechnicalEtudeSequence(currentLesson.id, true);
      } else {
        renderStudyGuidePane();
      }
    });
  });

  pane.querySelector(".btn-etude-play")?.addEventListener("click", () => {
    if (!currentLesson) return;
    playTechnicalEtudeSequence(currentLesson.id, false);
  });

  pane.querySelector(".btn-etude-loop")?.addEventListener("click", () => {
    if (!currentLesson) return;
    if (isEtudeLoopPlaying) {
      stopTechnicalEtudePlayback(true);
      renderStudyGuidePane();
    } else {
      playTechnicalEtudeSequence(currentLesson.id, true);
    }
  });

  pane.querySelector(".btn-etude-countin")?.addEventListener("click", () => {
    etudeCountInEnabled = !etudeCountInEnabled;
    renderStudyGuidePane();
  });

  pane.querySelector(".btn-etude-ramp")?.addEventListener("click", () => {
    etudeAutoRampEnabled = !etudeAutoRampEnabled;
    renderStudyGuidePane();
  });

  pane.querySelector("#study-level-select")?.addEventListener("change", (ev) => {
    const sel = /** @type {HTMLSelectElement} */ (ev.currentTarget);
    const lvl = /** @type {any} */ (sel.value || "ALL");
    activeStudyLevelFilter = lvl;
    if (typeof deps?.setActiveStudyLevelFilter === "function") deps.setActiveStudyLevelFilter(activeStudyLevelFilter);
    const matchingMods = lvl === "ALL"
      ? STUDY_MODULES
      : STUDY_MODULES.filter(m => m.level === lvl);
    if (matchingMods.length && !matchingMods.some(m => m.id === activeStudyModuleId)) {
      const nextMod = matchingMods[0];
      setActiveStudyModuleId(nextMod.id);
      const firstPending = nextMod.lessons.find(l => !completedStudyLessons.has(l.id)) || nextMod.lessons[0];
      if (firstPending) setActiveStudyLessonId(firstPending.id);
      saveStudyProgress();
    }
    renderStudyGuidePane();
  });

  pane.querySelectorAll(".study-lesson-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const lesId = /** @type {HTMLElement} */ (btn).dataset.studySelect;
      if (!lesId) return;
      setActiveStudyLessonId(lesId);
      saveStudyProgress();
      renderStudyGuidePane();
    });
  });

  pane.querySelectorAll("[data-study-subtab]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextSub = /** @type {HTMLElement} */ (btn).dataset.studySubtab || "mission";
      activeStudySubTab = nextSub;
      renderStudyGuidePane();
    });
  pane.querySelector("#btn-toggle-course-drawer")?.addEventListener("click", () => {
    courseDrawerOpen = !courseDrawerOpen;
    renderStudyGuidePane();
  });
  pane.querySelectorAll("[data-lesson-read]").forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-lesson-read");
      lessonReadMode = mode === "dossier" ? "dossier" : "mission";
      renderStudyGuidePane();
    });
  });

  });

  pane.querySelector(".study-dossier-toggle")?.addEventListener("click", () => {
    isStudyDossierOpen = !isStudyDossierOpen;
    if (typeof deps?.setIsStudyDossierOpen === "function") deps.setIsStudyDossierOpen(isStudyDossierOpen);
    renderStudyGuidePane();
  });

  pane.querySelectorAll(".study-level-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const lvl = /** @type {any} */ (/** @type {HTMLElement} */ (btn).dataset.studyLevel || "ALL");
      activeStudyLevelFilter = lvl
      if (typeof deps?.setActiveStudyLevelFilter === "function") deps.setActiveStudyLevelFilter(activeStudyLevelFilter);
      const matchingMods = lvl === "ALL"
        ? STUDY_MODULES
        : STUDY_MODULES.filter(m => m.level === lvl);
      if (matchingMods.length && !matchingMods.some(m => m.id === activeStudyModuleId)) {
        const nextMod = matchingMods[0];
        activeStudyModuleId = nextMod.id;
        setActiveStudyModuleId(nextMod.id);
        const firstPending = nextMod.lessons.find(l => !completedStudyLessons.has(l.id)) || nextMod.lessons[0];
        if (firstPending) {
          activeStudyLessonId = firstPending.id;
          setActiveStudyLessonId(firstPending.id);
        }
        saveStudyProgress();
      }
      renderStudyGuidePane();
    });
  });

  const switchStudyModule = (modId) => {
    if (!modId) return;
    setActiveStudyModuleId(modId);
    const foundMod = STUDY_MODULES.find(m => m.id === modId);
    if (foundMod && foundMod.lessons.length) {
      const firstUnfinished = foundMod.lessons.find(l => !completedStudyLessons.has(l.id)) || foundMod.lessons[0];
      setActiveStudyLessonId(firstUnfinished.id);
    }
    saveStudyProgress();
    renderStudyGuidePane();
  };

  pane.querySelector("#study-chapter-select")?.addEventListener("change", (ev) => {
    const sel = /** @type {HTMLSelectElement} */ (ev.currentTarget);
    switchStudyModule(sel.value);
  });
  pane.querySelector("#btn-study-prev-mod")?.addEventListener("click", (ev) => {
    const modId = /** @type {HTMLElement} */ (ev.currentTarget).dataset.targetMod;
    if (modId) switchStudyModule(modId);
  });
  pane.querySelector("#btn-study-next-mod")?.addEventListener("click", (ev) => {
    const modId = /** @type {HTMLElement} */ (ev.currentTarget).dataset.targetMod;
    if (modId) switchStudyModule(modId);
  });



  const refreshEtudePanel = () => {
    const curPane = getStudyPaneElement() || pane;
    const pool = curPane.querySelector("#study-etude-source-pool");
    const target = curPane.querySelector("#study-etude-host-slot") || curPane.querySelector("#study-etude-render-slot");
    if (!pool || !target) return;
    target.innerHTML = pool.innerHTML;

    target.querySelectorAll(".study-etude-kind-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = /** @type {any} */ (/** @type {HTMLElement} */ (btn).dataset.etudeKind);
        if (!k) return;
        stopTechnicalEtudePlayback(false);
        activeEtudeKind = k;
        if (typeof deps?.setActiveEtudeKind === "function") deps.setActiveEtudeKind(activeEtudeKind);
        renderStudyGuidePane();
      });
    });

    target.querySelectorAll(".study-etude-speed-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const sp = parseFloat(/** @type {HTMLElement} */ (btn).dataset.etudeSpeed || "0.85");
        if (!Number.isFinite(sp)) return;
        activeEtudeSpeed = sp;
        if (typeof deps?.setActiveEtudeSpeed === "function") deps.setActiveEtudeSpeed(activeEtudeSpeed);
        if (isEtudeLoopPlaying && currentLesson) {
          playTechnicalEtudeSequence(currentLesson.id, true);
        } else {
          renderStudyGuidePane();
        }
      });
    });

    target.querySelector(".btn-etude-play")?.addEventListener("click", () => {
      if (!currentLesson) return;
      playTechnicalEtudeSequence(currentLesson.id, false);
    });

    target.querySelector(".btn-etude-loop")?.addEventListener("click", () => {
      if (!currentLesson) return;
      if (isEtudeLoopPlaying) {
        stopTechnicalEtudePlayback(true);
        renderStudyGuidePane();
      } else {
        playTechnicalEtudeSequence(currentLesson.id, true);
      }
    });

    target.querySelector(".btn-etude-countin")?.addEventListener("click", () => {
      etudeCountInEnabled = !etudeCountInEnabled;
      renderStudyGuidePane();
    });

    target.querySelector(".btn-etude-ramp")?.addEventListener("click", () => {
      etudeAutoRampEnabled = !etudeAutoRampEnabled;
      renderStudyGuidePane();
    });
  };

  deps?.onRenderCoach?.();
  if (typeof window !== "undefined") { window.requestAnimationFrame(() => deps?.onRenderCoach?.()); }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("oud:study-pane-rendered"));
    window.requestAnimationFrame(() => refreshEtudePanel());
  }

  if (typeof window !== "undefined" && !pane.dataset.etudeDrillSyncBound) {
    pane.dataset.etudeDrillSyncBound = "1";
    window.addEventListener("oud:study-drill-changed", () => {
      window.requestAnimationFrame(() => refreshEtudePanel());
    });
  }

  pane.querySelectorAll(".study-mod-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const modId = /** @type {HTMLElement} */ (btn).dataset.studyModule;
      if (!modId) return;
      setActiveStudyModuleId(modId);
      const foundMod = STUDY_MODULES.find(m => m.id === modId);
      if (foundMod && foundMod.lessons.length) {
        const firstUnfinished = foundMod.lessons.find(l => !completedStudyLessons.has(l.id)) || foundMod.lessons[0];
        setActiveStudyLessonId(firstUnfinished.id);
      }
      saveStudyProgress();
      renderStudyGuidePane();
    });
  });

  pane.querySelectorAll(".study-lesson-card").forEach(card => {
    card.addEventListener("click", (ev) => {
      const targetEl = ev.target instanceof Element ? ev.target : null;
      if (targetEl?.closest("button")) return;
      const lesId = /** @type {HTMLElement} */ (card).dataset.studySelect;
      if (!lesId) return;
      setActiveStudyLessonId(lesId);
      saveStudyProgress();
      renderStudyGuidePane();
    });
  });

  pane.querySelector(".btn-study-lock-tuning")?.addEventListener("click", (ev) => {
    ev.stopPropagation();
    if (typeof setLockPhysicalTuning === "function") {
      setLockPhysicalTuning(!isTuningLocked);
    }
    renderStudyGuidePane();
  });

  pane.querySelector(".btn-study-copy-link")?.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const lesId = /** @type {HTMLElement | null} */ (ev.currentTarget)?.dataset.lessonId;
    if (lesId && typeof copyStudyLessonLink === "function") {
      copyStudyLessonLink(lesId);
    }
  });

  pane.querySelector(".btn-study-jump-review")?.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const lesId = /** @type {HTMLElement | null} */ (ev.currentTarget)?.dataset.reviewLessonId;
    if (!lesId) return;
    const targetLesson = getStudyLessonById(lesId);
    if (!targetLesson) return;
    activeStudyLevelFilter = "ALL";
    if (typeof deps?.setActiveStudyLevelFilter === "function") deps.setActiveStudyLevelFilter("ALL");
    setActiveStudyModuleId(targetLesson.moduleId);
    setActiveStudyLessonId(targetLesson.id);
    applyStudyLessonPreset(targetLesson.id, { playConfirmTone: true, scrollToStage: false });
  });

  pane.querySelectorAll(".btn-study-apply").forEach(btn => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const lesId = /** @type {HTMLElement} */ (btn).dataset.lessonId;
      if (lesId) applyStudyLessonPreset(lesId, { playConfirmTone: true, scrollToStage: true });
    });
  });

  pane.querySelectorAll(".btn-study-audio").forEach(btn => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const lesId = /** @type {HTMLElement} */ (btn).dataset.lessonId;
      if (lesId) playStudyLessonExample(lesId);
    });
  });

  pane.querySelectorAll(".btn-study-toggle-done").forEach(btn => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const lesId = /** @type {HTMLElement} */ (btn).dataset.lessonId;
      if (lesId) toggleStudyLessonComplete(lesId);
    });
  });

  pane.querySelector(".btn-study-next")?.addEventListener("click", (ev) => {
    const nextId = /** @type {HTMLElement | null} */ (ev.currentTarget)?.dataset.nextId;
    if (nextId) {
      applyStudyLessonPreset(nextId, { playConfirmTone: true, scrollToStage: false });
    }
  });

  pane.querySelector(".btn-study-live-pitch")?.addEventListener("click", () => {
    if (currentLesson && getAppliedStudyLessonId() !== currentLesson.id) {
      applyStudyLessonPreset(currentLesson.id, { playConfirmTone: false, scrollToStage: false });
    }
    openLiveTunerBar("MAQAM_24TET", true);
    renderStudyGuidePane();
  });

  pane.querySelector(".btn-study-timbre")?.addEventListener("click", () => {
    toggleOudTimbreProfileWithPreview();
  });

  pane.querySelector(".btn-study-drone")?.addEventListener("click", () => {
    const droneBtn = document.getElementById("btn-drone");
    if (droneBtn) {
      commitStatePatch({ droneActive: toggleDroneAudio(state.droneActive, state.rootQ, droneBtn) }, { syncControls: false, refresh: false });
    }
    syncCommandBarSummaries();
    syncLiveTunerUI();
    renderStudyGuidePane();
  });

  pane.querySelector(".btn-study-iqa")?.addEventListener("click", () => {
    if (currentLesson && getAppliedStudyLessonId() !== currentLesson.id) {
      applyStudyLessonPreset(currentLesson.id, { playConfirmTone: false, scrollToStage: false });
    }
    toggleIqaPlayback();
    syncLiveTunerUI();
    renderStudyGuidePane();
  });

  pane.querySelector(".btn-study-zen")?.addEventListener("click", () => {
    if (currentLesson && getAppliedStudyLessonId() !== currentLesson.id) {
      applyStudyLessonPreset(currentLesson.id, { playConfirmTone: false, scrollToStage: false });
    }
    toggleZenMode(true);
  });

  pane.querySelector(".btn-study-open-radar")?.addEventListener("click", () => {
    if (currentLesson && getAppliedStudyLessonId() !== currentLesson.id) {
      applyStudyLessonPreset(currentLesson.id, { playConfirmTone: false, scrollToStage: false });
    }
    setActiveDeckTab("modulation");
  });

  pane.querySelector(".btn-study-glossary")?.addEventListener("click", (ev) => {
    const termId = /** @type {HTMLElement | null} */ (ev.currentTarget)?.dataset.term;
    openGlossary(termId);
  });

  pane.querySelector(".btn-study-reset")?.addEventListener("click", () => {
    const msg = isEn
      ? "Reset all completed lessons in the Study Guide?"
      : "Deseja zerar o progresso de todas as lições do Guia de Estudos?";
    if (!window.confirm(msg)) return;
    completedStudyLessons.clear();
    activeStudyLevelFilter = "ALL"
    if (typeof deps?.setActiveStudyLevelFilter === "function") deps.setActiveStudyLevelFilter(activeStudyLevelFilter);
    setActiveStudyModuleId(STUDY_MODULES[0]?.id || "mod_foundation");
    setActiveStudyLessonId(STUDY_MODULES[0]?.lessons[0]?.id || "les_01_open_first_pos");
    setAppliedStudyLessonId(null);
    saveStudyProgress();
    syncCommandBarSummaries();
    renderStudyGuidePane();
  });
}

function ensureStudyGuideScaffold() {
  const deckTabs = document.querySelector(".deck-tabs");
  const deckBody = document.getElementById("deck-body") || document.querySelector(".deck-body");

  if (deckTabs && !deckTabs.querySelector('[data-deck-tab="study"], [data-deck-tab="guide"]')) {
    const tabBtn = document.createElement("button");
    tabBtn.type = "button";
    tabBtn.className = "deck-tab-btn";
    tabBtn.id = "tab-deck-study";
    tabBtn.dataset.deckTab = "study";
    tabBtn.setAttribute("role", "tab");
    tabBtn.setAttribute("aria-selected", "false");
    tabBtn.innerHTML = `
      <span>${uiIcon("study", { size: 14 })}</span>
      <span data-i18n="deckTabStudy">Guia de Estudos</span>
      <span class="deck-tab-count" id="deck-study-count">0/${getAllStudyLessons().length}</span>
    `;
    deckTabs.appendChild(tabBtn);
  }

  if (deckBody && !getStudyPaneElement()) {
    const pane = document.createElement("div");
    pane.className = "deck-pane";
    pane.id = "deck-pane-study";
    pane.dataset.deckPane = "study";
    pane.setAttribute("role", "tabpanel");
    deckBody.appendChild(pane);
  }
}

  return {
    getStudyPaneElement,
    buildStudyDossierHtml,
    stopTechnicalEtudePlayback,
    getEtudeKindLabel,
    playTechnicalEtudeSequence,
    buildTechnicalEtudesHtml,
    renderStudyGuidePane,
    ensureStudyGuideScaffold,
  };
}
