// @ts-check
import { sanitizeExternalUrl, escapeHtml } from "../core/uiRuntime.js";
import { resolveBibliographyForLesson, getBibliographyHeading, formatCitationText } from "../core/bibliographyRegistry.js";
import { studyT } from "../core/i18nStudyLocales.js";
import { uiIcon, setIconButtonContent } from "./icons.js";
import { loadPracticeStats,
  loadMasteryMap,
  computeLessonReviewInfo,
  getDueReviews,
  formatRelativePracticeAge
} from "../core/spacedReview.js";

import { setSafeHtml } from '../core/safeDom.js';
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

  const biblioRefs = resolveBibliographyForLesson({
    studioId: "oud",
    lessonId: typeof lesson !== "undefined" ? lesson?.id : (state?.activeStudyLessonId || ""),
    moduleId: typeof lesson !== "undefined" ? lesson?.moduleId : "",
    textHint: [
      Array.isArray(dossier.tags) ? dossier.tags.join(" ") : "",
      dossier.structure || "",
      dossier.temperament || ""
    ].join(" "),
    maxItems: 3
  });
  const biblioHtml = biblioRefs.map(ref => `
    <li class="study-biblio-item">
      <div class="study-biblio-cite">${escapeHtml(formatCitationText(ref))}</div>
      <div class="study-biblio-note">${escapeHtml(state.lang === "pt" ? ref.notePt : ref.noteEn)}</div>
    </li>
  `).join("");

  const repertoireHtml = dossier.repertoire.map(ref => `
    <div class="study-rep-card">
      <div class="study-rep-head">
        <div>
          <div class="study-rep-piece">${ref.piece}</div>
          <div class="study-rep-artist">${escapeHtml(ref.artist)}</div>
        </div>
        <a class="ghost-btn compact-btn study-rep-link" href="${escapeHtml(sanitizeExternalUrl(ref.searchUrl) || "#")}" target="_blank" rel="noopener noreferrer" title="${studyT(state.lang, "sgListenRefTitle")}">
          ▶ ${studyT(state.lang, "sgListenRefBtn")}
        </a>
      </div>
      <div class="study-rep-note">
        <strong>${studyT(state.lang, "sgListenForLbl")}</strong> ${ref.listenFor}
      </div>
    </div>
  `).join("");

  return `
    <div class="study-dossier-shell ${isStudyDossierOpen ? "is-open" : ""}">
      <button type="button" class="study-dossier-toggle" aria-expanded="${isStudyDossierOpen ? "true" : "false"}">
        <span class="study-dossier-toggle-left">
          <span>${uiIcon("books", { size: 14 })}</span>
          <span>${studyT(state.lang, "sgDossierHeading")}</span>
        </span>
        <span class="study-dossier-toggle-right">
          ${isStudyDossierOpen
            ? studyT(state.lang, "sgHideDossier")
            : studyT(state.lang, "sgDeepDiveBtn")}
        </span>
      </button>

      ${isStudyDossierOpen ? `
        <div class="study-dossier-body">
          <div class="study-dossier-chips">${tagsHtml}</div>

          <div class="study-dossier-grid">
            <div class="study-dossier-card">
              <div class="study-dossier-card-title">${uiIcon("regions", { size: 14 })} ${studyT(state.lang, "sgCardArch")}</div>
              <p>${dossier.structure}</p>
            </div>
            <div class="study-dossier-card">
              <div class="study-dossier-card-title">${uiIcon("sliders", { size: 14 })} ${studyT(state.lang, "sgCardInton")}</div>
              <p>${dossier.temperament}</p>
            </div>
            <div class="study-dossier-card is-pitfall">
              <div class="study-dossier-card-title">${uiIcon("warning", { size: 14 })} ${studyT(state.lang, "sgCardPitfall")}</div>
              <p>${dossier.pitfall}</p>
            </div>
          </div>

          <div class="study-rep-section">
            <div class="study-rep-section-title">${uiIcon("headphones", { size: 14 })} ${studyT(state.lang, "sgRepTitle")}</div>
            <div class="study-rep-list">
              ${repertoireHtml}
            </div>
          </div>

          <div class="study-biblio-section">
            <div class="study-rep-section-title">${uiIcon("books", { size: 14 })} ${escapeHtml(getBibliographyHeading(state.lang))}</div>
            <ul class="study-biblio-list">${biblioHtml}</ul>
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
  if (kind === "BROKEN_THIRDS") return studyT(state.lang, "etBrokenShort");
  if (kind === "GROUPS_OF_3") return studyT(state.lang, "etGroupsShort");
  if (kind === "BARIOLAGE_PEDAL") return studyT(state.lang, "etPedalShort");
  return studyT(state.lang, "etMicroShort");
}

