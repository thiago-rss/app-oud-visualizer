// @ts-check
import { t } from "../core/i18n.js";
import { MAX_NECK_Q, getPhysicalX, getPositionBounds } from "../core/modalEngine.js";
import { loadNeckClarityMode } from "../core/neckClarity.js";

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Desenha uma cápsula opaca com borda e texto centralizado para leitura nítida em qualquer fundo.
 */
export function appendPillLabel(parent, cx, cy, text, strokeColor, textColor, bgColor, fontSize = 10, padX = 11, height = 21) {
  const approxWidth = Math.max(44, text.length * (fontSize * 0.61) + padX * 2);
  const x = cx - approxWidth / 2;
  const y = cy - height / 2;

  const shadow = document.createElementNS(SVG_NS, "rect");
  shadow.setAttribute("x", String(x.toFixed(1)));
  shadow.setAttribute("y", String((y + 1.5).toFixed(1)));
  shadow.setAttribute("width", String(approxWidth.toFixed(1)));
  shadow.setAttribute("height", String(height));
  shadow.setAttribute("rx", String(height / 2));
  shadow.setAttribute("fill", "rgba(0, 0, 0, 0.22)");
  parent.appendChild(shadow);

  const rect = document.createElementNS(SVG_NS, "rect");
  rect.setAttribute("x", String(x.toFixed(1)));
  rect.setAttribute("y", String(y.toFixed(1)));
  rect.setAttribute("width", String(approxWidth.toFixed(1)));
  rect.setAttribute("height", String(height));
  rect.setAttribute("rx", String(height / 2));
  rect.setAttribute("fill", bgColor);
  rect.setAttribute("fill-opacity", "0.92");
  rect.setAttribute("stroke", strokeColor);
  rect.setAttribute("stroke-opacity", "0.62");
  rect.setAttribute("stroke-width", "1.05");
  parent.appendChild(rect);

  const innerLine = document.createElementNS(SVG_NS, "rect");
  innerLine.setAttribute("x", String((x + 2.2).toFixed(1)));
  innerLine.setAttribute("y", String((y + 2.2).toFixed(1)));
  innerLine.setAttribute("width", String((approxWidth - 4.4).toFixed(1)));
  innerLine.setAttribute("height", String((height - 4.4).toFixed(1)));
  innerLine.setAttribute("rx", String((height - 4.4) / 2));
  innerLine.setAttribute("fill", "none");
  innerLine.setAttribute("stroke", strokeColor);
  innerLine.setAttribute("stroke-opacity", "0.22");
  innerLine.setAttribute("stroke-width", "0.6");
  parent.appendChild(innerLine);

  const lbl = document.createElementNS(SVG_NS, "text");
  lbl.setAttribute("x", String(cx));
  lbl.setAttribute("y", String((cy + fontSize * 0.34).toFixed(1)));
  lbl.setAttribute("text-anchor", "middle");
  lbl.setAttribute("fill", textColor);
  lbl.setAttribute("font-size", String(fontSize));
  lbl.setAttribute("font-weight", "600");
  lbl.setAttribute("letter-spacing", "0.04em");
  lbl.textContent = text;
  parent.appendChild(lbl);

  return { width: approxWidth, height };
}

/**
 * Desenha as faixas translúcidas de pré-visualização no hover das regiões anatômicas (atrás das notas).
 */
