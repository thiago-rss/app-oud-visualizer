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
  buildClassicalPieceSectionDulab
} from "../core/dulabRepertoire.js";
import { showToast } from "./toastView.js";
import { buildMicrotonalMidiBytes, downloadMidiFile } from "../core/midiExporter.js";
import { buildMicrotonalMusicXml, downloadMusicXmlFile } from "../core/musicXmlExporter.js";

const DULAB_SPEEDS = [0.5, 0.65, 0.85, 1.0];

export function createMotifStudioController(deps) {
  let selectedDulabId = getDulabList()[0].id;
  let selectedPieceId = getClassicalPieceList()[0].id;
  let selectedPieceSectionId = "ALL";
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

  const isEn = () => deps.getState?.()?.lang !== "pt";

  function clearNeckMotifHighlight() {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".note-node.sa-motif-active-jewel").forEach((el) => {
      el.classList.remove("sa-motif-active-jewel");
    });
  }

  function scheduleWithCountIn(bpm, speed, expectedKind, onReady) {
    if (!countInBeats || countInBeats <= 0) {
      onReady();
      return;
    }
    const beatMs = Math.round((60000 / Math.max(45, Math.min(180, bpm || 90))) / Math.max(0.4, Math.min(1.5, speed || 1)));
    deps.onSuspendPitch?.(beatMs * countInBeats + 220);
    for (let i = 0; i < countInBeats; i++) {
      const id = window.setTimeout(() => {
        if (playingKind !== expectedKind) return;
        deps.playFreq?.(i === 0 ? 880 : 660, 0.06);
      }, i * beatMs);
      playTimers.push(id);
    }
    const startId = window.setTimeout(() => {
      if (playingKind !== expectedKind) return;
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
      showToast(isEn() ? "Loop playback stopped" : "Reprodução em loop parada", { type: "info", icon: "stop", durationMs: 1300 });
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
      const en = isEn();
      dulabBtn.textContent = playingKind === "DULAB"
        ? (en ? " Stop Dulab" : " Parar Dulab")
        : (en ? "▶ Play Dulab" : "▶ Tocar Dulab");
    }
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

  function playRecordedMotif(skipCountIn = false) {
    if (!recordedSteps.length) {
      showToast(isEn() ? "Record at least 1 note on the Oud neck first" : "Grave ao menos 1 nota clicando no braço do Oud", { type: "warn", durationMs: 1800 });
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
        showToast(isEn() ? "Max 32 notes per motif" : "Limite de 32 notas por motivo atingido", { type: "warn", durationMs: 1600 });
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

    const en = isEn();
    const isIqaOn = Boolean(deps.getIsIqaPlaying?.());
    const stepsHtml = recordedSteps.length
      ? recordedSteps.map((s, idx) => `
          <button type="button" class="sa-risha-step ${playingKind === "MOTIF" && activeStepIdx === idx ? "is-playing" : ""}" data-sa-motif-step="${idx}" title="${en ? "Click to toggle Risha ↓/↑" : "Clique para alternar Risha ↓/↑"}">
            <span class="sa-risha-arrow">${s.risha}</span>
            <strong>${s.label}</strong>
            <small>${s.beats === 0.5 ? "½" : s.beats}</small>
          </button>
        `).join("")
      : `<span class="sa-empty-hint">${isRecording
          ? (en ? "Recording armed — click notes on the Oud neck below!" : "Gravação armada — clique nas notas do braço abaixo!")
          : (en ? "Click  Record and tap notes on the Oud neck to build a phrase." : "Clique em  Gravar e toque notas no braço do Oud para montar sua frase.")}</span>`;

    const speedsHtml = DULAB_SPEEDS.map((sp) => `
      <button type="button" class="sa-mini-chip ${playbackSpeed === sp ? "is-active" : ""}" data-sa-mot-speed="${sp}">${sp}×</button>
    `).join("");

    dock.innerHTML = `
      <div class="sa-motif-dock-head">
        <div class="sa-motif-dock-title">
          <strong>${uiIcon("mic", { size: 14 })} ${en ? "Phrase Recorder" : "Gravador de Frases"}</strong>
          <button type="button" id="sa-mot-rec-btn" class="sa-mini-chip ${isRecording ? "is-recording" : ""}" aria-pressed="${isRecording ? "true" : "false"}">
            ${isRecording ? (en ? "● Recording..." : "● Gravando...") : (en ? " Record" : " Gravar")}
          </button>
          <button type="button" id="sa-mot-play-btn" class="sa-mini-chip ${playingKind === "MOTIF" ? "is-active" : ""}">
            ${playingKind === "MOTIF" ? (en ? " Stop" : " Parar") : (en ? "▶ Play" : "▶ Tocar")}
          </button>
          <button type="button" id="sa-mot-loop-btn" class="sa-mini-chip ${loopEnabled ? "is-active" : ""}" aria-pressed="${loopEnabled ? "true" : "false"}">${uiIcon("loop", { size: 14 })} Loop</button>
          <button type="button" id="sa-mot-iqa-btn" class="sa-mini-chip ${isIqaOn ? "is-active" : ""}">${uiIcon("rhythm", { size: 14 })} ${en ? "Rhythm" : "Ritmo"}</button>
          <button type="button" id="sa-mot-tap-btn" class="sa-mini-chip" title="${en ? "Tap Tempo (BPM)" : "Marcar BPM no toque (Tap Tempo)"}">${uiIcon("timer", { size: 14 })} Tap (${st.bpm || 92})</button>
        </div>
        <div class="sa-motif-dock-controls">
          <span class="sa-toolbar-label">${en ? "Beat" : "Duração"}:</span>
          <button type="button" class="sa-mini-chip ${defaultStepBeats === 0.5 ? "is-active" : ""}" data-sa-mot-beat="0.5">½</button>
          <button type="button" class="sa-mini-chip ${defaultStepBeats === 1 ? "is-active" : ""}" data-sa-mot-beat="1">1</button>
          <button type="button" class="sa-mini-chip ${defaultStepBeats === 2 ? "is-active" : ""}" data-sa-mot-beat="2">2</button>
          ${speedsHtml}
          <button type="button" id="sa-mot-undo" class="sa-mini-chip" title="${en ? "Undo last note" : "Desfazer última nota"}">${uiIcon("backspace", { size: 14 })}</button>
          <button type="button" id="sa-mot-clear" class="sa-mini-chip" title="${en ? "Clear phrase" : "Limpar frase"}">${uiIcon("trash", { size: 14 })}</button>
          <button type="button" id="sa-mot-save" class="sa-mini-chip" title="${en ? "Save phrase" : "Salvar frase"}">${uiIcon("save", { size: 14 })}</button>
          <button type="button" id="sa-mot-midi" class="sa-mini-chip" title="${en ? "Export MIDI (.mid)" : "Exportar MIDI (.mid)"}">${uiIcon("chords", { size: 14 })} .mid</button>
          <button type="button" id="sa-mot-musicxml" class="sa-mini-chip" title="${en ? "Export Sheet Music (.musicxml)" : "Exportar Partitura (.musicxml)"}">${uiIcon("file", { size: 14 })} .xml</button>
          <button type="button" id="sa-mot-link" class="sa-mini-chip" title="${en ? "Copy shareable URL (#mot=...)" : "Copiar link direto (#mot=...)"}">${uiIcon("link", { size: 14 })}</button>
          <button type="button" id="sa-mot-open-studio" class="sa-mini-chip">${uiIcon("note", { size: 14 })} Dulab</button>
          <button type="button" id="sa-mot-close" class="sa-mini-chip" aria-label="${en ? "Close" : "Fechar"}">✕</button>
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
      const defaultLbl = motifName || (en ? "My Oud Motif" : "Meu Motivo no Oud");
      const name = window.prompt(en ? "Name this motif:" : "Nomeie esta frase/motivo:", defaultLbl);
      if (name === null) return;
      motifName = name.trim() || defaultLbl;
      saveMotifRecord(motifName, recordedSteps, deps.getState?.()?.bpm || 92);
      showToast(en ? `Motif saved: ${motifName}` : `Motivo salvo: ${motifName}`, { type: "success", icon: "save", durationMs: 1800 });
    });
    dock.querySelector("#sa-mot-musicxml")?.addEventListener("click", () => {
      if (!recordedSteps.length) return;
      const xml = buildMicrotonalMusicXml(
        recordedSteps.map((s) => ({ absQ: s.absQ, beats: s.beats, risha: s.risha })),
        { title: motifName || "Oud Motif 24-TET", bpm: deps.getState?.()?.bpm || 92 }
      );
      downloadMusicXmlFile(xml, `${(motifName || "oud-motif").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.musicxml`);
      showToast(en ? "Sheet music exported (.musicxml)" : "Partitura exportada (.musicxml)!", { type: "success", icon: "file", durationMs: 1800 });
    });
    dock.querySelector("#sa-mot-midi")?.addEventListener("click", () => {
      if (!recordedSteps.length) return;
      const bytes = buildMicrotonalMidiBytes(
        recordedSteps.map((s) => ({ absQ: s.absQ, beats: s.beats, velocity: s.risha === "↓" ? 105 : 86 })),
        { bpm: deps.getState?.()?.bpm || 92, trackName: motifName || "Oud Motif 24-TET" }
      );
      downloadMidiFile(bytes, `${motifName || "oud-motif-24tet"}.mid`);
      showToast(en ? "MIDI file exported (.mid)" : "Arquivo MIDI exportado (.mid)!", { type: "success", icon: "chords", durationMs: 1800 });
    });
    dock.querySelector("#sa-mot-link")?.addEventListener("click", () => {
      if (!recordedSteps.length) return;
      deps.onCopyMotifLink?.(encodeMotifParam(recordedSteps));
      showToast(en ? "Phrase link copied" : "Link da frase copiado!", { type: "success", icon: "link", durationMs: 2000 });
    });
    dock.querySelector("#sa-mot-open-studio")?.addEventListener("click", () => openModal("dulab"));
    dock.querySelector("#sa-mot-close")?.addEventListener("click", () => {
      isRecording = false;
      stopPlayback(true);
      dockVisible = false;
      renderMotifDock();
    });
  }

  function openModal(initialTab = "dulab") {
    if (typeof document === "undefined" || !document.body) return;
    document.getElementById("sa-dulab-modal")?.remove();
    bindNeckCaptureOnce();

    let tab = initialTab === "motifs" ? "motifs" : "dulab";

    const modal = document.createElement("div");
    modal.id = "sa-dulab-modal";
    modal.className = "sa-modal-backdrop";
    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) closeModal();
    });

    const render = () => {
      const en = isEn();
      const dulabs = getDulabList();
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
        const listBtns = dulabs.map((d) => `
          <button type="button" class="sa-mini-chip ${d.id === curDulab.id ? "is-active" : ""}" data-sa-dulab-id="${d.id}">
            ${en ? d.titleEn : d.titlePt}
          </button>
        `).join("");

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
          <div class="sa-dulab-pills">${listBtns}</div>
          <p class="sa-onb-text" style="margin-top:10px;">${en ? curDulab.summaryEn : curDulab.summaryPt}</p>
          <div class="sa-lab-preview-box">
            <div class="sa-lab-subhead" style="margin-top:0;">
              <strong>${en ? curDulab.titleEn : curDulab.titlePt}</strong>
              <span>Risha: ↓ Sadda · ↑ Radda · ${timeline.bpm} BPM (${playbackSpeed}×)</span>
            </div>
            <div class="sa-risha-strip" style="margin-top:8px;">${stepsHtml}</div>
          </div>
          <div class="sa-diag-actions" style="justify-content:space-between; align-items:center;">
            <div class="sa-cr-speeds">
              <span class="sa-toolbar-label">${en ? "Speed" : "Velocidade"}:</span>
              ${speedBtns}
              <button type="button" id="sa-dulab-loop-toggle" class="sa-mini-chip ${loopEnabled ? "is-active" : ""}">${uiIcon("loop", { size: 14 })} Loop</button>
              <button type="button" id="sa-dulab-iqa-toggle" class="sa-mini-chip ${deps.getIsIqaPlaying?.() ? "is-active" : ""}">${uiIcon("rhythm", { size: 14 })} ${en ? "Rhythm" : "Ritmo"}</button>
              <button type="button" id="sa-dulab-tap-btn" class="sa-mini-chip">${uiIcon("timer", { size: 14 })} Tap</button>
              <button type="button" id="sa-dulab-countin-btn" class="sa-mini-chip ${countInBeats > 0 ? "is-active" : ""}" title="${en ? "Audible Count-in (0 / 2 / 4 beats)" : "Contagem prévia audível (0 / 2 / 4 pulsos)"}">${uiIcon("bell", { size: 14 })} ${countInBeats ? `${countInBeats}t` : "Count"}</button>
              <button type="button" id="sa-speed-trainer-toggle" class="sa-mini-chip ${deps.getSpeedTrainer?.()?.enabled ? "is-active" : ""}" title="${en ? "Auto-accelerate BPM every 2 loops (+4 BPM up to +24)" : "Acelera o BPM automaticamente a cada 2 loops (+4 BPM até +24)"}">${uiIcon("bolt", { size: 14 })} ${en ? "Auto +4 BPM" : "Acelerar +4"}</button>
            </div>
            <div class="sa-cr-speeds">
              <button type="button" id="sa-dulab-midi-btn" class="sa-pill-btn">${uiIcon("chords", { size: 14 })} .mid</button>
              <button type="button" id="sa-dulab-xml-btn" class="sa-pill-btn">${uiIcon("file", { size: 14 })} .musicxml</button>
              <button type="button" id="sa-dulab-apply-neck" class="sa-pill-btn">${uiIcon("oud", { size: 14 })} ${en ? "Apply Scale" : "Aplicar Escala"}</button>
              <button type="button" id="sa-dulab-play-btn" class="sa-pill-btn is-active">
                ${playingKind === "DULAB" ? (en ? " Stop Dulab" : " Parar Dulab") : (en ? "▶ Play Dulab" : "▶ Tocar Dulab")}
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
                  <strong>${m.name}</strong>
                  <small style="display:block; opacity:0.75;">${m.steps.length} ${en ? "notes" : "notas"} · ${m.bpm} BPM</small>
                </div>
                <div class="sa-saved-tuning-actions">
                  <button type="button" class="sa-mini-chip" data-sa-load-motif="${m.id}">▶ ${en ? "Load" : "Abrir"}</button>
                  <button type="button" class="sa-mini-chip" data-sa-link-motif="${m.id}">${uiIcon("link", { size: 14 })}</button>
                  <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-del-motif="${m.id}">✕</button>
                </div>
              </div>
            `).join("")
          : `<p class="sa-empty-hint">${en ? "No saved motifs yet. Launch the Floating Recorder to capture phrases directly on the Oud neck." : "Nenhum motivo salvo ainda. Abra o Gravador Flutuante para capturar frases direto no braço do Oud."}</p>`;

        bodyHtml = `
          <p class="sa-onb-text">
            ${en
              ? "Launch the floating Motif Recorder above the neck to record notes by clicking jewels, edit Risha (↓/↑), loop over your active Iqa', and share via #mot=... URL."
              : "Abra o Gravador Flutuante acima do braço para registrar frases clicando nas joias do Oud, editar palhetada Risha (↓/↑), tocar em loop sobre o Iqa' e compartilhar via link #mot=..."}
          </p>
          <div class="sa-diag-actions" style="justify-content:flex-start;">
            <button type="button" id="sa-launch-recorder-dock" class="sa-pill-btn is-active">
              ${uiIcon("record", { size: 14 })} ${en ? "Open Floating Recorder on Neck" : "Abrir Gravador Flutuante no Braço"}
            </button>
          </div>
          <div class="sa-lab-saved-block">
            <h4 style="margin:12px 0 6px; font-size:0.78rem; color:var(--brass,#c99a49);">${en ? "Saved Phrases" : "Minhas Frases Salvas"}</h4>
            <div class="sa-lab-saved-list">${savedHtml}</div>
          </div>
        `;
      }

      const pieces = getClassicalPieceList();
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
        const pieceBtns = pieces.map((pc) => `
          <button type="button" class="sa-mini-chip ${pc.id === curPiece.id ? "is-active" : ""}" data-sa-piece-id="${pc.id}">
            ${en ? pc.titleEn : pc.titlePt} · ${pc.form}
          </button>
        `).join("");

        const secBtns = [
          `<button type="button" class="sa-mini-chip ${selectedPieceSectionId === "ALL" ? "is-active" : ""}" data-sa-piece-sec="ALL">${en ? "Full Piece" : "Peça Completa"}</button>`,
          ...(curPiece.sections || []).map((sec) => `
            <button type="button" class="sa-mini-chip ${selectedPieceSectionId === sec.id ? "is-active" : ""}" data-sa-piece-sec="${sec.id}">
              ${en ? sec.labelEn : sec.labelPt}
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
          <div class="sa-dulab-pills">${pieceBtns}</div>
          <div class="sa-dulab-pills" style="margin-top:8px;">${secBtns}</div>
          <p class="sa-onb-text" style="margin-top:10px;">${en ? curPiece.summaryEn : curPiece.summaryPt}</p>
          <div class="sa-lab-preview-box">
            <div class="sa-lab-subhead" style="margin-top:0;">
              <strong>${en ? curPieceSecDulab.titleEn : curPieceSecDulab.titlePt}</strong>
              <span>Risha: ↓ Sadda · ↑ Radda · ${pieceTimeline.bpm} BPM (${playbackSpeed}×)</span>
            </div>
            <div class="sa-risha-strip" style="margin-top:8px;">${pStepsHtml}</div>
          </div>
          <div class="sa-dulab-controls">
            <div class="sa-cr-speeds">
              ${pSpeedsHtml}
              <button type="button" id="sa-piece-loop-toggle" class="sa-mini-chip ${loopEnabled ? "is-active" : ""}">${uiIcon("loop", { size: 14 })} Loop</button>
              <button type="button" id="sa-piece-iqa-toggle" class="sa-mini-chip ${deps.getIsIqaPlaying?.() ? "is-active" : ""}">${uiIcon("rhythm", { size: 14 })} ${en ? "Rhythm" : "Ritmo"}</button>
              <button type="button" id="sa-piece-tap-btn" class="sa-mini-chip">${uiIcon("timer", { size: 14 })} Tap</button>
              <button type="button" id="sa-piece-countin-btn" class="sa-mini-chip ${countInBeats > 0 ? "is-active" : ""}">${uiIcon("bell", { size: 14 })} ${countInBeats ? `${countInBeats}t` : "Count"}</button>
              <button type="button" id="sa-piece-speed-trainer" class="sa-mini-chip ${deps.getSpeedTrainer?.()?.enabled ? "is-active" : ""}">${uiIcon("bolt", { size: 14 })} ${en ? "Auto +4 BPM" : "Acelerar +4"}</button>
            </div>
            <div class="sa-cr-speeds">
              <button type="button" id="sa-piece-midi-btn" class="sa-pill-btn">${uiIcon("chords", { size: 14 })} .mid</button>
              <button type="button" id="sa-piece-xml-btn" class="sa-pill-btn">${uiIcon("file", { size: 14 })} .musicxml</button>
              <button type="button" id="sa-piece-apply-neck" class="sa-pill-btn">${uiIcon("oud", { size: 14 })} ${en ? "Apply Scale" : "Aplicar Escala"}</button>
              <button type="button" id="sa-piece-play-btn" class="sa-pill-btn is-active">
                ${playingKind === "PIECE" ? (en ? " Stop" : " Parar") : (en ? "▶ Play Section" : "▶ Tocar Seção")}
              </button>
            </div>
          </div>
        `;
      }

      modal.innerHTML = `
        <div class="sa-modal-card sa-lab-card" role="dialog" aria-modal="true" aria-label="${en ? "Repertoire & Phrase Studio" : "Repertório & Gravador de Frases"}">
          <div class="sa-modal-header">
            <h3>${uiIcon("note", { size: 14 })} ${en ? "Repertoire & Phrase Studio" : "Repertório & Gravador de Frases"}</h3>
            <button type="button" class="sa-modal-close" id="sa-dulab-close" aria-label="${en ? "Close" : "Fechar"}">✕</button>
          </div>
          <div class="sa-lab-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${tab === "dulab" ? "true" : "false"}" class="sa-pill-btn ${tab === "dulab" ? "is-active" : ""}" data-sa-dulab-tab="dulab">
              ${uiIcon("note", { size: 14 })} ${en ? "Classic Dulabs" : "Dulabs em Loop"}
            </button>
            <button type="button" role="tab" aria-selected="${tab === "repertoire" ? "true" : "false"}" class="sa-pill-btn ${tab === "repertoire" ? "is-active" : ""}" data-sa-dulab-tab="repertoire">
              ${uiIcon("staff", { size: 14 })} ${en ? "Sama'i & Longa" : "Sama'i & Longa"}
            </button>
            <button type="button" role="tab" aria-selected="${tab === "motifs" ? "true" : "false"}" class="sa-pill-btn ${tab === "motifs" ? "is-active" : ""}" data-sa-dulab-tab="motifs">
              ${uiIcon("record", { size: 14 })} ${en ? "Phrase Recorder" : "Gravador de Frases"}
            </button>
          </div>
          <div class="sa-modal-body">${bodyHtml}</div>
        </div>
      `;

      modal.querySelector("#sa-dulab-close")?.addEventListener("click", closeModal);
      modal.querySelectorAll("[data-sa-dulab-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextTab = btn.getAttribute("data-sa-dulab-tab"); tab = (nextTab === "motifs" || nextTab === "repertoire") ? nextTab : "dulab";
          render();
        });
      });

      if (tab === "dulab") {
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
              ? (en ? `Auto-speed ON (${base} → ${Math.min(175, base + 24)} BPM)` : `Aceleração automática ATIVA (${base} → ${Math.min(175, base + 24)} BPM)`)
              : (en ? "Auto-speed OFF" : "Aceleração automática desligada"),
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
          showToast(en ? `MusicXML exported: ${curDulab.id}.musicxml` : `MusicXML 24-TET exportado: ${curDulab.id}.musicxml`, { type: "success", icon: "file", durationMs: 1800 });
        });
        modal.querySelector("#sa-dulab-midi-btn")?.addEventListener("click", () => {
          const bytes = buildMicrotonalMidiBytes(
            timeline.events.map((ev) => ({ absQ: ev.absQ, beats: ev.beats, velocity: ev.accent ? 112 : 90 })),
            { bpm: timeline.bpm, trackName: curDulab.titleEn }
          );
          downloadMidiFile(bytes, `${curDulab.id}.mid`);
          showToast(en ? `MIDI exported: ${curDulab.id}.mid` : `MIDI 24-TET exportado: ${curDulab.id}.mid`, { type: "success", icon: "chords", durationMs: 1800 });
        });
        modal.querySelector("#sa-dulab-apply-neck")?.addEventListener("click", () => {
          deps.onApplyDulabContext?.(curDulab);
          showToast(en ? `Applied ${curDulab.titleEn}` : `Aplicado: ${curDulab.titlePt}`, { type: "success", icon: "oud", durationMs: 1800 });
        });
        modal.querySelector("#sa-dulab-play-btn")?.addEventListener("click", () => {
          if (playingKind === "DULAB") stopPlayback(false);
          else { deps.onApplyDulabContext?.(curDulab); playSelectedDulab(); }
        });
      } else if (tab === "repertoire") {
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
        modal.querySelector("#sa-piece-midi-btn")?.addEventListener("click", () => {
          const bytes = buildMicrotonalMidiBytes(
            pieceTimeline.events.map((ev) => ({ absQ: ev.absQ, beats: ev.beats, velocity: ev.accent ? 112 : 90 })),
            { bpm: pieceTimeline.bpm, trackName: curPieceSecDulab.titleEn }
          );
          downloadMidiFile(bytes, `${curPieceSecDulab.id}.mid`);
          showToast(en ? `MIDI exported: ${curPieceSecDulab.id}.mid` : `MIDI 24-TET exportado: ${curPieceSecDulab.id}.mid`, { type: "success", icon: "chords", durationMs: 1800 });
        });
        modal.querySelector("#sa-piece-xml-btn")?.addEventListener("click", () => {
          const xml = buildMicrotonalMusicXml(
            pieceTimeline.events.map((ev) => ({ absQ: ev.absQ, beats: ev.beats, risha: ev.risha })),
            { title: `${curPieceSecDulab.titleEn} (24-TET)`, bpm: pieceTimeline.bpm }
          );
          downloadMusicXmlFile(xml, `${curPieceSecDulab.id}.musicxml`);
          showToast(en ? `MusicXML exported: ${curPieceSecDulab.id}.musicxml` : `MusicXML 24-TET exportado: ${curPieceSecDulab.id}.musicxml`, { type: "success", icon: "file", durationMs: 1800 });
        });
        modal.querySelector("#sa-piece-apply-neck")?.addEventListener("click", () => {
          deps.onApplyDulabContext?.(curPieceSecDulab);
          showToast(en ? `Applied ${curPieceSecDulab.titleEn}` : `Aplicado: ${curPieceSecDulab.titlePt}`, { type: "success", icon: "oud", durationMs: 1800 });
        });
        modal.querySelector("#sa-piece-play-btn")?.addEventListener("click", () => {
          if (playingKind === "PIECE") { stopPlayback(false); render(); }
          else { deps.onApplyDulabContext?.(curPieceSecDulab); playSelectedClassicalPiece(); render(); }
        });
      } else {
        modal.querySelector("#sa-launch-recorder-dock")?.addEventListener("click", () => {
          dockVisible = true;
          isRecording = true;
          closeModal();
          renderMotifDock();
          showToast(en ? "Click notes on the Oud neck to record" : "Clique nas notas do braço para gravar sua frase", { type: "info", icon: "record", durationMs: 2200 });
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
            showToast(en ? "Motif link copied" : "Link do motivo copiado!", { type: "success", icon: "link", durationMs: 1800 });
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
