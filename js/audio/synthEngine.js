import { midiMpeBridge } from "./midiMpeBridge.js";
// @ts-check
import { createMasterOutputRack, loadSavedSignalChainState, saveSignalChainState, normalizeMasterConfig } from "./audioSignalChain.js";
import { clampA4Hz, scaleFreqToA4, loadSavedA4Hz } from "../core/pitchStabilizer.js";
import { PITCH_CLASSES_24 } from "../core/database.js";
import { computeHumanizedIqaStep } from "../core/rhythmTransport.js";

/** @typedef {"syrian"|"egyptian"|"turkish"|"iraqi"} OudTimbreProfile */

export const OUD_TIMBRE_PROFILES = Object.freeze(["syrian", "egyptian", "turkish", "iraqi"]);

/** @type {OudTimbreProfile} */
let activeTimbreProfile = "syrian";

const TIMBRE_PROFILES = {
  syrian: {
    school: "damascus",
    pluckPosMin: 0.118,
    pluckPosRange: 0.024,
    pluckPairOffset: 0.011,
    combDepth: 0.78,
    lpG: { bass: 0.28, mid: 0.33, high: 0.38 },
    smoothCoeff: { bass: 0.54, mid: 0.48, high: 0.42 },
    triWeight: { bass: 0.36, other: 0.26 },
    decayMult: 0.96,
    rishaLevel: 0.32,
    rishaScrapeLevel: 0.29,
    rishaBridgeLevel: 0.24,
    rishaFreqMult: 6.2,
    rishaFreqMin: 1500,
    rishaFreqMax: 2850,
    rishaQ: 1.35,
    dryGain: 0.48,
    wetGain: 0.62,
    highpassHz: 56,
    lowWarmthHz: 210,
    lowWarmthQ: 1.2,
    lowWarmthGain: 1.1,
    nasalHz: 920,
    nasalQ: 1.7,
    nasalGain: 3.2,
    harshTrimHz: 5200,
    irDurationSec: 0.155,
    sympatheticGain: 0.24,
    rashRateHz: 10.6,
    roomWet: 0.16,
    roomCutoffHz: 2600,
    roomDurSec: 1.15,
    roomDecayRate: 4.8
  },
  egyptian: {
    school: "cairo",
    pluckPosMin: 0.205,
    pluckPosRange: 0.035,
    pluckPairOffset: 0.015,
    combDepth: 0.62,
    lpG: { bass: 0.36, mid: 0.43, high: 0.49 },
    smoothCoeff: { bass: 0.65, mid: 0.58, high: 0.50 },
    triWeight: { bass: 0.48, other: 0.36 },
    decayMult: 1.12,
    rishaLevel: 0.24,
    rishaScrapeLevel: 0.20,
    rishaBridgeLevel: 0.19,
    rishaFreqMult: 4.8,
    rishaFreqMin: 1050,
    rishaFreqMax: 2150,
    rishaQ: 1.1,
    dryGain: 0.32,
    wetGain: 0.86,
    highpassHz: 48,
    lowWarmthHz: 205,
    lowWarmthQ: 1.05,
    lowWarmthGain: 3.2,
    nasalHz: 780,
    nasalQ: 1.2,
    nasalGain: 0.4,
    harshTrimHz: 4100,
    irDurationSec: 0.198,
    sympatheticGain: 0.34,
    rashRateHz: 9.2,
    roomWet: 0.26,
    roomCutoffHz: 1950,
    roomDurSec: 1.65,
    roomDecayRate: 3.2
  },
  turkish: {
    school: "istanbul",
    pluckPosMin: 0.134,
    pluckPosRange: 0.022,
    pluckPairOffset: 0.009,
    combDepth: 0.72,
    lpG: { bass: 0.22, mid: 0.27, high: 0.31 },
    smoothCoeff: { bass: 0.46, mid: 0.40, high: 0.34 },
    triWeight: { bass: 0.30, other: 0.22 },
    decayMult: 0.86,
    rishaLevel: 0.29,
    rishaScrapeLevel: 0.33,
    rishaBridgeLevel: 0.16,
    rishaFreqMult: 7.0,
    rishaFreqMin: 1750,
    rishaFreqMax: 3350,
    rishaQ: 1.5,
    dryGain: 0.56,
    wetGain: 0.54,
    highpassHz: 72,
    lowWarmthHz: 245,
    lowWarmthQ: 1.35,
    lowWarmthGain: 0.35,
    nasalHz: 1260,
    nasalQ: 1.45,
    nasalGain: 2.3,
    harshTrimHz: 6400,
    irDurationSec: 0.132,
    sympatheticGain: 0.18,
    rashRateHz: 12.2,
    roomWet: 0.14,
    roomCutoffHz: 3250,
    roomDurSec: 0.98,
    roomDecayRate: 5.4
  },
  iraqi: {
    school: "baghdad",
    pluckPosMin: 0.172,
    pluckPosRange: 0.030,
    pluckPairOffset: 0.013,
    combDepth: 0.68,
    lpG: { bass: 0.34, mid: 0.40, high: 0.45 },
    smoothCoeff: { bass: 0.62, mid: 0.55, high: 0.47 },
    triWeight: { bass: 0.46, other: 0.34 },
    decayMult: 1.22,
    rishaLevel: 0.20,
    rishaScrapeLevel: 0.16,
    rishaBridgeLevel: 0.22,
    rishaFreqMult: 4.5,
    rishaFreqMin: 980,
    rishaFreqMax: 2050,
    rishaQ: 1.05,
    dryGain: 0.36,
    wetGain: 0.84,
    highpassHz: 46,
    lowWarmthHz: 196,
    lowWarmthQ: 1.15,
    lowWarmthGain: 2.8,
    nasalHz: 680,
    nasalQ: 1.35,
    nasalGain: 1.6,
    harshTrimHz: 4350,
    irDurationSec: 0.212,
    sympatheticGain: 0.40,
    rashRateHz: 8.8,
    roomWet: 0.22,
    roomCutoffHz: 2150,
    roomDurSec: 1.52,
    roomDecayRate: 3.6
  }
};

/**
 * Normaliza qualquer entrada de perfil para uma das 4 escolas acústicas.
 * @param {string | null | undefined} profile
 * @returns {OudTimbreProfile}
 */
function normalizeTimbreProfile(profile) {
  if (profile === "egyptian" || profile === "turkish" || profile === "iraqi" || profile === "syrian") return profile;
  return "syrian";
}

/**
 * Mapeia a escola visual de luthieria do instrumento para o perfil acústico correspondente.
 * @param {string | null | undefined} tradition
 * @returns {OudTimbreProfile | null}
 */
export function mapTraditionToTimbreProfile(tradition) {
  const key = String(tradition || "").toLowerCase();
  if (key === "cairo") return "egyptian";
  if (key === "istanbul") return "turkish";
  if (key === "damascus") return "syrian";
  if (key === "baghdad" || key === "iraqi" || key === "iraq") return "iraqi";
  return null;
}

/**
 * Retorna uma cópia somente-leitura das especificações acústicas da escola solicitada.
 * @param {OudTimbreProfile} [profile=activeTimbreProfile]
 */
export function getOudTimbreProfileSpec(profile = activeTimbreProfile) {
  const norm = normalizeTimbreProfile(profile);
  const cfg = TIMBRE_PROFILES[norm];
  return {
    profile: norm,
    school: cfg.school,
    irDurationSec: cfg.irDurationSec,
    decayMult: cfg.decayMult,
    highpassHz: cfg.highpassHz,
    lowWarmthGain: cfg.lowWarmthGain,
    nasalHz: cfg.nasalHz,
    nasalGain: cfg.nasalGain,
    harshTrimHz: cfg.harshTrimHz,
    sympatheticGain: cfg.sympatheticGain,
    rashRateHz: cfg.rashRateHz,
    rishaScrapeLevel: cfg.rishaScrapeLevel,
    rishaBridgeLevel: cfg.rishaBridgeLevel
  };
}

const SYMPATHETIC_STORAGE_KEY = "oud_sympathetic_res_v1";
/** @type {boolean} */
let sympatheticResonanceEnabled = (() => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const saved = window.localStorage.getItem(SYMPATHETIC_STORAGE_KEY);
      if (saved === "0") return false;
      if (saved === "1") return true;
    }
  } catch {
    // Ignora
  }
  return true;
})();

/** @type {number[]} Frequências das cordas soltas ativas (em A4 = 440 Hz) */
let sympatheticOpenCoursesHz = [65.40639, 82.40689, 110.0, 146.83238, 195.99772, 261.62557];
/** @type {number} */
let rishaRoundRobinCursor = 0;
/** @type {(() => void)[]} */
let activeRashStoppers = [];

/** @type {AudioContext | null} */
let audioCtx = null;
/** @type {GainNode | null} */
let masterGain = null;
let masterSignalRack = null;
let masterSignalConfig = loadSavedSignalChainState().master;
/** @type {DynamicsCompressorNode | null} */
let masterLimiter = null;
/** @type {WaveShaperNode | null} */
let masterSoftClipper = null;
/** @type {GainNode | null} */
let oudBodyInput = null;
/** @type {AudioBuffer | null} */
let rishaThumpBuffer = null;
/** @type {AudioBuffer | null} */
let rishaScrapeBuffer = null;

/**
 * Referências do barramento de corpo para chavear instantaneamente entre Sírio (Damasco),
 * Egípcio (Cairo), Turco (Istambul) e Iraquiano (Bagdá · Ponte Flutuante).
 * @type {{
 *   input: GainNode,
 *   dryGain: GainNode,
 *   wetGain: GainNode,
 *   convolvers: Partial<Record<OudTimbreProfile, ConvolverNode>>,
 *   connectedConvolver: ConvolverNode,
 *   highpass: BiquadFilterNode,
 *   lowWarmth: BiquadFilterNode,
 *   nasalPresence: BiquadFilterNode,
 *   harshTrim: BiquadFilterNode
 * } | null}
 */
let bodyBusNodes = null;

/** @type {number | undefined} */
let idleSuspendTimer;
/** @type {number | undefined} */
let clockCheckTimerId;
/** @type {number | undefined} */
let deviceChangeDebounceTimer;
/** @type {boolean} */
let isMicSessionActive = false;
/** @type {boolean} */
let needsContextRebuild = false;
/** @type {boolean} */
let isRebuildingContext = false;
/** @type {number} */
let contextRebuildCount = 0;
/** @type {number} */
let lastUnlockTs = 0;
/** @type {number} */
let lastClockVerifiedTs = 0;
/** @type {number} */
let lastClockRecoveryTs = 0;
/** @type {boolean} */
let clockCheckPending = false;

/** @type {number} */
let sequenceGeneration = 0;
/** @type {number} */
let droneGeneration = 0;
/** @type {number} */
let iqaSessionToken = 0;

/** @type {number[]} */
let sequenceTimers = [];
/** @type {number[]} */
let strumTimers = [];
/** @type {number} */
let strumGeneration = 0;
/** @type {Set<() => void>} */
const activeSlideStoppers = new Set();
/** @type {number | null} */
let iqaIntervalId = null;
/** @type {Set<number>} */
const iqaBeatTimers = new Set();

/** @type {{ osc1: OscillatorNode, osc2: OscillatorNode, filter: BiquadFilterNode, gain: GainNode } | null} */
let droneNodes = null;
/** @type {number} */
let lastDroneRootQ = 0;

/**
 * @param {AudioNode | null | undefined} node
 */
function safeDisconnectNode(node) {
  if (!node) return;
  try {
    node.disconnect();
  } catch {
    // Ignora nós já desconectados
  }
}

function clearClockWatchdog() {
  if (clockCheckTimerId !== undefined) {
    if (typeof window !== "undefined") window.clearTimeout(clockCheckTimerId);
    clockCheckTimerId = undefined;
  }
  clockCheckPending = false;
}

function hasActiveContinuousAudio() {
  return Boolean(
    isMicSessionActive ||
    droneNodes !== null ||
    iqaIntervalId !== null ||
    sequenceTimers.length > 0 ||
    activeRashStoppers.length > 0 ||
    activeSlideStoppers.size > 0
  );
}

/**
 * Limpa metadados e estado da MediaSession para impedir exibição de player
 * na tela de bloqueio e na Central de Controle do iOS.
 */
function clearMediaSession() {
  try {
    if (typeof navigator !== "undefined" && "mediaSession" in navigator && navigator.mediaSession) {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = "none";
    }
  } catch {
    // Navegadores sem MediaSession ignoram com segurança
  }
}

/**
 * Configura a sessão de áudio do iOS (WebKit AudioSession API):
 * - "play-and-record" quando o microfone estiver ativo
 * - "playback" durante a reprodução em primeiro plano (habilita A2DP em AirPods e contorna o silencioso)
 * - "ambient" em repouso/segundo plano (evita sequestro do player da tela de bloqueio)
 *
 * @param {"playback"|"play-and-record"|"ambient"} [overrideType]
 */
function configureIosAudioSession(overrideType) {
  try {
    const navAny = /** @type {any} */ (navigator);
    if (!navAny || !navAny.audioSession) return;
    const desiredType = overrideType || (isMicSessionActive ? "play-and-record" : "playback");
    if (navAny.audioSession.type !== desiredType) {
      navAny.audioSession.type = desiredType;
    }
  } catch {
    // Navegadores sem AudioSession API ignoram com segurança
  }
}

/**
 * Libera a sessão de áudio quando o app vai para segundo plano ou a tela é bloqueada,
 * impedindo que o iOS exiba controles de mídia na tela de bloqueio.
 */
function releaseAudioSessionForBackground() {
  if (typeof window !== "undefined") {
    window.clearTimeout(idleSuspendTimer);
  }
  idleSuspendTimer = undefined;
  clearClockWatchdog();
  clearMediaSession();

  if (!isMicSessionActive) {
    configureIosAudioSession("ambient");
  }

  if (audioCtx && audioCtx.state === "running") {
    audioCtx.suspend().catch(() => {});
  }
}

/**
 * Agenda suspensão silenciosa do AudioContext após 5 s de inatividade
 * (quando Drone, Iqa', microfone, sequências, Rash e Zahfa estiverem parados),
 * economizando bateria e evitando player fantasma na tela de bloqueio.
 */
function scheduleIdleSuspend() {
  if (typeof window === "undefined") return;
  window.clearTimeout(idleSuspendTimer);
  idleSuspendTimer = undefined;
  if (hasActiveContinuousAudio()) return;

  idleSuspendTimer = window.setTimeout(() => {
    idleSuspendTimer = undefined;
    if (hasActiveContinuousAudio()) return;
    clearMediaSession();
    configureIosAudioSession("ambient");
    if (audioCtx && audioCtx.state === "running") {
      audioCtx.suspend().catch(() => {});
    }
  }, 5000);
}

/**
 * Sinaliza ao motor de áudio quando o microfone/afinador está ativo no iOS,
 * alternando entre "play-and-record" e "playback" e marcando o AudioContext
 * para reconstrução ao retornar de HFP para A2DP (AirPods/Bluetooth).
 *
 * @param {boolean} active
 */
export function setMicSessionActive(active) {
  const prevActive = isMicSessionActive;
  isMicSessionActive = Boolean(active);

  if (isMicSessionActive) {
    window.clearTimeout(idleSuspendTimer);
  } else if (prevActive && audioCtx) {
    needsContextRebuild = true;
  }

  configureIosAudioSession();
  clearMediaSession();
}

