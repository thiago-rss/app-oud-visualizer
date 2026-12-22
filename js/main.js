import { initSayrTrailBanner } from './ui/sayrTrailBanner.js';
import { applyRuntimeProfileToDom } from './ui/runtimeProfile.js';
import { initSayrTermPopover } from './ui/termPopover.js';
import { createSayrSyncBridge } from "./core/sayrSyncBridge.js";
// @ts-check
import { createTunerController, gateRmsToVuPct } from "./ui/tunerController.js";
import { mountAudioCalibrationPanel } from "./ui/audioCalibrationPanel.js";
import { createOverlaysAndModals } from "./ui/overlaysAndModals.js";
import { createStudyGuideView } from "./ui/studyGuideView.js";
import { createDeckPanelsView } from "./ui/deckPanelsView.js";
import { hydrateStaticIcons, setIconButtonContent } from "./ui/icons.js";
import { initMobileSheetGestures } from "./ui/mobileSheetGestures.js";
import { DB, PITCH_CLASSES_24 } from "./core/database.js";
import {
  getActiveStructure,
  getPositionBounds,
  computePositionRegionSequence,
  computeAnchoredOctavePath
} from "./core/modalEngine.js";
import { getInitialStateFromUrl, syncStateToUrl, getStudyLessonIdFromHash, getAssignmentFromHash, getCustomMaqamParamFromHash, getMotifParamFromHash, buildSayrHubUrls, getVisualPrefsFromHash } from "./core/urlState.js";
import { executeStudioWorkflowPreset } from "./core/studioProfiles.js";
import { loadMixerLevels, saveMixerLevels, computeTapTempoFromTaps, computeSpeedTrainerBpm } from "./core/rhythmTransport.js";
import { createThemePickerController } from "./ui/themePickerController.js";
import {
  loadSavedArtisticForm,
  saveArtisticForm,
  resolveEffectiveArtisticForm
} from "./ui/artisticFormRenderer.js";
import { setStudioMixerLevels, setMasterSignalConfig, getMasterSignalConfig, applyMasterFxPreset } from "./audio/synthEngine.js";
import { mergeCustomMaqamatIntoDb, decodeCustomMaqamParam, encodeCustomMaqamParam } from "./core/modalLab.js";
import { createFrameBudgetTracker, collectStudioDiagnostics, installRuntimeStabilityGuard } from "./core/diagnostics.js";
installRuntimeStabilityGuard();
import {
  normalizeStudyKey,
  normalizeDeckTab,
  resolveStudyIqaId as resolveStudyIqaIdFromDb,
  resolveStudyTuningId as resolveStudyTuningIdFromDb,
  resolveStudyEntityId as resolveStudyEntityIdFromDb
} from "./core/studyResolver.js";
import {
  escapeHtml,
  safeStorageGet,
  safeStorageSet,
  safeStorageRemove,
  createUiTimerRegistry,
  safeJsonParse
} from "./core/uiRuntime.js";
import { GLOSSARY_ENTRIES } from "./core/glossary.js";
import { t,
  localizeEntity,
  localizeGlossaryEntry,
  applyStaticTranslations, SUPPORTED_LANGS, LANG_META, normalizeAppLang, ensureExtendedLocales } from "./core/i18n.js";
import {
  STUDY_MODULES,
  getAllStudyLessons,
  getStudyLessonById,
  getNextStudyLesson,
  localizeStudyModule,
  localizeStudyLesson
} from "./core/studyGuide.js";
import { getLocalizedStudyDossier } from "./core/studyDossiers.js";
import { getAvailableEtudeKinds, generateTechnicalEtude } from "./core/technicalEtudes.js";
import {
  setOudTimbreProfile,
  getOudTimbreProfile,
  OUD_TIMBRE_PROFILES,
  mapTraditionToTimbreProfile,
  setSympatheticOpenCourses,
  setSympatheticResonanceEnabled,
  getSympatheticResonanceEnabled,
  playRashTremolo,
  setDoubleCourseMode,
  getDoubleCourseMode,
  clearSequenceTimers,
  playPluckedNote,
  playCountInClick,
  strumChordVoicing,
  arpeggiateChordVoicing,
  playScaleSequence,
  playTaqsimPhrase,
  scheduleCadenceSequence,
  toggleDroneAudio,
  stopDroneAudio,
  updateDronePitch,
  startIqaEngine,
  stopIqaEngine,
  getAudioEngineDiagnostics,
} from "./audio/synthEngine.js";
import {
  startPitchListening,
  stopPitchListening,
  getActiveInputMediaStream,
  isPitchListening,
  setPitchDetectionMode,
  getPitchDetectionMode,
  setPitchInputProfile,
  getPitchInputProfile,
  setPitchInputChannel,
  getPitchInputChannel,
  setPitchInputDeviceId,
  getPitchInputDeviceId,
  listAudioInputDevices,
  setPitchNoiseGate,
  setCaptureSignalConfig,
  getCaptureSignalConfig,
  applyCapturePreset,
  calibrateCaptureNoiseFloor,
  getPitchNoiseGate,
  setLockedTunerCourse,
  getLockedTunerCourse,
  suspendPitchDetection
} from "./audio/pitchEngine.js";
import {
  renderOudNeckSVG,
  updateLivePitchOverlayOnNeck,
  clearLivePitchOverlayOnNeck
} from "./ui/neckRenderer.js";
import { renderMusicalStaffSVG } from "./ui/staffRenderer.js";
import { applyStatePatch } from "./core/stateTransitions.js";
import { initStringAtlasBridge } from "./ui/stringAtlasBridge.js";
import { setReferenceA4Hz } from "./audio/synthEngine.js";
import { setPitchReferenceA4Hz } from "./audio/pitchEngine.js";
import { showToast } from "./ui/toastView.js";
import { hasOpenModal } from "./ui/modalManager.js";

const urlCustomMaqam = decodeCustomMaqamParam(getCustomMaqamParamFromHash(), DB.ajnas);
mergeCustomMaqamatIntoDb(DB.maqamat, DB.ajnas, urlCustomMaqam);

const state = getInitialStateFromUrl();
const initialHashVisual = getVisualPrefsFromHash();
if (urlCustomMaqam) {
  state.mode = "MAQAM";
  state.entityId = urlCustomMaqam.id;
}

let userOverrodeSidebar = false;
let desktopPreferredOrientation = state.orientation;

function isMobileViewport() {
  return typeof window !== "undefined" && window.innerWidth <= 768;
}

if (isMobileViewport()) {
  commitStatePatch({ orientation: "VERTICAL" }, { syncControls: false, refresh: false });
}

try {
  const savedTheme = localStorage.getItem("oud_theme_pref");
  if (!window.location.hash.includes("th=") && (savedTheme === "light" || savedTheme === "dark")) {
    commitStatePatch({ theme: savedTheme }, { syncControls: false, refresh: false });
  }
} catch {
  // Ignora se localStorage estiver bloqueado
}

try {
  const savedTimbre = localStorage.getItem("oud_timbre_pref");
  if (savedTimbre === "syrian" || savedTimbre === "egyptian" || savedTimbre === "turkish" || savedTimbre === "iraqi") {
    setOudTimbreProfile(savedTimbre);
  }
} catch {
  // Ignora se localStorage estiver bloqueado
}

/** @type {any} */ (state).showPegbox = true;
try {
  const savedPegbox = localStorage.getItem("oud_show_pegbox_pref");
  if (savedPegbox === "0") /** @type {any} */ (state).showPegbox = false;
} catch {
  // Ignora se localStorage estiver bloqueado
}

/** @type {any} */ (state).taperedNeck = true;
/** @type {any} */ (state).artisticForm = loadSavedArtisticForm();

/** @type {any} */ (state).slideTouchLock = false;
try {
  const savedSlideTouch = localStorage.getItem("oud_slide_touch_pref");
  if (savedSlideTouch === "1") /** @type {any} */ (state).slideTouchLock = true;
} catch {
  // Ignora se localStorage estiver bloqueado
}

/** @type {any} */ (state).zahfaSnap = true;
try {
  const savedZahfaSnap = localStorage.getItem("oud_zahfa_snap_pref");
  if (savedZahfaSnap === "0") /** @type {any} */ (state).zahfaSnap = false;
} catch {
  // Ignora se localStorage estiver bloqueado
}

// Restaura preferências do Modo Linha / Interface de Áudio
try {
  const savedInputProfile = localStorage.getItem("oud_input_profile_pref");
  if (savedInputProfile === "MIC" || savedInputProfile === "LINE") {
    setPitchInputProfile(savedInputProfile);
  }
  const savedInputChannel = localStorage.getItem("oud_input_channel_pref");
  if (savedInputChannel === "AUTO" || savedInputChannel === "CH1" || savedInputChannel === "CH2") {
    setPitchInputChannel(savedInputChannel);
  }
  const savedInputDevice = localStorage.getItem("oud_input_device_pref");
  if (typeof savedInputDevice === "string") {
    setPitchInputDeviceId(savedInputDevice);
  }
  const savedGate = parseFloat(localStorage.getItem("oud_input_gate_pref") || "");
  if (Number.isFinite(savedGate) && savedGate >= 0.002 && savedGate <= 0.08) {
    setPitchNoiseGate(savedGate);
  }
} catch {
  // Ignora se localStorage estiver bloqueado
}

if (state.theme !== "light" && state.theme !== "dark") state.theme = "dark";
if (typeof state.rootQ !== "number" || Number.isNaN(state.rootQ) || state.rootQ < 0 || state.rootQ >= 24) state.rootQ = 0;
if (typeof state.anchorAbsQ !== "number" || Number.isNaN(state.anchorAbsQ)) state.anchorAbsQ = null;
if (typeof state.octavePathOnly !== "boolean") state.octavePathOnly = false;
if (state.octavePathDir !== "ASC" && state.octavePathDir !== "DESC") state.octavePathDir = "ASC";
if (typeof state.showStaff !== "boolean") state.showStaff = true;
if (state.staffMode !== "SCALE" && state.staffMode !== "SAYR") state.staffMode = "SCALE";
if (typeof state.showOudTab !== "boolean") {
  state.showOudTab = safeStorageGet("oud_show_oud_tab_v1", "0") === "1";
}
/** @type {{ title: string, bpm?: number, notes: any[] } | null} */
let activeCustomStaffScore = null;
if (typeof state.showPositionsMap !== "boolean") state.showPositionsMap = true;

/** @type {{ course: number, freq: number }[]} */
let currentChordVoicingFreqs = [];
let highlightedSequenceStep = -1;
/** @type {{ absQ: number | null, pitchClassQ: number | null, qFromNut?: number, course?: number, finger?: string | number, freq?: number } | null} */
let selectedStaffOrNeckPitch = null;
let isIqaPlaying = false;
let activeIqaBeatIdx = -1;
let glossaryCategory = "ALL";
let glossaryQuery = "";

let isZenMode = false;
let isSidebarCollapsed = isMobileViewport();
/** @type {number | null} */
let activePopoverIdx = null;
/** @type {"audio"|"main"|null} */
let activeHeaderMenu = null;
/** @type {"theory"|"modulation"|"study"} */
let activeDeckTab = "theory";
/** @type {number | undefined} */
let loupeHideTimer;

// Estados dos Níveis 2 e 3 (Audição da Região & Transição pelos Pivôs)
/** @type {string | null} */
let playingRegionId = null;
/** @type {string | null} */
let highlightedRegionNodeKey = null;
/** @type {number[]} */
let regionPlaybackTimers = [];
/** @type {any} */
let activeShiftOverlay = null;
/** @type {number | undefined} */
let shiftOverlayTimer;

/** @type {{ mode: any, entityId: string, rootQ: number, anchorAbsQ: number | null, label: string } | null} */
let modulationOrigin = null;

// ==========================================================================
// Estado do Detector de Intonação 24-TET, Modo Linha & Afinador 6 Ordens
// ==========================================================================
let isTunerBarOpen = false;
/** @type {import("./audio/pitchEngine.js").PitchDetectionResult | null} */
let latestPitchDetection = null;
/** @type {import("./audio/pitchEngine.js").AudioInputDeviceInfo[]} */
let availableInputDevices = [];
/** @type {string | null} */
let tunerErrorCode = null;
/** @type {string | null} */
let tunerErrorDetail = null;
/** @type {number | null} */
let lastDetectedTunerCourse = null;
/** @type {number | undefined} */
let clipHoldTimer;

// ==========================================================================
// Estado e Persistência do Guia de Estudos (v3.3 — 10 Capítulos / 30 Lições)
// ==========================================================================
const STORAGE_STUDY_DONE = "oud_study_completed_v3";
/** @type {{ note: string, targetBpm: number | null, teacherName: string, lessonId: string | null } | null} */
let activeTeacherAssignment = null;
const STORAGE_STUDY_ACTIVE = "oud_study_active_v3";
const STORAGE_STUDY_VISITED = "oud_study_visited_v3";

/** @type {Set<string>} */
let completedStudyLessons = new Set();
let activeStudyModuleId = STUDY_MODULES[0]?.id || "mod_foundation";
let activeStudyLessonId = STUDY_MODULES[0]?.lessons[0]?.id || "les_01_open_first_pos";
/** @type {string | null} */
let appliedStudyLessonId = null;
/** @type {"ALL"|"foundation"|"intermediate"|"advanced"|"mastery"|"world"} */
let activeStudyLevelFilter = "ALL";
let isStudyDossierOpen = false;
/** @type {import("./core/technicalEtudes.js").TechnicalEtudeKind} */
let activeEtudeKind = "BROKEN_THIRDS";
let activeEtudeSpeed = 0.85;
let isEtudeLoopPlaying = false;
/** @type {number[]} */
let etudePlaybackTimers = [];

function loadStudyProgress() {
  const allLessons = getAllStudyLessons();
  try {
    const rawDone = localStorage.getItem(STORAGE_STUDY_DONE);
    if (rawDone) {
      const parsed = safeJsonParse(rawDone, { maxBytes: 64 * 1024, fallback: [] });
      if (Array.isArray(parsed)) {
        const validIds = new Set(allLessons.map(l => l.id));
        completedStudyLessons = new Set(parsed.filter(id => typeof id === "string" && validIds.has(id)));
      }
    }

    const urlLessonId = getStudyLessonIdFromHash();
    const urlAssignment = getAssignmentFromHash();
    if (urlAssignment) {
      activeTeacherAssignment = urlAssignment;
      if (urlAssignment.targetBpm) {
        state.bpm = urlAssignment.targetBpm;
      }
    }
    const urlLesson = urlLessonId ? getStudyLessonById(urlLessonId) : null;
    const savedActive = localStorage.getItem(STORAGE_STUDY_ACTIVE);
    const savedLesson = urlLesson || (savedActive ? getStudyLessonById(savedActive) : null);
    if (savedLesson) {
      activeStudyLessonId = savedLesson.id;
      activeStudyModuleId = savedLesson.moduleId;
      if (urlLesson) {
        appliedStudyLessonId = urlLesson.id;
        activeDeckTab = "study";
      }
    } else {
      const firstPending = allLessons.find(l => !completedStudyLessons.has(l.id)) || allLessons[0];
      if (firstPending) {
        activeStudyLessonId = firstPending.id;
        activeStudyModuleId = firstPending.moduleId;
      }
    }

    // Na primeira visita sem link compartilhado, abre o Deck diretamente no Guia de Estudos
    const alreadyVisited = localStorage.getItem(STORAGE_STUDY_VISITED);
    if (!alreadyVisited && !window.location.hash) {
      activeDeckTab = "study";
      localStorage.setItem(STORAGE_STUDY_VISITED, "1");
    }
  } catch {
    // Ignora se localStorage não estiver disponível
  }
}

function saveStudyProgress() {
  try {
    localStorage.setItem(STORAGE_STUDY_DONE, JSON.stringify(Array.from(completedStudyLessons)));
    localStorage.setItem(STORAGE_STUDY_ACTIVE, activeStudyLessonId);
    localStorage.setItem(STORAGE_STUDY_VISITED, "1");
  } catch {
    // Ignora
  }
}

/**
 * Busca chave de tradução com fallback seguro em PT/EN.
 * @param {string} key
 * @param {string} fallbackPt
 * @param {string} fallbackEn
 */
function safeT(key, fallbackPt, fallbackEn) {
  const val = t(state.lang, /** @type {any} */ (key));
  if (val && val !== key) return val;
  return state.lang !== "pt" ? fallbackEn : fallbackPt;
}

/**
 * Normaliza o identificador de aba do Deck (aceita "guide" como alias de "study").
 * @param {string | undefined} rawTab
 * @returns {"theory"|"modulation"|"study"}
 */
function stopRegionPlayback(shouldRefresh = false) {
  regionPlaybackTimers.forEach(id => window.clearTimeout(id));
  regionPlaybackTimers = [];
  const hadPlayback = playingRegionId !== null || highlightedRegionNodeKey !== null;
  playingRegionId = null;
  highlightedRegionNodeKey = null;
  if (shouldRefresh && hadPlayback) {
    refreshAll();
  }
}

function clearShiftOverlay(shouldRefresh = false) {
  window.clearTimeout(shiftOverlayTimer);
  const hadOverlay = activeShiftOverlay !== null;
  activeShiftOverlay = null;
  if (shouldRefresh && hadOverlay) {
    refreshAll();
  }
}

function clearAllActivePlayback() {
  clearSequenceTimers();
  stopRegionPlayback(false);
  highlightedSequenceStep = -1;
  stringAtlasBridge?.stopCoachPractice?.();
  stringAtlasBridge?.stopMotifStudio?.();
}

// ==========================================================================
// Controlador do Detector 24-TET, Modo Linha (Interface) & Afinador 6 Ordens
// ==========================================================================

// gateRmsToVuPct importado de ./ui/tunerController.js (fonte única)

/**
 * Traduz códigos de erro de entrada de áudio para mensagens claras ao músico.
 * @param {string} code
 */
/**
 * Atualiza a lista de dispositivos no seletor `#select-tuner-device`.
 */
/**
 * Consulta dispositivos disponíveis no sistema e atualiza o seletor.
 */
/**
 * Atualiza a barra VU, dBFS, marcador de Gate e alerta de CLIP em tempo real (~22 fps).
 * @param {import("./audio/pitchEngine.js").PitchInputLevelInfo | null} level
 */
/**
 * Sincroniza o botão de entrada ON/OFF da barra inferior mobile (#btn-mob-mic).
 */
/**
 * Renderiza a fileira clicável das 6 ordens da afinação atual (6ª grave → 1ª aguda) no modo Afinador.
 */
/**
 * Atualiza a leitura em tempo real da faixa de escuta (nota, cents, Hz, direção e agulha).
 * Chamado a ~22 fps sem reconstruir o restante da interface.
 *
 * @param {import("./audio/pitchEngine.js").PitchDetectionResult | null} det
 */
/**
 * Sincroniza controles da faixa de escuta, Modo Linha (Interface), Menu ⋯, Popover 0 e Dock Mobile.
 */
/**
 * Callback disparado em tempo real pelo motor YIN (~22 fps).
 * @param {import("./audio/pitchEngine.js").PitchDetectionResult | null} detection
 */

const tunerController = createTunerController({
  getState: () => state,
  getTunings: () => DB.tunings,
  getTunerErrorCode: () => tunerErrorCode,
  getTunerErrorDetail: () => tunerErrorDetail,
  getAvailableInputDevices: () => availableInputDevices,
  setAvailableInputDevices: (devs) => { availableInputDevices = devs; },
  getLatestPitchDetection: () => latestPitchDetection,
  isTunerBarOpen: () => isTunerBarOpen,
  isIqaPlaying: () => isIqaPlaying,
  listAudioInputDevices,
  getPitchInputDeviceId,
  getPitchNoiseGate,
  setPitchNoiseGate,
  startLiveMicCapture,
  isPitchListening,
  getPitchInputProfile,
  getPitchDetectionMode,
  getPitchInputChannel,
  getLockedTunerCourse,
});

const {
  getTunerErrorText,
  renderAudioInputDeviceOptions,
  refreshAudioInputDevices,
  renderLiveInputLevel,
  syncMobileMicButton,
  renderTunerCoursesList,
  renderLiveTunerReadout,
  syncLiveTunerUI,
  startMicCalibration,
} = tunerController;

