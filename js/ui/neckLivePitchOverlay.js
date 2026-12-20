// @ts-check
import { safeJsonParse } from "../core/uiRuntime.js";
import {
  MAX_NECK_Q,
  getPhysicalX,
  getPositionBounds,
  evaluateShapeAndFinger
} from "../core/modalEngine.js";
import { appendPillLabel } from "./neckOverlaysRenderer.js";

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Cache leve da geometria do último render do braço para atualizar o
 * #live-pitch-layer a ~22 fps sem reconstruir o SVG do Oud.
 * @type {{
 *   isVert: boolean,
 *   isLeftHanded: boolean,
 *   isLight: boolean,
 *   isEn: boolean,
 *   showPegbox: boolean,
 *   shapeMode: string,
 *   boxAnchorQ: number,
 *   tuning: any,
 *   nutCoord: number,
 *   neckLengthPx: number,
 *   coursePositions: Map<number, number>,
 *   pegPositions: Map<number, { headX: number, headY: number, side: "TOP"|"BOTTOM"|"LEFT"|"RIGHT" }>,
 *   activeJewelsByAbsQ: Map<number, { x: number, y: number, course: number, qFromNut: number, inBox: boolean, absQ: number }[]>
 * } | null}
 */
let lastNeckRenderContext = null;

/** @type {import("../audio/pitchEngine.js").PitchDetectionResult | null} */
let lastLiveDetection = null;

/** @type {{ course: number, qFromNut: number, absQ: number, ts: number } | null} */
let lastPrimaryAnchor = null;

/** @type {{ x: number, y: number, course: number, qFromNut: number, absQ: number, noteName: string, ts: number }[]} */
let liveNeckTrail = [];

const HAND_CONTINUITY_WINDOW_MS = 2200;
const LIVE_TRAIL_MAX_NODES = 4;
const LIVE_TRAIL_TTL_MS = 4500;

/**
 * Atualiza de forma pura a trilha melódica curta (últimas 4 notas) sobre o braço SVG.
 * @param {{ x: number, y: number, course: number, qFromNut: number, absQ: number, noteName: string, ts: number }[]} trail
 * @param {{ x: number, y: number, course: number, qFromNut: number, absQ: number, noteName: string, ts: number }} node
 * @param {number} nowMs
 * @param {number} [maxNodes=4]
 * @param {number} [ttlMs=4500]
 */
export function pushLiveNeckTrailNode(
  trail,
  node,
  nowMs,
  maxNodes = LIVE_TRAIL_MAX_NODES,
  ttlMs = LIVE_TRAIL_TTL_MS
) {
  const active = trail.filter((item) => (nowMs - item.ts) <= ttlMs);
  const last = active[active.length - 1];
  if (last && last.absQ === node.absQ && last.course === node.course) {
    return [...active.slice(0, -1), { ...last, x: node.x, y: node.y, ts: nowMs }];
  }
  const next = [...active, { ...node, ts: nowMs }];
  return next.length > maxNodes ? next.slice(next.length - maxNodes) : next;
}
const LIVE_OVERLAY_PREFS_KEY = "oud_live_overlay_prefs_v1";

/**
 * Preferências de mapeamento e visualização da escuta ao vivo sobre o braço.
 * @type {{ preferStopped: boolean, showUnisonRings: boolean, showLiveTrail: boolean }}
 */
let liveOverlayPrefs = (() => {
  const defaults = { preferStopped: false, showUnisonRings: true, showLiveTrail: true };
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const raw = window.localStorage.getItem(LIVE_OVERLAY_PREFS_KEY);
      if (raw) {
        const parsed = safeJsonParse(raw, { maxBytes: 32 * 1024, fallback: null });
        if (parsed && typeof parsed === "object") {
          return {
            preferStopped: Boolean(parsed.preferStopped),
            showUnisonRings: parsed.showUnisonRings !== false,
            showLiveTrail: parsed.showLiveTrail !== false
          };
        }
      }
    }
  } catch {
    // modo privado
  }
  return defaults;
})();