/**
 * Sintetiza uma Impulse Response (IR) modal de caixa acústica de Oud
 * calibrada para o perfil "syrian" (seca e anasalada) ou "egyptian" (redonda e encorpada).
 *
 * @param {AudioContext} ctx
 * @param {OudTimbreProfile} profile
 * @returns {AudioBuffer}
 */
function createAcousticOudBodyIR(ctx, profile) {
  const normProfile = normalizeTimbreProfile(profile);
  const sampleRate = ctx.sampleRate || 44100;
  const cfg = TIMBRE_PROFILES[normProfile] || TIMBRE_PROFILES.syrian;
  const isSyrian = normProfile === "syrian";
  const isTurkish = normProfile === "turkish";
  const isIraqi = normProfile === "iraqi";
  const durationSec = cfg.irDurationSec;
  const length = Math.floor(sampleRate * durationSec);
  const irBuffer = ctx.createBuffer(1, length, sampleRate);
  const data = irBuffer.getChannelData(0);

  data[0] = isTurkish ? 0.48 : (isSyrian ? 0.44 : (isIraqi ? 0.38 : 0.34));
  data[1] = isTurkish ? 0.20 : (isSyrian ? 0.22 : (isIraqi ? 0.24 : 0.25));
  data[2] = isTurkish ? 0.06 : (isSyrian ? 0.08 : (isIraqi ? 0.11 : 0.13));

  const modes = isIraqi
    ? [
        { freq: 96,   decay: 0.122, amp: 0.34, phase: 0.30 },
        { freq: 118,  decay: 0.106, amp: 0.28, phase: 1.55 },
        { freq: 198,  decay: 0.134, amp: 0.46, phase: 0.75 },
        { freq: 252,  decay: 0.122, amp: 0.42, phase: 2.25 },
        { freq: 332,  decay: 0.108, amp: 0.38, phase: 3.65 },
        { freq: 432,  decay: 0.096, amp: 0.40, phase: 1.05 },
        { freq: 548,  decay: 0.086, amp: 0.42, phase: 4.30 },
        { freq: 690,  decay: 0.075, amp: 0.34, phase: 2.60 },
        { freq: 865,  decay: 0.064, amp: 0.26, phase: 0.95 },
        { freq: 1085, decay: 0.054, amp: 0.20, phase: 4.95 },
        { freq: 1360, decay: 0.045, amp: 0.15, phase: 1.80 },
        { freq: 1710, decay: 0.037, amp: 0.11, phase: 3.15 },
        { freq: 2150, decay: 0.029, amp: 0.07, phase: 0.45 },
        { freq: 2680, decay: 0.023, amp: 0.05, phase: 2.40 },
        { freq: 3320, decay: 0.017, amp: 0.03, phase: 4.05 }
      ]
    : (isTurkish
    ? [
        { freq: 118,  decay: 0.048, amp: 0.15, phase: 0.35 },
        { freq: 146,  decay: 0.045, amp: 0.14, phase: 1.70 },
        { freq: 236,  decay: 0.062, amp: 0.27, phase: 0.85 },
        { freq: 304,  decay: 0.058, amp: 0.30, phase: 2.30 },
        { freq: 398,  decay: 0.054, amp: 0.31, phase: 3.95 },
        { freq: 520,  decay: 0.051, amp: 0.36, phase: 1.25 },
        { freq: 655,  decay: 0.047, amp: 0.42, phase: 4.40 },
        { freq: 830,  decay: 0.043, amp: 0.44, phase: 2.60 },
        { freq: 1060, decay: 0.039, amp: 0.47, phase: 1.05 },
        { freq: 1340, decay: 0.035, amp: 0.43, phase: 5.00 },
        { freq: 1690, decay: 0.031, amp: 0.35, phase: 2.15 },
        { freq: 2150, decay: 0.026, amp: 0.26, phase: 3.45 },
        { freq: 2740, decay: 0.021, amp: 0.19, phase: 0.55 },
        { freq: 3420, decay: 0.017, amp: 0.13, phase: 2.75 },
        { freq: 4220, decay: 0.013, amp: 0.08, phase: 4.35 }
      ]
    : (isSyrian
      ? [
          { freq: 102,  decay: 0.068, amp: 0.21, phase: 0.20 },
          { freq: 122,  decay: 0.058, amp: 0.16, phase: 1.45 },
          { freq: 205,  decay: 0.082, amp: 0.30, phase: 0.65 },
          { freq: 262,  decay: 0.078, amp: 0.31, phase: 2.10 },
          { freq: 345,  decay: 0.070, amp: 0.28, phase: 3.80 },
          { freq: 448,  decay: 0.066, amp: 0.34, phase: 1.15 },
          { freq: 560,  decay: 0.062, amp: 0.44, phase: 4.50 },
          { freq: 710,  decay: 0.058, amp: 0.42, phase: 2.75 },
          { freq: 910,  decay: 0.054, amp: 0.46, phase: 0.90 },
          { freq: 1140, decay: 0.048, amp: 0.38, phase: 5.10 },
          { freq: 1420, decay: 0.041, amp: 0.28, phase: 1.95 },
          { freq: 1780, decay: 0.034, amp: 0.20, phase: 3.30 },
          { freq: 2240, decay: 0.027, amp: 0.13, phase: 0.40 },
          { freq: 2820, decay: 0.021, amp: 0.08, phase: 2.55 },
          { freq: 3520, decay: 0.015, amp: 0.05, phase: 4.20 }
        ]
      : [
          { freq: 94,   decay: 0.110, amp: 0.36, phase: 0.20 },
          { freq: 112,  decay: 0.095, amp: 0.26, phase: 1.45 },
          { freq: 192,  decay: 0.128, amp: 0.48, phase: 0.65 },
          { freq: 238,  decay: 0.118, amp: 0.45, phase: 2.10 },
          { freq: 312,  decay: 0.102, amp: 0.34, phase: 3.80 },
          { freq: 408,  decay: 0.090, amp: 0.34, phase: 1.15 },
          { freq: 525,  decay: 0.078, amp: 0.33, phase: 4.50 },
          { freq: 660,  decay: 0.068, amp: 0.25, phase: 2.75 },
          { freq: 825,  decay: 0.058, amp: 0.20, phase: 0.90 },
          { freq: 1030, decay: 0.050, amp: 0.17, phase: 5.10 },
          { freq: 1290, decay: 0.042, amp: 0.13, phase: 1.95 },
          { freq: 1610, decay: 0.035, amp: 0.10, phase: 3.30 },
          { freq: 2020, decay: 0.028, amp: 0.07, phase: 0.40 },
          { freq: 2560, decay: 0.022, amp: 0.04, phase: 2.55 },
          { freq: 3200, decay: 0.016, amp: 0.03, phase: 4.20 }
        ]));

  let seed = isIraqi ? 582113 : (isTurkish ? 419431 : (isSyrian ? 133791 : 271828));
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 1073741823.5) - 1;
  };

  let woodNoiseLP = 0;
  const twoPi = Math.PI * 2;
  const noiseAlpha = isTurkish ? 0.32 : (isSyrian ? 0.26 : (isIraqi ? 0.21 : 0.18));
  const noiseLevel = isTurkish ? 0.055 : (isSyrian ? 0.065 : (isIraqi ? 0.078 : 0.090));
  const noiseDecay = isTurkish ? 0.017 : (isSyrian ? 0.022 : (isIraqi ? 0.029 : 0.032));

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    let sum = data[i];

    for (let m = 0; m < modes.length; m++) {
      const mode = modes[m];
      const env = Math.exp(-t / mode.decay);
      // Ganho modal independente de sampleRate (pico DFT ≈ 0.5 * A * decay * sampleRate)
      const modalSampleAmp = (mode.amp * 1.15) / (0.5 * mode.decay * sampleRate);
      sum += modalSampleAmp * env * Math.sin(twoPi * mode.freq * t + mode.phase);
    }

    const rawN = nextRand();
    woodNoiseLP = woodNoiseLP * (1 - noiseAlpha) + rawN * noiseAlpha;
    const noiseNorm = 1 / Math.sqrt(Math.max(1, noiseDecay * sampleRate * 0.5));
    sum += woodNoiseLP * noiseLevel * noiseNorm * Math.exp(-t / noiseDecay);

    data[i] = sum;
  }

  // Suavização da cauda final (12%) + remoção de DC offset
  const tailFade = Math.max(32, Math.floor(length * 0.12));
  const tailStart = length - tailFade;
  let dcSum = 0;
  for (let i = 0; i < length; i++) {
    if (i >= tailStart) {
      const r = (length - i) / tailFade;
      data[i] *= r * r;
    }
    dcSum += data[i];
  }
  const dcMean = dcSum / length;
  let sumSq = 0;
  for (let i = 0; i < length; i++) {
    data[i] -= dcMean;
    sumSq += data[i] * data[i];
  }
  const l2Norm = Math.sqrt(sumSq);

  // Limita ganho espectral máximo nos modos (evita picos de +30 dB no ConvolverNode)
  let maxSpecMag = 0;
  const probeFreqs = modes.map(m => m.freq).concat([80, 160, 320, 640, 1280, 2560, 4000]);
  for (let p = 0; p < probeFreqs.length; p++) {
    const w = (twoPi * probeFreqs[p]) / sampleRate;
    let re = 0;
    let im = 0;
    for (let i = 0; i < length; i++) {
      const s = data[i];
      re += s * Math.cos(w * i);
      im -= s * Math.sin(w * i);
    }
    const mag = Math.hypot(re, im);
    if (mag > maxSpecMag) maxSpecMag = mag;
  }

  const targetPeak = isTurkish ? 1.20 : (isSyrian ? 1.24 : (isIraqi ? 1.26 : 1.28));
  const scaleByPeak = maxSpecMag > 1e-6 ? targetPeak / maxSpecMag : 1;
  const scaleByL2 = l2Norm > 1e-6 ? 0.92 / l2Norm : 1;
  const normGain = Math.min(scaleByPeak, scaleByL2);
  for (let i = 0; i < length; i++) {
    data[i] *= normGain;
  }

  return irBuffer;
}

/**
 * Aplica os parâmetros de EQ, ganho seco/molhado e Convolver ativo no barramento do Oud.
 */
function applyTimbreProfileToBodyBus() {
  if (!audioCtx || !bodyBusNodes) return;
  const cfg = TIMBRE_PROFILES[activeTimbreProfile] || TIMBRE_PROFILES.syrian;
  const now = audioCtx.currentTime;

  bodyBusNodes.dryGain.gain.setTargetAtTime(cfg.dryGain, now, 0.02);
  bodyBusNodes.wetGain.gain.setTargetAtTime(cfg.wetGain, now, 0.02);

  bodyBusNodes.highpass.frequency.setTargetAtTime(cfg.highpassHz, now, 0.02);
  bodyBusNodes.lowWarmth.frequency.setTargetAtTime(cfg.lowWarmthHz, now, 0.02);
  bodyBusNodes.lowWarmth.Q.setTargetAtTime(cfg.lowWarmthQ, now, 0.02);
  bodyBusNodes.lowWarmth.gain.setTargetAtTime(cfg.lowWarmthGain, now, 0.02);

  bodyBusNodes.nasalPresence.frequency.setTargetAtTime(cfg.nasalHz, now, 0.02);
  bodyBusNodes.nasalPresence.Q.setTargetAtTime(cfg.nasalQ, now, 0.02);
  bodyBusNodes.nasalPresence.gain.setTargetAtTime(cfg.nasalGain, now, 0.02);

  bodyBusNodes.harshTrim.frequency.setTargetAtTime(cfg.harshTrimHz, now, 0.02);

  const desiredConvolver = getOrCreateBodyConvolver(audioCtx, bodyBusNodes, activeTimbreProfile);

  if (desiredConvolver && bodyBusNodes.connectedConvolver !== desiredConvolver) {
    try {
      bodyBusNodes.input.disconnect(bodyBusNodes.connectedConvolver);
    } catch {
      // Ignora
    }
    bodyBusNodes.input.connect(desiredConvolver);
    bodyBusNodes.connectedConvolver = desiredConvolver;
  }
}

/**
 * Define o caráter sonoro do Oud:
 * - "syrian" (Damasco: seco, anasalado e articulado)
 * - "egyptian" (Cairo: redondo, quente e encorpado)
 * - "turkish" (Istambul: brilhante, compacto e cristalino)
 * - "iraqi" (Bagdá: ponte flutuante, íntimo, aveludado e sustentado)
 * @param {OudTimbreProfile} profile
 * @returns {OudTimbreProfile}
 */
export function setOudTimbreProfile(profile) {
  activeTimbreProfile = normalizeTimbreProfile(profile);
  applyTimbreProfileToBodyBus();
  syncRoomReverbToProfile();
  return activeTimbreProfile;
}

/**
 * Retorna o caráter sonoro ativo ("syrian" | "egyptian" | "turkish" | "iraqi").
 * @returns {OudTimbreProfile}
 */
export function getOudTimbreProfile() {
  return activeTimbreProfile;
}

/**
 * Monta o barramento acústico do Oud com 2 ConvolverNodes pré-carregados (Sírio & Egípcio)
 * + rota seca + EQ paramétrico de tampo.
 * @param {AudioContext} ctx
 * @param {AudioNode} dest
 * @returns {GainNode}
 */

let roomReverbBus = null;

function buildProceduralRoomIR(ctx, durationSec, decayRate, dampingHz) {
  const sr = ctx.sampleRate || 44100;
  const length = Math.max(1, Math.floor(sr * durationSec));
  const impulse = ctx.createBuffer(2, length, sr);
  const alpha = Math.min(0.95, Math.max(0.05, 1 - Math.exp((-2 * Math.PI * dampingHz) / sr)));
  const fadeInLen = Math.max(16, Math.floor(sr * 0.004));
  const fadeOutLen = Math.max(32, Math.floor(sr * 0.025));

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    const preDelaySamples = Math.min(length - 1, Math.floor(sr * (0.012 + ch * 0.004)));
    let dcSum = 0;
    let activeCount = 0;
    for (let i = preDelaySamples; i < length; i++) {
      const local = i - preDelaySamples;
      const t = local / sr;
      const env = Math.exp(-decayRate * t);
      const fadeIn = local < fadeInLen ? local / fadeInLen : 1;
      const rem = length - i;
      const fadeOut = rem < fadeOutLen ? rem / fadeOutLen : 1;
      const white = (Math.random() * 2 - 1) * (ch === 0 ? 1 : 0.96);
      lp += alpha * (white - lp);
      const val = lp * env * fadeIn * fadeOut;
      data[i] = val;
      dcSum += val;
      activeCount++;
    }
    const dcMean = activeCount > 0 ? dcSum / activeCount : 0;
    let sumSq = 0;
    for (let i = preDelaySamples; i < length; i++) {
      data[i] -= dcMean;
      sumSq += data[i] * data[i];
    }
    const l2 = Math.sqrt(sumSq);
    const norm = l2 > 1e-6 ? 0.85 / l2 : 0;
    for (let i = preDelaySamples; i < length; i++) {
      data[i] *= norm;
    }
  }
  return impulse;
}

function getEffectiveRoomWetGain() {
  const cfg = TIMBRE_PROFILES[activeTimbreProfile] || TIMBRE_PROFILES.syrian;
  return Math.max(0.0001, cfg.roomWet * studioRoomMixGain);
}