const livePitchBudget = createFrameBudgetTracker(40);
/** @type {number | null} */
let livePitchRafId = null;
/** @type {any} */
let pendingLivePitchDetection = null;

function flushLivePitchFrame() {
  livePitchRafId = null;
  const detection = pendingLivePitchDetection;
  pendingLivePitchDetection = null;
  const t0 = typeof performance !== "undefined" ? performance.now() : 0;
  latestPitchDetection = detection;
  if (detection && detection.courseNumber !== null) {
    lastDetectedTunerCourse = detection.courseNumber;
  }
  updateLivePitchOverlayOnNeck(detection);
  stringAtlasBridge?.updateLiveTelemetry(detection);
  renderLiveTunerReadout(detection);
  if (typeof performance !== "undefined") {
    livePitchBudget.recordFrame(performance.now() - t0);
  }
}

function cancelPendingLivePitchFrame() {
  if (livePitchRafId !== null) {
    cancelAnimationFrame(livePitchRafId);
    livePitchRafId = null;
  }
  pendingLivePitchDetection = null;
}

function handleLivePitchDetection(detection) {
  pendingLivePitchDetection = detection;
  if (livePitchRafId === null) {
    livePitchRafId = requestAnimationFrame(flushLivePitchFrame);
  }
}

async function startLiveMicCapture() {
  tunerErrorCode = null;
  tunerErrorDetail = null;
  syncLiveTunerUI();

  await startPitchListening({
    getState: () => state,
    onDetection: handleLivePitchDetection,
    onLevel: renderLiveInputLevel,
    onDevicesChange: (devs) => {
      availableInputDevices = devs;
      renderAudioInputDeviceOptions();
    },
    onError: (code, rawErr) => {
      cancelPendingLivePitchFrame();
      tunerErrorCode = code;
      tunerErrorDetail = rawErr?.name ? String(rawErr.name) : null;
      latestPitchDetection = null;
      clearLivePitchOverlayOnNeck();
      renderLiveInputLevel(null);
      syncLiveTunerUI();
    },
    onStateChange: (active) => {
      if (!active) {
        cancelPendingLivePitchFrame();
        latestPitchDetection = null;
        clearLivePitchOverlayOnNeck();
        renderLiveInputLevel(null);
      }
      syncLiveTunerUI();
      renderStudyGuidePane();
    }
  });
}

/**
 * Abre a faixa de Escuta/Afinador no modo desejado e opcionalmente liga a entrada.
 * @param {import("./audio/pitchEngine.js").PitchDetectionMode} [preferredMode]
 * @param {boolean} [autoStartMic=true]
 */
function openLiveTunerBar(preferredMode, autoStartMic = true) {
  setActiveHeaderMenu(null);
  setActivePopover(null);
  isTunerBarOpen = true;
  tunerErrorCode = null;
  tunerErrorDetail = null;

  if (preferredMode) {
    setPitchDetectionMode(preferredMode);
  }

  refreshAudioInputDevices();
  syncLiveTunerUI();

  if (autoStartMic && !isPitchListening()) {
    startLiveMicCapture();
  }
}

function closeLiveTunerBar() {
  stopPitchListening();
  isTunerBarOpen = false;
  latestPitchDetection = null;
  tunerErrorCode = null;
  tunerErrorDetail = null;
  clearLivePitchOverlayOnNeck();
  renderLiveInputLevel(null);
  syncLiveTunerUI();
}

function playActiveTunerCourseReference() {
  const tuning = DB.tunings.find(x => x.id === state.tuningId) || DB.tunings[0];
  const targetNum = getLockedTunerCourse() ?? lastDetectedTunerCourse ?? 6;
  const courseObj = tuning.courses.find(c => c.course === targetNum) || tuning.courses[tuning.courses.length - 1];
  if (!courseObj) return;

  suspendPitchDetection(1250);
  playPluckedNote(courseObj.freq_hz, 1.55, 0.36);
}

/**
 * Nível 1: Clique direto nas cápsulas I, II, III — isola a posição ou volta ao Espelho Completo.
 * @param {string} regionId
 */
function handleTogglePositionRegion(regionId) {
  clearAllActivePlayback();
  clearShiftOverlay(false);

  if (state.shapeMode === regionId) {
    commitStatePatch({ shapeMode: "FULL_NECK" }, { syncControls: false, refresh: false });
  } else {
    commitStatePatch({ shapeMode: /** @type {any} */ (regionId) }, { syncControls: false, refresh: false });
  }

  syncControlsWithState();
  refreshAll();
}

/**
 * Nível 2: Clique no botão ▶ da cápsula ativa — executa em sequência as notas daquela posição.
 * @param {string} regionId
 */
function handlePlayPositionRegion(regionId) {
  if (playingRegionId === regionId) {
    stopRegionPlayback(true);
    return;
  }

  clearAllActivePlayback();
  clearShiftOverlay(false);

  const notes = computePositionRegionSequence(state, regionId);
  if (!notes.length) return;

  playingRegionId = regionId;
  const stepMs = 310;
  suspendPitchDetection(notes.length * stepMs + 500);

  notes.forEach((n, idx) => {
    const tId = window.setTimeout(() => {
      highlightedRegionNodeKey = `${n.course}:${n.qFromNut}`;
      selectedStaffOrNeckPitch = {
        absQ: n.absQ,
        pitchClassQ: n.pitchClassQ,
        qFromNut: n.qFromNut,
        course: n.course,
        finger: n.finger,
        freq: n.freq
      };
      playPluckedNote(n.freq, 0.85);
      refreshAll();
    }, idx * stepMs);
    regionPlaybackTimers.push(tId);
  });

  const endId = window.setTimeout(() => {
    playingRegionId = null;
    highlightedRegionNodeKey = null;
    selectedStaffOrNeckPitch = null;
    refreshAll();
  }, notes.length * stepMs + 320);
  regionPlaybackTimers.push(endId);

  refreshAll();
}

/**
 * Nível 3: Clique nos pivôs ⇄P2, ⇄P3 (mudança de posição) ou =1ª..5ª (ponte de uníssono).
 * @param {{ type: string, badge: string, targetCourse: number | null, targetPosId: string | null, course: number, qFromNut: number, absQ: number, pitchClassQ: number, freq: number }} payload
 */
function handlePivotAction(payload) {
  clearAllActivePlayback();
  clearShiftOverlay(false);

  const isEn = state.lang !== "pt";

  if (payload.type === "UNISON_BRIDGE" && payload.targetCourse !== null) {
    suspendPitchDetection(950);
    playPluckedNote(payload.freq, 1.1);
    const tId = window.setTimeout(() => {
      playPluckedNote(payload.freq, 1.4);
    }, 280);
    regionPlaybackTimers.push(tId);

    selectedStaffOrNeckPitch = {
      absQ: payload.absQ,
      pitchClassQ: payload.pitchClassQ,
      qFromNut: payload.qFromNut,
      course: payload.course,
      freq: payload.freq
    };

    activeShiftOverlay = {
      type: "UNISON",
      fromCourse: payload.course,
      fromQ: payload.qFromNut,
      toCourse: payload.targetCourse,
      toQ: 0,
      absQ: payload.absQ,
      pitchClassQ: payload.pitchClassQ
    };

    shiftOverlayTimer = window.setTimeout(() => {
      clearShiftOverlay(true);
    }, 4500);

    refreshAll();
    return;
  }

  if (payload.type === "SHIFT_POS2" || payload.type === "SHIFT_POS3") {
    const prevMode = state.shapeMode;
    const prevBounds = getPositionBounds(prevMode, state.boxAnchorQ);

    let nextMode = payload.targetPosId || "POS_SECOND";
    if (payload.type === "SHIFT_POS2" && prevMode === "POS_SECOND") {
      nextMode = "OPEN_FIRST_POS";
    } else if (payload.type === "SHIFT_POS3" && prevMode === "POS_THIRD_BODY") {
      nextMode = "POS_SECOND";
    }

    const nextBounds = getPositionBounds(nextMode, state.boxAnchorQ);
    const shortName = (/** @type {string} */ m) => {
      if (m === "OPEN_FIRST_POS") return "I";
      if (m === "POS_SECOND") return "II";
      if (m === "POS_THIRD_BODY") return "III";
      return isEn ? "Full" : "I";
    };

    commitStatePatch({ shapeMode: /** @type {any} */ (nextMode) }, { syncControls: false, refresh: false });
    suspendPitchDetection(700);
    playPluckedNote(payload.freq, 1.35);

    activeShiftOverlay = {
      type: "SHIFT",
      fromPosId: prevMode,
      toPosId: nextMode,
      fromThumbQ: prevBounds.thumbQ,
      toThumbQ: nextBounds.thumbQ,
      course: payload.course,
      pivotQ: payload.qFromNut,
      badgeText: isEn
        ? `⇄ Shift ${shortName(prevMode)} → ${shortName(nextMode)} (${prevBounds.thumbQ}q→${nextBounds.thumbQ}q)`
        : `⇄ Pos ${shortName(prevMode)} → ${shortName(nextMode)} (${prevBounds.thumbQ}q→${nextBounds.thumbQ}q)`
    };

    shiftOverlayTimer = window.setTimeout(() => {
      clearShiftOverlay(true);
    }, 4500);

    syncControlsWithState();
    refreshAll();
  }
}

/**
 * Normaliza texto para busca segura sem acentos.
 * @param {string} str
 */
/**
 * Resolve o ID real de um Iqa' a partir de DB.iqaat (ou do <select> no DOM como fallback),
 * garantindo compatibilidade mesmo se o ID em database.js variar (ex.: iqa_samai vs iqa_samai_thaqil).
 * @param {string | undefined} preferredId
 * @param {string | undefined} keyword
 * @returns {string | null}
 */
/**
 * Resolve o ID real de uma afinação em DB.tunings por ID exato ou palavras-chave.
 * @param {string | undefined} preferredId
 * @param {string[] | undefined} keywords
 * @returns {string | null}
 */
/**
 * Resolve o ID real de um Maqam, Jins, Escala, Acorde ou Cadência em DB.
 * @param {"MAQAM"|"JINS"|"SCALE"|"CHORD"|"CADENCE"} mode
 * @param {string | undefined} preferredId
 * @param {string[] | undefined} keywords
 * @returns {string | null}
 */
/**
 * Alterna o caráter sonoro Sírio/Egípcio, persiste a preferência e toca uma prévia na tônica ativa.
 */

function resolveStudyIqaId(preferredId, keyword) {
  return resolveStudyIqaIdFromDb(DB, preferredId, keyword, document);
}

function resolveStudyTuningId(preferredId, keywords) {
  return resolveStudyTuningIdFromDb(DB, preferredId, keywords);
}

function resolveStudyEntityId(mode, preferredId, keywords) {
  return resolveStudyEntityIdFromDb(DB, mode, preferredId, keywords);
}

function syncSympatheticOpenCoursesFromState() {
  try {
    const tuning = DB.tunings.find((item) => item.id === state.tuningId) || DB.tunings[0];
    if (tuning && Array.isArray(tuning.courses)) {
      setSympatheticOpenCourses(tuning.courses.map((c) => c.freq_hz));
    }
  } catch {
    // Ignora
  }
}

function applyOudTimbreProfileWithPreview(targetProfile) {
  const applied = setOudTimbreProfile(/** @type {any} */ (targetProfile));
  try {
    localStorage.setItem("oud_timbre_pref", applied);
  } catch {
    // Ignora
  }
  syncControlsWithState();
  renderStudyGuidePane();
  suspendPitchDetection(750);
  const previewFreq = 130.81278 * Math.pow(2, ((state.rootQ % 24) + 24) % 24 / 24);
  playPluckedNote(previewFreq, 1.35, 0.36, { risha: "DOWN" });
}

function toggleOudTimbreProfileWithPreview() {
  const cur = getOudTimbreProfile();
  const curIdx = OUD_TIMBRE_PROFILES.indexOf(cur);
  const nextProfile = OUD_TIMBRE_PROFILES[(curIdx + 1) % OUD_TIMBRE_PROFILES.length] || "syrian";
  applyOudTimbreProfileWithPreview(nextProfile);
}

function toggleSympatheticResonanceWithPreview() {
  const nextEnabled = !getSympatheticResonanceEnabled();
  setSympatheticResonanceEnabled(nextEnabled);
  syncSympatheticOpenCoursesFromState();
  syncControlsWithState();
  suspendPitchDetection(750);
  const previewFreq = 261.62557 * Math.pow(2, ((state.rootQ % 24) + 24) % 24 / 24);
  playPluckedNote(previewFreq, 1.45, 0.34, { risha: "DOWN" });
}

function handlePlayRashPreview() {
  setActiveHeaderMenu(null);
  clearAllActivePlayback();
  syncSympatheticOpenCoursesFromState();
  const baseFreq = selectedStaffOrNeckPitch?.freq
    || (130.81278 * Math.pow(2, ((state.rootQ % 24) + 24) % 24 / 24));
  suspendPitchDetection(1900);
  playRashTremolo(baseFreq, 1.65, 0.36, { contour: "swell" });
}

/**
 * Aplica o preset completo de uma lição do Guia de Estudos no espelho do Oud.
 * @param {string} lessonId
 * @param {{ playConfirmTone?: boolean, scrollToStage?: boolean }} [opts]
 */
const STUDY_LOCK_TUNING_KEY = "oud_study_lock_tuning_v1";
let lockStudyPhysicalTuning = (() => {
  try { return localStorage.getItem(STUDY_LOCK_TUNING_KEY) === "1"; } catch { return false; }
})();

function buildActiveCoachMotif() {
  const activeStruct = getActiveStructure(state);
  const effRootQ = ((activeStruct.effectiveRootQ % 24) + 24) % 24;
  const a4Scale = (typeof getReferenceA4Hz === "function" ? getReferenceA4Hz() : 440) / 440;
  const baseOctQ = 24; // C3..C4 confortável no Oud

  /** @type {number[]} */
  let relIntervals = [];
  const entity = activeStruct.entity;
  if (state.mode === "MAQAM" && entity?.sayr_phrases?.[state.sayrPhraseIndex]?.steps?.length) {
    relIntervals = entity.sayr_phrases[state.sayrPhraseIndex].steps
      .slice(0, 4)
      .map((/** @type {any} */ s) => Number(s.interval_q) || 0);
  } else if (Array.isArray(activeStruct.intervals) && activeStruct.intervals.length) {
    relIntervals = activeStruct.intervals.slice(0, 4);
  } else {
    relIntervals = [0, 4, 7, 10];
  }

  return relIntervals.map((intQ) => {
    const modQ = ((intQ % 24) + 24) % 24;
    const pcQ = (effRootQ + modQ) % 24;
    const absQ = baseOctQ + effRootQ + intQ;
    const centsDev = activeStruct.centsMap?.[intQ] ?? activeStruct.centsMap?.[modQ] ?? 0;
    const pc = PITCH_CLASSES_24[pcQ] || PITCH_CLASSES_24[0];
    const freqHz = 65.40639132514966 * a4Scale * Math.pow(2, (absQ * 50 + centsDev) / 1200);
    return { pcQ, absQ, label: pc.flat, freqHz };
  });
}

/**
 * Gera e copia um link direto (#hash) com o preset da lição + les=<lessonId>.
 * @param {string} lessonId
 */
function copyStudyLessonLink(lessonId) {
  const lesson = getStudyLessonById(lessonId);
  if (!lesson) return;
  if (appliedStudyLessonId !== lesson.id) {
    applyStudyLessonPreset(lesson.id, { playConfirmTone: false, scrollToStage: false });
  }
  const url = syncStateToUrl(state, { lessonId: lesson.id });
  const loc = localizeStudyLesson(state.lang, lesson);
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    navigator.clipboard.writeText(url).catch(() => {});
  }
  stringAtlasBridge?.notifyLessonLinkCopied?.(loc.title);
}

/**
 * Aplica um dos 4 Perfis de Estúdio (Afinação, Taqsim, Ritmo & Ouvido ou Palco/Zen).
 * @param {string} profileId
 */
let studioMixerState = loadMixerLevels();
setStudioMixerLevels(studioMixerState);
let tapTempoHistory = [];
let speedTrainerCfg = { enabled: false, startBpm: 80, targetBpm: 120, stepBpm: 4, cyclesPerStep: 2, completedCycles: 0 };

function applyStudioBpmValue(nextBpm) {
  const clamped = Math.max(50, Math.min(175, Math.round(Number(nextBpm) || 96)));
  const sliderBpm = /** @type {HTMLInputElement | null} */ (document.getElementById("slider-bpm"));
  if (sliderBpm) sliderBpm.value = String(clamped);
  commitStatePatch({ bpm: clamped }, { syncControls: true, refresh: true });
  if (isIqaPlaying && typeof restartIqaIfPlaying === "function") {
    restartIqaIfPlaying();
  }
}

function handleTapTempoAction() {
  const res = computeTapTempoFromTaps([...tapTempoHistory, Date.now()]);
  tapTempoHistory = res.nextTimestamps;
  if (res.bpm !== null) {
    applyStudioBpmValue(res.bpm);
    showToast(
      state.lang !== "pt" ? `Tap Tempo: ${res.bpm} BPM` : `Tap Tempo: ${res.bpm} BPM`,
 { type: "info", icon: "", durationMs: 1100 }
    );
  }
}

function getSpeedTrainerState() {
  return { ...speedTrainerCfg };
}

function configureSpeedTrainerState(patch) {
  speedTrainerCfg = {
    ...speedTrainerCfg,
    ...(patch || {}),
    startBpm: Math.max(50, Math.min(175, Math.round(Number(patch?.startBpm ?? speedTrainerCfg.startBpm) || 80))),
    targetBpm: Math.max(50, Math.min(175, Math.round(Number(patch?.targetBpm ?? speedTrainerCfg.targetBpm) || 120))),
    stepBpm: Math.max(1, Math.min(25, Math.round(Number(patch?.stepBpm ?? speedTrainerCfg.stepBpm) || 4))),
    cyclesPerStep: Math.max(1, Math.min(16, Math.round(Number(patch?.cyclesPerStep ?? speedTrainerCfg.cyclesPerStep) || 2))),
    completedCycles: Math.max(0, Math.trunc(Number(patch?.completedCycles ?? speedTrainerCfg.completedCycles) || 0))
  };
  if (speedTrainerCfg.enabled) {
    const nextBpm = computeSpeedTrainerBpm(speedTrainerCfg);
    applyStudioBpmValue(nextBpm);
  }
  return getSpeedTrainerState();
}

function advanceSpeedTrainerCycle() {
  if (!speedTrainerCfg.enabled) return null;
  speedTrainerCfg.completedCycles += 1;
  const nextBpm = computeSpeedTrainerBpm(speedTrainerCfg);
  if (nextBpm !== state.bpm) {
    applyStudioBpmValue(nextBpm);
  }
  return nextBpm;
}

function applyStudioWorkflowPreset(profileId) {
  executeStudioWorkflowPreset(profileId, {
    toggleZenMode,
    commitStatePatch,
    openLiveTunerBar,
    setActiveDeckTab
  });
}