export function renderRegionHoverZones(svg, state, nutCoord, neckLengthPx, edgeStart, edgeEnd, isVert, isLight) {
  if (!state.showPositionsMap) return;

  const hoverGroup = document.createElementNS(SVG_NS, "g");
  hoverGroup.setAttribute("class", "region-hover-layer");
  hoverGroup.setAttribute("pointer-events", "none");

  const defs = [
    { id: "OPEN_FIRST_POS", q1: 0, q2: 8, color: isLight ? "#5c4e3c" : "#e2d9c8" },
    { id: "POS_SECOND", q1: 4, q2: 10, color: isLight ? "#9a6515" : "#d4a84f" },
    { id: "POS_THIRD_BODY", q1: 8, q2: MAX_NECK_Q, color: isLight ? "#6b3f8c" : "#c49be0" }
  ];

  defs.forEach(reg => {
    const c1 = getPhysicalX(reg.q1, nutCoord, neckLengthPx, isVert ? false : state.leftHanded);
    const c2 = getPhysicalX(reg.q2, nutCoord, neckLengthPx, isVert ? false : state.leftHanded);
    const minC = Math.min(c1, c2) - 14;
    const span = Math.abs(c2 - c1) + 28;

    const rect = document.createElementNS(SVG_NS, "rect");
    rect.setAttribute("id", `hover-zone-${reg.id}`);
    rect.setAttribute("class", "region-hover-zone");
    if (isVert) {
      rect.setAttribute("x", String(edgeStart - 15));
      rect.setAttribute("y", String(minC));
      rect.setAttribute("width", String((edgeEnd - edgeStart) + 30));
      rect.setAttribute("height", String(span));
    } else {
      rect.setAttribute("x", String(minC));
      rect.setAttribute("y", String(edgeStart + 4));
      rect.setAttribute("width", String(span));
      rect.setAttribute("height", String((edgeEnd - edgeStart) - 8));
    }
    rect.setAttribute("rx", "8");
    rect.setAttribute("fill", reg.color);
    rect.setAttribute("fill-opacity", "0");
    rect.setAttribute("stroke", reg.color);
    rect.setAttribute("stroke-opacity", "0");
    rect.setAttribute("stroke-width", "1.6");
    rect.setAttribute("stroke-dasharray", "4,3");
    hoverGroup.appendChild(rect);
  });

  svg.appendChild(hoverGroup);
}

/**
 * Desenha os Colchetes de Região Anatômica interativos (I, II, III com toggle, hover e botão ▶),
 * a linha divisória da Junta do Corpo (10q) e o indicador do Polegar (Ibham).
 */