function createProceduralRoomBus(ctx, masterNode, limiterNode) {
  const now = ctx.currentTime;
  const cfg = TIMBRE_PROFILES[activeTimbreProfile] || TIMBRE_PROFILES.syrian;

  const convolver = ctx.createConvolver();
  convolver.normalize = false;
  convolver.buffer = buildProceduralRoomIR(
    ctx,
    cfg.roomDurSec,
    cfg.roomDecayRate,
    cfg.roomCutoffHz + 200
  );

  const toneFilter = ctx.createBiquadFilter();
  toneFilter.type = "lowpass";
  toneFilter.frequency.setValueAtTime(cfg.roomCutoffHz, now);
  toneFilter.Q.setValueAtTime(0.7, now);

  const wetGain = ctx.createGain();
  wetGain.gain.setValueAtTime(getEffectiveRoomWetGain(), now);

  masterNode.connect(convolver);
  convolver.connect(toneFilter);
  toneFilter.connect(wetGain);
  wetGain.connect(limiterNode);

  return { convolver, toneFilter, wetGain };
}

function syncRoomReverbToProfile() {
  if (!audioCtx || !roomReverbBus) return;
  const now = audioCtx.currentTime;
  const cfg = TIMBRE_PROFILES[activeTimbreProfile] || TIMBRE_PROFILES.syrian;
  roomReverbBus.wetGain.gain.setTargetAtTime(getEffectiveRoomWetGain(), now, 0.04);
  roomReverbBus.toneFilter.frequency.setTargetAtTime(cfg.roomCutoffHz, now, 0.04);
}

/**
 * Instancia e conecta o ConvolverNode de uma escola acústica apenas na 1ª vez que ela for usada.
 * @param {AudioContext} ctx
 * @param {NonNullable<typeof bodyBusNodes>} bus
 * @param {OudTimbreProfile} profile
 * @returns {ConvolverNode}
 */
function getOrCreateBodyConvolver(ctx, bus, profile) {
  const norm = normalizeTimbreProfile(profile);
  const existing = bus.convolvers[norm];
  if (existing) return existing;
  const conv = ctx.createConvolver();
  conv.normalize = false;
  conv.buffer = createAcousticOudBodyIR(ctx, norm);
  conv.connect(bus.wetGain);
  bus.convolvers[norm] = conv;
  return conv;
}

function createOudAcousticBodyBus(ctx, dest) {
  const cfg = TIMBRE_PROFILES[activeTimbreProfile] || TIMBRE_PROFILES.syrian;
  const now = ctx.currentTime;

  const input = ctx.createGain();
  input.gain.setValueAtTime(studioOudMixGain, now);

  const busOut = ctx.createGain();
  busOut.gain.setValueAtTime(1.02, now);

  const highpass = ctx.createBiquadFilter();
  highpass.type = "highpass";
  highpass.frequency.setValueAtTime(cfg.highpassHz, now);
  highpass.Q.setValueAtTime(0.7, now);

  const lowWarmth = ctx.createBiquadFilter();
  lowWarmth.type = "peaking";
  lowWarmth.frequency.setValueAtTime(cfg.lowWarmthHz, now);
  lowWarmth.Q.setValueAtTime(cfg.lowWarmthQ, now);
  lowWarmth.gain.setValueAtTime(cfg.lowWarmthGain, now);

  const nasalPresence = ctx.createBiquadFilter();
  nasalPresence.type = "peaking";
  nasalPresence.frequency.setValueAtTime(cfg.nasalHz, now);
  nasalPresence.Q.setValueAtTime(cfg.nasalQ, now);
  nasalPresence.gain.setValueAtTime(cfg.nasalGain, now);

  const harshTrim = ctx.createBiquadFilter();
  harshTrim.type = "lowpass";
  harshTrim.frequency.setValueAtTime(cfg.harshTrimHz, now);
  harshTrim.Q.setValueAtTime(0.65, now);

  busOut.connect(highpass);
  highpass.connect(lowWarmth);
  lowWarmth.connect(nasalPresence);
  nasalPresence.connect(harshTrim);
  harshTrim.connect(dest);

  const dryGain = ctx.createGain();
  dryGain.gain.setValueAtTime(cfg.dryGain, now);
  input.connect(dryGain);
  dryGain.connect(busOut);

  const wetGain = ctx.createGain();
  wetGain.gain.setValueAtTime(cfg.wetGain, now);
  wetGain.connect(busOut);

  /** @type {Partial<Record<OudTimbreProfile, ConvolverNode>>} */
  const convolvers = {};
  const initialProfile = normalizeTimbreProfile(activeTimbreProfile);
  const initialConvolver = ctx.createConvolver();
  initialConvolver.normalize = false;
  initialConvolver.buffer = createAcousticOudBodyIR(ctx, initialProfile);
  initialConvolver.connect(wetGain);
  convolvers[initialProfile] = initialConvolver;
  input.connect(initialConvolver);

  bodyBusNodes = {
    input,
    dryGain,
    wetGain,
    convolvers,
    connectedConvolver: initialConvolver,
    highpass,
    lowWarmth,
    nasalPresence,
    harshTrim
  };

  return input;
}

/**
 * Pré-gera a camada de estalo de cavalete e tampo da risha (~17 ms).
 * @param {AudioContext} ctx
 * @returns {AudioBuffer}
 */
function createRishaThumpBuffer(ctx) {
  const sampleRate = ctx.sampleRate || 44100;
  const len = Math.max(256, Math.floor(sampleRate * 0.017));
  const buf = ctx.createBuffer(1, len, sampleRate);
  const data = buf.getChannelData(0);

  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sampleRate;
    const norm = i / len;
    const white = Math.random() * 2 - 1;
    const crisp = white - 0.25 * prev;
    prev = white;
    const click = crisp * Math.pow(1 - norm, 3.0);
    const bridgeTap = Math.sin(2 * Math.PI * 290 * t) * Math.exp(-t / 0.0042) * 0.28;
    const woodKnock = Math.sin(2 * Math.PI * 640 * t) * Math.exp(-t / 0.0024) * 0.14;
    data[i] = click * 0.72 + bridgeTap + woodKnock;
  }

  return buf;
}

/**
 * Pré-gera a camada orgânica de raspe/flexão da palheta (risha) na corda (~21 ms),
 * capturando o atrito inicial da ponta de chifre/celuloide antes do desprendimento.
 * @param {AudioContext} ctx
 * @returns {AudioBuffer}
 */
function createRishaScrapeBuffer(ctx) {
  const sampleRate = ctx.sampleRate || 44100;
  const len = Math.max(256, Math.floor(sampleRate * 0.021));
  const buf = ctx.createBuffer(1, len, sampleRate);
  const data = buf.getChannelData(0);

  let prev1 = 0;
  let prev2 = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sampleRate;
    const norm = i / len;
    const white = Math.random() * 2 - 1;
    const hp = white - 0.52 * prev1 + 0.18 * prev2;
    prev2 = prev1;
    prev1 = white;
    const attackRise = Math.min(1, t / 0.0022);
    const releaseEnv = Math.pow(1 - norm, 2.4);
    const windRidges = 0.85 + 0.15 * Math.sin(2 * Math.PI * 1120 * t);
    data[i] = hp * attackRise * releaseEnv * windRidges * 0.86;
  }

  return buf;
}

/**
 * Cria o AudioContext com latencyHint "playback" (mais estável para fones Bluetooth / AirPods A2DP).
 * @returns {AudioContext | null}
 */
function createAudioContextSafe() {
  const AudioCtxCtor = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
  if (!AudioCtxCtor) return null;

  try {
    return new AudioCtxCtor({ latencyHint: "playback" });
  } catch {
    return new AudioCtxCtor();
  }
}

/**
 * Reconstrói o AudioContext e o barramento do Oud na rota de áudio atual
 * (recupera de troca de fones Bluetooth/AirPods, estado "interrupted" ou relógio congelado no iOS).
 * @returns {AudioContext | null}
 */
function teardownAudioGraphReferences() {
  try { masterSignalRack?.disconnect(); } catch {}
  masterSignalRack = null;
  safeDisconnectNode(masterGain);
  safeDisconnectNode(masterLimiter);
  safeDisconnectNode(oudBodyInput);
  if (bodyBusNodes) {
    safeDisconnectNode(bodyBusNodes.input);
    safeDisconnectNode(bodyBusNodes.dryGain);
    safeDisconnectNode(bodyBusNodes.wetGain);
    Object.values(bodyBusNodes.convolvers || {}).forEach((conv) => {
      safeDisconnectNode(conv);
    });
    safeDisconnectNode(bodyBusNodes.highpass);
    safeDisconnectNode(bodyBusNodes.lowWarmth);
    safeDisconnectNode(bodyBusNodes.nasalPresence);
    safeDisconnectNode(bodyBusNodes.harshTrim);
  }
  if (roomReverbBus) {
    safeDisconnectNode(roomReverbBus.sendGain);
    safeDisconnectNode(roomReverbBus.convolver);
    safeDisconnectNode(roomReverbBus.wetGain);
  }
  masterGain = null;
  safeDisconnectNode(masterSoftClipper);
  masterLimiter = null;
  masterSoftClipper = null;
  oudBodyInput = null;
  bodyBusNodes = null;
  roomReverbBus = null;
  rishaThumpBuffer = null;
  rishaScrapeBuffer = null;
}

function rebuildAudioContext() {
  if (isRebuildingContext) return audioCtx;
  isRebuildingContext = true;
  clearClockWatchdog();

  try {
    const wasDroneActive = droneNodes !== null;
    const savedRootQ = lastDroneRootQ;

    if (droneNodes) {
      const oldDrone = droneNodes;
      droneNodes = null;
      droneGeneration += 1;
      try {
        oldDrone.osc1.stop();
        oldDrone.osc2.stop();
      } catch {
        // Ignora
      }
      safeDisconnectNode(oldDrone.osc1);
      safeDisconnectNode(oldDrone.osc2);
      safeDisconnectNode(oldDrone.filter);
      safeDisconnectNode(oldDrone.gain);
    }

    if (activeSlideStoppers.size) {
      const stoppers = Array.from(activeSlideStoppers);
      activeSlideStoppers.clear();
      stoppers.forEach((fn) => {
        try { fn(); } catch { /* Ignora */ }
      });
    }

    const oldCtx = audioCtx;
    audioCtx = null;
    teardownAudioGraphReferences();
    needsContextRebuild = false;

    if (oldCtx) {
      contextRebuildCount += 1;
      try {
        oldCtx.close().catch(() => {});
      } catch {
        // Ignora
      }
    }

    const freshCtx = ensureAudioContext();
    if (wasDroneActive && freshCtx) {
      startDroneNodes(savedRootQ);
    }
    return freshCtx;
  } finally {
    isRebuildingContext = false;
  }
}

/**
 * Garante que o AudioContext, o barramento master estéreo e a caixa convoluída do Oud existam.
 * @returns {AudioContext | null}
 */
function createTransparentMasterSoftClipCurve(samples = 2048) {
  const curve = new Float32Array(samples);
  const kneeStart = 0.72;
  const headroom = 0.16; // Teto assintótico em 0.88 (-1.1 dBFS, seguro para fones e Bluetooth A2DP)
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / (samples - 1) - 1;
    const ax = Math.abs(x);
    if (ax <= kneeStart) {
      curve[i] = x;
    } else {
      curve[i] = Math.sign(x) * (kneeStart + headroom * Math.tanh((ax - kneeStart) / headroom));
    }
  }
  return curve;
}

function ensureAudioContext() {
  if (typeof window === "undefined") return null;

  configureIosAudioSession();

  if (audioCtx && /** @type {string} */ (audioCtx.state) === "closed") {
    audioCtx = null;
    teardownAudioGraphReferences();
  }

  if (!audioCtx) {
    const ctx = createAudioContextSafe();
    if (!ctx) return null;
    audioCtx = ctx;

    ctx.addEventListener("statechange", () => {
      if (ctx !== audioCtx) return;
      const st = /** @type {string} */ (ctx.state);
      if (st === "interrupted") {
        needsContextRebuild = true;
      }
    });

    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.72, ctx.currentTime);
    try {
      // Upmix explícito para estéreo (formato nativo de Bluetooth A2DP / AirPods)
      masterGain.channelCount = 2;
      masterGain.channelCountMode = "explicit";
      masterGain.channelInterpretation = "speakers";
    } catch {
      // Ignora em implementações restritas
    }

    const limiter = ctx.createDynamicsCompressor();
    masterLimiter = limiter;
    // Compressor musical lento (15 ms attack) para polifonia sem modular semiciclos da onda
    limiter.threshold.setValueAtTime(-10, ctx.currentTime);
    limiter.knee.setValueAtTime(14, ctx.currentTime);
    limiter.ratio.setValueAtTime(2.8, ctx.currentTime);
    limiter.attack.setValueAtTime(0.015, ctx.currentTime);
    limiter.release.setValueAtTime(0.18, ctx.currentTime);

    const softClipper = ctx.createWaveShaper();
    masterSoftClipper = softClipper;
    softClipper.curve = createTransparentMasterSoftClipCurve();
    softClipper.oversample = "2x";

    masterSignalRack = createMasterOutputRack(ctx, masterSignalConfig, { includeRoom: false, includeLimiter: false });
    masterGain.connect(masterSignalRack.input);
    masterSignalRack.output.connect(limiter);
    roomReverbBus = createProceduralRoomBus(ctx, masterGain, limiter);
    limiter.connect(softClipper);
    softClipper.connect(ctx.destination);

    oudBodyInput = createOudAcousticBodyBus(ctx, masterGain);
    rishaThumpBuffer = createRishaThumpBuffer(ctx);
    rishaScrapeBuffer = createRishaScrapeBuffer(ctx);
  }

  return audioCtx;
}

/**
 * Watchdog para bug clássico do iOS WebKit com AirPods/Bluetooth:
 * o AudioContext relata state === "running", mas currentTime congela em 0 ou no instante da troca de rota.
 * Se detectado em primeiro plano, reconstrói o contexto na rota ativa e reexecuta a nota.
 *
 * @param {AudioContext} ctx
 * @param {(ctx: AudioContext, masterDest: AudioNode, bodyDest: AudioNode) => void} retryFn
 */
function verifyAudioClockProgress(ctx, retryFn) {
  if (typeof window === "undefined") return;
  const nowPerf = performance.now();
  if (clockCheckPending || isRebuildingContext || nowPerf - lastClockVerifiedTs < 1500) return;

  clockCheckPending = true;
  const t0 = ctx.currentTime;

  clockCheckTimerId = window.setTimeout(() => {
    clockCheckTimerId = undefined;
    clockCheckPending = false;
    if (ctx !== audioCtx || ctx.state !== "running") return;
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;

    if (ctx.currentTime > t0 + 0.001) {
      lastClockVerifiedTs = performance.now();
      return;
    }

    const recoveryPerf = performance.now();
    if (recoveryPerf - lastClockRecoveryTs < 2000) return;
    lastClockRecoveryTs = recoveryPerf;

    const rebuilt = rebuildAudioContext();
    if (!rebuilt) return;
    rebuilt.resume()
      .then(() => {
        if (audioCtx === rebuilt && masterGain && oudBodyInput) {
          retryFn(rebuilt, masterGain, oudBodyInput);
        }
      })
      .catch(() => {});
  }, 220);
}

/**
 * Executa o desbloqueio síncrono via Web Audio puro + AudioSession API
 * (sem elemento HTML5 audio, evitando qualquer player na tela de bloqueio).
 */