function applyStudyLessonPreset(lessonId, opts = {}) {
  const lesson = getStudyLessonById(lessonId);
  if (!lesson) return;

  clearAllActivePlayback();
  clearShiftOverlay(false);
  selectedStaffOrNeckPitch = null;
  modulationOrigin = null;

  const p = lesson.preset;
  const resolvedTuning = (typeof resolveStudyTuningId === "function" && (p.tuningId || p.tuningKeywords))
    ? resolveStudyTuningId(p.tuningId, p.tuningKeywords)
    : p.tuningId;
  const keptPhysicalTuning = Boolean(lockStudyPhysicalTuning && resolvedTuning && resolvedTuning !== state.tuningId);
  if (resolvedTuning && !lockStudyPhysicalTuning && typeof setLockedTunerCourse === "function") {
    setLockedTunerCourse(null);
  }

  const resolvedEntity = typeof resolveStudyEntityId === "function"
    ? resolveStudyEntityId(p.mode, p.entityId, p.entityKeywords)
    : p.entityId;

  /** @type {Record<string, any>} */
  const patch = {
    anchorAbsQ: null,
    octavePathOnly: false,
    mode: p.mode,
    rootQ: p.rootQ,
    direction: p.direction || "ASC",
    shapeMode: p.shapeMode,
    labelMode: p.labelMode,
    jinsFilter: p.jinsFilter || "ALL",
    showSemiGuides: p.showSemiGuides,
    showMicroGuides: p.showMicroGuides,
    showGhostNotes: p.showGhostNotes,
    showSayr: p.showSayr,
    sayrPhraseIndex: typeof p.sayrPhraseIndex === "number" ? p.sayrPhraseIndex : 0,
    showStaff: p.showStaff,
    staffMode: p.staffMode || "SCALE",
    showPositionsMap: p.showPositionsMap,
    cadenceStepIndex: 0,
  };

  if (resolvedTuning && !lockStudyPhysicalTuning) patch.tuningId = resolvedTuning;
  if (p.tradition) patch.tradition = p.tradition;
  if (resolvedEntity) patch.entityId = resolvedEntity;
  if (typeof p.chordVoicingOnly === "boolean") patch.chordVoicingOnly = p.chordVoicingOnly;
  if (typeof p.boxAnchorQ === "number") patch.boxAnchorQ = p.boxAnchorQ;
  if (p.iqaId) patch.iqaId = p.iqaId;
  if (typeof p.bpm === "number") patch.bpm = p.bpm;

  commitStatePatch(patch, { syncControls: false, refresh: false });

  if (p.tradition) {
    const mappedTimbre = mapTraditionToTimbreProfile(p.tradition);
    if (mappedTimbre) setOudTimbreProfile(mappedTimbre);
  }

  if (typeof p.bpm === "number") {
    const sliderBpm = /** @type {HTMLInputElement | null} */ (document.getElementById("slider-bpm"));
    const labelBpm = document.getElementById("label-bpm");
    if (sliderBpm) sliderBpm.value = String(state.bpm);
    if (labelBpm) labelBpm.textContent = String(state.bpm);
    if (typeof restartIqaIfPlaying === "function") restartIqaIfPlaying();
  }

  activeStudyLessonId = lesson.id;
  activeStudyModuleId = lesson.moduleId;
  appliedStudyLessonId = lesson.id;
  saveStudyProgress();
  syncControlsWithState();
  refreshAll();
  stringAtlasBridge?.refreshCoach?.();
  if (keptPhysicalTuning) {
    const curTuningObj = DB.tunings.find((tObj) => tObj.id === state.tuningId);
    const tLabel = curTuningObj
      ? (state.lang !== "pt" ? (curTuningObj.nameEn || curTuningObj.name) : curTuningObj.name)
      : state.tuningId;
    stringAtlasBridge?.notifyTuningLocked?.(tLabel);
  }

  if (opts.playConfirmTone !== false) {
    suspendPitchDetection(650);
    const confirmFreq = 130.81278 * Math.pow(2, (((state.rootQ % 24) + 24) % 24) / 24);
    playPluckedNote(confirmFreq, 1.15, 0.28);
  }

  if (opts.scrollToStage && isMobileViewport()) {
    requestAnimationFrame(() => {
      document.querySelector(".neck-showcase")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

/**
 * Executa o exemplo sonoro recomendado pela lição ativa (Escala, Taqsim, Arpejo ou Posição).
 * @param {string} lessonId
 */
function playStudyLessonExample(lessonId) {
  const lesson = getStudyLessonById(lessonId);
  if (!lesson) return;

  if (appliedStudyLessonId !== lesson.id) {
    applyStudyLessonPreset(lesson.id, { playConfirmTone: false, scrollToStage: false });
  }

  if (lesson.audioAction === "REGION") {
    handlePlayPositionRegion(lesson.preset.shapeMode);
    return;
  }

  if (lesson.audioAction === "ARPEGGIO" && currentChordVoicingFreqs.length > 0) {
    suspendPitchDetection(currentChordVoicingFreqs.length * 220 + 500);
    arpeggiateChordVoicing(currentChordVoicingFreqs);
    return;
  }

  if (lesson.audioAction === "TAQSIM" && state.mode === "MAQAM") {
    handlePlayTaqsim();
    return;
  }

  handlePrimaryAudioAction();
}

/**
 * Marca ou desmarca uma lição como concluída e persiste no localStorage.
 * @param {string} lessonId
 */
function toggleStudyLessonComplete(lessonId) {
  if (completedStudyLessons.has(lessonId)) {
    completedStudyLessons.delete(lessonId);
  } else {
    completedStudyLessons.add(lessonId);
  }
  saveStudyProgress();
  syncCommandBarSummaries();
  renderStudyGuidePane();
}

/**
 * Renderiza toda a aba "Guia de Estudos" (barra de progresso, filtro por nível, 10 capítulos, cartões e missão ativa).
 */
/**
 * Monta o HTML do bloco recolhível "Dossiê Teórico, Intonação & Repertório" para a lição ativa.
 * @param {string} lessonId
 * @param {boolean} isEn
 */
/** @type {Record<string, { targetMode: "MAQAM"|"JINS", targetId: string, offsetQ: number, isGhammaz?: boolean, pivotPt: string, pivotEn: string, reasonPt: string, reasonEn: string }[]>} */
const MODULATION_RADAR_MAP = {
  maqam_rast: [
    {
      targetMode: "JINS",
      targetId: "jins_hijaz",
      offsetQ: 14,
      isGhammaz: true,
      pivotPt: "5º Grau (Ghammaz)",
      pivotEn: "5th Degree (Ghammaz)",
      reasonPt: "Converte o 2º Jins em Hijaz sobre o Ghammaz, criando a célebre sonoridade de Maqam Suznak.",
      reasonEn: "Converts the upper Jins into Hijaz on the Ghammaz, creating the classic Maqam Suznak color."
    },
    {
      targetMode: "JINS",
      targetId: "jins_nahawand",
      offsetQ: 14,
      isGhammaz: true,
      pivotPt: "5º Grau (Ghammaz)",
      pivotEn: "5th Degree (Ghammaz)",
      reasonPt: "Inflexão descendente natural do Rast introduzindo o 7º grau menor (Ajam) rumo à resolução.",
      reasonEn: "Natural descending inflection of Rast introducing the minor 7th (Ajam) toward resolution."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_bayati",
      offsetQ: 4,
      pivotPt: "2º Grau (Dukah +1 Tom)",
      pivotEn: "2nd Degree (Dukah +1 Tone)",
      reasonPt: "Modulação lírica para o 2º grau aproveitando as notas comuns da família Rast/Bayati.",
      reasonEn: "Lyrical modulation to the 2nd degree sharing the core pitches of the Rast/Bayati family."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_sikah",
      offsetQ: 7,
      pivotPt: "3º Grau Neutro (Sikah)",
      pivotEn: "Neutral 3rd (Sikah)",
      reasonPt: "Ancora temporariamente o repouso sobre a terça neutra microtonal (3-) do próprio Rast.",
      reasonEn: "Temporarily anchors the tonic directly on Rast's microtonal neutral third (3-)."
    }
  ],
  maqam_bayati: [
    {
      targetMode: "JINS",
      targetId: "jins_hijaz",
      offsetQ: 10,
      isGhammaz: true,
      pivotPt: "4º Grau (Ghammaz)",
      pivotEn: "4th Degree (Ghammaz)",
      reasonPt: "Transforma o 4º grau em Jins Hijaz (caminho de Bayati Shuri / Karjighar), muito frequente no Taqsim.",
      reasonEn: "Turns the 4th degree into Jins Hijaz (Bayati Shuri / Karjighar pathway), a staple in Taqsim."
    },
    {
      targetMode: "JINS",
      targetId: "jins_rast",
      offsetQ: 10,
      isGhammaz: true,
      pivotPt: "4º Grau (Ghammaz)",
      pivotEn: "4th Degree (Ghammaz)",
      reasonPt: "Abre o registro superior com Jins Rast sobre a 4ª justa, iluminando o fraseado ascendente.",
      reasonEn: "Opens the upper register with Jins Rast on the 4th degree, brightening ascending phrases."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_saba",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Bemoliza o 4º grau (b4 diminuta) mantendo a mesma tônica, mergulhando na tensão do Saba.",
      reasonEn: "Lowers the 4th degree (diminished b4) on the same tonic, shifting into the tension of Saba."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_rast",
      offsetQ: 20,
      pivotPt: "7º Grau Subtônico (-1 Tom)",
      pivotEn: "Subtonic b7 (-1 Whole Tone)",
      reasonPt: "Desce 1 tom inteiro abaixo do Qarar para repousar na matriz fundamental do Maqam Rast.",
      reasonEn: "Steps down 1 whole tone below the Qarar to rest on the foundational Maqam Rast matrix."
    }
  ],
  maqam_saba: [
    {
      targetMode: "JINS",
      targetId: "jins_hijaz",
      offsetQ: 6,
      isGhammaz: true,
      pivotPt: "3º Grau Menor (Ghammaz b3)",
      pivotEn: "Minor 3rd (Ghammaz b3)",
      reasonPt: "Isola o Jins Hijaz superposto no 3º grau onde o Saba constrói seu clímax melódico.",
      reasonEn: "Isolates the overlapping Jins Hijaz on the 3rd degree where Saba builds its melodic climax."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_bayati",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Relaxa a 4ª diminuta de volta para a 4ª justa, dissolvendo a tensão do Saba em Bayati.",
      reasonEn: "Relaxes the diminished 4th back to a perfect 4th, resolving Saba's tension into Bayati."
    },
    {
      targetMode: "JINS",
      targetId: "jins_ajam",
      offsetQ: 16,
      pivotPt: "6º Grau Menor (b6)",
      pivotEn: "Minor 6th Degree (b6)",
      reasonPt: "Janela luminosa em modo maior (Jins Ajam) sobre o 6º grau antes da descida final.",
      reasonEn: "Bright major window (Jins Ajam) on the 6th degree before the final cadential descent."
    }
  ],
  maqam_hijaz: [
    {
      targetMode: "JINS",
      targetId: "jins_rast",
      offsetQ: 10,
      isGhammaz: true,
      pivotPt: "4º Grau (Ghammaz)",
      pivotEn: "4th Degree (Ghammaz)",
      reasonPt: "Rota ascendente clássica do Hijaz introduzindo o 6º grau neutro microtonal.",
      reasonEn: "Classic ascending pathway of Hijaz introducing the microtonal neutral 6th."
    },
    {
      targetMode: "JINS",
      targetId: "jins_nahawand",
      offsetQ: 10,
      isGhammaz: true,
      pivotPt: "4º Grau (Ghammaz)",
      pivotEn: "4th Degree (Ghammaz)",
      reasonPt: "Estabelece repouso menor suave sobre o Ghammaz preparando a descida pelo b6.",
      reasonEn: "Establishes a gentle minor rest on the Ghammaz preparing the descent through b6."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_bayati",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Suaviza a tônica convertendo o salto de 2ª aumentada do Hijaz na 2ª neutra do Bayati.",
      reasonEn: "Softens the tonic by converting Hijaz's augmented 2nd leap into Bayati's neutral 2nd."
    },
    {
      targetMode: "JINS",
      targetId: "jins_nikriz",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Desloca o salto de 2ª aumentada dos graus b2–3 para os graus b3–#4 na mesma tônica.",
      reasonEn: "Shifts the augmented 2nd leap from degrees b2–3 to degrees b3–#4 on the same tonic."
    }
  ],
  maqam_nahawand: [
    {
      targetMode: "JINS",
      targetId: "jins_ajam",
      offsetQ: 6,
      pivotPt: "3º Grau (Relativo Maior b3)",
      pivotEn: "3rd Degree (Relative Major b3)",
      reasonPt: "Modulação clássica para o Jins Ajam relativo maior sobre a mediante.",
      reasonEn: "Classic modulation to the relative major Jins Ajam on the mediant."
    },
    {
      targetMode: "JINS",
      targetId: "jins_hijaz",
      offsetQ: 14,
      isGhammaz: true,
      pivotPt: "5º Grau (Ghammaz)",
      pivotEn: "5th Degree (Ghammaz)",
      reasonPt: "Ativa a sensível (7º grau maior) no tetracorde superior para impulsionar a resolução.",
      reasonEn: "Activates the leading tone (major 7th) in the upper tetrachord to drive resolution."
    },
    {
      targetMode: "JINS",
      targetId: "jins_bayati",
      offsetQ: 14,
      isGhammaz: true,
      pivotPt: "5º Grau (Ghammaz)",
      pivotEn: "5th Degree (Ghammaz)",
      reasonPt: "Introduz inflexão microtonal sobre a dominante (6º grau neutro).",
      reasonEn: "Introduces a microtonal inflection on the dominant (neutral 6th degree)."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_nikriz",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Eleva o 4º grau (#4) sobre a mesma base menor para criar tensão cromática.",
      reasonEn: "Raises the 4th degree (#4) over the same minor base to create chromatic pull."
    }
  ],
  maqam_kurd: [
    {
      targetMode: "JINS",
      targetId: "jins_nahawand",
      offsetQ: 10,
      isGhammaz: true,
      pivotPt: "4º Grau (Ghammaz)",
      pivotEn: "4th Degree (Ghammaz)",
      reasonPt: "Expande o desenvolvimento melódico sobre o tetracorde menor do 4º grau.",
      reasonEn: "Expands melodic development over the minor tetrachord on the 4th degree."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_hijaz",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Eleva a 3ª menor para 3ª maior mantendo o b2, transformando Kurd em Hijaz.",
      reasonEn: "Raises the minor 3rd to a major 3rd while keeping b2, transforming Kurd into Hijaz."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_bayati",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Eleva o b2 em 1 quarto de tom (2-), transitando do mundo 12-TET para o Bayati.",
      reasonEn: "Raises b2 by a quarter tone (2-), transitioning from 12-TET Phrygian into Bayati."
    }
  ],
  maqam_sikah: [
    {
      targetMode: "JINS",
      targetId: "jins_rast",
      offsetQ: 7,
      isGhammaz: true,
      pivotPt: "3º Grau (Ghammaz)",
      pivotEn: "3rd Degree (Ghammaz)",
      reasonPt: "Desenvolve o Jins Rast sobre a nota natural 7 quartos de tom acima da tônica Sikah.",
      reasonEn: "Develops Jins Rast on the natural pitch 7 quarter tones above the Sikah tonic."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_huzam",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Converte o 2º Jins em Hijaz mantendo a mesma tônica microtonal Sikah.",
      reasonEn: "Converts the upper Jins into Hijaz while keeping the same microtonal Sikah tonic."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_rast",
      offsetQ: 17,
      pivotPt: "Base Rast (-3ª Neutra)",
      pivotEn: "Rast Matrix (-Neutral 3rd)",
      reasonPt: "Resolve descendentemente na fundamental Rast situada uma terça neutra abaixo.",
      reasonEn: "Resolves downward onto the underlying Rast tonic a neutral third below."
    }
  ],
  maqam_huzam: [
    {
      targetMode: "JINS",
      targetId: "jins_hijaz",
      offsetQ: 7,
      isGhammaz: true,
      pivotPt: "3º Grau (Ghammaz)",
      pivotEn: "3rd Degree (Ghammaz)",
      reasonPt: "Isola o brilho do Jins Hijaz ancorado no 3º grau do Huzam.",
      reasonEn: "Isolates the bright Jins Hijaz anchored on Huzam's 3rd degree."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_sikah",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Suaviza o tetracorde superior trocando Hijaz por Jins Rast.",
      reasonEn: "Softens the upper tetrachord by replacing Hijaz with Jins Rast."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_rast",
      offsetQ: 17,
      pivotPt: "Base Rast (-3ª Neutra)",
      pivotEn: "Rast Matrix (-Neutral 3rd)",
      reasonPt: "Conecta o Huzam à sua matriz Rast subjacente.",
      reasonEn: "Connects Huzam to its underlying Rast parent scale."
    }
  ],
  maqam_nikriz: [
    {
      targetMode: "JINS",
      targetId: "jins_nahawand",
      offsetQ: 14,
      isGhammaz: true,
      pivotPt: "5º Grau (Ghammaz)",
      pivotEn: "5th Degree (Ghammaz)",
      reasonPt: "Explora o tetracorde menor superior a partir do Ghammaz de 5ª justa.",
      reasonEn: "Explores the upper minor tetrachord starting on the perfect 5th Ghammaz."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_nawa_athar",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Troca o 2º Jins por Hijaz, criando dois saltos de 2ª aumentada na mesma oitava.",
      reasonEn: "Replaces the upper Jins with Hijaz, creating two augmented 2nd leaps in one octave."
    },
    {
      targetMode: "JINS",
      targetId: "jins_hijaz",
      offsetQ: 4,
      pivotPt: "2º Grau (+1 Tom)",
      pivotEn: "2nd Degree (+1 Tone)",
      reasonPt: "Pivô interno: o pentacorde Nikriz contém exatamente um Jins Hijaz a partir do 2º grau.",
      reasonEn: "Internal pivot: the Nikriz pentachord embeds a complete Jins Hijaz starting on its 2nd degree."
    }
  ],
  maqam_nawa_athar: [
    {
      targetMode: "JINS",
      targetId: "jins_hijaz",
      offsetQ: 14,
      isGhammaz: true,
      pivotPt: "5º Grau (Ghammaz)",
      pivotEn: "5th Degree (Ghammaz)",
      reasonPt: "Isola o Jins Hijaz superior responsável pela sensível dramática rumo à oitava.",
      reasonEn: "Isolates the upper Jins Hijaz responsible for the dramatic leading tone to the octave."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_nikriz",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Relaxa o registro superior convertendo o 2º Jins em Nahawand.",
      reasonEn: "Relaxes the upper register by converting the 2nd Jins into Nahawand."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_nahawand",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Resolve o #4 de volta para a 4ª justa mantendo a tônica e a dominante.",
      reasonEn: "Resolves #4 back to a perfect 4th while keeping the same tonic and dominant."
    }
  ],
  maqam_ajam: [
    {
      targetMode: "MAQAM",
      targetId: "maqam_nahawand",
      offsetQ: 18,
      pivotPt: "6º Grau (Relativo Menor)",
      pivotEn: "6th Degree (Relative Minor)",
      reasonPt: "Modulação clássica para o Maqam Nahawand relativo menor.",
      reasonEn: "Classic modulation to the relative minor Maqam Nahawand."
    },
    {
      targetMode: "JINS",
      targetId: "jins_nahawand",
      offsetQ: 14,
      isGhammaz: true,
      pivotPt: "5º Grau (Ghammaz)",
      pivotEn: "5th Degree (Ghammaz)",
      reasonPt: "Inflexão descendente com b7 menor (caminho Mixolídio de fechamento do Ajam).",
      reasonEn: "Descending inflection with minor b7 (Mixolydian cadential path of Ajam)."
    },
    {
      targetMode: "MAQAM",
      targetId: "maqam_rast",
      offsetQ: 0,
      pivotPt: "1º Grau (Mesmo Qarar)",
      pivotEn: "1st Degree (Same Qarar)",
      reasonPt: "Inflexiona a 3ª e a 7ª maiores em 1 quarto de tom para baixo, entrando em Rast.",
      reasonEn: "Inflects the major 3rd and 7th down by a quarter tone, entering Maqam Rast."
    }
  ]
};


const studyGuideView = createStudyGuideView({
  onRenderCoach: () => { try { ensureStringAtlasBridge()?.refreshUi?.(); } catch {} },
  getState: () => state,
  getActiveStudyModuleId: () => activeStudyModuleId,
  setActiveStudyModuleId: (v) => { activeStudyModuleId = v; },
  getActiveStudyLessonId: () => activeStudyLessonId,
  setActiveStudyLessonId: (v) => { activeStudyLessonId = v; },
  getAppliedStudyLessonId: () => appliedStudyLessonId,
  getLockPhysicalTuning: () => lockStudyPhysicalTuning,
  setLockPhysicalTuning: (v) => {
    lockStudyPhysicalTuning = Boolean(v);
    try { localStorage.setItem(STUDY_LOCK_TUNING_KEY, lockStudyPhysicalTuning ? "1" : "0"); } catch {}
  },
  copyStudyLessonLink: (lessonId) => copyStudyLessonLink(lessonId),
  getTeacherAssignment: () => activeTeacherAssignment,
  dismissTeacherAssignment: () => {
    activeTeacherAssignment = null;
    renderStudyGuidePane();
  },
  onApplyAssignmentBpm: (bpmVal) => {
    const safeBpm = Math.max(50, Math.min(175, Math.round(Number(bpmVal) || 96)));
    commitStatePatch({ bpm: safeBpm }, { syncControls: true, refresh: true });
  },
  getCompletedStudyLessons: () => completedStudyLessons,
  getEtudePlaybackTimers: () => etudePlaybackTimers,
  setEtudePlaybackTimers: (v) => { etudePlaybackTimers = v; },
  getEtudeKindFilter: () => typeof etudeKindFilter !== "undefined" ? etudeKindFilter : "ALL",
  setEtudeKindFilter: (v) => { if (typeof etudeKindFilter !== "undefined") etudeKindFilter = v; },
  getEtudeRootOverrideQ: () => typeof etudeRootOverrideQ !== "undefined" ? etudeRootOverrideQ : null,
  setEtudeRootOverrideQ: (v) => { if (typeof etudeRootOverrideQ !== "undefined") etudeRootOverrideQ = v; },
  getStudyModules: () => STUDY_MODULES,
  getAllStudyLessons,
  getStudyLessonById,
  getNextStudyLesson,
  localizeStudyModule,
  localizeStudyLesson,
  getLocalizedStudyDossier,
  getAvailableEtudeKinds,
  generateTechnicalEtude,
  applyStudyLessonPreset,
  playStudyLessonExample,
  toggleStudyLessonComplete,
  saveStudyProgress,
  syncCommandBarSummaries: (...args) => syncCommandBarSummaries(...args),
  syncLiveTunerUI: (...args) => syncLiveTunerUI(...args),
  openLiveTunerBar,
  toggleDroneAudio,
  toggleIqaPlayback,
  setActiveDeckTab,
  openGlossary: (...args) => openGlossary(...args),
  playPluckedNote,
  playCountInClick,
  clearSequenceTimers,
  suspendPitchDetection,
  escapeHtml,
  safeT,
  getActiveStudyLevelFilter: () => typeof activeStudyLevelFilter !== "undefined" ? activeStudyLevelFilter : "ALL",
  setActiveStudyLevelFilter: (v) => { if (typeof activeStudyLevelFilter !== "undefined") activeStudyLevelFilter = v; },
  getActiveEtudeKind: () => typeof activeEtudeKind !== "undefined" ? activeEtudeKind : "ALL",
  setActiveEtudeKind: (v) => { if (typeof activeEtudeKind !== "undefined") activeEtudeKind = v; },
  getActiveEtudeSpeed: () => typeof activeEtudeSpeed !== "undefined" ? activeEtudeSpeed : 0.85,
  setActiveEtudeSpeed: (v) => { if (typeof activeEtudeSpeed !== "undefined") activeEtudeSpeed = v; },
  getIsEtudeLoopPlaying: () => typeof isEtudeLoopPlaying !== "undefined" ? isEtudeLoopPlaying : false,
  setIsEtudeLoopPlaying: (v) => { if (typeof isEtudeLoopPlaying !== "undefined") isEtudeLoopPlaying = Boolean(v); },
  setAppliedStudyLessonId: (v) => { appliedStudyLessonId = v; },
  getHighlightedSequenceStep: () => highlightedSequenceStep,
  setHighlightedSequenceStep: (v) => { highlightedSequenceStep = v; },
  getIsIqaPlaying: () => isIqaPlaying,
  isPitchListening,
  getOudTimbreProfile,
  toggleOudTimbreProfileWithPreview,
  commitStatePatch,
  toggleZenMode,
  refreshAll,
  syncControlsWithState,
  clearAllActivePlayback,
  getIsStudyDossierOpen: () => typeof isStudyDossierOpen !== "undefined" ? isStudyDossierOpen : false,
  setIsStudyDossierOpen: (v) => { if (typeof isStudyDossierOpen !== "undefined") isStudyDossierOpen = Boolean(v); },
});

const {
  getStudyPaneElement,
  buildStudyDossierHtml,
  stopTechnicalEtudePlayback,
  getEtudeKindLabel,
  playTechnicalEtudeSequence,
  buildTechnicalEtudesHtml,
  renderStudyGuidePane,
  ensureStudyGuideScaffold,
} = studyGuideView;

function getModulationRoutesForCurrentState() {
  const activeStruct = getActiveStructure(state);
  const effRootQ = ((activeStruct.effectiveRootQ % 24) + 24) % 24;

  if (state.mode === "MAQAM" && MODULATION_RADAR_MAP[state.entityId]) {
    return MODULATION_RADAR_MAP[state.entityId].map(r => ({
      ...r,
      absTargetRootQ: (effRootQ + r.offsetQ) % 24
    }));
  }

  const entityObj = /** @type {any} */ (activeStruct.entity);
  const ghammazQ = activeStruct.ghammazOffsets?.[0] ?? 14;
  /** @type {any[]} */
  const fallbackRoutes = [];

  if (entityObj.bridge_maqam && MODULATION_RADAR_MAP[entityObj.bridge_maqam]) {
    fallbackRoutes.push({
      targetMode: "MAQAM",
      targetId: entityObj.bridge_maqam,
      offsetQ: 0,
      pivotPt: "1º Grau (Matriz Modal Completa)",
      pivotEn: "1st Degree (Full Modal Matrix)",
      reasonPt: "Expande o estudo atual para o Maqam completo correspondente na mesma tônica.",
      reasonEn: "Expands the current study into its full parent Maqam on the same tonic.",
      absTargetRootQ: effRootQ
    });
    MODULATION_RADAR_MAP[entityObj.bridge_maqam].slice(0, 2).forEach(r => {
      fallbackRoutes.push({
        ...r,
        absTargetRootQ: (effRootQ + r.offsetQ) % 24
      });
    });
    return fallbackRoutes;
  }

  const parentMaqam = DB.maqamat.find(m => m.id.replace("maqam_", "") === state.entityId.replace("jins_", "")) || DB.maqamat[0];
  fallbackRoutes.push({
    targetMode: "MAQAM",
    targetId: parentMaqam.id,
    offsetQ: 0,
    pivotPt: "1º Grau (Maqam Completo)",
    pivotEn: "1st Degree (Full Maqam)",
    reasonPt: "Conecta este Jins ao Maqam completo para praticar o 1º e 2º tetracordes encadeados.",
    reasonEn: "Connects this Jins to its full Maqam to practice the lower and upper tetrachords together.",
    absTargetRootQ: effRootQ
  });

  fallbackRoutes.push({
    targetMode: "JINS",
    targetId: "jins_rast",
    offsetQ: ghammazQ,
    isGhammaz: true,
    pivotPt: `Pivô Ghammaz (+${ghammazQ}q)`,
    pivotEn: `Ghammaz Pivot (+${ghammazQ}q)`,
    reasonPt: "Abre um Jins Rast sobre a nota-pivô (Ghammaz) para desenvolver o registro agudo.",
    reasonEn: "Opens a Jins Rast on the Ghammaz pivot note to develop the upper register.",
    absTargetRootQ: (effRootQ + ghammazQ) % 24
  });

  fallbackRoutes.push({
    targetMode: "JINS",
    targetId: "jins_hijaz",
    offsetQ: ghammazQ,
    isGhammaz: true,
    pivotPt: `Pivô Ghammaz (+${ghammazQ}q)`,
    pivotEn: `Ghammaz Pivot (+${ghammazQ}q)`,
    reasonPt: "Introduz tensão de 2ª aumentada (Jins Hijaz) sobre o Ghammaz antes de retornar à tônica.",
    reasonEn: "Introduces augmented 2nd tension (Jins Hijaz) on the Ghammaz before returning to the tonic.",
    absTargetRootQ: (effRootQ + ghammazQ) % 24
  });

  return fallbackRoutes;
}

function hasValidAnchor() {
  return typeof state.anchorAbsQ === "number" && !Number.isNaN(state.anchorAbsQ) && state.anchorAbsQ >= 0;
}

function resolvePitchClassQ(targetPitch) {
  if (!targetPitch) return null;
  if (typeof targetPitch.pitchClassQ === "number" && !Number.isNaN(targetPitch.pitchClassQ)) {
    return ((targetPitch.pitchClassQ % 24) + 24) % 24;
  }
  if (typeof targetPitch.absQ === "number" && !Number.isNaN(targetPitch.absQ)) {
    return ((targetPitch.absQ % 24) + 24) % 24;
  }
  return null;
}

/**
 * Abre ou fecha os menus flutuantes do cabeçalho ("audio" | "main" | null).
 * @param {"audio"|"main"|null} which
 */
/**
 * Abre ou fecha um dos 4 painéis da Barra Única (Popover no Desktop / Bottom Sheet no Mobile).
 * @param {number | null} idx
 */

const overlaysAndModals = createOverlaysAndModals({
  getState: () => state,
  getPitchClasses24: () => PITCH_CLASSES_24,
  getGlossaryEntries: () => GLOSSARY_ENTRIES,
  getActiveHeaderMenu: () => activeHeaderMenu,
  setActiveHeaderMenu: (val) => { activeHeaderMenu = val; },
  getActivePopoverIdx: () => activePopoverIdx,
  setActivePopoverIdx: (val) => { activePopoverIdx = val; },
  getGlossaryQuery: () => glossaryQuery,
  setGlossaryQuery: (val) => { glossaryQuery = val; },
  getGlossaryCategory: () => glossaryCategory,
  setGlossaryCategory: (val) => { glossaryCategory = val; },
  localizeGlossaryEntry,
  t,
  escapeHtml,
  scheduleUiTimeout,
});

const {
  setActiveHeaderMenu,
  setActivePopover,
  showTouchLoupeFeedback,
  renderGlossaryList,
  openGlossary,
  closeGlossary,
  openTermQuickCard,
} = overlaysAndModals;

const themePickerCtrl = createThemePickerController({
  getState: () => state,
  onThemeSelected: () => {
    syncControlsWithState();
    refreshAll();
  }
});
hydrateStaticIcons(document);
initMobileSheetGestures();

const setThemePickerOpen = (open) => themePickerCtrl.setOpen(open);
const renderThemePickerMenu = () => themePickerCtrl.renderMenu();
const selectStudioThemePalette = (themeId) => themePickerCtrl.selectPalette(themeId);
const toggleAppTheme = () => themePickerCtrl.toggleTheme();

if (typeof window !== "undefined") {
  window.addEventListener("oud:close-mobile-sheets", (ev) => {
    const except = /** @type {CustomEvent} */ (ev)?.detail?.except || "";
    if (except !== "theme-picker" && themePickerCtrl.isOpen()) setThemePickerOpen(false);
    if (except !== "header-menu" && activeHeaderMenu !== null) setActiveHeaderMenu(null);
    if (except !== "cmd-popover" && activePopoverIdx !== null) setActivePopover(null);
  });
}

function toggleZenMode(forceVal) {
  setActivePopover(null);
  setActiveHeaderMenu(null);
  isZenMode = typeof forceVal === "boolean" ? forceVal : !isZenMode;
  document.body.setAttribute("data-zen", isZenMode ? "true" : "false");
  syncControlsWithState();
  refreshAll();
}

function toggleSidebarCollapsed(forceVal) {
  userOverrodeSidebar = true;
  isSidebarCollapsed = typeof forceVal === "boolean" ? forceVal : !isSidebarCollapsed;
  document.body.setAttribute("data-sidebar", isSidebarCollapsed ? "collapsed" : "expanded");
  syncControlsWithState();
}

/** @param {"theory"|"modulation"|"study"} tabName */
function setActiveDeckTab(tabName) {
  activeDeckTab = normalizeDeckTab(tabName);
  if (isSidebarCollapsed) {
    isSidebarCollapsed = false;
    userOverrodeSidebar = true;
    document.body.setAttribute("data-sidebar", "expanded");
  }

  document.querySelectorAll(".deck-tab-btn").forEach(btn => {
    const el = /** @type {HTMLElement} */ (btn);
    const isAct = normalizeDeckTab(el.dataset.deckTab) === activeDeckTab;
    el.classList.toggle("active", isAct);
    el.setAttribute("aria-selected", isAct ? "true" : "false");
  });

  document.querySelectorAll(".deck-pane").forEach(pane => {
    const el = /** @type {HTMLElement} */ (pane);
    el.classList.toggle("active-pane", normalizeDeckTab(el.dataset.deckPane) === activeDeckTab);
  });

  if (activeDeckTab === "study") {
    renderStudyGuidePane();
  }

  syncControlsWithState();
}

function toggleIqaPlayback() {
  const btnToggleIqa = document.getElementById("btn-toggle-iqa");
  if (isIqaPlaying) {
    stopIqaEngine();
    isIqaPlaying = false;
    activeIqaBeatIdx = -1;
    if (btnToggleIqa) {
      btnToggleIqa.textContent = safeT("btnStartIqa", "▶ Iniciar Iqa'", "▶ Start Iqa'");
      btnToggleIqa.classList.remove("active-toggle");
    }
    renderIqaBeatGrid();
  } else {
    isIqaPlaying = true;
    if (btnToggleIqa) {
 btnToggleIqa.textContent = safeT("btnStopIqa", " Parar Iqa'", " Stop Iqa'");
      btnToggleIqa.classList.add("active-toggle");
    }
    restartIqaIfPlaying();
  }
  syncCommandBarSummaries();
  syncLiveTunerUI();
}

function applySelectedPitchAsRoot(targetPitch) {
  const newRootQ = resolvePitchClassQ(targetPitch);
  if (newRootQ === null) return;

  clearAllActivePlayback();
  clearShiftOverlay(false);

  if (targetPitch && typeof targetPitch.absQ === "number" && !Number.isNaN(targetPitch.absQ)) {
    commitStatePatch({ octavePathDir: "ASC" }, { syncControls: false, refresh: false });
  } else {
  }

  if (state.mode === "CADENCE") {
  }

  const selRoot = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-root"));
  if (selRoot) selRoot.value = String(state.rootQ);

  if (state.shapeMode === "CLOSED_BOX" && targetPitch && typeof targetPitch.qFromNut === "number" && targetPitch.qFromNut >= 1) {
    commitStatePatch({ boxAnchorQ: Math.max(1, Math.min(10, targetPitch.qFromNut)) }, { syncControls: false, refresh: false });
    const sliderBox = /** @type {HTMLInputElement | null} */ (document.getElementById("slider-box"));
    const labelBoxPos = document.getElementById("label-box-pos");
    if (sliderBox) sliderBox.value = String(state.boxAnchorQ);
    if (labelBoxPos) {
      const semiApprox = (state.boxAnchorQ / 2).toFixed(1).replace(".0", "");
      labelBoxPos.textContent = `S${semiApprox} (q=${state.boxAnchorQ})`;
    }
  }

  suspendPitchDetection(700);
  const feedbackFreq = (targetPitch && typeof targetPitch.freq === "number")
    ? targetPitch.freq
    : 130.81 * Math.pow(2, state.rootQ / 24);
  playPluckedNote(feedbackFreq, 1.4);

  selectedStaffOrNeckPitch = null;
  syncControlsWithState();
  refreshAll();
  commitStatePatch({
    rootQ: newRootQ,
    anchorAbsQ: targetPitch.absQ,
    octavePathOnly: true,
    anchorAbsQ: null,
    octavePathOnly: false,
    cadenceStepIndex: 0,
  }, { syncControls: false, refresh: false });
}

function handlePlayAnchoredOctavePath() {
  if (!hasValidAnchor()) return;
  const pathNodes = computeAnchoredOctavePath(state);
  if (!pathNodes.length) return;

  clearAllActivePlayback();
  clearShiftOverlay(false);

  if (!state.octavePathOnly) {
    commitStatePatch({ octavePathOnly: true }, { syncControls: false, refresh: false });
    syncControlsWithState();
  }

  const steps = pathNodes.map(n => ({
    interval_q: n.absQ - state.rootQ,
    dur_ms: 360,
    accent: n.degree === "1" || n.degree === "8" || n.degree === "5"
  }));

  suspendPitchDetection(steps.length * 360 + 500);
  playTaqsimPhrase(state.rootQ, steps, {}, (stepIdx) => {
    highlightedSequenceStep = stepIdx;
    refreshAll();
  });
}


const deckPanelsView = createDeckPanelsView({
  getState: () => state,
  getDb: () => DB,
  getPitchClasses24: () => PITCH_CLASSES_24,
  getActiveIqaBeatIdx: () => activeIqaBeatIdx,
  setActiveIqaBeatIdx: (v) => { activeIqaBeatIdx = v; },
  getModulationOrigin: () => modulationOrigin,
  setModulationOrigin: (v) => { modulationOrigin = v; },
  getCurrentChordVoicingFreqs: () => currentChordVoicingFreqs,
  getSelectedStaffOrNeckPitch: () => selectedStaffOrNeckPitch,
  setSelectedStaffOrNeckPitch: (v) => { selectedStaffOrNeckPitch = v; },
  getIsIqaPlaying: () => isIqaPlaying,
  getIsSidebarCollapsed: () => isSidebarCollapsed,
  getCompletedStudyLessons: () => completedStudyLessons,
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
  playPluckedNote,
  setActivePopover,
  setActiveDeckTab,
  syncMobileMicButton: (...args) => syncMobileMicButton(...args),
  handlePlayTaqsim: (...args) => typeof handlePlayTaqsim === "function" ? handlePlayTaqsim(...args) : undefined,
  renderStudyGuidePane: (...args) => typeof renderStudyGuidePane === "function" ? renderStudyGuidePane(...args) : undefined,
  syncControlsWithState: (...args) => typeof syncControlsWithState === "function" ? syncControlsWithState(...args) : undefined,
});

const {
  renderIqaBeatGrid,
  renderCadenceBar,
  renderModulationRadarCard,
  updateInfoPanel,
  syncCommandBarSummaries,
} = deckPanelsView;

function handlePrimaryAudioAction() {
  setActiveHeaderMenu(null);
  clearAllActivePlayback();

  if (state.octavePathOnly && hasValidAnchor()) {
    handlePlayAnchoredOctavePath();
    return;
  }

  if (state.mode === "CADENCE") {
    const cad = DB.cadences.find(x => x.id === state.entityId) || DB.cadences[0];
    suspendPitchDetection(cad.steps.length * 1150 + 500);
    scheduleCadenceSequence(cad.steps.length, (stepIdx) => {
      commitStatePatch({ cadenceStepIndex: stepIdx }, { syncControls: false, refresh: false });
      refreshAll();
      strumChordVoicing(currentChordVoicingFreqs, { preserveSequence: true });
    });
    return;
  }

  if (state.mode === "CHORD" && currentChordVoicingFreqs.length > 0) {
    suspendPitchDetection(1000);
    strumChordVoicing(currentChordVoicingFreqs, { preserveSequence: true });
    return;
  }

  const activeStruct = getActiveStructure(state);
  suspendPitchDetection(activeStruct.intervals.length * 320 + 600);
  playScaleSequence(activeStruct.effectiveRootQ, activeStruct.intervals, activeStruct.centsMap);
}

function handlePlayTaqsim() {
  setActiveHeaderMenu(null);
  clearAllActivePlayback();
  if (state.mode !== "MAQAM") return;
  const activeStruct = getActiveStructure(state);
  const entity = /** @type {any} */ (activeStruct.entity);
  const phrase = entity.sayr_phrases?.[state.sayrPhraseIndex];
  if (!phrase) return;

  commitStatePatch({ octavePathOnly: false }, { syncControls: false, refresh: false });
  commitStatePatch({ showSayr: true }, { syncControls: false, refresh: false });
  commitStatePatch({ staffMode: "SAYR" }, { syncControls: false, refresh: false });
  syncControlsWithState();

  const totalDur = phrase.steps.reduce((/** @type {number} */ acc, /** @type {any} */ st) => acc + (st.dur_ms || 360), 0);
  suspendPitchDetection(totalDur + 550);

  playTaqsimPhrase(activeStruct.effectiveRootQ, phrase.steps, activeStruct.centsMap, (stepIdx) => {
    highlightedSequenceStep = stepIdx;
    refreshAll();
  });
}

function restartIqaIfPlaying() {
  if (!isIqaPlaying) {
    renderIqaBeatGrid();
    return;
  }
  const iqa = DB.iqaat.find(x => x.id === state.iqaId) || DB.iqaat[0];
  startIqaEngine(iqa, state.bpm, (beatIdx) => {
    activeIqaBeatIdx = beatIdx;
    renderIqaBeatGrid();
  });
}

function populateAllLocalizedSelects() {
  const selTuning = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-tuning"));
  if (selTuning) {
    selTuning.replaceChildren();
    DB.tunings.forEach(rawT => {
      const trT = localizeEntity(state.lang, rawT);
      const opt = document.createElement("option");
      opt.value = rawT.id;
      opt.textContent = trT.name;
      selTuning.appendChild(opt);
    });
    selTuning.value = state.tuningId;
  }

  const selRoot = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-root"));
  if (selRoot) {
    selRoot.replaceChildren();
    const qLbl = t(state.lang, "quarterToneLabel");
    PITCH_CLASSES_24.forEach(pc => {
      const opt = document.createElement("option");
      opt.value = String(pc.q);
      opt.textContent = `${pc.flat} ${pc.micro ? `(${qLbl} - ${pc.arabic})` : `(${pc.arabic})`}`;
      selRoot.appendChild(opt);
    });
    selRoot.value = String(state.rootQ);
  }

  const selIqa = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-iqa"));
  if (selIqa) {
    selIqa.replaceChildren();
    DB.iqaat.forEach(rawIq => {
      const trIq = localizeEntity(state.lang, rawIq);
      const opt = document.createElement("option");
      opt.value = rawIq.id;
      opt.textContent = trIq.name;
      selIqa.appendChild(opt);
    });
    selIqa.value = state.iqaId;
  }

  populateEntitySelect();
}

function populateEntitySelect() {
  const sel = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-entity"));
  if (!sel) return;
  sel.replaceChildren();

  /** @type {any[]} */
  let list = DB.maqamat;
  if (state.mode === "JINS") list = DB.ajnas;
  else if (state.mode === "SCALE") list = DB.scales;
  else if (state.mode === "CHORD") list = DB.chords;
  else if (state.mode === "CADENCE") list = DB.cadences;

  list.forEach(rawItem => {
    const item = localizeEntity(state.lang, rawItem);
    const opt = document.createElement("option");
    opt.value = item.id;
    opt.textContent = item.name;
    sel.appendChild(opt);
  });

  if (!list.some(x => x.id === state.entityId)) {
    commitStatePatch({ entityId: list[0].id }, { syncControls: false, refresh: false });
  }
  sel.value = state.entityId;
}

function syncSelectionActionButtons() {
  const ribbon = document.getElementById("stage-selection-ribbon");
  const ribbonStatus = document.getElementById("selection-ribbon-status");
  const btnInlineStaff = document.getElementById("btn-inline-toggle-staff");
  const btnDockSetTonic = document.getElementById("btn-dock-set-tonic");
  const btnDockClear = document.getElementById("btn-dock-clear-note");
  const btnClearFilter = document.getElementById("btn-clear-staff-filter");
  const btnSetRoot = document.getElementById("btn-set-root-from-selection");

  const pcQ = resolvePitchClassQ(selectedStaffOrNeckPitch);
  const hasSelection = selectedStaffOrNeckPitch !== null && pcQ !== null && Boolean(PITCH_CLASSES_24[pcQ]);

  if (btnInlineStaff) {
    const staffLbl = state.showStaff
      ? (state.lang !== "pt" ? " Hide Staff" : " Ocultar Pauta")
      : (state.lang !== "pt" ? " Show Staff" : " Exibir Pauta");
    setIconButtonContent(btnInlineStaff, "staff", staffLbl, 14);
  }

  if (hasSelection && pcQ !== null) {
    const pc = PITCH_CLASSES_24[pcQ];
 const labelText = `${safeT("btnSetRootFromNote", " Definir Tônica", " Set Tonic")}: ${pc.flat} (${pc.arabic})`;

    if (btnClearFilter) btnClearFilter.style.display = "inline-flex";
    if (btnSetRoot) {
      btnSetRoot.style.display = "inline-flex";
      btnSetRoot.textContent = labelText;
    }
    if (btnDockSetTonic) {
      btnDockSetTonic.style.display = "inline-flex";
      btnDockSetTonic.textContent = labelText;
    }
    if (btnDockClear) btnDockClear.style.display = "inline-flex";
    if (ribbonStatus) {
      ribbonStatus.textContent = `${pc.flat} (${pc.arabic})`;
    }
  } else {
    if (btnClearFilter) btnClearFilter.style.display = "none";
    if (btnSetRoot) btnSetRoot.style.display = "none";
    if (btnDockSetTonic) btnDockSetTonic.style.display = "none";
    if (btnDockClear) btnDockClear.style.display = "none";
    if (ribbonStatus) ribbonStatus.textContent = "";
  }

  if (ribbon) {
    const showRibbonDesktop = !state.showStaff && hasSelection;
    ribbon.classList.toggle("visible", showRibbonDesktop);
  }

  const octBar = document.getElementById("octave-path-bar");
  if (octBar) {
    if (hasValidAnchor() && typeof state.anchorAbsQ === "number") {
      octBar.style.display = "flex";
      const pcIdx = ((state.anchorAbsQ % 24) + 24) % 24;
      const pc = PITCH_CLASSES_24[pcIdx] || PITCH_CLASSES_24[0];
      const octNum = Math.floor(state.anchorAbsQ / 24) + 2;
      const lbl = document.getElementById("octave-bar-label");
 const titlePrefix = safeT("octaveBarTitle", " Caminho da Tônica:", " Tonic Path:");
      if (lbl) lbl.textContent = `${titlePrefix} ${pc.flat}${octNum} (${pc.arabic})`;

      const btnAll = document.getElementById("btn-oct-mode-all");
      const btnSingle = document.getElementById("btn-oct-mode-single");
      const btnAsc = document.getElementById("btn-oct-dir-asc");
      const btnDesc = document.getElementById("btn-oct-dir-desc");
      const btnPlayOct = document.getElementById("btn-play-octave-path");

      if (btnAll) {
 btnAll.textContent = safeT("btnOctaveAll", " Todas as Oitavas", " All Octaves");
        btnAll.classList.toggle("selected", !state.octavePathOnly);
      }
      if (btnSingle) {
 btnSingle.textContent = safeT("btnOctaveSingle", " Caminho 1 Oitava", " 1-Octave Path");
        btnSingle.classList.toggle("selected", state.octavePathOnly);
      }
      if (btnAsc) {
        btnAsc.textContent = safeT("btnOctaveAsc", "↑ Ascendente (+8ª)", "↑ Ascending (+8ve)");
        btnAsc.classList.toggle("selected", state.octavePathDir === "ASC");
      }
      if (btnDesc) {
        btnDesc.textContent = safeT("btnOctaveDesc", "↓ Descendente (-8ª)", "↓ Descending (-8ve)");
        btnDesc.classList.toggle("selected", state.octavePathDir === "DESC");
      }
      if (btnPlayOct) {
        btnPlayOct.textContent = safeT("btnPlayOctavePath", "▶ Ouvir Caminho", "▶ Play Path");
      }
    } else {
      octBar.style.display = "none";
    }
  }
}

function syncControlsWithState() {
  applyStaticTranslations(state.lang);
  populateAllLocalizedSelects();

  if (isMobileViewport()) {
    commitStatePatch({ orientation: "VERTICAL" }, { syncControls: false, refresh: false });
  }

  document.documentElement.setAttribute("data-theme", state.theme);
  document.body.setAttribute("data-theme", state.theme);
  document.body.classList.toggle("theme-light", state.theme === "light");
  const activeDomPalette = themePickerCtrl.getActivePalette().oudPalette || themePickerCtrl.getActivePalette().id;
  document.documentElement.setAttribute("data-palette", activeDomPalette);
  document.body.setAttribute("data-palette", activeDomPalette);
  renderThemePickerMenu();
  document.body.setAttribute("data-orientation", state.orientation);
  document.body.setAttribute("data-zen", isZenMode ? "true" : "false");
  document.body.setAttribute("data-sidebar", isSidebarCollapsed ? "collapsed" : "expanded");

  document.querySelectorAll(".deck-tab-btn").forEach(btn => {
    const el = /** @type {HTMLElement} */ (btn);
    const isAct = normalizeDeckTab(el.dataset.deckTab) === activeDeckTab;
    el.classList.toggle("active", isAct);
    el.setAttribute("aria-selected", isAct ? "true" : "false");
  });
  document.querySelectorAll(".deck-pane").forEach(pane => {
    const el = /** @type {HTMLElement} */ (pane);
    el.classList.toggle("active-pane", normalizeDeckTab(el.dataset.deckPane) === activeDeckTab);
  });

  const selTimbre = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-timbre"));
  if (selTimbre) {
    selTimbre.value = getOudTimbreProfile();
  }

  const selArtForm = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-artistic-form"));
  const artPref = /** @type {any} */ (state).artisticForm || "auto";
  if (selArtForm) {
    selArtForm.value = artPref;
  }
  const effArtForm = resolveEffectiveArtisticForm(artPref, themePickerCtrl.getActivePalette());
  document.body.setAttribute("data-artistic-form", effArtForm);

  const selShape = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-shape"));
  if (selShape) selShape.value = state.shapeMode;

  const selLabel = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-label"));
  if (selLabel) selLabel.value = state.labelMode;

  const btnPosMap = document.getElementById("btn-pos-map");
  if (btnPosMap) {
    setIconButtonContent(btnPosMap, "regions", safeT("btnPosMap", " Regiões & Pivôs", " Regions & Pivots"), 14);
    btnPosMap.classList.toggle("selected", state.showPositionsMap);
  }

  const legendPivot = document.getElementById("legend-pivot-item");
  if (legendPivot) {
    legendPivot.style.display = state.showPositionsMap ? "inline-flex" : "none";
  }

  document.getElementById("btn-guide-semi")?.classList.toggle("selected", state.showSemiGuides);
  document.getElementById("btn-guide-micro")?.classList.toggle("selected", state.showMicroGuides);
  document.getElementById("btn-ghost-notes")?.classList.toggle("selected", state.showGhostNotes);

  const btnPegbox = document.getElementById("btn-toggle-pegbox");
  if (btnPegbox) {
    const isPegboxOn = /** @type {any} */ (state).showPegbox !== false;
    setIconButtonContent(btnPegbox, "oud", " " + t(state.lang, "btnTogglePegbox").trim(), 14);
    btnPegbox.classList.toggle("selected", isPegboxOn);
  }

  const btnSlideTouch = document.getElementById("btn-slide-touch");
  if (btnSlideTouch) {
    const isSlideLock = Boolean(/** @type {any} */ (state).slideTouchLock);
    setIconButtonContent(btnSlideTouch, "risha", " " + t(state.lang, "btnSlideTouch").trim(), 14);
    btnSlideTouch.classList.toggle("selected", isSlideLock);
    btnSlideTouch.setAttribute("aria-pressed", isSlideLock ? "true" : "false");
    document.getElementById("oud-neck")?.setAttribute("data-slide-touch", isSlideLock ? "1" : "0");
  }

  const btnZahfaSnap = document.getElementById("btn-zahfa-snap");
  if (btnZahfaSnap) {
    const isSnapOn = /** @type {any} */ (state).zahfaSnap !== false;
    setIconButtonContent(btnZahfaSnap, "target", " " + t(state.lang, "btnZahfaSnap").trim(), 14);
    btnZahfaSnap.classList.toggle("selected", isSnapOn);
    btnZahfaSnap.setAttribute("aria-pressed", isSnapOn ? "true" : "false");
  }

  document.getElementById("btn-toggle-sayr")?.classList.toggle("selected", state.showSayr);
  document.getElementById("btn-dir-asc")?.classList.toggle("selected", state.direction === "ASC");
  document.getElementById("btn-dir-desc")?.classList.toggle("selected", state.direction === "DESC");
  document.getElementById("btn-chord-voicing")?.classList.toggle("selected", state.chordVoicingOnly);
  document.getElementById("btn-chord-all")?.classList.toggle("selected", !state.chordVoicingOnly);


  const btnTimbre = document.getElementById("btn-timbre-profile");
  if (btnTimbre) {
    const profile = getOudTimbreProfile();
    const timbreKey = profile === "egyptian"
      ? "btnTimbreEgyptian"
      : (profile === "turkish"
        ? "btnTimbreTurkish"
        : (profile === "iraqi" ? "btnTimbreIraqi" : "btnTimbreSyrian"));
    const timbreTxt = t(state.lang, timbreKey);
    setIconButtonContent(btnTimbre, "oud", " " + timbreTxt.trim(), 14);
  }

  const btnSymp = document.getElementById("btn-sympathetic-resonance");
  if (btnSymp) {
    const sympOn = getSympatheticResonanceEnabled();
    const sympTxt = t(state.lang, sympOn ? "btnSympatheticOn" : "btnSympatheticOff");
    setIconButtonContent(btnSymp, "volume", " " + sympTxt.trim(), 14);
    btnSymp.classList.toggle("active-toggle", sympOn);
  }

  const btnZen = document.getElementById("btn-zen-mode");
  if (btnZen) {
    setIconButtonContent(btnZen, "zen", " " + t(state.lang, "btnZenEnter").trim(), 14);
    btnZen.classList.toggle("selected", isZenMode);
  }

  const btnSidebar = document.getElementById("btn-toggle-sidebar");
  if (btnSidebar) {
    if (isSidebarCollapsed) {
      btnSidebar.textContent = safeT("btnShowSidebar", "◧ Exibir Teoria", "◧ Show Theory");
      btnSidebar.classList.remove("selected");
    } else {
      btnSidebar.textContent = safeT("btnHideSidebar", "◧ Ocultar Teoria", "◧ Hide Theory");
      btnSidebar.classList.add("selected");
    }
  }

  const btnOrientation = document.getElementById("btn-orientation");
  if (btnOrientation) {
    btnOrientation.textContent = state.orientation === "VERTICAL"
      ? t(state.lang, "btnOrientVert")
      : t(state.lang, "btnOrientHoriz");
  }

  const btnHand = document.getElementById("btn-hand");
  if (btnHand) {
    btnHand.textContent = state.leftHanded
      ? t(state.lang, "btnHandLeft")
      : t(state.lang, "btnHandRight");
  }

  const activeLangMeta = LANG_META[normalizeAppLang(state.lang)] || LANG_META.pt;
  document.querySelectorAll("#lang-switcher-row [data-set-lang]").forEach((pill) => {
    const code = pill.getAttribute("data-set-lang");
    const isSel = code === activeLangMeta.code;
    pill.classList.toggle("selected", isSel);
    pill.setAttribute("aria-pressed", isSel ? "true" : "false");
  });

  const btnToggleIqa = document.getElementById("btn-toggle-iqa");
  if (btnToggleIqa) {
    btnToggleIqa.textContent = isIqaPlaying
      ? t(state.lang, "btnStopIqa")
      : t(state.lang, "btnStartIqa");
  }

  const staffBox = document.getElementById("staff-stage-box");
  if (staffBox) staffBox.style.display = state.showStaff === false ? "none" : "flex";
  document.getElementById("btn-toggle-staff")?.classList.toggle("selected", state.showStaff !== false);

  const btnHideStaffInline = document.getElementById("btn-hide-staff-inline");
  if (btnHideStaffInline) {
    setIconButtonContent(btnHideStaffInline, "staff", t(state.lang, "btnHideStaffInline"), 14);
  }

  const btnStaffScale = document.getElementById("btn-staff-mode-scale");
  const btnStaffSayr = document.getElementById("btn-staff-mode-sayr");
  if (btnStaffSayr) {
    btnStaffSayr.style.display = state.mode === "MAQAM" ? "inline-flex" : "none";
    btnStaffSayr.classList.toggle("selected", state.mode === "MAQAM" && state.staffMode === "SAYR");
  }
  if (btnStaffScale) {
    btnStaffScale.classList.toggle("selected", state.mode !== "MAQAM" || state.staffMode === "SCALE");
  const btnStaffTab = document.getElementById("btn-staff-toggle-tab");
  if (btnStaffTab) btnStaffTab.classList.toggle("selected", Boolean(state.showOudTab));
  const btnClearScore = document.getElementById("btn-clear-custom-score");
  if (btnClearScore) btnClearScore.style.display = activeCustomStaffScore ? "inline-flex" : "none";
  }

  syncSelectionActionButtons();

  document.querySelectorAll(".tab-btn").forEach(btn => {
    const el = /** @type {HTMLElement} */ (btn);
    el.classList.toggle("active", el.dataset.mode === state.mode);
  });

  const isChordLike = state.mode === "CHORD" || state.mode === "CADENCE";
  const maqamSub = document.getElementById("maqam-subcontrols");
  const sayrBar = document.getElementById("sayr-phrase-bar");
  const jinsFilter = document.getElementById("jins-filter-group");
  const chordSub = document.getElementById("chord-subcontrols");
  const boxSlider = document.getElementById("box-slider-group");

  if (maqamSub) maqamSub.style.display = state.mode === "MAQAM" ? "flex" : "none";
  if (sayrBar) sayrBar.style.display = state.mode === "MAQAM" ? "flex" : "none";
  if (jinsFilter) jinsFilter.style.display = state.mode === "MAQAM" ? "flex" : "none";
  if (chordSub) chordSub.style.display = isChordLike ? "flex" : "none";
  if (boxSlider) boxSlider.style.display = state.shapeMode === "CLOSED_BOX" ? "flex" : "none";

  document.querySelectorAll(".sayr-phrase-btn").forEach(btn => {
    const el = /** @type {HTMLElement} */ (btn);
    el.classList.toggle("selected", Number(el.dataset.phrase) === state.sayrPhraseIndex);
  });

  document.querySelectorAll(".jins-filter").forEach(btn => {
    const el = /** @type {HTMLElement} */ (btn);
    el.classList.toggle("selected", el.dataset.filter === state.jinsFilter);
  });

  const btnPlay = document.getElementById("btn-play-scale");
  const btnTaqsim = document.getElementById("btn-play-taqsim");
  const btnArp = document.getElementById("btn-arp-chord");
  const btnAudioCaret = document.getElementById("btn-audio-menu");
  const audioCapsule = document.getElementById("audio-split-capsule");

  if (btnPlay && btnArp && btnTaqsim) {
    const hasSecondaryAudio = state.mode === "MAQAM" || state.mode === "CHORD" || state.mode === "CADENCE";
    btnTaqsim.style.display = state.mode === "MAQAM" ? "flex" : "none";

    if (state.mode === "CADENCE") {
      btnPlay.textContent = t(state.lang, "btnPlayQafla");
      btnArp.style.display = "flex";
    } else if (state.mode === "CHORD") {
      btnPlay.textContent = t(state.lang, "btnPlayChord");
      btnArp.style.display = "flex";
    } else {
      btnPlay.textContent = t(state.lang, "btnPlayScale");
      btnArp.style.display = "none";
    }

    const hasRashOption = Boolean(document.getElementById("btn-play-rash"));
    const anySecondaryAudio = hasSecondaryAudio || hasRashOption;
    if (btnAudioCaret) btnAudioCaret.style.display = anySecondaryAudio ? "inline-flex" : "none";
    if (audioCapsule) audioCapsule.classList.toggle("is-single-action", !anySecondaryAudio);
    if (!anySecondaryAudio && activeHeaderMenu === "audio") {
      setActiveHeaderMenu(null);
    }
  }

  syncCommandBarSummaries();
  syncLiveTunerUI();
  renderGlossaryList();
}

function buildUrlSyncOpts(extra = {}) {
  /** @type {Record<string, any>} */
  const opts = { ...extra };
  if (!opts.lessonId && appliedStudyLessonId) {
    opts.lessonId = appliedStudyLessonId;
  }
  if (state.mode === "MAQAM") {
    const curM = DB.maqamat.find((m) => m.id === state.entityId);
    if (curM?.isCustom && curM.customSpec) {
      opts.customMaqamParam = encodeCustomMaqamParam(curM.customSpec);
    }
  }
  return opts;
}

function refreshAll() {
  if (isMobileViewport()) {
    commitStatePatch({ orientation: "VERTICAL" }, { syncControls: false, refresh: false });
    document.body.setAttribute("data-orientation", "VERTICAL");
  }

  syncSympatheticOpenCoursesFromState();
  renderCadenceBar();
  renderIqaBeatGrid();
  syncSelectionActionButtons();

  const octavePathNodes = hasValidAnchor() ? computeAnchoredOctavePath(state) : [];

  if (state.showStaff !== false) {
    renderMusicalStaffSVG(
      state,
      selectedStaffOrNeckPitch,
      highlightedSequenceStep,
      (staffSelection) => {
        suspendPitchDetection(650);
        selectedStaffOrNeckPitch = staffSelection;
        clearShiftOverlay(false);
        refreshAll();
      },
      octavePathNodes,
      activeCustomStaffScore
    );
  }

  currentChordVoicingFreqs = renderOudNeckSVG(
    state,
    handlePrimaryAudioAction,
    highlightedSequenceStep,
    selectedStaffOrNeckPitch,
    (neckNoteInfo) => {
      suspendPitchDetection(650);
      clearShiftOverlay(false);
      selectedStaffOrNeckPitch = neckNoteInfo;
      if (isMobileViewport()) {
        showTouchLoupeFeedback(neckNoteInfo);
      }
      if (neckNoteInfo.makeRoot) {
        applySelectedPitchAsRoot(neckNoteInfo);
      } else {
        refreshAll();
      }
    },
    octavePathNodes,
    {
      onToggleRegion: handleTogglePositionRegion,
      onPlayRegion: handlePlayPositionRegion,
      onPivotAction: handlePivotAction,
      onPegPluck: () => {
        suspendPitchDetection(1100);
      },
      playingRegionId,
      highlightedRegionNodeKey,
      activeShiftOverlay
    }
  );

  updateInfoPanel();
  syncCommandBarSummaries();
  syncLiveTunerUI();
  const droneBtn = document.getElementById("btn-drone");
  if (droneBtn) {
    updateDronePitch(state.droneActive, state.rootQ, droneBtn);
    const rootPc = PITCH_CLASSES_24[((state.rootQ % 24) + 24) % 24];
    const droneLbl = state.droneActive
      ? `${t(state.lang, "lblDronePrefix")}: ${rootPc?.flat || ""}`
      : t(state.lang, "lblDroneOff");
    setIconButtonContent(droneBtn, "volume", " " + droneLbl, 14);
  }
  syncStateToUrl(state, buildUrlSyncOpts());
  stringAtlasBridge?.refreshUi?.();
}

function initApp() {
  // Ponte BroadcastChannel live SSOT (sayr-core v2.0.0)
  let __oudApplyingRemoteSync = false;
  const __oudSyncBridge = createSayrSyncBridge({
    appId: "oud",
    onContextPatch: (patch) => {
      if (!patch || __oudApplyingRemoteSync) return;
      __oudApplyingRemoteSync = true;
      try {
        if (typeof state === "object" && state) {
          if (patch.lang && typeof setLanguage === "function") setLanguage(patch.lang);
          if (patch.themeId && typeof applyTheme === "function") applyTheme(patch.themeId, patch.archId || null);
          if (Number.isFinite(patch.a4Hz) && typeof setPitchReferenceA4Hz === "function") {
            setPitchReferenceA4Hz(patch.a4Hz);
            if (typeof setReferenceA4Hz === "function") setReferenceA4Hz(patch.a4Hz);
          }
          if (Number.isFinite(patch.rootQ)) state.rootQ = patch.rootQ;
          if (patch.mode) state.mode = patch.mode;
          if (patch.entityId) {
            const resolved = typeof resolveStudyEntityId === "function"
              ? resolveStudyEntityId(state.mode || "MAQAM", patch.entityId, [patch.entityId])
              : patch.entityId;
            if (resolved) state.entityId = resolved;
          }
          if (Number.isFinite(patch.bpm) && typeof applyStudioBpmValue === "function") {
            applyStudioBpmValue(patch.bpm);
          }
          if (typeof syncControlsWithState === "function") syncControlsWithState();
          if (typeof refreshAll === "function") refreshAll();
        }
      } finally {
        __oudApplyingRemoteSync = false;
      }
    },
    onTransportEvent: (tr) => {
      if (!tr) return;
      __oudApplyingRemoteSync = true;
      try {
        if (Number.isFinite(tr.bpm) && tr.bpm !== state.bpm && typeof applyStudioBpmValue === "function") {
          applyStudioBpmValue(tr.bpm);
        }
        if (tr.action === "start" && !isIqaPlaying && typeof toggleIqaPlayback === "function") {
          toggleIqaPlayback();
        } else if (tr.action === "stop" && isIqaPlaying && typeof toggleIqaPlayback === "function") {
          toggleIqaPlayback();
        }
      } finally {
        __oudApplyingRemoteSync = false;
      }
    },
    onLiveNote: (note) => {
      if (!note || note.kind === "off" || !Number.isFinite(note.freqHz) || note.freqHz <= 20) return;
      if (typeof window !== "undefined" && typeof CustomEvent === "function") {
        window.dispatchEvent(new CustomEvent("oud:zahfa-live", {
          detail: {
            active: true,
            freqHz: note.freqHz,
            noteName: note.noteName || "",
            centsOff: note.centsFrom12Tet || 0,
            status: "CLOSE",
            source: "sync:" + (note.src || "suite")
          }
        }));
      }
    }
  });
  if (typeof window !== "undefined") {
    const __origSyncToUrl = typeof syncStateToUrl === "function" ? syncStateToUrl : null;
    window.addEventListener("pointerup", () => {
      if (!__oudApplyingRemoteSync && typeof state === "object" && state) {
        __oudSyncBridge.publishContext({
          themeId: state.themeId || state.theme,
          archId: document.documentElement?.dataset?.shape || "fluid",
          lang: state.lang || "pt",
          a4Hz: Number(state.a4Hz) || 440,
          rootQ: state.rootQ ?? 0,
          entityId: state.entityId,
          mode: state.mode
        });
      }
    }, { passive: true });
    window.addEventListener("pagehide", () => __oudSyncBridge.close(), { once: true });
    if (__origSyncToUrl) void __origSyncToUrl;
  }

  loadStudyProgress();
  ensureStudyGuideScaffold();

  if (isMobileViewport()) {
    commitStatePatch({ orientation: "VERTICAL" }, { syncControls: false, refresh: false });
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", state.theme === "light" ? "#f4eee4" : "#100d0b");
  }

  let wasMobile = isMobileViewport();
  let resizeRafId = 0;
  window.addEventListener("resize", () => {
    if (resizeRafId) return;
    resizeRafId = window.requestAnimationFrame(() => {
      resizeRafId = 0;
      const nowMobile = isMobileViewport();
      if (nowMobile && !wasMobile) {
        setActivePopover(null);
        setActiveHeaderMenu(null);
        commitStatePatch({ orientation: "VERTICAL" }, { syncControls: false, refresh: false });
        if (!userOverrodeSidebar) isSidebarCollapsed = true;
        syncControlsWithState();
        refreshAll();
      } else if (!nowMobile && wasMobile) {
        setActivePopover(null);
        setActiveHeaderMenu(null);
        commitStatePatch({ orientation: desktopPreferredOrientation }, { syncControls: false, refresh: false });
        if (!userOverrodeSidebar) isSidebarCollapsed = false;
        syncControlsWithState();
        refreshAll();
      }
      wasMobile = nowMobile;
    });
  }, { passive: true });

  document.addEventListener("click", (e) => {
    const rawTarget = e.target;
    const target = rawTarget instanceof Element ? rawTarget : (rawTarget && /** @type {Node} */ (rawTarget).parentElement);
    if (!target) return;

    if (target.closest("#btn-audio-menu")) {
      e.preventDefault();
      setActiveHeaderMenu(activeHeaderMenu === "audio" ? null : "audio");
      return;
    }

    if (target.closest("#btn-theme-picker")) {
      e.preventDefault();
      if (!themePickerCtrl.isOpen()) {
        setActiveHeaderMenu(null);
        setActivePopover(null);
        renderThemePickerMenu();
      }
      setThemePickerOpen(!themePickerCtrl.isOpen());
      return;
    }

    const palBtn = target.closest("[data-select-palette]");
    if (palBtn) {
      e.preventDefault();
      const pid = palBtn.getAttribute("data-select-palette");
      if (pid) selectStudioThemePalette(pid);
      return;
    }

    if (themePickerCtrl.isOpen() && !target.closest("#theme-picker-shell")) {
      setThemePickerOpen(false);
    }

    if (target.closest("#btn-header-menu")) {
      e.preventDefault();
      setActiveHeaderMenu(activeHeaderMenu === "main" ? null : "main");
      return;
    }

    if (
      activeHeaderMenu !== null &&
      !target.closest("#audio-split-capsule") &&
      !target.closest("#header-menu-shell")
    ) {
      setActiveHeaderMenu(null);
    }

    // Gatilho no topo Desktop (#btn-header-mic) ou Menu ⋯: abre/fecha caixa do Microfone & Afinador
    if (target.closest("#btn-header-mic")) {
      e.preventDefault();
      if (isTunerBarOpen) {
        closeLiveTunerBar();
      } else {
        openLiveTunerBar(undefined, true);
      }
      setActiveHeaderMenu(null);
      return;
    }

    // Menu expansível de Entrada / Interface / Canais / Ajustes dentro da caixa do microfone
    if (target.closest("#btn-tuner-settings-toggle")) {
      e.preventDefault();
      tunerController.toggleInputDrawer?.();
      return;
    }

    // Gatilho na barra inferior Mobile: alterna caixa do Microfone (Mic)
    if (target.closest("#btn-mob-mic")) {
      e.preventDefault();
      if (isTunerBarOpen || isPitchListening()) {
        closeLiveTunerBar();
      } else {
        openLiveTunerBar(undefined, true);
        requestAnimationFrame(() => {
          document.getElementById("live-tuner-bar")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      }
      renderStudyGuidePane();
      return;
    }

    // Gatilho no Popover 0 (Afinação & Qarar): abre direto no Afinador Cromático (+ Guia das 6 Ordens)
    if (target.closest("#btn-popover-open-tuner")) {
      e.preventDefault();
      tunerController.setTunerMinimized?.(false);
      openLiveTunerBar("CHROMATIC_24TET", true);
      return;
    }

    if (target.closest("#btn-tuner-mic-toggle")) {
      e.preventDefault();
      if (isPitchListening()) {
        stopPitchListening();
      } else {
        startLiveMicCapture();
      }
      return;
    }

    if (target.closest("#btn-minimize-tuner-bar")) {
      e.preventDefault();
      tunerController.toggleTunerMinimized?.();
      return;
    }

    if (target.closest("#btn-close-tuner-bar")) {
      e.preventDefault();
      closeLiveTunerBar();
      return;
    }

    const tunerModeBtn = /** @type {HTMLElement | null} */ (target.closest(".tuner-mode-btn"));
    if (tunerModeBtn) {
      e.preventDefault();
      const nextMode = /** @type {import("./audio/pitchEngine.js").PitchDetectionMode} */ (tunerModeBtn.dataset.tunerMode || "MAQAM_24TET");
      setPitchDetectionMode(nextMode);
      latestPitchDetection = null;
      clearLivePitchOverlayOnNeck();
      syncLiveTunerUI();
      return;
    }

    // Alterna entre Mic e Linha (DI / Interface de Áudio) em tempo real
    const profileBtn = /** @type {HTMLElement | null} */ (target.closest(".tuner-profile-btn"));
    if (profileBtn) {
      e.preventDefault();
      const nextProfile = /** @type {import("./audio/pitchEngine.js").PitchInputProfile} */ (profileBtn.dataset.inputProfile || "MIC");
      setPitchInputProfile(nextProfile);
      try {
        localStorage.setItem("oud_input_profile_pref", nextProfile);
      } catch {
        // Ignora
      }
      syncLiveTunerUI();
      return;
    }

    // Alterna canal da interface (Auto / Ch 1 / Ch 2) em tempo real
    const channelBtn = /** @type {HTMLElement | null} */ (target.closest(".tuner-channel-btn"));
    if (channelBtn) {
      e.preventDefault();
      const nextChannel = /** @type {import("./audio/pitchEngine.js").PitchInputChannel} */ (channelBtn.dataset.inputChannel || "AUTO");
      setPitchInputChannel(nextChannel);
      try {
        localStorage.setItem("oud_input_channel_pref", nextChannel);
      } catch {
        // Ignora
      }
      syncLiveTunerUI();
      return;
    }

    const courseBtn = /** @type {HTMLElement | null} */ (target.closest(".tuner-course-btn"));
    if (courseBtn) {
      e.preventDefault();
      const rawVal = courseBtn.dataset.courseLock;
      if (rawVal === "AUTO") {
        setLockedTunerCourse(null);
      } else {
        const cNum = Number(rawVal);
        if (Number.isFinite(cNum)) {
          const nextLock = getLockedTunerCourse() === cNum ? null : cNum;
          setLockedTunerCourse(nextLock);
          const tuning = DB.tunings.find(x => x.id === state.tuningId) || DB.tunings[0];
          const cObj = tuning.courses.find(c => c.course === cNum);
          if (cObj) {
            suspendPitchDetection(1000);
            playPluckedNote(cObj.freq_hz, 1.45, 0.34);
          }
        }
      }
      syncLiveTunerUI();
      return;
    }

    if (target.closest("#btn-tuner-ref-tone")) {
      e.preventDefault();
      playActiveTunerCourseReference();
      return;
    }

    const triggerBtn = /** @type {HTMLElement | null} */ (target.closest(".cmd-trigger"));
    if (triggerBtn) {
      e.preventDefault();
      const idx = Number(triggerBtn.dataset.panel);
      setActivePopover(activePopoverIdx === idx ? null : idx);
      return;
    }

    if (target.closest("#mobile-sheet-backdrop, .mobile-sheet-close")) {
      e.preventDefault();
      setThemePickerOpen(false);
      setActiveHeaderMenu(null);
      window.dispatchEvent(new CustomEvent("oud:close-mobile-sheets", { detail: { except: "" } }));
      syncMobileSheetChrome();
      return;
    }

    if (target.closest("#popover-backdrop, .popover-close-btn, .btn-close-popover")) {
      e.preventDefault();
      setActivePopover(null);
      return;
    }

    if (target.closest("#btn-zen-theme")) {
      e.preventDefault();
      toggleAppTheme();
      return;
    }

    if (target.closest("#btn-timbre-profile")) {
      e.preventDefault();
      toggleOudTimbreProfileWithPreview();
      return;
    }
    if (target.closest("#btn-sympathetic-resonance")) {
      setActiveHeaderMenu(null);
      toggleSympatheticResonanceWithPreview();
      return;
    }

    if (target.closest("#btn-zen-mode")) {
      e.preventDefault();
      toggleZenMode();
      return;
    }

    if (target.closest("#btn-zen-exit")) {
      e.preventDefault();
      toggleZenMode(false);
      return;
    }

    if (target.closest("#btn-zen-play, #btn-mob-play")) {
      e.preventDefault();
      handlePrimaryAudioAction();
      return;
    }

    if (target.closest("#btn-zen-taqsim, #btn-popover-play-taqsim")) {
      e.preventDefault();
      handlePlayTaqsim();
      return;
    }

    if (target.closest("#btn-zen-drone, #btn-mob-drone")) {
      e.preventDefault();
      const droneBtn = document.getElementById("btn-drone");
      if (droneBtn) state.droneActive = toggleDroneAudio(state.droneActive, state.rootQ, droneBtn);
      syncCommandBarSummaries();
      syncLiveTunerUI();
      renderStudyGuidePane();
      return;
    }

    if (target.closest("#btn-zen-iqa")) {
      e.preventDefault();
      toggleIqaPlayback();
      renderStudyGuidePane();
      return;
    }

    if (target.closest("#btn-mob-theory")) {
      e.preventDefault();
      setActivePopover(null);
      setActiveHeaderMenu(null);
      toggleSidebarCollapsed();
      if (!isSidebarCollapsed) {
        requestAnimationFrame(() => {
          document.getElementById("studio-deck")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      return;
    }

    const deckTabBtn = /** @type {HTMLElement | null} */ (target.closest(".deck-tab-btn"));
    if (deckTabBtn) {
      e.preventDefault();
      setActiveDeckTab(normalizeDeckTab(deckTabBtn.dataset.deckTab));
      return;
    }

    if (target.closest("#btn-deck-collapse") || target.closest("#btn-toggle-sidebar")) {
      e.preventDefault();
      toggleSidebarCollapsed();
      return;
    }

    if (target.closest("#btn-hide-staff-inline, #btn-inline-toggle-staff")) {
      e.preventDefault();
      commitStatePatch({ showStaff: !state.showStaff }, { syncControls: false, refresh: false });
      syncControlsWithState();
      refreshAll();
      return;
    }

    if (target.closest("#btn-pos-map")) {
      e.preventDefault();
      commitStatePatch({ showPositionsMap: !state.showPositionsMap }, { syncControls: false, refresh: false });
      clearShiftOverlay(false);
      syncControlsWithState();
      refreshAll();
      return;
    }

    if (target.closest("#btn-set-root-from-selection, #btn-dock-set-tonic")) {
      e.preventDefault();
      applySelectedPitchAsRoot(selectedStaffOrNeckPitch);
      return;
    }

    if (target.closest("#btn-dock-clear-note")) {
      e.preventDefault();
      selectedStaffOrNeckPitch = null;
      clearShiftOverlay(false);
      refreshAll();
      return;
    }

    if (target.closest("#btn-oct-mode-all")) {
      e.preventDefault();
      clearAllActivePlayback();
      commitStatePatch({ octavePathOnly: false }, { syncControls: false, refresh: false });
      refreshAll();
      return;
    }

    if (target.closest("#btn-oct-mode-single")) {
      e.preventDefault();
      clearAllActivePlayback();
      commitStatePatch({ octavePathOnly: true }, { syncControls: false, refresh: false });
      commitStatePatch({ staffMode: "SCALE" }, { syncControls: false, refresh: false });
      refreshAll();
      return;
    }

    if (target.closest("#btn-oct-dir-asc")) {
      e.preventDefault();
      clearAllActivePlayback();
      commitStatePatch({ octavePathDir: "ASC" }, { syncControls: false, refresh: false });
      commitStatePatch({ octavePathOnly: true }, { syncControls: false, refresh: false });
      refreshAll();
      return;
    }

    if (target.closest("#btn-oct-dir-desc")) {
      e.preventDefault();
      clearAllActivePlayback();
      commitStatePatch({ octavePathDir: "DESC" }, { syncControls: false, refresh: false });
      commitStatePatch({ octavePathOnly: true }, { syncControls: false, refresh: false });
      refreshAll();
      return;
    }

    if (target.closest("#btn-play-octave-path")) {
      e.preventDefault();
      handlePlayAnchoredOctavePath();
      return;
    }

    if (target.closest("#btn-close-octave-bar")) {
      e.preventDefault();
      clearAllActivePlayback();
      commitStatePatch({ anchorAbsQ: null }, { syncControls: false, refresh: false });
      commitStatePatch({ octavePathOnly: false }, { syncControls: false, refresh: false });
      refreshAll();
    }
  });

  // Seletor de dispositivo de entrada (Interface USB / Microfone)
  document.getElementById("select-tuner-device")?.addEventListener("change", async (e) => {
    const newDeviceId = /** @type {HTMLSelectElement} */ (e.target).value;
    setPitchInputDeviceId(newDeviceId);
    try {
      localStorage.setItem("oud_input_device_pref", newDeviceId);
    } catch {
      // Ignora
    }
    if (isPitchListening()) {
      stopPitchListening();
      await startLiveMicCapture();
    } else {
      syncLiveTunerUI();
    }
  });

  // Seletor de sensibilidade (Noise Gate)
  document.getElementById("select-tuner-gate")?.addEventListener("change", (e) => {
    const val = parseFloat(/** @type {HTMLSelectElement} */ (e.target).value);
    if (!Number.isFinite(val)) return;
    setPitchNoiseGate(val);
    try {
      localStorage.setItem("oud_input_gate_pref", String(val));
    } catch {
      // Ignora
    }
    syncLiveTunerUI();
  });

  document.getElementById("btn-tuner-calibrate")?.addEventListener("click", () => {
    startMicCalibration();
  });

  const selTimbre = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-timbre"));
  selTimbre?.addEventListener("change", (e) => {
    const nextProfile = /** @type {HTMLSelectElement} */ (e.target).value;
    applyOudTimbreProfileWithPreview(nextProfile);
  });

  const selArtisticForm = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-artistic-form"));
  selArtisticForm?.addEventListener("change", (e) => {
    const nextForm = saveArtisticForm(/** @type {HTMLSelectElement} */ (e.target).value);
    /** @type {any} */ (state).artisticForm = nextForm;
    syncControlsWithState();
    refreshAll();
  });

  const hydrateExtendedLangIfNeeded = (/** @type {string} */ langCode) => {
    const norm = normalizeAppLang(langCode);
    if (norm === "pt" || norm === "en") return;
    ensureExtendedLocales(norm)
      .then((loaded) => {
        if (loaded && normalizeAppLang(state.lang) === norm) {
          applyStaticTranslations(state.lang);
          syncControlsWithState();
          refreshAll();
        }
      })
      .catch(() => {});
  };

  const applySelectedLang = (/** @type {string} */ targetLang) => {
    const nextLang = normalizeAppLang(targetLang);
    commitStatePatch({ lang: nextLang }, { syncControls: false, refresh: false });
    try {
      localStorage.setItem("oud_lang_pref", nextLang);
    } catch {
      // Ignora
    }
    applyStaticTranslations(state.lang);
    syncControlsWithState();
    refreshAll();
    hydrateExtendedLangIfNeeded(nextLang);
    const m = LANG_META[nextLang] || LANG_META.pt;
    showToast(`${m.labelPrefix}: ${m.nativeName} (${m.short})`, { type: "info", icon: "globe", durationMs: 1500 });
  };

  document.querySelectorAll("#lang-switcher-row [data-set-lang]").forEach((pill) => {
    pill.addEventListener("click", () => {
      const code = pill.getAttribute("data-set-lang");
      if (code) applySelectedLang(code);
    });
  });


  // Se o app já iniciar em ES/FR/AR/TR (preferência salva ou URL), carrega dicionários estendidos imediatamente
  hydrateExtendedLangIfNeeded(state.lang);

  document.getElementById("btn-orientation")?.addEventListener("click", () => {
    if (isMobileViewport()) return;
    desktopPreferredOrientation = state.orientation === "HORIZONTAL" ? "VERTICAL" : "HORIZONTAL";
    commitStatePatch({ orientation: desktopPreferredOrientation }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-toggle-staff")?.addEventListener("click", () => {
    commitStatePatch({ showStaff: !state.showStaff }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-staff-mode-scale")?.addEventListener("click", () => {
    commitStatePatch({ staffMode: "SCALE" }, { syncControls: false, refresh: false });
    selectedStaffOrNeckPitch = null;
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-staff-mode-sayr")?.addEventListener("click", () => {
    commitStatePatch({ staffMode: "SAYR" }, { syncControls: false, refresh: false });
    commitStatePatch({ octavePathOnly: false }, { syncControls: false, refresh: false });
    selectedStaffOrNeckPitch = null;
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-clear-staff-filter")?.addEventListener("click", () => {
    selectedStaffOrNeckPitch = null;
    clearShiftOverlay(false);
    refreshAll();
  });

  document.getElementById("select-tuning")?.addEventListener("change", (e) => {
    clearAllActivePlayback();
    clearShiftOverlay(false);
    commitStatePatch({ tuningId: /** @type {HTMLSelectElement} */ (e.target).value }, { syncControls: false, refresh: false });
    selectedStaffOrNeckPitch = null;
    setLockedTunerCourse(null);
    refreshAll();
  });

  const selRoot = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-root"));
  selRoot?.addEventListener("change", (e) => {
    clearAllActivePlayback();
    clearShiftOverlay(false);
    selectedStaffOrNeckPitch = null;
    modulationOrigin = null;
    commitStatePatch({ anchorAbsQ: null }, { syncControls: false, refresh: false });
    commitStatePatch({ octavePathOnly: false }, { syncControls: false, refresh: false });
    commitStatePatch({ rootQ: parseInt(/** @type {HTMLSelectElement} */ (e.target).value, 10) || 0 }, { syncControls: false, refresh: false });
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("oud:entity-applied", {
        detail: { mode: state.mode, entityId: state.entityId, rootQ: state.rootQ }
      }));
    }
    refreshAll();
  });

  document.getElementById("btn-trad-root")?.addEventListener("click", (e) => {
    e.preventDefault();
    clearAllActivePlayback();
    clearShiftOverlay(false);
    selectedStaffOrNeckPitch = null;
    modulationOrigin = null;
    commitStatePatch({ anchorAbsQ: null }, { syncControls: false, refresh: false });
    commitStatePatch({ octavePathOnly: false }, { syncControls: false, refresh: false });
    const active = /** @type {any} */ (getActiveStructure(state).entity);
    if (active.traditional_root_q !== undefined) {
      commitStatePatch({ rootQ: active.traditional_root_q }, { syncControls: false, refresh: false });
      if (selRoot) selRoot.value = String(state.rootQ);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("oud:entity-applied", {
          detail: { mode: state.mode, entityId: state.entityId, rootQ: state.rootQ }
        }));
      }
      refreshAll();
    }
  });

  const selIqa = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-iqa"));
  const sliderBpm = /** @type {HTMLInputElement | null} */ (document.getElementById("slider-bpm"));
  const labelBpm = document.getElementById("label-bpm");
  if (sliderBpm) sliderBpm.value = String(state.bpm);
  if (labelBpm) labelBpm.textContent = String(state.bpm);

  selIqa?.addEventListener("change", (e) => {
    commitStatePatch({ iqaId: /** @type {HTMLSelectElement} */ (e.target).value }, { syncControls: false, refresh: false });
    const found = DB.iqaat.find(x => x.id === state.iqaId);
    if (found) {
      commitStatePatch({ bpm: found.default_bpm }, { syncControls: false, refresh: false });
      if (sliderBpm) sliderBpm.value = String(state.bpm);
      if (labelBpm) labelBpm.textContent = String(state.bpm);
    }
    activeIqaBeatIdx = -1;
    restartIqaIfPlaying();
    syncCommandBarSummaries();
    syncStateToUrl(state, buildUrlSyncOpts());
  });

  sliderBpm?.addEventListener("input", (e) => {
    commitStatePatch({ bpm: parseInt(/** @type {HTMLInputElement} */ (e.target).value, 10) }, { syncControls: false, refresh: false });
    if (labelBpm) labelBpm.textContent = String(state.bpm);
    restartIqaIfPlaying();
    syncCommandBarSummaries();
    syncStateToUrl(state, buildUrlSyncOpts());
  });

  document.getElementById("btn-toggle-iqa")?.addEventListener("click", () => {
    toggleIqaPlayback();
    renderStudyGuidePane();
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      clearAllActivePlayback();
      clearShiftOverlay(false);
      selectedStaffOrNeckPitch = null;
      modulationOrigin = null;
      commitStatePatch({ mode: /** @type {any} */ (/** @type {HTMLElement} */ (btn).dataset.mode) }, { syncControls: false, refresh: false });
      commitStatePatch({ cadenceStepIndex: 0 }, { syncControls: false, refresh: false });
      if ((state.mode === "CHORD" || state.mode === "CADENCE") && state.shapeMode === "FULL_NECK") {
        commitStatePatch({ shapeMode: "OPEN_FIRST_POS" }, { syncControls: false, refresh: false });
      }
      syncControlsWithState();
      if (!hasValidAnchor()) {
        const active = /** @type {any} */ (getActiveStructure(state).entity);
        if (active.traditional_root_q !== undefined) {
          commitStatePatch({ rootQ: active.traditional_root_q }, { syncControls: false, refresh: false });
          if (selRoot) selRoot.value = String(state.rootQ);
        }
      }
      refreshAll();
    });
  });

  const applySelectedEntityFromPopover = (closePopover = false) => {
    const selEntity = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-entity"));
    const chosenId = selEntity?.value || state.entityId;
    if (!chosenId) return;

    clearAllActivePlayback();
    clearShiftOverlay(false);
    selectedStaffOrNeckPitch = null;
    modulationOrigin = null;

    commitStatePatch({ entityId: chosenId }, { syncControls: false, refresh: false });
    commitStatePatch({ cadenceStepIndex: 0 }, { syncControls: false, refresh: false });
    if (!hasValidAnchor()) {
      const active = /** @type {any} */ (getActiveStructure(state).entity);
      if (active.traditional_root_q !== undefined) {
        commitStatePatch({ rootQ: active.traditional_root_q }, { syncControls: false, refresh: false });
        if (selRoot) selRoot.value = String(state.rootQ);
      }
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("oud:entity-applied", {
        detail: { mode: state.mode, entityId: state.entityId }
      }));
    }

    syncControlsWithState();
    refreshAll();

    if (closePopover) {
      setActivePopover(null);
    }
  };

  const selEntityEl = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-entity"));
  selEntityEl?.addEventListener("change", () => {
    applySelectedEntityFromPopover(false);
  });
  selEntityEl?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      applySelectedEntityFromPopover(true);
    }
  });
  document.getElementById("btn-apply-entity")?.addEventListener("click", (e) => {
    e.preventDefault();
    applySelectedEntityFromPopover(true);
  });

  document.getElementById("btn-toggle-sayr")?.addEventListener("click", () => {
    commitStatePatch({ showSayr: !state.showSayr }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.querySelectorAll(".sayr-phrase-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      clearAllActivePlayback();
      clearShiftOverlay(false);
      selectedStaffOrNeckPitch = null;
      commitStatePatch({ octavePathOnly: false }, { syncControls: false, refresh: false });
      commitStatePatch({ sayrPhraseIndex: Number(/** @type {HTMLElement} */ (btn).dataset.phrase) }, { syncControls: false, refresh: false });
      commitStatePatch({ showSayr: true }, { syncControls: false, refresh: false });
      commitStatePatch({ staffMode: "SAYR" }, { syncControls: false, refresh: false });
      syncControlsWithState();
      refreshAll();
    });
  });

  document.getElementById("btn-chord-voicing")?.addEventListener("click", () => {
    commitStatePatch({ chordVoicingOnly: true }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-chord-all")?.addEventListener("click", () => {
    commitStatePatch({ chordVoicingOnly: false }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-dir-asc")?.addEventListener("click", () => {
    commitStatePatch({ direction: "ASC" }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-dir-desc")?.addEventListener("click", () => {
    commitStatePatch({ direction: "DESC" }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  const selShape = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-shape"));
  selShape?.addEventListener("change", (e) => {
    clearAllActivePlayback();
    clearShiftOverlay(false);
    commitStatePatch({ shapeMode: /** @type {any} */ (/** @type {HTMLSelectElement} */ (e.target).value) }, { syncControls: false, refresh: false });
    if (
      state.shapeMode === "CLOSED_BOX" ||
      state.shapeMode === "POS_SECOND" ||
      state.shapeMode === "POS_THIRD_BODY"
    ) {
      commitStatePatch({ labelMode: "FINGER" }, { syncControls: false, refresh: false });
    }
    syncControlsWithState();
    refreshAll();
  });

  const sliderBox = /** @type {HTMLInputElement | null} */ (document.getElementById("slider-box"));
  const labelBoxPos = document.getElementById("label-box-pos");
  if (sliderBox) sliderBox.value = String(state.boxAnchorQ);
  if (labelBoxPos) {
    const semiApprox = (state.boxAnchorQ / 2).toFixed(1).replace(".0", "");
    labelBoxPos.textContent = `S${semiApprox} (q=${state.boxAnchorQ})`;
  }
  sliderBox?.addEventListener("input", (e) => {
    commitStatePatch({ boxAnchorQ: parseInt(/** @type {HTMLInputElement} */ (e.target).value, 10) }, { syncControls: false, refresh: false });
    if (labelBoxPos) {
      const semiApprox = (state.boxAnchorQ / 2).toFixed(1).replace(".0", "");
      labelBoxPos.textContent = `S${semiApprox} (q=${state.boxAnchorQ})`;
    }
    refreshAll();
  });

  document.querySelectorAll(".jins-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      commitStatePatch({ jinsFilter: /** @type {any} */ (/** @type {HTMLElement} */ (btn).dataset.filter) }, { syncControls: false, refresh: false });
      syncControlsWithState();
      refreshAll();
    });
  });

  document.getElementById("select-label")?.addEventListener("change", (e) => {
    commitStatePatch({ labelMode: /** @type {any} */ (/** @type {HTMLSelectElement} */ (e.target).value) }, { syncControls: false, refresh: false });
    refreshAll();
  });

  document.getElementById("btn-guide-semi")?.addEventListener("click", () => {
    commitStatePatch({ showSemiGuides: !state.showSemiGuides }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-guide-micro")?.addEventListener("click", () => {
    commitStatePatch({ showMicroGuides: !state.showMicroGuides }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-ghost-notes")?.addEventListener("click", () => {
    commitStatePatch({ showGhostNotes: !state.showGhostNotes }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-pegbox-quick-tuner")?.addEventListener("click", () => {
  if (!state.showPegbox) {
    state.showPegbox = true;
    renderAll();
  }
  openLiveTunerBar("TUNER", true);
});
document.getElementById("btn-toggle-pegbox")?.addEventListener("click", () => {
    const nextVal = /** @type {any} */ (state).showPegbox === false;
    /** @type {any} */ (state).showPegbox = nextVal;
    try {
      localStorage.setItem("oud_show_pegbox_pref", nextVal ? "1" : "0");
    } catch {
      // Ignora
    }
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-slide-touch")?.addEventListener("click", () => {
    const nextVal = !Boolean(/** @type {any} */ (state).slideTouchLock);
    /** @type {any} */ (state).slideTouchLock = nextVal;
    try {
      localStorage.setItem("oud_slide_touch_pref", nextVal ? "1" : "0");
    } catch {
      // Ignora
    }
    syncControlsWithState();
    showToast(
      state.lang !== "pt"
        ? (nextVal ? "Touch Glissando locked on fingerboard — drag along any string!" : "Normal page scroll restored on fingerboard")
        : (nextVal ? "Glissando Touch travado no braço — arraste o dedo ao longo das cordas!" : "Rolagem normal restaurada no braço"),
      { type: "info", icon: "risha", durationMs: 2100 }
    );
  });

  document.getElementById("btn-zahfa-snap")?.addEventListener("click", () => {
    const nextVal = /** @type {any} */ (state).zahfaSnap === false;
    /** @type {any} */ (state).zahfaSnap = nextVal;
    try {
      localStorage.setItem("oud_zahfa_snap_pref", nextVal ? "1" : "0");
    } catch {
      // Ignora
    }
    syncControlsWithState();
    refreshAll();
    showToast(
      state.lang !== "pt"
        ? (nextVal ? "Modal magnetic snap enabled for Zahfa glissando" : "Free continuous microtonal Zahfa glissando enabled")
        : (nextVal ? "Imã modal ativado no Glissando (Zahfa)" : "Glissando (Zahfa) 100% livre ativado"),
      { type: "info", icon: "target", durationMs: 1850 }
    );
  });

  document.getElementById("btn-play-scale")?.addEventListener("click", handlePrimaryAudioAction);
  document.getElementById("btn-play-taqsim")?.addEventListener("click", handlePlayTaqsim);
  document.getElementById("btn-play-rash")?.addEventListener("click", handlePlayRashPreview);
  document.getElementById("btn-arp-chord")?.addEventListener("click", () => {
    setActiveHeaderMenu(null);
    suspendPitchDetection(currentChordVoicingFreqs.length * 210 + 500);
    arpeggiateChordVoicing(currentChordVoicingFreqs);
  });
  document.getElementById("btn-strum-step")?.addEventListener("click", () => {
    suspendPitchDetection(950);
    strumChordVoicing(currentChordVoicingFreqs);
  });
  document.getElementById("btn-play-cadence-seq")?.addEventListener("click", handlePrimaryAudioAction);

  const btnDrone = document.getElementById("btn-drone");
  btnDrone?.addEventListener("click", () => {
    commitStatePatch({ droneActive: toggleDroneAudio(state.droneActive, state.rootQ, btnDrone) }, { syncControls: false, refresh: false });
    syncCommandBarSummaries();
    syncLiveTunerUI();
    renderStudyGuidePane();
  });

  const getHubVisualContext = () => ({
    themeId: themePickerCtrl.getActivePalette()?.id || "damascus_oud",
    archId: document.documentElement.getAttribute("data-shape") || "fluid",
    a4Hz: Number(typeof loadSavedA4Hz === "function" ? loadSavedA4Hz() : 440) || 440
  });

  const openHubTarget = (which) => {
    const urls = buildSayrHubUrls(state, getHubVisualContext());
    const targetUrl = urls[which];
    if (targetUrl) window.open(targetUrl, "_blank", "noopener,noreferrer");
    setActiveHeaderMenu(null);
  };

  document.getElementById("btn-hub-melograph")?.addEventListener("click", () => openHubTarget("melograph"));
  document.getElementById("btn-hub-fretlab")?.addEventListener("click", () => openHubTarget("fretlab"));
  document.getElementById("btn-hub-microlab")?.addEventListener("click", () => openHubTarget("microlab"));
  document.getElementById("btn-hub-iqa")?.addEventListener("click", () => openHubTarget("iqa"));
  document.getElementById("btn-hub-portal")?.addEventListener("click", () => openHubTarget("portal"));

  const btnShare = document.getElementById("btn-share");
  btnShare?.addEventListener("click", async () => {
    const vis = getHubVisualContext();
    const shareUrl = syncStateToUrl(state, { ...buildUrlSyncOpts(), themeId: vis.themeId, archId: vis.archId });
    try {
      await navigator.clipboard.writeText(shareUrl);
      setIconButtonContent(btnShare, "share", t(state.lang, "btnShareCopied"), 14);
      setTimeout(() => { setIconButtonContent(btnShare, "share", t(state.lang, "btnShare"), 14); }, 2200);
    } catch {
      window.prompt(t(state.lang, "sharePrompt"), shareUrl);
    }
  });

  document.getElementById("btn-hand")?.addEventListener("click", () => {
    commitStatePatch({ leftHanded: !state.leftHanded }, { syncControls: false, refresh: false });
    syncControlsWithState();
    refreshAll();
  });

  document.getElementById("btn-open-glossary")?.addEventListener("click", () => openGlossary());
  document.getElementById("btn-close-glossary")?.addEventListener("click", closeGlossary);
  document.getElementById("glossary-backdrop")?.addEventListener("click", closeGlossary);

  document.getElementById("glossary-search-input")?.addEventListener("input", (e) => {
    glossaryQuery = /** @type {HTMLInputElement} */ (e.target).value;
    renderGlossaryList();
  });

  document.querySelectorAll(".gloss-cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      glossaryCategory = /** @type {HTMLElement} */ (btn).dataset.cat || "ALL";
      document.querySelectorAll(".gloss-cat-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      renderGlossaryList();
    });
  });

  document.querySelectorAll(".term-help-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const el = /** @type {HTMLElement} */ (btn);
      const termId = el.dataset.term;
      if (typeof openTermQuickCard === "function") {
        openTermQuickCard(termId, el);
      } else {
        openGlossary(termId);
      }
    });
  });

  window.addEventListener("keydown", (e) => {
    const activeTag = document.activeElement?.tagName.toLowerCase();
    const isTyping = activeTag === "input" || activeTag === "textarea" || activeTag === "select";

    if (e.key === "Escape") {
      if (hasOpenModal()) return;
      if (playingRegionId !== null) {
        stopRegionPlayback(true);
        return;
      }
      if (activeShiftOverlay !== null) {
        clearShiftOverlay(true);
        return;
      }
      if (themePickerCtrl.isOpen()) {
        setThemePickerOpen(false);
        return;
      }
      if (activeHeaderMenu !== null) {
        setActiveHeaderMenu(null);
        return;
      }
      if (activePopoverIdx !== null) {
        setActivePopover(null);
        return;
      }
      const drawer = document.getElementById("glossary-drawer");
      if (drawer?.classList.contains("open")) {
        closeGlossary();
      } else if (isZenMode) {
        toggleZenMode(false);
      }
      return;
    }

    if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey && (e.key === "f" || e.key === "F")) {
      e.preventDefault();
      toggleZenMode();
    }
  });

  refreshAudioInputDevices();
  syncControlsWithState();
  refreshAll();
}

window.addEventListener("DOMContentLoaded", initApp);

// ==========================================================================
// PWA: Service Worker Offline (ativo em produção, ignorado em localhost)
// ==========================================================================
const isLocalhost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
if ("serviceWorker" in navigator && !isLocalhost) {
  window.addEventListener("load", () => {
    let swReloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (swReloading) return;
      swReloading = true;
      syncStateToUrl(state, buildUrlSyncOpts());
      window.location.reload();
    });

    const promptWaitingWorker = (worker) => {
      if (!worker) return;
      ensureStringAtlasBridge()?.notifyPwaUpdateAvailable?.(() => {
        syncStateToUrl(state, buildUrlSyncOpts());
        worker.postMessage({ type: "SKIP_WAITING" });
      });
    };

    navigator.serviceWorker.register("./sw.js").then((reg) => {
      if (reg.waiting && navigator.serviceWorker.controller) {
        promptWaitingWorker(reg.waiting);
      }
      reg.addEventListener("updatefound", () => {
        const installing = reg.installing;
        if (!installing) return;
        installing.addEventListener("statechange", () => {
          if (installing.state === "installed" && navigator.serviceWorker.controller) {
            promptWaitingWorker(reg.waiting || installing);
          }
        });
      });
      swRegistrationForVisibility = reg;
      lastSwUpdateCheckTs = Date.now();
    }).catch(() => {
      // Ignora em ambientes sem suporte a Service Worker
    });
  });
}