function syncEtudeCountInBadge(beatNum) {
  etudeCountInBeat = beatNum;
  document.querySelectorAll(".study-etude-live-status").forEach((el) => {
    const isEn = state.lang !== "pt";
    if (beatNum > 0) {
      setIconButtonContent(el, "bell", studyT(state.lang, "sgCountInLive", { beat: beatNum }), 14);
      el.classList.add("is-counting");
      el.classList.remove("is-ramping");
    } else if (isEtudeLoopPlaying && etudeAutoRampEnabled) {
      setSafeHtml(el, `${uiIcon("bolt", { size: 14 })} ${studyT(state.lang, "sgAutoSpeedLive", { spd: etudeEffectiveSpeed.toFixed(2) })}`);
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
          <div class="study-etude-kicker">${uiIcon("risha", { size: 14 })} ${studyT(state.lang, "sgRishaExercise")} · ${spec.title}</div>
          <div class="study-etude-sub">${spec.subtitle}</div>
        </div>
        <div class="segmented-pills">
          <div class="segmented-pills" role="group" aria-label="${studyT(state.lang, "sgTempoSpeedAria")}">
            ${speedBtnsHtml}
          </div>
          <button type="button" class="plum-btn compact-btn btn-etude-play">
            ${studyT(state.lang, "sgPlayEtude")}
          </button>
          <button type="button" class="ghost-btn compact-btn btn-etude-loop ${isEtudeLoopPlaying ? "active-toggle" : ""}">
            ${isEtudeLoopPlaying ? studyT(state.lang, "sgStopLoop") : " Loop"}
          </button>
          <button type="button" class="ghost-btn compact-btn btn-etude-countin ${etudeCountInEnabled ? "active-toggle" : ""}" title="${studyT(state.lang, "sgCountInTitle")}">
            ${uiIcon("bell", { size: 14 })} ${studyT(state.lang, "sgCountInBtn")}
          </button>
          <button type="button" class="ghost-btn compact-btn btn-etude-ramp ${etudeAutoRampEnabled ? "active-toggle" : ""}" title="${studyT(state.lang, "sgRampTitle")}">
            ${uiIcon("bolt", { size: 14 })} ${studyT(state.lang, "sgRampBtn")}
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
          <strong>Risha &amp; ${studyT(state.lang, "sgMechanicsLbl")}</strong> ${spec.focusTip}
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

  const studyCountBadge =
    document.getElementById("deck-study-count");
  if (studyCountBadge) {
    studyCountBadge.textContent = `${doneCount}/${totalCount}`;
  }

  if (!pane.classList.contains("active-pane")) {
    pane.dataset.studyDirty = "1";
    return;
  }
  delete pane.dataset.studyDirty;

  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const practiceStatsMap = loadPracticeStats();
  const masteryStageMap = loadMasteryMap();
  const dueReviews = getDueReviews(allLessons, practiceStatsMap, masteryStageMap, completedStudyLessons);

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
    { id: "ALL", label: studyT(state.lang, "sgLvlAll", { n: STUDY_MODULES.length }) },
    { id: "foundation", label: studyT(state.lang, "sgLvlFound") },
    { id: "intermediate", label: studyT(state.lang, "sgLvlInter") },
    { id: "advanced", label: studyT(state.lang, "sgLvlAdv") },
    { id: "mastery", label: studyT(state.lang, "sgLvlMast") },
    { id: "world", label: studyT(state.lang, "sgLvlWorld") }
  ];

  const levelOptionsHtml = levelFilters.map(lf => `
    <option value="${lf.id}" ${activeStudyLevelFilter === lf.id ? "selected" : ""}>${lf.label}</option>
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
        ${isApplied ? `<span class="study-pill-live-dot" title="${studyT(state.lang, "sgActiveOnOud")}"></span>` : ""}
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
    { id: "lesson", icon: "book", label: studyT(state.lang, "sgTabLesson") },
    { id: "practice", icon: "target", label: studyT(state.lang, "sgTabPractice") },
    { id: "notes", icon: "pencil", label: studyT(state.lang, "sgTabProgress") }
  ];
  const mainTabsHtml = mainTabsMeta.map(tb => `
    <button type="button" class="study-subtab-btn ${activeStudySubTab === tb.id ? "is-active" : ""}" data-study-subtab="${tb.id}" role="tab" aria-selected="${activeStudySubTab === tb.id ? "true" : "false"}">
      <span class="ui-ico-slot" aria-hidden="true">${uiIcon(tb.icon, { size: 14 })}</span>
      <span>${tb.label}</span>
    </button>
  `).join("");

  const lessonBodyHtml = locLesson && currentLesson ? `
    <div class="study-read-toolbar">
      <div class="study-read-switch" role="tablist" aria-label="${studyT(state.lang, "sgReadViewAria")}">
        <button type="button" class="study-read-pill ${lessonReadMode === "mission" ? "is-active" : ""}" data-lesson-read="mission" role="tab" aria-selected="${lessonReadMode === "mission" ? "true" : "false"}">
          <span>${uiIcon("oud", { size: 14 })}</span> <span>${studyT(state.lang, "sgPracticalMission")}</span>
        </button>
        <button type="button" class="study-read-pill ${lessonReadMode === "dossier" ? "is-active" : ""}" data-lesson-read="dossier" role="tab" aria-selected="${lessonReadMode === "dossier" ? "true" : "false"}">
          <span>${uiIcon("books", { size: 14 })}</span> <span>${studyT(state.lang, "sgDeepDive")}</span>
        </button>
      </div>
      <div class="study-read-links">
        <button type="button" class="ghost-btn compact-btn btn-study-glossary" data-term="${currentLesson.glossaryTerm}">
          ${uiIcon("book", { size: 14 })} ${studyT(state.lang, "sgGlossaryBtn")}
        </button>
        ${currentLesson.openRadarHint ? `
          <button type="button" class="ghost-btn compact-btn btn-study-open-radar">
            ${uiIcon("compass", { size: 14 })} ${studyT(state.lang, "sgRelatedScalesBtn")}
          </button>
        ` : ""}
      </div>
    </div>

    ${lessonReadMode === "mission" ? `
      <div class="study-mission-grid">
        <article class="study-mission-card is-task">
          <div class="study-mission-label">${uiIcon("oud", { size: 14 })} ${studyT(state.lang, "sgMissionPracticeLbl")}</div>
          <p>${locLesson.task}</p>
        </article>
        <article class="study-mission-card is-ear">
          <div class="study-mission-label">${uiIcon("ear", { size: 14 })} ${studyT(state.lang, "sgMissionEarLbl")}</div>
          <p>${locLesson.earTip}</p>
        </article>
      </div>
    ` : `
      <div class="study-dossier-clean-wrap">${dossierContentHtml}</div>
    `}
  ` : "";

  const teacherAssignment = typeof deps?.getTeacherAssignment === "function" ? deps.getTeacherAssignment() : null;
  const teacherAssignmentHtml = teacherAssignment ? `
    <aside class="study-teacher-assignment-banner" role="region" aria-label="${studyT(state.lang, "sgTeacherBannerAria")}">
      <div class="study-assignment-head">
        <div class="study-assignment-title">
          <strong>${uiIcon("study", { size: 14 })} ${studyT(state.lang, "sgWeeklyAssignment")}</strong>
          ${teacherAssignment.teacherName ? `<span class="study-assignment-by">${studyT(state.lang, "sgFromTeacher")} ${escapeHtml(teacherAssignment.teacherName)}</span>` : ""}
          ${teacherAssignment.targetBpm ? `<span class="study-assignment-bpm">${uiIcon("target", { size: 14 })} ${teacherAssignment.targetBpm} BPM</span>` : ""}
        </div>
        <div class="study-assignment-actions">
          ${teacherAssignment.targetBpm ? `<button type="button" class="ghost-btn compact-btn btn-assignment-apply-bpm" data-bpm="${teacherAssignment.targetBpm}">${uiIcon("timer", { size: 14 })} ${studyT(state.lang, "sgUseBpm")}</button>` : ""}
          <button type="button" class="ghost-btn compact-btn btn-assignment-dismiss" aria-label="${studyT(state.lang, "sgDismissAssign")}">✕</button>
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
            <span class="ui-inline-label">${uiIcon(locMod.icon || "book", { size: 14 })} <span>${locMod.title}</span></span> · ${studyT(state.lang, "sgLessonCounter", { num: locLesson.number, total: totalCount })}
            ${isCurrentApplied ? ` · <span class="study-live-tag">${studyT(state.lang, "sgActiveBadge")}</span>` : ""}
          </div>
          <h3>${locLesson.title}</h3>
          <p class="study-workspace-summary">${locLesson.summary}</p>
        </div>

        <div class="study-workspace-actions">
          <button type="button" class="primary compact-btn btn-study-apply" data-lesson-id="${currentLesson.id}">
            ${isCurrentApplied ? studyT(state.lang, "sgReapplyBtn") : studyT(state.lang, "sgApplyOudBtn")}
          </button>
          <button type="button" class="plum-btn compact-btn btn-study-audio" data-lesson-id="${currentLesson.id}">
            ${uiIcon("volume", { size: 14 })} ${studyT(state.lang, "sgExampleBtn")}
          </button>
          <button type="button" class="ghost-btn compact-btn btn-study-toggle-done ${isCurrentDone ? "selected" : ""}" data-lesson-id="${currentLesson.id}">
            ${isCurrentDone ? studyT(state.lang, "sgDoneBtn") : studyT(state.lang, "sgCompleteBtn")}
          </button>
          <span class="study-actions-sep" aria-hidden="true"></span>
          <button type="button" class="ghost-btn compact-btn study-icon-btn btn-study-lock-tuning ${isTuningLocked ? "selected active-toggle" : ""}" aria-pressed="${isTuningLocked ? "true" : "false"}" title="${isTuningLocked ? studyT(state.lang, "sgTuningLocked") : studyT(state.lang, "sgLockTuning")}">
            ${uiIcon("tuning", { size: 14 })}
          </button>
          <button type="button" class="ghost-btn compact-btn study-icon-btn btn-study-copy-link" data-lesson-id="${currentLesson.id}" title="${studyT(state.lang, "sgCopyLinkTitle")}">
            ${uiIcon("link", { size: 14 })}
          </button>
          ${nextLesson ? `
            <button type="button" class="ghost-btn compact-btn study-icon-btn btn-study-next" data-next-id="${nextLesson.id}" title="${studyT(state.lang, "sgNextLessonTitle")}">
              →
            </button>
          ` : ""}
        </div>
      </header>

      <div class="study-subtabs" role="tablist" aria-label="${studyT(state.lang, "sgWorkspaceTabsAria")}">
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
      <div class="study-nav-bar">
        <div class="study-nav-selectors">
          <select id="study-level-select" class="study-level-select" aria-label="${studyT(state.lang, "sgFilterLevelAria")}">
            ${levelOptionsHtml}
          </select>
          <div class="study-chapter-nav">
            <button type="button" class="ghost-btn compact-btn btn-study-prev-mod" data-study-nav="prev" ${prevMod ? `data-target-mod="${prevMod.id}"` : "disabled"} title="${studyT(state.lang, "sgPrevChapterTitle")}">◀</button>
            <select id="study-chapter-select" class="study-chapter-select" aria-label="${studyT(state.lang, "sgSelectChapterAria")}">
              ${chapterOptionsHtml}
            </select>
            <button type="button" class="ghost-btn compact-btn btn-study-next-mod" data-study-nav="next" ${nextMod ? `data-target-mod="${nextMod.id}"` : "disabled"} title="${studyT(state.lang, "sgNextChapterTitle")}">▶</button>
          </div>
        </div>
        <div class="study-nav-progress">
          ${dueReviews.length > 0 ? `
            <button type="button" class="plum-btn compact-btn btn-study-jump-review" data-review-lesson-id="${dueReviews[0].lesson.id}">
              ${uiIcon("refresh", { size: 14 })} ${studyT(state.lang, "sgReviewCount", { n: dueReviews.length })}
            </button>
          ` : ""}
          ${doneCount > 0 ? `
            <button type="button" class="ghost-btn compact-btn btn-study-reset" title="${studyT(state.lang, "sgResetTitle")}">
              ${uiIcon("undo", { size: 14 })} ${studyT(state.lang, "sgResetBtn")}
            </button>
          ` : ""}
        </div>
      </div>
    </div>
  ` : "";

  setSafeHtml(pane, `
    <div class="study-topbar-slim">
      <button type="button" id="btn-toggle-course-drawer" class="ghost-btn compact-btn ${courseDrawerOpen ? "is-active" : ""}" aria-expanded="${courseDrawerOpen ? "true" : "false"}">
        ${uiIcon("books", { size: 14 })} ${studyT(state.lang, "sgChaptersIndex")} ${courseDrawerOpen ? "▴" : "▾"}
      </button>

      <div class="study-quick-stepper">
        <button type="button" class="ghost-btn compact-btn study-icon-btn btn-study-prev-mod" id="btn-study-prev-mod" data-study-nav="prev" ${prevMod ? `data-target-mod="${prevMod.id}"` : "disabled"} title="${studyT(state.lang, "sgPrevChapterTitle")}">◀</button>
        <div class="study-quick-pills">${lessonStepperHtml}</div>
        <button type="button" class="ghost-btn compact-btn study-icon-btn btn-study-next-mod" id="btn-study-next-mod" data-study-nav="next" ${nextMod ? `data-target-mod="${nextMod.id}"` : "disabled"} title="${studyT(state.lang, "sgNextChapterTitle")}">▶</button>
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
  `);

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
  pane.querySelectorAll(".btn-study-prev-mod, .btn-study-next-mod").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      const modId = /** @type {HTMLElement} */ (ev.currentTarget).dataset.targetMod;
      if (modId) switchStudyModule(modId);
    });
  });

  // Centraliza horizontalmente a lição ativa no carrossel mobile sem rolar a página na vertical
  const quickPillsEl = pane.querySelector(".study-quick-pills");
  const activePillEl = quickPillsEl?.querySelector(".study-lesson-pill.is-selected");
  if (quickPillsEl instanceof HTMLElement && activePillEl instanceof HTMLElement && quickPillsEl.scrollWidth > quickPillsEl.clientWidth + 4) {
    const targetLeft = activePillEl.offsetLeft - (quickPillsEl.clientWidth - activePillEl.clientWidth) / 2;
    quickPillsEl.scrollLeft = Math.max(0, targetLeft);
  }



  const refreshEtudePanel = () => {
    const curPane = getStudyPaneElement() || pane;
    const pool = curPane.querySelector("#study-etude-source-pool");
    const target = curPane.querySelector("#study-etude-host-slot") || curPane.querySelector("#study-etude-render-slot");
    if (!pool || !target) return;
    target.replaceChildren(...Array.from(pool.childNodes).map((n) => n.cloneNode(true)));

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
    const msg = studyT(state.lang, "sgResetConfirm");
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
    setSafeHtml(tabBtn, `
      <span>${uiIcon("study", { size: 14 })}</span>
      <span data-i18n="deckTabStudy">Guia de Estudos</span>
      <span class="deck-tab-count" id="deck-study-count">0/${getAllStudyLessons().length}</span>
    `);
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