export function unlockAudioEngine() {
  const nowPerf = performance.now();
  const ctxNeedsKick = !audioCtx || needsContextRebuild || audioCtx.state !== "running";

  // Evita disparos triplos (pointerup + touchend + click) no mesmo toque quando já está saudável
  if (!ctxNeedsKick && nowPerf - lastUnlockTs < 140) {
    scheduleIdleSuspend();
    return;
  }
  lastUnlockTs = nowPerf;

  window.clearTimeout(idleSuspendTimer);
  configureIosAudioSession();
  clearMediaSession();

  const ctx = needsContextRebuild ? rebuildAudioContext() : ensureAudioContext();
  if (!ctx) return;

  if (ctx.state !== "running") {
    ctx.resume().catch(() => {
      // Ignora fora de gesto válido
    });
  }

  try {
    const silentBuf = ctx.createBuffer(2, 1, ctx.sampleRate || 44100);
    const src = ctx.createBufferSource();
    src.buffer = silentBuf;
    src.connect(ctx.destination);
    src.start(0);
  } catch {
    // Ignora
  }

  scheduleIdleSuspend();
}

/**
 * Garante que o contexto esteja rodando na rota ativa antes de agendar a síntese.
 * @param {(ctx: AudioContext, masterDest: AudioNode, bodyDest: AudioNode) => void} fn
 */
function withReadyAudio(fn) {
  if (typeof document !== "undefined" && document.visibilityState === "hidden") {
    return;
  }

  window.clearTimeout(idleSuspendTimer);
  configureIosAudioSession();
  clearMediaSession();

  if (needsContextRebuild) {
    rebuildAudioContext();
  }

  const ctx = ensureAudioContext();
  if (!ctx || !masterGain || !oudBodyInput) return;

  if (ctx.state === "running") {
    fn(ctx, masterGain, oudBodyInput);
    verifyAudioClockProgress(ctx, fn);
    scheduleIdleSuspend();
    return;
  }

  unlockAudioEngine();
  const activeCtx = audioCtx;
  if (!activeCtx) return;

  activeCtx.resume()
    .then(() => {
      if (audioCtx === activeCtx && masterGain && oudBodyInput) {
        fn(activeCtx, masterGain, oudBodyInput);
        verifyAudioClockProgress(activeCtx, fn);
        scheduleIdleSuspend();
      }
    })
    .catch(() => {
      // Fallback caso o navegador exija novo gesto
    });
}

// Registra desbloqueio na fase de captura e libera sessão ao bloquear tela ou trocar de rota Bluetooth
if (typeof window !== "undefined") {
  const MIC_TRIGGER_SELECTOR = "#btn-header-mic, #btn-popover-open-tuner, #btn-tuner-mic-toggle, #btn-mob-mic, .btn-study-live-pitch";

  const handleUserGesture = (/** @type {Event} */ ev) => {
    const rawTarget = ev?.target;
    const el = rawTarget instanceof Element ? rawTarget : null;
    if (el && el.closest(MIC_TRIGGER_SELECTOR)) {
      setMicSessionActive(true);
      return;
    }
    unlockAudioEngine();
  };

  window.addEventListener("touchend", handleUserGesture, { capture: true, passive: true });
  window.addEventListener("click", handleUserGesture, { capture: true, passive: true });
  window.addEventListener("pointerup", handleUserGesture, { capture: true, passive: true });
  window.addEventListener("keydown", handleUserGesture, { capture: true, passive: true });

  // Detecta conexão/desconexão de AirPods ou fones Bluetooth em tempo real (com debounce)
  if (navigator.mediaDevices && typeof navigator.mediaDevices.addEventListener === "function") {
    navigator.mediaDevices.addEventListener("devicechange", () => {
      if (!audioCtx) return;
      needsContextRebuild = true;
      lastClockVerifiedTs = 0;
      window.clearTimeout(deviceChangeDebounceTimer);
      deviceChangeDebounceTimer = window.setTimeout(() => {
        deviceChangeDebounceTimer = undefined;
        if (!audioCtx) return;
        if ((droneNodes !== null || iqaIntervalId !== null) && document.visibilityState === "visible") {
          const rebuilt = rebuildAudioContext();
          rebuilt?.resume().catch(() => {});
        }
      }, 180);
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      releaseAudioSessionForBackground();
    } else if (document.visibilityState === "visible") {
      configureIosAudioSession();
      clearMediaSession();
      if (audioCtx) {
        const st = /** @type {string} */ (audioCtx.state);
        if (st === "interrupted") {
          needsContextRebuild = true;
        } else if (st !== "running" && (droneNodes !== null || iqaIntervalId !== null)) {
          audioCtx.resume().catch(() => {});
        }
      }
    }
  });

  window.addEventListener("pagehide", releaseAudioSessionForBackground);
  window.addEventListener("pageshow", (ev) => {
    configureIosAudioSession();
    clearMediaSession();
    if (ev && ev.persisted) {
      needsContextRebuild = true;
      lastClockVerifiedTs = 0;
    }
    if (audioCtx && (droneNodes !== null || iqaIntervalId !== null)) {
      if (needsContextRebuild || /** @type {string} */ (audioCtx.state) === "interrupted") {
        const rebuilt = rebuildAudioContext();
        rebuilt?.resume().catch(() => {});
      } else if (audioCtx.state !== "running") {
        audioCtx.resume().catch(() => {});
      }
    }
  });
}

function clearStrumTimers() {
  strumTimers.forEach(id => window.clearTimeout(id));
  strumTimers = [];
  strumGeneration += 1;
}

export function clearSequenceTimers() {
  clearStrumTimers();
  sequenceGeneration += 1;
  if (typeof window !== "undefined") {
    sequenceTimers.forEach(id => window.clearTimeout(id));
  }
  sequenceTimers = [];
  if (activeRashStoppers.length) {
    const stoppers = activeRashStoppers.slice();
    activeRashStoppers = [];
    stoppers.forEach((fn) => {
      try { fn(); } catch { /* Ignora */ }
    });
  }
  if (activeSlideStoppers.size) {
    const slides = Array.from(activeSlideStoppers);
    activeSlideStoppers.clear();
    slides.forEach((fn) => {
      try { fn(); } catch { /* Ignora */ }
    });
  }
  scheduleIdleSuspend();
}

/**
 * Renderiza uma única corda física de Oud usando Karplus-Strong Estendido
 * parametrizado pelo perfil ativo ("syrian" ou "egyptian").
 *
 * @param {Float32Array} out
 * @param {number} sampleRate
 * @param {number} freq
 * @param {number} startOffsetSamples
 * @param {number} gainScale
 * @param {number} pluckPosRatio
 * @param {number} decayTimeSec
 * @param {typeof TIMBRE_PROFILES.syrian} cfg
 */
function renderPhysicalOudStringInto(
  out,
  sampleRate,
  freq,
  startOffsetSamples,
  gainScale,
  pluckPosRatio,
  decayTimeSec,
  cfg
) {
  const totalSamples = out.length;
  if (startOffsetSamples >= totalSamples || freq < 35) return;

  const isBass = freq < 115;
  const isHigh = freq > 290;

  const trebleT = Math.max(0, Math.min(1, (freq - 260) / 480));
  const baseLpG = isBass ? cfg.lpG.bass : (isHigh ? cfg.lpG.high : cfg.lpG.mid);
  const lpG = Math.min(0.495, baseLpG + trebleT * (0.485 - baseLpG));
  const registerGain = 1 / (1 + Math.max(0, freq - 320) / 1100);
  const effectiveGainScale = gainScale * registerGain;

  const omega = (2 * Math.PI * freq) / sampleRate;
  const re = (1 - lpG) + lpG * Math.cos(omega);
  const im = -lpG * Math.sin(omega);
  const lpDelay = -Math.atan2(im, re) / omega;
  const lpMag = Math.hypot(re, im);

  const period = sampleRate / freq;
  const delayNeeded = period - lpDelay;
  const N = Math.max(4, Math.floor(delayNeeded - 0.5));
  const delta = delayNeeded - N;
  const allpassC = (1 - delta) / (1 + delta);

  const totalCycles = Math.max(12, decayTimeSec * freq);
  const targetCycleGain = Math.pow(0.02, 1 / totalCycles);
  const rho = Math.min(0.9988, targetCycleGain / Math.max(0.5, lpMag));

  const rawExc = new Float32Array(N);
  const baseSmooth = isBass ? cfg.smoothCoeff.bass : (isHigh ? cfg.smoothCoeff.high : cfg.smoothCoeff.mid);
  const smoothCoeff = Math.min(0.84, baseSmooth + trebleT * 0.24);
  let lpState = 0;
  const pickPointIdx = Math.max(1, Math.min(N - 1, Math.round(N * pluckPosRatio)));

  for (let i = 0; i < N; i++) {
    const white = Math.random() * 2 - 1;
    lpState = lpState * smoothCoeff + white * (1 - smoothCoeff);

    const tri = i < pickPointIdx
      ? (i / pickPointIdx)
      : (1 - (i - pickPointIdx) / Math.max(1, N - pickPointIdx));
    const triBipolar = (tri * 2 - 1) * (isBass ? cfg.triWeight.bass : cfg.triWeight.other);

    rawExc[i] = lpState * 0.76 + triBipolar;
  }

  const delayBuf = new Float32Array(N);
  let mean = 0;
  for (let i = 0; i < N; i++) {
    const delayedIdx = i >= pickPointIdx ? i - pickPointIdx : i - pickPointIdx + N;
    const v = rawExc[i] - cfg.combDepth * rawExc[delayedIdx];
    delayBuf[i] = v;
    mean += v;
  }
  mean /= N;

  let maxAbs = 0;
  for (let i = 0; i < N; i++) {
    delayBuf[i] -= mean;
    const a = Math.abs(delayBuf[i]);
    if (a > maxAbs) maxAbs = a;
  }
  const invPeak = maxAbs > 1e-6 ? 1 / maxAbs : 1;
  for (let i = 0; i < N; i++) {
    delayBuf[i] *= invPeak;
  }

  let idx = 0;
  let prevSample = delayBuf[N - 1];
  let apPrevIn = 0;
  let apPrevOut = 0;
  let dcX = 0;
  let dcY = 0;
  const oneMinusG = 1 - lpG;
  const fadeInSamples = Math.min(68, Math.floor(sampleRate * 0.0015));

  for (let s = startOffsetSamples; s < totalSamples; s++) {
    const cur = delayBuf[idx];

    const lpOut = oneMinusG * cur + lpG * prevSample;
    prevSample = cur;

    const apOut = allpassC * lpOut + apPrevIn - allpassC * apPrevOut;
    apPrevIn = lpOut;
    apPrevOut = apOut;

    const nextVal = apOut * rho;
    delayBuf[idx] = nextVal;

    const outSample = nextVal - dcX + 0.996 * dcY;
    dcX = nextVal;
    dcY = outSample;

    const localIdx = s - startOffsetSamples;
    const envIn = localIdx < fadeInSamples ? localIdx / fadeInSamples : 1;
    out[s] += outSample * effectiveGainScale * envIn;

    idx++;
    if (idx >= N) idx = 0;
  }
}

/**
 * Sintetiza o par de cordas (ordem dupla do Oud) em um AudioBuffer pronto para reprodução.
 * @param {AudioContext} ctx
 * @param {number} freq
 * @param {number} durationSec
 * @returns {AudioBuffer}
 */
const DOUBLE_COURSE_STORAGE_KEY = "oud_double_course_mode_v1";
export const DOUBLE_COURSE_MODES = Object.freeze(["single", "subtle", "luthier"]);
const MAX_ACTIVE_OUD_VOICES = 14;
let activeOudVoiceCount = 0;

/** @type {"single" | "subtle" | "luthier"} */
let activeDoubleCourseMode = (() => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const saved = window.localStorage.getItem(DOUBLE_COURSE_STORAGE_KEY);
      if (saved === "single" || saved === "subtle" || saved === "luthier") return saved;
    }
  } catch {
    // Ignora em ambientes sem storage
  }
  return "luthier";
})();

/**
 * Define o modo de síntese das Ordens Duplas (Double Courses) do Oud.
 * @param {"single" | "subtle" | "luthier"} mode
 * @returns {"single" | "subtle" | "luthier"}
 */
export function setDoubleCourseMode(mode) {
  const normalized = mode === "single" || mode === "subtle" || mode === "luthier" ? mode : "luthier";
  activeDoubleCourseMode = normalized;
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(DOUBLE_COURSE_STORAGE_KEY, normalized);
    }
  } catch {
    // Ignora
  }
  return activeDoubleCourseMode;
}

/**
 * @returns {"single" | "subtle" | "luthier"}
 */
export function getDoubleCourseMode() {
  return activeDoubleCourseMode;
}

/**
 * Calcula os parâmetros físicos do par de cordas (micro-desafinação, atraso de Risha
 * e direção de ataque ↓/↑) de forma pura para síntese e testes.
 *
 * @param {"single" | "subtle" | "luthier"} [mode=activeDoubleCourseMode]
 * @param {number} [freqHz=220]
 * @param {"DOWN" | "UP" | null} [rishaDir=null]
 */
export function getDoubleCourseProfileSpec(mode = activeDoubleCourseMode, freqHz = 220, rishaDir = null) {
  const safeMode = mode === "single" || mode === "subtle" || mode === "luthier" ? mode : "luthier";
  const isLowBass = Number(freqHz) < 105;
  const isUp = rishaDir === "UP";
  const leadString = isUp ? "LOWER" : "UPPER";

  if (safeMode === "single") {
    return {
      mode: "single",
      pairCount: 1,
      detuneCents: 0,
      staggerMs: 0,
      leadString,
      primaryGain: isLowBass ? 0.96 : 0.92,
      secondaryGain: 0,
      secondaryDecayMult: 1.0
    };
  }

  if (safeMode === "subtle") {
    // 6ª ordem grave tradicionalmente simples em boa parte dos Ouds árabes
    if (isLowBass) {
      return {
        mode: "subtle",
        pairCount: 1,
        detuneCents: 0,
        staggerMs: 0,
        leadString,
        primaryGain: 0.94,
        secondaryGain: 0,
        secondaryDecayMult: 1.0
      };
    }
    return {
      mode: "subtle",
      pairCount: 2,
      detuneCents: 1.6,
      staggerMs: isUp ? 2.4 : 3.0,
      leadString,
      primaryGain: 0.56,
      secondaryGain: 0.44,
      secondaryDecayMult: 0.97
    };
  }

  // Modo "luthier" (Luthieria Real): coro físico orgânico, atraso de Risha direcional e contraste de amortecimento
  return {
    mode: "luthier",
    pairCount: 2,
    detuneCents: isLowBass ? 1.5 : (freqHz > 290 ? 3.6 : 2.9),
    staggerMs: isLowBass ? 2.6 : (isUp ? 3.8 : 5.4),
    leadString,
    primaryGain: isLowBass ? 0.72 : 0.55,
    secondaryGain: isLowBass ? 0.32 : 0.49,
    secondaryDecayMult: isLowBass ? 0.93 : 0.94
  };
}

