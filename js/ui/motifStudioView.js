import { escapeHtml } from "../core/uiRuntime.js";
import { toolT, locRepertoireText, locRepertoireSummary } from "../core/i18nToolsLocales.js";
import { locDifficultyLabel, locFormLabel, locJazzStyleLabel, locRepertoireIqaShort } from "../core/i18nRepertoireLocales.js";
import {
  getJazzPieceList,
  getJazzPieceById,
  buildJazzPieceSectionDulab
} from "../core/jazzRepertoire.js";
// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
/**
 * motifStudioView.js — Estúdio de Dulab em Loop & Gravador/Sequenciador de Motivos (v3.23.0)
 */

import {
  getDulabList,
  getDulabById,
  computeDulabTimeline,
  encodeMotifParam,
  decodeMotifParam,
  loadSavedMotifs,
  saveMotifRecord,
  deleteMotifRecord,
  getClassicalPieceList,
  getClassicalPieceById,
  buildClassicalPieceSectionDulab,
  REPERTOIRE_DIFFICULTY_LEVELS,
  sortRepertoireByDifficulty,
  filterRepertoireItems,
  getUniqueRepertoireIqaIds
} from "../core/dulabRepertoire.js";
import { showToast } from "./toastView.js";
import { buildMicrotonalMidiBytes, downloadMidiFile } from "../core/midiExporter.js";
import { buildMicrotonalMusicXml, downloadMusicXmlFile } from "../core/musicXmlExporter.js";
import { parseMicrotonalMusicXml } from "../core/musicXmlImporter.js";

const DULAB_SPEEDS = [0.5, 0.65, 0.85, 1.0];

