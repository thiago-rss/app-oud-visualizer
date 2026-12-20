// @ts-check
/**
 * zahfaController.js — Controlador interativo de Glissando contínuo (Zahfa),
 * atração magnética modal e Vibrato físico (Hazza) no espelho do Oud.
 */
import { PITCH_CLASSES_24 } from "../core/database.js";
import { getPhysicalX, getQFromPhysicalX, applyZahfaMagneticSnap } from "../core/modalEngine.js";
import { startStringSlide } from "../audio/synthEngine.js";

import { setSafeHtml } from '../core/safeDom.js';
const SVG_NS = "http://www.w3.org/2000/svg";

/** @type {any} */
let latestZahfaCtx = null;
let lastZahfaEndTs = 0;

/**
 * Atualiza o contexto geométrico e modal da última renderização do braço.
 * @param {any} ctx
 */
export function updateZahfaContext(ctx) {
  latestZahfaCtx = ctx;
}

/**
 * Informa se um gesto de Glissando/Vibrato terminou recentemente (para evitar disparo duplicado de click).
 * @param {number} [windowMs=260]
 * @returns {boolean}
 */
export function isRecentZahfaDrag(windowMs = 260) {
  return Date.now() - lastZahfaEndTs < windowMs;
}

/**
 * Converte evento de ponteiro (mouse/touch/stylus) para coordenadas internas do viewBox SVG.
 * @param {SVGSVGElement} svg
 * @param {PointerEvent} ev
 * @returns {{ x: number, y: number } | null}
 */
/**
 * Cria um mapeador leve de coordenadas de ponteiro -> viewBox SVG, calculando
 * getScreenCTM().inverse() uma única vez no início do gesto para evitar forced reflow
 * em cada pointermove a 60–120 Hz.
 * @param {SVGSVGElement} svg
 * @returns {((ev: PointerEvent) => { x: number, y: number }) | null}
 */
function createSvgPointerMapper(svg) {
  const ctm = svg.getScreenCTM?.();
  if (ctm && typeof ctm.inverse === "function") {
    const inv = ctm.inverse();
    const pt = svg.createSVGPoint();
    return (ev) => {
      pt.x = ev.clientX;
      pt.y = ev.clientY;
      const mapped = pt.matrixTransform(inv);
      return { x: mapped.x, y: mapped.y };
    };
  }
  const rect = svg.getBoundingClientRect();
  const vb = svg.viewBox?.baseVal;
  if (!rect.width || !rect.height || !vb || !vb.width || !vb.height) return null;
  const invW = vb.width / rect.width;
  const invH = vb.height / rect.height;
  const left = rect.left;
  const top = rect.top;
  const vx = vb.x;
  const vy = vb.y;
  return (ev) => ({
    x: vx + (ev.clientX - left) * invW,
    y: vy + (ev.clientY - top) * invH
  });
}

function clientToSvgPoint(svg, ev) {
  const mapper = createSvgPointerMapper(svg);
  return mapper ? mapper(ev) : null;
}

/**
 * Formata nota 24-TET + desvio em cents para a cápsula ao vivo do Glissando (Zahfa).
 * @param {number} openAbsQ
 * @param {number} qCont
 */
function formatZahfaPitchLabel(openAbsQ, qCont) {
  const absCont = openAbsQ + qCont;
  const nearestAbsQ = Math.round(absCont);
  const centsOff = Math.round((absCont - nearestAbsQ) * 50);
  const pcq = ((nearestAbsQ % 24) + 24) % 24;
  const pc = PITCH_CLASSES_24[pcq] || PITCH_CLASSES_24[0];
  const signed = centsOff === 0 ? "0¢" : (centsOff > 0 ? `+${centsOff}¢` : `${centsOff}¢`);
  return {
    name: pc.flat,
    isMicro: Boolean(pc.micro),
    centsText: signed
  };
}

/**
 * Liga o controlador de Glissando (Zahfa) e Vibrato (Hazza) uma única vez ao SVG do braço.
 * @param {SVGSVGElement} svg
 */