function synthesizeDoubleCourseOudBuffer(ctx, freq, durationSec, rishaDir = null) {
  const cfg = TIMBRE_PROFILES[activeTimbreProfile] || TIMBRE_PROFILES.syrian;
  const sampleRate = ctx.sampleRate || 44100;
  const safeDur = Math.max(0.28, Math.min(1.9, durationSec));
  const length = Math.floor(sampleRate * safeDur);
  const audioBuf = ctx.createBuffer(1, length, sampleRate);
  const out = audioBuf.getChannelData(0);

  const isLowBass = freq < 105;
  const isHigh = freq > 290;

  const baseDecay = isLowBass
    ? Math.min(safeDur * 1.12, 1.8)
    : (isHigh ? Math.min(safeDur * 0.84, 0.98) : Math.min(safeDur * 0.98, 1.38));
  const naturalDecay = Math.min(1.9, baseDecay * cfg.decayMult);

  const spec = getDoubleCourseProfileSpec(activeDoubleCourseMode, freq, rishaDir);
  // Proteção adaptativa de CPU sob polifonia intensa (arpejos/acordes em iOS/Bluetooth)
  const effectivePairs = activeOudVoiceCount >= MAX_ACTIVE_OUD_VOICES - 2 ? 1 : spec.pairCount;

  const pluckPosA = cfg.pluckPosMin + Math.random() * cfg.pluckPosRange;
  const pluckPosB = Math.min(0.46, Math.max(0.06, pluckPosA + (spec.leadString === "LOWER" ? -cfg.pluckPairOffset : cfg.pluckPairOffset)));

  if (effectivePairs === 1) {
    renderPhysicalOudStringInto(
      out,
      sampleRate,
      freq,
      0,
      spec.primaryGain,
      pluckPosA,
      naturalDecay,
      cfg
    );
  } else {
    const jitterCents = spec.mode === "luthier" ? (Math.random() - 0.5) * 0.9 : (Math.random() - 0.5) * 0.35;
    const halfCents = Math.max(0.4, (spec.detuneCents + jitterCents) * 0.5);
    const ratioUp = Math.pow(2, halfCents / 1200);
    const ratioDown = Math.pow(2, -halfCents / 1200);
    const freqLead = spec.leadString === "LOWER" ? freq * ratioUp : freq * ratioDown;
    const freqFollow = spec.leadString === "LOWER" ? freq * ratioDown : freq * ratioUp;

    renderPhysicalOudStringInto(
      out,
      sampleRate,
      freqLead,
      0,
      spec.primaryGain,
      pluckPosA,
      naturalDecay,
      cfg
    );

    const staggerJitter = spec.mode === "luthier" ? (Math.random() * 1.4 - 0.5) : (Math.random() * 0.6 - 0.2);
    const staggerMs = Math.max(1.2, spec.staggerMs + staggerJitter);
    const staggerSamples = Math.floor((staggerMs / 1000) * sampleRate);
    renderPhysicalOudStringInto(
      out,
      sampleRate,
      freqFollow,
      staggerSamples,
      spec.secondaryGain,
      pluckPosB,
      naturalDecay * spec.secondaryDecayMult,
      cfg
    );
  }

  const fadeOutSamples = Math.min(Math.floor(sampleRate * 0.075), Math.floor(length * 0.25));
  const fadeStart = length - fadeOutSamples;
  for (let i = fadeStart; i < length; i++) {
    const remain = (length - i) / fadeOutSamples;
    out[i] *= remain * remain;
  }

  return audioBuf;
}

/**
 * Atualiza as frequências das cordas soltas da afinação ativa (em referência A4 = 440 Hz)
 * usadas pelo motor de ressonância simpática do Oud.
 * @param {number[]} courseFreqsHz
 * @returns {number[]}
 */
export function setSympatheticOpenCourses(courseFreqsHz) {
  if (!Array.isArray(courseFreqsHz)) return sympatheticOpenCoursesHz.slice();
  const clean = courseFreqsHz
    .map((f) => Number(f))
    .filter((f) => Number.isFinite(f) && f >= 35 && f <= 900)
    .slice(0, 8);
  if (clean.length > 0) {
    sympatheticOpenCoursesHz = clean;
  }
  return sympatheticOpenCoursesHz.slice();
}

/**
 * @returns {number[]}
 */
export function getSympatheticOpenCourses() {
  return sympatheticOpenCoursesHz.slice();
}

/**
 * Liga ou desliga a ressonância simpática das cordas soltas.
 * @param {boolean} enabled
 * @returns {boolean}
 */
export function setSympatheticResonanceEnabled(enabled) {
  sympatheticResonanceEnabled = Boolean(enabled);
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(SYMPATHETIC_STORAGE_KEY, sympatheticResonanceEnabled ? "1" : "0");
    }
  } catch {
    // Ignora
  }
  return sympatheticResonanceEnabled;
}

/**
 * @returns {boolean}
 */
export function getSympatheticResonanceEnabled() {
  return sympatheticResonanceEnabled;
}

const SYMPATHETIC_HARMONIC_TARGETS = Object.freeze([
  { ratio: 1.0, weight: 0.82, kind: "unison" },
  { ratio: 2.0, weight: 1.0, kind: "octave_above" },
  { ratio: 0.5, weight: 0.70, kind: "octave_below" },
  { ratio: 4.0, weight: 0.50, kind: "two_octaves" },
  { ratio: 1.5, weight: 0.58, kind: "fifth" },
  { ratio: 3.0, weight: 0.44, kind: "twelfth" },
  { ratio: 4 / 3, weight: 0.34, kind: "fourth" }
]);

/**
 * Calcula de forma pura quais cordas soltas ressoam por simpatia para uma nota tocada.
 * Considera uníssono, oitavas, 5ª justa, 12ª e 4ª justa com largura de banda realista (~28 cents)
 * e ganho acústico calibrado pela escola de luthieria.
 *
 * @param {number} noteFreqHz
 * @param {number[]} [openCoursesHz=sympatheticOpenCoursesHz]
 * @param {OudTimbreProfile} [profile=activeTimbreProfile]
 * @param {boolean} [enabled=sympatheticResonanceEnabled]
 * @returns {{ courseIndex: number, openFreqHz: number, harmonicKind: string, centsError: number, gain: number }[]}
 */
export function computeSympatheticCouplings(
  noteFreqHz,
  openCoursesHz = sympatheticOpenCoursesHz,
  profile = activeTimbreProfile,
  enabled = sympatheticResonanceEnabled
) {
  if (!enabled || !Number.isFinite(noteFreqHz) || noteFreqHz < 35 || !Array.isArray(openCoursesHz) || !openCoursesHz.length) {
    return [];
  }
  const cfg = TIMBRE_PROFILES[normalizeTimbreProfile(profile)] || TIMBRE_PROFILES.syrian;
  /** @type {{ courseIndex: number, openFreqHz: number, harmonicKind: string, centsError: number, gain: number }[]} */
  const matches = [];

  for (let i = 0; i < openCoursesHz.length; i++) {
    const openHz = Number(openCoursesHz[i]);
    if (!Number.isFinite(openHz) || openHz < 35) continue;
    const ratio = noteFreqHz / openHz;
    let best = null;

    for (let t = 0; t < SYMPATHETIC_HARMONIC_TARGETS.length; t++) {
      const target = SYMPATHETIC_HARMONIC_TARGETS[t];
      const centsError = Math.abs(1200 * Math.log2(ratio / target.ratio));
      if (centsError > 28) continue;
      const proximity = Math.exp(-0.5 * Math.pow(centsError / 11.5, 2));
      const gain = target.weight * proximity * cfg.sympatheticGain;
      if (!best || gain > best.gain) {
        best = {
          courseIndex: i,
          openFreqHz: openHz,
          harmonicKind: target.kind,
          centsError: Number(centsError.toFixed(1)),
          gain: Number(gain.toFixed(4))
        };
      }
    }

    if (best && best.gain >= 0.04) {
      matches.push(best);
    }
  }

  matches.sort((a, b) => b.gain - a.gain);
  return matches.slice(0, 2);
}

/**
 * Excita o halo simpático das cordas soltas acopladas através da caixa acústica do Oud.
 * @param {AudioContext} ctx
 * @param {AudioNode} bodyDest
 * @param {number} scaledNoteFreq
 * @param {number} baseVol
 * @param {number} startAt
 * @param {typeof TIMBRE_PROFILES.syrian} cfg
 */
function triggerSympatheticResonance(ctx, bodyDest, scaledNoteFreq, baseVol, startAt, cfg) {
  if (!sympatheticResonanceEnabled || activeOudVoiceCount >= MAX_ACTIVE_OUD_VOICES - 1) return;
  const scaledOpen = sympatheticOpenCoursesHz.map((f) => scaleFreqToA4(f, currentReferenceA4Hz));
  const couplings = computeSympatheticCouplings(scaledNoteFreq, scaledOpen, activeTimbreProfile, true);
  if (!couplings.length) return;

  couplings.forEach((c, idx) => {
    const onset = startAt + 0.020 + idx * 0.008;
    const resDur = Math.min(2.35, (c.openFreqHz < 120 ? 1.80 : 1.32) * cfg.decayMult);
    const peakGain = Math.min(0.085, Math.max(0.002, baseVol * c.gain * 0.24));

    const oscFund = ctx.createOscillator();
    oscFund.type = "triangle";
    oscFund.frequency.setValueAtTime(c.openFreqHz * (1 - 0.0005), onset);

    const oscOct = ctx.createOscillator();
    oscOct.type = "sine";
    oscOct.frequency.setValueAtTime(c.openFreqHz * 2 * (1 + 0.0006), onset);

    const octGain = ctx.createGain();
    octGain.gain.setValueAtTime(0.30, onset);

    const resFilter = ctx.createBiquadFilter();
    resFilter.type = "lowpass";
    resFilter.frequency.setValueAtTime(Math.min(1850, Math.max(320, c.openFreqHz * 3.1)), onset);
    resFilter.Q.setValueAtTime(1.8, onset);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, onset);
    env.gain.linearRampToValueAtTime(peakGain, onset + 0.055);
    env.gain.exponentialRampToValueAtTime(0.0001, onset + resDur);

    oscFund.connect(resFilter);
    oscOct.connect(octGain);
    octGain.connect(resFilter);
    resFilter.connect(env);
    env.connect(bodyDest);

    oscFund.start(onset);
    oscOct.start(onset);
    oscFund.stop(onset + resDur + 0.03);
    oscOct.stop(onset + resDur + 0.03);
  });
}

const RISHA_RR_OFFSETS = Object.freeze([
  { rateShift: -0.035, brightShift: 0.96, gainShift: 1.02 },
  { rateShift: 0.028,  brightShift: 1.05, gainShift: 0.97 },
  { rateShift: -0.012, brightShift: 1.01, gainShift: 1.00 },
  { rateShift: 0.042,  brightShift: 0.94, gainShift: 0.98 }
]);

/**
 * Calcula de forma pura o modelo de ataque orgânico de 2 camadas da Risha
 * (raspe/flexão de palheta na corda + estalo de cavalete), sensível à direção ↓/↑,
 * calibre da corda (bordão enrolado vs. aguda), escola de luthieria e variação round-robin.
 *
 * @param {number} freqHz
 * @param {"DOWN" | "UP" | null} [rishaDir=null]
 * @param {OudTimbreProfile} [profile=activeTimbreProfile]
 * @param {number} [rrIndex=0]
 * @param {boolean} [isRashStroke=false]
 */
export function computeRishaAttackSpec(
  freqHz,
  rishaDir = null,
  profile = activeTimbreProfile,
  rrIndex = 0,
  isRashStroke = false
) {
  const normProfile = normalizeTimbreProfile(profile);
  const cfg = TIMBRE_PROFILES[normProfile] || TIMBRE_PROFILES.syrian;
  const dir = rishaDir === "UP" ? "UP" : (rishaDir === "DOWN" ? "DOWN" : "NEUTRAL");
  const isUp = dir === "UP";
  const isDown = dir === "DOWN";
  const isWoundBass = Number(freqHz) < 130;
  const isTreble = Number(freqHz) > 265;
  const rr = RISHA_RR_OFFSETS[((Math.trunc(rrIndex) % RISHA_RR_OFFSETS.length) + RISHA_RR_OFFSETS.length) % RISHA_RR_OFFSETS.length];

  const baseRishaFreq = Math.min(cfg.rishaFreqMax, Math.max(cfg.rishaFreqMin, Number(freqHz || 220) * cfg.rishaFreqMult));
  const dirBright = isUp ? 1.18 : (isDown ? 0.93 : 1.0);
  const woundBright = isWoundBass ? 0.84 : (isTreble ? 1.12 : 1.0);
  const rashScale = isRashStroke ? 0.72 : 1.0;

  const scrapeGain = cfg.rishaScrapeLevel * (isWoundBass ? 1.18 : (isTreble ? 0.92 : 1.0)) * (isUp ? 0.84 : (isDown ? 1.08 : 1.0)) * rr.gainShift * rashScale;
  const bridgeGain = cfg.rishaBridgeLevel * (isWoundBass ? 1.14 : (isTreble ? 0.86 : 1.0)) * (isUp ? 0.66 : (isDown ? 1.16 : 1.0)) * rr.gainShift * (isRashStroke ? 0.62 : 1.0);
  const scrapeFreqHz = Math.min(3900, Math.max(820, baseRishaFreq * dirBright * woundBright * rr.brightShift));
  const bridgeFreqHz = Math.min(2600, Math.max(540, (isWoundBass ? 760 : 1080) * (isUp ? 1.12 : 0.95)));
  const scrapeQ = Number(((isUp ? cfg.rishaQ * 1.15 : cfg.rishaQ) * (isWoundBass ? 0.92 : 1.04)).toFixed(2));
  const decaySec = isRashStroke
    ? (isUp ? 0.011 : 0.014)
    : (isUp ? 0.013 : (isDown ? 0.019 : 0.017));

  const baseOvershoot = isWoundBass ? 0.0068 : (isTreble ? 0.0044 : 0.0054);
  const dirOvershootMult = isUp ? 0.64 : (isDown ? 1.12 : 1.0);
  const pitchOvershoot = Number((1 + baseOvershoot * dirOvershootMult * (isRashStroke ? 0.72 : 1.0)).toFixed(5));
  const overshootSec = isUp ? 0.022 : (isDown ? 0.031 : 0.028);
  const playbackRate = Number(((isUp ? 1.05 : (isDown ? 0.89 : 0.94)) + rr.rateShift).toFixed(4));
  const bodyGainMult = isUp ? 1.02 : (isDown ? 1.16 : 1.11);

  return {
    profile: normProfile,
    direction: dir,
    isWoundBass,
    isTreble,
    scrapeGain: Number(scrapeGain.toFixed(4)),
    bridgeGain: Number(bridgeGain.toFixed(4)),
    scrapeFreqHz: Math.round(scrapeFreqHz),
    bridgeFreqHz: Math.round(bridgeFreqHz),
    scrapeQ,
    decaySec,
    pitchOvershoot,
    overshootSec,
    playbackRate,
    bodyGainMult
  };
}

/**
 * Agenda as duas micro-camadas orgânicas do ataque da Risha (raspe + estalo de cavalete).
 * @param {AudioContext} ctx
 * @param {AudioNode} bodyDest
 * @param {number} safeVol
 * @param {number} startAt
 * @param {ReturnType<typeof computeRishaAttackSpec>} spec
 */