export function renderPositionRegionsOverlay(svg, state, nutCoord, neckLengthPx, edgeStart, edgeEnd, isVert, isLight, interactions) {
  if (!state.showPositionsMap) return;

  const g = document.createElementNS(SVG_NS, "g");
  g.setAttribute("class", "region-overlay");

  const isEn = state.lang !== "pt";
  const posBounds = getPositionBounds(state.shapeMode, state.boxAnchorQ);
  const pillBg = isLight ? "#fcfaf6" : "#17120f";

  const regions = [
    {
      id: "OPEN_FIRST_POS",
      q1: 1,
      q2: 7,
      color: isLight ? "#5c4e3c" : "#e2d9c8",
      activeFill: isLight ? "#f0e7d8" : "#2a231d",
      labelHoriz: t(state.lang, "pos1Horiz"),
      labelVert: t(state.lang, "pos1Vert")
    },
    {
      id: "POS_SECOND",
      q1: 4,
      q2: 10,
      color: isLight ? "#9a6515" : "#d4a84f",
      activeFill: isLight ? "#fbf2de" : "#2d2111",
      labelHoriz: t(state.lang, "pos2Horiz"),
      labelVert: t(state.lang, "pos2Vert")
    },
    {
      id: "POS_THIRD_BODY",
      q1: 9,
      q2: 16,
      color: isLight ? "#6b3f8c" : "#c49be0",
      activeFill: isLight ? "#f4eafb" : "#281933",
      labelHoriz: t(state.lang, "pos3Horiz"),
      labelVert: t(state.lang, "pos3Vert")
    }
  ];

  // Linha divisória da Junta do Corpo (10q)
  const jointCoord = getPhysicalX(10, nutCoord, neckLengthPx, isVert ? false : state.leftHanded);
  const jointLine = document.createElementNS(SVG_NS, "line");
  jointLine.setAttribute("pointer-events", "none");
  if (isVert) {
    jointLine.setAttribute("x1", String(edgeStart - 16));
    jointLine.setAttribute("y1", String(jointCoord));
    jointLine.setAttribute("x2", String(edgeEnd + 22));
    jointLine.setAttribute("y2", String(jointCoord));
  } else {
    jointLine.setAttribute("x1", String(jointCoord));
    jointLine.setAttribute("y1", String(edgeStart - 18));
    jointLine.setAttribute("x2", String(jointCoord));
    jointLine.setAttribute("y2", String(edgeEnd + 16));
  }
  jointLine.setAttribute("stroke", isLight ? "#8f5e1c" : "#d4a84f");
  jointLine.setAttribute("stroke-width", "1");
  jointLine.setAttribute("stroke-dasharray", "2.5,4");
  jointLine.setAttribute("opacity", "0.52");
  g.appendChild(jointLine);

  const toggleHoverZone = (regionId, visible) => {
    const zone = svg.querySelector(`#hover-zone-${regionId}`);
    if (!zone) return;
    zone.setAttribute("fill-opacity", visible ? "0.14" : "0");
    zone.setAttribute("stroke-opacity", visible ? "0.68" : "0");
  };

  regions.forEach((reg, idx) => {
    const isFocusedRegion = state.shapeMode === reg.id;
    const isPlayingThisRegion = interactions?.playingRegionId === reg.id;
    const c1 = getPhysicalX(reg.q1, nutCoord, neckLengthPx, isVert ? false : state.leftHanded);
    const c2 = getPhysicalX(reg.q2, nutCoord, neckLengthPx, isVert ? false : state.leftHanded);
    const minC = Math.min(c1, c2);
    const maxC = Math.max(c1, c2);
    const midC = (minC + maxC) / 2;

    const regGroup = document.createElementNS(SVG_NS, "g");
    regGroup.setAttribute("class", `region-pill-btn ${isFocusedRegion ? "is-active-region" : ""}`);

    const pillTitle = document.createElementNS(SVG_NS, "title");
    pillTitle.textContent = isFocusedRegion
      ? (isEn ? "Click to return to Full Fingerboard" : "Clique para voltar ao Espelho Completo")
      : (isEn ? "Click to isolate this anatomical position" : "Clique para isolar esta posição anatômica");
    regGroup.appendChild(pillTitle);

    let playBtnX = 0;
    let playBtnY = 0;

    if (isVert) {
      const railX = idx === 1 ? edgeEnd + 44 : edgeEnd + 32;
      const bracket = document.createElementNS(SVG_NS, "path");
      bracket.setAttribute("pointer-events", "none");
      bracket.setAttribute(
        "d",
        `M ${railX - 6},${minC} L ${railX},${minC} L ${railX},${maxC} L ${railX - 6},${maxC}`
      );
      bracket.setAttribute("fill", "none");
      bracket.setAttribute("stroke", reg.color);
      bracket.setAttribute("stroke-width", isFocusedRegion ? "2.6" : "1.6");
      bracket.setAttribute("opacity", isFocusedRegion ? "1" : "0.78");
      regGroup.appendChild(bracket);

      const pillY = idx === 0
        ? minC + (maxC - minC) * 0.28
        : (idx === 1 ? minC + (maxC - minC) * 0.66 : midC);
      const pillCenterX = isFocusedRegion ? edgeEnd + 86 : edgeEnd + 92;

      const connector = document.createElementNS(SVG_NS, "line");
      connector.setAttribute("pointer-events", "none");
      connector.setAttribute("x1", String(railX));
      connector.setAttribute("y1", String(pillY));
      connector.setAttribute("x2", String(pillCenterX - 36));
      connector.setAttribute("y2", String(pillY));
      connector.setAttribute("stroke", reg.color);
      connector.setAttribute("stroke-width", isFocusedRegion ? "1.8" : "1.3");
      connector.setAttribute("opacity", "0.88");
      regGroup.appendChild(connector);

      const metrics = appendPillLabel(
        regGroup,
        pillCenterX,
        pillY,
        reg.labelVert,
        reg.color,
        reg.color,
        isFocusedRegion ? reg.activeFill : pillBg,
        isFocusedRegion ? 10.2 : 9.6,
        7,
        22
      );

      playBtnX = Math.min(446, pillCenterX + metrics.width / 2 + 11);
      playBtnY = pillY;
    } else {
      const railY = idx === 1 ? 52 : 24;
      const bracket = document.createElementNS(SVG_NS, "path");
      bracket.setAttribute("pointer-events", "none");
      bracket.setAttribute(
        "d",
        `M ${minC},${railY + 7} L ${minC},${railY} L ${maxC},${railY} L ${maxC},${railY + 7}`
      );
      bracket.setAttribute("fill", "none");
      bracket.setAttribute("stroke", reg.color);
      bracket.setAttribute("stroke-width", isFocusedRegion ? "2.6" : "1.6");
      bracket.setAttribute("opacity", isFocusedRegion ? "1" : "0.82");
      regGroup.appendChild(bracket);

      const pillShiftX = isFocusedRegion ? -9 : 0;
      const pillCenterX = midC + pillShiftX;

      const metrics = appendPillLabel(
        regGroup,
        pillCenterX,
        railY,
        reg.labelHoriz,
        reg.color,
        reg.color,
        isFocusedRegion ? reg.activeFill : pillBg,
        isFocusedRegion ? 10.5 : 9.8,
        9,
        21
      );

      playBtnX = pillCenterX + metrics.width / 2 + 12;
      playBtnY = railY;
    }

    regGroup.addEventListener("mouseenter", () => toggleHoverZone(reg.id, true));
    regGroup.addEventListener("mouseleave", () => toggleHoverZone(reg.id, false));
    regGroup.addEventListener("click", (ev) => {
      ev.stopPropagation();
      interactions?.onToggleRegion?.(reg.id);
    });

    g.appendChild(regGroup);

    if (isFocusedRegion) {
      const playG = document.createElementNS(SVG_NS, "g");
      playG.setAttribute("class", "region-play-btn");

      const pTitle = document.createElementNS(SVG_NS, "title");
      pTitle.textContent = isPlayingThisRegion
        ? (isEn ? "Stop region playback" : "Parar audição da região")
        : (isEn ? "Play notes inside this position" : "Ouvir notas desta posição");
      playG.appendChild(pTitle);

      const pCircle = document.createElementNS(SVG_NS, "circle");
      pCircle.setAttribute("cx", String(playBtnX));
      pCircle.setAttribute("cy", String(playBtnY));
      pCircle.setAttribute("r", "10");
      pCircle.setAttribute("fill", isPlayingThisRegion ? (isLight ? "#6b3f8c" : "#8755ab") : (isLight ? "#8f5e1c" : "#c99a49"));
      pCircle.setAttribute("stroke", isLight ? "#fcfaf6" : "#17120f");
      pCircle.setAttribute("stroke-width", "1.6");
      playG.appendChild(pCircle);

      if (isPlayingThisRegion) {
        const stopSq = document.createElementNS(SVG_NS, "rect");
        stopSq.setAttribute("x", String(playBtnX - 3.4));
        stopSq.setAttribute("y", String(playBtnY - 3.4));
        stopSq.setAttribute("width", "6.8");
        stopSq.setAttribute("height", "6.8");
        stopSq.setAttribute("rx", "1");
        stopSq.setAttribute("fill", "#ffffff");
        playG.appendChild(stopSq);
      } else {
        const playTri = document.createElementNS(SVG_NS, "polygon");
        playTri.setAttribute(
          "points",
          `${playBtnX - 2.6},${playBtnY - 4.2} ${playBtnX + 4.4},${playBtnY} ${playBtnX - 2.6},${playBtnY + 4.2}`
        );
        playTri.setAttribute("fill", isLight ? "#ffffff" : "#16100a");
        playG.appendChild(playTri);
      }

      playG.addEventListener("click", (ev) => {
        ev.stopPropagation();
        interactions?.onPlayRegion?.(reg.id);
      });

      g.appendChild(playG);
    }
  });

  if (state.shapeMode !== "FULL_NECK") {
    const thumbCoord = getPhysicalX(posBounds.thumbQ, nutCoord, neckLengthPx, isVert ? false : state.leftHanded);
    const thumbColor = isLight ? "#6b3f8c" : "#c49be0";
    const thumbText = `▲ ${t(state.lang, "thumbWord")} (${posBounds.thumbQ}q)`;

    const thumbG = document.createElementNS(SVG_NS, "g");
    thumbG.setAttribute("pointer-events", "none");

    if (isVert) {
      const tx = edgeStart - 22;
      const poly = document.createElementNS(SVG_NS, "polygon");
      poly.setAttribute("points", `${tx - 5},${thumbCoord - 5.5} ${tx + 5},${thumbCoord} ${tx - 5},${thumbCoord + 5.5}`);
      poly.setAttribute("fill", thumbColor);
      thumbG.appendChild(poly);

      appendPillLabel(
        thumbG,
        edgeEnd + 92,
        166,
        isEn ? `▶ Thumb ${posBounds.thumbQ}q` : `▶ Polegar ${posBounds.thumbQ}q`,
        thumbColor,
        thumbColor,
        pillBg,
        9.6,
        7,
        20
      );
    } else {
      appendPillLabel(
        thumbG,
        thumbCoord,
        edgeEnd + 54,
        thumbText,
        thumbColor,
        thumbColor,
        pillBg,
        10,
        9,
        20
      );
    }

    g.appendChild(thumbG);
  }

  svg.appendChild(g);
}