/**
 * Atualiza preferências de desempate e exibição do overlay ao vivo no braço.
 * @param {Partial<{ preferStopped: boolean, showUnisonRings: boolean, showLiveTrail: boolean }>} patch
 */
export function setLivePitchOverlayPrefs(patch) {
  if (!patch || typeof patch !== "object") return { ...liveOverlayPrefs };
  liveOverlayPrefs = {
    ...liveOverlayPrefs,
    ...(patch.preferStopped !== undefined ? { preferStopped: Boolean(patch.preferStopped) } : {}),
    ...(patch.showUnisonRings !== undefined ? { showUnisonRings: Boolean(patch.showUnisonRings) } : {}),
    ...(patch.showLiveTrail !== undefined ? { showLiveTrail: Boolean(patch.showLiveTrail) } : {})
  };
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(LIVE_OVERLAY_PREFS_KEY, JSON.stringify(liveOverlayPrefs));
    }
  } catch {
    // modo privado
  }
  if (lastLiveDetection && lastLiveDetection.active) {
    updateLivePitchOverlayOnNeck(lastLiveDetection);
  }
  return { ...liveOverlayPrefs };
}

/**
 * Retorna as preferências atuais do overlay ao vivo no braço.
 */
export function getLivePitchOverlayPrefs() {
  return { ...liveOverlayPrefs };
}

/**
 * Função pura de pontuação para escolher a corda mais provável em uníssonos equivalentes.
 * @param {{ course: number, qFromNut: number, inBox: boolean }[]} candidates
 * @param {{ centerQ: number, targetAbsQ: number, preferStopped?: boolean, lastAnchor?: { course: number, qFromNut: number, absQ: number } | null }} opts
 */
export function rankLivePitchCandidates(candidates, opts) {
  const { centerQ, targetAbsQ, preferStopped = false, lastAnchor = null } = opts;
  const hasStoppedInBox = candidates.some((c) => c.inBox && c.qFromNut > 0);
  const hasAnyStopped = candidates.some((c) => c.qFromNut > 0);

  const scoreCandidate = (/** @type {{ course: number, qFromNut: number, inBox: boolean }} */ cand) => {
    let score = Math.abs(cand.qFromNut - centerQ) + (cand.qFromNut > 10 ? 3.8 : 0);

    if (preferStopped) {
      if (cand.qFromNut === 0 && (hasStoppedInBox || hasAnyStopped)) {
        score += 7.5;
      } else if (cand.qFromNut > 0 && cand.qFromNut <= 10) {
        score -= 2.0;
      }
    }

    if (lastAnchor) {
      // Histerese forte enquanto sustenta a mesma altura em uníssonos equivalentes
      if (targetAbsQ === lastAnchor.absQ && cand.course === lastAnchor.course) {
        score -= 6.0;
      } else {
        // Continuidade anatômica de mão: favorece corda adjacente e região próxima
        score += Math.abs(cand.course - lastAnchor.course) * 1.35;
        score += Math.abs(cand.qFromNut - lastAnchor.qFromNut) * 0.42;
      }
    }
    return score;
  };

  return [...candidates].sort((a, b) => {
    if (a.inBox !== b.inBox) return a.inBox ? -1 : 1;
    return scoreCandidate(a) - scoreCandidate(b);
  });
}

/**
 * Limpa imediatamente a camada de detecção de afinação ao vivo no espelho.
 */
export function clearLivePitchOverlayOnNeck() {
  lastLiveDetection = null;
  lastPrimaryAnchor = null;
  liveNeckTrail = [];
  const layer = document.getElementById("live-pitch-layer");
  if (layer) layer.replaceChildren();
}