function scheduleOrganicRishaTransient(ctx, bodyDest, safeVol, startAt, spec) {
  if (rishaScrapeBuffer && spec.scrapeGain > 0.001) {
    const scrapeSrc = ctx.createBufferSource();
    scrapeSrc.buffer = rishaScrapeBuffer;
    scrapeSrc.playbackRate.setValueAtTime(spec.playbackRate + (Math.random() - 0.5) * 0.05, startAt);

    const scrapeBP = ctx.createBiquadFilter();
    scrapeBP.type = "bandpass";
    scrapeBP.frequency.setValueAtTime(spec.scrapeFreqHz, startAt);
    scrapeBP.Q.setValueAtTime(spec.scrapeQ, startAt);

    const scrapeGain = ctx.createGain();
    scrapeGain.gain.setValueAtTime(Math.max(0.0001, safeVol * spec.scrapeGain), startAt);
    scrapeGain.gain.exponentialRampToValueAtTime(0.0001, startAt + spec.decaySec + 0.004);

    scrapeSrc.connect(scrapeBP);
    scrapeBP.connect(scrapeGain);
    scrapeGain.connect(bodyDest);

    scrapeSrc.start(startAt);
    scrapeSrc.stop(startAt + 0.025);
  }

  if (rishaThumpBuffer && spec.bridgeGain > 0.001) {
    const thumpAt = startAt + 0.0012;
    const rishaSrc = ctx.createBufferSource();
    rishaSrc.buffer = rishaThumpBuffer;
    rishaSrc.playbackRate.setValueAtTime(Math.max(0.72, spec.playbackRate * 0.94 + (Math.random() - 0.5) * 0.06), thumpAt);

    const rishaBP = ctx.createBiquadFilter();
    rishaBP.type = "bandpass";
    rishaBP.frequency.setValueAtTime(spec.bridgeFreqHz, thumpAt);
    rishaBP.Q.setValueAtTime(1.15, thumpAt);

    const rishaGain = ctx.createGain();
    rishaGain.gain.setValueAtTime(Math.max(0.0001, safeVol * spec.bridgeGain), thumpAt);
    rishaGain.gain.exponentialRampToValueAtTime(0.0001, thumpAt + spec.decaySec);

    rishaSrc.connect(rishaBP);
    rishaBP.connect(rishaGain);
    rishaGain.connect(bodyDest);

    rishaSrc.start(thumpAt);
    rishaSrc.stop(thumpAt + 0.023);
  }
}

/**
 * Toca uma nota dedilhada no motor físico de Oud
 * (Ordem Dupla + Risha Orgânica 2 Camadas + Caixa Convoluída + Ressonância Simpática).
 *
 * @param {number} freq
 * @param {number} [duration=1.45]
 * @param {number} [volume=0.38]
 * @param {{ risha?: "DOWN" | "UP" | null, skipSympathetic?: boolean }} [opts]
 */
export function playPluckedNote(freq, duration = 1.45, volume = 0.38, opts = {}) {
  freq = scaleFreqToA4(freq, currentReferenceA4Hz);
  if (!Number.isFinite(freq) || freq <= 20) return;
  if (!opts?.fromMidiIn && midiMpeBridge.connected && midiMpeBridge.selectedOutputId) {
    midiMpeBridge.sendNoteFreq(freq, { durationSec: duration, velocity: volume, refA4Hz: currentReferenceA4Hz });
  }

  const rishaDir = opts && (opts.risha === "UP" || opts.risha === "DOWN") ? opts.risha : null;
  const rrIdx = rishaRoundRobinCursor++;

  withReadyAudio((ctx, _masterDest, bodyDest) => {
    const cfg = TIMBRE_PROFILES[activeTimbreProfile] || TIMBRE_PROFILES.syrian;
    const now = ctx.currentTime + 0.015;
    const durNum = Number(duration);
    const volNum = Number(volume);
    const safeDur = Math.max(0.28, Math.min(1.9, Number.isFinite(durNum) ? durNum : 1.45));
    const volJitter = 0.95 + Math.random() * 0.10;
    const safeVol = Math.max(0.02, Math.min(0.92, (Number.isFinite(volNum) ? volNum : 0.38) * volJitter));

    const rishaSpec = computeRishaAttackSpec(freq, rishaDir, activeTimbreProfile, rrIdx, false);

    // 1. Corda física dupla (Extended Karplus-Strong)
    const stringBuf = synthesizeDoubleCourseOudBuffer(ctx, freq, safeDur, rishaDir);
    const stringSrc = ctx.createBufferSource();
    stringSrc.buffer = stringBuf;

    // Micro-queda de tensão no ataque (corda de baixa tensão puxada pela Risha)
    stringSrc.playbackRate.setValueAtTime(rishaSpec.pitchOvershoot, now);
    stringSrc.playbackRate.exponentialRampToValueAtTime(1.0, now + rishaSpec.overshootSec);

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(safeVol * rishaSpec.bodyGainMult, now);

    stringSrc.connect(noteGain);
    noteGain.connect(bodyDest);

    activeOudVoiceCount = Math.min(MAX_ACTIVE_OUD_VOICES + 4, activeOudVoiceCount + 1);
    stringSrc.onended = () => {
      activeOudVoiceCount = Math.max(0, activeOudVoiceCount - 1);
    };
    stringSrc.start(now);
    stringSrc.stop(now + safeDur + 0.02);

    // 2. Ataque orgânico da Risha em 2 camadas (raspe de palheta + estalo de cavalete)
    scheduleOrganicRishaTransient(ctx, bodyDest, safeVol, now, rishaSpec);

    // 3. Ressonância simpática das cordas soltas da afinação ativa
    if (!opts || opts.skipSympathetic !== true) {
      triggerSympatheticResonance(ctx, bodyDest, freq, safeVol, now, cfg);
    }
  });
}

/**
 * Constrói de forma pura o cronograma humanizado de golpes alternados (↓ Sadda / ↑ Radda)
 * para a articulação de trêmolo do Oud (Rash).
 *
 * @param {number} durationSec
 * @param {{
 *   rateHz?: number,
 *   profile?: OudTimbreProfile,
 *   contour?: "swell" | "decrescendo" | "crescendo" | "flat",
 *   startDir?: "DOWN" | "UP"
 * }} [opts]
 * @returns {{ index: number, timeSec: number, dir: "DOWN" | "UP", gainMult: number, strokeDurSec: number }[]}
 */
export function buildRashSchedule(durationSec, opts = {}) {
  const safeDur = Math.max(0.24, Math.min(5.0, Number(durationSec) || 1.2));
  const normProfile = normalizeTimbreProfile(opts.profile || activeTimbreProfile);
  const cfg = TIMBRE_PROFILES[normProfile] || TIMBRE_PROFILES.syrian;
  const rateHz = Math.max(6, Math.min(15, Number(opts.rateHz) || cfg.rashRateHz));
  const contour = opts.contour || "swell";
  const startDown = opts.startDir !== "UP";
  const baseStep = 1 / rateHz;

  /** @type {{ index: number, timeSec: number, dir: "DOWN" | "UP", gainMult: number, strokeDurSec: number }[]} */
  const strokes = [];
  let cursor = 0;
  let idx = 0;

  while (cursor < safeDur - baseStep * 0.35 && idx < 96) {
    const dir = (idx % 2 === 0 ? startDown : !startDown) ? "DOWN" : "UP";
    const progress = Math.min(1, cursor / safeDur);

    let contourGain = 1.0;
    if (contour === "swell") {
      contourGain = 0.66 + 0.36 * Math.sin(Math.PI * Math.min(1, progress * 0.94 + 0.06));
    } else if (contour === "decrescendo") {
      contourGain = 1.02 - 0.44 * progress;
    } else if (contour === "crescendo") {
      contourGain = 0.62 + 0.40 * progress;
    }

    const dirWeight = dir === "DOWN" ? 1.06 : 0.85;
    const microExpress = 1 + 0.03 * Math.sin(idx * 1.7);
    const wristFactor = (dir === "DOWN" ? 1.05 : 0.95) * (1 + 0.025 * Math.sin(idx * 1.3));
    const stepSec = Math.max(0.052, baseStep * wristFactor);

    strokes.push({
      index: idx,
      timeSec: Number(cursor.toFixed(4)),
      dir,
      gainMult: Number((contourGain * dirWeight * microExpress).toFixed(4)),
      strokeDurSec: Number(Math.min(0.46, stepSec * 3.1).toFixed(4))
    });

    cursor += stepSec;
    idx += 1;
  }

  return strokes;
}

/**
 * Executa a articulação de trêmolo tradicional do Oud (Rash) alternando ↓ Sadda e ↑ Radda
 * diretamente no relógio de alta precisão do Web Audio.
 *
 * @param {number} freq
 * @param {number} [duration=1.55]
 * @param {number} [volume=0.36]
 * @param {{
 *   rateHz?: number,
 *   contour?: "swell" | "decrescendo" | "crescendo" | "flat",
 *   startDir?: "DOWN" | "UP"
 * }} [opts]
 * @returns {{ stop: () => void }}
 */
export function playRashTremolo(freq, duration = 1.55, volume = 0.36, opts = {}) {
  const scaledFreq = scaleFreqToA4(freq, currentReferenceA4Hz);
  if (!Number.isFinite(scaledFreq) || scaledFreq <= 20) {
    return { stop: () => {} };
  }

  let stopped = false;
  /** @type {AudioNode[]} */
  const scheduledSources = [];
  /** @type {GainNode | null} */
  let rashMasterGain = null;
  /** @type {AudioContext | null} */
  let rashCtx = null;

  const stopFn = () => {
    if (stopped) return;
    stopped = true;
    activeRashStoppers = activeRashStoppers.filter((fn) => fn !== stopFn);
    if (rashCtx && rashMasterGain) {
      const now = rashCtx.currentTime;
      try {
        rashMasterGain.gain.cancelScheduledValues(now);
        rashMasterGain.gain.setTargetAtTime(0.0001, now, 0.035);
      } catch {
        // Ignora
      }
      scheduledSources.forEach((node) => {
        try {
          if (typeof /** @type {any} */ (node).stop === "function") {
            /** @type {any} */ (node).stop(now + 0.14);
          }
        } catch {
          // Ignora
        }
      });
    }
  };

  activeRashStoppers.push(stopFn);

  withReadyAudio((ctx, _masterDest, bodyDest) => {
    if (stopped) return;
    rashCtx = ctx;
    const cfg = TIMBRE_PROFILES[activeTimbreProfile] || TIMBRE_PROFILES.syrian;
    const baseTime = ctx.currentTime + 0.015;
    const safeDur = Math.max(0.28, Math.min(4.2, duration));
    const safeVol = Math.max(0.03, Math.min(0.85, volume));
    const schedule = buildRashSchedule(safeDur, { ...opts, profile: activeTimbreProfile });
    if (!schedule.length) return;

    const bus = ctx.createGain();
    bus.gain.setValueAtTime(1.0, baseTime);
    bus.connect(bodyDest);
    rashMasterGain = bus;

    // Pré-renderiza apenas 2 buffers (↓ e ↑) + cauda final para baixíssimo custo de CPU
    const bufDown = synthesizeDoubleCourseOudBuffer(ctx, scaledFreq, 0.52, "DOWN");
    const bufUp = synthesizeDoubleCourseOudBuffer(ctx, scaledFreq, 0.48, "UP");
    const bufTail = synthesizeDoubleCourseOudBuffer(ctx, scaledFreq, 1.15, "DOWN");

    schedule.forEach((stroke, sIdx) => {
      const isLast = sIdx === schedule.length - 1;
      const strokeAt = baseTime + stroke.timeSec;
      const rishaSpec = computeRishaAttackSpec(
        scaledFreq,
        stroke.dir,
        activeTimbreProfile,
        rishaRoundRobinCursor++,
        !isLast
      );

      const src = ctx.createBufferSource();
      src.buffer = isLast ? bufTail : (stroke.dir === "UP" ? bufUp : bufDown);
      src.playbackRate.setValueAtTime(rishaSpec.pitchOvershoot, strokeAt);
      src.playbackRate.exponentialRampToValueAtTime(1.0, strokeAt + rishaSpec.overshootSec);

      const env = ctx.createGain();
      const peak = safeVol * stroke.gainMult * (isLast ? 0.96 : 0.72);
      const decayTime = isLast ? 1.10 : stroke.strokeDurSec;
      env.gain.setValueAtTime(0.0001, strokeAt);
      env.gain.linearRampToValueAtTime(peak, strokeAt + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0001, strokeAt + decayTime);

      src.connect(env);
      env.connect(bus);

      src.start(strokeAt);
      src.stop(strokeAt + decayTime + 0.03);
      scheduledSources.push(src);

      scheduleOrganicRishaTransient(ctx, bus, safeVol * stroke.gainMult * 0.85, strokeAt, rishaSpec);

      if (sIdx === 0 || (schedule.length > 6 && sIdx === Math.floor(schedule.length / 2))) {
        triggerSympatheticResonance(ctx, bus, scaledFreq, safeVol * 0.75, strokeAt, cfg);
      }
    });

    const cleanupTimer = window.setTimeout(() => {
      activeRashStoppers = activeRashStoppers.filter((fn) => fn !== stopFn);
    }, Math.round((safeDur + 1.25) * 1000));
    sequenceTimers.push(cleanupTimer);
  });

  return { stop: stopFn };
}

/**
 * Inicia um trêmolo Rash contínuo/interativo em uma nota até que stop() seja chamado.
 * @param {number} freq
 * @param {number} [volume=0.35]
 * @param {{ rateHz?: number }} [opts]
 * @returns {{ stop: () => void }}
 */
export function startStringRash(freq, volume = 0.35, opts = {}) {
  let stopped = false;
  /** @type {{ stop: () => void } | null} */
  let currentHandle = null;
  /** @type {number | null} */
  let loopTimer = null;
  const chunkDur = 1.45;

  const scheduleChunk = (isFirst) => {
    if (stopped) return;
    currentHandle = playRashTremolo(freq, chunkDur, volume, {
      rateHz: opts.rateHz,
      contour: isFirst ? "crescendo" : "flat"
    });
    loopTimer = window.setTimeout(() => scheduleChunk(false), Math.round((chunkDur - 0.08) * 1000));
  };

  scheduleChunk(true);

  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (loopTimer !== null) {
      window.clearTimeout(loopTimer);
      loopTimer = null;
    }
    if (currentHandle) {
      currentHandle.stop();
      currentHandle = null;
    }
  };
  activeRashStoppers.push(stop);
  return { stop };
}

/**
 * Inicia uma voz física contínua de Glissando (Zahfa) em uma corda do Oud.
 * Mantém a ressonância da ordem dupla (Karplus-Strong + caixa síria/egípcia) e modula
 * o pitch continuamente via `playbackRate` sem re-palhetar, com leve textura tátil de deslize.
 *
 * @param {number} startFreq
 * @param {number} [volume=0.42]
 * @returns {{ updateFreq: (nextFreq: number) => void, stop: () => void }}
 */