/** @type {any} */
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;

  const pwaSlot = document.getElementById("header-menu-pwa-slot");
  if (pwaSlot && !document.getElementById("btn-install-pwa")) {
    const installBtn = document.createElement("button");
    installBtn.id = "btn-install-pwa";
    installBtn.type = "button";
    installBtn.className = "menu-item-btn";
    installBtn.setAttribute("role", "menuitem");
 installBtn.textContent = " " + t(state.lang, "btnInstallApp");
    installBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      setActiveHeaderMenu(null);
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      installBtn.remove();
    });
    pwaSlot.appendChild(installBtn);
  }
});


// --- Reforço de UI: Escape HTML, Timers de Interface e Visibilidade ---
/**
 * Escapa caracteres especiais para interpolação segura em strings HTML.
 * @param {unknown} value
 * @returns {string}
 */
/** @type {Set<number>} */
const uiTimeouts = new Set();

/**
 * Agenda um timer de interface rastreado para limpeza centralizada.
 * @param {() => void} fn
 * @param {number} delayMs
 * @returns {number}
 */
function scheduleUiTimeout(fn, delayMs) {
  const id = window.setTimeout(() => {
    uiTimeouts.delete(id);
    fn();
  }, delayMs);
  uiTimeouts.add(id);
  return id;
}

