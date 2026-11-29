// @ts-check
/**
 * rhythmTransport.js — Tap Tempo, Speed Trainer, Count-in & Mixer (v3.29.0)
 *
 * Módulo puro para cálculo de andamento por toque (Tap Tempo), progressão
 * automática de velocidade/BPM (Speed Trainer), contagem prévia (Count-in) e
 * níveis do mixer independente (Oud · Drone · Iqa').
 */

export const MIXER_STORAGE_KEY = "oud_studio_mixer_v1";

export const DEFAULT_MIXER_LEVELS = Object.freeze({
  oud: 1.0,
  drone: 1.0,
  iqa: 1.0
});

/**
 * Normaliza um nível de volume (0.0 a 1.5, arredondado a 2 casas).
 * @param {any} val
 * @param {number} fallback
 */
export function clampGainLevel(val, fallback = 1.0) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(1.5, Math.round(n * 100) / 100));
}

export function loadMixerLevels() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return { ...DEFAULT_MIXER_LEVELS };
    const raw = window.localStorage.getItem(MIXER_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_MIXER_LEVELS };
    const p = JSON.parse(raw);
    return {
      oud: clampGainLevel(p?.oud, DEFAULT_MIXER_LEVELS.oud),
      drone: clampGainLevel(p?.drone, DEFAULT_MIXER_LEVELS.drone),
      iqa: clampGainLevel(p?.iqa, DEFAULT_MIXER_LEVELS.iqa)
    };
  } catch {
    return { ...DEFAULT_MIXER_LEVELS };
  }
}

/**
 * @param {{ oud?: number, drone?: number, iqa?: number }} levels
 */
export function saveMixerLevels(levels) {
  const clean = {
    oud: clampGainLevel(levels?.oud, DEFAULT_MIXER_LEVELS.oud),
    drone: clampGainLevel(levels?.drone, DEFAULT_MIXER_LEVELS.drone),
    iqa: clampGainLevel(levels?.iqa, DEFAULT_MIXER_LEVELS.iqa)
  };
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(MIXER_STORAGE_KEY, JSON.stringify(clean));
    }
  } catch {}
  return clean;
}

/**
 * Calcula BPM a partir de timestamps de toques sucessivos (ms).
 * Ignora intervalos < 220 ms ou > 2500 ms (reinicia janela quando há pausa longa).
 * @param {number[]} timestampsMs
 * @param {number} [minBpm=50]
 * @param {number} [maxBpm=175]
 * @returns {{ bpm: number | null, nextTimestamps: number[] }}
 */
export function computeTapTempoFromTaps(timestampsMs, minBpm = 50, maxBpm = 175) {
  const list = Array.isArray(timestampsMs) ? timestampsMs.filter((t) => Number.isFinite(t)) : [];
  if (list.length < 2) return { bpm: null, nextTimestamps: list.slice(-6) };

  const last = list[list.length - 1];
  const prev = list[list.length - 2];
  const gap = last - prev;
  if (gap < 220 || gap > 2500) {
    return { bpm: null, nextTimestamps: [last] };
  }

  // Mantém apenas os intervalos contíguos mais recentes (até 6 toques / 5 intervalos)
  const recent = list.slice(-6);
  const intervals = [];
  for (let i = 1; i < recent.length; i++) {
    const dt = recent[i] - recent[i - 1];
    if (dt >= 220 && dt <= 2500) intervals.push(dt);
    else intervals.length = 0;
  }
  if (!intervals.length) return { bpm: null, nextTimestamps: [last] };

  const avgMs = intervals.reduce((a, b) => a + b, 0) / intervals.length;
  const rawBpm = Math.round(60000 / avgMs);
  const clamped = Math.max(minBpm, Math.min(maxBpm, rawBpm));
  return { bpm: clamped, nextTimestamps: recent };
}

/**
 * Calcula o próximo BPM no Speed Trainer após `completedCycles` voltas/compassos.
 * @param {{
 *   enabled?: boolean,
 *   startBpm: number,
 *   targetBpm: number,
 *   stepBpm: number,
 *   cyclesPerStep: number,
 *   completedCycles: number
 * }} cfg
 */
export function computeSpeedTrainerBpm(cfg) {
  const startBpm = Math.max(50, Math.min(175, Math.round(Number(cfg?.startBpm) || 80)));
  const targetBpm = Math.max(startBpm, Math.min(175, Math.round(Number(cfg?.targetBpm) || 120)));
  const stepBpm = Math.max(1, Math.min(25, Math.round(Number(cfg?.stepBpm) || 4)));
  const cyclesPerStep = Math.max(1, Math.min(16, Math.round(Number(cfg?.cyclesPerStep) || 2)));
  const cycles = Math.max(0, Math.trunc(Number(cfg?.completedCycles) || 0));

  if (!cfg?.enabled) return startBpm;
  const stepsTaken = Math.floor(cycles / cyclesPerStep);
  return Math.min(targetBpm, startBpm + stepsTaken * stepBpm);
}

/**
 * Retorna a duração em ms de um pulso (beat) para um dado BPM e fator de velocidade.
 * @param {number} bpm
 * @param {number} [speed=1]
 */
export function computeBeatDurationMs(bpm, speed = 1) {
  const safeBpm = Math.max(40, Math.min(220, Number(bpm) || 90));
  const safeSpd = Math.max(0.25, Math.min(2.0, Number(speed) || 1));
  return (60000 / safeBpm) / safeSpd;
}