export function startStringSlide(startFreq, volume = 0.42) {
  const baseScaled = scaleFreqToA4(startFreq, currentReferenceA4Hz);
  if (!Number.isFinite(baseScaled) || baseScaled <= 20) {
    return { updateFreq: () => {}, setVibrato: () => {}, stop: () => {} };
  }

  let stopped = false;
  let lastScaledFreq = baseScaled;
  let targetVibDepth = 0;
  let targetVibRate = 5.4;
  /** @type {AudioBufferSourceNode | null} */
  let activeStrSrc = null;
  /** @type {GainNode | null} */
  let activeNoteGain = null;
  /** @type {AudioBufferSourceNode | null} */
  let activeFricSrc = null;
  /** @type {GainNode | null} */
  let activeFricGain = null;
  /** @type {OscillatorNode | null} */
  let activeVibOsc = null;
  /** @type {GainNode | null} */
  let activeVibGain = null;
  /** @type {AudioContext | null} */
  let activeCtx = null;

  withReadyAudio((ctx, _masterDest, bodyDest) => {
    if (stopped) return;
    activeCtx = ctx;
    const cfg = TIMBRE_PROFILES[activeTimbreProfile] || TIMBRE_PROFILES.syrian;
    const now = ctx.currentTime + 0.01;
    const slideDur = 3.1;
    const volNum = Number(volume);
    const safeVol = Math.max(0.05, Math.min(0.85, Number.isFinite(volNum) ? volNum : 0.42));

    // 1. Corda física dupla com sustentação estendida para o glissando
    const stringBuf = synthesizeDoubleCourseOudBuffer(ctx, baseScaled, slideDur);
    const stringSrc = ctx.createBufferSource();
    stringSrc.buffer = stringBuf;
    const initialRatio = Math.max(0.42, Math.min(2.5, lastScaledFreq / baseScaled));
    stringSrc.playbackRate.setValueAtTime(initialRatio, now);

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(safeVol * 1.14, now);

    stringSrc.connect(noteGain);
    noteGain.connect(bodyDest);
    stringSrc.start(now);
    stringSrc.stop(now + slideDur + 0.08);

    activeStrSrc = stringSrc;
    activeNoteGain = noteGain;

    // 1B. LFO de Vibrato (Hazza) modulando diretamente stringSrc.detune em cents
    try {
      const vibOsc = ctx.createOscillator();
      vibOsc.type = "sine";
      vibOsc.frequency.setValueAtTime(targetVibRate, now);

      const vibGain = ctx.createGain();
      vibGain.gain.setValueAtTime(targetVibDepth, now);

      vibOsc.connect(vibGain);
      vibGain.connect(stringSrc.detune);
      vibOsc.start(now);
      vibOsc.stop(now + slideDur + 0.12);

      activeVibOsc = vibOsc;
      activeVibGain = vibGain;
    } catch {
      // LFO opcional
    }

    // 2. Golpe inicial da Risha
    if (rishaThumpBuffer) {
      const rishaSrc = ctx.createBufferSource();
      rishaSrc.buffer = rishaThumpBuffer;
      rishaSrc.playbackRate.setValueAtTime(0.94 + Math.random() * 0.12, now);

      const rishaBP = ctx.createBiquadFilter();
      rishaBP.type = "bandpass";
      const baseRishaFreq = Math.min(cfg.rishaFreqMax, Math.max(cfg.rishaFreqMin, baseScaled * cfg.rishaFreqMult));
      rishaBP.frequency.setValueAtTime(baseRishaFreq, now);
      rishaBP.Q.setValueAtTime(cfg.rishaQ, now);

      const rishaGain = ctx.createGain();
      rishaGain.gain.setValueAtTime(safeVol * cfg.rishaLevel * 0.92, now);
      rishaGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

      rishaSrc.connect(rishaBP);
      rishaBP.connect(rishaGain);
      rishaGain.connect(bodyDest);
      rishaSrc.start(now);
      rishaSrc.stop(now + 0.024);
    }

    // 3. Textura sutil de fricção de dedo sobre o braço sem trastes (acionada durante o movimento)
    try {
      const nLen = Math.floor(ctx.sampleRate * 0.5);
      const nBuf = ctx.createBuffer(1, nLen, ctx.sampleRate);
      const ch = nBuf.getChannelData(0);
      for (let i = 0; i < nLen; i++) ch[i] = (Math.random() * 2 - 1) * 0.6;

      const fricSrc = ctx.createBufferSource();
      fricSrc.buffer = nBuf;
      fricSrc.loop = true;

      const fricBp = ctx.createBiquadFilter();
      fricBp.type = "bandpass";
      fricBp.frequency.setValueAtTime(1480, now);
      fricBp.Q.setValueAtTime(2.6, now);

      const fricGain = ctx.createGain();
      fricGain.gain.setValueAtTime(0.0001, now);

      fricSrc.connect(fricBp);
      fricBp.connect(fricGain);
      fricGain.connect(bodyDest);
      fricSrc.start(now);
      fricSrc.stop(now + slideDur + 0.1);

      activeFricSrc = fricSrc;
      activeFricGain = fricGain;
    } catch {
      // Textura de fricção é opcional
    }
  });

  const stopSlide = () => {
    if (stopped) return;
    stopped = true;
    activeSlideStoppers.delete(stopSlide);
    if (activeCtx && activeNoteGain) {
      const now = activeCtx.currentTime;
      try {
        activeNoteGain.gain.cancelScheduledValues(now);
        activeNoteGain.gain.setTargetAtTime(0.0001, now, 0.075);
        if (activeFricGain) {
          activeFricGain.gain.cancelScheduledValues(now);
          activeFricGain.gain.setTargetAtTime(0.0001, now, 0.02);
        }
        if (activeVibGain) {
          activeVibGain.gain.cancelScheduledValues(now);
          activeVibGain.gain.setTargetAtTime(0, now, 0.03);
        }
        if (activeStrSrc) activeStrSrc.stop(now + 0.35);
        if (activeFricSrc) activeFricSrc.stop(now + 0.12);
        if (activeVibOsc) activeVibOsc.stop(now + 0.36);
      } catch {
        // Ignora se já parado
      }
    }
    scheduleIdleSuspend();
  };
  activeSlideStoppers.add(stopSlide);

  return {
    updateFreq(nextFreq) {
      if (stopped) return;
      const nextScaled = scaleFreqToA4(nextFreq, currentReferenceA4Hz);
      if (!Number.isFinite(nextScaled) || nextScaled <= 20) return;
      const deltaSemis = Math.abs(12 * Math.log2(nextScaled / Math.max(20, lastScaledFreq)));
      lastScaledFreq = nextScaled;

      if (activeStrSrc && activeCtx) {
        const now = activeCtx.currentTime;
        const ratio = Math.max(0.42, Math.min(2.5, nextScaled / baseScaled));
        activeStrSrc.playbackRate.setTargetAtTime(ratio, now, 0.014);

        if (activeFricGain) {
          const fricLevel = Math.min(0.022, deltaSemis * 0.018);
          activeFricGain.gain.setTargetAtTime(Math.max(0.0001, fricLevel), now, 0.025);
          activeFricGain.gain.setTargetAtTime(0.0001, now + 0.06, 0.045);
        }
      }
    },
    setVibrato(depthCents, rateHz = 5.6) {
      if (stopped) return;
      const safeDepth = Math.max(0, Math.min(34, Number.isFinite(depthCents) ? depthCents : 0));
      const safeRate = Math.max(3.8, Math.min(7.8, Number.isFinite(rateHz) ? rateHz : 5.6));
      targetVibDepth = safeDepth;
      targetVibRate = safeRate;
      if (activeCtx && activeVibGain && activeVibOsc) {
        const now = activeCtx.currentTime;
        activeVibGain.gain.setTargetAtTime(safeDepth, now, 0.035);
        activeVibOsc.frequency.setTargetAtTime(safeRate, now, 0.055);
      }
    },
    stop: stopSlide
  };
}

/**
 * Clique discreto de contagem prévia (Count-in) para exercícios de Risha e prática guiada.
 * @param {boolean} [isAccent=false]
 */
export function playCountInClick(isAccent = false) {
  if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
  withReadyAudio((ctx, masterDest) => {
    const now = ctx.currentTime + 0.01;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(isAccent ? 1180 : 840, now);
    osc.frequency.exponentialRampToValueAtTime(isAccent ? 620 : 480, now + 0.038);

    const mix = typeof studioIqaMixGain === "number" ? studioIqaMixGain : 0.85;
    const peak = Math.max(0.02, (isAccent ? 0.24 : 0.14) * mix);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);

    osc.connect(env);
    env.connect(masterDest);
    osc.start(now);
    osc.stop(now + 0.055);
  });
}

/**
 * Rasgueia um voicing de acorde (da corda mais grave para a mais aguda).
 * @param {{ course: number, freq: number }[]} voicingFreqs
 */
export function strumChordVoicing(voicingFreqs, opts = {}) {
  if (typeof window === "undefined" || !Array.isArray(voicingFreqs) || !voicingFreqs.length) return;
  const preserveSequence = Boolean(opts && opts.preserveSequence);
  if (!preserveSequence) {
    clearSequenceTimers();
  } else {
    clearStrumTimers();
  }
  const gen = strumGeneration;
  const seqGen = sequenceGeneration;
  unlockAudioEngine();

  const perStringVol = Number((0.26 / Math.sqrt(Math.max(1, voicingFreqs.length / 3))).toFixed(3));

  voicingFreqs.forEach((item, idx) => {
    if (!item || !Number.isFinite(Number(item.freq))) return;
    const id = window.setTimeout(() => {
      if (gen !== strumGeneration || seqGen !== sequenceGeneration) return;
      playPluckedNote(Number(item.freq), 1.55, perStringVol);
      if (idx === voicingFreqs.length - 1) {
        strumTimers = [];
        if (!preserveSequence) scheduleIdleSuspend();
      }
    }, idx * 42);
    strumTimers.push(id);
  });
}

/**
 * Arpeja um voicing de acorde nota por nota.
 * @param {{ course: number, freq: number }[]} voicingFreqs
 */
export function arpeggiateChordVoicing(voicingFreqs) {
  if (typeof window === "undefined" || !Array.isArray(voicingFreqs) || !voicingFreqs.length) return;
  clearSequenceTimers();
  const gen = sequenceGeneration;
  unlockAudioEngine();

  voicingFreqs.forEach((item, idx) => {
    if (!item || !Number.isFinite(Number(item.freq))) return;
    const id = window.setTimeout(() => {
      if (gen !== sequenceGeneration) return;
      playPluckedNote(Number(item.freq), 1.4, 0.34);
      if (idx === voicingFreqs.length - 1) {
        sequenceTimers = [];
        scheduleIdleSuspend();
      }
    }, idx * 210);
    sequenceTimers.push(id);
  });
}

/**
 * Executa uma sequência de escala / Maqam / Jins a partir da tônica `rootQ`.
 * @param {number} rootQ
 * @param {number[]} intervals
 * @param {Record<number, number>} [centsMap={}]
 */
export function playScaleSequence(rootQ, intervals, centsMap = {}) {
  if (typeof window === "undefined" || !Array.isArray(intervals) || !intervals.length) return;
  clearSequenceTimers();
  const gen = sequenceGeneration;
  unlockAudioEngine();

  const safeRootQ = (((Number(rootQ) || 0) % 24) + 24) % 24;
  const baseRootFreq = 130.81278 * Math.pow(2, safeRootQ / 24);

  intervals.forEach((intQ, idx) => {
    const safeIntQ = Number.isFinite(Number(intQ)) ? Number(intQ) : 0;
    const rawCents = centsMap && centsMap[safeIntQ];
    const centsDev = Number.isFinite(Number(rawCents)) ? Number(rawCents) : 0;
    const freq = baseRootFreq * Math.pow(2, (safeIntQ * 50 + centsDev) / 1200);
    const id = window.setTimeout(() => {
      if (gen !== sequenceGeneration) return;
      playPluckedNote(freq, idx === intervals.length - 1 ? 1.6 : 0.95, 0.36);
      if (idx === intervals.length - 1) {
        sequenceTimers = [];
        scheduleIdleSuspend();
      }
    }, idx * 320);
    sequenceTimers.push(id);
  });
}

/**
 * Executa uma frase de Taqsim (Sayr) ou caminho de 1 oitava com callback de destaque visual.
 * @param {number} rootQ
 * @param {{ interval_q: number, dur_ms?: number, accent?: boolean }[]} steps
 * @param {Record<number, number>} [centsMap={}]
 * @param {(stepIdx: number) => void} [onStepHighlight]
 */
export function playTaqsimPhrase(rootQ, steps, centsMap = {}, onStepHighlight) {
  if (typeof window === "undefined" || !Array.isArray(steps) || !steps.length) return;
  clearSequenceTimers();
  const gen = sequenceGeneration;
  unlockAudioEngine();

  const safeRootQ = (((Number(rootQ) || 0) % 24) + 24) % 24;
  const minInterval = Math.min(...steps.map(s => (Number.isFinite(Number(s?.interval_q)) ? Number(s.interval_q) : 0)));
  const baseC = minInterval >= 24 ? 65.40639 : 130.81278;
  const baseRootFreq = baseC * Math.pow(2, safeRootQ / 24);

  let elapsedMs = 0;
  steps.forEach((step, idx) => {
    const intQ = Number.isFinite(Number(step?.interval_q)) ? Number(step.interval_q) : 0;
    const rawDur = Number(step?.dur_ms);
    const durMs = Math.max(90, Math.min(4000, Number.isFinite(rawDur) && rawDur > 0 ? rawDur : 360));
    const modQ = ((intQ % 24) + 24) % 24;
    const rawCents = centsMap ? (centsMap[intQ] ?? centsMap[modQ] ?? 0) : 0;
    const centsDev = Number.isFinite(Number(rawCents)) ? Number(rawCents) : 0;
    const freq = baseRootFreq * Math.pow(2, (intQ * 50 + centsDev) / 1200);

    const id = window.setTimeout(() => {
      if (gen !== sequenceGeneration) return;
      if (typeof onStepHighlight === "function") {
        try { onStepHighlight(idx); } catch { /* isolado */ }
      }
      const isLast = idx === steps.length - 1;
      const shouldRash = Boolean(/** @type {any} */ (step)?.rash) || (durMs >= 640 && (Boolean(step?.accent) || isLast));
      if (shouldRash) {
        playRashTremolo(
          freq,
          Math.max(0.55, Math.min(1.65, (durMs / 1000) * 1.05)),
          step?.accent ? 0.37 : 0.32,
          { contour: isLast ? "decrescendo" : "swell" }
        );
      } else {
        playPluckedNote(
          freq,
          Math.max(0.75, (durMs / 1000) * 1.9),
          step?.accent ? 0.40 : 0.33,
          { risha: idx % 2 === 0 ? "DOWN" : "UP" }
        );
      }
    }, elapsedMs);
    sequenceTimers.push(id);
    elapsedMs += durMs;
  });

  const endId = window.setTimeout(() => {
    if (gen !== sequenceGeneration) return;
    if (typeof onStepHighlight === "function") {
      try { onStepHighlight(-1); } catch { /* isolado */ }
    }
    sequenceTimers = [];
    scheduleIdleSuspend();
  }, elapsedMs + 280);
  sequenceTimers.push(endId);
}

/**
 * Agenda a reprodução sequencial dos passos de uma Cadência Modal (Qafla).
 * @param {number} stepCount
 * @param {(stepIdx: number) => void} onStep
 */
export function scheduleCadenceSequence(stepCount, onStep) {
  const safeCount = Math.max(0, Math.min(64, Math.trunc(Number(stepCount) || 0)));
  if (typeof window === "undefined" || safeCount <= 0) return;
  clearSequenceTimers();
  const gen = sequenceGeneration;
  unlockAudioEngine();

  for (let i = 0; i < safeCount; i++) {
    const id = window.setTimeout(() => {
      if (gen !== sequenceGeneration) return;
      if (typeof onStep === "function") {
        try { onStep(i); } catch { /* isolado */ }
      }
      if (i === safeCount - 1) {
        sequenceTimers = [];
        scheduleIdleSuspend();
      }
    }, i * 1150);
    sequenceTimers.push(id);
  }
}

function stopDroneNodes() {
  droneGeneration += 1;
  if (!droneNodes) return;
  const old = droneNodes;
  droneNodes = null;
  try {
    const ctx = audioCtx;
    if (ctx && ctx.state !== "closed") {
      const now = ctx.currentTime;
      old.gain.gain.cancelScheduledValues(now);
      old.gain.gain.setValueAtTime(Math.max(0.0001, old.gain.gain.value), now);
      old.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      old.osc1.stop(now + 0.1);
      old.osc2.stop(now + 0.1);
      old.osc1.onended = () => {
        safeDisconnectNode(old.osc1);
        safeDisconnectNode(old.osc2);
        safeDisconnectNode(old.filter);
        safeDisconnectNode(old.gain);
      };
    } else {
      old.osc1.stop();
      old.osc2.stop();
      safeDisconnectNode(old.osc1);
      safeDisconnectNode(old.osc2);
      safeDisconnectNode(old.filter);
      safeDisconnectNode(old.gain);
    }
  } catch {
    safeDisconnectNode(old.osc1);
    safeDisconnectNode(old.osc2);
    safeDisconnectNode(old.filter);
    safeDisconnectNode(old.gain);
  }
  scheduleIdleSuspend();
}

