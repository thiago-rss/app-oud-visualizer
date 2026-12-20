import { studyT } from "../core/i18nStudyLocales.js";
// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
import { safeJsonParse, formatMmSs as formatMmSsCanonical, computeRootFreqHz } from "../core/uiRuntime.js";
/**
 * studyCoachView.js — Tutor Ativo de Prática para o Guia de Estudos (v3.18.0)
 *
 * Funcionalidades:
 * - 3 Estágios de Domínio por lição (Iniciado · Em Prática · Dominado)
 * - Caderno de Anotações Pessoais por Lição (salvo em localStorage)
 * - Rotina de Aquecimento Diário (10 min: 3m Afinação/Escala · 4m Posição/Técnica · 3m Sayr/Improviso)
 * - Checkpoints Práticos ao Vivo via detector YIN 24-TET (Mic / Linha DI) com precisão média em cents
 * - Modo Call & Response em 3 velocidades (0.65x · 0.85x · 1.0x) com avaliação YIN ao vivo
 * - Comparador Auditivo A/B (Intervalos / Microtons) calibrado pelo Diapasão A4 global
 */

import { showToast } from "./toastView.js";
import { buildFullBackupJson, importFullBackupJson } from "../core/sessionSnapshots.js";
import { getAllStudyLessons, localizeStudyLesson } from "../core/studyGuide.js";

import { setSafeHtml } from '../core/safeDom.js';
export const MASTERY_STORAGE_KEY = "oud_study_mastery_v1";
export const NOTES_STORAGE_KEY = "oud_study_lesson_notes_v1";
export const PRACTICE_STATS_STORAGE_KEY = "oud_study_practice_stats_v1";
export const PRACTICE_JOURNAL_STORAGE_KEY = "oud_practice_journal_v1";

function getTodayIsoDate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function loadPracticeJournal() {
  const raw = loadJsonMap(PRACTICE_JOURNAL_STORAGE_KEY);
  const days = Array.isArray(raw.days) ? raw.days.filter((x) => typeof x === "string") : [];
  const sessions = Number.isFinite(Number(raw.sessions)) ? Math.max(0, Math.trunc(Number(raw.sessions))) : 0;
  const minutes = Number.isFinite(Number(raw.minutes)) ? Math.max(0, Math.round(Number(raw.minutes))) : 0;
  return { days, sessions, minutes, lastDate: typeof raw.lastDate === "string" ? raw.lastDate : "" };
}

function recordPracticeJournalActivity(addMinutes = 0, countSession = false) {
  const j = loadPracticeJournal();
  const today = getTodayIsoDate();
  if (!j.days.includes(today)) {
    j.days.push(today);
    j.days = j.days.slice(-180);
  }
  if (countSession || j.lastDate !== today) {
    j.sessions += 1;
  }
  if (addMinutes > 0) {
    j.minutes += addMinutes;
  }
  j.lastDate = today;
  saveJsonMap(PRACTICE_JOURNAL_STORAGE_KEY, j);
  return j;
}


export const MASTERY_STAGES = Object.freeze({
  STARTED: "STARTED",
  PRACTICING: "PRACTICING",
  MASTERED: "MASTERED"
});

const CALL_RESP_SPEEDS = [0.65, 0.85, 1.0];

function loadJsonMap(key) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return {};
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = safeJsonParse(raw, { maxBytes: 256 * 1024, fallback: {} });
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveJsonMap(key, obj) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(obj));
  } catch {
    // quota / modo privado
  }
}

/**
 * @param {any} deps
 */