/**
 * Renderiza a visualização vetorial da transição de mão (SHIFT) ou ponte de uníssono (UNISON).
 */
export function renderHandShiftOverlay(svg, state, shiftOverlay, coordLookup, nutCoord, neckLengthPx, edgeStart, edgeEnd, isVert, isLight) {
  if (!shiftOverlay) return;

  const overlayG = document.createElementNS(SVG_NS, "g");
  overlayG.setAttribute("class", "region-overlay shift-vector-overlay");
  overlayG.setAttribute("pointer-events", "none");

  const isEn = state.lang !== "pt";
  const plumStroke = isLight ? "#6b3f8c" : "#c49be0";
  const pillBg = isLight ? "#fcfaf6" : "#1a1220";

  if (shiftOverlay.type === "UNISON") {
    const pFrom = coordLookup.get(`${shiftOverlay.fromCourse}:${shiftOverlay.fromQ}`);
    const pTo = coordLookup.get(`${shiftOverlay.toCourse}:${shiftOverlay.toQ}`);
    if (!pFrom || !pTo) return;

    const midX = (pFrom.x + pTo.x) / 2;
    const midY = (pFrom.y + pTo.y) / 2;
    const dx = pTo.x - pFrom.x;
    const dy = pTo.y - pFrom.y;
    const dist = Math.hypot(dx, dy) || 1;
    const curveLift = isVert ? -32 : -28;
    const ctrlX = midX - (dy / dist) * curveLift;
    const ctrlY = midY + (dx / dist) * curveLift;

    const arc = document.createElementNS(SVG_NS, "path");
    arc.setAttribute(
      "d",
      `M ${pFrom.x.toFixed(1)},${pFrom.y.toFixed(1)} Q ${ctrlX.toFixed(1)},${ctrlY.toFixed(1)} ${pTo.x.toFixed(1)},${pTo.y.toFixed(1)}`
    );
    arc.setAttribute("fill", "none");
    arc.setAttribute("stroke", plumStroke);
    arc.setAttribute("stroke-width", "3");
    arc.setAttribute("stroke-dasharray", "6,3");
    arc.setAttribute("marker-end", "url(#sayrArrowActive)");
    overlayG.appendChild(arc);

    [pFrom, pTo].forEach(pt => {
      const ring = document.createElementNS(SVG_NS, "circle");
      ring.setAttribute("cx", String(pt.x));
      ring.setAttribute("cy", String(pt.y));
      ring.setAttribute("r", "19.5");
      ring.setAttribute("fill", "rgba(196, 155, 224, 0.22)");
      ring.setAttribute("stroke", plumStroke);
      ring.setAttribute("stroke-width", "2.4");
      overlayG.appendChild(ring);
    });

    const lblX = (pFrom.x + 2 * ctrlX + pTo.x) / 4;
    const lblY = (pFrom.y + 2 * ctrlY + pTo.y) / 4;
    const txt = isEn
      ? `Unison = ${shiftOverlay.toCourse}th Open`
      : `Uníssono = ${shiftOverlay.toCourse}ª Solta`;
    appendPillLabel(overlayG, lblX, lblY, txt, plumStroke, plumStroke, pillBg, 9.6, 8, 20);

    svg.appendChild(overlayG);
    return;
  }

  if (shiftOverlay.type === "SHIFT") {
    const cFrom = getPhysicalX(shiftOverlay.fromThumbQ, nutCoord, neckLengthPx, isVert ? false : state.leftHanded);
    const cTo = getPhysicalX(shiftOverlay.toThumbQ, nutCoord, neckLengthPx, isVert ? false : state.leftHanded);
    const midC = (cFrom + cTo) / 2;

    if (isVert) {
      const railX = edgeStart - 24;
      const ctrlX = railX - 24;
      const arc = document.createElementNS(SVG_NS, "path");
      arc.setAttribute(
        "d",
        `M ${railX},${cFrom.toFixed(1)} Q ${ctrlX},${midC.toFixed(1)} ${railX},${cTo.toFixed(1)}`
      );
      arc.setAttribute("fill", "none");
      arc.setAttribute("stroke", plumStroke);
      arc.setAttribute("stroke-width", "2.8");
      arc.setAttribute("marker-end", "url(#sayrArrowActive)");
      overlayG.appendChild(arc);

      appendPillLabel(
        overlayG,
        edgeEnd + 92,
        136,
        shiftOverlay.badgeText,
        plumStroke,
        plumStroke,
        pillBg,
        9.4,
        7,
        20
      );
    } else {
      const baseY = edgeEnd + 36;
      const ctrlY = baseY + 18;
      const arc = document.createElementNS(SVG_NS, "path");
      arc.setAttribute(
        "d",
        `M ${cFrom.toFixed(1)},${baseY} Q ${midC.toFixed(1)},${ctrlY} ${cTo.toFixed(1)},${baseY}`
      );
      arc.setAttribute("fill", "none");
      arc.setAttribute("stroke", plumStroke);
      arc.setAttribute("stroke-width", "2.8");
      arc.setAttribute("marker-end", "url(#sayrArrowActive)");
      overlayG.appendChild(arc);

      const pivotPt = coordLookup.get(`${shiftOverlay.course}:${shiftOverlay.pivotQ}`);
      if (pivotPt) {
        const pRing = document.createElementNS(SVG_NS, "circle");
        pRing.setAttribute("cx", String(pivotPt.x));
        pRing.setAttribute("cy", String(pivotPt.y));
        pRing.setAttribute("r", "20");
        pRing.setAttribute("fill", "rgba(196, 155, 224, 0.22)");
        pRing.setAttribute("stroke", plumStroke);
        pRing.setAttribute("stroke-width", "2.4");
        overlayG.appendChild(pRing);

        appendPillLabel(
          overlayG,
          pivotPt.x,
          pivotPt.y - 28,
          shiftOverlay.badgeText,
          plumStroke,
          plumStroke,
          pillBg,
          9.6,
          8,
          20
        );
      }
    }

    svg.appendChild(overlayG);
  }
}