export function bindZahfaSlideController(svg) {
  if (!svg || svg.dataset.zahfaBound === "1") return;
  svg.dataset.zahfaBound = "1";

  /**
   * @type {{
   *   pointerId: number,
   *   courseObj: any,
   *   startAxis: number,
   *   startPerp: number,
   *   startQ: number,
   *   startLabel: string,
   *   active: boolean,
   *   voice: { updateFreq: (f: number) => void, setVibrato?: (d: number, r?: number) => void, stop: () => void } | null,
   *   ctx: any,
   *   lastEmitTs: number,
   *   wavePhase: number
   * } | null}
   */
  let drag = null;

  const removeSlideLayer = () => {
    svg.querySelector("#zahfa-slide-layer")?.remove();
    svg.classList.remove("is-zahfa-sliding");
    svg.querySelectorAll(".oud-course-string.is-sliding").forEach(el => el.classList.remove("is-sliding"));
  };

  /** @param {Record<string, any>} detail */
  const emitZahfaLive = (detail) => {
    if (typeof window === "undefined" || typeof CustomEvent === "undefined") return;
    try {
      window.dispatchEvent(new CustomEvent("oud:zahfa-live", { detail }));
    } catch {
      // Ignora em ambientes sem DOM completo
    }
  };

  /**
   * @param {number} x1
   * @param {number} y1
   * @param {number} x2
   * @param {number} y2
   * @param {number} ampPx
   * @param {number} phase
   * @param {boolean} isVert
   */
  const buildHazzaWavePath = (x1, y1, x2, y2, ampPx, phase, isVert) => {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const span = Math.max(dist, 54);
    const sx = dist < 12 ? (isVert ? x2 : x2 - 28) : x1;
    const sy = dist < 12 ? (isVert ? y2 - 28 : y2) : y1;
    const ex = dist < 12 ? (isVert ? x2 : x2 + 28) : x2;
    const ey = dist < 12 ? (isVert ? y2 + 28 : y2) : y2;

    const steps = 24;
    const cycles = Math.max(2.5, Math.min(7, span / 26));
    const parts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const bx = sx + (ex - sx) * t;
      const by = sy + (ey - sy) * t;
      const env = Math.sin(t * Math.PI);
      const wave = Math.sin(t * cycles * Math.PI * 2 + phase) * ampPx * env;
      const px = isVert ? bx + wave : bx;
      const py = isVert ? by : by + wave;
      parts.push(`${i === 0 ? "M" : "L"} ${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return parts.join(" ");
  };

  /**
   * @param {any} d
   * @param {number} qCurr
   * @param {{ snapped: boolean, vibDepth: number }} fx
   */
  const renderSlideOverlay = (d, qCurr, fx) => {
    const { isVert, isLeftHanded, nutCoord, neckLengthPx, getCoursePerpAtQ, coursePositions } = d.ctx;
    const resolvePerp = (/** @type {number} */ qv) =>
      typeof getCoursePerpAtQ === "function"
        ? (getCoursePerpAtQ(d.courseObj.course, qv) ?? coursePositions.get(d.courseObj.course))
        : coursePositions.get(d.courseObj.course);

    const a1 = getPhysicalX(d.startQ, nutCoord, neckLengthPx, isVert ? false : isLeftHanded);
    const a2 = getPhysicalX(qCurr, nutCoord, neckLengthPx, isVert ? false : isLeftHanded);
    const p1 = resolvePerp(d.startQ);
    const p2 = resolvePerp(qCurr);
    if (p1 === undefined || p2 === undefined) return;

    const x1 = isVert ? p1 : a1;
    const y1 = isVert ? a1 : p1;
    const x2 = isVert ? p2 : a2;
    const y2 = isVert ? a2 : p2;

    const openAbsQ = Number.isFinite(d.courseObj.abs_q) ? d.courseObj.abs_q : 0;
    const info = formatZahfaPitchLabel(openAbsQ, qCurr);
    const hasHazza = fx.vibDepth >= 2.0;
    const strokeCol = hasHazza
      ? "#d8b4f8"
      : (fx.snapped ? "#5cd69a" : (info.isMicro ? "#c49be0" : "#e2b963"));

    let layer = svg.querySelector("#zahfa-slide-layer");
    if (!layer) {
      layer = document.createElementNS(SVG_NS, "g");
      layer.setAttribute("id", "zahfa-slide-layer");
      layer.setAttribute("pointer-events", "none");
      svg.appendChild(layer);
    }

    const snapTag = fx.snapped ? " · Maqam" : "";
    const hazzaTag = hasHazza ? ` · ~±${Math.round(fx.vibDepth)}¢` : "";
    const pillText = `${d.startLabel} → ${info.name} (${info.centsText})${snapTag}${hazzaTag}`;
    const pillW = Math.max(108, pillText.length * 6.45 + 22);
    const maxW = isVert ? 460 : 1120;
    const maxH = isVert ? 1085 : 430;
    const pillX = Math.max(pillW / 2 + 8, Math.min(maxW - pillW / 2 - 8, x2));
    const pillY = Math.max(22, Math.min(maxH - 22, y2 - 28));

    const waveAmp = hasHazza ? Math.min(7.5, 1.8 + fx.vibDepth * 0.20) : 0;
    const waveHtml = hasHazza
      ? `<path data-hazza="1" d="${buildHazzaWavePath(x1, y1, x2, y2, waveAmp, d.wavePhase, isVert)}" fill="none" stroke="${strokeCol}" stroke-width="2.4" stroke-linecap="round" opacity="0.96" />`
      : `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${strokeCol}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4,2" opacity="0.95" />`;

    const snapHalo = fx.snapped
      ? `<circle data-zahfa-snap="1" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="21" fill="none" stroke="#5cd69a" stroke-width="1.6" stroke-dasharray="3,2.5" opacity="0.88" />`
      : "";

    setSafeHtml(layer, `
      <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
        stroke="${strokeCol}" stroke-width="6.5" stroke-linecap="round" opacity="0.24" />
      ${waveHtml}
      <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="5.5" fill="${strokeCol}" opacity="0.72" />
      ${snapHalo}
      <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${hasHazza ? "18" : "16"}" fill="${info.isMicro || hasHazza ? "rgba(196,155,224,0.22)" : "rgba(226,185,99,0.22)"}" stroke="${strokeCol}" stroke-width="2" />
      <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="7.5" fill="${strokeCol}" stroke="#ffffff" stroke-width="1.8" />
      <rect x="${(pillX - pillW / 2).toFixed(1)}" y="${(pillY - 12).toFixed(1)}" width="${pillW.toFixed(1)}" height="23" rx="11.5"
        fill="rgba(16, 12, 10, 0.93)" stroke="${strokeCol}" stroke-width="1.35" />
      <text x="${pillX.toFixed(1)}" y="${(pillY + 3.5).toFixed(1)}" text-anchor="middle" fill="#fff8eb"
        font-size="10.6" font-weight="800" font-family="system-ui, -apple-system, sans-serif">${pillText}</text>
    `);
  };

  /** @type {((ev: PointerEvent) => { x: number, y: number }) | null} */
  let activePointerMapper = null;

  svg.addEventListener("pointerdown", (ev) => {
    if (ev.button !== 0 && ev.pointerType === "mouse") return;
    const ctx = latestZahfaCtx;
    if (!ctx || !ctx.tuning || !Array.isArray(ctx.tuning.courses)) return;

    const targetEl = /** @type {Element | null} */ (ev.target instanceof Element ? ev.target : null);
    if (targetEl?.closest(".peg-node, .region-play-btn, .shift-pivot-btn, .rosette-group")) return;

    activePointerMapper = createSvgPointerMapper(svg);
    const pt = activePointerMapper ? activePointerMapper(ev) : null;
    if (!pt) return;

    const { isVert, isLeftHanded, nutCoord, neckLengthPx, coursePositions, getCoursePerpAtQ } = ctx;
    const axisCoord = isVert ? pt.y : pt.x;
    const perpCoord = isVert ? pt.x : pt.y;
    const dir = (!isVert && isLeftHanded) ? -1 : 1;
    const distFromNut = (axisCoord - nutCoord) * dir;
    if (distFromNut < -44 || distFromNut > neckLengthPx + 18) return;

    const startQ = distFromNut <= 0 ? 0 : getQFromPhysicalX(axisCoord, nutCoord, neckLengthPx, isVert ? false : isLeftHanded);

    let bestCourse = null;
    let bestDist = Infinity;
    ctx.tuning.courses.forEach((/** @type {any} */ cObj) => {
      const cPerp = typeof getCoursePerpAtQ === "function"
        ? getCoursePerpAtQ(cObj.course, startQ)
        : coursePositions.get(cObj.course);
      if (cPerp === undefined) return;
      const d = Math.abs(perpCoord - cPerp);
      if (d < bestDist) {
        bestDist = d;
        bestCourse = cObj;
      }
    });

    if (!bestCourse || bestDist > 26) return;

    const openAbsQ = Number.isFinite(bestCourse.abs_q) ? bestCourse.abs_q : 0;
    const startInfo = formatZahfaPitchLabel(openAbsQ, startQ);

    drag = {
      pointerId: ev.pointerId,
      courseObj: bestCourse,
      startAxis: axisCoord,
      startPerp: perpCoord,
      startQ,
      startLabel: startInfo.name,
      active: false,
      voice: null,
      ctx,
      lastEmitTs: 0,
      wavePhase: 0
    };
  });

  svg.addEventListener("pointermove", (ev) => {
    if (!drag || ev.pointerId !== drag.pointerId) return;
    const pt = activePointerMapper ? activePointerMapper(ev) : clientToSvgPoint(svg, ev);
    if (!pt) return;

    const { isVert, isLeftHanded, nutCoord, neckLengthPx, activeIntervals, effectiveRootQ, zahfaSnapEnabled } = drag.ctx;
    const axisCoord = isVert ? pt.y : pt.x;
    const perpCoord = isVert ? pt.x : pt.y;
    const axisDelta = Math.abs(axisCoord - drag.startAxis);
    const perpDelta = Math.abs(perpCoord - drag.startPerp);

    if (!drag.active) {
      const minAxis = ev.pointerType === "touch" ? 4 : 8;
      const minPerp = ev.pointerType === "touch" ? 6 : 10;
      if (axisDelta < minAxis && perpDelta < minPerp) return;
      drag.active = true;
      svg.classList.add("is-zahfa-sliding");
      try {
        svg.setPointerCapture(ev.pointerId);
      } catch {
        // Ignora
      }
      svg.querySelectorAll(`.oud-course-string[data-course="${drag.courseObj.course}"]`)
        .forEach(el => el.classList.add("is-sliding"));

      const startFreq = drag.courseObj.freq_hz * Math.pow(2, drag.startQ / 24);
      drag.voice = startStringSlide(startFreq, 0.44);
    }

    const openAbsQ = Number.isFinite(drag.courseObj.abs_q) ? drag.courseObj.abs_q : 0;
    const qRaw = getQFromPhysicalX(axisCoord, nutCoord, neckLengthPx, isVert ? false : isLeftHanded);

    const snapRes = zahfaSnapEnabled
      ? applyZahfaMagneticSnap(qRaw, openAbsQ, activeIntervals || [], effectiveRootQ || 0, 0.72)
      : { q: qRaw, snapped: false, targetQ: null, pullAmount: 0, inScale: false };
    const qCurr = snapRes.q;

    const vibDepth = perpDelta > 6 ? Math.min(28, (perpDelta - 6) * 1.15) : 0;
    const vibRate = 5.0 + Math.min(1.6, Math.max(0, perpDelta - 6) * 0.055);
    if (vibDepth > 0) drag.wavePhase += 0.55;

    const currFreq = drag.courseObj.freq_hz * Math.pow(2, qCurr / 24);
    drag.voice?.updateFreq(currFreq);
    drag.voice?.setVibrato?.(vibDepth, vibRate);
    renderSlideOverlay(drag, qCurr, { snapped: snapRes.snapped, vibDepth });

    const nowTs = Date.now();
    if (nowTs - drag.lastEmitTs >= 55) {
      drag.lastEmitTs = nowTs;
      const absCont = openAbsQ + qCurr;
      const nearestAbsQ = Math.round(absCont);
      const centsOff = Math.round((absCont - nearestAbsQ) * 50);
      const pcq = ((nearestAbsQ % 24) + 24) % 24;
      const pc = PITCH_CLASSES_24[pcq] || PITCH_CLASSES_24[0];
      emitZahfaLive({
        active: true,
        source: "ZAHFA",
        freqHz: currFreq,
        absQ: nearestAbsQ,
        continuousAbsQ: absCont,
        pitchClassQ: pcq,
        centsOff,
        noteName: pc.flat,
        arabicName: pc.arabic,
        isMicro: Boolean(pc.micro),
        inScale: snapRes.inScale || snapRes.snapped,
        snapped: snapRes.snapped,
        vibratoCents: Math.round(vibDepth),
        status: Math.abs(centsOff) <= 8 ? "IN_TUNE" : "CLOSE",
        course: drag.courseObj.course,
        qFromNut: qCurr
      });
    }
  });

  const finishDrag = (/** @type {PointerEvent} */ ev) => {
    if (!drag || ev.pointerId !== drag.pointerId) return;
    const wasActive = drag.active;
    if (drag.voice) drag.voice.stop();
    try {
      if (svg.hasPointerCapture?.(ev.pointerId)) svg.releasePointerCapture(ev.pointerId);
    } catch {
      // Ignora
    }
    drag = null;
    if (wasActive) {
      lastZahfaEndTs = Date.now();
      emitZahfaLive({ active: false, source: "ZAHFA" });
      window.setTimeout(removeSlideLayer, 140);
    }
  };

  // === ONDA M1: TOUCH SCROLL GUARD (iOS Safari / Android) ===
  svg.addEventListener("touchmove", (ev) => {
    if (drag || svg.getAttribute("data-slide-touch") === "1") {
      if (ev.cancelable) ev.preventDefault();
    }
  }, { passive: false });

  svg.addEventListener("pointerup", finishDrag);
  svg.addEventListener("pointercancel", finishDrag);
}
