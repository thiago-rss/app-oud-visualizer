// @ts-check
import { uiIcon } from "./icons.js";
/**
 * Melógrafo Guiado & Raio-X de Taqsim (Etapa 3)
 * Analisa a performance em tempo real via detector YIN ou Zahfa/Hazza,
 * sobrepõe o trilho fantasma do Sayr/escala ativa, monta o Heatmap 24-TET
 * e gera diagnóstico automático de tendência de afinação por grau e Jins.
 */

import { showToast } from "./toastView.js";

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

/**
 * Constrói o trilho fantasma (ghost track) do Sayr ou da escala/Jins ativo
 * para guiar visualmente a afinação no Melógrafo.
 *
 * @param {any} activeStruct
 * @param {Array<{ flat?: string, micro?: boolean }>} pitchClasses24
 * @param {number} [sayrPhraseIndex=0]
 * @returns {{
 *   source: "SAYR" | "SCALE",
 *   entityName: string,
 *   steps: Array<{
 *     stepIndex: number,
 *     offsetQ: number,
 *     pcq: number,
 *     label: string,
 *     degree: string,
 *     micro: boolean,
 *     jinsRole: "LOWER" | "UPPER" | "GHAMMAZ",
 *     idealCentsDev: number
 *   }>
 * }}
 */
export function buildGuidedGhostTrack(activeStruct, pitchClasses24, sayrPhraseIndex = 0) {
  const pcs = Array.isArray(pitchClasses24) ? pitchClasses24 : [];
  if (!activeStruct || !Array.isArray(activeStruct.intervals) || activeStruct.intervals.length === 0) {
    return { source: "SCALE", entityName: "", steps: [] };
  }

  const entity = activeStruct.entity || {};
  const rootQ = ((Math.round(Number(activeStruct.effectiveRootQ || 0)) % 24) + 24) % 24;
  const ghammazQ = Array.isArray(activeStruct.ghammazOffsets) && Number.isFinite(activeStruct.ghammazOffsets[0])
    ? Number(activeStruct.ghammazOffsets[0])
    : 14;
  const centsMap = activeStruct.centsMap || {};

  const degByMod = new Map();
  activeStruct.intervals.forEach((intQ, idx) => {
    const modQ = ((Math.round(Number(intQ)) % 24) + 24) % 24;
    if (!degByMod.has(modQ)) {
      degByMod.set(modQ, String(activeStruct.degrees?.[idx] ?? idx + 1));
    }
  });

  // Tenta extrair frase do Sayr do Maqam ativo; cai para os intervalos da escala caso não exista
  let rawOffsets = null;
  let source = /** @type {"SAYR" | "SCALE"} */ ("SCALE");
  const phrases = Array.isArray(entity.sayr_phrases) ? entity.sayr_phrases : null;
  if (phrases && phrases.length > 0) {
    const phrase = phrases[Math.max(0, Math.min(phrases.length - 1, sayrPhraseIndex))] || phrases[0];
    const seq = Array.isArray(phrase?.steps_q)
      ? phrase.steps_q
      : (Array.isArray(phrase?.offsets_q) ? phrase.offsets_q : (Array.isArray(phrase) ? phrase : null));
    if (seq && seq.length >= 2) {
      rawOffsets = seq;
      source = "SAYR";
    }
  } else if (Array.isArray(entity.sayr_q) && entity.sayr_q.length >= 2) {
    rawOffsets = entity.sayr_q;
    source = "SAYR";
  }

  if (!rawOffsets) {
    rawOffsets = activeStruct.intervals.slice(0, 10);
  }

  const steps = rawOffsets.slice(0, 14).map((rawQ, idx) => {
    const offsetQ = Number(rawQ) || 0;
    const modQ = ((Math.round(offsetQ) % 24) + 24) % 24;
    const pcq = ((rootQ + modQ) % 24 + 24) % 24;
    const pc = pcs[pcq] || {};
    const jinsRole = modQ === ((Math.round(ghammazQ) % 24) + 24) % 24
      ? "GHAMMAZ"
      : (offsetQ <= ghammazQ ? "LOWER" : "UPPER");
    const idealCentsDev = Number(centsMap[offsetQ] ?? centsMap[modQ] ?? 0) || 0;
    return {
      stepIndex: idx,
      offsetQ,
      pcq,
      label: pc.flat || String(pcq),
      degree: degByMod.get(modQ) || String(idx + 1),
      micro: Boolean(pc.micro),
      jinsRole,
      idealCentsDev
    };
  });

  return {
    source,
    entityName: String(entity.name_pt || entity.name || entity.id || ""),
    steps
  };
}

