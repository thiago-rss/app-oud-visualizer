import { escapeHtml } from "../core/uiRuntime.js";
import { t } from "../core/i18n.js";
import { setIconButtonContent } from "./icons.js";
// @ts-check
import { uiIcon } from "./icons.js";

import { setSafeHtml } from '../core/safeDom.js';
/**
 * Cria view de renderização dos painéis do Deck, cadência, Iqa'at, radar de modulação e resumos.
 * @param {any} deps
 */
export function createDeckPanelsView(deps) {
  const {
    getState,
    getDb,
    getPitchClasses24,
    getActiveIqaBeatIdx,
    setActiveIqaBeatIdx,
    getModulationOrigin,
    setModulationOrigin,
    getCurrentChordVoicingFreqs,
    getSelectedStaffOrNeckPitch,
    setSelectedStaffOrNeckPitch,
    getIsIqaPlaying,
    getIsSidebarCollapsed,
    getCompletedStudyLessons,
    getAllStudyLessons,
    getActiveStructure,
    getModulationRoutesForCurrentState,
    hasValidAnchor,
    resolvePitchClassQ,
    localizeEntity,
    t,
    safeT,
    escapeHtml,
    commitStatePatch,
    refreshAll,
    clearAllActivePlayback,
    clearShiftOverlay,
    suspendPitchDetection,
    strumChordVoicing,
    playScaleSequence,
    setActivePopover,
    setActiveDeckTab,
  } = deps;
  const renderStudyGuidePane = typeof deps?.renderStudyGuidePane === "function" ? deps.renderStudyGuidePane : () => {};
  const handlePlayTaqsim = typeof deps?.handlePlayTaqsim === "function" ? deps.handlePlayTaqsim : () => {};
  const syncMobileMicButton = typeof deps?.syncMobileMicButton === "function" ? deps.syncMobileMicButton : () => {};
  const syncControlsWithState = typeof deps?.syncControlsWithState === "function" ? deps.syncControlsWithState : () => {};
  const playPluckedNote = typeof deps?.playPluckedNote === "function" ? deps.playPluckedNote : () => {};

  const state = new Proxy({}, {
    get(_, prop) {
      return getState()[prop];
    },
    set(_, prop, val) {
      getState()[prop] = val;
      return true;
    },
  });

  const DB = new Proxy({}, {
    get(_, prop) {
      return getDb()[prop];
    },
  });

  const PITCH_CLASSES_24 = new Proxy([], {
    get(_, prop) {
      return getPitchClasses24()[prop];
    },
  });

  // Estado dinâmico lido sempre sob demanda via getters de deps

function renderIqaBeatGrid() {
  const grid = document.getElementById("iqa-beat-grid");
  if (!grid) return;
  grid.replaceChildren();

  const activeIqaBeatIdx = getActiveIqaBeatIdx ? getActiveIqaBeatIdx() : -1;
  const iqa = DB.iqaat.find(x => x.id === state.iqaId) || DB.iqaat[0];
  iqa.pattern.forEach((step, idx) => {
    const cell = document.createElement("div");
    let strokeClass = "";
    if (step.stroke === "DUM") strokeClass = "stroke-dum";
    else if (step.stroke === "TAK") strokeClass = "stroke-tak";
    else if (step.stroke === "KAH") strokeClass = "stroke-kah";

    cell.className = `iqa-beat-cell ${strokeClass} ${idx === activeIqaBeatIdx ? "active-beat" : ""}`;
    cell.textContent = step.label;
    grid.appendChild(cell);
  });
}

function renderCadenceBar() {
  const bar = document.getElementById("cadence-bar");
  const container = document.getElementById("cadence-steps-container");
  if (!bar || !container) return;

  if (state.mode !== "CADENCE") {
    bar.style.display = "none";
    return;
  }

  bar.style.display = "flex";
  container.replaceChildren();

  const rawCad = DB.cadences.find(x => x.id === state.entityId) || DB.cadences[0];
  const cad = localizeEntity(state.lang, rawCad);

  cad.steps.forEach((/** @type {any} */ step, /** @type {number} */ idx) => {
    const chordObj = DB.chords.find(c => c.id === step.chord_id) || DB.chords[0];
    const chordRootQ = ((state.rootQ + step.offset_q) % 24 + 24) % 24;
    const rootName = PITCH_CLASSES_24[chordRootQ]?.flat || "C";

    const card = document.createElement("div");
    card.className = `cadence-step-card ${idx === state.cadenceStepIndex ? "active-step" : ""}`;
    setSafeHtml(card, `
      <div class="step-roman">
        <span>${t(state.lang, "stepWord")} ${idx + 1}: ${step.roman}</span>
        <span>${idx === state.cadenceStepIndex ? t(state.lang, "activeWord") : ""}</span>
      </div>
      <div class="step-chord-name">${rootName}${chordObj.short_symbol ? " " + chordObj.short_symbol : t(state.lang, "majorWord")}</div>
      <div class="step-role">${step.role}</div>
    `);

    card.addEventListener("click", () => {
      clearAllActivePlayback();
      clearShiftOverlay(false);
      setSelectedStaffOrNeckPitch(null);
      commitStatePatch({ cadenceStepIndex: idx }, { syncControls: false, refresh: false });
      refreshAll();
      suspendPitchDetection(950);
      strumChordVoicing(getCurrentChordVoicingFreqs ? getCurrentChordVoicingFreqs() : []);
    });

    container.appendChild(card);
  });
}

function renderModulationRadarCard() {
  const radarHeaderEl = document.querySelector('[data-i18n="symmetryCardTitle"]');
  const radarDescEl = document.getElementById("tuning-desc");
  const radarListEl = document.getElementById("tuning-intervals-list");
  const originSlotEl = document.getElementById("mod-origin-slot");
  const modCountEl = document.getElementById("deck-mod-count");
  if (!radarDescEl || !radarListEl) return;

  const isEn = state.lang !== "pt";
  if (radarHeaderEl) {
 radarHeaderEl.textContent = safeT("symmetryCardTitle", " Escalas Vizinhas & Modulação", " Related Scales & Modulation");
  }

  radarDescEl.textContent = safeT(
    "modRadarSubtitle",
    "Caminhos musicais para mudar de clima a partir da escala atual. Ouça a prévia ou aplique em 1 clique.",
    "Traditional routes via the Ghammaz and pivot degrees. Preview or modulate in 1 click."
  );
  radarListEl.replaceChildren();
  if (originSlotEl) originSlotEl.replaceChildren();

  const modulationOrigin = getModulationOrigin ? getModulationOrigin() : null;
  if (modulationOrigin) {
    const isSameAsOrigin = modulationOrigin.mode === state.mode &&
      modulationOrigin.entityId === state.entityId &&
      modulationOrigin.rootQ === state.rootQ;

    if (!isSameAsOrigin) {
      const originBanner = document.createElement("div");
      originBanner.className = "mod-origin-banner";
      setSafeHtml(originBanner, `
        <div class="mod-origin-text">
          <span style="color:var(--text-muted); font-size:0.69rem;">${safeT("modOriginPrefix", "Origem anterior:", "Previous origin:")}</span>
          <strong>${modulationOrigin.label}</strong>
        </div>
        <button type="button" class="primary compact-btn" id="btn-return-mod-origin">
 ${safeT("btnReturnOrigin", " Voltar à Origem", " Return to Origin")}
        </button>
      `);
      (originSlotEl || radarListEl).appendChild(originBanner);

      originBanner.querySelector("#btn-return-mod-origin")?.addEventListener("click", () => {
        const curOrigin = getModulationOrigin ? getModulationOrigin() : null;
        if (!curOrigin) return;
        clearAllActivePlayback();
        clearShiftOverlay(false);
        setSelectedStaffOrNeckPitch(null);
        commitStatePatch({
          mode: curOrigin.mode,
          entityId: curOrigin.entityId,
          rootQ: curOrigin.rootQ,
          anchorAbsQ: curOrigin.anchorAbsQ,
          octavePathOnly: Boolean(curOrigin.anchorAbsQ !== null),
        }, { syncControls: false, refresh: false });
        setModulationOrigin(null);
        suspendPitchDetection(700);
        playPluckedNote(130.81 * Math.pow(2, state.rootQ / 24), 1.4);
        syncControlsWithState();
        refreshAll();
      });
    }
  }

  const routes = getModulationRoutesForCurrentState();
  if (modCountEl) modCountEl.textContent = String(routes.length);

  routes.forEach((route) => {
    const rawTarget = route.targetMode === "MAQAM"
      ? DB.maqamat.find(m => m.id === route.targetId)
      : DB.ajnas.find(j => j.id === route.targetId);
    if (!rawTarget) return;

    const locTarget = localizeEntity(state.lang, rawTarget);
    const targetPitch = PITCH_CLASSES_24[route.absTargetRootQ] || PITCH_CLASSES_24[0];
    const pivotLabel = isEn ? route.pivotEn : route.pivotPt;
    const reasonText = isEn ? route.reasonEn : route.reasonPt;

    const card = document.createElement("div");
    card.className = "mod-route-card";
    setSafeHtml(card, `
      <div class="mod-route-top">
        <span class="mod-pivot-badge ${route.isGhammaz ? "is-ghammaz-pivot" : ""}">
          ${pivotLabel} → ${targetPitch.flat} (${targetPitch.arabic})
        </span>
      </div>
      <div class="mod-target-title">
        ${locTarget.name} <span style="color:var(--accent); font-weight:700;">${t(state.lang, "modInWord")} ${targetPitch.flat}</span>
      </div>
      <div class="mod-route-desc">${reasonText}</div>
      <div class="mod-route-actions">
        <button type="button" class="ghost-btn btn-preview-mod">
 ${safeT("btnPreviewMod", " Ouvir", " Preview")}
        </button>
        <button type="button" class="plum-btn btn-apply-mod">
 ${safeT("btnApplyMod", " Modular", " Modulate")}
        </button>
      </div>
    `);

    card.querySelector(".btn-preview-mod")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      clearAllActivePlayback();
      const targetIntervals = route.targetMode === "MAQAM"
        ? /** @type {any} */ (rawTarget).intervals_asc
        : /** @type {any} */ (rawTarget).intervals_q;
      /** @type {Record<number, number>} */
      const centsMap = {};
      if (route.targetMode === "MAQAM" && /** @type {any} */ (rawTarget).cents_dev) {
        Object.assign(centsMap, /** @type {any} */ (rawTarget).cents_dev);
      } else if (Array.isArray(/** @type {any} */ (rawTarget).cents_dev)) {
        targetIntervals.forEach((/** @type {number} */ intQ, /** @type {number} */ idx) => {
          centsMap[intQ] = /** @type {any} */ (rawTarget).cents_dev[idx] || 0;
        });
      }
      suspendPitchDetection(targetIntervals.length * 320 + 600);
      playScaleSequence(route.absTargetRootQ, targetIntervals, centsMap);
    });

    card.querySelector(".btn-apply-mod")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      clearAllActivePlayback();
      clearShiftOverlay(false);
      setSelectedStaffOrNeckPitch(null);
      if (!(getModulationOrigin && getModulationOrigin())) {
        const curStruct = getActiveStructure(state);
        const curLoc = localizeEntity(state.lang, curStruct.entity);
        const curRootName = PITCH_CLASSES_24[((state.rootQ % 24) + 24) % 24]?.flat || "C";
        setModulationOrigin({
          mode: state.mode,
          entityId: state.entityId,
          rootQ: state.rootQ,
          anchorAbsQ: state.anchorAbsQ,
          label: `${curLoc.name} (${curRootName})`
        });
      }

      commitStatePatch({
        mode: route.targetMode,
        entityId: route.targetId,
        rootQ: route.absTargetRootQ,
        anchorAbsQ: null,
        octavePathOnly: false,
      }, { syncControls: false, refresh: false });

      suspendPitchDetection(700);
      playPluckedNote(130.81 * Math.pow(2, state.rootQ / 24), 1.4);
      syncControlsWithState();
      refreshAll();
    });

    radarListEl.appendChild(card);
  });
}