function clearUiTimeouts() {
  uiTimeouts.forEach((id) => window.clearTimeout(id));
  uiTimeouts.clear();
}

/** @type {ServiceWorkerRegistration | null} */
let swRegistrationForVisibility = null;
let lastSwUpdateCheckTs = Date.now();

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelPendingLivePitchFrame();
      clearUiTimeouts();
      if (typeof setActivePopover === "function") {
        try { setActivePopover(null); } catch (_) {}
      }
      if (typeof setActiveHeaderMenu === "function") {
        try { setActiveHeaderMenu(null); } catch (_) {}
      }
      if (typeof setThemePickerOpen === "function") {
        try { setThemePickerOpen(false); } catch (_) {}
      }
    } else if (swRegistrationForVisibility && Date.now() - lastSwUpdateCheckTs > 5 * 60 * 1000) {
      lastSwUpdateCheckTs = Date.now();
      swRegistrationForVisibility.update().catch(() => {});
    }
  });
}


// --- Helpers Centralizados de localStorage (Seguro & Tolerante a Falhas) ---
/**
 * Lê uma chave do localStorage com proteção contra bloqueio/quota.
 * @param {string} key
 * @param {string | null} [fallback=null]
 * @returns {string | null}
 */
/**
 * Grava uma chave no localStorage com proteção contra bloqueio/quota.
 * @param {string} key
 * @param {string} value
 * @returns {boolean}
 */