/**
 * Calcula relatório automático de tendência de afinação por grau e por Jins (Base vs. Superior).
 *
 * @param {Map<number, { count: number, sumCents: number, inTuneCount: number, label: string, micro: boolean }> | Array<[number, any]>} heatMapSource
 * @param {any} activeStruct
 * @param {Array<{ flat?: string, micro?: boolean }>} pitchClasses24
 */
export function computeMelographDiagnosis(heatMapSource, activeStruct, pitchClasses24) {
  const entries = heatMapSource instanceof Map
    ? Array.from(heatMapSource.entries())
    : (Array.isArray(heatMapSource) ? heatMapSource : []);

  if (!entries.length) {
    return {
      hasData: false,
      totalDegrees: 0,
      microAvgAbsCents: null,
      fixedAvgAbsCents: null,
      lowerAvgAbsCents: null,
      upperAvgAbsCents: null,
      driftBias: "BALANCED",
      worstDegree: null,
      degrees: []
    };
  }

  const pcs = Array.isArray(pitchClasses24) ? pitchClasses24 : [];
  const rootQ = ((Math.round(Number(activeStruct?.effectiveRootQ || 0)) % 24) + 24) % 24;
  const ghammazQ = Array.isArray(activeStruct?.ghammazOffsets) && Number.isFinite(activeStruct.ghammazOffsets[0])
    ? Number(activeStruct.ghammazOffsets[0])
    : 14;
  const intervals = Array.isArray(activeStruct?.intervals) ? activeStruct.intervals : [];
  const degreesList = Array.isArray(activeStruct?.degrees) ? activeStruct.degrees : [];

  const degreeMetaByPcq = new Map();
  intervals.forEach((intQ, idx) => {
    const modQ = ((Math.round(Number(intQ)) % 24) + 24) % 24;
    const pcq = ((rootQ + modQ) % 24 + 24) % 24;
    if (!degreeMetaByPcq.has(pcq)) {
      degreeMetaByPcq.set(pcq, {
        degree: String(degreesList[idx] ?? idx + 1),
        jinsBucket: Number(intQ) <= ghammazQ ? "LOWER" : "UPPER"
      });
    }
  });

  let microWeightedSum = 0;
  let microCount = 0;
  let fixedWeightedSum = 0;
  let fixedCount = 0;
  let lowerWeightedSum = 0;
  let lowerCount = 0;
  let upperWeightedSum = 0;
  let upperCount = 0;
  let signedSum = 0;
  let totalCount = 0;

  const degrees = entries.map(([pcq, info]) => {
    const count = Math.max(1, Number(info.count || 0));
    const avgCents = Number((Number(info.sumCents || 0) / count).toFixed(1));
    const absAvg = Math.abs(avgCents);
    const pc = pcs[pcq] || {};
    const micro = Boolean(info.micro ?? pc.micro);
    const meta = degreeMetaByPcq.get(pcq) || { degree: "—", jinsBucket: "LOWER" };
    const status = absAvg <= 8 ? "LOCKED" : (avgCents > 8 ? "SHARP" : "FLAT");

    signedSum += Number(info.sumCents || 0);
    totalCount += count;
    if (micro) {
      microWeightedSum += absAvg * count;
      microCount += count;
    } else {
      fixedWeightedSum += absAvg * count;
      fixedCount += count;
    }
    if (meta.jinsBucket === "UPPER") {
      upperWeightedSum += absAvg * count;
      upperCount += count;
    } else {
      lowerWeightedSum += absAvg * count;
      lowerCount += count;
    }

    return {
      pcq,
      label: info.label || pc.flat || String(pcq),
      degree: meta.degree,
      jinsBucket: meta.jinsBucket,
      micro,
      count,
      avgCents,
      absAvgCents: Number(absAvg.toFixed(1)),
      inTunePct: Math.round((Number(info.inTuneCount || 0) / count) * 100),
      status
    };
  });

  degrees.sort((a, b) => b.absAvgCents - a.absAvgCents || b.count - a.count);
  const globalSignedAvg = totalCount > 0 ? signedSum / totalCount : 0;
  const driftBias = Math.abs(globalSignedAvg) <= 5 ? "BALANCED" : (globalSignedAvg > 5 ? "SHARP" : "FLAT");
  const worstDegree = degrees.find(d => d.status !== "LOCKED") || degrees[0] || null;

  return {
    hasData: true,
    totalDegrees: degrees.length,
    microAvgAbsCents: microCount > 0 ? Number((microWeightedSum / microCount).toFixed(1)) : null,
    fixedAvgAbsCents: fixedCount > 0 ? Number((fixedWeightedSum / fixedCount).toFixed(1)) : null,
    lowerAvgAbsCents: lowerCount > 0 ? Number((lowerWeightedSum / lowerCount).toFixed(1)) : null,
    upperAvgAbsCents: upperCount > 0 ? Number((upperWeightedSum / upperCount).toFixed(1)) : null,
    driftBias,
    worstDegree,
    degrees
  };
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

/**
 * @param {any} deps
 */
export function createMelographController(deps) {
  let panelVisible = false;
  let recording = false;
  let showGhostTrack = true;
  let startedAt = 0;
  let lastRecordTs = 0;
  /** @type {{ ts: number, pcq: number, label: string, cents: number, status: string, freqHz: number }[]} */
  let samples = [];
  /** @type {Map<number, { count: number, sumCents: number, inTuneCount: number, label: string, micro: boolean }>} */
  const heatMap = new Map();

  const isEn = () => deps.getState?.()?.lang !== "pt";

  function getActiveStructSafe() {
    try {
      const st = deps.getState?.();
      if (st && typeof deps.getActiveStructure === "function") {
        return deps.getActiveStructure(st);
      }
    } catch {
      // Ignora se estrutura não estiver disponível
    }
    return null;
  }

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
          ? "Guided Melograph opened above the fingerboard"
          : "Melógrafo Guiado aberto acima do braço",
        { type: "info", icon: "melograph", durationMs: 1800 }
      );
    }
    deps.onPanelToggle?.(panelVisible);
  }

  function toggleGhostTrack() {
    showGhostTrack = !showGhostTrack;
    renderMelographBar();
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
          ? "Pitch graph recording started — follow the Sayr guide!"
          : "Gráfico de afinação gravando — siga o trilho do Sayr!",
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
    const pcs = deps.getPitchClasses24?.() || [];
    const activeStruct = getActiveStructSafe();
    const ghostTrack = buildGuidedGhostTrack(activeStruct, pcs, st.sayrPhraseIndex || 0);
    const diagnosis = computeMelographDiagnosis(heatMap, activeStruct, pcs);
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
      ghostTrack,
      diagnosis,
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

  /**
   * Constrói o SVG do Melógrafo com faixa de tolerância ±8¢, trilho fantasma do Sayr e curva real.
   * @param {ReturnType<typeof buildGuidedGhostTrack>} ghostTrack
   */
  function buildSparklineSvg(ghostTrack) {
    const w = 380;
    const h = 68;
    const midY = h / 2;
    const padX = 16;
    const innerW = w - padX * 2;
    const bandHalfH = (8 / 50) * (h * 0.42);

    // Trilho fantasma do Sayr/escala ativa
    let ghostSvg = "";
    if (showGhostTrack && ghostTrack.steps.length >= 2) {
      const steps = ghostTrack.steps;
      const minOff = Math.min(...steps.map(s => s.offsetQ));
      const maxOff = Math.max(...steps.map(s => s.offsetQ));
      const spanOff = Math.max(1, maxOff - minOff);
      const pts = steps.map((st, idx) => {
        const x = padX + (idx / Math.max(1, steps.length - 1)) * innerW;
        // Projeta a silhueta melódica do Sayr discretamente dentro do gráfico
        const norm = (st.offsetQ - minOff) / spanOff;
        const y = h - 14 - norm * (h - 28);
        return { x, y, st };
      });
      const poly = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
      const nodes = pts.map(p => {
        const col = p.st.micro ? "#c49be0" : (p.st.jinsRole === "GHAMMAZ" ? "#f3c969" : "rgba(226,185,99,0.72)");
        return `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.st.micro ? "3.2" : "2.5"}" fill="${col}" opacity="0.72" />
          <text x="${p.x.toFixed(1)}" y="${Math.max(9.5, p.y - 5.5).toFixed(1)}" text-anchor="middle" fill="${col}" font-size="7.6" font-weight="700" opacity="0.78">${p.st.label}</text>
        `;
      }).join("");
      ghostSvg = `
        <g data-melo-ghost="1">
          <polyline fill="none" stroke="rgba(196,155,224,0.42)" stroke-width="1.6" stroke-dasharray="4,3" points="${poly}" />
          ${nodes}
        </g>
      `;
    }

    // Curva real de cents tocados
    let liveSvg = "";
    if (samples.length >= 2) {
      const slice = samples.slice(-64);
      const stepX = innerW / Math.max(1, slice.length - 1);
      const pts = slice.map((s, idx) => {
        const clampedC = Math.max(-50, Math.min(50, s.cents));
        const x = padX + idx * stepX;
        const y = midY - (clampedC / 50) * (h * 0.42);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      });
      liveSvg = `<polyline data-melo-live="1" fill="none" stroke="#e2b963" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(" ")}" />`;
    }

    const emptyHint = samples.length < 2
      ? `<text x="${(w / 2).toFixed(1)}" y="${(h - 4).toFixed(1)}" text-anchor="middle" fill="rgba(239,230,216,0.58)" font-size="8.2" font-weight="600">${isEn() ? "Play with Mic or slide (Zahfa) to trace live cents over the Sayr guide" : "Toque com Mic ou deslize (Zahfa) para traçar seus cents sobre o trilho do Sayr"}</text>`
      : "";

    return `
      <svg class="sa-melo-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
        <rect x="0" y="${(midY - bandHalfH).toFixed(1)}" width="${w}" height="${(bandHalfH * 2).toFixed(1)}" fill="rgba(92, 214, 154, 0.11)" />
        <line x1="0" y1="${midY}" x2="${w}" y2="${midY}" stroke="rgba(226,185,99,0.34)" stroke-dasharray="3,3" stroke-width="1" />
        ${ghostSvg}
        ${liveSvg}
        ${emptyHint}
      </svg>
    `;
  }

  /**
   * Monta o cartão de diagnóstico automático por Grau e Jins.
   * @param {ReturnType<typeof computeMelographDiagnosis>} diag
   */
  function buildDiagnosisHtml(diag) {
    if (!diag || !diag.hasData) return "";
    const en = isEn();
    const parts = [];

    if (diag.microAvgAbsCents !== null) {
      parts.push(`${en ? "Quarter-tones" : "Microtons"}: <strong>±${diag.microAvgAbsCents}¢</strong>`);
    }
    if (diag.lowerAvgAbsCents !== null) {
      parts.push(`${en ? "Lower Jins" : "Jins Base"}: <strong>±${diag.lowerAvgAbsCents}¢</strong>`);
    }
    if (diag.upperAvgAbsCents !== null) {
      parts.push(`${en ? "Upper Jins" : "Jins Superior"}: <strong>±${diag.upperAvgAbsCents}¢</strong>`);
    }

    let focusHtml = "";
    if (diag.worstDegree) {
      const w = diag.worstDegree;
      const signed = w.avgCents > 0 ? `+${w.avgCents}¢` : `${w.avgCents}¢`;
      const trendTxt = w.status === "LOCKED"
        ? (en ? "locked in tune" : "cravado na afinação")
        : (w.status === "SHARP" ? (en ? "tending sharp" : "tendência alta") : (en ? "tending flat" : "tendência baixa"));
      const cls = w.status === "LOCKED" ? "is-ok" : "is-warn";
      focusHtml = `<span class="sa-melo-diag-focus ${cls}">${en ? "Focus" : "Foco"}: <strong>${w.label}</strong> (${w.degree}º · ${signed} ${trendTxt})</span>`;
    }

    return `
      <div id="sa-melo-diagnosis" class="sa-melo-diagnosis" data-drift-bias="${diag.driftBias}">
        <span class="sa-melo-diag-title">${uiIcon("target", { size: 12 })} ${en ? "Jins & Degree Diagnosis" : "Diagnóstico por Grau & Jins"}</span>
        <span class="sa-melo-diag-stats">${parts.join(" · ")}</span>
        ${focusHtml}
      </div>
    `;
  }

  function buildHeatmapChipsHtml(diag) {
    if (!diag || !diag.hasData) return "";
    const en = isEn();
    return diag.degrees.slice(0, 8).map((d) => {
      const signed = d.avgCents > 0 ? `+${d.avgCents}¢` : `${d.avgCents}¢`;
      const microCls = d.micro ? "is-micro" : "";
      const arrow = d.status === "SHARP" ? "▲" : (d.status === "FLAT" ? "▼" : "●");
      const jinsTag = d.jinsBucket === "UPPER" ? (en ? "Up" : "Sup") : (en ? "Low" : "Base");
      return `<span class="sa-heat-chip ${microCls}" title="${en ? "Degree" : "Grau"} ${d.degree} · ${jinsTag} · ${en ? "Hits" : "Toques"}: ${d.count} · ${en ? "Avg" : "Média"}: ${signed}">
        <strong>${d.label}</strong> <small>${arrow} ${signed} (${d.count}×)</small>
      </span>`;
    }).join("");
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
    const st = deps.getState?.() || {};
    const pcs = deps.getPitchClasses24?.() || [];
    const activeStruct = getActiveStructSafe();
    const ghostTrack = buildGuidedGhostTrack(activeStruct, pcs, st.sayrPhraseIndex || 0);
    const diagnosis = computeMelographDiagnosis(heatMap, activeStruct, pcs);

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
          <span class="sa-toolbar-label">${uiIcon("melograph", { size: 14 })} ${en ? "Guided Melograph" : "Melógrafo Guiado"}</span>
          <span class="sa-melo-metrics">
            ${en ? "Samples" : "Amostras"}: <strong>${totalHits}</strong> ·
            ${en ? "In-tune" : "Na afinação"}: <strong>${accPct}%</strong> ·
            ${en ? "Avg offset" : "Desvio médio"}: <strong>${avgAbsCents}¢</strong>
            ${recording ? ` · <strong>${elapsedSec}s</strong>` : ""}
          </span>
        </div>
        <div class="sa-melo-actions">
          <button type="button" id="sa-btn-melo-ghost" class="sa-mini-chip ${showGhostTrack ? "is-active" : ""}" title="${en ? "Toggle Sayr / Scale ghost guide" : "Mostrar/ocultar trilho fantasma do Sayr"}">${uiIcon("target", { size: 13 })} ${en ? "Sayr Guide" : "Trilho Sayr"}</button>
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
        ${buildSparklineSvg(ghostTrack)}
        ${buildDiagnosisHtml(diagnosis)}
        <div class="sa-melo-heatmap">${buildHeatmapChipsHtml(diagnosis)}</div>
      </div>
    `;

    bar.querySelector("#sa-btn-melo-ghost")?.addEventListener("click", toggleGhostTrack);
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
    toggleGhostTrack,
    openPanel,
    closePanel,
    togglePanel,
    isPanelVisible: () => panelVisible,
    clearSession,
    exportCsv,
    exportJson
  };
}