function updateInfoPanel() {
  const activeStruct = getActiveStructure(state);
  const entity = localizeEntity(state.lang, activeStruct.entity);
  const safeRootQ = ((state.rootQ % 24) + 24) % 24;
  const safeEffRootQ = ((activeStruct.effectiveRootQ % 24) + 24) % 24;
  const globalRootName = PITCH_CLASSES_24[safeRootQ]?.flat || "C";
  const effectiveRootName = PITCH_CLASSES_24[safeEffRootQ]?.flat || "C";

  const titleEl = document.getElementById("info-title");
  const descEl = document.getElementById("info-desc");
  const pillsEl = document.getElementById("info-pills");
  if (!titleEl || !descEl || !pillsEl) return;

  titleEl.textContent = state.mode === "CADENCE"
    ? `${entity.name} — ${t(state.lang, "qararIn")} ${globalRootName}`
    : `${entity.name} — ${t(state.lang, "rootIn")} ${effectiveRootName}`;
  descEl.textContent = entity.description;

  pillsEl.replaceChildren();
  const addPill = (/** @type {string} */ label, /** @type {string} */ val) => {
    const div = document.createElement("div");
    div.className = "meta-pill";
    setSafeHtml(div, `<strong>${label}:</strong> ${val}`);
    pillsEl.appendChild(div);
  };

  if (state.mode === "CADENCE" && activeStruct.chordObj && activeStruct.stepObj) {
    const locChord = localizeEntity(state.lang, activeStruct.chordObj);
    const stepRole = entity.steps?.[state.cadenceStepIndex]?.role || activeStruct.stepObj.role;
    addPill(t(state.lang, "pillActiveChord"), `${effectiveRootName} (${locChord.name})`);
    addPill(t(state.lang, "pillQaflaRole"), `${activeStruct.stepObj.roman} — ${stepRole}`);
  }

  const noteNamesList = activeStruct.intervals.map(intQ => PITCH_CLASSES_24[((safeEffRootQ + intQ) % 24 + 24) % 24]?.flat || "");
  addPill(t(state.lang, "pillNotes"), noteNamesList.join(" – "));
  addPill(t(state.lang, "pillDegrees"), activeStruct.degrees.join(" · "));

  if (state.mode === "MAQAM") {
    addPill(t(state.lang, "pillLowerJins"), entity.lower_jins);
    addPill(t(state.lang, "pillUpperJins"), state.direction === "ASC" ? entity.upper_jins_asc : entity.upper_jins_desc);
  }

  const sayrBox = document.getElementById("sayr-detail-box");
  if (sayrBox) {
    if (state.mode === "MAQAM" && entity.sayr_phrases?.[state.sayrPhraseIndex]) {
      const phrase = entity.sayr_phrases[state.sayrPhraseIndex];
      const phraseNotes = phrase.steps.map((/** @type {any} */ s) => PITCH_CLASSES_24[((safeEffRootQ + s.interval_q) % 24 + 24) % 24]?.flat || "").join(" → ");
      sayrBox.style.display = "flex";
      setSafeHtml(sayrBox, `
        <div>
 <strong style="color:var(--plum);"> ${phrase.title}</strong>
          <div style="margin-top:3px; color:var(--text-muted);">${phrase.summary}</div>
          <div style="margin-top:4px; font-size:0.76rem; color:var(--accent);"><strong>${t(state.lang, "pillNotes")}:</strong> ${phraseNotes}</div>
        </div>
        <button type="button" id="btn-inline-taqsim" class="plum-btn compact-btn">${t(state.lang, "btnPlayPhraseInline")}</button>
      `);
      document.getElementById("btn-inline-taqsim")?.addEventListener("click", handlePlayTaqsim);
    } else {
      sayrBox.style.display = "none";
    }
  }

  const bridgeContainer = document.getElementById("bridge-container");
  if (bridgeContainer) {
    bridgeContainer.replaceChildren();
    if (state.mode === "MAQAM" && entity.linked_cadence) {
      const box = document.createElement("div");
      box.className = "bridge-box";
      setSafeHtml(box, `
        <span>${t(state.lang, "bridgeQaflaPrefix")} <strong>${escapeHtml(entity.name)}</strong></span>
        <button type="button" id="btn-jump-cadence" class="primary compact-btn">${t(state.lang, "btnOpenQafla")}</button>
      `);
      bridgeContainer.appendChild(box);
      document.getElementById("btn-jump-cadence")?.addEventListener("click", () => {
        clearAllActivePlayback();
        clearShiftOverlay(false);
        setSelectedStaffOrNeckPitch(null);
        commitStatePatch({
          mode: "CADENCE",
          entityId: entity.linked_cadence,
          cadenceStepIndex: 0,
        }, { syncControls: false, refresh: false });
        syncControlsWithState();
        refreshAll();
      });
    }

    if ((state.mode === "SCALE" || state.mode === "CHORD" || state.mode === "CADENCE") && entity.bridge_maqam) {
      const box = document.createElement("div");
      box.className = "bridge-box";
      setSafeHtml(box, `
        <span>${t(state.lang, "bridgeMatrixPrefix")} <strong>${entity.bridge_text}</strong></span>
        <button type="button" id="btn-jump-maqam" class="ghost-btn compact-btn">${t(state.lang, "btnSeeMaqam")}</button>
      `);
      bridgeContainer.appendChild(box);
      document.getElementById("btn-jump-maqam")?.addEventListener("click", () => {
        clearAllActivePlayback();
        clearShiftOverlay(false);
        setSelectedStaffOrNeckPitch(null);
        commitStatePatch({
          mode: "MAQAM",
          entityId: entity.bridge_maqam,
        }, { syncControls: false, refresh: false });
        syncControlsWithState();
        refreshAll();
      });
    }
  }

  renderModulationRadarCard();
  renderStudyGuidePane();
}