export function renderConnectedVectorTrail(svg, orderedPoints, highlightedStepIdx, baseColor = "#e2b963") {
  const _saClarity = (typeof document !== "undefined" && document.body?.getAttribute("data-neck-clarity")) || loadNeckClarityMode();
  if (_saClarity === "FREE" && (highlightedStepIdx === undefined || highlightedStepIdx < 0)) return;
  if (orderedPoints.length < 2) return;

  const trailGroup = document.createElementNS(SVG_NS, "g");
  trailGroup.setAttribute("pointer-events", "none");

  for (let i = 0; i < orderedPoints.length - 1; i++) {
    const p1 = orderedPoints[i];
    const p2 = orderedPoints[i + 1];
    if (p1.x === p2.x && p1.y === p2.y) continue;

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2;

    const normOffset = (i % 2 === 0 ? -1 : 1) * 14;
    const dist = Math.hypot(dx, dy) || 1;
    const ctrlX = midX - (dy / dist) * normOffset;
    const ctrlY = midY + (dx / dist) * normOffset;

    const isCurrentSegment = highlightedStepIdx === i || highlightedStepIdx === i + 1;

    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", `M ${p1.x.toFixed(1)},${p1.y.toFixed(1)} Q ${ctrlX.toFixed(1)},${ctrlY.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", isCurrentSegment ? "#c49be0" : baseColor);
    path.setAttribute("stroke-width", isCurrentSegment ? "3.2" : "2.2");
    path.setAttribute("stroke-opacity", isCurrentSegment ? "0.98" : "0.84");
    path.setAttribute("marker-end", isCurrentSegment ? "url(#sayrArrowActive)" : "url(#sayrArrow)");
    trailGroup.appendChild(path);
  }

  orderedPoints.forEach((pt, idx) => {
    const isHighlighted = highlightedStepIdx === pt.stepIdx;
    const badgeX = pt.x + 12;
    const badgeY = pt.y - 12;

    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("cx", String(badgeX));
    circle.setAttribute("cy", String(badgeY));
    circle.setAttribute("r", isHighlighted ? "9.5" : "7.5");
    circle.setAttribute("fill", isHighlighted ? "#7e4ca3" : "#17120f");
    circle.setAttribute("stroke", isHighlighted ? "#f5ebfc" : baseColor);
    circle.setAttribute("stroke-width", "1.4");
    trailGroup.appendChild(circle);

    const num = document.createElementNS(SVG_NS, "text");
    num.setAttribute("x", String(badgeX));
    num.setAttribute("y", String(badgeY + 2.8));
    num.setAttribute("text-anchor", "middle");
    num.setAttribute("fill", isHighlighted ? "#ffffff" : baseColor);
    num.setAttribute("font-size", "8.2");
    num.setAttribute("font-weight", "800");
    num.textContent = String(idx + 1);
    trailGroup.appendChild(num);
  });

  svg.appendChild(trailGroup);
}