export function createStudyCoachController(deps) {
  let activeDrillTab = "callresp";
  let coachExpanded = true;
  let studyPaneListenerBound = false;
  let masteryMap = loadJsonMap(MASTERY_STORAGE_KEY);
  let notesMap = loadJsonMap(NOTES_STORAGE_KEY);
  let statsMap = loadJsonMap(PRACTICE_STATS_STORAGE_KEY);

  /** @type {string | null} */
  let checkpointLessonId = null;
  let checkpointStep = 0;
  let lastCheckpointHitTs = 0;
  /** @type {number[]} */
  let checkpointErrors = [];

  /** @type {{ active: boolean, remainingSec: number, phaseIdx: number, timerId: number | null }} */
  let warmup = { active: false, remainingSec: 600, phaseIdx: 0, timerId: null };

  /**
   * Estado do Modo Call & Response (3 velocidades + validação YIN opcional)
   * @type {{
   *   active: boolean,
   *   speed: number,
   *   phase: "IDLE" | "CALL" | "RESPONSE",
   *   motif: { pcQ: number, absQ: number, label: string, freqHz: number }[],
   *   activeCallIdx: number,
   *   matchedIndices: Set<number>,
   *   responseErrors: number[],
   *   lastHitTs: number,
   *   lastHitPcQ: number | null,
   *   phaseStartTs: number,
   *   phaseDurationMs: number,
   *   lastSummary: { hits: number, total: number, avgCents: number | null } | null,
   *   timers: number[],
   *   progressIntervalId: number | null
   * }}
   */
  let callResp = {
    active: false,
    speed: 0.85,
    phase: "IDLE",
    motif: [],
    activeCallIdx: -1,
    matchedIndices: new Set(),
    responseErrors: [],
    lastHitTs: 0,
    lastHitPcQ: null,
    phaseStartTs: 0,
    phaseDurationMs: 0,
    lastSummary: null,
    timers: [],
    progressIntervalId: null
  };

  const getLang = () => deps.getState?.()?.lang || "pt";
  const isEn = () => getLang() !== "pt";
  const stageLabel = (lg, stg) => stg === MASTERY_STAGES.MASTERED ? studyT(lg, "scStageMastered") : (stg === MASTERY_STAGES.PRACTICING ? studyT(lg, "scStagePracticing") : studyT(lg, "scStageStarted"));

  /**
   * @param {string} lessonId
   */
  function getMastery(lessonId) {
    if (!lessonId) return MASTERY_STAGES.STARTED;
    return masteryMap[lessonId] || MASTERY_STAGES.STARTED;
  }

  /**
   * @param {string} lessonId
   * @param {"STARTED"|"PRACTICING"|"MASTERED"} stage
   */
  function setMastery(lessonId, stage) {
    if (!lessonId) return;
    masteryMap[lessonId] = stage;
    saveJsonMap(MASTERY_STORAGE_KEY, masteryMap);
    recordPracticeJournalActivity(0, false);
    if (typeof window !== "undefined" && !studyPaneListenerBound) {
      studyPaneListenerBound = true;
      window.addEventListener("oud:study-pane-rendered", () => {
        renderCoachStrip();
      });
    }
    renderCoachStrip();
    showToast(
      studyT(getLang(), "scMasteryToast", { stage: stageLabel(getLang(), stage) }),
      { type: "success", icon: "sparkle", durationMs: 1600 }
    );
  }

  /**
   * Registra estatística de prática (timestamp + precisão média em cents) por lição.
   * @param {string} lessonId
   * @param {number | null} avgCents
   */
  function recordPracticeSession(lessonId, avgCents) {
    if (!lessonId) return;
    const prev = statsMap[lessonId] || { sessions: 0, lastPracticedAt: 0, bestAvgCents: null, lastAvgCents: null };
    const cleanAvg = typeof avgCents === "number" && Number.isFinite(avgCents) ? Number(avgCents.toFixed(1)) : null;
    const nextBest = cleanAvg === null
      ? prev.bestAvgCents
      : (prev.bestAvgCents === null ? cleanAvg : Math.min(prev.bestAvgCents, cleanAvg));
    statsMap[lessonId] = {
      sessions: (prev.sessions || 0) + 1,
      lastPracticedAt: Date.now(),
      lastAvgCents: cleanAvg,
      bestAvgCents: nextBest
    };
    saveJsonMap(PRACTICE_STATS_STORAGE_KEY, statsMap);
  }

  /**
   * @param {string} lessonId
   */
  function getLessonNote(lessonId) {
    if (!lessonId) return "";
    return String(notesMap[lessonId] || "");
  }

  /**
   * @param {string} lessonId
   * @param {string} text
   */
  function setLessonNote(lessonId, text) {
    if (!lessonId) return;
    notesMap[lessonId] = String(text || "").slice(0, 400);
    saveJsonMap(NOTES_STORAGE_KEY, notesMap);
  }

  function resolveCurrentLesson() {
    const lessons = typeof deps.getAllStudyLessons === "function" ? deps.getAllStudyLessons() : [];
    const activeId = typeof deps.getActiveLessonId === "function" ? deps.getActiveLessonId() : null;
    if (activeId) {
      const found = lessons.find((l) => l.id === activeId);
      if (found) return found;
    }
    return lessons[0] || { id: "les_01", titlePt: "Fundação", titleEn: "Foundation" };
  }

  function getA4Scale() {
    const a4 = Number(deps.getA4Hz?.());
    return Number.isFinite(a4) && a4 >= 400 && a4 <= 460 ? a4 / 440 : 1;
  }

  const getRootFreqHz = () => computeRootFreqHz((deps.getState?.() || {}).rootQ, deps.getA4Hz?.() || 440);

  /**
   * @param {"A" | "B"} kind
   */
  function playContrastAB(kind) {
    const rootHz = getRootFreqHz();
    const qDelta = kind === "A" ? 6 : 7;
    deps.onSuspendPitch?.(1150);
    deps.playFreq?.(rootHz, 0.55);
    window.setTimeout(() => {
      deps.playFreq?.(rootHz * Math.pow(2, qDelta / 24), 0.85);
    }, 340);
    showToast(
      studyT(getLang(), kind === "A" ? "scContrastAToast" : "scContrastBToast"),
      { type: "info", icon: kind === "A" ? "A" : "B", durationMs: 1600 }
    );
  }

  /**
   * Monta um motivo de 4 notas derivado da estrutura modal ativa (ou fallback 24-TET).
   */
  function buildMotifForActiveState() {
    if (typeof deps.getActiveMotif === "function") {
      const custom = deps.getActiveMotif();
      if (Array.isArray(custom) && custom.length >= 2) {
        return custom.slice(0, 5);
      }
    }
    const st = deps.getState?.() || {};
    const rq = ((Number(st.rootQ) || 0) % 24 + 24) % 24;
    const pcs = typeof deps.getPitchClasses24 === "function" ? deps.getPitchClasses24() : [];
    const scale = getA4Scale();
    const steps = [0, 4, 7, 10];
    return steps.map((q) => {
      const pcQ = (rq + q) % 24;
      const absQ = 24 + rq + q;
      const pc = pcs[pcQ] || { flat: `Q${pcQ}` };
      return {
        pcQ,
        absQ,
        label: pc.flat || `Q${pcQ}`,
        freqHz: 65.406391325 * scale * Math.pow(2, absQ / 24)
      };
    });
  }

  function clearCallResponseTimers() {
    callResp.timers.forEach((id) => window.clearTimeout(id));
    callResp.timers = [];
    if (callResp.progressIntervalId !== null) {
      window.clearInterval(callResp.progressIntervalId);
      callResp.progressIntervalId = null;
    }
  }

  function updateCallRespProgressDom() {
    if (typeof document === "undefined" || !callResp.active) return;
    const barFill = document.getElementById("sa-cr-progress-fill");
    const timerLbl = document.getElementById("sa-cr-timer");
    if (!barFill && !timerLbl) return;
    const elapsed = Math.max(0, performance.now() - callResp.phaseStartTs);
    const dur = Math.max(1, callResp.phaseDurationMs);
    const pct = Math.min(100, (elapsed / dur) * 100);
    if (barFill) barFill.style.width = `${pct.toFixed(1)}%`;
    if (timerLbl) {
      const remSec = Math.max(0, (dur - elapsed) / 1000);
      timerLbl.textContent = `${remSec.toFixed(1)}s`;
    }
  }

  function runCallResponseCycle() {
    if (!callResp.active) return;
    clearCallResponseTimers();

    callResp.motif = buildMotifForActiveState();
    callResp.phase = "CALL";
    callResp.activeCallIdx = -1;
    callResp.matchedIndices = new Set();
    callResp.responseErrors = [];
    callResp.lastHitTs = 0;
    callResp.lastHitPcQ = null;

    const sp = Math.max(0.5, Math.min(1.25, callResp.speed || 0.85));
    const stepMs = Math.round(460 / sp);
    const noteDurSec = Math.max(0.32, Math.min(0.85, (stepMs * 0.9) / 1000));
    const callTotalMs = callResp.motif.length * stepMs + 220;
    const respTotalMs = Math.max(2200, Math.round(callTotalMs * 1.25));

    callResp.phaseStartTs = performance.now();
    callResp.phaseDurationMs = callTotalMs;

    // Suspende detecção YIN durante o CALL no modo microfone para evitar eco
    deps.onSuspendPitch?.(callTotalMs + 140);

    callResp.motif.forEach((note, idx) => {
      const tId = window.setTimeout(() => {
        if (!callResp.active) return;
        callResp.activeCallIdx = idx;
        deps.playFreq?.(note.freqHz, noteDurSec);
      }, idx * stepMs + 60);
      callResp.timers.push(tId);
    });

    // Inicia fase RESPONSE ("Sua vez no Oud")
    const toRespId = window.setTimeout(() => {
      if (!callResp.active) return;
      callResp.phase = "RESPONSE";
      callResp.activeCallIdx = -1;
      callResp.phaseStartTs = performance.now();
      callResp.phaseDurationMs = respTotalMs;

      callResp.progressIntervalId = window.setInterval(updateCallRespProgressDom, 80);

      const finishId = window.setTimeout(() => {
        if (!callResp.active) return;
        const listeningNow = Boolean(deps.isPitchListening?.());
        if (listeningNow) {
          const hits = callResp.matchedIndices.size;
          const total = callResp.motif.length;
          const avgCents = callResp.responseErrors.length
            ? callResp.responseErrors.reduce((a, b) => a + b, 0) / callResp.responseErrors.length
            : null;
          callResp.lastSummary = { hits, total, avgCents };
          const curLes = resolveCurrentLesson();
          if (hits > 0 && curLes?.id) {
            recordPracticeSession(curLes.id, avgCents);
          }
        }
        runCallResponseCycle();
      }, respTotalMs);
      callResp.timers.push(finishId);
    }, callTotalMs);

    callResp.timers.push(toRespId);
    callResp.progressIntervalId = window.setInterval(updateCallRespProgressDom, 80);
  }

  /**
   * @param {number} [speed]
   */
  function startCallResponse(speed) {
    if (typeof speed === "number" && Number.isFinite(speed)) {
      callResp.speed = speed;
    }
    callResp.active = true;
    callResp.lastSummary = null;
    runCallResponseCycle();
    showToast(
      studyT(getLang(), "scCallRespStart", { speed: callResp.speed }),
      { type: "info", icon: "loop", durationMs: 2000 }
    );
  }

  function stopCallResponse(silent = false) {
    if (!callResp.active && callResp.phase === "IDLE") return;
    clearCallResponseTimers();
    callResp.active = false;
    callResp.phase = "IDLE";
    callResp.activeCallIdx = -1;
    if (!silent) {
      showToast(
        studyT(getLang(), "scCallRespStop"),
        { type: "info", icon: "stop", durationMs: 1400 }
      );
    }
  }

  /**
   * @param {string} lessonId
   */
  function toggleLiveCheckpoint(lessonId) {
    if (checkpointLessonId === lessonId) {
      checkpointLessonId = null;
      checkpointStep = 0;
      checkpointErrors = [];
      return;
    }
    checkpointLessonId = lessonId;
    checkpointStep = 0;
    checkpointErrors = [];
    showToast(
      studyT(getLang(), "scCpReady"),
      { type: "success", icon: "target", durationMs: 2000 }
    );
  }

  /**
   * @param {any} detection
   */
  function onLiveDetection(detection) {
    if (!detection || !detection.active || detection.isHolding) return;
    const absOff = Math.abs(Number(detection.centsOff) || 0);
    const now = Date.now();

    // 1) Validação ao vivo na fase RESPONSE do Call & Response
    if (callResp.active && callResp.phase === "RESPONSE" && callResp.motif.length) {
      if (absOff <= 22 && detection.inScale !== false) {
        const detPcQ = typeof detection.playedPitchClassQ === "number"
          ? detection.playedPitchClassQ
          : detection.pitchClassQ;
        const matchIdx = callResp.motif.findIndex(
          (n, idx) => !callResp.matchedIndices.has(idx) && n.pcQ === detPcQ
        );
        if (matchIdx !== -1 && (now - callResp.lastHitTs >= 240 || callResp.lastHitPcQ !== detPcQ)) {
          callResp.matchedIndices.add(matchIdx);
          callResp.responseErrors.push(absOff);
          callResp.lastHitTs = now;
          callResp.lastHitPcQ = detPcQ;
        }
      }
    }

    // 2) Validação dos Checkpoints YIN da lição
    if (!checkpointLessonId) return;
    if (detection.status !== "IN_TUNE" && detection.status !== "CLOSE") return;
    if (absOff > 20) return;

    if (now - lastCheckpointHitTs < 650) return;
    lastCheckpointHitTs = now;

    if (checkpointStep < 3) {
      checkpointStep += 1;
      checkpointErrors.push(absOff);
      if (checkpointStep >= 3) {
        const avg = checkpointErrors.reduce((a, b) => a + b, 0) / checkpointErrors.length;
        recordPracticeSession(checkpointLessonId, avg);
        if (masteryMap[checkpointLessonId] !== MASTERY_STAGES.MASTERED) {
          masteryMap[checkpointLessonId] = MASTERY_STAGES.PRACTICING;
          saveJsonMap(MASTERY_STORAGE_KEY, masteryMap);
        }
        showToast(
          studyT(getLang(), "scCpDone", { avg: avg.toFixed(1) }),
          { type: "success", icon: "✓", durationMs: 2600 }
        );
      }
    }
  }

  function startWarmup10Min() {
    if (warmup.timerId !== null) {
      window.clearInterval(warmup.timerId);
      warmup.timerId = null;
    }
    if (warmup.active) {
      warmup.active = false;
      return;
    }

    warmup = { active: true, remainingSec: 600, phaseIdx: 0, timerId: null };
    const lesson = resolveCurrentLesson();
    if (lesson?.id && typeof deps.onApplyLesson === "function") {
      deps.onApplyLesson(lesson.id);
    }

    warmup.timerId = window.setInterval(() => {
      if (!warmup.active) return;
      warmup.remainingSec = Math.max(0, warmup.remainingSec - 1);
      if (warmup.remainingSec > 420) warmup.phaseIdx = 0;
      else if (warmup.remainingSec > 180) warmup.phaseIdx = 1;
      else warmup.phaseIdx = 2;

      if (warmup.remainingSec === 0) {
        warmup.active = false;
        if (warmup.timerId !== null) window.clearInterval(warmup.timerId);
        warmup.timerId = null;
        if (lesson?.id) recordPracticeSession(lesson.id, null);
        showToast(
          studyT(getLang(), "scWarmupDone"),
          { type: "success", icon: "timer" }
        );
      }
    }, 1000);

    showToast(
      studyT(getLang(), "scWarmupStart"),
      { type: "info", icon: "timer", durationMs: 1800 }
    );
  }

  /** @param {number} sec */
  const formatMmSs = (sec) => formatMmSsCanonical(sec, { padMinutes: true });

  function renderCoachStrip() {
    if (typeof document === "undefined") return;
    const host = document.getElementById("study-coach-host-slot");
    if (!host) return;

    document.querySelectorAll("#sa-study-coach-strip").forEach((el) => {
      if (el.parentElement !== host) el.remove();
    });
    let strip = host.querySelector("#sa-study-coach-strip");
    if (!strip) {
      strip = document.createElement("div");
      strip.id = "sa-study-coach-strip";
      strip.className = "sa-study-coach-strip";
      host.appendChild(strip);
    }

    const lg = getLang();
    const en = lg !== "pt";
    const lesson = resolveCurrentLesson();
    const lesId = lesson.id;
    const locLesObj = localizeStudyLesson(lg, lesson);
    const lesTitle = locLesObj?.title || lesson.titleEn || lesson.titlePt || lesId;
    const stage = getMastery(lesId);
    const noteText = getLessonNote(lesId);
    const cpArmed = checkpointLessonId === lesId;
    const listeningNow = Boolean(deps.isPitchListening?.());
    const savedStat = statsMap[lesId] || null;

    const phasesLoc = [studyT(lg, "scPhase1"), studyT(lg, "scPhase2"), studyT(lg, "scPhase3")];
    const phaseLbl = phasesLoc[warmup.phaseIdx] || phasesLoc[0];

    const cpLabels = [studyT(lg, "scCp1"), studyT(lg, "scCp2"), studyT(lg, "scCp3")];

    const cpAvg = checkpointErrors.length
      ? checkpointErrors.reduce((a, b) => a + b, 0) / checkpointErrors.length
      : null;

    const cpChipsHtml = cpLabels
      .map((lbl, idx) => {
        const done = cpArmed && checkpointStep > idx;
        const cur = cpArmed && checkpointStep === idx;
        return `<span class="sa-cp-chip ${done ? "is-done" : (cur ? "is-cur" : "")}">${done ? "✓" : "○"} ${lbl}</span>`;
      })
      .join("");

    const cpMetaHtml = cpAvg !== null
      ? `<span class="sa-cp-metric">±${cpAvg.toFixed(1)}¢ ${studyT(lg, "scAvgShort")}</span>`
      : (!listeningNow
        ? `<button type="button" id="sa-btn-open-mic-from-cp" class="sa-mini-chip">${uiIcon("mic", { size: 14 })} ${studyT(lg, "scEnableMic")}</button>`
        : "");

    const speedButtonsHtml = CALL_RESP_SPEEDS.map((sp) => `
      <button type="button" class="sa-mini-chip sa-cr-speed-btn ${callResp.speed === sp ? "is-active" : ""}" data-sa-cr-speed="${sp}">
        ${sp.toFixed(2).replace(/0$/, "")}×
      </button>
    `).join("");

    let callRespBarHtml = "";
    if (callResp.active) {
      const isCall = callResp.phase === "CALL";
      const phaseBadge = isCall
        ? studyT(lg, "scListenMotif")
        : studyT(lg, "scYourTurn");
      const motifHtml = callResp.motif.map((n, idx) => {
        const isPlayingNow = isCall && callResp.activeCallIdx === idx;
        const isMatched = !isCall && callResp.matchedIndices.has(idx);
        return `<span class="sa-cr-note ${isPlayingNow ? "is-playing" : ""} ${isMatched ? "is-matched" : ""}">${isMatched ? "✓ " : ""}${n.label}</span>`;
      }).join("");

      const summaryHtml = callResp.lastSummary
        ? `<span class="sa-cp-metric">${studyT(lg, "scLastShort")}: ${callResp.lastSummary.hits}/${callResp.lastSummary.total}${callResp.lastSummary.avgCents !== null ? ` · ±${callResp.lastSummary.avgCents.toFixed(1)}¢` : ""}</span>`
        : (!listeningNow
          ? `<button type="button" id="sa-btn-open-mic-from-cr" class="sa-mini-chip">${uiIcon("mic", { size: 14 })} ${studyT(lg, "scScoreLive")}</button>`
          : "");

      callRespBarHtml = `
        <div class="sa-cr-bar ${isCall ? "is-call" : "is-response"}">
          <div class="sa-cr-head">
            <span class="sa-cr-phase-badge">${phaseBadge}</span>
            <div class="sa-cr-motif">${motifHtml}</div>
            <div class="sa-cr-speeds" role="group" aria-label="${studyT(lg, "scCrSpeedAria")}">
              ${speedButtonsHtml}
              <span id="sa-cr-timer" class="sa-cr-timer">0.0s</span>
              ${summaryHtml}
            </div>
          </div>
          <div class="sa-cr-progress-track">
            <div id="sa-cr-progress-fill" class="sa-cr-progress-fill" style="width:0%"></div>
          </div>
        </div>
      `;
    }

    const statBadgeHtml = savedStat && savedStat.bestAvgCents !== null
      ? `<span class="sa-coach-stat-pill" title="${studyT(lg, "scBestPrecisionTitle")}">${uiIcon("target", { size: 14 })} ±${savedStat.bestAvgCents}¢</span>`
      : "";

    const isCoachOpen = coachExpanded || cpArmed || Boolean(callResp?.active) || Boolean(warmup?.active);
    const stageBadge = stageLabel(lg, stage);
    const inPracticeTab = Boolean(host.closest(".study-subpane-practice")) || host.getAttribute("data-coach-tab") === "practice";
    const curDrill = (callResp?.active)
      ? "callresp"
      : (cpArmed ? "yin" : (warmup?.active ? "warmup" : activeDrillTab));

    const drillTabs = [
      { id: "etude", icon: "risha", label: studyT(lg, "scDrillEtude"), sub: studyT(lg, "scDrillEtudeSub") },
      { id: "callresp", icon: "loop", label: studyT(lg, "scDrillCr"), sub: studyT(lg, "scDrillCrSub") },
      { id: "yin", icon: "mic", label: studyT(lg, "scDrillYin"), sub: studyT(lg, "scDrillYinSub") },
      { id: "warmup", icon: "headphones", label: studyT(lg, "scDrillWarm"), sub: studyT(lg, "scDrillWarmSub") }
    ];

    const drillSwitcherHtml = `
      <div class="sa-drill-switcher" role="tablist" aria-label="${studyT(lg, "scDrillAria")}">
        ${drillTabs.map((dt) => `
          <button type="button" class="sa-drill-card-btn ${curDrill === dt.id ? "is-active" : ""}" data-sa-drill="${dt.id}" role="tab" aria-selected="${curDrill === dt.id ? "true" : "false"}">
            <span class="sa-drill-card-icon" aria-hidden="true">${uiIcon(dt.icon, { size: 16 })}</span>
            <span class="sa-drill-card-meta">
              <strong>${dt.label}</strong>
              <small>${dt.sub}</small>
            </span>
          </button>
        `).join("")}
      </div>
    `;

    const etudeSlotHtml = `<div id="study-etude-host-slot" class="study-etude-host-slot" ${curDrill === "etude" ? "" : "hidden"}></div>`;

    const callRespPanelHtml = `
      <div class="sa-drill-panel" ${curDrill === "callresp" ? "" : "hidden"}>
        <div class="sa-drill-panel-head">
          <div class="sa-drill-panel-title">
            <strong>${uiIcon("loop", { size: 14 })} ${studyT(lg, "scDrillCr")}</strong>
            <small>${studyT(lg, "scCrDesc")}</small>
          </div>
          <div class="sa-cr-controls-row">
            <button type="button" id="sa-btn-call-resp" class="sa-drill-primary-btn ${callResp.active ? "is-active" : ""}">
              ${callResp.active ? studyT(lg, "scStop") : studyT(lg, "scStartExercise")}
            </button>
            <div class="sa-cr-speeds" role="group" aria-label="${studyT(lg, "scSpeedAria")}">
              ${speedButtonsHtml}
            </div>
            ${!listeningNow ? `<button type="button" id="sa-btn-open-mic-from-cr" class="sa-mini-chip">${uiIcon("mic", { size: 14 })} ${studyT(lg, "scScoreLive")}</button>` : ""}
          </div>
        </div>
        ${callRespBarHtml || ""}
      </div>
    `;

    const yinPanelHtml = `
      <div class="sa-drill-panel" ${curDrill === "yin" ? "" : "hidden"}>
        <div class="sa-drill-panel-head">
          <div class="sa-drill-panel-title">
            <strong>${uiIcon("mic", { size: 14 })} ${studyT(lg, "scYinTitle")}</strong>
            <small>${studyT(lg, "scYinDesc")}</small>
          </div>
          <div class="sa-cr-controls-row">
            <button type="button" id="sa-btn-cp-live" class="sa-drill-primary-btn ${cpArmed ? "is-active" : ""}">
              ${cpArmed ? studyT(lg, "scStopCheck") : studyT(lg, "scStartCheck")}
            </button>
            ${cpMetaHtml}
            ${statBadgeHtml}
          </div>
        </div>
        <div class="sa-cp-bar">${cpChipsHtml}</div>
      </div>
    `;

    const warmupPanelHtml = `
      <div class="sa-drill-panel" ${curDrill === "warmup" ? "" : "hidden"}>
        <div class="sa-drill-panel-head">
          <div class="sa-drill-panel-title">
            <strong>${uiIcon("headphones", { size: 14 })} ${studyT(lg, "scWarmTitle")}</strong>
            <small>${studyT(lg, "scWarmDesc")}</small>
          </div>
          <div class="sa-cr-controls-row">
            <button type="button" class="sa-mini-chip" data-sa-ab="A">${uiIcon("volume", { size: 14 })} A · b3</button>
            <button type="button" class="sa-mini-chip" data-sa-ab="B">${uiIcon("volume", { size: 14 })} B · 3-</button>
            <button type="button" id="sa-btn-warmup-10" class="sa-drill-primary-btn ${warmup.active ? "is-active" : ""}">
              ${uiIcon("timer", { size: 14 })} ${warmup.active ? `${formatMmSs(warmup.remainingSec)} · ${phaseLbl}` : studyT(lg, "scStartWarmup")}
            </button>
          </div>
        </div>
      </div>
    `;

    const journal = loadPracticeJournal();
    const notesCount = Object.values(notesMap).filter((v) => String(v || "").trim().length > 0).length;
    const safeNoteHtml = String(noteText)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");


function buildProgressEvolutionChartHtml(statsMap, journal, en) {
  const entries = Object.entries(statsMap || {})
    .map(([id, st]) => ({
      id,
      sessions: Number(st?.sessions || 0),
      avgCents: typeof st?.bestAvgCents === "number"
        ? st.bestAvgCents
        : (typeof st?.lastAvgCents === "number" ? st.lastAvgCents : null),
      lastAt: Number(st?.lastPracticedAt || 0)
    }))
    .filter((item) => item.avgCents !== null && Number.isFinite(item.avgCents))
    .sort((a, b) => a.lastAt - b.lastAt)
    .slice(-8);

  if (!entries.length) {
    return `
      <div class="sa-progress-chart-card">
        <div class="sa-progress-chart-head">
          <strong>${uiIcon("melograph", { size: 14 })} ${studyT(lg, "scChartTitle")}</strong>
          <small>${studyT(lg, "scChartMeta", { days: journal?.days?.length || 0, mins: journal?.minutes || 0 })}</small>
        </div>
        <p class="sa-progress-stat-muted">
          ${studyT(lg, "scChartEmpty")}
        </p>
      </div>
    `;
  }

  const maxAbs = Math.max(25, ...entries.map((e) => Math.min(80, Math.abs(e.avgCents))));
  const width = 320;
  const height = 84;
  const padX = 18;
  const padY = 14;
  const spanX = entries.length > 1 ? (width - padX * 2) / (entries.length - 1) : 0;

  const points = entries.map((e, i) => {
    const clamped = Math.max(-maxAbs, Math.min(maxAbs, e.avgCents));
    const x = entries.length > 1 ? padX + i * spanX : width / 2;
    const norm = (clamped + maxAbs) / (maxAbs * 2);
    const y = height - padY - norm * (height - padY * 2);
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), cents: Math.round(e.avgCents) };
  });

  const zeroY = Number((height / 2).toFixed(1));
  const polylinePts = points.map((p) => `${p.x},${p.y}`).join(" ");
  const circlesHtml = points.map((p) =>
    `<circle cx="${p.x}" cy="${p.y}" r="3.4" class="sa-chart-dot"><title>${p.cents > 0 ? "+" : ""}${p.cents}¢</title></circle>`
  ).join("");

  const latest = points[points.length - 1];
  const latestLabel = `${latest.cents > 0 ? "+" : ""}${latest.cents}¢`;

  return `
    <div class="sa-progress-chart-card">
      <div class="sa-progress-chart-head">
        <strong>${uiIcon("melograph", { size: 14 })} ${studyT(lg, "scChartTitle")}</strong>
        <span class="sa-chart-badge">${latestLabel}</span>
      </div>
      <svg class="sa-progress-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${studyT(lg, "scChartAria")}">
        <line x1="${padX}" y1="${zeroY}" x2="${width - padX}" y2="${zeroY}" class="sa-chart-zero-line" />
        ${points.length > 1 ? `<polyline points="${polylinePts}" fill="none" class="sa-chart-line" />` : ""}
        ${circlesHtml}
      </svg>
    </div>
  `;
}

    const masteryAndNoteHtml = `
      <div class="sa-progress-layout">
        <div class="sa-progress-col sa-progress-col-status">
          <div class="sa-progress-heading">
            <strong>${studyT(lg, "scMasteryTitle")}</strong>
            <small>${studyT(lg, "scMasteryDesc")}</small>
          </div>
          <div class="sa-mastery-segmented" role="group" aria-label="${studyT(lg, "scMasteryAria")}">
            <button type="button" class="sa-mastery-seg-btn ${stage === MASTERY_STAGES.STARTED ? "is-active" : ""}" data-sa-mastery="STARTED">
              <span>${uiIcon("seedling", { size: 14 })}</span><span>${studyT(lg, "scStageStarted")}</span>
            </button>
            <button type="button" class="sa-mastery-seg-btn ${stage === MASTERY_STAGES.PRACTICING ? "is-active" : ""}" data-sa-mastery="PRACTICING">
              <span>${uiIcon("oud", { size: 14 })}</span><span>${studyT(lg, "scStagePracticing")}</span>
            </button>
            <button type="button" class="sa-mastery-seg-btn ${stage === MASTERY_STAGES.MASTERED ? "is-active" : ""}" data-sa-mastery="MASTERED">
              <span>${uiIcon("sparkle", { size: 14 })}</span><span>${studyT(lg, "scStageMastered")}</span>
            </button>
          </div>
          <div class="sa-progress-stat-row">
            ${statBadgeHtml || `<span class="sa-progress-stat-muted">${studyT(lg, "scMasteryNoStat")}</span>`}
          </div>
        </div>

        <div class="sa-progress-col sa-progress-col-notes">
          <div class="sa-progress-heading sa-progress-heading-inline">
            <div>
              <label for="sa-lesson-note-input"><strong>${uiIcon("pencil", { size: 14 })} ${studyT(lg, "scNotesTitle")}</strong></label>
              <small>${studyT(lg, "scNotesSub")}</small>
            </div>
          </div>
          <textarea
            id="sa-lesson-note-input"
            class="sa-coach-note-textarea"
            rows="4"
            maxlength="600"
            placeholder="${studyT(lg, "scNotesPh")}"
          >${safeNoteHtml}</textarea>
        </div>
      </div>

      ${buildProgressEvolutionChartHtml(statsMap, journal, en)}
      <div class="sa-journal-backup-bar">
        <div class="sa-journal-metrics">
          <span class="sa-journal-pill">${uiIcon("calendar", { size: 14 })} <strong>${journal.days.length}</strong> ${en ? (journal.days.length === 1 ? "study day" : "study days") : (journal.days.length === 1 ? "dia estudado" : "dias estudados")}</span>
          <span class="sa-journal-pill">${uiIcon("timer", { size: 14 })} <strong>${journal.minutes}</strong> min</span>
          <span class="sa-journal-pill">${uiIcon("pencil", { size: 14 })} <strong>${notesCount}</strong> ${studyT(lg, notesCount === 1 ? "scNoteSing" : "scNotePlur")}</span>
          <button type="button" id="sa-btn-log-practice-10" class="sa-mini-chip" title="${studyT(lg, "scLog10Title")}">
            +10 min
          </button>
        </div>
        <div class="sa-backup-actions">
          <button type="button" id="sa-btn-study-report" class="sa-mini-chip" title="${studyT(lg, "scReportTitle")}">
            ${uiIcon("printer", { size: 14 })} ${studyT(lg, "scReportBtn")}
          </button>
          <button type="button" id="sa-btn-export-student-backup" class="sa-mini-chip" title="${studyT(lg, "scBackupTitle")}">
            ${uiIcon("download", { size: 14 })} ${studyT(lg, "scBackupBtn")}
          </button>
          <label class="sa-mini-chip sa-backup-upload-lbl" title="${studyT(lg, "scRestoreTitle")}">
            ${uiIcon("upload", { size: 14 })} ${studyT(lg, "scRestoreBtn")}
            <input type="file" id="sa-input-import-student-backup" accept="application/json,.json" hidden />
          </label>
        </div>
      </div>
    `;

    setSafeHtml(strip, inPracticeTab
      ? `
        ${drillSwitcherHtml}
        <div class="sa-drill-stage">
          ${etudeSlotHtml}
          ${callRespPanelHtml}
          ${yinPanelHtml}
          ${warmupPanelHtml}
        </div>
      `
      : `
        ${masteryAndNoteHtml}
      `);

    strip.querySelectorAll("[data-sa-drill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDrillTab = btn.getAttribute("data-sa-drill") || "callresp";
        renderCoachStrip();
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("oud:study-drill-changed", { detail: { drill: activeDrillTab } }));
        }
      });
    });


    strip.querySelectorAll("[data-sa-mastery]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = /** @type {any} */ (btn.getAttribute("data-sa-mastery") || MASTERY_STAGES.STARTED);
        setMastery(lesId, m);
      });
    });

    strip.querySelectorAll("[data-sa-ab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.getAttribute("data-sa-ab") === "B" ? "B" : "A";
        playContrastAB(kind);
      });
    });

    strip.querySelector("#sa-btn-call-resp")?.addEventListener("click", () => {
      if (callResp.active) {
        stopCallResponse(false);
      } else {
        startCallResponse(callResp.speed);
      }
    });

    strip.querySelectorAll("[data-sa-cr-speed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sp = parseFloat(btn.getAttribute("data-sa-cr-speed") || "0.85");
        if (!Number.isFinite(sp)) return;
        callResp.speed = sp;
        if (callResp.active) {
          runCallResponseCycle();
        } else {
        }
      });
    });

    strip.querySelector("#sa-btn-cp-live")?.addEventListener("click", () => toggleLiveCheckpoint(lesId));
    strip.querySelector("#sa-btn-warmup-10")?.addEventListener("click", startWarmup10Min);

    strip.querySelector("#sa-btn-open-mic-from-cp")?.addEventListener("click", () => {
      deps.onOpenLivePitch?.();
    });
    strip.querySelector("#sa-btn-open-mic-from-cr")?.addEventListener("click", () => {
      deps.onOpenLivePitch?.();
    });

    const noteInp = /** @type {HTMLTextAreaElement | HTMLInputElement | null} */ (strip.querySelector("#sa-lesson-note-input"));
    if (noteInp) {
      noteInp.addEventListener("change", () => {
        setLessonNote(lesId, noteInp.value);
        showToast(studyT(getLang(), "scNoteSaved"), { type: "info", icon: "pencil", durationMs: 1400 });
      });
    }

    strip.querySelector("#sa-btn-log-practice-10")?.addEventListener("click", () => {
      recordPracticeJournalActivity(10, true);
      renderCoachStrip();
      showToast(
        studyT(getLang(), "scLog10Toast"),
        { type: "success", icon: "timer", durationMs: 1800 }
      );
    });

    strip.querySelector("#sa-btn-study-report")?.addEventListener("click", () => {
      openPrintableStudyReport();
    });

    strip.querySelector("#sa-btn-export-student-backup")?.addEventListener("click", () => {
      try {
        const json = buildFullBackupJson();
        const blob = new Blob([json], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `oud-visualizer-backup-${getTodayIsoDate()}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(
          studyT(getLang(), "scBackupDown"),
          { type: "success", icon: "", durationMs: 2200 }
        );
      } catch {
        showToast(studyT(getLang(), "scBackupErr"), { type: "error", durationMs: 2000 });
      }
    });

    const importInp = /** @type {HTMLInputElement | null} */ (strip.querySelector("#sa-input-import-student-backup"));
    if (importInp) {
      importInp.addEventListener("change", () => {
        const file = importInp.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const res = importFullBackupJson(String(reader.result || ""));
            masteryMap = loadJsonMap(MASTERY_STORAGE_KEY);
            notesMap = loadJsonMap(NOTES_STORAGE_KEY);
            statsMap = loadJsonMap(PRACTICE_STATS_STORAGE_KEY);
            renderCoachStrip();
            showToast(
              studyT(getLang(), "scBackupRestored", { study: res.studyKeysRestored || 0, snaps: res.snapshotsImported }),
              { type: "success", icon: "✓", durationMs: 2600 }
            );
          } catch {
            showToast(studyT(getLang(), "scBackupInvalid"), { type: "error", durationMs: 2200 });
          }
        };
        reader.readAsText(file);
      });
    }
  }



  function openPrintableStudyReport() {
    const lg = getLang();
    const isRtl = lg === "ar";
    const en = lg !== "pt";
    const st = deps.getState?.() || {};
    const allLessons = getAllStudyLessons();
    /** @type {Set<string>} */
    const completedSet = new Set();
    try {
      const rawDone = window.localStorage?.getItem("oud_study_completed_v3");
      const arr = rawDone ? safeJsonParse(rawDone, { maxBytes: 64 * 1024, fallback: [] }) : [];
      if (Array.isArray(arr)) arr.forEach((id) => completedSet.add(String(id)));
    } catch {
      // ignora
    }

    const journal = loadPracticeJournal();
    const masteredCount = Object.values(masteryMap).filter((v) => v === MASTERY_STAGES.MASTERED).length;
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const localeCode = lg === "pt" ? "pt-BR" : (lg === "en" ? "en-US" : lg);
    const dateStr = new Date().toLocaleDateString(localeCode, { year: "numeric", month: "long", day: "numeric" });

    const stageLabel = (s) => {
      if (s === MASTERY_STAGES.MASTERED) return studyT(lg, "scStageMastered");
      if (s === MASTERY_STAGES.PRACTICING) return studyT(lg, "scStagePracticing");
      if (s === MASTERY_STAGES.STARTED) return studyT(lg, "scStageStarted");
      return "—";
    };

    const rowsHtml = allLessons.map((les) => {
      const done = completedSet.has(les.id);
      const m = masteryMap[les.id] || "";
      const note = String(notesMap[les.id] || "").trim();
      const stat = statsMap[les.id];
      if (!done && !m && !note && !stat) return "";
      const loc = localizeStudyLesson(st.lang || "pt", les);
      const accTxt = stat && Number.isFinite(Number(stat.bestAccuracyPct))
        ? `${Math.round(Number(stat.bestAccuracyPct))}%`
        : "—";
      return `
        <tr>
          <td><strong>#${loc.number}</strong> ${esc(loc.title)}</td>
          <td>${done ? studyT(lg, "scRepCompleted") : studyT(lg, "scRepInProgress")}</td>
          <td>${esc(stageLabel(m))}</td>
          <td>${accTxt}</td>
          <td>${note ? esc(note) : "—"}</td>
        </tr>
      `;
    }).filter(Boolean).join("");

    const reportHtml = `<!doctype html>
<html lang="${lg === "pt" ? "pt-BR" : lg}" dir="${isRtl ? "rtl" : "ltr"}">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:;" />
  <title>${studyT(lg, "scRepDocTitle")}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1b2430; max-width: 860px; margin: 28px auto; padding: 0 20px 40px; line-height: 1.5; }
    header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #c99a49; padding-bottom: 14px; margin-bottom: 20px; gap: 16px; }
    h1 { margin: 0 0 4px; font-size: 1.45rem; }
    .sub { color: #5b6574; font-size: 0.9rem; margin: 0; }
    .kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 22px; }
    .kpi { border: 1px solid #d9dfe8; border-radius: 10px; padding: 12px; background: #f8f9fb; }
    .kpi strong { display: block; font-size: 1.35rem; color: #1b2430; }
    .kpi span { font-size: 0.78rem; color: #5b6574; }
    table { width: 100%; border-collapse: collapse; font-size: 0.86rem; }
    th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid #e3e7ee; vertical-align: top; }
    th { background: #f3f5f8; font-weight: 700; }
    .print-bar { display: flex; gap: 10px; }
    .btn { padding: 8px 14px; border-radius: 8px; border: 1px solid #c99a49; background: #c99a49; color: #fff; font-weight: 700; cursor: pointer; }
    .empty { padding: 18px; border: 1px dashed #cbd5e1; border-radius: 10px; color: #5b6574; }
    @media print { .no-print { display: none !important; } body { margin: 0; padding: 0; } }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>${uiIcon("oud", { size: 14 })} ${studyT(lg, "scRepDocTitle")}</h1>
      <p class="sub">${esc(dateStr)} · ${studyT(lg, "scRepTuning")}: ${esc(st.tuningId || "—")} · BPM: ${esc(st.bpm || 96)}</p>
    </div>
    <div class="print-bar no-print">
      <button type="button" id="btn-report-print" class="btn">${uiIcon("printer", { size: 14 })} ${studyT(lg, "scRepPrintBtn")}</button>
    </div>
  </header>

  <section class="kpis">
    <div class="kpi"><strong>${completedSet.size} / ${allLessons.length}</strong><span>${studyT(lg, "scRepKpiDone")}</span></div>
    <div class="kpi"><strong>${masteredCount}</strong><span>${studyT(lg, "scRepKpiMastered")}</span></div>
    <div class="kpi"><strong>${journal.days.length}</strong><span>${studyT(lg, "scRepKpiDays")}</span></div>
    <div class="kpi"><strong>${journal.minutes} min</strong><span>${studyT(lg, "scRepKpiMins")}</span></div>
  </section>

  <h2>${studyT(lg, "scRepTableH2")}</h2>
  ${rowsHtml ? `
    <table>
      <thead>
        <tr>
          <th>${studyT(lg, "scRepColLesson")}</th>
          <th>${studyT(lg, "scRepColStatus")}</th>
          <th>${studyT(lg, "scRepColMastery")}</th>
          <th>${studyT(lg, "scRepColAcc")}</th>
          <th>${studyT(lg, "scRepColNotes")}</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  ` : `<div class="empty">${studyT(lg, "scRepEmpty")}</div>`}
</body>
</html>`;

    const win = window.open("", "_blank");
    if (win) {
      try { win.opener = null; } catch {}
      const parsed = new DOMParser().parseFromString(reportHtml, "text/html");
      win.document.replaceChild(
        win.document.importNode(parsed.documentElement, true),
        win.document.documentElement
      );
      win.document.getElementById("btn-report-print")?.addEventListener("click", () => {
        try { win.print(); } catch {}
      });
      showToast(studyT(lg, "scRepOpened"), { type: "success", icon: "printer", durationMs: 2400 });
      return;
    }

    // Fallback se pop-up estiver bloqueado: baixa arquivo HTML imprimível
    const blob = new Blob([reportHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `oud-visualizer-relatorio-${getTodayIsoDate()}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(studyT(lg, "scRepDownloaded"), { type: "success", icon: "printer", durationMs: 2200 });
  }

  return {
    renderCoachStrip,
    onLiveDetection,
    startWarmup10Min,
    startCallResponse,
    stopCallResponse,
    getMastery,
    setMastery
  };
}

const COACH_STATS_KEY = "oud_study_practice_stats_v1";

function loadCoachStats() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return {};
    const raw = window.localStorage.getItem(COACH_STATS_KEY);
    return raw ? safeJsonParse(raw, { maxBytes: 128 * 1024, fallback: {} }) : {};
  } catch {
    return {};
  }
}

function saveCoachLessonStat(lessonId, avgAbsCents, hits) {
  if (!lessonId) return;
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    const all = loadCoachStats();
    const prev = all[lessonId] || { sessions: 0, bestAbsCents: null, lastAbsCents: null, totalHits: 0 };
    const cleanAvg = Number.isFinite(avgAbsCents) ? Math.round(avgAbsCents * 10) / 10 : prev.lastAbsCents;
    all[lessonId] = {
      sessions: (prev.sessions || 0) + 1,
      bestAbsCents:
        typeof cleanAvg === "number"
          ? (typeof prev.bestAbsCents === "number" ? Math.min(prev.bestAbsCents, cleanAvg) : cleanAvg)
          : prev.bestAbsCents,
      lastAbsCents: cleanAvg,
      totalHits: (prev.totalHits || 0) + Math.max(0, hits || 0),
      updatedAt: new Date().toISOString()
    };
    window.localStorage.setItem(COACH_STATS_KEY, JSON.stringify(all));
  } catch {}
}

/**
 * Gera checkpoints acústicos para a lição e estrutura ativa.
 * @param {any} lesson
 * @param {any} struct
 * @param {number} rootQ
 */
export function buildLessonAcousticCheckpoints(lesson, struct, rootQ = 0) {
  const rq = ((Math.trunc(Number(rootQ) || 0) % 24) + 24) % 24;
  const intervals = Array.isArray(struct?.intervals) && struct.intervals.length
    ? struct.intervals
    : [0, 4, 7, 10, 14];
  const degrees = Array.isArray(struct?.degrees) && struct.degrees.length
    ? struct.degrees
    : intervals.map((q) => String(q));

  const microIdx = degrees.findIndex((d) => typeof d === "string" && d.includes("-"));
  const pickIdx = microIdx > 0 ? microIdx : Math.min(2, intervals.length - 1);
  const ghammazQ = Array.isArray(struct?.ghammazOffsets) && typeof struct.ghammazOffsets[0] === "number"
    ? struct.ghammazOffsets[0]
    : (intervals.includes(14) ? 14 : intervals[Math.min(3, intervals.length - 1)]);

  const toPcq = (relQ) => (((rq + (Number(relQ) || 0)) % 24) + 24) % 24;

  return [
    {
      id: "cp_qarar",
      labelPt: `Sustentar Nota Base (${degrees[0] || "1"})`,
      labelEn: `Hold Qarar (${degrees[0] || "1"})`,
      targetPcq: toPcq(intervals[0] ?? 0),
      toleranceCents: 15,
      requiredHits: 2,
      hits: 0,
      absCentsSum: 0,
      done: false
    },
    {
      id: "cp_signature",
      labelPt: `Cravar grau característico (${degrees[pickIdx] || "3-"})`,
      labelEn: `Nail signature degree (${degrees[pickIdx] || "3-"})`,
      targetPcq: toPcq(intervals[pickIdx] ?? 7),
      toleranceCents: 15,
      requiredHits: 2,
      hits: 0,
      absCentsSum: 0,
      done: false
    },
    {
      id: "cp_ghammaz",
      labelPt: `Alcançar nota de apoio / Ghammaz (+${ghammazQ}q)`,
      labelEn: `Reach pivot / Ghammaz (+${ghammazQ}q)`,
      targetPcq: toPcq(ghammazQ),
      toleranceCents: 18,
      requiredHits: 2,
      hits: 0,
      absCentsSum: 0,
      done: Boolean(lesson && lesson.id === "__noop__")
    }
  ];
}