function syncCommandBarSummaries() {
  const isIqaPlaying = Boolean(getIsIqaPlaying && getIsIqaPlaying());
  const isSidebarCollapsed = Boolean(getIsSidebarCollapsed && getIsSidebarCollapsed());
  const completedStudyLessons = (getCompletedStudyLessons && getCompletedStudyLessons()) || new Set();
  const activeStruct = getActiveStructure(state);
  const entity = localizeEntity(state.lang, activeStruct.entity);
  const safeRootQ = ((state.rootQ % 24) + 24) % 24;
  const safeEffRootQ = ((activeStruct.effectiveRootQ % 24) + 24) % 24;
  const rootName = PITCH_CLASSES_24[safeRootQ]?.flat || "C";
  const effRootName = PITCH_CLASSES_24[safeEffRootQ]?.flat || "C";

  const rawTuning = DB.tunings.find(x => x.id === state.tuningId) || DB.tunings[0];
  const tuning = localizeEntity(state.lang, rawTuning);
  const rawIqa = DB.iqaat.find(x => x.id === state.iqaId) || DB.iqaat[0];
  const iqa = localizeEntity(state.lang, rawIqa);

  const shortTuning = tuning.name.split("(")[0].trim();
  const shortIqa = iqa.name.split("(")[0].split("—")[0].trim();
  const dirArrow = state.mode === "MAQAM" ? (state.direction === "ASC" ? " ↑" : " ↓") : "";
  const shapeShort = state.shapeMode === "FULL_NECK"
    ? t(state.lang, "shortShapeFull")
    : state.shapeMode === "OPEN_FIRST_POS"
      ? t(state.lang, "shortShapePos1")
      : state.shapeMode === "POS_SECOND"
        ? t(state.lang, "shortShapePos2")
        : state.shapeMode === "POS_THIRD_BODY"
          ? t(state.lang, "shortShapePos3")
          : t(state.lang, "shortShapeBox");
  const lblShort = state.labelMode === "NOTE_NAME"
    ? t(state.lang, "shortLabelNote")
    : state.labelMode === "DEGREE"
      ? t(state.lang, "shortLabelDegree")
      : state.labelMode === "FINGER"
        ? t(state.lang, "shortLabelFinger")
        : t(state.lang, "shortLabelArabic");


  const v0 = document.getElementById("cmd-val-0");
  const v1 = document.getElementById("cmd-val-1");
  const v2 = document.getElementById("cmd-val-2");
  const v3 = document.getElementById("cmd-val-3");

  if (v0) v0.textContent = `${shortTuning} • ${rootName}`;
  if (v1) v1.textContent = `${entity.name.replace(/^\[.*?\]\s*/, "")} (${effRootName})${dirArrow}`;
  if (v2) v2.textContent = `${shapeShort} • ${lblShort}`;
  if (v3) v3.textContent = `${shortIqa} • ${state.bpm} BPM${isIqaPlaying ? " ●" : ""}`;

  const droneDot = document.getElementById("menu-drone-dot");
  if (droneDot) {
    droneDot.style.display = state.droneActive ? "block" : "none";
  }

  const setKicker = (sel, key) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = t(state.lang, key);
  };
  setKicker('[data-i18n="menuSecStudy"]', "menuSecStudy");
  setKicker('[data-i18n="menuSecPrefs"]', "menuSecPrefs");
  setKicker('[data-i18n="menuSecApp"]', "menuSecApp");
  setKicker('[data-i18n="cmdKickerMizan"]', "cmdKickerMizan");
  setKicker('[data-i18n="cmdKickerMode"]', "cmdKickerMode");
  setKicker('[data-i18n="cmdKickerNeck"]', "cmdKickerNeck");
  setKicker('[data-i18n="cmdKickerIqa"]', "cmdKickerIqa");
  setKicker('[data-i18n="popoverNeckTitle"]', "popoverNeckTitle");
  setKicker('[data-i18n="lblTradition"]', "lblTradition");
  setKicker('[data-i18n="lblVisualLayers"]', "lblVisualLayers");
  setKicker('[data-i18n="deckTabTheory"]', "deckTabTheory");
  setKicker('[data-i18n="deckTabModulation"]', "deckTabModulation");
  setKicker('[data-i18n="deckTabStudy"]', "deckTabStudy");
  setKicker('[data-i18n="deckTabGuide"]', "deckTabStudy");

  const studyCountBadge =
    document.getElementById("deck-study-count");
  if (studyCountBadge) {
    studyCountBadge.textContent = `${completedStudyLessons.size}/${getAllStudyLessons().length}`;
  }

  const deckStatus = document.getElementById("deck-mini-status");
  if (deckStatus) {
    deckStatus.textContent = `${entity.name.replace(/^\[.*?\]\s*/, "")} • ${effRootName}${dirArrow}`;
  }

  const btnDeckCollapse = document.getElementById("btn-deck-collapse");
  if (btnDeckCollapse) {
    btnDeckCollapse.setAttribute("aria-expanded", isSidebarCollapsed ? "false" : "true");
    btnDeckCollapse.textContent = isSidebarCollapsed
      ? t(state.lang, "btnDeckExpand")
      : t(state.lang, "btnDeckCollapse");
  }

  document.querySelectorAll(".btn-close-popover").forEach(btn => {
    btn.textContent = safeT("btnMobileDone", "✓ Concluir", "✓ Done");
  });

  const btnMobPlay = document.getElementById("btn-mob-play");
  const btnMobDrone = document.getElementById("btn-mob-drone");
  const btnMobTools = document.getElementById("btn-mob-tools");
  const btnMobTheory = document.getElementById("btn-mob-theory");
  const setMobBtn = (el, iconName, lbl) => {
    if (!el) return;
    const icoEl = el.querySelector(".mob-tab-ico");
    const lblEl = el.querySelector(".mob-tab-lbl");
    if (icoEl && lblEl) {
      setSafeHtml(icoEl, uiIcon(iconName, { size: 18 }));
      lblEl.textContent = lbl;
    } else {
      el.textContent = lbl;
    }
  };

  setMobBtn(btnMobPlay, "play", t(state.lang, "mobPlay"));
  if (btnMobDrone) {
    btnMobDrone.classList.toggle("active-toggle", Boolean(state.droneActive));
    btnMobDrone.setAttribute("aria-pressed", state.droneActive ? "true" : "false");
    setMobBtn(btnMobDrone, "drone", state.droneActive ? `Drone ${rootName}` : "Drone");
  }
  syncMobileMicButton();
  if (btnMobTools) {
    setMobBtn(btnMobTools, "studio", t(state.lang, "mobStudio"));
  }
  if (btnMobTheory) {
    btnMobTheory.classList.toggle("active-toggle", !isSidebarCollapsed);
    btnMobTheory.setAttribute("aria-pressed", !isSidebarCollapsed ? "true" : "false");
    setMobBtn(btnMobTheory, isSidebarCollapsed ? "study" : "close", t(state.lang, "mobStudy"));
  }

  const zenEntity = document.getElementById("zen-badge-entity");
  const zenTuning = document.getElementById("zen-badge-tuning");
  const zenIqa = document.getElementById("zen-badge-iqa");
  if (zenEntity) zenEntity.textContent = `${entity.name} (${effRootName})`;
  if (zenTuning) zenTuning.textContent = shortTuning;
  if (zenIqa) zenIqa.textContent = `${shortIqa} • ${state.bpm} BPM`;

  const btnZenTaqsim = document.getElementById("btn-zen-taqsim");
  if (btnZenTaqsim) btnZenTaqsim.style.display = state.mode === "MAQAM" ? "inline-flex" : "none";

  const btnZenDrone = document.getElementById("btn-zen-drone");
  if (btnZenDrone) {
    btnZenDrone.classList.toggle("active-toggle", state.droneActive);
    setIconButtonContent(btnZenDrone, "volume", state.droneActive ? ` Drone: ${rootName}` : " Drone: OFF", 14);
  }

  const btnZenIqa = document.getElementById("btn-zen-iqa");
  if (btnZenIqa) {
    btnZenIqa.classList.toggle("active-toggle", isIqaPlaying);
    setIconButtonContent(btnZenIqa, "rhythm", isIqaPlaying ? " Ritmo" : "▶ Ritmo", 14);
  }

  const btnZenExit = document.getElementById("btn-zen-exit");
  if (btnZenExit) {
    btnZenExit.textContent = t(state.lang, "zenExitFull");
  }

  const btnInstall = document.getElementById("btn-install-pwa");
  if (btnInstall) {
 btnInstall.textContent = " " + t(state.lang, "btnInstallApp");
  }
}

  return {
    renderIqaBeatGrid,
    renderCadenceBar,
    renderModulationRadarCard,
    updateInfoPanel,
    syncCommandBarSummaries,
  };
}