/**
 * Atualiza a camada leve `#live-pitch-layer` no espelho SVG sem recriar o instrumento.
 * Chamado em tempo real pelo motor YIN (`pitchEngine.js`).
 *
 * @param {import("../audio/pitchEngine.js").PitchDetectionResult | null} detection
 */
export function updateLivePitchOverlayOnNeck(detection) {
  lastLiveDetection = detection && detection.active ? detection : null;

  const layer = document.getElementById("live-pitch-layer");
  if (!layer) return;
  layer.replaceChildren();

  if (!lastLiveDetection || !lastNeckRenderContext) return;

  const ctx = lastNeckRenderContext;
  const det = lastLiveDetection;
  const {
    isVert,
    isLeftHanded,
    isLight,
    showPegbox,
    shapeMode,
    boxAnchorQ,
    tuning,
    nutCoord,
    neckLengthPx,
    coursePositions,
    pegPositions
  } = ctx;

  // Paleta contida (Latão = afinado, Ameixa = próximo, Rubi = fora)
  let strokeColor = isLight ? "#b92b2b" : "#e06c6c";
  let softFill = "rgba(224, 108, 108, 0.22)";
  let badgeBg = isLight ? "#fcfaf6" : "#211212";

  if (det.status === "IN_TUNE") {
    strokeColor = isLight ? "#8f5e1c" : "#e2b963";
    softFill = "rgba(201, 154, 73, 0.28)";
    badgeBg = isLight ? "#fcfaf6" : "#1f180e";
  } else if (det.status === "CLOSE") {
    strokeColor = isLight ? "#6b3f8c" : "#c49be0";
    softFill = "rgba(196, 155, 224, 0.24)";
    badgeBg = isLight ? "#fcfaf6" : "#1e1426";
  }

  const rootG = document.createElementNS(SVG_NS, "g");
  rootG.setAttribute("opacity", det.isHolding ? "0.52" : "1");

  const roundedCents = Math.round(det.centsOff);
  const signedCents = `${roundedCents > 0 ? "+" : ""}${roundedCents}¢`;

  let dirArrow = "";
  if (det.direction === "FLAT") {
    dirArrow = isVert ? "↓" : (isLeftHanded ? "←" : "→");
  } else if (det.direction === "SHARP") {
    dirArrow = isVert ? "↑" : (isLeftHanded ? "→" : "←");
  }

  const clampPillX = (/** @type {number} */ x) => {
    const maxW = isVert ? 460 : 1120;
    return Math.max(46, Math.min(maxW - 46, x));
  };
  const clampPillY = (/** @type {number} */ y) => {
    const maxH = isVert ? 1085 : 430;
    return Math.max(16, Math.min(maxH - 16, y));
  };

  // =========================================================================
  // MODO AFINADOR DAS 6 ORDENS: destaca a corda solta alvo + cravelha ativa
  // =========================================================================
  const resolveCoursePerp = (/** @type {number} */ courseNum, /** @type {number} */ qVal) =>
    typeof ctx.getCoursePerpAtQ === "function"
      ? ctx.getCoursePerpAtQ(courseNum, qVal)
      : coursePositions.get(courseNum);

  if (det.mode === "TUNER" && det.courseNumber !== null) {
    const perp = resolveCoursePerp(det.courseNumber, 0);
    if (perp === undefined) return;

    const openAxis = getPhysicalX(0, nutCoord, neckLengthPx, isVert ? false : isLeftHanded);
    const tx = isVert ? perp : openAxis;
    const ty = isVert ? openAxis : perp;

    const outerHalo = document.createElementNS(SVG_NS, "circle");
    outerHalo.setAttribute("cx", String(tx));
    outerHalo.setAttribute("cy", String(ty));
    outerHalo.setAttribute("r", "23");
    outerHalo.setAttribute("fill", softFill);
    outerHalo.setAttribute("stroke", strokeColor);
    outerHalo.setAttribute("stroke-width", "2.6");
    rootG.appendChild(outerHalo);

    const innerRing = document.createElementNS(SVG_NS, "circle");
    innerRing.setAttribute("cx", String(tx));
    innerRing.setAttribute("cy", String(ty));
    innerRing.setAttribute("r", "16.5");
    innerRing.setAttribute("fill", "none");
    innerRing.setAttribute("stroke", "#ffffff");
    innerRing.setAttribute("stroke-width", "1.4");
    innerRing.setAttribute("stroke-dasharray", det.status === "IN_TUNE" ? "none" : "3,2");
    rootG.appendChild(innerRing);

    // Contorno elíptico limpo ao redor da cabeça da cravelha (sem tampar o rótulo da ordem)
    const pegPos = showPegbox ? pegPositions.get(det.courseNumber) : null;
    if (pegPos) {
      const isHorizPeg = pegPos.side === "LEFT" || pegPos.side === "RIGHT";
      const pegHalo = document.createElementNS(SVG_NS, "ellipse");
      pegHalo.setAttribute("cx", String(pegPos.headX));
      pegHalo.setAttribute("cy", String(pegPos.headY));
      pegHalo.setAttribute("rx", isHorizPeg ? "20" : "16.5");
      pegHalo.setAttribute("ry", isHorizPeg ? "13.5" : "20.5");
      pegHalo.setAttribute("fill", "none");
      pegHalo.setAttribute("stroke", strokeColor);
      pegHalo.setAttribute("stroke-width", "2.8");
      rootG.appendChild(pegHalo);

      const pegTurnSymbol = det.status === "IN_TUNE"
        ? "✓"
        : (det.direction === "FLAT" ? "↑" : "↓");
      let indX = pegPos.headX;
      let indY = pegPos.headY;
      if (pegPos.side === "TOP") indY = Math.max(12, pegPos.headY - 28);
      else if (pegPos.side === "BOTTOM") indY = Math.min(418, pegPos.headY + 28);
      else if (pegPos.side === "LEFT") indX = Math.max(12, pegPos.headX - 28);
      else if (pegPos.side === "RIGHT") indX = Math.min(448, pegPos.headX + 28);

      const indBadge = document.createElementNS(SVG_NS, "circle");
      indBadge.setAttribute("cx", String(indX));
      indBadge.setAttribute("cy", String(indY));
      indBadge.setAttribute("r", "9.5");
      indBadge.setAttribute("fill", badgeBg);
      indBadge.setAttribute("stroke", strokeColor);
      indBadge.setAttribute("stroke-width", "1.6");
      rootG.appendChild(indBadge);

      const indText = document.createElementNS(SVG_NS, "text");
      indText.setAttribute("x", String(indX));
      indText.setAttribute("y", String(indY + 3.6));
      indText.setAttribute("text-anchor", "middle");
      indText.setAttribute("fill", strokeColor);
      indText.setAttribute("font-size", "11");
      indText.setAttribute("font-weight", "800");
      indText.textContent = pegTurnSymbol;
      rootG.appendChild(indText);
    }

    const tunerBadgeText = det.status === "IN_TUNE"
      ? `✓ ${det.noteName} (${signedCents})`
      : `${det.noteName} ${signedCents} ${det.direction === "FLAT" ? "↑" : "↓"}`;

    const px = clampPillX(isVert ? tx : tx + (isLeftHanded ? -44 : 44));
    const py = clampPillY(isVert ? ty - 30 : ty - 24);
    appendPillLabel(rootG, px, py, tunerBadgeText, strokeColor, strokeColor, badgeBg, 9.8, 8, 20);

    layer.appendChild(rootG);
    return;
  }

  // =========================================================================
  // MODO INTONAÇÃO 24-TET (MAQAM / CROMÁTICO): halo no alvo + ponto vivo do dedo
  // =========================================================================
  const bounds = getPositionBounds(shapeMode, boxAnchorQ);
  const centerQ = (bounds.startQ + bounds.endQ) / 2;

  /** @type {{ x: number, y: number, course: number, qFromNut: number, inBox: boolean, courseAbsQ: number }[]} */
  let candidates = [];

  const renderedMatches = ctx.activeJewelsByAbsQ.get(det.targetAbsQ);
  if (renderedMatches && renderedMatches.length) {
    candidates = renderedMatches.map(m => {
      const cObj = tuning.courses.find((/** @type {any} */ c) => c.course === m.course);
      return {
        x: m.x,
        y: m.y,
        course: m.course,
        qFromNut: m.qFromNut,
        inBox: m.inBox,
        courseAbsQ: cObj ? cObj.abs_q : det.targetAbsQ - m.qFromNut
      };
    });
  } else if (tuning && Array.isArray(tuning.courses)) {
    tuning.courses.forEach((/** @type {any} */ cObj) => {
      const qFromNut = det.targetAbsQ - cObj.abs_q;
      if (qFromNut < 0 || qFromNut > MAX_NECK_Q) return;
      const perp = resolveCoursePerp(cObj.course, qFromNut);
      if (perp === undefined) return;
      const axis = getPhysicalX(qFromNut, nutCoord, neckLengthPx, isVert ? false : isLeftHanded);
      const shapeEval = evaluateShapeAndFinger(qFromNut, shapeMode, boxAnchorQ);
      candidates.push({
        x: isVert ? perp : axis,
        y: isVert ? axis : perp,
        course: cObj.course,
        qFromNut,
        inBox: shapeEval.inBox,
        courseAbsQ: cObj.abs_q
      });
    });
  }

  if (!candidates.length) return;

  const nowMs = Date.now();
  const activeAnchor =
    lastPrimaryAnchor && (nowMs - lastPrimaryAnchor.ts) <= HAND_CONTINUITY_WINDOW_MS
      ? lastPrimaryAnchor
      : null;

  candidates = rankLivePitchCandidates(candidates, {
    centerQ,
    targetAbsQ: det.targetAbsQ,
    preferStopped: liveOverlayPrefs.preferStopped,
    lastAnchor: activeAnchor
  });

  const primary = candidates[0];
  if (!det.isHolding) {
    lastPrimaryAnchor = {
      course: primary.course,
      qFromNut: primary.qFromNut,
      absQ: det.targetAbsQ,
      ts: nowMs
    };
    liveNeckTrail = pushLiveNeckTrailNode(
      liveNeckTrail,
      {
        x: primary.x,
        y: primary.y,
        course: primary.course,
        qFromNut: primary.qFromNut,
        absQ: det.targetAbsQ,
        noteName: det.noteName,
        ts: nowMs
      },
      nowMs
    );
  } else {
    liveNeckTrail = liveNeckTrail.filter((n) => (nowMs - n.ts) <= LIVE_TRAIL_TTL_MS);
  }

  // Rastro melódico vivo sobre o braço (últimas 4 notas tocadas com fade progressivo)
  if (liveOverlayPrefs.showLiveTrail && liveNeckTrail.length >= 2) {
    const trailG = document.createElementNS(SVG_NS, "g");
    trailG.setAttribute("class", "live-neck-trail-group");
    const totalSegs = liveNeckTrail.length - 1;

    for (let i = 0; i < totalSegs; i++) {
      const p0 = liveNeckTrail[i];
      const p1 = liveNeckTrail[i + 1];
      const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);
      if (dist < 4) continue;

      const progress = (i + 1) / totalSegs;
      const mx = (p0.x + p1.x) / 2;
      const my = (p0.y + p1.y) / 2;
      const bend = Math.min(22, dist * 0.14) * (i % 2 === 0 ? -1 : 1);
      const nx = -(p1.y - p0.y) / dist;
      const ny = (p1.x - p0.x) / dist;
      const cx = mx + nx * bend;
      const cy = my + ny * bend;

      const segPath = document.createElementNS(SVG_NS, "path");
      segPath.setAttribute("d", `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`);
      segPath.setAttribute("fill", "none");
      segPath.setAttribute("stroke", strokeColor);
      segPath.setAttribute("stroke-width", (1.6 + progress * 1.4).toFixed(2));
      segPath.setAttribute("stroke-linecap", "round");
      segPath.setAttribute("stroke-dasharray", i === totalSegs - 1 ? "none" : "4,3");
      segPath.setAttribute("opacity", (0.20 + progress * 0.42).toFixed(2));
      trailG.appendChild(segPath);
    }

    for (let i = 0; i < liveNeckTrail.length - 1; i++) {
      const node = liveNeckTrail[i];
      const ageRatio = (i + 1) / liveNeckTrail.length;
      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("cx", String(node.x));
      dot.setAttribute("cy", String(node.y));
      dot.setAttribute("r", (4.2 + ageRatio * 2.4).toFixed(1));
      dot.setAttribute("fill", badgeBg);
      dot.setAttribute("stroke", strokeColor);
      dot.setAttribute("stroke-width", "1.6");
      dot.setAttribute("opacity", (0.30 + ageRatio * 0.45).toFixed(2));
      trailG.appendChild(dot);
    }

    rootG.appendChild(trailG);
  }

  // Anéis tracejados opcionais nas cordas equivalentes (uníssonos)
  if (liveOverlayPrefs.showUnisonRings) {
    for (let i = 1; i < candidates.length; i++) {
      const sec = candidates[i];
      const secRing = document.createElementNS(SVG_NS, "circle");
      secRing.setAttribute("cx", String(sec.x));
      secRing.setAttribute("cy", String(sec.y));
      secRing.setAttribute("r", "17.5");
      secRing.setAttribute("fill", "none");
      secRing.setAttribute("stroke", strokeColor);
      secRing.setAttribute("stroke-width", "1.6");
      secRing.setAttribute("stroke-dasharray", "3,3");
      secRing.setAttribute("opacity", "0.55");
      rootG.appendChild(secRing);
    }
  }

  const targetHalo = document.createElementNS(SVG_NS, "circle");
  targetHalo.setAttribute("cx", String(primary.x));
  targetHalo.setAttribute("cy", String(primary.y));
  targetHalo.setAttribute("r", det.status === "IN_TUNE" ? "21.5" : "19.5");
  targetHalo.setAttribute("fill", softFill);
  targetHalo.setAttribute("stroke", strokeColor);
  targetHalo.setAttribute("stroke-width", det.status === "IN_TUNE" ? "3" : "2.2");
  if (!det.inScale) {
    targetHalo.setAttribute("stroke-dasharray", "4,3");
  }
  rootG.appendChild(targetHalo);

  // Trava estroboscópica discreta in-situ (±4¢) diretamente na joia do braço
  const isFineLocked = Boolean(
    det.inScale !== false &&
    (det.strobe?.locked || Math.abs(det.centsOff) <= 4)
  );
  if (isFineLocked) {
    const lockG = document.createElementNS(SVG_NS, "g");
    lockG.setAttribute("class", "live-strobe-lock-ring");

    const outerLock = document.createElementNS(SVG_NS, "circle");
    outerLock.setAttribute("cx", String(primary.x));
    outerLock.setAttribute("cy", String(primary.y));
    outerLock.setAttribute("r", "26");
    outerLock.setAttribute("fill", "none");
    outerLock.setAttribute("stroke", strokeColor);
    outerLock.setAttribute("stroke-width", "1.6");
    outerLock.setAttribute("opacity", "0.9");
    lockG.appendChild(outerLock);

    const tickOffsets = [
      [0, -26, 0, -30.5],
      [0, 26, 0, 30.5],
      [-26, 0, -30.5, 0],
      [26, 0, 30.5, 0]
    ];
    for (const [dx1, dy1, dx2, dy2] of tickOffsets) {
      const tick = document.createElementNS(SVG_NS, "line");
      tick.setAttribute("x1", String(primary.x + dx1));
      tick.setAttribute("y1", String(primary.y + dy1));
      tick.setAttribute("x2", String(primary.x + dx2));
      tick.setAttribute("y2", String(primary.y + dy2));
      tick.setAttribute("stroke", strokeColor);
      tick.setAttribute("stroke-width", "1.8");
      tick.setAttribute("stroke-linecap", "round");
      tick.setAttribute("opacity", "0.95");
      lockG.appendChild(tick);
    }
    rootG.appendChild(lockG);
  }

  const actualQ = det.continuousAbsQ - primary.courseAbsQ;
  if (primary.qFromNut > 0 && actualQ >= 0.15 && actualQ <= MAX_NECK_Q + 0.35) {
    const clampedQ = Math.max(0.15, Math.min(MAX_NECK_Q, actualQ));
    const liveAxis = getPhysicalX(clampedQ, nutCoord, neckLengthPx, isVert ? false : isLeftHanded);
    const livePerp = resolveCoursePerp(primary.course, clampedQ);
    const lx = isVert ? (livePerp ?? primary.x) : liveAxis;
    const ly = isVert ? liveAxis : (livePerp ?? primary.y);
    const pxDist = Math.hypot(lx - primary.x, ly - primary.y);

    if (pxDist > 2.2) {
      const guideConnector = document.createElementNS(SVG_NS, "line");
      guideConnector.setAttribute("x1", String(lx));
      guideConnector.setAttribute("y1", String(ly));
      guideConnector.setAttribute("x2", String(primary.x));
      guideConnector.setAttribute("y2", String(primary.y));
      guideConnector.setAttribute("stroke", strokeColor);
      guideConnector.setAttribute("stroke-width", "2");
      guideConnector.setAttribute("stroke-dasharray", "3,2");
      rootG.appendChild(guideConnector);
    }

    const fingerDot = document.createElementNS(SVG_NS, "circle");
    fingerDot.setAttribute("cx", String(lx));
    fingerDot.setAttribute("cy", String(ly));
    fingerDot.setAttribute("r", det.status === "IN_TUNE" ? "4.8" : "5.8");
    fingerDot.setAttribute("fill", strokeColor);
    fingerDot.setAttribute("stroke", "#ffffff");
    fingerDot.setAttribute("stroke-width", "1.6");
    rootG.appendChild(fingerDot);
  }

  const labelText = det.status === "IN_TUNE"
    ? `✓ ${det.noteName} ${signedCents}`
    : (!det.inScale
      ? `${dirArrow} ${det.noteName} (${signedCents})`
      : `${dirArrow} ${signedCents}`);

  const pillX = clampPillX(primary.x);
  const pillY = clampPillY(primary.y - 28);
  appendPillLabel(rootG, pillX, pillY, labelText, strokeColor, strokeColor, badgeBg, 9.5, 7, 19);

  layer.appendChild(rootG);
}

export function finalizeLivePitchLayer(svg, contextSnapshot) {
  if (
    lastNeckRenderContext &&
    (
      lastNeckRenderContext.isVert !== contextSnapshot?.isVert ||
      lastNeckRenderContext.isLeftHanded !== contextSnapshot?.isLeftHanded ||
      lastNeckRenderContext.tuning?.id !== contextSnapshot?.tuning?.id
    )
  ) {
    liveNeckTrail = [];
    lastPrimaryAnchor = null;
  }
  lastNeckRenderContext = contextSnapshot;

  const liveLayer = document.createElementNS(SVG_NS, "g");
  liveLayer.setAttribute("id", "live-pitch-layer");
  liveLayer.setAttribute("pointer-events", "none");
  svg.appendChild(liveLayer);

  if (lastLiveDetection && lastLiveDetection.active) {
    updateLivePitchOverlayOnNeck(lastLiveDetection);
  }
}