/**
 * Remove uma chave do localStorage com proteção contra bloqueio.
 * @param {string} key
 * @returns {boolean}
 */
// --- Despachante Centralizado de Transições de Estado ---
/**
 * Atualiza o estado global aplicando normalização pura e sincronizando UI/URL.
 * @param {Record<string, any>} patch
 * @param {{ syncControls?: boolean, refresh?: boolean }} [options]
 */
function commitStatePatch(patch, options = {}) {
  const normalized = applyStatePatch(state, patch);
  Object.assign(state, normalized);
  if (options.syncControls) {
    syncControlsWithState();
  }
  if (options.refresh !== false) {
    refreshAll();
  }
}

// --- Integração String Atlas Upgrade (A4, Estrobo ±4¢, Rastro, Clareza, Scordaturas & Toasts) ---
let stringAtlasBridge = null;
let isInitializingStringAtlasBridge = false;
function ensureStringAtlasBridge() {
  if (stringAtlasBridge || isInitializingStringAtlasBridge) return stringAtlasBridge;
  isInitializingStringAtlasBridge = true;
  try {
    const initialMotifHash = getMotifParamFromHash();
    stringAtlasBridge = initStringAtlasBridge({
    getState: () => state,
    DB,
    initialA4Hz: initialHashVisual?.a4Hz ?? null,
    onA4Changed: (a4Hz) => {
      setReferenceA4Hz(a4Hz);
      setPitchReferenceA4Hz(a4Hz);
      if (state.droneActive && typeof updateDronePitch === "function") {
        const droneBtn = document.getElementById("btn-drone");
        if (droneBtn) updateDronePitch(state.droneActive, state.rootQ, droneBtn);
      }
    },
    onClarityChanged: (clarityMode) => {
      if (clarityMode === "POSITION") {
        commitStatePatch({ shapeMode: "OPEN_FIRST_POS", showGhostNotes: true }, { syncControls: true, refresh: true });
      } else if (clarityMode === "FULL_NECK" || clarityMode === "FIRST_OCTAVE" || clarityMode === "FREE") {
        commitStatePatch({ shapeMode: "FULL_NECK", showGhostNotes: false }, { syncControls: true, refresh: true });
      } else {
        refreshAll();
      }
    },
    onRequestRefresh: () => refreshAll(),
    getMixerLevels: () => ({ ...studioMixerState }),
    onMixerChange: (next) => {
      studioMixerState = saveMixerLevels({ ...studioMixerState, ...(next || {}) });
      setStudioMixerLevels(studioMixerState);
    },
    onTapTempo: () => handleTapTempoAction(),
    getSpeedTrainer: () => getSpeedTrainerState(),
    onConfigureSpeedTrainer: (patch) => configureSpeedTrainerState(patch),
    onAdvanceSpeedTrainer: () => advanceSpeedTrainerCycle(),
    onApplyDulabContext: (dulab) => {
      if (!dulab) return;
      const targetMode = dulab.mode === "SCALE" ? "SCALE" : "MAQAM";
      const targetEntityId = dulab.entityId || dulab.scaleId || dulab.maqamId;
      commitStatePatch(
        {
          mode: targetMode,
          entityId: targetEntityId,
          rootQ: dulab.rootQ,
          iqaId: dulab.iqaId || state.iqaId,
          bpm: dulab.defaultBpm || state.bpm
        },
        { syncControls: true, refresh: true }
      );
    },
    onCopyMotifLink: (motifParam) => {
      const url = syncStateToUrl(state, typeof buildUrlSyncOpts === "function" ? buildUrlSyncOpts({ motifParam }) : { motifParam });
      navigator.clipboard?.writeText?.(url).catch(() => {});
    },
    onCustomTuningsChanged: (selectedId) => {
      if (selectedId) {
        commitStatePatch({ tuningId: selectedId }, { syncControls: true, refresh: true });
      } else {
        syncControlsWithState();
        refreshAll();
      }
    }    ,
    getActiveLessonId: () => (typeof activeStudyLessonId !== "undefined" ? activeStudyLessonId : null),
    getAllStudyLessons: () => (typeof getAllStudyLessons === "function" ? getAllStudyLessons() : []),
    getActiveMotif: () => buildActiveCoachMotif(),
    onSuspendPitch: (ms) => suspendPitchDetection(ms),
    isPitchListening: () => isPitchListening(),
    getInputMediaStream: () => getActiveInputMediaStream(),
    getDoubleCourseMode: () => getDoubleCourseMode(),
    onSetDoubleCourseMode: (mode) => setDoubleCourseMode(mode),
    getShowOudTab: () => Boolean(state.showOudTab),
    onToggleOudTab: () => {
      const next = !state.showOudTab;
      safeStorageSet("oud_show_oud_tab_v1", next ? "1" : "0");
      commitStatePatch({ showOudTab: next, showStaff: true }, { syncControls: true, refresh: true });
      return next;
    },
    onLoadScoreOnStaff: (scorePayload) => {
      activeCustomStaffScore = scorePayload && Array.isArray(scorePayload.notes) && scorePayload.notes.length ? scorePayload : null;
      if (activeCustomStaffScore) {
        safeStorageSet("oud_show_oud_tab_v1", "1");
        commitStatePatch({ showStaff: true, showOudTab: true }, { syncControls: true, refresh: true });
      } else {
        refreshAll();
      }
    },
    onStepSayrPhrase: (delta = 1) => {
      const entity = DB.maqamat?.find((m) => m.id === state.entityId);
      const count = Array.isArray(entity?.sayr_phrases) && entity.sayr_phrases.length > 0 ? entity.sayr_phrases.length : 3;
      const cur = Number(state.sayrPhraseIndex) || 0;
      const next = ((cur + (Number(delta) || 1)) % count + count) % count;
      commitStatePatch({ sayrPhraseIndex: next }, { syncControls: true, refresh: true });
    },
    onOpenLivePitch: () => openLiveTunerBar("MAQAM_24TET", true),
    onOpenStudyTab: () => setActiveDeckTab("study"),
    getGlossaryEntries: () => (typeof GLOSSARY_ENTRIES !== "undefined" ? GLOSSARY_ENTRIES : []),
    onApplyBuiltChord: (chordId, rootQ) => {
      commitStatePatch({ mode: "CHORD", entityId: chordId, rootQ }, { syncControls: true, refresh: true });
    },
    onApplyEntity: (mode, entityId) => {
      commitStatePatch({ mode, entityId }, { syncControls: true, refresh: true });
    },
    onApplyTuning: (tuningId) => {
      commitStatePatch({ tuningId }, { syncControls: true, refresh: true });
    },
    onApplyIqa: (iqaId) => {
      const found = DB.iqaat?.find((x) => x.id === iqaId);
      commitStatePatch({ iqaId, bpm: found?.default_bpm || state.bpm }, { syncControls: true, refresh: true });
    },
    collectDiagnostics: () => collectStudioDiagnostics({
      getAudioDiag: () => getAudioEngineDiagnostics(),
      getFrameStats: () => livePitchBudget.getStats(),
      getState: () => state,
      isPitchListening: () => isPitchListening()
    }),
    onApplyWorkflowPreset: (profileId) => applyStudioWorkflowPreset(profileId),
    onApplyLesson: (lessonId) => {
      if (typeof applyStudyLessonPreset === "function") {
        applyStudyLessonPreset(lessonId);
      }
      if (typeof setActiveDeckTab === "function") {
        setActiveDeckTab("study");
      }
    },
    onOpenGlossary: (query) => {
      if (typeof openGlossary === "function") {
        openGlossary(query || "");
      } else {
        document.getElementById("btn-open-glossary")?.click();
      }
    },
    onPanicStopAll: () => {
      cancelPendingLivePitchFrame();
      if (typeof clearSequenceTimers === "function") clearSequenceTimers();
      if (typeof stopIqaEngine === "function") stopIqaEngine();
      if (typeof isIqaPlaying !== "undefined") isIqaPlaying = false;
      activeIqaBeatIdx = -1;
      const droneBtn = document.getElementById("btn-drone");
      stopDroneAudio(state.rootQ, droneBtn);
      state.droneActive = false;
      stringAtlasBridge?.stopMotifStudio?.();
      stringAtlasBridge?.stopCoachPractice?.();
      if (typeof isPitchListening === "function" && isPitchListening() && typeof stopPitchListening === "function") {
        stopPitchListening();
      }
      if (typeof clearLivePitchOverlayOnNeck === "function") {
        clearLivePitchOverlayOnNeck();
      }
      syncControlsWithState();
      refreshAll();
    },
    onToggleDrone: () => {
      const btn = document.getElementById("btn-drone") || document.getElementById("btn-zen-drone");
      if (btn) btn.click();
    },
    onToggleIqa: () => {
      const btn = document.getElementById("btn-toggle-iqa") || document.getElementById("btn-zen-iqa");
      if (btn) btn.click();
    },
    onToggleMic: () => {
      const btn =
        document.getElementById("btn-tuner-mic-toggle") ||
        document.getElementById("btn-header-mic") ||
        document.getElementById("btn-mob-mic");
      if (btn) btn.click();
    },
    onPlayActive: () => {
      const btn = document.getElementById("btn-play-scale") || document.getElementById("btn-mob-play") || document.getElementById("btn-zen-play");
      if (btn) btn.click();
    },
    onToggleTheme: () => {
      const nextTheme = state.theme === "light" ? "dark" : "light";
      try { window.localStorage.setItem("oud_theme_pref", nextTheme); } catch {}
      commitStatePatch({ theme: nextTheme }, { syncControls: true, refresh: true });
    },
    onToggleTimbre: () => {
      const btn = document.getElementById("btn-timbre-profile");
      if (btn) btn.click();
    },
    onToggleZen: () => {
      const btn = document.getElementById("btn-zen-mode") || document.getElementById("btn-zen-exit");
      if (btn) btn.click();
    },
    getPitchClasses24: () => PITCH_CLASSES_24,
    onPlayFreq: (freq, dur = 1.35) => {
      if (typeof playPluckedNote === "function") playPluckedNote(freq, dur);
    },
    onMakeRootFromInspector: (info) => {
      if (!info) return;
      commitStatePatch(
        { rootQ: info.pitchClassQ, anchorAbsQ: info.absQ, octavePathOnly: true },
        { syncControls: true, refresh: true }
      );
    },
    onRestoreSnapshotState: (snapState) => {
      if (!snapState) return;
      commitStatePatch(snapState, { syncControls: true, refresh: true });
    },
    onRearmAudio: () => {
      if (typeof unlockAudioEngine === "function") unlockAudioEngine();
      if (typeof restartIqaIfPlaying === "function") restartIqaIfPlaying();
      if (state.droneActive && typeof updateDronePitch === "function") {
        const droneBtn = document.getElementById("btn-drone");
        if (droneBtn) updateDronePitch(state.droneActive, state.rootQ, droneBtn);
      }
    },
    onClearSelection: () => {
      if (typeof selectedStaffOrNeckPitch !== "undefined") selectedStaffOrNeckPitch = null;
      refreshAll();
    },
    onSetStaffVisible: (visible) => {
      commitStatePatch({ showStaff: Boolean(visible) }, { syncControls: true, refresh: true });
    },
    onSelectThemePalette: (themeId) => {
      if (typeof selectStudioThemePalette === "function") selectStudioThemePalette(themeId);
    },
    onCustomMaqamatChanged: (selectedId) => {
      mergeCustomMaqamatIntoDb(DB.maqamat, DB.ajnas);
      if (typeof populateEntitySelect === "function") populateEntitySelect();
      if (selectedId) {
        commitStatePatch({ mode: "MAQAM", entityId: selectedId }, { syncControls: true, refresh: true });
      } else {
        syncControlsWithState();
        refreshAll();
      }
    },
    onCopyCustomMaqamLink: (maqamObj) => {
      if (!maqamObj) return;
      const encoded = encodeCustomMaqamParam(maqamObj);
      const url = syncStateToUrl(state, { customMaqamParam: encoded });
      if (navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
      showToast(
        state.lang !== "pt" ? "Custom Maqam link copied!" : "Link do Maqam customizado copiado!",
 { type: "success", icon: "", durationMs: 2200 }
      );
    },
    getAudioActivity: () => ({
      drone: Boolean(state?.droneActive),
      iqa: Boolean(typeof isIqaPlaying !== "undefined" && isIqaPlaying),
      mic: Boolean(typeof isPitchListening === "function" && isPitchListening())
    })
  });
    if (initialMotifHash) {
      window.setTimeout(() => stringAtlasBridge?.loadMotifFromHash?.(initialMotifHash), 180);
    }
  } finally {
    isInitializingStringAtlasBridge = false;
  }
  return stringAtlasBridge;
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      window.setTimeout(ensureStringAtlasBridge, 0);
    });
  } else {
    window.setTimeout(ensureStringAtlasBridge, 0);
  }
}