function startDroneNodes(rootQ) {
  stopDroneNodes();
  const gen = droneGeneration;
  const safeRootQ = (((Number(rootQ) || 0) % 24) + 24) % 24;
  lastDroneRootQ = safeRootQ;
  const rootFreq = scaleFreqToA4(130.81278 * Math.pow(2, safeRootQ / 24), currentReferenceA4Hz);
  const fifthFreq = rootFreq * 1.498307;

  withReadyAudio((ctx, masterDest) => {
    if (gen !== droneGeneration) return;
    const now = ctx.currentTime + 0.015;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(rootFreq, now);
    osc2.frequency.setValueAtTime(fifthFreq, now);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(480, now);
    filter.Q.setValueAtTime(1.5, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(Math.max(0.0001, 0.11 * studioDroneMixGain), now + 0.25);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(masterDest);

    osc1.start(now);
    osc2.start(now);

    droneNodes = { osc1, osc2, filter, gain };
    if (typeof window !== "undefined") window.clearTimeout(idleSuspendTimer);
    idleSuspendTimer = undefined;
  });
}

function updateDroneButtonUI(isActive, rootQ, btnEl) {
  if (!btnEl) return;
  const safeRootQ = ((rootQ % 24) + 24) % 24;
  const rootName = PITCH_CLASSES_24[safeRootQ]?.flat || "C";
  btnEl.classList.toggle("active-toggle", isActive);
  const nextTxt = isActive ? `Drone: ${rootName}` : "Drone: OFF";
  const slot = btnEl.querySelector?.(":scope > .ui-ico-slot");
  if (slot) {
    let txtSpan = btnEl.querySelector(":scope > .ui-i18n-text");
    if (!txtSpan) {
      [...btnEl.childNodes].forEach((n) => { if (n.nodeType === 3) n.remove(); });
      txtSpan = document.createElement("span");
      txtSpan.className = "ui-i18n-text";
      slot.insertAdjacentElement("afterend", txtSpan);
    }
    txtSpan.textContent = " " + nextTxt;
  } else {
    btnEl.textContent = " " + nextTxt;
  }
}

/**
 * Liga ou desliga o Drone contínuo (Qarar + 5ª) e atualiza o botão.
 * @param {boolean} currentlyActive
 * @param {number} rootQ
 * @param {HTMLElement | null} btnEl
 * @returns {boolean}
 */
export function toggleDroneAudio(currentlyActive, rootQ, btnEl) {
  unlockAudioEngine();
  const nextActive = !currentlyActive;
  if (nextActive) {
    startDroneNodes(rootQ);
  } else {
    stopDroneNodes();
  }
  updateDroneButtonUI(nextActive, rootQ, btnEl);
  return nextActive;
}

/**
 * Para o Drone de forma idempotente (ideal para Panic / Esc e resets).
 * @param {number} [rootQ=lastDroneRootQ]
 * @param {HTMLElement | null} [btnEl=null]
 */
export function stopDroneAudio(rootQ = lastDroneRootQ, btnEl = null) {
  stopDroneNodes();
  if (btnEl) updateDroneButtonUI(false, rootQ, btnEl);
}

/**
 * Atualiza a altura do Drone caso esteja ativo.
 * @param {boolean} isActive
 * @param {number} rootQ
 * @param {HTMLElement | null} btnEl
 */
export function updateDronePitch(isActive, rootQ, btnEl) {
  updateDroneButtonUI(isActive, rootQ, btnEl);
  if (!isActive || !droneNodes || !audioCtx) return;

  const safeRootQ = ((rootQ % 24) + 24) % 24;
  lastDroneRootQ = safeRootQ;
  const rootFreq = scaleFreqToA4(130.81278 * Math.pow(2, safeRootQ / 24), currentReferenceA4Hz);
  const fifthFreq = rootFreq * 1.498307;
  const now = audioCtx.currentTime;

  droneNodes.osc1.frequency.setTargetAtTime(rootFreq, now, 0.04);
  droneNodes.osc2.frequency.setTargetAtTime(fifthFreq, now, 0.04);
}

/**
 * Síntese percussiva de Darbuka & Riq (DUM grave, TAK agudo, KAH suave).
 * @param {"DUM"|"TAK"|"KAH"|"REST"} stroke
 */
function playIqaStroke(stroke, scheduleAtSec = null, stepIdx = 0) {
  if (stroke === "REST") return;
  if (typeof document !== "undefined" && document.visibilityState === "hidden") return;

  const hum = computeHumanizedIqaStep(stepIdx, stroke, { amount: 0.72 });
  const strokeMix = Math.max(0.0001, studioIqaMixGain * hum.gainMult);

  withReadyAudio((ctx, masterDest) => {
    const baseTime = (typeof scheduleAtSec === "number" && Number.isFinite(scheduleAtSec))
      ? scheduleAtSec
      : (ctx.currentTime + 0.015);
    const now = Math.max(ctx.currentTime + 0.004, baseTime + hum.offsetMs / 1000);

    if (stroke === "DUM") {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(78, now + 0.16);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(Math.max(0.0001, 0.48 * strokeMix), now + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

      osc.connect(env);
      env.connect(masterDest);
      osc.start(now);
      osc.stop(now + 0.26);
      return;
    }

    const isTak = stroke === "TAK";
    const toneOsc = ctx.createOscillator();
    const toneEnv = ctx.createGain();
    toneOsc.type = "triangle";
    toneOsc.frequency.setValueAtTime(isTak ? 520 : 390, now);
    toneOsc.frequency.exponentialRampToValueAtTime(isTak ? 290 : 220, now + 0.055);

    toneEnv.gain.setValueAtTime(0.0001, now);
    toneEnv.gain.linearRampToValueAtTime(Math.max(0.0001, (isTak ? 0.26 : 0.15) * strokeMix), now + 0.003);
    toneEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    toneOsc.connect(toneEnv);
    toneEnv.connect(masterDest);
    toneOsc.start(now);
    toneOsc.stop(now + 0.085);

    const noiseLen = Math.floor(ctx.sampleRate * 0.055);
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLen * 0.28));
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;

    const hp = ctx.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.setValueAtTime(isTak ? 2600 : 1750, now);
    hp.Q.setValueAtTime(1.6, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(Math.max(0.0001, (isTak ? 0.22 : 0.12) * strokeMix), now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    noiseSrc.connect(hp);
    hp.connect(nGain);
    nGain.connect(masterDest);
    noiseSrc.start(now);
  });
}

/**
 * Inicia o motor rítmico Iqa' (Darbuka & Riq).
 * @param {{ pattern: { stroke: "DUM"|"TAK"|"KAH"|"REST", label: string }[] }} iqaObj
 * @param {number} bpm
 * @param {(beatIdx: number) => void} [onBeat]
 */
export function startIqaEngine(iqaObj, bpm, onBeat) {
  stopIqaEngine();
  if (typeof window === "undefined" || !iqaObj || !Array.isArray(iqaObj.pattern) || !iqaObj.pattern.length) return;
  const sessionToken = ++iqaSessionToken;
  unlockAudioEngine();
  window.clearTimeout(idleSuspendTimer);
  idleSuspendTimer = undefined;

  const bpmNum = Number(bpm);
  const safeBpm = Math.max(40, Math.min(200, Number.isFinite(bpmNum) && bpmNum > 0 ? bpmNum : 96));
  const stepSec = (60 / safeBpm) / 2;
  const LOOKAHEAD_SEC = 0.09;
  const TICK_MS = 25;
  let stepIdx = 0;
  let nextNoteTime = 0;

  const ctx0 = ensureAudioContext();
  nextNoteTime = ctx0 ? ctx0.currentTime + 0.035 : 0;

  const schedulerTick = () => {
    if (sessionToken !== iqaSessionToken) return;
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    // Se o relógio ficou atrás (ex.: retomada de aba), ressincroniza sem rajada de golpes
    if (nextNoteTime < ctx.currentTime - stepSec * 1.5) {
      nextNoteTime = ctx.currentTime + 0.025;
    }

    let guard = 0;
    while (nextNoteTime < ctx.currentTime + LOOKAHEAD_SEC && guard < 4) {
      const currentIdx = stepIdx;
      const step = iqaObj.pattern[currentIdx];
      const scheduledAt = nextNoteTime;
      if (step) {
        playIqaStroke(step.stroke, scheduledAt, currentIdx);
        if (typeof onBeat === "function") {
          const delayMs = Math.max(0, Math.round((scheduledAt - ctx.currentTime) * 1000));
          const beatTimer = window.setTimeout(() => {
            iqaBeatTimers.delete(beatTimer);
            if (sessionToken === iqaSessionToken && iqaIntervalId !== null) {
              try { onBeat(currentIdx); } catch { /* isolado */ }
            }
          }, delayMs);
          iqaBeatTimers.add(beatTimer);
        }
      }
      stepIdx = (stepIdx + 1) % iqaObj.pattern.length;
      nextNoteTime += stepSec;
      guard += 1;
    }
  };

  iqaIntervalId = window.setInterval(schedulerTick, TICK_MS);
  schedulerTick();
}

export function stopIqaEngine() {
  iqaSessionToken += 1;
  if (iqaIntervalId !== null) {
    if (typeof window !== "undefined") window.clearInterval(iqaIntervalId);
    iqaIntervalId = null;
  }
  if (typeof window !== "undefined") {
    iqaBeatTimers.forEach((id) => window.clearTimeout(id));
  }
  iqaBeatTimers.clear();
  scheduleIdleSuspend();
}

// --- Diapasão Global A4 (415–446 Hz) ---
let currentReferenceA4Hz = loadSavedA4Hz();
if (!midiMpeBridge.onInputNote) {
  midiMpeBridge.onInputNote = (ev) => {
    if (midiMpeBridge.inputThruAudio && Number.isFinite(ev?.freqHz)) {
      playPluckedNote(ev.freqHz, 1.35, Math.max(0.16, Math.min(0.85, (ev.velocity || 0.7) * 0.72)), { fromMidiIn: true });
    }
  };
}

export function setReferenceA4Hz(a4Hz) {
  currentReferenceA4Hz = clampA4Hz(a4Hz);
  if (droneNodes && audioCtx) {
    const rootFreq = scaleFreqToA4(130.81278 * Math.pow(2, lastDroneRootQ / 24), currentReferenceA4Hz);
    const now = audioCtx.currentTime;
    droneNodes.osc1.frequency.setTargetAtTime(rootFreq, now, 0.04);
    droneNodes.osc2.frequency.setTargetAtTime(rootFreq * 1.498307, now, 0.04);
  }
  return currentReferenceA4Hz;
}
export function getReferenceA4Hz() {
  return currentReferenceA4Hz;
}


/**
 * Retorna telemetria local do motor Web Audio (estado, taxa de amostragem e latências).
 */
export function getAudioEngineDiagnostics() {
  const ctx = audioCtx;
  const baseLat = ctx && typeof ctx.baseLatency === "number" ? Number((ctx.baseLatency * 1000).toFixed(1)) : null;
  const outLat = ctx && typeof /** @type {any} */ (ctx).outputLatency === "number"
    ? Number((/** @type {any} */ (ctx).outputLatency * 1000).toFixed(1))
    : null;
  return {
    state: ctx ? ctx.state : "idle-uninitialized",
    sampleRate: ctx ? ctx.sampleRate : null,
    baseLatencyMs: baseLat,
    outputLatencyMs: outLat,
    timbreProfile: activeTimbreProfile,
    doubleCourseMode: activeDoubleCourseMode,
    sympatheticResonance: sympatheticResonanceEnabled,
    sympatheticCoursesCount: sympatheticOpenCoursesHz.length,
    a4Hz: typeof getReferenceA4Hz === "function" ? getReferenceA4Hz() : 440,
    droneActive: droneNodes !== null,
    iqaActive: iqaIntervalId !== null,
    micSessionActive: Boolean(isMicSessionActive),
    needsRebuild: Boolean(needsContextRebuild),
    rebuildCount: contextRebuildCount,
    activeSequenceTimers: sequenceTimers.length,
    activeIqaBeatTimers: iqaBeatTimers.size,
    activeRashCount: activeRashStoppers.length,
    activeSlideCount: activeSlideStoppers.size,
    clockCheckPending: Boolean(clockCheckPending),
    idleSuspendArmed: idleSuspendTimer !== undefined,
    sequenceGeneration,
    droneGeneration,
    iqaSessionToken
  };
}

// --- Mixer Independente de Estúdio (Oud · Drone · Iqa' — v3.29.0) ---
let studioOudMixGain = 1.0;
let studioDroneMixGain = 1.0;
let studioIqaMixGain = 1.0;
let studioRoomMixGain = 0.7;

/**
 * Atualiza os multiplicadores independentes do Mixer (Oud · Drone · Iqa' · Sala).
 * @param {{ oud?: number, drone?: number, iqa?: number, room?: number }} [levels]
 */
export function setStudioMixerLevels(levels = {}) {
  if (!levels || typeof levels !== "object") return getStudioMixerLevels();
  if (typeof levels.oud === "number" && Number.isFinite(levels.oud)) {
    studioOudMixGain = Math.max(0, Math.min(1.5, levels.oud));
    if (oudBodyInput && audioCtx) {
      oudBodyInput.gain.setTargetAtTime(studioOudMixGain, audioCtx.currentTime, 0.03);
    }
  }
  if (typeof levels.drone === "number" && Number.isFinite(levels.drone)) {
    studioDroneMixGain = Math.max(0, Math.min(1.5, levels.drone));
    if (typeof droneNodes !== "undefined" && droneNodes && typeof audioCtx !== "undefined" && audioCtx) {
      const now = audioCtx.currentTime;
      droneNodes.gain.gain.cancelScheduledValues(now);
      droneNodes.gain.gain.setTargetAtTime(0.11 * studioDroneMixGain, now, 0.04);
    }
  }
  if (typeof levels.iqa === "number" && Number.isFinite(levels.iqa)) {
    studioIqaMixGain = Math.max(0, Math.min(1.5, levels.iqa));
  }
  if (typeof levels.room === "number" && Number.isFinite(levels.room)) {
    studioRoomMixGain = Math.max(0, Math.min(1.5, levels.room));
    syncRoomReverbToProfile();
  }
  return getStudioMixerLevels();
}

export function getStudioMixerLevels() {
  return { oud: studioOudMixGain, drone: studioDroneMixGain, iqa: studioIqaMixGain, room: studioRoomMixGain };
}

export function setMasterSignalConfig(patch = {}) {
  masterSignalConfig = normalizeMasterConfig(patch, masterSignalConfig);
  if (masterSignalRack) masterSignalRack.applyConfig(masterSignalConfig);
  const saved = loadSavedSignalChainState();
  saveSignalChainState({ capture: saved.capture, master: masterSignalConfig }, { broadcast: true });
  return { ...masterSignalConfig };
}

export function getMasterSignalConfig() {
  return { ...masterSignalConfig };
}

export function applyMasterFxPreset(presetId) {
  if (masterSignalRack) {
    masterSignalConfig = masterSignalRack.applyPreset(presetId);
  } else {
    masterSignalConfig = normalizeMasterConfig({ presetId }, masterSignalConfig);
  }
  const saved = loadSavedSignalChainState();
  saveSignalChainState({ capture: saved.capture, master: masterSignalConfig }, { broadcast: true });
  return { ...masterSignalConfig };
}
