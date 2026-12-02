// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
/**
 * Melógrafo ao Vivo & Raio-X de Taqsim (v3.17.0)
 * Inspirado no String Atlas: analisa a performance em tempo real via detector YIN,
 * registra um rastro contínuo de cents/alturas, monta um Heatmap por Pitch Class 24-TET
 * e exibe estatísticas de desvio médio em cents por grau.
 */

import { showToast } from "./toastView.js";

/**
 * @param {any} deps
 */
/**
 * Formata amostras capturadas do Melógrafo em CSV (UTF-8) para análise externa.
 * @param {Array<{ ts: number, pcq: number, label: string, cents: number, status: string, freqHz: number }>} samplesList
 */
export function formatMelographCsv(samplesList) {
  const rows = ["index,elapsed_ms,note_24tet,pcq,freq_hz,cents_off,status"];
  const list = Array.isArray(samplesList) ? samplesList : [];
  const t0 = list.length ? list[0].ts : 0;
  list.forEach((s, idx) => {
    const elapsed = Math.max(0, Math.round((Number(s.ts) || t0) - t0));
    const hz = Number.isFinite(s.freqHz) ? Number(s.freqHz).toFixed(2) : "0.00";
    const cents = Number.isFinite(s.cents) ? Number(s.cents).toFixed(1) : "0.0";
    const lbl = String(s.label || "").replace(/,/g, "");
    rows.push(`${idx + 1},${elapsed},${lbl},${s.pcq},${hz},${cents},${s.status || "CLOSE"}`);
  });
  return rows.join("\n");
}