export function renderSayrMelodicPaths(svg, visibleActiveNodes, sayrSteps, highlightedStepIdx) {
  const _saClarity = (typeof document !== "undefined" && document.body?.getAttribute("data-neck-clarity")) || loadNeckClarityMode();
  if (_saClarity === "FREE" && (highlightedStepIdx === undefined || highlightedStepIdx < 0)) return;
  if (!visibleActiveNodes.length || !sayrSteps || !sayrSteps.length) return;

  /** @type {{ x: number, y: number, absQ: number, stepIdx: number }[]} */
  const resolvedPathNodes = [];
  /** @type {number | null} */
  let prevAbsQ = null;

  sayrSteps.forEach((step, stepIdx) => {
    const targetModQ = ((step.interval_q % 24) + 24) % 24;
    const candidates = visibleActiveNodes.filter(n => n.modOffsetQ === targetModQ);
    if (!candidates.length) return;

    let chosen = candidates[0];
    if (prevAbsQ !== null) {
      const expectedDelta = step.interval_q - (sayrSteps[stepIdx - 1]?.interval_q ?? 0);
      const idealTargetAbsQ = prevAbsQ + expectedDelta;
      candidates.sort((a, b) => Math.abs(a.absQ - idealTargetAbsQ) - Math.abs(b.absQ - idealTargetAbsQ));
      chosen = candidates[0];
    } else {
      candidates.sort((a, b) => a.absQ - b.absQ);
      chosen = candidates[0];
    }

    prevAbsQ = chosen.absQ;
    resolvedPathNodes.push({ x: chosen.x, y: chosen.y, absQ: chosen.absQ, stepIdx });
  });

  renderConnectedVectorTrail(svg, resolvedPathNodes, highlightedStepIdx, "#e2b963");
}