export function createMotifStudioController(deps) {
  let selectedDulabId = getDulabList()[0].id;
  let selectedPieceId = getClassicalPieceList()[0].id;
  let selectedPieceSectionId = "ALL";
  let dulabDiffFilter = "ALL";
  let dulabIqaFilter = "ALL";
  let pieceDiffFilter = "ALL";
  let pieceIqaFilter = "ALL";
  let pieceFormFilter = "ALL";
  let selectedJazzId = getJazzPieceList()[0].id;
  let selectedJazzSectionId = "ALL";
  let jazzDiffFilter = "ALL";
  let jazzIqaFilter = "ALL";
  let jazzStyleFilter = "ALL";
  let playbackSpeed = 0.85;
  let loopEnabled = true;
  let countInBeats = 0;
  let playingKind = "IDLE";
  let activeStepIdx = -1;
  let playTimers = [];

  let dockVisible = false;
  let isRecording = false;
  let defaultStepBeats = 1;
  let motifName = "";
  let recordedSteps = [];
  let neckCaptureBound = false;

  const getLang = () => deps.getState?.()?.lang || "pt";

  function clearNeckMotifHighlight() {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".note-node.sa-motif-active-jewel").forEach((el) => {
      el.classList.remove("sa-motif-active-jewel");
    });
  }

  let playbackToken = 0;

  function scheduleWithCountIn(bpm, speed, expectedKind, onReady) {
    const token = playbackToken;
    if (!countInBeats || countInBeats <= 0) {
      onReady();
      return;
    }
    const beatMs = Math.round((60000 / Math.max(45, Math.min(180, bpm || 90))) / Math.max(0.4, Math.min(1.5, speed || 1)));
    deps.onSuspendPitch?.(beatMs * countInBeats + 220);
    for (let i = 0; i < countInBeats; i++) {
      const id = window.setTimeout(() => {
        if (token !== playbackToken || playingKind !== expectedKind) return;
        deps.playFreq?.(i === 0 ? 880 : 660, 0.06);
      }, i * beatMs);
      playTimers.push(id);
    }
    const startId = window.setTimeout(() => {
      if (token !== playbackToken || playingKind !== expectedKind) return;
      onReady();
    }, countInBeats * beatMs);
    playTimers.push(startId);
  }

  function highlightNeckPitch(pcQ) {
    clearNeckMotifHighlight();
    if (typeof document === "undefined" || !Number.isFinite(pcQ)) return;
    const svg = document.getElementById("oud-neck") || document.querySelector(".svg-stage-container svg");
    if (!svg) return;
    svg.querySelectorAll(`.note-node[data-pcq="${pcQ}"]`).forEach((el) => {
      el.classList.add("sa-motif-active-jewel");
    });
  }

  function clearTimers() {
    playbackToken += 1;
    playTimers.forEach((id) => window.clearTimeout(id));
    playTimers = [];
  }

  function stopPlayback(silent = false) {
    const wasPlaying = playingKind !== "IDLE";
    clearTimers();
    playingKind = "IDLE";
    activeStepIdx = -1;
    clearNeckMotifHighlight();
    syncActiveStepDom();
    if (dockVisible) renderMotifDock();
    if (wasPlaying && !silent) {
      showToast(toolT(getLang(), "msLoopStopped"), { type: "info", icon: "stop", durationMs: 1300 });
    }
  }

  function syncActiveStepDom() {
    if (typeof document === "undefined") return;
    document.querySelectorAll("[data-sa-dulab-step]").forEach((el) => {
      const idx = Number(el.getAttribute("data-sa-dulab-step"));
      el.classList.toggle("is-playing", playingKind === "DULAB" && idx === activeStepIdx);
    });
    document.querySelectorAll("[data-sa-motif-step]").forEach((el) => {
      const idx = Number(el.getAttribute("data-sa-motif-step"));
      el.classList.toggle("is-playing", playingKind === "MOTIF" && idx === activeStepIdx);
    });
    const dulabBtn = document.getElementById("sa-dulab-play-btn");
    if (dulabBtn) {
      const lg = getLang();
      dulabBtn.textContent = playingKind === "DULAB"
        ? toolT(lg, "msStopDulab")
        : toolT(lg, "msPlayDulab");
    }
    document.querySelectorAll("[data-sa-step-idx]").forEach((el) => {
      const idx = parseInt(el.getAttribute("data-sa-step-idx") || "-1", 10);
      el.classList.toggle("is-current", playingKind === "PIECE" && idx === activeStepIdx);
    });
    document.querySelectorAll("[data-sa-jazz-step-idx]").forEach((el) => {
      const idx = parseInt(el.getAttribute("data-sa-jazz-step-idx") || "-1", 10);
      el.classList.toggle("is-current", playingKind === "JAZZ" && idx === activeStepIdx);
    });
  }

  function playSelectedDulab(skipCountIn = false) {
    clearTimers();
    const dulab = getDulabById(selectedDulabId);
    const st = deps.getState?.() || {};
    const maqamObj = (deps.DB?.maqamat || []).find((m) => m.id === dulab.maqamId);
    const timeline = computeDulabTimeline(dulab, {
      bpm: st.bpm || dulab.defaultBpm,
      speed: playbackSpeed,
      a4Hz: deps.getA4Hz?.() || 440,
      pitchClasses24: deps.getPitchClasses24?.() || [],
      rootQ: dulab.rootQ,
      centsMap: maqamObj?.cents_dev || {}
    });
    if (!timeline.events.length) return;

    playingKind = "DULAB";
    activeStepIdx = -1;
    syncActiveStepDom();

    const runCycle = () => {
      if (playingKind !== "DULAB") return;
      clearTimers();
      deps.onSuspendPitch?.(timeline.totalMs + 200);
      timeline.events.forEach((ev) => {
        const tId = window.setTimeout(() => {
          if (playingKind !== "DULAB") return;
          activeStepIdx = ev.index;
          deps.playFreq?.(ev.freqHz, Math.max(0.28, (ev.durMs * 0.92) / 1000));
          highlightNeckPitch(ev.pcQ);
          syncActiveStepDom();
        }, ev.startMs);
        playTimers.push(tId);
      });
      const endId = window.setTimeout(() => {
        if (playingKind !== "DULAB") return;
        if (loopEnabled) {
          if (deps.getSpeedTrainer?.()?.enabled) {
            deps.onAdvanceSpeedTrainer?.();
            playSelectedDulab(true);
          } else {
            runCycle();
          }
        } else stopPlayback(true);
      }, timeline.totalMs + 120);
      playTimers.push(endId);
    };

    if (skipCountIn) runCycle();
    else scheduleWithCountIn(timeline.bpm, playbackSpeed, "DULAB", runCycle);
  }

  function playSelectedClassicalPiece(skipCountIn = false) {
    clearTimers();
    const piece = getClassicalPieceById(selectedPieceId);
    const secDulab = buildClassicalPieceSectionDulab(piece, selectedPieceSectionId);
    const st = deps.getState?.() || {};
    const maqamObj = (deps.DB?.maqamat || []).find((m) => m.id === secDulab.maqamId);
    const timeline = computeDulabTimeline(secDulab, {
      bpm: st.bpm || secDulab.defaultBpm,
      speed: playbackSpeed,
      a4Hz: deps.getA4Hz?.() || 440,
      pitchClasses24: deps.getPitchClasses24?.() || [],
      rootQ: secDulab.rootQ,
      centsMap: maqamObj?.cents_dev || {}
    });

    playingKind = "PIECE";
    activeStepIdx = -1;

    const runCycle = () => {
      if (playingKind !== "PIECE") return;
      clearTimers();
      deps.onSuspendPitch?.(timeline.totalMs + 180);
      timeline.events.forEach((ev) => {
        const tId = window.setTimeout(() => {
          if (playingKind !== "PIECE") return;
          activeStepIdx = ev.index;
          deps.playFreq?.(ev.freqHz, Math.max(0.26, (ev.durMs * 0.9) / 1000));
          highlightNeckPitch(ev.pcQ);
          syncActiveStepDom();
        }, ev.startMs);
        playTimers.push(tId);
      });
      const endId = window.setTimeout(() => {
        if (playingKind !== "PIECE") return;
        if (loopEnabled) {
          if (deps.getSpeedTrainer?.()?.enabled) {
            deps.onAdvanceSpeedTrainer?.();
            playSelectedClassicalPiece(true);
          } else {
            runCycle();
          }
        } else {
          stopPlayback(true);
        }
      }, timeline.totalMs + 120);
      playTimers.push(endId);
    };

    if (skipCountIn) runCycle();
    else scheduleWithCountIn(timeline.bpm, playbackSpeed, "PIECE", runCycle);
  }

  function playSelectedJazzPiece(skipCountIn = false) {
    clearTimers();
    const piece = getJazzPieceById(selectedJazzId);
    const secDulab = buildJazzPieceSectionDulab(piece, selectedJazzSectionId);
    const st = deps.getState?.() || {};
    const timeline = computeDulabTimeline(secDulab, {
      bpm: st.bpm || secDulab.defaultBpm,
      speed: playbackSpeed,
      a4Hz: deps.getA4Hz?.() || 440,
      pitchClasses24: deps.getPitchClasses24?.() || [],
      rootQ: secDulab.rootQ,
      centsMap: {}
    });

    playingKind = "JAZZ";
    activeStepIdx = -1;

    const runCycle = () => {
      if (playingKind !== "JAZZ") return;
      clearTimers();
      deps.onSuspendPitch?.(timeline.totalMs + 180);
      timeline.events.forEach((ev) => {
        const tId = window.setTimeout(() => {
          if (playingKind !== "JAZZ") return;
          activeStepIdx = ev.index;
          deps.playFreq?.(ev.freqHz, Math.max(0.26, (ev.durMs * 0.9) / 1000));
          highlightNeckPitch(ev.pcQ);
          syncActiveStepDom();
        }, ev.startMs);
        playTimers.push(tId);
      });
      const endId = window.setTimeout(() => {
        if (playingKind !== "JAZZ") return;
        if (loopEnabled) {
          if (deps.getSpeedTrainer?.()?.enabled) {
            deps.onAdvanceSpeedTrainer?.();
            playSelectedJazzPiece(true);
          } else {
            runCycle();
          }
        } else {
          stopPlayback(true);
        }
      }, timeline.totalMs + 120);
      playTimers.push(endId);
    };

    if (skipCountIn) runCycle();
    else scheduleWithCountIn(timeline.bpm, playbackSpeed, "JAZZ", runCycle);
  }

  function playRecordedMotif(skipCountIn = false) {
    if (!recordedSteps.length) {
      showToast(toolT(getLang(), "msNeedNote"), { type: "warn", durationMs: 1800 });
      return;
    }
    clearTimers();
    const st = deps.getState?.() || {};
    const bpm = Math.max(45, Math.min(180, Number(st.bpm) || 92));
    const beatMs = (60000 / bpm) / Math.max(0.4, Math.min(1.5, playbackSpeed));
    const a4Scale = (Number(deps.getA4Hz?.()) || 440) / 440;

    let cursorMs = 0;
    const events = recordedSteps.map((s, idx) => {
      const durMs = Math.round((Number(s.beats) || 1) * beatMs);
      const freqHz = 65.40639132514966 * a4Scale * Math.pow(2, (s.absQ * 50) / 1200);
      const ev = { ...s, index: idx, startMs: cursorMs, durMs, freqHz };
      cursorMs += durMs;
      return ev;
    });

    playingKind = "MOTIF";
    activeStepIdx = -1;
    renderMotifDock();

    const runCycle = () => {
      if (playingKind !== "MOTIF") return;
      clearTimers();
      deps.onSuspendPitch?.(cursorMs + 180);
      events.forEach((ev) => {
        const tId = window.setTimeout(() => {
          if (playingKind !== "MOTIF") return;
          activeStepIdx = ev.index;
          deps.playFreq?.(ev.freqHz, Math.max(0.26, (ev.durMs * 0.9) / 1000));
          highlightNeckPitch(ev.pcQ);
          syncActiveStepDom();
        }, ev.startMs);
        playTimers.push(tId);
      });
      const endId = window.setTimeout(() => {
        if (playingKind !== "MOTIF") return;
        if (loopEnabled) {
          if (deps.getSpeedTrainer?.()?.enabled) {
            deps.onAdvanceSpeedTrainer?.();
            playRecordedMotif(true);
          } else {
            runCycle();
          }
        } else stopPlayback(true);
      }, cursorMs + 120);
      playTimers.push(endId);
    };

    if (skipCountIn) runCycle();
    else scheduleWithCountIn(bpm, playbackSpeed, "MOTIF", runCycle);
  }

  function bindNeckCaptureOnce() {
    if (neckCaptureBound || typeof document === "undefined") return;
    neckCaptureBound = true;
    document.addEventListener("click", (ev) => {
      if (!isRecording || !dockVisible) return;
      const target = ev.target instanceof Element ? ev.target : null;
      const node = target?.closest?.(".note-node[data-absq]");
      if (!node) return;
      const absQ = Math.trunc(Number(node.getAttribute("data-absq")));
      const pcQ = Math.trunc(Number(node.getAttribute("data-pcq")));
      if (!Number.isFinite(absQ)) return;
      if (recordedSteps.length >= 32) {
        showToast(toolT(getLang(), "msMaxNotes"), { type: "warn", durationMs: 1600 });
        return;
      }
      const pcs = deps.getPitchClasses24?.() || [];
      const safePc = Number.isFinite(pcQ) ? ((pcQ % 24) + 24) % 24 : ((absQ % 24) + 24) % 24;
      const label = pcs[safePc]?.flat || `Q${safePc}`;
      const nextRisha = recordedSteps.length % 2 === 0 ? "↓" : "↑";
      recordedSteps.push({ absQ, pcQ: safePc, label, beats: defaultStepBeats, risha: nextRisha });
      renderMotifDock();
    });
  }

  function renderMotifDock() {
    if (typeof document === "undefined") return;
    const existing = document.getElementById("sa-motif-dock");
    if (!dockVisible) {
      existing?.remove();
      return;
    }

    const host = document.querySelector(".neck-showcase") || document.querySelector("main");
    if (!host) return;

    let dock = existing;
    if (!dock) {
      dock = document.createElement("div");
      dock.id = "sa-motif-dock";
      dock.className = "sa-motif-dock";
      host.insertAdjacentElement("beforebegin", dock);
    }

    const lg = getLang();
    const isIqaOn = Boolean(deps.getIsIqaPlaying?.());
    const stepsHtml = recordedSteps.length
      ? recordedSteps.map((s, idx) => `
          <button type="button" class="sa-risha-step ${playingKind === "MOTIF" && activeStepIdx === idx ? "is-playing" : ""}" data-sa-motif-step="${idx}" title="${toolT(lg, "msStepToggleTitle")}">
            <span class="sa-risha-arrow">${s.risha}</span>
            <strong>${s.label}</strong>
            <small>${s.beats === 0.5 ? "½" : s.beats}</small>
          </button>
        `).join("")
      : `<span class="sa-empty-hint">${isRecording
          ? toolT(lg, "msRecArmed")
          : toolT(lg, "msRecHint")}</span>`;

    const speedsHtml = DULAB_SPEEDS.map((sp) => `
      <button type="button" class="sa-mini-chip ${playbackSpeed === sp ? "is-active" : ""}" data-sa-mot-speed="${sp}">${sp}×</button>
    `).join("");

    dock.innerHTML = `
      <div class="sa-motif-dock-head">
        <div class="sa-motif-dock-title">
          <strong>${uiIcon("mic", { size: 14 })} ${toolT(lg, "msRecorderTitle")}</strong>
          <button type="button" id="sa-mot-rec-btn" class="sa-mini-chip ${isRecording ? "is-recording" : ""}" aria-pressed="${isRecording ? "true" : "false"}">
            ${isRecording ? toolT(lg, "msRecording") : toolT(lg, "msRecord")}
          </button>
          <button type="button" id="sa-mot-play-btn" class="sa-mini-chip ${playingKind === "MOTIF" ? "is-active" : ""}">
            ${playingKind === "MOTIF" ? toolT(lg, "msStop") : toolT(lg, "msPlay")}
          </button>
          <button type="button" id="sa-mot-loop-btn" class="sa-mini-chip ${loopEnabled ? "is-active" : ""}" aria-pressed="${loopEnabled ? "true" : "false"}">${uiIcon("loop", { size: 14 })} ${toolT(lg, "msLoopBtn")}</button>
          <button type="button" id="sa-mot-iqa-btn" class="sa-mini-chip ${isIqaOn ? "is-active" : ""}">${uiIcon("rhythm", { size: 14 })} ${toolT(lg, "msRhythm")}</button>
          <button type="button" id="sa-mot-tap-btn" class="sa-mini-chip" title="${toolT(lg, "msTapTitle")}">${uiIcon("timer", { size: 14 })} Tap (${st.bpm || 92})</button>
        </div>
        <div class="sa-motif-dock-controls">
          <span class="sa-toolbar-label">${toolT(lg, "msBeatLbl")}:</span>
          <button type="button" class="sa-mini-chip ${defaultStepBeats === 0.5 ? "is-active" : ""}" data-sa-mot-beat="0.5">½</button>
          <button type="button" class="sa-mini-chip ${defaultStepBeats === 1 ? "is-active" : ""}" data-sa-mot-beat="1">1</button>
          <button type="button" class="sa-mini-chip ${defaultStepBeats === 2 ? "is-active" : ""}" data-sa-mot-beat="2">2</button>
          ${speedsHtml}
          <button type="button" id="sa-mot-undo" class="sa-mini-chip" title="${toolT(lg, "msUndoTitle")}">${uiIcon("backspace", { size: 14 })}</button>
          <button type="button" id="sa-mot-clear" class="sa-mini-chip" title="${toolT(lg, "msClearTitle")}">${uiIcon("trash", { size: 14 })}</button>
          <button type="button" id="sa-mot-save" class="sa-mini-chip" title="${toolT(lg, "msSaveTitle")}">${uiIcon("save", { size: 14 })}</button>
          <button type="button" id="sa-mot-midi" class="sa-mini-chip" title="${toolT(lg, "msMidiTitle")}">${uiIcon("chords", { size: 14 })} .mid</button>
          <button type="button" id="sa-mot-musicxml" class="sa-mini-chip" title="${toolT(lg, "msXmlTitle")}">${uiIcon("file", { size: 14 })} .xml</button>
          <button type="button" id="sa-mot-link" class="sa-mini-chip" title="${toolT(lg, "msLinkTitle")}">${uiIcon("link", { size: 14 })}</button>
          <button type="button" id="sa-mot-open-studio" class="sa-mini-chip">${uiIcon("note", { size: 14 })} Dulab</button>
          <button type="button" id="sa-mot-close" class="sa-mini-chip" aria-label="${toolT(lg, "msClose")}">✕</button>
        </div>
      </div>
      <div class="sa-risha-strip">${stepsHtml}</div>
    `;

    dock.querySelector("#sa-mot-rec-btn")?.addEventListener("click", () => {
      isRecording = !isRecording;
      if (isRecording) stopPlayback(true);
      renderMotifDock();
    });
    dock.querySelector("#sa-mot-play-btn")?.addEventListener("click", () => {
      if (playingKind === "MOTIF") stopPlayback(false);
      else { isRecording = false; playRecordedMotif(); }
    });
    dock.querySelector("#sa-mot-loop-btn")?.addEventListener("click", () => {
      loopEnabled = !loopEnabled;
      renderMotifDock();
    });
    dock.querySelector("#sa-mot-tap-btn")?.addEventListener("click", () => {
      deps.onTapTempo?.();
      window.setTimeout(renderMotifDock, 30);
    });
    dock.querySelector("#sa-mot-iqa-btn")?.addEventListener("click", () => {
      deps.onToggleIqa?.();
      window.setTimeout(renderMotifDock, 40);
    });
    dock.querySelectorAll("[data-sa-mot-beat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        defaultStepBeats = parseFloat(btn.getAttribute("data-sa-mot-beat") || "1") || 1;
        renderMotifDock();
      });
    });
    dock.querySelectorAll("[data-sa-mot-speed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playbackSpeed = parseFloat(btn.getAttribute("data-sa-mot-speed") || "0.85") || 0.85;
        if (playingKind === "MOTIF") playRecordedMotif();
        else renderMotifDock();
      });
    });
    dock.querySelectorAll("[data-sa-motif-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-sa-motif-step"));
        if (recordedSteps[idx]) {
          recordedSteps[idx].risha = recordedSteps[idx].risha === "↓" ? "↑" : "↓";
          renderMotifDock();
        }
      });
    });
    dock.querySelector("#sa-mot-undo")?.addEventListener("click", () => {
      recordedSteps.pop();
      renderMotifDock();
    });
    dock.querySelector("#sa-mot-clear")?.addEventListener("click", () => {
      stopPlayback(true);
      recordedSteps = [];
      renderMotifDock();
    });
    dock.querySelector("#sa-mot-save")?.addEventListener("click", () => {
      if (!recordedSteps.length) return;
      const defaultLbl = motifName || toolT(lg, "msDefaultMotif");
      const name = window.prompt(toolT(lg, "msPromptMotif"), defaultLbl);
      if (name === null) return;
      motifName = name.trim() || defaultLbl;
      saveMotifRecord(motifName, recordedSteps, deps.getState?.()?.bpm || 92);
      showToast(toolT(lg, "msMotifSaved", { name: motifName }), { type: "success", icon: "save", durationMs: 1800 });
    });
    dock.querySelector("#sa-mot-musicxml")?.addEventListener("click", () => {
      if (!recordedSteps.length) return;
      const xml = buildMicrotonalMusicXml(
        recordedSteps.map((s) => ({ absQ: s.absQ, beats: s.beats, risha: s.risha })),
        { title: motifName || "Oud Motif 24-TET", bpm: deps.getState?.()?.bpm || 92 }
      );
      downloadMusicXmlFile(xml, `${(motifName || "oud-motif").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.musicxml`);
      showToast(toolT(lg, "msXmlExported"), { type: "success", icon: "file", durationMs: 1800 });
    });
    dock.querySelector("#sa-mot-midi")?.addEventListener("click", () => {
      if (!recordedSteps.length) return;
      const bytes = buildMicrotonalMidiBytes(
        recordedSteps.map((s) => ({ absQ: s.absQ, beats: s.beats, velocity: s.risha === "↓" ? 105 : 86 })),
        { bpm: deps.getState?.()?.bpm || 92, trackName: motifName || "Oud Motif 24-TET" }
      );
      downloadMidiFile(bytes, `${motifName || "oud-motif-24tet"}.mid`);
      showToast(toolT(lg, "msMidiExported"), { type: "success", icon: "chords", durationMs: 1800 });
    });
    dock.querySelector("#sa-mot-link")?.addEventListener("click", () => {
      if (!recordedSteps.length) return;
      deps.onCopyMotifLink?.(encodeMotifParam(recordedSteps));
      showToast(toolT(lg, "msLinkCopied"), { type: "success", icon: "link", durationMs: 2000 });
    });
    dock.querySelector("#sa-mot-open-studio")?.addEventListener("click", () => openModal("repertoire"));
    dock.querySelector("#sa-mot-close")?.addEventListener("click", () => {
      isRecording = false;
      stopPlayback(true);
      dockVisible = false;
      renderMotifDock();
    });
  }

  function handleImportedMusicXmlText(xmlText) {
    const lg = getLang();
    const pcs = deps.getPitchClasses24?.() || [];
    const parsed = parseMicrotonalMusicXml(xmlText, pcs);
    if (!parsed.ok) {
      showToast(toolT(lg, "msImportXmlErrToast", { reason: parsed.error || "PARSE" }), { type: "warn", durationMs: 2400 });
      return false;
    }
    motifName = parsed.title;
    recordedSteps = parsed.notes.map((n) => ({
      absQ: n.absQ,
      pcQ: n.pcQ,
      centsDev: n.centsDev || 0,
      beats: n.beats || 1,
      risha: n.risha || "↓",
      label: n.label || ""
    }));
    dockVisible = true;
    isRecording = false;
    closeModal();
    renderMotifDock();
    deps.onLoadScoreOnStaff?.({
      title: parsed.title,
      bpm: parsed.bpm,
      notes: recordedSteps
    });
    showToast(
      toolT(lg, "msImportXmlOkToast", { title: parsed.title, count: recordedSteps.length }),
      { type: "success", icon: "file", durationMs: 2600 }
    );
    return true;
  }

  function triggerMusicXmlFilePicker() {
    if (typeof document === "undefined") return;
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".musicxml,.xml,application/vnd.recordare.musicxml+xml,text/xml";
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => handleImportedMusicXmlText(String(reader.result || ""));
      reader.readAsText(file, "utf-8");
    });
    input.click();
  }

  function openModal(initialTab = "dulab") {
    if (typeof document === "undefined" || !document.body) return;
    document.getElementById("sa-dulab-modal")?.remove();
    bindNeckCaptureOnce();

    let tab = initialTab === "motifs" ? "motifs" : (initialTab === "repertoire" ? "repertoire" : "dulab");

    const modal = document.createElement("div");
    modal.id = "sa-dulab-modal";
    modal.className = "sa-modal-backdrop";
    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) closeModal();
    });

    const render = () => {
      const lg = getLang();
      const allDulabs = sortRepertoireByDifficulty(getDulabList());
      const dulabIqaOptions = getUniqueRepertoireIqaIds(allDulabs);
      const dulabs = filterRepertoireItems(allDulabs, { difficulty: dulabDiffFilter, iqaId: dulabIqaFilter });
      if (dulabs.length && !dulabs.some((d) => d.id === selectedDulabId)) {
        selectedDulabId = dulabs[0].id;
      }
      const curDulab = getDulabById(selectedDulabId);
      const maqamObj = (deps.DB?.maqamat || []).find((m) => m.id === curDulab.maqamId);
      const st = deps.getState?.() || {};
      const timeline = computeDulabTimeline(curDulab, {
        bpm: st.bpm || curDulab.defaultBpm,
        speed: playbackSpeed,
        a4Hz: deps.getA4Hz?.() || 440,
        pitchClasses24: deps.getPitchClasses24?.() || [],
        rootQ: curDulab.rootQ,
        centsMap: maqamObj?.cents_dev || {}
      });

      let bodyHtml = "";
      if (tab === "dulab") {
        const dulabDiffBtns = [
          `<button type="button" class="sa-mini-chip ${dulabDiffFilter === "ALL" ? "is-active" : ""}" data-sa-dulab-diff="ALL">${toolT(lg, "msFilterAll")}</button>`,
          ...REPERTOIRE_DIFFICULTY_LEVELS.map((lv) => `
            <button type="button" class="sa-mini-chip ${Number(dulabDiffFilter) === lv ? "is-active" : ""}" data-sa-dulab-diff="${lv}">
              ${locDifficultyLabel(lg, lv)}
            </button>
          `)
        ].join("");

        const dulabIqaOptsHtml = [
          `<option value="ALL">${toolT(lg, "msFilterIqa")}: ${toolT(lg, "msFilterAll")}</option>`,
          ...dulabIqaOptions.map((qid) => `<option value="${qid}" ${dulabIqaFilter === qid ? "selected" : ""}>${locRepertoireIqaShort(lg, qid)}</option>`)
        ].join("");

        const listBtns = dulabs.length
          ? dulabs.map((d) => `
              <button type="button" class="sa-mini-chip ${d.id === curDulab.id ? "is-active" : ""}" data-sa-dulab-id="${d.id}">
                <span class="sa-rep-lvl-badge sa-rep-lvl-${d.difficulty || 2}">L${d.difficulty || 2}</span>
                ${locRepertoireText(lg, d.titlePt, d.titleEn)}
                <small class="sa-rep-iqa-tag">${locRepertoireIqaShort(lg, d.iqaId)}</small>
              </button>
            `).join("")
          : `<span class="sa-empty-hint">${toolT(lg, "msFilterEmpty")} <button type="button" id="sa-dulab-reset-filters" class="sa-mini-chip">${toolT(lg, "msFilterReset")}</button></span>`;

        const speedBtns = DULAB_SPEEDS.map((sp) => `
          <button type="button" class="sa-mini-chip ${playbackSpeed === sp ? "is-active" : ""}" data-sa-dulab-speed="${sp}">${sp}×</button>
        `).join("");

        const stepsHtml = timeline.events.map((ev) => `
          <span class="sa-risha-step ${ev.accent ? "is-accent" : ""} ${playingKind === "DULAB" && activeStepIdx === ev.index ? "is-playing" : ""}" data-sa-dulab-step="${ev.index}">
            <span class="sa-risha-arrow">${ev.risha}</span>
            <strong>${ev.label}</strong>
            <small>${ev.beats === 0.5 ? "½" : ev.beats}</small>
          </span>
        `).join("");

        bodyHtml = `
          <div class="sa-rep-filter-bar">
            <div class="sa-rep-filter-group">
              <span class="sa-toolbar-label">${toolT(lg, "msFilterLevel")}:</span>
              ${dulabDiffBtns}
            </div>
            <label class="sa-rep-iqa-select-wrap">
              <select id="sa-dulab-iqa-filter" class="sa-rep-select" aria-label="${toolT(lg, "msFilterIqa")}">${dulabIqaOptsHtml}</select>
            </label>
          </div>
          <div class="sa-dulab-pills" style="margin-top:8px;">${listBtns}</div>
          <p class="sa-onb-text" style="margin-top:10px;">${locRepertoireSummary(lg, curDulab)}</p>
          <div class="sa-lab-preview-box">
            <div class="sa-lab-subhead" style="margin-top:0;">
              <strong>${locRepertoireText(lg, curDulab.titlePt, curDulab.titleEn)}</strong>
              <span>${locDifficultyLabel(lg, curDulab.difficulty || 2)} · ${locRepertoireIqaShort(lg, curDulab.iqaId)} · ${toolT(lg, "msRishaLegend")} · ${timeline.bpm} BPM (${playbackSpeed}×)</span>
            </div>
            <div class="sa-risha-strip" style="margin-top:8px;">${stepsHtml}</div>
          </div>
          <div class="sa-diag-actions" style="justify-content:space-between; align-items:center;">
            <div class="sa-cr-speeds">
              <span class="sa-toolbar-label">${toolT(lg, "msSpeedLbl")}:</span>
              ${speedBtns}
              <button type="button" id="sa-dulab-loop-toggle" class="sa-mini-chip ${loopEnabled ? "is-active" : ""}">${uiIcon("loop", { size: 14 })} ${toolT(lg, "msLoopBtn")}</button>
              <button type="button" id="sa-dulab-iqa-toggle" class="sa-mini-chip ${deps.getIsIqaPlaying?.() ? "is-active" : ""}">${uiIcon("rhythm", { size: 14 })} ${toolT(lg, "msRhythm")}</button>
              <button type="button" id="sa-dulab-tap-btn" class="sa-mini-chip">${uiIcon("timer", { size: 14 })} Tap</button>
              <button type="button" id="sa-dulab-countin-btn" class="sa-mini-chip ${countInBeats > 0 ? "is-active" : ""}" title="${toolT(lg, "msCountInTitle")}">${uiIcon("bell", { size: 14 })} ${countInBeats ? `${countInBeats}t` : "Count"}</button>
              <button type="button" id="sa-speed-trainer-toggle" class="sa-mini-chip ${deps.getSpeedTrainer?.()?.enabled ? "is-active" : ""}" title="${toolT(lg, "msSpeedTrainerTitle")}">${uiIcon("bolt", { size: 14 })} ${toolT(lg, "msSpeedTrainerTitle")}</button>
            </div>
            <div class="sa-cr-speeds">
              <button type="button" id="sa-dulab-midi-btn" class="sa-pill-btn">${uiIcon("chords", { size: 14 })} .mid</button>
              <button type="button" id="sa-dulab-xml-btn" class="sa-pill-btn">${uiIcon("file", { size: 14 })} .musicxml</button>
              <button type="button" id="sa-dulab-apply-neck" class="sa-pill-btn">${uiIcon("oud", { size: 14 })} ${toolT(lg, "msApplyScale")}</button>
              <button type="button" id="sa-dulab-play-btn" class="sa-pill-btn is-active">
                ${playingKind === "DULAB" ? toolT(lg, "msStopDulab") : toolT(lg, "msPlayDulab")}
              </button>
            </div>
          </div>
        `;
      } else {
        const saved = loadSavedMotifs();
        const savedHtml = saved.length
          ? saved.map((m) => `
              <div class="sa-saved-tuning-row">
                <div>
                  <strong>${escapeHtml(m.name)}</strong>
                  <small style="display:block; opacity:0.75;">${m.steps.length} ${toolT(lg, "msNotesWord")} · ${m.bpm} BPM</small>
                </div>
                <div class="sa-saved-tuning-actions">
                  <button type="button" class="sa-mini-chip" data-sa-load-motif="${escapeHtml(m.id)}">▶ ${toolT(lg, "msLoad")}</button>
                  <button type="button" class="sa-mini-chip" data-sa-link-motif="${escapeHtml(m.id)}">${uiIcon("link", { size: 14 })}</button>
                  <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-del-motif="${escapeHtml(m.id)}">✕</button>
                </div>
              </div>
            `).join("")
          : `<p class="sa-empty-hint">${toolT(lg, "msNoSavedMotifs")}</p>`;

        bodyHtml = `
          <p class="sa-onb-text">
            ${toolT(lg, "msRecorderIntro")}
          </p>
          <div class="sa-diag-actions" style="justify-content:flex-start;">
            <button type="button" id="sa-launch-recorder-dock" class="sa-pill-btn is-active">
              ${uiIcon("record", { size: 14 })} ${toolT(lg, "msOpenFloatingRec")}
            </button>
          </div>
          <div class="sa-lab-saved-block">
            <h4 style="margin:12px 0 6px; font-size:0.78rem; color:var(--brass,#c99a49);">${toolT(lg, "msSavedPhrases")}</h4>
            <div class="sa-lab-saved-list">${savedHtml}</div>
          </div>
        `;
      }

      const allPieces = sortRepertoireByDifficulty(getClassicalPieceList());
      const pieceIqaOptions = getUniqueRepertoireIqaIds(allPieces);
      const pieces = filterRepertoireItems(allPieces, {
        difficulty: pieceDiffFilter,
        iqaId: pieceIqaFilter,
        formKey: pieceFormFilter
      });
      if (pieces.length && !pieces.some((p) => p.id === selectedPieceId)) {
        selectedPieceId = pieces[0].id;
        selectedPieceSectionId = "ALL";
      }
      const curPiece = getClassicalPieceById(selectedPieceId);
      const curPieceSecDulab = buildClassicalPieceSectionDulab(curPiece, selectedPieceSectionId);
      const curPieceMaqam = (deps.DB?.maqamat || []).find((m) => m.id === curPieceSecDulab.maqamId);
      const pieceTimeline = computeDulabTimeline(curPieceSecDulab, {
        bpm: st.bpm || curPieceSecDulab.defaultBpm,
        speed: playbackSpeed,
        a4Hz: deps.getA4Hz?.() || 440,
        pitchClasses24: deps.getPitchClasses24?.() || [],
        rootQ: curPieceSecDulab.rootQ,
        centsMap: curPieceMaqam?.cents_dev || {}
      });

      if (tab === "repertoire") {
        const pieceFormBtns = ["ALL", "longa", "samai", "bashraf"].map((fk) => `
          <button type="button" class="sa-mini-chip ${pieceFormFilter === fk ? "is-active" : ""}" data-sa-piece-form="${fk}">
            ${fk === "ALL" ? locFormLabel(lg, "all") : locFormLabel(lg, fk)}
          </button>
        `).join("");

        const pieceDiffBtns = [
          `<button type="button" class="sa-mini-chip ${pieceDiffFilter === "ALL" ? "is-active" : ""}" data-sa-piece-diff="ALL">${toolT(lg, "msFilterAll")}</button>`,
          ...REPERTOIRE_DIFFICULTY_LEVELS.map((lv) => `
            <button type="button" class="sa-mini-chip ${Number(pieceDiffFilter) === lv ? "is-active" : ""}" data-sa-piece-diff="${lv}">
              ${locDifficultyLabel(lg, lv)}
            </button>
          `)
        ].join("");

        const pieceIqaOptsHtml = [
          `<option value="ALL">${toolT(lg, "msFilterIqa")}: ${toolT(lg, "msFilterAll")}</option>`,
          ...pieceIqaOptions.map((qid) => `<option value="${qid}" ${pieceIqaFilter === qid ? "selected" : ""}>${locRepertoireIqaShort(lg, qid)}</option>`)
        ].join("");

        const pieceBtns = pieces.length
          ? pieces.map((pc) => `
              <button type="button" class="sa-mini-chip ${pc.id === curPiece.id ? "is-active" : ""}" data-sa-piece-id="${pc.id}">
                <span class="sa-rep-lvl-badge sa-rep-lvl-${pc.difficulty || 2}">L${pc.difficulty || 2}</span>
                ${locRepertoireText(lg, pc.titlePt, pc.titleEn)}
                <small class="sa-rep-iqa-tag">${locRepertoireIqaShort(lg, pc.iqaId)}</small>
              </button>
            `).join("")
          : `<span class="sa-empty-hint">${toolT(lg, "msFilterEmpty")} <button type="button" id="sa-piece-reset-filters" class="sa-mini-chip">${toolT(lg, "msFilterReset")}</button></span>`;

        const secBtns = [
          `<button type="button" class="sa-mini-chip ${selectedPieceSectionId === "ALL" ? "is-active" : ""}" data-sa-piece-sec="ALL">${toolT(lg, "msFullPiece")}</button>`,
          ...(curPiece.sections || []).map((sec) => `
            <button type="button" class="sa-mini-chip ${selectedPieceSectionId === sec.id ? "is-active" : ""}" data-sa-piece-sec="${sec.id}">
              ${locRepertoireText(lg, sec.labelPt, sec.labelEn)}
            </button>
          `)
        ].join("");

        const pSpeedsHtml = DULAB_SPEEDS.map((sp) => `
          <button type="button" class="sa-mini-chip ${Math.abs(playbackSpeed - sp) < 0.01 ? "is-active" : ""}" data-sa-piece-speed="${sp}">${sp}×</button>
        `).join("");

        const pStepsHtml = pieceTimeline.events.map((ev) => `
          <div class="sa-risha-step ${activeStepIdx === ev.index && playingKind === "PIECE" ? "is-current" : ""} ${ev.accent ? "is-accent" : ""}" data-sa-step-idx="${ev.index}">
            <span class="sa-risha-arrow">${ev.risha}</span>
            <strong>${ev.label}</strong>
            <small>${ev.beats === 0.5 ? "½" : ev.beats}</small>
          </div>
        `).join("");

        bodyHtml = `
          <div class="sa-rep-filter-bar">
            <div class="sa-rep-filter-group">
              <span class="sa-toolbar-label">${toolT(lg, "msFilterForm")}:</span>
              ${pieceFormBtns}
            </div>
            <label class="sa-rep-iqa-select-wrap">
              <select id="sa-piece-iqa-filter" class="sa-rep-select" aria-label="${toolT(lg, "msFilterIqa")}">${pieceIqaOptsHtml}</select>
            </label>
          </div>
          <div class="sa-rep-filter-bar" style="margin-top:6px;">
            <div class="sa-rep-filter-group">
              <span class="sa-toolbar-label">${toolT(lg, "msFilterLevel")}:</span>
              ${pieceDiffBtns}
            </div>
          </div>
          <div class="sa-dulab-pills" style="margin-top:8px;">${pieceBtns}</div>
          <div class="sa-dulab-pills" style="margin-top:8px;">${secBtns}</div>
          <p class="sa-onb-text" style="margin-top:10px;">${locRepertoireSummary(lg, curPiece)}</p>
          <div class="sa-lab-preview-box">
            <div class="sa-lab-subhead" style="margin-top:0;">
              <strong>${locRepertoireText(lg, curPieceSecDulab.titlePt, curPieceSecDulab.titleEn)}</strong>
              <span>${locDifficultyLabel(lg, curPiece.difficulty || 2)} · ${locRepertoireIqaShort(lg, curPieceSecDulab.iqaId)} · ${locRepertoireText(lg, curPieceSecDulab.modulationPt || "", curPieceSecDulab.modulationEn || "")} · ${pieceTimeline.bpm} BPM (${playbackSpeed}×)</span>
            </div>
            <div class="sa-risha-strip" style="margin-top:8px;">${pStepsHtml}</div>
          </div>
          <div class="sa-dulab-controls">
            <div class="sa-cr-speeds">
              ${pSpeedsHtml}
              <button type="button" id="sa-piece-loop-toggle" class="sa-mini-chip ${loopEnabled ? "is-active" : ""}">${uiIcon("loop", { size: 14 })} ${toolT(lg, "msLoopBtn")}</button>
              <button type="button" id="sa-piece-iqa-toggle" class="sa-mini-chip ${deps.getIsIqaPlaying?.() ? "is-active" : ""}">${uiIcon("rhythm", { size: 14 })} ${toolT(lg, "msRhythm")}</button>
              <button type="button" id="sa-piece-tap-btn" class="sa-mini-chip">${uiIcon("timer", { size: 14 })} Tap</button>
              <button type="button" id="sa-piece-countin-btn" class="sa-mini-chip ${countInBeats > 0 ? "is-active" : ""}">${uiIcon("bell", { size: 14 })} ${countInBeats ? `${countInBeats}t` : "Count"}</button>
              <button type="button" id="sa-piece-speed-trainer" class="sa-mini-chip ${deps.getSpeedTrainer?.()?.enabled ? "is-active" : ""}">${uiIcon("bolt", { size: 14 })} ${toolT(lg, "msSpeedTrainerTitle")}</button>
            </div>
            <div class="sa-cr-speeds">
              <button type="button" id="sa-piece-import-xml" class="sa-pill-btn">${uiIcon("upload", { size: 14 })} ${toolT(lg, "msImportXmlBtn")}</button>
              <button type="button" id="sa-piece-send-staff" class="sa-pill-btn">${uiIcon("staff", { size: 14 })} ${toolT(lg, "msSendToStaff")}</button>
              <button type="button" id="sa-piece-midi-btn" class="sa-pill-btn">${uiIcon("chords", { size: 14 })} .mid</button>
              <button type="button" id="sa-piece-xml-btn" class="sa-pill-btn">${uiIcon("file", { size: 14 })} .musicxml</button>
              <button type="button" id="sa-piece-apply-neck" class="sa-pill-btn">${uiIcon("oud", { size: 14 })} ${toolT(lg, "msApplyScale")}</button>
              <button type="button" id="sa-piece-play-btn" class="sa-pill-btn is-active">
                ${playingKind === "PIECE" ? toolT(lg, "msStop") : toolT(lg, "msPlaySection")}
              </button>
            </div>
          </div>
        `;
      }

      const allJazz = sortRepertoireByDifficulty(getJazzPieceList());
      const jazzIqaOptions = getUniqueRepertoireIqaIds(allJazz);
      const jazzList = filterRepertoireItems(allJazz, {
        difficulty: jazzDiffFilter,
        iqaId: jazzIqaFilter,
        formKey: jazzStyleFilter
      });
      if (jazzList.length && !jazzList.some((p) => p.id === selectedJazzId)) {
        selectedJazzId = jazzList[0].id;
        selectedJazzSectionId = "ALL";
      }
      const curJazz = getJazzPieceById(selectedJazzId);
      const curJazzSec = buildJazzPieceSectionDulab(curJazz, selectedJazzSectionId);
      const jazzTimeline = computeDulabTimeline(curJazzSec, {
        bpm: st.bpm || curJazzSec.defaultBpm,
        speed: playbackSpeed,
        a4Hz: deps.getA4Hz?.() || 440,
        pitchClasses24: deps.getPitchClasses24?.() || [],
        rootQ: curJazzSec.rootQ,
        centsMap: {}
      });

      if (tab === "jazz") {
        const jStyleBtns = ["ALL", "blues", "modal", "waltz", "bossa", "swing"].map((sk) => `
          <button type="button" class="sa-mini-chip ${jazzStyleFilter === sk ? "is-active" : ""}" data-sa-jazz-style="${sk}">
            ${sk === "ALL" ? locJazzStyleLabel(lg, "all") : locJazzStyleLabel(lg, sk)}
          </button>
        `).join("");

        const jDiffBtns = [
          `<button type="button" class="sa-mini-chip ${jazzDiffFilter === "ALL" ? "is-active" : ""}" data-sa-jazz-diff="ALL">${toolT(lg, "msFilterAll")}</button>`,
          ...REPERTOIRE_DIFFICULTY_LEVELS.map((lv) => `
            <button type="button" class="sa-mini-chip ${Number(jazzDiffFilter) === lv ? "is-active" : ""}" data-sa-jazz-diff="${lv}">
              ${locDifficultyLabel(lg, lv)}
            </button>
          `)
        ].join("");

        const jIqaOptsHtml = [
          `<option value="ALL">${toolT(lg, "msFilterGroove")}: ${toolT(lg, "msFilterAll")}</option>`,
          ...jazzIqaOptions.map((qid) => `<option value="${qid}" ${jazzIqaFilter === qid ? "selected" : ""}>${locRepertoireIqaShort(lg, qid)}</option>`)
        ].join("");

        const jPieceBtns = jazzList.length
          ? jazzList.map((pc) => `
              <button type="button" class="sa-mini-chip ${pc.id === curJazz.id ? "is-active" : ""}" data-sa-jazz-id="${pc.id}">
                <span class="sa-rep-lvl-badge sa-rep-lvl-${pc.difficulty || 2}">L${pc.difficulty || 2}</span>
                ${locRepertoireText(lg, pc.titlePt, pc.titleEn)}
                <small class="sa-rep-iqa-tag">${locRepertoireIqaShort(lg, pc.iqaId)}</small>
              </button>
            `).join("")
          : `<span class="sa-empty-hint">${toolT(lg, "msFilterEmpty")} <button type="button" id="sa-jazz-reset-filters" class="sa-mini-chip">${toolT(lg, "msFilterReset")}</button></span>`;

        const jSecBtns = [
          `<button type="button" class="sa-mini-chip ${selectedJazzSectionId === "ALL" ? "is-active" : ""}" data-sa-jazz-sec="ALL">${toolT(lg, "msFullPiece")}</button>`,
          ...(curJazz.sections || []).map((sec) => `
            <button type="button" class="sa-mini-chip ${selectedJazzSectionId === sec.id ? "is-active" : ""}" data-sa-jazz-sec="${sec.id}">
              ${locRepertoireText(lg, sec.labelPt, sec.labelEn)}
            </button>
          `)
        ].join("");

        const jSpeedsHtml = DULAB_SPEEDS.map((sp) => `
          <button type="button" class="sa-mini-chip ${Math.abs(playbackSpeed - sp) < 0.01 ? "is-active" : ""}" data-sa-jazz-speed="${sp}">${sp}×</button>
        `).join("");

        const jStepsHtml = jazzTimeline.events.map((ev) => `
          <div class="sa-risha-step ${activeStepIdx === ev.index && playingKind === "JAZZ" ? "is-current" : ""} ${ev.accent ? "is-accent" : ""}" data-sa-jazz-step-idx="${ev.index}">
            <span class="sa-risha-arrow">${ev.risha}</span>
            <strong>${ev.label}</strong>
            <small>${ev.beats === 0.5 ? "½" : ev.beats}</small>
          </div>
        `).join("");

        bodyHtml = `
          <div class="sa-rep-filter-bar">
            <div class="sa-rep-filter-group">
              <span class="sa-toolbar-label">${toolT(lg, "msFilterStyle")}:</span>
              ${jStyleBtns}
            </div>
            <label class="sa-rep-iqa-select-wrap">
              <select id="sa-jazz-iqa-filter" class="sa-rep-select" aria-label="${toolT(lg, "msFilterGroove")}">${jIqaOptsHtml}</select>
            </label>
          </div>
          <div class="sa-rep-filter-bar" style="margin-top:6px;">
            <div class="sa-rep-filter-group">
              <span class="sa-toolbar-label">${toolT(lg, "msFilterLevel")}:</span>
              ${jDiffBtns}
            </div>
          </div>
          <div class="sa-dulab-pills" style="margin-top:8px;">${jPieceBtns}</div>
          <div class="sa-dulab-pills" style="margin-top:8px;">${jSecBtns}</div>
          <p class="sa-onb-text" style="margin-top:10px;">${locRepertoireSummary(lg, curJazz)}</p>
          <div class="sa-jazz-chords-bar">
            <strong>${toolT(lg, "msJazzChordsLbl")}:</strong>
            <code>${curJazzSec.chords}</code>
          </div>
          <div class="sa-lab-preview-box">
            <div class="sa-lab-subhead" style="margin-top:0;">
              <strong>${locRepertoireText(lg, curJazzSec.titlePt, curJazzSec.titleEn)}</strong>
              <span>${locDifficultyLabel(lg, curJazz.difficulty || 2)} · ${locRepertoireIqaShort(lg, curJazzSec.iqaId)} · ${jazzTimeline.bpm} BPM (${playbackSpeed}×)</span>
            </div>
            <div class="sa-risha-strip" style="margin-top:8px;">${jStepsHtml}</div>
          </div>
          <div class="sa-dulab-controls">
            <div class="sa-cr-speeds">
              ${jSpeedsHtml}
              <button type="button" id="sa-jazz-loop-toggle" class="sa-mini-chip ${loopEnabled ? "is-active" : ""}">${uiIcon("loop", { size: 14 })} ${toolT(lg, "msLoopBtn")}</button>
              <button type="button" id="sa-jazz-iqa-toggle" class="sa-mini-chip ${deps.getIsIqaPlaying?.() ? "is-active" : ""}">${uiIcon("rhythm", { size: 14 })} ${toolT(lg, "msRhythm")}</button>
              <button type="button" id="sa-jazz-tap-btn" class="sa-mini-chip">${uiIcon("timer", { size: 14 })} Tap</button>
              <button type="button" id="sa-jazz-countin-btn" class="sa-mini-chip ${countInBeats > 0 ? "is-active" : ""}">${uiIcon("bell", { size: 14 })} ${countInBeats ? `${countInBeats}t` : "Count"}</button>
              <button type="button" id="sa-jazz-speed-trainer" class="sa-mini-chip ${deps.getSpeedTrainer?.()?.enabled ? "is-active" : ""}">${uiIcon("bolt", { size: 14 })} ${toolT(lg, "msSpeedTrainerTitle")}</button>
            </div>
            <div class="sa-cr-speeds">
              <button type="button" id="sa-jazz-send-staff" class="sa-pill-btn">${uiIcon("staff", { size: 14 })} ${toolT(lg, "msSendToStaff")}</button>
              <button type="button" id="sa-jazz-midi-btn" class="sa-pill-btn">${uiIcon("chords", { size: 14 })} .mid</button>
              <button type="button" id="sa-jazz-xml-btn" class="sa-pill-btn">${uiIcon("file", { size: 14 })} .musicxml</button>
              <button type="button" id="sa-jazz-apply-neck" class="sa-pill-btn">${uiIcon("oud", { size: 14 })} ${toolT(lg, "msApplyScale")}</button>
              <button type="button" id="sa-jazz-play-btn" class="sa-pill-btn is-active">
                ${playingKind === "JAZZ" ? toolT(lg, "msStop") : toolT(lg, "msPlayJazz")}
              </button>
            </div>
          </div>
        `;
      }

      modal.innerHTML = `
        <div class="sa-modal-card sa-lab-card" role="dialog" aria-modal="true" aria-label="${toolT(lg, "msTitle")}">
          <div class="sa-modal-header">
            <h3>${uiIcon("note", { size: 14 })} ${toolT(lg, "msTitle")}</h3>
            <button type="button" class="sa-modal-close" id="sa-dulab-close" aria-label="${toolT(lg, "msClose")}">✕</button>
          </div>
          <div class="sa-lab-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${tab === "dulab" ? "true" : "false"}" class="sa-pill-btn ${tab === "dulab" ? "is-active" : ""}" data-sa-dulab-tab="dulab">
              ${uiIcon("note", { size: 14 })} ${toolT(lg, "msTabDulabs")}
            </button>
            <button type="button" role="tab" aria-selected="${tab === "repertoire" ? "true" : "false"}" class="sa-pill-btn ${tab === "repertoire" ? "is-active" : ""}" data-sa-dulab-tab="repertoire">
              ${uiIcon("staff", { size: 14 })} ${toolT(lg, "msTabPieces")}
            </button>
            <button type="button" role="tab" aria-selected="${tab === "jazz" ? "true" : "false"}" class="sa-pill-btn ${tab === "jazz" ? "is-active" : ""}" data-sa-dulab-tab="jazz">
              ${uiIcon("chords", { size: 14 })} ${toolT(lg, "msTabJazz")}
            </button>
            <button type="button" role="tab" aria-selected="${tab === "motifs" ? "true" : "false"}" class="sa-pill-btn ${tab === "motifs" ? "is-active" : ""}" data-sa-dulab-tab="motifs">
              ${uiIcon("record", { size: 14 })} ${toolT(lg, "msRecorderTitle")}
            </button>
          </div>
          <div class="sa-modal-body">${bodyHtml}</div>
        </div>
      `;

      modal.querySelector("#sa-dulab-close")?.addEventListener("click", closeModal);
      modal.querySelectorAll("[data-sa-dulab-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextTab = btn.getAttribute("data-sa-dulab-tab"); tab = (nextTab === "motifs" || nextTab === "repertoire" || nextTab === "jazz") ? nextTab : "dulab";
          render();
        });
      });

      if (tab === "dulab") {
        modal.querySelectorAll("[data-sa-dulab-diff]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const val = btn.getAttribute("data-sa-dulab-diff") || "ALL";
            dulabDiffFilter = val === "ALL" ? "ALL" : Number(val);
            render();
          });
        });
        modal.querySelector("#sa-dulab-iqa-filter")?.addEventListener("change", (ev) => {
          dulabIqaFilter = /** @type {HTMLSelectElement} */ (ev.target).value || "ALL";
          render();
        });
        modal.querySelector("#sa-dulab-reset-filters")?.addEventListener("click", () => {
          dulabDiffFilter = "ALL";
          dulabIqaFilter = "ALL";
          render();
        });
        modal.querySelectorAll("[data-sa-dulab-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedDulabId = btn.getAttribute("data-sa-dulab-id") || selectedDulabId;
            if (playingKind === "DULAB") playSelectedDulab();
            render();
          });
        });
        modal.querySelectorAll("[data-sa-dulab-speed]").forEach((btn) => {
          btn.addEventListener("click", () => {
            playbackSpeed = parseFloat(btn.getAttribute("data-sa-dulab-speed") || "0.85") || 0.85;
            if (playingKind === "DULAB") playSelectedDulab();
            render();
          });
        });
        modal.querySelector("#sa-dulab-loop-toggle")?.addEventListener("click", () => {
          loopEnabled = !loopEnabled;
          render();
        });
        modal.querySelector("#sa-dulab-countin-btn")?.addEventListener("click", () => {
          countInBeats = countInBeats === 0 ? 4 : (countInBeats === 4 ? 2 : 0);
          render();
        });
        modal.querySelector("#sa-dulab-tap-btn")?.addEventListener("click", () => {
          deps.onTapTempo?.();
          window.setTimeout(render, 30);
        });
        modal.querySelector("#sa-speed-trainer-toggle")?.addEventListener("click", () => {
          const cur = deps.getSpeedTrainer?.() || {};
          const nextEn = !cur.enabled;
          const base = Number(st.bpm) || cur.startBpm || 88;
          deps.onConfigureSpeedTrainer?.({
            enabled: nextEn,
            startBpm: base,
            targetBpm: Math.min(175, base + 24),
            stepBpm: 4,
            cyclesPerStep: 2,
            completedCycles: 0
          });
          render();
          showToast(
            nextEn
              ? toolT(lg, "msAutoSpeedOn", { base, max: Math.min(175, base + 24) })
              : toolT(lg, "msAutoSpeedOff"),
            { type: "info", icon: "bolt", durationMs: 1600 }
          );
        });
        modal.querySelector("#sa-dulab-iqa-toggle")?.addEventListener("click", () => {
          deps.onToggleIqa?.();
          window.setTimeout(render, 40);
        });
        modal.querySelector("#sa-dulab-xml-btn")?.addEventListener("click", () => {
          const xml = buildMicrotonalMusicXml(
            timeline.events.map((ev) => ({ absQ: ev.absQ, beats: ev.beats, risha: ev.risha })),
            { title: `${curDulab.titleEn} (24-TET)`, bpm: timeline.bpm }
          );
          downloadMusicXmlFile(xml, `${curDulab.id}.musicxml`);
          showToast(toolT(lg, "msXmlFileToast", { id: curDulab.id }), { type: "success", icon: "file", durationMs: 1800 });
        });
        modal.querySelector("#sa-dulab-midi-btn")?.addEventListener("click", () => {
          const bytes = buildMicrotonalMidiBytes(
            timeline.events.map((ev) => ({ absQ: ev.absQ, beats: ev.beats, velocity: ev.accent ? 112 : 90 })),
            { bpm: timeline.bpm, trackName: curDulab.titleEn }
          );
          downloadMidiFile(bytes, `${curDulab.id}.mid`);
          showToast(toolT(lg, "msMidiFileToast", { id: curDulab.id }), { type: "success", icon: "chords", durationMs: 1800 });
        });
        modal.querySelector("#sa-dulab-apply-neck")?.addEventListener("click", () => {
          deps.onApplyDulabContext?.(curDulab);
          showToast(toolT(lg, "msAppliedToast", { title: locRepertoireText(lg, curDulab.titlePt, curDulab.titleEn) }), { type: "success", icon: "oud", durationMs: 1800 });
        });
        modal.querySelector("#sa-dulab-play-btn")?.addEventListener("click", () => {
          if (playingKind === "DULAB") stopPlayback(false);
          else { deps.onApplyDulabContext?.(curDulab); playSelectedDulab(); }
        });
      } else if (tab === "repertoire") {
        modal.querySelectorAll("[data-sa-piece-form]").forEach((btn) => {
          btn.addEventListener("click", () => {
            pieceFormFilter = btn.getAttribute("data-sa-piece-form") || "ALL";
            render();
          });
        });
        modal.querySelectorAll("[data-sa-piece-diff]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const val = btn.getAttribute("data-sa-piece-diff") || "ALL";
            pieceDiffFilter = val === "ALL" ? "ALL" : Number(val);
            render();
          });
        });
        modal.querySelector("#sa-piece-iqa-filter")?.addEventListener("change", (ev) => {
          pieceIqaFilter = /** @type {HTMLSelectElement} */ (ev.target).value || "ALL";
          render();
        });
        modal.querySelector("#sa-piece-reset-filters")?.addEventListener("click", () => {
          pieceFormFilter = "ALL";
          pieceDiffFilter = "ALL";
          pieceIqaFilter = "ALL";
          render();
        });
        modal.querySelectorAll("[data-sa-piece-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedPieceId = btn.getAttribute("data-sa-piece-id") || selectedPieceId;
            selectedPieceSectionId = "ALL";
            if (playingKind === "PIECE") playSelectedClassicalPiece();
            render();
          });
        });
        modal.querySelectorAll("[data-sa-piece-sec]").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedPieceSectionId = btn.getAttribute("data-sa-piece-sec") || "ALL";
            if (playingKind === "PIECE") playSelectedClassicalPiece();
            render();
          });
        });
        modal.querySelectorAll("[data-sa-piece-speed]").forEach((btn) => {
          btn.addEventListener("click", () => {
            playbackSpeed = parseFloat(btn.getAttribute("data-sa-piece-speed") || "0.85") || 0.85;
            if (playingKind === "PIECE") playSelectedClassicalPiece();
            render();
          });
        });
        modal.querySelector("#sa-piece-loop-toggle")?.addEventListener("click", () => {
          loopEnabled = !loopEnabled;
          render();
        });
        modal.querySelector("#sa-piece-iqa-toggle")?.addEventListener("click", () => {
          deps.onToggleIqa?.();
          window.setTimeout(render, 40);
        });
        modal.querySelector("#sa-piece-countin-btn")?.addEventListener("click", () => {
          countInBeats = countInBeats === 0 ? 4 : (countInBeats === 4 ? 2 : 0);
          render();
        });
        modal.querySelector("#sa-piece-tap-btn")?.addEventListener("click", () => {
          deps.onTapTempo?.();
          window.setTimeout(render, 30);
        });
        modal.querySelector("#sa-piece-speed-trainer")?.addEventListener("click", () => {
          const cur = deps.getSpeedTrainer?.() || {};
          const nextEn = !cur.enabled;
          const base = Number(st.bpm) || cur.startBpm || curPieceSecDulab.defaultBpm;
          deps.onConfigureSpeedTrainer?.({
            enabled: nextEn,
            startBpm: base,
            targetBpm: Math.min(175, base + 24),
            stepBpm: 4,
            cyclesPerStep: 2,
            completedCycles: 0
          });
          render();
        });
        modal.querySelector("#sa-piece-import-xml")?.addEventListener("click", () => {
          triggerMusicXmlFilePicker();
        });
        modal.querySelector("#sa-piece-send-staff")?.addEventListener("click", () => {
          deps.onApplyDulabContext?.(curPieceSecDulab);
          const titleLoc = locRepertoireText(lg, curPieceSecDulab.titlePt, curPieceSecDulab.titleEn);
          deps.onLoadScoreOnStaff?.({
            title: titleLoc,
            bpm: pieceTimeline.bpm,
            notes: pieceTimeline.events.map((ev) => ({
              absQ: ev.absQ,
              pcQ: ev.pcQ,
              beats: ev.beats,
              risha: ev.risha,
              label: ev.label
            }))
          });
          showToast(toolT(lg, "msSentToStaffToast", { title: titleLoc }), { type: "success", icon: "staff", durationMs: 2000 });
          closeModal();
        });
        modal.querySelector("#sa-piece-midi-btn")?.addEventListener("click", () => {
          const bytes = buildMicrotonalMidiBytes(
            pieceTimeline.events.map((ev) => ({ absQ: ev.absQ, beats: ev.beats, velocity: ev.accent ? 112 : 90 })),
            { bpm: pieceTimeline.bpm, trackName: curPieceSecDulab.titleEn }
          );
          downloadMidiFile(bytes, `${curPieceSecDulab.id}.mid`);
          showToast(toolT(lg, "msMidiFileToast", { id: curPieceSecDulab.id }), { type: "success", icon: "chords", durationMs: 1800 });
        });
        modal.querySelector("#sa-piece-xml-btn")?.addEventListener("click", () => {
          const xml = buildMicrotonalMusicXml(
            pieceTimeline.events.map((ev) => ({ absQ: ev.absQ, beats: ev.beats, risha: ev.risha })),
            { title: `${curPieceSecDulab.titleEn} (24-TET)`, bpm: pieceTimeline.bpm }
          );
          downloadMusicXmlFile(xml, `${curPieceSecDulab.id}.musicxml`);
          showToast(toolT(lg, "msXmlFileToast", { id: curPieceSecDulab.id }), { type: "success", icon: "file", durationMs: 1800 });
        });
        modal.querySelector("#sa-piece-apply-neck")?.addEventListener("click", () => {
          deps.onApplyDulabContext?.(curPieceSecDulab);
          showToast(toolT(lg, "msAppliedToast", { title: locRepertoireText(lg, curPieceSecDulab.titlePt, curPieceSecDulab.titleEn) }), { type: "success", icon: "oud", durationMs: 1800 });
        });
        modal.querySelector("#sa-piece-play-btn")?.addEventListener("click", () => {
          if (playingKind === "PIECE") { stopPlayback(false); render(); }
          else { deps.onApplyDulabContext?.(curPieceSecDulab); playSelectedClassicalPiece(); render(); }
        });
      } else if (tab === "jazz") {
        modal.querySelectorAll("[data-sa-jazz-style]").forEach((btn) => {
          btn.addEventListener("click", () => {
            jazzStyleFilter = btn.getAttribute("data-sa-jazz-style") || "ALL";
            render();
          });
        });
        modal.querySelectorAll("[data-sa-jazz-diff]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const val = btn.getAttribute("data-sa-jazz-diff") || "ALL";
            jazzDiffFilter = val === "ALL" ? "ALL" : Number(val);
            render();
          });
        });
        modal.querySelector("#sa-jazz-iqa-filter")?.addEventListener("change", (ev) => {
          jazzIqaFilter = /** @type {HTMLSelectElement} */ (ev.target).value || "ALL";
          render();
        });
        modal.querySelector("#sa-jazz-reset-filters")?.addEventListener("click", () => {
          jazzStyleFilter = "ALL";
          jazzDiffFilter = "ALL";
          jazzIqaFilter = "ALL";
          render();
        });
        modal.querySelectorAll("[data-sa-jazz-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedJazzId = btn.getAttribute("data-sa-jazz-id") || selectedJazzId;
            selectedJazzSectionId = "ALL";
            if (playingKind === "JAZZ") playSelectedJazzPiece();
            render();
          });
        });
        modal.querySelectorAll("[data-sa-jazz-sec]").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedJazzSectionId = btn.getAttribute("data-sa-jazz-sec") || "ALL";
            if (playingKind === "JAZZ") playSelectedJazzPiece();
            render();
          });
        });
        modal.querySelectorAll("[data-sa-jazz-speed]").forEach((btn) => {
          btn.addEventListener("click", () => {
            playbackSpeed = parseFloat(btn.getAttribute("data-sa-jazz-speed") || "0.85") || 0.85;
            if (playingKind === "JAZZ") playSelectedJazzPiece();
            render();
          });
        });
        modal.querySelector("#sa-jazz-loop-toggle")?.addEventListener("click", () => {
          loopEnabled = !loopEnabled;
          render();
        });
        modal.querySelector("#sa-jazz-iqa-toggle")?.addEventListener("click", () => {
          deps.onToggleIqa?.();
          window.setTimeout(render, 40);
        });
        modal.querySelector("#sa-jazz-countin-btn")?.addEventListener("click", () => {
          countInBeats = countInBeats === 0 ? 4 : (countInBeats === 4 ? 2 : 0);
          render();
        });
        modal.querySelector("#sa-jazz-tap-btn")?.addEventListener("click", () => {
          deps.onTapTempo?.();
          window.setTimeout(render, 30);
        });
        modal.querySelector("#sa-jazz-speed-trainer")?.addEventListener("click", () => {
          const cur = deps.getSpeedTrainer?.() || {};
          const nextEn = !cur.enabled;
          const base = Number(st.bpm) || cur.startBpm || curJazzSec.defaultBpm;
          deps.onConfigureSpeedTrainer?.({
            enabled: nextEn,
            startBpm: base,
            targetBpm: Math.min(175, base + 24),
            stepBpm: 4,
            cyclesPerStep: 2,
            completedCycles: 0
          });
          render();
        });
        modal.querySelector("#sa-jazz-send-staff")?.addEventListener("click", () => {
          deps.onApplyDulabContext?.(curJazzSec);
          const titleLoc = locRepertoireText(lg, curJazzSec.titlePt, curJazzSec.titleEn);
          deps.onLoadScoreOnStaff?.({
            title: titleLoc,
            bpm: jazzTimeline.bpm,
            notes: jazzTimeline.events.map((ev) => ({
              absQ: ev.absQ,
              pcQ: ev.pcQ,
              beats: ev.beats,
              risha: ev.risha,
              label: ev.label
            }))
          });
          showToast(toolT(lg, "msSentToStaffToast", { title: titleLoc }), { type: "success", icon: "staff", durationMs: 2000 });
          closeModal();
        });
        modal.querySelector("#sa-jazz-midi-btn")?.addEventListener("click", () => {
          const bytes = buildMicrotonalMidiBytes(
            jazzTimeline.events.map((ev) => ({ absQ: ev.absQ, beats: ev.beats, velocity: ev.accent ? 112 : 90 })),
            { bpm: jazzTimeline.bpm, trackName: curJazzSec.titleEn }
          );
          downloadMidiFile(bytes, `${curJazzSec.id}.mid`);
          showToast(toolT(lg, "msMidiFileToast", { id: curJazzSec.id }), { type: "success", icon: "chords", durationMs: 1800 });
        });
        modal.querySelector("#sa-jazz-xml-btn")?.addEventListener("click", () => {
          const xml = buildMicrotonalMusicXml(
            jazzTimeline.events.map((ev) => ({ absQ: ev.absQ, beats: ev.beats, risha: ev.risha })),
            { title: `${curJazzSec.titleEn} (24-TET)`, bpm: jazzTimeline.bpm }
          );
          downloadMusicXmlFile(xml, `${curJazzSec.id}.musicxml`);
          showToast(toolT(lg, "msXmlFileToast", { id: curJazzSec.id }), { type: "success", icon: "file", durationMs: 1800 });
        });
        modal.querySelector("#sa-jazz-apply-neck")?.addEventListener("click", () => {
          deps.onApplyDulabContext?.(curJazzSec);
          showToast(toolT(lg, "msAppliedToast", { title: locRepertoireText(lg, curJazzSec.titlePt, curJazzSec.titleEn) }), { type: "success", icon: "oud", durationMs: 1800 });
        });
        modal.querySelector("#sa-jazz-play-btn")?.addEventListener("click", () => {
          if (playingKind === "JAZZ") { stopPlayback(false); render(); }
          else { deps.onApplyDulabContext?.(curJazzSec); playSelectedJazzPiece(); render(); }
        });
      } else {
        modal.querySelector("#sa-launch-recorder-dock")?.addEventListener("click", () => {
          dockVisible = true;
          isRecording = true;
          closeModal();
          renderMotifDock();
          showToast(toolT(lg, "msClickNeckRec"), { type: "info", icon: "record", durationMs: 2200 });
        });
        modal.querySelectorAll("[data-sa-load-motif]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-sa-load-motif") || "";
            const found = loadSavedMotifs().find((m) => m.id === id);
            if (!found) return;
            motifName = found.name;
            recordedSteps = found.steps.slice();
            dockVisible = true;
            isRecording = false;
            closeModal();
            renderMotifDock();
            playRecordedMotif();
          });
        });
        modal.querySelectorAll("[data-sa-link-motif]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-sa-link-motif") || "";
            const found = loadSavedMotifs().find((m) => m.id === id);
            if (!found) return;
            deps.onCopyMotifLink?.(encodeMotifParam(found.steps));
            showToast(toolT(lg, "msMotifLinkCopied"), { type: "success", icon: "link", durationMs: 1800 });
          });
        });
        modal.querySelectorAll("[data-sa-del-motif]").forEach((btn) => {
          btn.addEventListener("click", () => {
            deleteMotifRecord(btn.getAttribute("data-sa-del-motif") || "");
            render();
          });
        });
      }
    };

    render();
  }

  function openRecorderDock(initialSteps = null) {
    bindNeckCaptureOnce();
    if (Array.isArray(initialSteps) && initialSteps.length) {
      recordedSteps = initialSteps.slice();
      isRecording = false;
    } else {
      isRecording = true;
    }
    dockVisible = true;
    renderMotifDock();
  }

  function loadMotifFromHashParam(rawParam) {
    const steps = decodeMotifParam(rawParam, deps.getPitchClasses24?.() || []);
    if (!steps.length) return false;
    openRecorderDock(steps);
    return true;
  }

  function closeModal() {
    document.getElementById("sa-dulab-modal")?.remove();
  }

  return {
    openModal,
    openMusicXmlImport: triggerMusicXmlFilePicker,
    openRecorderDock,
    loadMotifFromHashParam,
    closeModal,
    stopPlayback,
    getActiveMotifSteps: () => recordedSteps.slice(),
    getActiveDulabTimeline: () => {
      const d = getDulabById(selectedDulabId);
      return { dulab: d, timeline: computeDulabTimeline(d, { a4Hz: deps.getA4Hz?.() || 440, pitchClasses24: deps.getPitchClasses24?.() || [] }) };
    }
  };
}