function triggerTextDownload(content, mime, filename) {
  if (typeof document === "undefined" || typeof Blob === "undefined") return;
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function createMelographController(deps) {
  let panelVisible = false;
  let recording = false;
  let startedAt = 0;
  let lastRecordTs = 0;
  /** @type {{ ts: number, pcq: number, label: string, cents: number, status: string, freqHz: number }[]} */
  let samples = [];
  /** @type {Map<number, { count: number, sumCents: number, inTuneCount: number, label: string, micro: boolean }>} */
  const heatMap = new Map();

  const isEn = () => deps.getState?.()?.lang === "en";

  function resetSession() {
    samples = [];
    heatMap.clear();
    startedAt = Date.now();
    lastRecordTs = 0;
  }

  function revealMelographBar() {
    if (typeof document === "undefined") return;
    const bar = document.getElementById("sa-melograph-bar");
    if (!bar || bar.hidden) return;
    bar.classList.remove("is-opening");
    void bar.offsetWidth;
    bar.classList.add("is-opening");
    const rect = bar.getBoundingClientRect();
    const outOfView = rect.top < 0 || rect.bottom > (window.innerHeight || 900);
    if (outOfView && typeof bar.scrollIntoView === "function") {
      bar.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function openPanel() {
    panelVisible = true;
    renderMelographBar();
    revealMelographBar();
    deps.onPanelToggle?.(true);
  }
  function closePanel() {
    panelVisible = false;
    if (recording) recording = false;
    renderMelographBar();
    deps.onPanelToggle?.(false);
  }
  function togglePanel() {
    panelVisible = !panelVisible;
    if (!panelVisible && recording) recording = false;
    renderMelographBar();
    if (panelVisible) {
      revealMelographBar();
      showToast(
        isEn()
          ? "Pitch Graph opened above the fingerboard"
          : "Gráfico de Afinação aberto acima do braço",
        { type: "info", icon: "melograph", durationMs: 1800 }
      );
    }
    deps.onPanelToggle?.(panelVisible);
  }

  function toggleRecording() {
    if (!recording) panelVisible = true;
    if (!recording) {
      recording = true;
      resetSession();
      const micOn = Boolean(deps.isPitchListening?.());
      if (!micOn && typeof deps.onOpenLivePitch === "function") {
        deps.onOpenLivePitch();
      }
      renderMelographBar();
      showToast(
        isEn()
          ? "Pitch graph recording started — play on your Oud!"
          : "Gráfico de afinação gravando — toque no seu Oud!",
        { type: "success", icon: "melograph", durationMs: 1900 }
      );
    } else {
      recording = false;
      renderMelographBar();
      const total = samples.length;
      showToast(
        isEn()
          ? `X-Ray paused (${total} pitch samples captured)`
          : `Raio-X pausado (${total} amostras capturadas)`,
        { type: "info", icon: "■", durationMs: 2000 }
      );
    }
  }

  function exportCsv() {
    if (!samples.length) {
      showToast(isEn() ? "Record a few seconds before exporting" : "Toque e grave alguns segundos antes de exportar", { type: "warn", durationMs: 1800 });
      return;
    }
    const csv = formatMelographCsv(samples);
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
    triggerTextDownload(csv, "text/csv;charset=utf-8", `oud-melograph-${stamp}.csv`);
    showToast(isEn() ? "Melograph CSV exported" : "Melógrafo exportado em .csv!", { type: "success", icon: "", durationMs: 1800 });
  }

  function exportJson() {
    if (!samples.length) {
      showToast(isEn() ? "Record a few seconds before exporting" : "Toque e grave alguns segundos antes de exportar", { type: "warn", durationMs: 1800 });
      return;
    }
    const st = deps.getState?.() || {};
    const inTuneHits = samples.filter((s) => s.status === "IN_TUNE").length;
    const payload = {
      exportedAt: new Date().toISOString(),
      a4Hz: deps.getA4Hz?.() || 440,
      session: { mode: st.mode, entityId: st.entityId, rootQ: st.rootQ, tuningId: st.tuningId },
      summary: {
        totalSamples: samples.length,
        inTunePct: Math.round((inTuneHits / samples.length) * 100),
        meanAbsCents: Number((samples.reduce((acc, s) => acc + Math.abs(s.cents), 0) / samples.length).toFixed(2))
      },
      heatmap: Array.from(heatMap.entries()).map(([pcq, info]) => ({
        pcq,
        label: info.label,
        micro: info.micro,
        count: info.count,
        avgCents: Number((info.sumCents / Math.max(1, info.count)).toFixed(2)),
        inTuneCount: info.inTuneCount
      })),
      samples
    };
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
    triggerTextDownload(JSON.stringify(payload, null, 2), "application/json;charset=utf-8", `oud-melograph-${stamp}.json`);
    showToast(isEn() ? "Melograph JSON exported" : "Melógrafo exportado em .json!", { type: "success", icon: "", durationMs: 1800 });
  }

  function clearSession() {
    recording = false;
    resetSession();
    renderMelographBar();
    showToast(isEn() ? "Pitch graph cleared" : "Gráfico de afinação limpo", { type: "info", durationMs: 1400 });
  }

  /**
   * @param {any} detection
   */
  function onLiveDetection(detection) {
    const isZahfaSource = detection?.source === "ZAHFA";
    if (!detection || !detection.active) return;
    if (!recording && !(isZahfaSource && panelVisible)) return;
    if (detection.status === "OUT_OF_SCALE") return;

    const now = Date.now();
    const minInterval = isZahfaSource ? 65 : 110;
    if (now - lastRecordTs < minInterval) return;
    lastRecordTs = now;

    const pcs = deps.getPitchClasses24?.() || [];
    const pcqRaw = Number.isFinite(detection.pitchClassQ)
      ? Number(detection.pitchClassQ)
      : (Number.isFinite(detection.absQ) ? ((Number(detection.absQ) % 24) + 24) % 24 : 0);
    const pcq = ((Math.round(pcqRaw) % 24) + 24) % 24;
    const pcObj = pcs[pcq] || {};
    const label = detection.noteName || pcObj.flat || String(pcq);
    const cents = Number.isFinite(detection.centsOff)
      ? Number(detection.centsOff)
      : (Number.isFinite(detection.cents) ? Number(detection.cents) : 0);
    const freqHz = Number.isFinite(detection.freqHz) ? Number(detection.freqHz) : 0;

    samples.push({
      ts: now,
      pcq,
      label,
      cents: Math.round(cents * 10) / 10,
      status: detection.status || "CLOSE",
      freqHz
    });
    if (samples.length > 240) {
      samples = samples.slice(-240);
    }

    const prev = heatMap.get(pcq) || {
      count: 0,
      sumCents: 0,
      inTuneCount: 0,
      label,
      micro: Boolean(pcObj.micro)
    };
    prev.count += 1;
    prev.sumCents += cents;
    if (detection.status === "IN_TUNE") prev.inTuneCount += 1;
    prev.label = label;
    prev.micro = Boolean(pcObj.micro);
    heatMap.set(pcq, prev);

    renderMelographBar();
  }

  function buildSparklineSvg() {
    if (samples.length < 2) {
      return `<div class="sa-melo-empty">${isEn() ? "Play notes with Mic / Line on to draw the real-time pitch curve..." : "Ligue Mic / Linha e toque no Oud para traçar a curva contínua em cents..."}</div>`;
    }

    const w = 360;
    const h = 54;
    const midY = h / 2;
    const slice = samples.slice(-64);
    const stepX = w / Math.max(1, slice.length - 1);

    const pts = slice.map((s, idx) => {
      const clampedC = Math.max(-50, Math.min(50, s.cents));
      const x = idx * stepX;
      const y = midY - (clampedC / 50) * (h * 0.42);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    return `
      <svg class="sa-melo-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
        <line x1="0" y1="${midY}" x2="${w}" y2="${midY}" stroke="rgba(226,185,99,0.28)" stroke-dasharray="3,3" stroke-width="1" />
        <polyline fill="none" stroke="#e2b963" stroke-width="2" points="${pts.join(" ")}" />
      </svg>
    `;
  }

  function buildHeatmapChipsHtml() {
    if (!heatMap.size) return "";
    const en = isEn();
    const sorted = Array.from(heatMap.entries())
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 8);

    return sorted
      .map(([, info]) => {
        const avgCents = Math.round(info.sumCents / Math.max(1, info.count));
        const signed = avgCents > 0 ? `+${avgCents}¢` : `${avgCents}¢`;
        const microCls = info.micro ? "is-micro" : "";
        return `<span class="sa-heat-chip ${microCls}" title="${en ? "Hits" : "Toques"}: ${info.count} · ${en ? "Avg drift" : "Média"}: ${signed}">
          <strong>${info.label}</strong> <small>${signed} (${info.count}×)</small>
        </span>`;
      })
      .join("");
  }

  function renderMelographBar() {
    if (typeof document === "undefined") return;
    const host =
      document.querySelector(".neck-showcase") ||
      document.querySelector(".fretboard-panel") ||
      document.querySelector("main");
    if (!host) return;

    const stageAnchor = host.querySelector(".svg-stage-container");
    let bar = document.getElementById("sa-melograph-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "sa-melograph-bar";
      bar.className = "sa-melograph-bar";
    }
    if (stageAnchor && stageAnchor.parentElement === host) {
      if (bar.parentElement !== host || bar.nextElementSibling !== stageAnchor) {
        host.insertBefore(bar, stageAnchor);
      }
    } else if (bar.parentElement !== host) {
      host.prepend(bar);
    }
    if (!panelVisible && !recording) {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }
    bar.hidden = false;

    const en = isEn();
    const elapsedSec = recording && startedAt ? Math.max(1, Math.round((Date.now() - startedAt) / 1000)) : 0;
    const totalHits = samples.length;
    const inTuneHits = samples.filter((s) => s.status === "IN_TUNE").length;
    const accPct = totalHits > 0 ? Math.round((inTuneHits / totalHits) * 100) : 0;
    const avgAbsCents = totalHits > 0
      ? (samples.reduce((acc, s) => acc + Math.abs(s.cents), 0) / totalHits).toFixed(1)
      : "0.0";

    bar.innerHTML = `
      <div class="sa-melo-header">
        <div class="sa-melo-title-group">
          <span class="sa-toolbar-label">${uiIcon("melograph", { size: 14 })} ${en ? "Pitch Graph (Melograph)" : "Gráfico de Afinação (Melógrafo)"}</span>
          <span class="sa-melo-metrics">
            ${en ? "Samples" : "Amostras"}: <strong>${totalHits}</strong> ·
            ${en ? "In-tune" : "Na afinação"}: <strong>${accPct}%</strong> ·
            ${en ? "Avg offset" : "Desvio médio"}: <strong>${avgAbsCents}¢</strong>
            ${recording ? ` · <strong>${elapsedSec}s</strong>` : ""}
          </span>
        </div>
        <div class="sa-melo-actions">
          ${!deps.isPitchListening?.() ? `<button type="button" id="sa-btn-melo-mic" class="sa-mini-chip" title="${en ? "Open live tuner / microphone" : "Abrir afinador e ligar microfone"}">${uiIcon("mic", { size: 13 })} ${en ? "Enable Mic" : "Ligar Mic"}</button>` : ""}
          <button type="button" id="sa-btn-melo-rec" class="sa-mini-chip ${recording ? "is-active" : ""}">
            ${recording ? (en ? "■ Stop X-Ray" : "■ Pausar Raio-X") : (en ? "● Record X-Ray" : "● Gravar Raio-X")}
          </button>
          <button type="button" id="sa-btn-melo-csv" class="sa-mini-chip" title="${en ? "Export samples as CSV" : "Exportar amostras em CSV"}">${uiIcon("download", { size: 14 })} CSV</button>
          <button type="button" id="sa-btn-melo-json" class="sa-mini-chip" title="${en ? "Export full report as JSON" : "Exportar relatório JSON"}">${uiIcon("download", { size: 14 })} JSON</button>
          <button type="button" id="sa-btn-melo-clear" class="sa-mini-chip" title="${en ? "Clear samples" : "Limpar amostras"}">${uiIcon("trash", { size: 14 })}</button>
          <button type="button" id="sa-btn-melo-hide" class="sa-mini-chip" title="${en ? "Close pitch graph" : "Fechar gráfico"}">✕</button>
        </div>
      </div>

      <div class="sa-melo-body">
        ${buildSparklineSvg()}
        <div class="sa-melo-heatmap">${buildHeatmapChipsHtml()}</div>
      </div>
    `;

    bar.querySelector("#sa-btn-melo-mic")?.addEventListener("click", () => { deps.onOpenLivePitch?.(); window.setTimeout(renderMelographBar, 250); });
    bar.querySelector("#sa-btn-melo-rec")?.addEventListener("click", toggleRecording);
    bar.querySelector("#sa-btn-melo-csv")?.addEventListener("click", exportCsv);
    bar.querySelector("#sa-btn-melo-json")?.addEventListener("click", exportJson);
    bar.querySelector("#sa-btn-melo-clear")?.addEventListener("click", clearSession);
    bar.querySelector("#sa-btn-melo-hide")?.addEventListener("click", closePanel);
  }

  renderMelographBar();

  return {
    renderMelographBar,
    onLiveDetection,
    toggleRecording,
    openPanel,
    closePanel,
    togglePanel,
    isPanelVisible: () => panelVisible,
    clearSession,
    exportCsv,
    exportJson
  };
}