if (typeof document !== "undefined" && !document.body?.dataset.oudCalibBound) {
  if (document.body) document.body.dataset.oudCalibBound = "1";
  const calibSlot = document.getElementById("oud-audio-calib-slot");
  if (calibSlot) {
    mountAudioCalibrationPanel(calibSlot, {
      lang: state.lang || "pt",
      showRoomControl: false,
      getCaptureConfig: getCaptureSignalConfig,
      setCaptureConfig: setCaptureSignalConfig,
      applyCapturePreset,
      getMasterConfig: getMasterSignalConfig,
      setMasterConfig: setMasterSignalConfig,
      applyMasterPreset: applyMasterFxPreset,
      isListening: isPitchListening,
      calibrateNoiseFloor: calibrateCaptureNoiseFloor,
      onCalibrationResult: () => { syncLiveTunerUI(); },
      onNotify: (msg) => { showToast(msg); }
    });
  }
}

if (typeof document !== "undefined" && !document.body?.dataset.oudTabBound) {
  if (document.body) document.body.dataset.oudTabBound = "1";
  document.getElementById("btn-staff-toggle-tab")?.addEventListener("click", () => {
    const next = !state.showOudTab;
    safeStorageSet("oud_show_oud_tab_v1", next ? "1" : "0");
    commitStatePatch({ showOudTab: next, showStaff: true }, { syncControls: true, refresh: true });
  });
  document.getElementById("btn-clear-custom-score")?.addEventListener("click", () => {
    activeCustomStaffScore = null;
    syncControlsWithState();
    refreshAll();
  });
  document.getElementById("btn-staff-mode-scale")?.addEventListener("click", () => {
    if (activeCustomStaffScore) {
      activeCustomStaffScore = null;
      syncControlsWithState();
      refreshAll();
    }
  });
  document.getElementById("btn-staff-mode-sayr")?.addEventListener("click", () => {
    if (activeCustomStaffScore) {
      activeCustomStaffScore = null;
      syncControlsWithState();
      refreshAll();
    }
  });
}

// Onda 4+5 (v2.14.0): Foco Acústico no Braço do Oud com persistência local
{
  const oudFocusKey = "sayr_oud_acoustic_focus_v1";
  const oudFocusBtn = document.getElementById("btn-stage-acoustic-focus");
  const applyOudFocus = (on) => {
    document.body.classList.toggle("oud-acoustic-focus", Boolean(on));
    if (oudFocusBtn) oudFocusBtn.setAttribute("aria-pressed", String(Boolean(on)));
    try { window.localStorage?.setItem(oudFocusKey, on ? "1" : "0"); } catch {}
  };
  try { if (window.localStorage?.getItem(oudFocusKey) === "1") applyOudFocus(true); } catch {}
  oudFocusBtn?.addEventListener("click", () => applyOudFocus(!document.body.classList.contains("oud-acoustic-focus")));
}

initSayrTermPopover();

applyRuntimeProfileToDom();

initSayrTrailBanner({ studioId: 'oud' });
