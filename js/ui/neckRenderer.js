// @ts-check
import { t } from "../core/i18n.js";
import { DB, PITCH_CLASSES_24, TRADITION_PALETTES } from "../core/database.js";
import {
  MAX_NECK_Q,
  getPhysicalX,
  getPositionBounds,
  getActiveStructure,
  evaluateShapeAndFinger,
  evaluateShiftPivot,
  selectBestChordVoicingPerCourse
} from "../core/modalEngine.js";
import { playPluckedNote } from "../audio/synthEngine.js";
import { computeJewelVisualTier, loadNeckClarityMode } from "../core/neckClarity.js";
import { getActiveStudioTheme } from "../core/themes.js";
import {
  resolveEffectiveArtisticForm,
  computeArtisticCourseTuner,
  appendArtisticStringSocket,
  renderArtisticTuningNode,
  renderArtisticSoundboard,
  renderArtisticAcousticFocal,
  renderArtisticNeckDress
} from "./artisticFormRenderer.js";
import {
  PEGBOX_STYLES,
  getPegboxSchoolProfile,
  evalTaperedCheekHalfW,
  createOctagramStarPath,
  appendSculptedPeg,
  appendCourseCartouche,
  appendIntegratedPegShaft,
  appendPegStringCoil,
  renderVerticalPegboxBody,
  renderHorizontalPegboxBody
} from "./pegboxRenderer.js";
import {
  updateZahfaContext,
  bindZahfaSlideController,
  isRecentZahfaDrag
} from "./zahfaController.js";
import {
  renderRegionHoverZones,
  renderPositionRegionsOverlay,
  renderHandShiftOverlay,
  renderConnectedVectorTrail,
  renderSayrMelodicPaths
} from "./neckOverlaysRenderer.js";
import {
  clearLivePitchOverlayOnNeck,
  updateLivePitchOverlayOnNeck,
  finalizeLivePitchLayer
} from "./neckLivePitchOverlay.js";

import { setSafeHtml } from '../core/safeDom.js';
export { clearLivePitchOverlayOnNeck, updateLivePitchOverlayOnNeck };

const SVG_NS = "http://www.w3.org/2000/svg";

/** @type {WeakMap<Element, any>} */
const neckNodePayloads = new WeakMap();
/** @type {WeakSet<Element>} */
const boundNeckSvgs = new WeakSet();

/**
 * Registra delegação única de click/dblclick no SVG raiz do braço, evitando
 * criar e destruir centenas de listeners individuais a cada redesenho.
 * @param {Element | null | undefined} hostEl
 */
function ensureNeckDelegationBound(hostEl) {
  if (!hostEl) return;
  const svgRoot = /** @type {any} */ (hostEl).ownerSVGElement || hostEl;
  if (!svgRoot || boundNeckSvgs.has(svgRoot)) return;
  boundNeckSvgs.add(svgRoot);

  svgRoot.addEventListener("click", (ev) => {
    const target = /** @type {Element | null} */ (ev.target);
    const node = target?.closest?.(".note-node");
    if (!node) return;
    const payload = neckNodePayloads.get(node);
    if (!payload) return;
    if (isRecentZahfaDrag(260)) {
      ev.preventDefault();
      ev.stopPropagation();
      return;
    }
    if (payload.isFree) ev.stopPropagation();
    playPluckedNote(payload.freq, 1.35);
    if (payload.a11yNoteLabel && typeof document !== "undefined") {
      const liveEl = document.getElementById("oud-a11y-announcer");
      if (liveEl) liveEl.textContent = payload.a11yNoteLabel;
    }
    if (payload.onNeckJewelSelect) {
      payload.onNeckJewelSelect({
        absQ: payload.absQ,
        pitchClassQ: payload.pitchClassQ,
        qFromNut: payload.qFromNut,
        course: payload.course,
        finger: payload.finger,
        freq: payload.freq,
        makeRoot: Boolean(/** @type {MouseEvent} */ (ev).shiftKey)
      });
    }
  });

  svgRoot.addEventListener("dblclick", (ev) => {
    const target = /** @type {Element | null} */ (ev.target);
    const node = target?.closest?.(".note-node");
    if (!node) return;
    const payload = neckNodePayloads.get(node);
    if (!payload) return;
    ev.preventDefault();
    ev.stopPropagation();
    playPluckedNote(payload.freq, 1.5);
    if (payload.onNeckJewelSelect) {
      payload.onNeckJewelSelect({
        absQ: payload.absQ,
        pitchClassQ: payload.pitchClassQ,
        qFromNut: payload.qFromNut,
        course: payload.course,
        finger: payload.finger,
        freq: payload.freq,
        makeRoot: true
      });
    }
  });
}

/** @type {{ selectedPitch: any, onNeckJewelSelect: any, labelMode: string, highlightedStep: number }} */
let lastFreeExploreMeta = { selectedPitch: null, onNeckJewelSelect: null, labelMode: "NOTE_NAME", highlightedStep: -1 };

function appendNoteJewel(
  svg,
  nx,
  ny,
  qFromNut,
  absQ,
  pitchClassQ,
  courseNumber,
  fingerLabel,
  isRoot,
  isGhammaz,
  isMicroNote,
  isSelectedActiveNote,
  isPlaybackStepHit,
  pivotInfo,
  showPositionsMap,
  isLight,
  isEn,
  displayText,
  labelMode,
  noteFreq,
  palette,
  selectedPitch,
  onNeckJewelSelect,
  onPivotAction
) {
  const clarityMode =
    (typeof document !== "undefined" && document.body?.getAttribute("data-neck-clarity")) ||
    loadNeckClarityMode();

  const isExactStaffMatch = (selectedPitch !== null && selectedPitch.absQ === absQ) || isPlaybackStepHit;
  const isOctaveStaffMatch = selectedPitch !== null && !isExactStaffMatch && selectedPitch.pitchClassQ === pitchClassQ;
  const forceShow = Boolean(isExactStaffMatch || isPlaybackStepHit);

  const tierInfo = computeJewelVisualTier({
    isRoot,
    isGhammaz,
    isMicrotone: isMicroNote,
    inBox: isSelectedActiveNote,
    qFromNut,
    clarityMode
  });

  const isFreeMode = clarityMode === "FREE";

  // Modo Livre ("FREE"): sem viés de Maqam — todas as notas 24-TET ficam clicáveis em #free-chromatic-layer
  if (isFreeMode && !isPlaybackStepHit) {
    return;
  }

  // Em "1ª Oitava" (acima de q=12), oculta notas agudas preservando playback/inspeção
  if (!isFreeMode && !tierInfo.visible && !forceShow) {
    return;
  }

  ensureNeckDelegationBound(svg);
  const group = document.createElementNS(SVG_NS, "g");
  group.setAttribute("class", "note-node");
  group.setAttribute("data-jewel-tier", String(tierInfo.tier));
  group.setAttribute("data-jewel-q", String(qFromNut));
  group.setAttribute("data-jewel-ghost", tierInfo.isGhost && !forceShow ? "1" : "0");
  group.setAttribute("data-pcq", String(pitchClassQ));
  group.setAttribute("data-absq", String(absQ));
  group.setAttribute("data-course", String(courseNumber));
  group.setAttribute("data-q", String(qFromNut));
  group.setAttribute("data-nx", String(nx));
  group.setAttribute("data-ny", String(ny));
  group.setAttribute("data-freq", String(noteFreq));
  group.setAttribute("data-micro", isMicroNote ? "1" : "0");
  group.setAttribute("role", "button");
  const roleDesc = isRoot
    ? (isEn ? "Root Note" : "Nota Base")
    : (isGhammaz
      ? t(document.body?.dataset?.lang || (isEn ? "en" : "pt"), "roleGhammaz")
      : (isMicroNote ? t(document.body?.dataset?.lang || (isEn ? "en" : "pt"), "roleMicro") : t(document.body?.dataset?.lang || (isEn ? "en" : "pt"), "roleScale")));
  const _nLang = document.body?.dataset?.lang || (isEn ? "en" : "pt");
  const a11yNoteLabel = `${displayText} · ${roleDesc} · ${t(_nLang, `courseOrd${courseNumber}`)} ${t(_nLang, "courseWord")}`;
  group.setAttribute("aria-label", a11yNoteLabel);

  neckNodePayloads.set(group, {
    isFree: false,
    absQ,
    pitchClassQ,
    qFromNut,
    course: courseNumber,
    finger: fingerLabel,
    freq: noteFreq,
    a11yNoteLabel,
    onNeckJewelSelect
  });

  // Pontos-fantasma mínimos fora da posição ativa (conceito String Atlas v8.9)
  if ((tierInfo.isGhost || !isSelectedActiveNote) && !forceShow) {
    const ghostR = Math.max(3.1, (tierInfo.radius || 4.0) * 0.88);
    const ghostFill = isRoot
      ? "rgba(235, 118, 108, 0.46)"
      : (isGhammaz ? "rgba(238, 196, 102, 0.44)" : (isMicroNote ? "rgba(204, 166, 232, 0.44)" : "rgba(232, 223, 206, 0.24)"));
    const ghostStroke = isRoot
      ? "rgba(245, 222, 179, 0.48)"
      : (isMicroNote ? "rgba(224, 192, 248, 0.40)" : "rgba(232, 223, 206, 0.24)");

    const hitArea = document.createElementNS(SVG_NS, "circle");
    hitArea.setAttribute("cx", String(nx));
    hitArea.setAttribute("cy", String(ny));
    hitArea.setAttribute("r", "11");
    hitArea.setAttribute("fill", "transparent");
    group.appendChild(hitArea);

    const ghostDot = document.createElementNS(SVG_NS, "circle");
    ghostDot.setAttribute("cx", String(nx));
    ghostDot.setAttribute("cy", String(ny));
    ghostDot.setAttribute("r", String(ghostR));
    ghostDot.setAttribute("fill", ghostFill);
    ghostDot.setAttribute("stroke", ghostStroke);
    ghostDot.setAttribute("stroke-width", "1");
    group.appendChild(ghostDot);

    if (isOctaveStaffMatch) {
      const octRing = document.createElementNS(SVG_NS, "circle");
      octRing.setAttribute("cx", String(nx));
      octRing.setAttribute("cy", String(ny));
      octRing.setAttribute("r", String((ghostR + 4.5).toFixed(1)));
      octRing.setAttribute("fill", "none");
      octRing.setAttribute("stroke", "#d4a84f");
      octRing.setAttribute("stroke-width", "1.4");
      octRing.setAttribute("stroke-dasharray", "2,2");
      group.appendChild(octRing);
    }

    svg.appendChild(group);
    return;
  }

  const effectiveTier = tierInfo.tier > 0
    ? tierInfo
    : computeJewelVisualTier({
        isRoot,
        isGhammaz,
        isMicrotone: isMicroNote,
        inBox: true,
        qFromNut,
        clarityMode: "FULL_NECK"
      });

  const baseR = effectiveTier.radius || (isRoot ? 13.0 : (isGhammaz || isMicroNote ? 10.9 : 9.2));

  let fillGrad = "url(#fixedGem)";
  let strokeColor = "#93b4db";
  if (isRoot) {
    fillGrad = "url(#rootGem)";
    strokeColor = "#f5deb3";
  } else if (isGhammaz) {
    fillGrad = "url(#ghammazGem)";
    strokeColor = "#fde68a";
  } else if (isMicroNote) {
    fillGrad = "url(#microGem)";
    strokeColor = "#e9d5ff";
  }

  let nodeOpacity = "1.0";
  if (selectedPitch !== null && isSelectedActiveNote) {
    nodeOpacity = (isExactStaffMatch || isOctaveStaffMatch) ? "1.0" : "0.34";
  }
  group.setAttribute("opacity", nodeOpacity);

  if (showPositionsMap && isSelectedActiveNote && pivotInfo && pivotInfo.isPivot) {
    const isUnisonBridge = pivotInfo.type === "UNISON_BRIDGE";
    const pivotRing = document.createElementNS(SVG_NS, "circle");
    pivotRing.setAttribute("cx", String(nx));
    pivotRing.setAttribute("cy", String(ny));
    pivotRing.setAttribute("r", String((baseR + 3.4).toFixed(1)));
    pivotRing.setAttribute("fill", isUnisonBridge ? "rgba(196, 155, 224, 0.16)" : "rgba(212, 168, 79, 0.14)");
    pivotRing.setAttribute("stroke", isUnisonBridge ? "#c49be0" : "#d4a84f");
    pivotRing.setAttribute("stroke-width", "1.5");
    pivotRing.setAttribute("stroke-dasharray", isUnisonBridge ? "4,2" : "2,2");
    group.appendChild(pivotRing);
  }

  if (isExactStaffMatch || isOctaveStaffMatch) {
    const halo = document.createElementNS(SVG_NS, "circle");
    halo.setAttribute("cx", String(nx));
    halo.setAttribute("cy", String(ny));
    halo.setAttribute("r", String((baseR + (isExactStaffMatch ? 6.2 : 4.5)).toFixed(1)));
    halo.setAttribute("fill", isExactStaffMatch ? "rgba(196, 155, 224, 0.28)" : "rgba(212, 168, 79, 0.14)");
    halo.setAttribute("stroke", isExactStaffMatch ? (isLight ? "#6b3f8c" : "#c49be0") : "#d4a84f");
    halo.setAttribute("stroke-width", isExactStaffMatch ? "2.4" : "1.7");
    if (isOctaveStaffMatch) halo.setAttribute("stroke-dasharray", "3,2");
    group.appendChild(halo);
  }

  if (qFromNut === 0 && isSelectedActiveNote) {
    const openHalo = document.createElementNS(SVG_NS, "circle");
    openHalo.setAttribute("cx", String(nx));
    openHalo.setAttribute("cy", String(ny));
    openHalo.setAttribute("r", String((baseR + 2.8).toFixed(1)));
    openHalo.setAttribute("fill", "none");
    openHalo.setAttribute("stroke", "#e2d9c8");
    openHalo.setAttribute("stroke-width", "1.05");
    openHalo.setAttribute("stroke-dasharray", "2,2");
    openHalo.setAttribute("opacity", "0.72");
    group.appendChild(openHalo);
  }

  const isColorblindMode = typeof document !== "undefined" && document.body?.dataset?.colorblind === "1";

  // --- Hierarquia Gráfica em 3 Camadas (com diferenciação geométrica no modo Daltonismo) ---
  if (isColorblindMode && isRoot) {
    // ■ Quadrado arredondado de alto contraste (Okabe-Ito Vermilion) para Nota Base
    const side = Number((baseR * 1.92).toFixed(2));
    const sq = document.createElementNS(SVG_NS, "rect");
    sq.setAttribute("x", String(Number((nx - side / 2).toFixed(2))));
    sq.setAttribute("y", String(Number((ny - side / 2).toFixed(2))));
    sq.setAttribute("width", String(side));
    sq.setAttribute("height", String(side));
    sq.setAttribute("rx", "3.6");
    sq.setAttribute("fill", "#d55e00");
    sq.setAttribute("stroke", "#ffffff");
    sq.setAttribute("stroke-width", isExactStaffMatch ? "2.8" : "2.2");
    group.appendChild(sq);
  } else if (isColorblindMode && isGhammaz && !isMicroNote) {
    // ◆ Losango (Diamante) em Âmbar Okabe-Ito para Nota de Apoio (Ghammaz)
    const dR = Number((baseR * 1.24).toFixed(2));
    const diamond = document.createElementNS(SVG_NS, "polygon");
    diamond.setAttribute("points", `${nx},${ny - dR} ${nx + dR},${ny} ${nx},${ny + dR} ${nx - dR},${ny}`);
    diamond.setAttribute("fill", "#e69f00");
    diamond.setAttribute("stroke", "#ffffff");
    diamond.setAttribute("stroke-width", isExactStaffMatch ? "2.6" : "2.0");
    group.appendChild(diamond);
  } else if (isMicroNote) {
    // ✳ Incrustação embutida Rub el Hizb (8 pontas) — pedra ametista/madrepérola fosca (sem brilho plástico)
    const outerR = Number((baseR * 1.18).toFixed(2));
    const innerR = Number((baseR * 0.80).toFixed(2));
    const facetR = Number((baseR * 0.72).toFixed(2));

    // Soquete rebaixado no ébano
    const socket = document.createElementNS(SVG_NS, "polygon");
    socket.setAttribute("points", createOctagramStarPath(nx, ny + 0.6, outerR + 0.9, innerR + 0.7));
    socket.setAttribute("fill", "rgba(5, 3, 2, 0.78)");
    group.appendChild(socket);

    const star = document.createElementNS(SVG_NS, "polygon");
    star.setAttribute("points", createOctagramStarPath(nx, ny, outerR, innerR));
    star.setAttribute("fill", isColorblindMode ? "#cc79a7" : fillGrad);
    star.setAttribute("stroke", isExactStaffMatch || isColorblindMode ? "#ffffff" : "#eadcf8");
    star.setAttribute("stroke-width", isExactStaffMatch || isColorblindMode ? "2.0" : "1.25");
    star.setAttribute("stroke-linejoin", "round");
    group.appendChild(star);

    // Filigrana octogonal gravada dentro da pedra (marchetaria real)
    if (!isColorblindMode) {
      const innerOct = [];
      for (let k = 0; k < 8; k++) {
        const ang = (k * Math.PI) / 4 + Math.PI / 8;
        innerOct.push(`${(nx + facetR * Math.cos(ang)).toFixed(1)},${(ny + facetR * Math.sin(ang)).toFixed(1)}`);
      }
      const facet = document.createElementNS(SVG_NS, "polygon");
      facet.setAttribute("points", innerOct.join(" "));
      facet.setAttribute("fill", "rgba(255, 248, 255, 0.07)");
      facet.setAttribute("stroke", "rgba(245, 232, 255, 0.36)");
      facet.setAttribute("stroke-width", "0.65");
      facet.setAttribute("pointer-events", "none");
      group.appendChild(facet);
    }
  } else if (effectiveTier.ringOnly) {
    // ● Nível 3 (Demais graus estruturais): anel de madrepérola/prata embutido nivelado no ébano
    const socket = document.createElementNS(SVG_NS, "circle");
    socket.setAttribute("cx", String(nx));
    socket.setAttribute("cy", String(ny));
    socket.setAttribute("r", String((baseR + 1.0).toFixed(2)));
    socket.setAttribute("fill", "rgba(6, 4, 3, 0.74)");
    group.appendChild(socket);

    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("cx", String(nx));
    circle.setAttribute("cy", String(ny));
    circle.setAttribute("r", String(baseR));
    circle.setAttribute("fill", isColorblindMode ? "#0072b2" : "rgba(18, 15, 14, 0.88)");
    circle.setAttribute("stroke", isExactStaffMatch || isColorblindMode ? "#ffffff" : "#cfd9e6");
    circle.setAttribute("stroke-width", isExactStaffMatch ? "2.1" : "1.35");
    circle.setAttribute("stroke-opacity", isExactStaffMatch ? "1" : "0.86");
    group.appendChild(circle);

    if (!isColorblindMode) {
      // Sulco interno fino de latão/madrepérola
      const groove = document.createElementNS(SVG_NS, "circle");
      groove.setAttribute("cx", String(nx));
      groove.setAttribute("cy", String(ny));
      groove.setAttribute("r", String((baseR - 2.1).toFixed(2)));
      groove.setAttribute("fill", "none");
      groove.setAttribute("stroke", "rgba(226, 204, 158, 0.34)");
      groove.setAttribute("stroke-width", "0.6");
      groove.setAttribute("pointer-events", "none");
      group.appendChild(groove);
    }
  } else {
    // Nível 1 (Qarar / Tônica) & Nível 2 (Ghammaz): Marchetaria em pedra mineral fosca + engaste de ouro escovado
    const socket = document.createElementNS(SVG_NS, "circle");
    socket.setAttribute("cx", String(nx));
    socket.setAttribute("cy", String((ny + 0.6).toFixed(2)));
    socket.setAttribute("r", String((baseR + 1.4).toFixed(2)));
    socket.setAttribute("fill", "rgba(5, 3, 2, 0.82)");
    group.appendChild(socket);

    if (isRoot && !isColorblindMode) {
      // 4 garras / pontos cardeais de madrepérola embutidos no ébano ao redor do Qarar
      const prongR = baseR + 2.4;
      [0, 90, 180, 270].forEach((deg) => {
        const a = (deg * Math.PI) / 180;
        const px = nx + prongR * Math.cos(a);
        const py = ny + prongR * Math.sin(a);
        const stud = document.createElementNS(SVG_NS, "polygon");
        stud.setAttribute(
          "points",
          `${px.toFixed(1)},${(py - 1.7).toFixed(1)} ${(px + 1.7).toFixed(1)},${py.toFixed(1)} ${px.toFixed(1)},${(py + 1.7).toFixed(1)} ${(px - 1.7).toFixed(1)},${py.toFixed(1)}`
        );
        stud.setAttribute("fill", "#f8eed7");
        stud.setAttribute("stroke", "#78531b");
        stud.setAttribute("stroke-width", "0.45");
        stud.setAttribute("pointer-events", "none");
        group.appendChild(stud);
      });
    }

    // Corpo da incrustação: octógono lapidado suave para Qarar; medalhão gravado para Ghammaz
    if (isRoot && !isColorblindMode) {
      const octOuter = [];
      const octInner = [];
      const rOut = baseR * 1.04;
      const rIn = baseR * 0.78;
      for (let k = 0; k < 8; k++) {
        const ang = (k * Math.PI) / 4 + Math.PI / 8;
        octOuter.push(`${(nx + rOut * Math.cos(ang)).toFixed(1)},${(ny + rOut * Math.sin(ang)).toFixed(1)}`);
        octInner.push(`${(nx + rIn * Math.cos(ang)).toFixed(1)},${(ny + rIn * Math.sin(ang)).toFixed(1)}`);
      }
      const bezel = document.createElementNS(SVG_NS, "polygon");
      bezel.setAttribute("points", octOuter.join(" "));
      bezel.setAttribute("fill", fillGrad);
      bezel.setAttribute("stroke", isExactStaffMatch ? "#ffffff" : "url(#goldBezelGrad)");
      bezel.setAttribute("stroke-width", isExactStaffMatch ? "2.4" : "1.85");
      bezel.setAttribute("stroke-linejoin", "round");
      group.appendChild(bezel);

      // Lapidação interna acetinada (mesa da pedra gravada — zero gloss de bilhar)
      const tableFacet = document.createElementNS(SVG_NS, "polygon");
      tableFacet.setAttribute("points", octInner.join(" "));
      tableFacet.setAttribute("fill", "rgba(255, 240, 210, 0.06)");
      tableFacet.setAttribute("stroke", "rgba(248, 224, 168, 0.42)");
      tableFacet.setAttribute("stroke-width", "0.7");
      tableFacet.setAttribute("pointer-events", "none");
      group.appendChild(tableFacet);
    } else {
      const circle = document.createElementNS(SVG_NS, "circle");
      circle.setAttribute("cx", String(nx));
      circle.setAttribute("cy", String(ny));
      circle.setAttribute("r", String(baseR));
      circle.setAttribute("fill", fillGrad);
      circle.setAttribute("stroke", isExactStaffMatch ? "#ffffff" : "url(#goldBezelGrad)");
      circle.setAttribute("stroke-width", isExactStaffMatch ? "2.3" : "1.55");
      group.appendChild(circle);

      // Filete duplo gravado no medalhão de Ghammaz
      const engravedRing = document.createElementNS(SVG_NS, "circle");
      engravedRing.setAttribute("cx", String(nx));
      engravedRing.setAttribute("cy", String(ny));
      engravedRing.setAttribute("r", String((baseR - 2.3).toFixed(2)));
      engravedRing.setAttribute("fill", "none");
      engravedRing.setAttribute("stroke", "rgba(255, 242, 206, 0.36)");
      engravedRing.setAttribute("stroke-width", "0.65");
      engravedRing.setAttribute("pointer-events", "none");
      group.appendChild(engravedRing);
    }
  }

  // Tipografia adaptativa ao raio da camada e comprimento do texto
  const rawLen = String(displayText || "").length;
  const lenFactor = rawLen >= 4 ? 0.84 : (rawLen === 3 ? 0.92 : 1.0);
  const baseFont = labelMode === "ARABIC" ? baseR * 0.68 : baseR * 0.80;
  const fontSize = Math.max(6.8, Math.min(10.4, baseFont * lenFactor));

  const textEl = document.createElementNS(SVG_NS, "text");
  textEl.setAttribute("x", String(nx));
  textEl.setAttribute("y", String((ny + fontSize * 0.35).toFixed(2)));
  textEl.setAttribute("text-anchor", "middle");
  textEl.setAttribute("fill", effectiveTier.ringOnly ? "#eef4fc" : "#ffffff");
  textEl.setAttribute("font-size", fontSize.toFixed(1));
  textEl.setAttribute("font-weight", effectiveTier.tier === 1 ? "800" : "700");
  textEl.setAttribute("pointer-events", "none");
  textEl.textContent = displayText;
  group.appendChild(textEl);

if (showPositionsMap && isSelectedActiveNote && pivotInfo && pivotInfo.isPivot) {
    const isUnisonBridge = pivotInfo.type === "UNISON_BRIDGE";
    const bx = nx - 14;
    const by = ny - 13;
    const bw = Math.max(24, pivotInfo.badge.length * 6.4 + 6);
    const bh = 14;

    const pillBg = isLight
      ? (isUnisonBridge ? "#f5eefb" : "#fbf5e6")
      : (isUnisonBridge ? "#24172e" : "#261b0e");
    const pillStroke = isLight
      ? (isUnisonBridge ? "#6b3f8c" : "#9a6515")
      : (isUnisonBridge ? "#c49be0" : "#d4a84f");

    const pivotBtnG = document.createElementNS(SVG_NS, "g");
    pivotBtnG.setAttribute("class", "pivot-pill-btn");

    const pTip = document.createElementNS(SVG_NS, "title");
    const _pLang = document.body?.dataset?.lang || (isEn ? "en" : "pt");
    const locPivotBadge = isUnisonBridge && pivotInfo.targetCourse ? `=${t(_pLang, `courseOrd${pivotInfo.targetCourse}`)}` : pivotInfo.badge;
    pTip.textContent = isUnisonBridge
      ? `${t(_pLang, "pivotUnisonPrefix")} ${t(_pLang, `courseOrd${pivotInfo.targetCourse}`)}`
      : `${t(_pLang, "pivotShiftPrefix")} ${locPivotBadge}`;
    pivotBtnG.appendChild(pTip);

    const pRect = document.createElementNS(SVG_NS, "rect");
    pRect.setAttribute("x", String(bx - bw / 2));
    pRect.setAttribute("y", String(by - bh / 2));
    pRect.setAttribute("width", String(bw));
    pRect.setAttribute("height", String(bh));
    pRect.setAttribute("rx", "4.5");
    pRect.setAttribute("fill", pillBg);
    pRect.setAttribute("stroke", pillStroke);
    pRect.setAttribute("stroke-width", "1.2");
    pivotBtnG.appendChild(pRect);

    const pTag = document.createElementNS(SVG_NS, "text");
    pTag.setAttribute("x", String(bx));
    pTag.setAttribute("y", String(by + 3));
    pTag.setAttribute("text-anchor", "middle");
    pTag.setAttribute("fill", pillStroke);
    pTag.setAttribute("font-size", "8.3");
    pTag.setAttribute("font-weight", "800");
    pTag.setAttribute("pointer-events", "none");
    pTag.textContent = locPivotBadge;
    pivotBtnG.appendChild(pTag);

    pivotBtnG.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (onPivotAction) {
        onPivotAction({
          type: pivotInfo.type,
          badge: pivotInfo.badge,
          targetCourse: pivotInfo.targetCourse,
          targetPosId: pivotInfo.targetPosId,
          course: courseNumber,
          qFromNut,
          absQ,
          pitchClassQ,
          freq: noteFreq
        });
      }
    });

    group.appendChild(pivotBtnG);
  }

  svg.appendChild(group);
}

/**
 * Anexa a camada dedicada `#live-pitch-layer` no topo do SVG e reaplica o último frame
 * caso a escuta pelo microfone esteja ativa durante um redesenho do espelho.
 */

/**
 * Renderiza a camada cromática 24-TET completa no Modo Livre (FREE):
 * permite clicar/tocar em QUALQUER semitom ou quarto de tom nas 6 ordens,
 * revelando o nome da nota, acendendo oitavas/uníssonos e tocando o Oud sem filtro de Maqam.
 */
function renderFreeChromaticLayer(svg, ctx) {
  const clarityMode =
    (typeof document !== "undefined" && document.body?.getAttribute("data-neck-clarity")) ||
    loadNeckClarityMode();
  if (clarityMode !== "FREE") return;

  const { isVert, isLeftHanded, isLight, tuning, nutCoord, neckLengthPx, coursePositions, getCoursePerpAtQ, isTapered } = ctx;
  if (!tuning || !Array.isArray(tuning.courses)) return;

  const { selectedPitch, onNeckJewelSelect, labelMode } = lastFreeExploreMeta;

  ensureNeckDelegationBound(svg);
  const layer = document.createElementNS(SVG_NS, "g");
  layer.setAttribute("id", "free-chromatic-layer");

  tuning.courses.forEach((/** @type {any} */ cObj) => {
    const basePerp = coursePositions.get(cObj.course);
    if (basePerp === undefined) return;
    const openAbsQ = Number.isFinite(cObj.abs_q) ? cObj.abs_q : (Number.isFinite(cObj.open_q) ? cObj.open_q : 0);
    const openFreq = Number.isFinite(cObj.freq_hz) && cObj.freq_hz > 20
      ? cObj.freq_hz
      : 65.40639 * Math.pow(2, openAbsQ / 24);

    for (let qFromNut = 0; qFromNut <= MAX_NECK_Q; qFromNut++) {
      const absQ = openAbsQ + qFromNut;
      const pitchClassQ = ((absQ % 24) + 24) % 24;
      const pc = PITCH_CLASSES_24[pitchClassQ] || PITCH_CLASSES_24[0];
      const isMicro = Boolean(pc.micro);
      const noteFreq = openFreq * Math.pow(2, qFromNut / 24);
      const displayText = labelMode === "ARABIC" ? pc.arabic : pc.flat;

      const axis = getPhysicalX(qFromNut, nutCoord, neckLengthPx, isVert ? false : isLeftHanded);
      const prevAxis = getPhysicalX(Math.max(0, qFromNut - 0.5), nutCoord, neckLengthPx, isVert ? false : isLeftHanded);
      const nextAxis = getPhysicalX(Math.min(MAX_NECK_Q, qFromNut + 0.5), nutCoord, neckLengthPx, isVert ? false : isLeftHanded);
      const perp = typeof getCoursePerpAtQ === "function"
        ? (getCoursePerpAtQ(cObj.course, qFromNut) ?? basePerp)
        : basePerp;

      const nx = isVert ? perp : axis;
      const ny = isVert ? axis : perp;

      const isExactSelected = selectedPitch !== null && selectedPitch.absQ === absQ;
      const isOctaveSelected = selectedPitch !== null && !isExactSelected && selectedPitch.pitchClassQ === pitchClassQ;

      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "note-node free-chromatic-node");
      g.setAttribute("data-jewel-free", "1");
      g.setAttribute("data-free-micro", isMicro ? "1" : "0");
      g.setAttribute("data-pcq", String(pitchClassQ));
      g.setAttribute("data-absq", String(absQ));
      g.setAttribute("data-course", String(cObj.course));
      g.setAttribute("data-q", String(qFromNut));
      g.setAttribute("data-nx", String(nx));
      g.setAttribute("data-ny", String(ny));
      g.setAttribute("data-freq", String(noteFreq));
      g.setAttribute("data-micro", isMicro ? "1" : "0");
      g.setAttribute("data-free-selected", isExactSelected ? "exact" : (isOctaveSelected ? "octave" : "none"));

      // Área de clique contínua e sem sobreposição cobrindo [q-0.5, q+0.5] da ordem
      const hitRect = document.createElementNS(SVG_NS, "rect");
      const aMin = Math.min(prevAxis, nextAxis);
      const aSpan = Math.max(10, Math.abs(nextAxis - prevAxis));
      const pHalf = isTapered ? 11.5 : 14;
      if (isVert) {
        hitRect.setAttribute("x", String((nx - pHalf).toFixed(1)));
        hitRect.setAttribute("y", String(aMin.toFixed(1)));
        hitRect.setAttribute("width", String((pHalf * 2).toFixed(1)));
        hitRect.setAttribute("height", String(aSpan.toFixed(1)));
      } else {
        hitRect.setAttribute("x", String(aMin.toFixed(1)));
        hitRect.setAttribute("y", String((ny - pHalf).toFixed(1)));
        hitRect.setAttribute("width", String(aSpan.toFixed(1)));
        hitRect.setAttribute("height", String((pHalf * 2).toFixed(1)));
      }
      hitRect.setAttribute("fill", "transparent");
      g.appendChild(hitRect);

      const highScale = qFromNut >= 16 ? 0.84 : (qFromNut >= 12 ? 0.92 : 1.0);

      if (isExactSelected) {
        const halo = document.createElementNS(SVG_NS, "circle");
        halo.setAttribute("cx", String(nx));
        halo.setAttribute("cy", String(ny));
        halo.setAttribute("r", String((16.5 * highScale).toFixed(1)));
        halo.setAttribute("fill", isMicro ? "rgba(196, 155, 224, 0.28)" : "rgba(226, 185, 99, 0.28)");
        halo.setAttribute("stroke", isMicro ? "#c49be0" : "#e2b963");
        halo.setAttribute("stroke-width", "2.2");
        g.appendChild(halo);

        const gem = document.createElementNS(SVG_NS, "circle");
        gem.setAttribute("cx", String(nx));
        gem.setAttribute("cy", String(ny));
        gem.setAttribute("r", String((11.5 * highScale).toFixed(1)));
        gem.setAttribute("fill", isMicro ? "url(#microGem)" : "url(#ghammazGem)");
        gem.setAttribute("stroke", "#ffffff");
        gem.setAttribute("stroke-width", "2");
        g.appendChild(gem);

        const lbl = document.createElementNS(SVG_NS, "text");
        lbl.setAttribute("x", String(nx));
        lbl.setAttribute("y", String((ny + 3.4 * highScale).toFixed(1)));
        lbl.setAttribute("text-anchor", "middle");
        lbl.setAttribute("fill", "#ffffff");
        lbl.setAttribute("font-size", (9.4 * highScale).toFixed(1));
        lbl.setAttribute("font-weight", "800");
        lbl.setAttribute("pointer-events", "none");
        lbl.textContent = displayText;
        g.appendChild(lbl);
      } else if (isOctaveSelected) {
        const octRing = document.createElementNS(SVG_NS, "circle");
        octRing.setAttribute("cx", String(nx));
        octRing.setAttribute("cy", String(ny));
        octRing.setAttribute("r", String((12.6 * highScale).toFixed(1)));
        octRing.setAttribute("fill", "rgba(212, 168, 79, 0.16)");
        octRing.setAttribute("stroke", "#d4a84f");
        octRing.setAttribute("stroke-width", "1.5");
        octRing.setAttribute("stroke-dasharray", "3,2");
        g.appendChild(octRing);

        const gem = document.createElementNS(SVG_NS, "circle");
        gem.setAttribute("cx", String(nx));
        gem.setAttribute("cy", String(ny));
        gem.setAttribute("r", String((9.4 * highScale).toFixed(1)));
        gem.setAttribute("fill", isMicro ? "url(#microGem)" : "rgba(26, 32, 42, 0.88)");
        gem.setAttribute("stroke", isMicro ? "#e9d5ff" : "#e2b963");
        gem.setAttribute("stroke-width", "1.6");
        g.appendChild(gem);

        const lbl = document.createElementNS(SVG_NS, "text");
        lbl.setAttribute("x", String(nx));
        lbl.setAttribute("y", String((ny + 3.0 * highScale).toFixed(1)));
        lbl.setAttribute("text-anchor", "middle");
        lbl.setAttribute("fill", "#f8f1e5");
        lbl.setAttribute("font-size", (8.3 * highScale).toFixed(1));
        lbl.setAttribute("font-weight", "700");
        lbl.setAttribute("pointer-events", "none");
        lbl.textContent = displayText;
        g.appendChild(lbl);
      } else {
        const dotR = qFromNut === 0 ? 3.8 : (isMicro ? 2.0 : 3.0);
        const dotFill = qFromNut === 0
          ? "rgba(226, 185, 99, 0.62)"
          : (isMicro ? "rgba(196, 155, 224, 0.42)" : "rgba(226, 217, 200, 0.42)");
        const dotStroke = isMicro ? "rgba(196, 155, 224, 0.55)" : "rgba(226, 217, 200, 0.45)";

        const dot = document.createElementNS(SVG_NS, "circle");
        dot.setAttribute("class", "free-anchor-dot");
        dot.setAttribute("cx", String(nx));
        dot.setAttribute("cy", String(ny));
        dot.setAttribute("r", String((dotR * highScale).toFixed(2)));
        dot.setAttribute("fill", dotFill);
        dot.setAttribute("stroke", dotStroke);
        dot.setAttribute("stroke-width", "0.9");
        g.appendChild(dot);

        const hoverLbl = document.createElementNS(SVG_NS, "text");
        hoverLbl.setAttribute("class", "free-hover-label");
        hoverLbl.setAttribute("x", String(nx));
        hoverLbl.setAttribute("y", String((ny - 8.8).toFixed(1)));
        hoverLbl.setAttribute("text-anchor", "middle");
        hoverLbl.setAttribute("fill", isLight ? "#2b1e14" : "#f8f1e5");
        hoverLbl.setAttribute("font-size", "9.2");
        hoverLbl.setAttribute("font-weight", "800");
        hoverLbl.setAttribute("pointer-events", "none");
        hoverLbl.textContent = displayText;
        g.appendChild(hoverLbl);
      }

      const fingerEst = qFromNut === 0 ? 0 : Math.min(4, Math.max(1, Math.ceil(qFromNut / 2)));

      neckNodePayloads.set(g, {
        isFree: true,
        absQ,
        pitchClassQ,
        qFromNut,
        course: cObj.course,
        finger: fingerEst,
        freq: noteFreq,
        a11yNoteLabel: "",
        onNeckJewelSelect
      });

      layer.appendChild(g);
    }
  });

  svg.appendChild(layer);
}

/**
 * @param {import("../core/urlState.js").OudAppState} state
 * @param {() => void} onRosetteClick
 * @param {number} [highlightedStep=-1]
 * @param {{ absQ: number | null, pitchClassQ: number | null } | null} [selectedPitch=null]
 * @param {(noteInfo: { absQ: number, pitchClassQ: number, qFromNut: number, course: number, finger: string | number, freq: number, makeRoot?: boolean }) => void} [onNeckJewelSelect]
 * @param {ReturnType<import("../core/modalEngine.js").computeAnchoredOctavePath>} [octavePathNodes=[]]
 * @param {{ onToggleRegion?: (regionId: string) => void, onPlayRegion?: (regionId: string) => void, onPivotAction?: (payload: any) => void, onPegPluck?: (courseObj: any) => void, playingRegionId?: string | null, highlightedRegionNodeKey?: string | null, activeShiftOverlay?: any }} [regionInteractions]
 * @returns {{ course: number, freq: number }[]}
 */

export function renderOudNeckSVG(
  state,
  onRosetteClick,
  highlightedStep = -1,
  selectedPitch = null,
  onNeckJewelSelect,
  octavePathNodes = [],
  regionInteractions = {}
) {
  lastFreeExploreMeta = { selectedPitch, onNeckJewelSelect, labelMode: state?.labelMode || "NOTE_NAME", highlightedStep };
  const svg = /** @type {SVGElement} */ (/** @type {unknown} */ (document.getElementById("oud-neck")));
  svg.replaceChildren();
  /** @type {{ course: number, freq: number }[]} */
  const currentChordVoicingFreqs = [];
  /** @type {{ x: number, y: number, absQ: number, modOffsetQ: number }[]} */
  const visibleActiveNodes = [];
  /** @type {Map<number, number>} */
  const coursePositions = new Map();
  /** @type {Map<number, { headX: number, headY: number, side: "TOP"|"BOTTOM"|"LEFT"|"RIGHT" }>} */
  const pegPositions = new Map();
  /** @type {Map<number, { x: number, y: number, course: number, qFromNut: number, inBox: boolean, absQ: number }[]>} */
  const activeJewelsByAbsQ = new Map();

  const registerLiveJewel = (
    /** @type {number} */ absQ,
    /** @type {{ x: number, y: number, course: number, qFromNut: number, inBox: boolean, absQ: number }} */ entry
  ) => {
    const list = activeJewelsByAbsQ.get(absQ);
    if (list) list.push(entry);
    else activeJewelsByAbsQ.set(absQ, [entry]);
  };

  const triggerOpenCourseSound = (/** @type {any} */ cObj) => {
    regionInteractions?.onPegPluck?.(cObj);
    playPluckedNote(cObj.freq_hz, 1.55, 0.36);
  };

  const isVert = state.orientation === "VERTICAL";
  const isTapered = true; // Braço físico cônico é a geometria única e definitiva do Oud
  const TAPER_NUT_SCALE = 0.80;
  const TAPER_END_SCALE = 1.02;
  svg.setAttribute("data-neck-profile", "tapered");
  const isEn = state.lang !== "pt";
  const isLight = state.theme === "light";
  const showPegbox = /** @type {any} */ (state).showPegbox !== false;

  const studioTheme = getActiveStudioTheme();
  const luth = studioTheme?.luthier;
  const themeDefaultSchool = studioTheme?.id === "bosphorus"
    ? "istanbul"
    : (studioTheme?.id === "oled"
      ? "digital"
      : (studioTheme?.id === "baghdad" ? "cairo" : (studioTheme?.id === "andalus" ? "andalus" : "damascus")));
  const palette = { ...TRADITION_PALETTES.damascus, ...(luth?.palette || {}) };
  const pegStyle = {
    ...(PEGBOX_STYLES[themeDefaultSchool] || PEGBOX_STYLES.damascus),
    ...(luth?.pegbox || {}),
    schoolKey: themeDefaultSchool
  };
  const surfaceStyle = palette.surfaceStyle || (studioTheme?.id === "oled" ? "digital" : "wood");
  const isDigitalSurface = surfaceStyle === "digital" || surfaceStyle === "blueprint";
  const isBlueprintSurface = surfaceStyle === "blueprint";
  const pegTraditionKey = themeDefaultSchool;
  const artisticForm = resolveEffectiveArtisticForm(/** @type {any} */ (state).artisticForm, studioTheme);
  svg.setAttribute("data-palette", studioTheme?.id || "layl");
  svg.setAttribute("data-surface-style", surfaceStyle);
  svg.setAttribute("data-artistic-form", artisticForm);
  const gemSet = luth?.gems || {
    root: ["#ef6b6b", "#b92b2b", "#6e1616"],
    ghammaz: ["#f3c969", "#c6831c", "#6d4309"],
    fixed: ["#7692b8", "#3b5984", "#1e3250"],
    micro: ["#d8b4f8", "#8b4db8", "#481e6b"],
    sayr: "#e2b963",
    sayrActive: "#c49be0"
  };

  const extColors = {
    courseLabel: isLight ? "#2b1e14" : "#efe6d8",
    semiLabel: isLight ? "#7a5320" : "#d4a84f",
    microLabel: isLight ? "#6b3f8c" : "#c49be0",
    nutTag: isLight ? "#8f5e1c" : "#c99a49",
    inlayFixed: isLight ? "#5c4e3c" : "#e2d9c8",
    inlayMicro: isLight ? "#6b3f8c" : "#c49be0"
  };

  svg.setAttribute("viewBox", isVert ? "0 0 460 1085" : "0 0 1120 430");

  const tuning = DB.tunings.find(t => t.id === state.tuningId) || DB.tunings[0];
  const activeStruct = getActiveStructure(state);
  const effectiveRootQ = activeStruct.effectiveRootQ;

  const isOctaveFilterActive = state.octavePathOnly && state.anchorAbsQ !== null && octavePathNodes.length > 0;
  const octaveNodeMap = new Map();
  if (isOctaveFilterActive) {
    octavePathNodes.forEach(n => {
      octaveNodeMap.set(`${n.course}:${n.qFromNut}`, n);
    });
  }

  const activeShift = regionInteractions?.activeShiftOverlay || null;
  const highlightedRegionKey = regionInteractions?.highlightedRegionNodeKey || null;

  const defs = document.createElementNS(SVG_NS, "defs");
  setSafeHtml(defs, `
    <linearGradient id="soundboardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.soundboard}" />
      <stop offset="52%" stop-color="${palette.soundboard}" />
      <stop offset="100%" stop-color="${palette.soundboardEdge}" />
    </linearGradient>
    <radialGradient id="soundboardDome" cx="38%" cy="28%" r="76%">
      <stop offset="0%" stop-color="${isBlueprintSurface ? "#7cd4fa" : "#fff4da"}" stop-opacity="${isLight ? "0.38" : (isDigitalSurface ? "0.22" : "0.34")}" />
      <stop offset="38%" stop-color="${isBlueprintSurface ? "#3fa7dc" : "#fff0cf"}" stop-opacity="0.06" />
      <stop offset="72%" stop-color="${isLight ? "#5d4c36" : "#1a0b03"}" stop-opacity="${isLight ? "0.10" : "0.18"}" />
      <stop offset="100%" stop-color="${isLight ? "#463726" : "#090301"}" stop-opacity="${isLight ? "0.26" : (isDigitalSurface ? "0.42" : "0.52")}" />
    </radialGradient>
    <pattern id="blueprintGrid" width="18" height="18" patternUnits="userSpaceOnUse">
      <path d="M 18 0 L 0 0 0 18" fill="none" stroke="${palette.rosetteRing}" stroke-opacity="0.16" stroke-width="0.7" />
      <circle cx="0" cy="0" r="0.8" fill="${palette.inlayStripe}" fill-opacity="0.22" />
    </pattern>
    <filter id="woodGrainSpruce" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="${isVert ? "0.24 0.014" : "0.014 0.24"}" numOctaves="3" seed="11" result="noise" />
      <feColorMatrix type="matrix" in="noise" values="
        0.55 0 0 0 0.14
        0 0.34 0 0 0.06
        0 0 0.16 0 0.01
        0 0 0 0.36 0" result="grain" />
      <feComposite in="grain" in2="SourceGraphic" operator="in" />
    </filter>
    <filter id="woodGrainEbony" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="${isVert ? "0.28 0.012" : "0.012 0.28"}" numOctaves="2" seed="23" result="noise" />
      <feColorMatrix type="matrix" in="noise" values="
        0.38 0 0 0 0.08
        0 0.28 0 0 0.05
        0 0 0.20 0 0.03
        0 0 0 0.26 0" result="grain" />
      <feComposite in="grain" in2="SourceGraphic" operator="in" />
    </filter>
    <pattern id="damasceneStripH" width="14" height="6" patternUnits="userSpaceOnUse">
      <rect width="14" height="6" fill="#18100a" />
      <polygon points="3.5,0.6 6.4,3 3.5,5.4 0.6,3" fill="#f3e6cc" fill-opacity="0.88" />
      <polygon points="10.5,1.2 12.6,3 10.5,4.8 8.4,3" fill="${palette.rosetteRing}" fill-opacity="0.86" />
    </pattern>
    <pattern id="damasceneStripV" width="6" height="14" patternUnits="userSpaceOnUse">
      <rect width="6" height="14" fill="#18100a" />
      <polygon points="3,0.6 5.4,3.5 3,6.4 0.6,3.5" fill="#f3e6cc" fill-opacity="0.88" />
      <polygon points="3,8.4 4.8,10.5 3,12.6 1.2,10.5" fill="${palette.rosetteRing}" fill-opacity="0.86" />
    </pattern>
    <linearGradient id="ebonyGrad" x1="0%" y1="0%" x2="${isVert ? "100%" : "0%"}" y2="${isVert ? "0%" : "100%"}">
      <stop offset="0%" stop-color="${palette.ebonyDark || '#0d0907'}" />
      <stop offset="16%" stop-color="${palette.ebonyLight || '#332922'}" />
      <stop offset="32%" stop-color="${palette.ebony}" />
      <stop offset="76%" stop-color="${palette.ebony}" />
      <stop offset="100%" stop-color="#060403" />
    </linearGradient>
    <linearGradient id="ebonySheen" x1="0%" y1="0%" x2="${isVert ? "100%" : "0%"}" y2="${isVert ? "0%" : "100%"}">
      <stop offset="0%" stop-color="#fff2d8" stop-opacity="0.06" />
      <stop offset="18%" stop-color="#fff4de" stop-opacity="0.18" />
      <stop offset="36%" stop-color="#ffffff" stop-opacity="0.02" />
      <stop offset="78%" stop-color="#000000" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0.44" />
    </linearGradient>
    <linearGradient id="guideGoldV" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e5be6a" stop-opacity="0.04" />
      <stop offset="22%" stop-color="#e5be6a" stop-opacity="0.34" />
      <stop offset="78%" stop-color="#e5be6a" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#e5be6a" stop-opacity="0.04" />
    </linearGradient>
    <linearGradient id="guideMicroV" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#cfa6ec" stop-opacity="0.04" />
      <stop offset="22%" stop-color="#cfa6ec" stop-opacity="0.32" />
      <stop offset="78%" stop-color="#cfa6ec" stop-opacity="0.32" />
      <stop offset="100%" stop-color="#cfa6ec" stop-opacity="0.04" />
    </linearGradient>
    <linearGradient id="guideGoldH" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#e5be6a" stop-opacity="0.04" />
      <stop offset="22%" stop-color="#e5be6a" stop-opacity="0.34" />
      <stop offset="78%" stop-color="#e5be6a" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#e5be6a" stop-opacity="0.04" />
    </linearGradient>
    <linearGradient id="guideMicroH" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#cfa6ec" stop-opacity="0.04" />
      <stop offset="22%" stop-color="#cfa6ec" stop-opacity="0.32" />
      <stop offset="78%" stop-color="#cfa6ec" stop-opacity="0.32" />
      <stop offset="100%" stop-color="#cfa6ec" stop-opacity="0.04" />
    </linearGradient>
    <radialGradient id="rosetteCavity" cx="42%" cy="38%" r="64%">
      <stop offset="0%" stop-color="#050302" />
      <stop offset="62%" stop-color="#0f0906" />
      <stop offset="100%" stop-color="#28180e" />
    </radialGradient>
    <linearGradient id="raqmaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3c2212" stop-opacity="0.96" />
      <stop offset="34%" stop-color="${palette.raqma}" stop-opacity="0.95" />
      <stop offset="66%" stop-color="#170d07" stop-opacity="0.96" />
      <stop offset="100%" stop-color="#2e180c" stop-opacity="0.98" />
    </linearGradient>
    <linearGradient id="raqmaGloss" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff3da" stop-opacity="0.22" />
      <stop offset="42%" stop-color="#fff3da" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0.28" />
    </linearGradient>
    <linearGradient id="activeZoneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f0ca72" stop-opacity="0.18" />
      <stop offset="50%" stop-color="#f0ca72" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#f0ca72" stop-opacity="0.18" />
    </linearGradient>
    <linearGradient id="goldBezelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff0c6" />
      <stop offset="38%" stop-color="${palette.rosetteRing}" />
      <stop offset="76%" stop-color="#a87424" />
      <stop offset="100%" stop-color="#f3d691" />
    </linearGradient>
    <linearGradient id="ivoryNutGradH" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#bda888" />
      <stop offset="28%" stop-color="#fffaf0" />
      <stop offset="66%" stop-color="#efe2c6" />
      <stop offset="100%" stop-color="#8b6f4a" />
    </linearGradient>
    <linearGradient id="ivoryNutGradV" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#bda888" />
      <stop offset="28%" stop-color="#fffaf0" />
      <stop offset="66%" stop-color="#efe2c6" />
      <stop offset="100%" stop-color="#8b6f4a" />
    </linearGradient>
    <radialGradient id="rosetteCoreGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffdf8e" stop-opacity="0.48" />
      <stop offset="52%" stop-color="#d49e3a" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#d49e3a" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="neckJointShadowH" x1="${state.leftHanded ? "100%" : "0%"}" y1="0%" x2="${state.leftHanded ? "0%" : "100%"}" y2="0%">
      <stop offset="0%" stop-color="#080401" stop-opacity="0.62" />
      <stop offset="100%" stop-color="#080401" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="neckJointShadowV" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#080401" stop-opacity="0.62" />
      <stop offset="100%" stop-color="#080401" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="sbFadeGradH" gradientUnits="userSpaceOnUse" x1="${state.leftHanded ? "46" : "1074"}" y1="0" x2="${state.leftHanded ? "2" : "1118"}" y2="0">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
      <stop offset="48%" stop-color="#ffffff" stop-opacity="0.72" />
      <stop offset="82%" stop-color="#ffffff" stop-opacity="0.24" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <mask id="sbFadeMaskH" maskUnits="userSpaceOnUse" x="0" y="0" width="1120" height="430">
      ${state.leftHanded
        ? `<rect x="46" y="0" width="1074" height="430" fill="#ffffff" /><rect x="0" y="0" width="46" height="430" fill="url(#sbFadeGradH)" />`
        : `<rect x="0" y="0" width="1074" height="430" fill="#ffffff" /><rect x="1074" y="0" width="46" height="430" fill="url(#sbFadeGradH)" />`}
    </mask>
    <linearGradient id="sbFadeGradV" gradientUnits="userSpaceOnUse" x1="0" y1="1036" x2="0" y2="1082">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
      <stop offset="48%" stop-color="#ffffff" stop-opacity="0.72" />
      <stop offset="82%" stop-color="#ffffff" stop-opacity="0.24" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <mask id="sbFadeMaskV" maskUnits="userSpaceOnUse" x="0" y="0" width="460" height="1085">
      <rect x="0" y="0" width="460" height="1036" fill="#ffffff" />
      <rect x="0" y="1036" width="460" height="49" fill="url(#sbFadeGradV)" />
    </mask>
    <linearGradient id="pegboxWoodGrad" x1="0%" y1="0%" x2="${isVert ? "100%" : "0%"}" y2="${isVert ? "0%" : "100%"}">
      <stop offset="0%" stop-color="${pegStyle.woodDark}" />
      <stop offset="24%" stop-color="${pegStyle.woodLight}" />
      <stop offset="58%" stop-color="${pegStyle.woodMid}" />
      <stop offset="100%" stop-color="${pegStyle.woodDark}" />
    </linearGradient>
    <linearGradient id="pegChamberGrad" x1="${isVert ? "0%" : "100%"}" y1="${isVert ? "100%" : "0%"}" x2="0%" y2="0%">
      <stop offset="0%" stop-color="${pegStyle.chamberTop}" />
      <stop offset="48%" stop-color="${pegStyle.chamberBot}" />
      <stop offset="100%" stop-color="${pegStyle.woodDark}" />
    </linearGradient>
    <linearGradient id="pegShaftWoodGrad" x1="0%" y1="0%" x2="${isVert ? "0%" : "100%"}" y2="${isVert ? "100%" : "0%"}">
      <stop offset="0%" stop-color="${pegStyle.pegDark}" />
      <stop offset="28%" stop-color="${pegStyle.woodLight}" />
      <stop offset="56%" stop-color="${pegStyle.pegLight}" />
      <stop offset="86%" stop-color="${pegStyle.woodDark}" />
      <stop offset="100%" stop-color="#070403" />
    </linearGradient>
    <linearGradient id="pegHeadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pegStyle.pegLight}" />
      <stop offset="100%" stop-color="${pegStyle.pegDark}" />
    </linearGradient>
    <linearGradient id="pegWoodTurned" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${pegStyle.pegDark}" />
      <stop offset="28%" stop-color="${pegStyle.woodLight}" />
      <stop offset="56%" stop-color="${pegStyle.pegLight}" />
      <stop offset="100%" stop-color="${pegStyle.pegDark}" />
    </linearGradient>
    <radialGradient id="pegSculptRadial" cx="38%" cy="32%" r="72%">
      <stop offset="0%" stop-color="${pegStyle.woodLight}" />
      <stop offset="52%" stop-color="${pegStyle.pegLight}" />
      <stop offset="86%" stop-color="${pegStyle.pegDark}" />
      <stop offset="100%" stop-color="#070403" />
    </radialGradient>
    <radialGradient id="pegBowlRecess" cx="50%" cy="46%" r="58%">
      <stop offset="0%" stop-color="#060302" stop-opacity="0.62" />
      <stop offset="72%" stop-color="${pegStyle.woodDark}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${pegStyle.woodLight}" stop-opacity="0.16" />
    </radialGradient>
    <linearGradient id="bodyFadeRight" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#090401" stop-opacity="0" />
      <stop offset="62%" stop-color="#090401" stop-opacity="0.16" />
      <stop offset="100%" stop-color="#070301" stop-opacity="0.54" />
    </linearGradient>
    <linearGradient id="neckDropEdgeTop" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#060301" stop-opacity="0" />
      <stop offset="100%" stop-color="#060301" stop-opacity="0.55" />
    </linearGradient>
    <linearGradient id="neckDropEdgeBot" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#060301" stop-opacity="0.62" />
      <stop offset="100%" stop-color="#060301" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="rootGem" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="${gemSet.root[1]}" />
      <stop offset="48%" stop-color="${gemSet.root[2]}" />
      <stop offset="100%" stop-color="#3b0c0c" />
    </linearGradient>
    <linearGradient id="ghammazGem" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="${gemSet.ghammaz[1]}" />
      <stop offset="52%" stop-color="${gemSet.ghammaz[2]}" />
      <stop offset="100%" stop-color="#452905" />
    </linearGradient>
    <linearGradient id="fixedGem" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="${gemSet.fixed[1]}" />
      <stop offset="55%" stop-color="${gemSet.fixed[2]}" />
      <stop offset="100%" stop-color="#111b2c" />
    </linearGradient>
    <linearGradient id="microGem" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="${gemSet.micro[1]}" />
      <stop offset="55%" stop-color="${gemSet.micro[2]}" />
      <stop offset="100%" stop-color="#2a1142" />
    </linearGradient>
    <marker id="sayrArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#e2b963" />
    </marker>
    <marker id="sayrArrowActive" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#c49be0" />
    </marker>
  `);
  svg.appendChild(defs);

  const activeOffsetMap = new Map();
  activeStruct.intervals.forEach((intQ, idx) => {
    const modQ = ((intQ % 24) + 24) % 24;
    if (!activeOffsetMap.has(modQ)) {
      activeOffsetMap.set(modQ, {
        degree: activeStruct.degrees[idx],
        centsDev: activeStruct.centsMap[intQ] || 0,
        rawInterval: intQ
      });
    }
  });

  const isChordLikeMode = state.mode === "CHORD" || state.mode === "CADENCE";
  const isChordVoicingActive = isChordLikeMode && state.chordVoicingOnly && !isOctaveFilterActive;
  const chordVoicingMap = isChordVoicingActive
    ? selectBestChordVoicingPerCourse(tuning, activeOffsetMap, effectiveRootQ, state.shapeMode, state.boxAnchorQ)
    : null;

  const keySemitones = [2, 4, 5, 7, 9, 10, 12, 14];
  const posBounds = getPositionBounds(state.shapeMode, state.boxAnchorQ);

  // =========================================================================
  // MODO VERTICAL (460 x 1085)
  // =========================================================================
  if (isVert) {
    const nutY = 148;
    const neckEndY = 905;
    const neckLengthPx = neckEndY - nutY;
    const leftX = 82;
    const rightX = 302;
    const centerX = (leftX + rightX) / 2;

    const soundboardFarY = 1080;

    const getVertScaleAtY = (/** @type {number} */ yVal) => {
      const t = (yVal - nutY) / neckLengthPx;
      const tClamped = Math.max(0, t);
      return TAPER_NUT_SCALE + (TAPER_END_SCALE - TAPER_NUT_SCALE) * tClamped;
    };
    const scaleVertX = (/** @type {number} */ baseX, /** @type {number} */ yVal) =>
      centerX + (baseX - centerX) * getVertScaleAtY(yVal);

    const nutLeftSpan = scaleVertX(leftX, nutY);
    const nutRightSpan = scaleVertX(rightX, nutY);
    const endLeftSpan = scaleVertX(leftX, neckEndY);
    const endRightSpan = scaleVertX(rightX, neckEndY);

    // Geometria do Banjak Vertical — perfil orgânico em lira/cálice (curva S + coroa côncava em volutas)
    const nutLeftX = nutLeftSpan - 12;
    const nutRightX = nutRightSpan + 12;
    const bodyLeftEdgeX = endLeftSpan - 20;
    const bodyRightEdgeX = endRightSpan + 20;

    // Junção tangente C¹ do bojo (Kasa) com as laterais do braço cônico + curva orgânica simétrica e fade suave
    const sbStartY = neckEndY - 34;
    const sbStartT = (sbStartY - nutY) / neckLengthPx;
    const sbStartLeftX = nutLeftX + (bodyLeftEdgeX - nutLeftX) * sbStartT;
    const sbStartRightX = nutRightX + (bodyRightEdgeX - nutRightX) * sbStartT;
    const neckSlopeV = (bodyLeftEdgeX - nutLeftX) / neckLengthPx; // negativo à esquerda, espelhado à direita
    const sbLeftX = Math.max(12, centerX - 178);
    const sbRightX = centerX + (centerX - sbLeftX);
    const sbBellyY = 996;

    const rosetteCenterY = 994;
    renderArtisticSoundboard(svg, {
      formId: artisticForm,
      isVert: true,
      dir: 1,
      axisOrigin: neckEndY,
      farAxis: soundboardFarY,
      centerPerp: centerX,
      neckStartU: sbStartY - neckEndY,
      neckHalfPerpAtStart: (sbStartRightX - sbStartLeftX) * 0.5,
      neckHalfPerpAtEnd: (bodyRightEdgeX - bodyLeftEdgeX) * 0.5,
      maxHalfPerp: Math.min(182, centerX - 10),
      rosetteU: rosetteCenterY - neckEndY,
      palette,
      pegStyle,
      isDigitalSurface,
      isBlueprintSurface,
      maskId: "sbFadeMaskV"
    });
    renderArtisticAcousticFocal(svg, {
      formId: artisticForm,
      isVert: true,
      dir: 1,
      axisOrigin: neckEndY,
      farAxis: soundboardFarY,
      centerPerp: centerX,
      focalX: centerX,
      focalY: rosetteCenterY,
      focalRadius: 37,
      maxHalfPerp: Math.min(182, centerX - 10),
      palette,
      onRosetteClick
    });

    const openRailY = getPhysicalX(0, nutY, neckLengthPx, false);
    const pegSpecV = getPegboxSchoolProfile(pegTraditionKey, pegStyle);
    const nutHalfWV = (nutRightX - nutLeftX) * 0.5;
    const shoulderY = 35;

    const vertAvailAxis = Math.max(92, openRailY - 26);

    if (showPegbox) {
      renderVerticalPegboxBody(svg, {
        traditionKey: pegTraditionKey,
        pegStyle,
        palette,
        nutY,
        openAxis: openRailY,
        nutLeftX,
        nutRightX,
        shoulderY,
        centerX,
        artisticForm
      });
    }

    const openAxisV = document.createElementNS(SVG_NS, "line");
    openAxisV.setAttribute("x1", String((nutLeftX + 12).toFixed(1)));
    openAxisV.setAttribute("y1", String(openRailY.toFixed(1)));
    openAxisV.setAttribute("x2", String((nutRightX - 12).toFixed(1)));
    openAxisV.setAttribute("y2", String(openRailY.toFixed(1)));
    openAxisV.setAttribute("stroke", "url(#guideGoldH)");
    openAxisV.setAttribute("stroke-width", "0.95");
    openAxisV.setAttribute("stroke-dasharray", "1.5,3.5");
    openAxisV.setAttribute("opacity", showPegbox ? "0.42" : "0.60");
    svg.appendChild(openAxisV);

    const openLbl = document.createElementNS(SVG_NS, "text");
    openLbl.setAttribute("x", String(leftX - 44));
    openLbl.setAttribute("y", String(openRailY + 3.5));
    openLbl.setAttribute("text-anchor", "middle");
    openLbl.setAttribute("fill", extColors.courseLabel);
    openLbl.setAttribute("font-size", "9.5");
    openLbl.setAttribute("font-weight", "800");
    openLbl.textContent = isEn ? "OPEN" : "SOLTA";
    svg.appendChild(openLbl);

    const vNeckPts = `${nutLeftX.toFixed(1)},${nutY} ${nutRightX.toFixed(1)},${nutY} ${bodyRightEdgeX.toFixed(1)},${neckEndY} ${bodyLeftEdgeX.toFixed(1)},${neckEndY}`;
    const neckPolygon = document.createElementNS(SVG_NS, "polygon");
    neckPolygon.setAttribute("class", "oud-neck-polygon");
    neckPolygon.setAttribute("points", vNeckPts);
    neckPolygon.setAttribute("fill", "url(#ebonyGrad)");
    neckPolygon.setAttribute("stroke", palette.rosetteRing);
    neckPolygon.setAttribute("stroke-width", "1.4");
    neckPolygon.setAttribute("stroke-opacity", "0.82");
    svg.appendChild(neckPolygon);

    if (!isDigitalSurface) {
      const vNeckGrain = document.createElementNS(SVG_NS, "polygon");
      vNeckGrain.setAttribute("points", vNeckPts);
      vNeckGrain.setAttribute("fill", "#2c221b");
      vNeckGrain.setAttribute("filter", "url(#woodGrainEbony)");
      vNeckGrain.setAttribute("pointer-events", "none");
      svg.appendChild(vNeckGrain);
    } else if (isBlueprintSurface) {
      const vNeckGrid = document.createElementNS(SVG_NS, "polygon");
      vNeckGrid.setAttribute("points", vNeckPts);
      vNeckGrid.setAttribute("fill", "url(#blueprintGrid)");
      vNeckGrid.setAttribute("opacity", "0.55");
      vNeckGrid.setAttribute("pointer-events", "none");
      svg.appendChild(vNeckGrid);
    }

    const vNeckSheen = document.createElementNS(SVG_NS, "polygon");
    vNeckSheen.setAttribute("points", vNeckPts);
    vNeckSheen.setAttribute("fill", "url(#ebonySheen)");
    vNeckSheen.setAttribute("pointer-events", "none");
    svg.appendChild(vNeckSheen);

    // Arremate curvo ogival fundindo o final do espelho vertical à Raqma
    const vEndCast = document.createElementNS(SVG_NS, "rect");
    vEndCast.setAttribute("x", String((bodyLeftEdgeX + 1).toFixed(1)));
    vEndCast.setAttribute("y", String(neckEndY.toFixed(1)));
    vEndCast.setAttribute("width", String((bodyRightEdgeX - bodyLeftEdgeX - 2).toFixed(1)));
    vEndCast.setAttribute("height", "10");
    vEndCast.setAttribute("fill", "url(#neckJointShadowV)");
    vEndCast.setAttribute("pointer-events", "none");
    svg.appendChild(vEndCast);

    renderArtisticNeckDress(svg, {
      formId: artisticForm,
      isVert: true,
      dir: 1,
      nutAxis: nutY,
      endAxis: neckEndY,
      nutPerpA: nutLeftX,
      nutPerpB: nutRightX,
      endPerpA: bodyLeftEdgeX,
      endPerpB: bodyRightEdgeX,
      centerPerp: centerX,
      palette
    });

    renderRegionHoverZones(svg, state, nutY, neckLengthPx, leftX, rightX, true, isLight);

    if (state.shapeMode !== "FULL_NECK" || isChordVoicingActive) {
      const y1 = getPhysicalX(posBounds.startQ, nutY, neckLengthPx, false);
      const y2 = getPhysicalX(posBounds.endQ, nutY, neckLengthPx, false);

      const boxRect = document.createElementNS(SVG_NS, "rect");
      boxRect.setAttribute("x", String(leftX - 15));
      boxRect.setAttribute("y", String(y1 - 16));
      boxRect.setAttribute("width", String((rightX - leftX) + 30));
      boxRect.setAttribute("height", String((y2 - y1) + 32));
      boxRect.setAttribute("rx", "8");
      boxRect.setAttribute("fill", "rgba(201, 154, 73, 0.11)");
      boxRect.setAttribute("stroke", palette.rosetteRing);
      boxRect.setAttribute("stroke-width", "1.8");
      boxRect.setAttribute("stroke-dasharray", "6,4");
      svg.appendChild(boxRect);
    }

    const vNutCast = document.createElementNS(SVG_NS, "rect");
    vNutCast.setAttribute("x", String((nutLeftX - 1).toFixed(1)));
    vNutCast.setAttribute("y", String((nutY + 4.5).toFixed(1)));
    vNutCast.setAttribute("width", String((nutRightX - nutLeftX + 2).toFixed(1)));
    vNutCast.setAttribute("height", "7");
    vNutCast.setAttribute("fill", "url(#neckJointShadowV)");
    vNutCast.setAttribute("pointer-events", "none");
    svg.appendChild(vNutCast);

    const vNutBlock = document.createElementNS(SVG_NS, "rect");
    vNutBlock.setAttribute("x", String((nutLeftX - 2).toFixed(1)));
    vNutBlock.setAttribute("y", String((nutY - 4.8).toFixed(1)));
    vNutBlock.setAttribute("width", String((nutRightX - nutLeftX + 4).toFixed(1)));
    vNutBlock.setAttribute("height", "9.6");
    vNutBlock.setAttribute("rx", "2.2");
    vNutBlock.setAttribute("fill", "url(#ivoryNutGradV)");
    vNutBlock.setAttribute("stroke", "#6e512e");
    vNutBlock.setAttribute("stroke-width", "0.9");
    svg.appendChild(vNutBlock);

    const nutTag = document.createElementNS(SVG_NS, "text");
    nutTag.setAttribute("x", String(leftX - 44));
    nutTag.setAttribute("y", String(nutY + 3.5));
    nutTag.setAttribute("text-anchor", "middle");
    nutTag.setAttribute("fill", extColors.nutTag);
    nutTag.setAttribute("font-size", "9");
    nutTag.setAttribute("font-weight", "800");
    nutTag.textContent = "ANF";
    svg.appendChild(nutTag);

    for (let q = 1; q <= MAX_NECK_Q; q++) {
      const isMicro = q % 2 !== 0;
      if (isMicro && !state.showMicroGuides) continue;
      if (!isMicro && !state.showSemiGuides) continue;

      const gy = getPhysicalX(q, nutY, neckLengthPx, false);
      const gLeft = isTapered ? (scaleVertX(leftX, gy) - 10) : (leftX - 12);
      const gRight = isTapered ? (scaleVertX(rightX, gy) + 10) : (rightX + 12);
      const gLine = document.createElementNS(SVG_NS, "line");
      gLine.setAttribute("x1", String(gLeft.toFixed(1)));
      gLine.setAttribute("y1", String(gy));
      gLine.setAttribute("x2", String(gRight.toFixed(1)));
      gLine.setAttribute("y2", String(gy));
      gLine.setAttribute("stroke", isMicro ? "url(#guideMicroH)" : "url(#guideGoldH)");
      gLine.setAttribute("stroke-width", isMicro ? "0.95" : "1.2");
      if (isMicro) gLine.setAttribute("stroke-dasharray", "2.2,4.5");
      svg.appendChild(gLine);

      if (keySemitones.includes(q)) {
        const inlayDiamond = document.createElementNS(SVG_NS, "polygon");
        const ix = rightX + 23;
        inlayDiamond.setAttribute("points", `${ix},${gy - 4} ${ix + 4},${gy} ${ix},${gy + 4} ${ix - 4},${gy}`);
        inlayDiamond.setAttribute("fill", isMicro ? extColors.inlayMicro : extColors.inlayFixed);
        svg.appendChild(inlayDiamond);
      }

      if (!isMicro || state.showMicroGuides) {
        const lbl = document.createElementNS(SVG_NS, "text");
        lbl.setAttribute("x", String(leftX - 44));
        lbl.setAttribute("y", String(gy + 3.5));
        lbl.setAttribute("text-anchor", "middle");
        lbl.setAttribute("fill", isMicro ? extColors.microLabel : extColors.semiLabel);
        lbl.setAttribute("font-size", isMicro ? "9.5" : "10.5");
        lbl.setAttribute("font-weight", "700");
        lbl.textContent = isMicro ? `${q}q` : `S${q / 2}`;
        svg.appendChild(lbl);
      }
    }

    renderPositionRegionsOverlay(svg, state, nutY, neckLengthPx, leftX, rightX, true, isLight, regionInteractions);

    const courseSpacingX = (rightX - leftX) / 5;
    /** @type {Map<string, { x: number, y: number }>} */
    const coordLookup = new Map();

    // Camadas ordenadas dentro do cabeçote: pinos de madeira -> cordas convergentes & bobinas -> cravelhas externas
    const pegShaftLayer = document.createElementNS(SVG_NS, "g");
    const pegStringLayer = document.createElementNS(SVG_NS, "g");
    const pegHeadLayer = document.createElementNS(SVG_NS, "g");
    const hiddenCartoucheLayer = document.createElementNS(SVG_NS, "g");

    if (showPegbox) {
      svg.appendChild(pegShaftLayer);
      svg.appendChild(pegStringLayer);
    }

    const getVertCourseXAtQ = (/** @type {number} */ courseNum, /** @type {number} */ qVal) => {
      const baseX = coursePositions.get(courseNum);
      if (baseX === undefined) return undefined;
      if (!isTapered) return baseX;
      const yAtQ = getPhysicalX(qVal, nutY, neckLengthPx, false);
      return scaleVertX(baseX, yAtQ);
    };

    tuning.courses.forEach((cObj, cIdx) => {
      const posIndex = state.leftHanded ? cIdx : (5 - cIdx);
      const cxBase = leftX + posIndex * courseSpacingX;
      const cx = scaleVertX(cxBase, nutY);
      const cxFar = scaleVertX(cxBase, soundboardFarY);
      coursePositions.set(cObj.course, cxBase);

      const isWoundBass = cIdx >= 3;
      const vTuner = computeArtisticCourseTuner({
        formId: artisticForm,
        isVert: true,
        slotIndex: posIndex,
        nutAxis: nutY,
        openAxis: openRailY,
        awayDir: -1,
        availAxis: vertAvailAxis,
        centerPerp: centerX,
        openPerp: cx
      });

      if (showPegbox) {
        appendArtisticStringSocket(pegShaftLayer, {
          anchorX: vTuner.anchorX,
          anchorY: vTuner.anchorY,
          nodeX: vTuner.nodeX,
          nodeY: vTuner.nodeY,
          pegStyle,
          isWoundBass
        });

        const pos = renderArtisticTuningNode(pegHeadLayer, {
          nodeX: vTuner.nodeX,
          nodeY: vTuner.nodeY,
          formId: artisticForm,
          school: pegSpecV.school,
          pegStyle,
          courseObj: cObj,
          isVert: true,
          isEn,
          lang: state.lang,
          onPegClick: () => triggerOpenCourseSound(cObj)
        });
        pegPositions.set(cObj.course, { headX: pos.headX, headY: pos.headY, side: vTuner.side });
      } else {
        // Quando o Banjak estiver oculto, os cartuchos clicáveis retornam acima da zona SOLTA
        appendCourseCartouche(hiddenCartoucheLayer, cx, openRailY - 30, cObj.label.replace(" ", ""), {
          width: 38,
          height: 18,
          fontSize: 9.8,
          isLight,
          courseObj: cObj,
          isEn,
          lang: state.lang,
          onClick: () => triggerOpenCourseSound(cObj)
        });
      }

      if (isChordVoicingActive && chordVoicingMap && chordVoicingMap[cObj.course] === null) {
        const mText = document.createElementNS(SVG_NS, "text");
        mText.setAttribute("x", String(cx));
        mText.setAttribute("y", String(openRailY + 5));
        mText.setAttribute("text-anchor", "middle");
        mText.setAttribute("fill", "#ef6b6b");
        mText.setAttribute("font-size", "14");
        mText.setAttribute("font-weight", "800");
        mText.textContent = "✕";
        svg.appendChild(mText);
      }

      [-1.5, 1.5].forEach((offsetX) => {
        if (showPegbox) {
          const strPathD = vTuner.buildStringPath(offsetX);

          const pegStrShadow = document.createElementNS(SVG_NS, "path");
          pegStrShadow.setAttribute("d", strPathD);
          pegStrShadow.setAttribute("transform", "translate(1.2, 1.4)");
          pegStrShadow.setAttribute("fill", "none");
          pegStrShadow.setAttribute("stroke", "rgba(0, 0, 0, 0.42)");
          pegStrShadow.setAttribute("stroke-width", isWoundBass ? "1.75" : "1.3");
          pegStringLayer.appendChild(pegStrShadow);

          const pegStr = document.createElementNS(SVG_NS, "path");
          pegStr.setAttribute("d", strPathD);
          pegStr.setAttribute("fill", "none");
          pegStr.setAttribute("stroke", isWoundBass ? (palette.bassString || "#d49844") : (palette.trebleString || "#e2eaf4"));
          pegStr.setAttribute("stroke-width", isWoundBass ? "1.35" : "1.0");
          pegStr.setAttribute("opacity", isWoundBass ? "0.90" : "0.80");
          pegStringLayer.appendChild(pegStr);
        } else {
          const stubLine = document.createElementNS(SVG_NS, "line");
          stubLine.setAttribute("x1", String(cx + offsetX));
          stubLine.setAttribute("y1", String(openRailY - 16));
          stubLine.setAttribute("x2", String(cx + offsetX));
          stubLine.setAttribute("y2", String(nutY));
          stubLine.setAttribute("stroke", isWoundBass ? "#b8792c" : "#94a3b8");
          stubLine.setAttribute("stroke-width", "1.1");
          stubLine.setAttribute("opacity", "0.52");
          svg.appendChild(stubLine);
        }

        const xStart = cx + offsetX;
        const xEnd = cxFar + offsetX;
        const gauge = isWoundBass
          ? (1.48 + (cIdx - 3) * 0.22)
          : (1.02 + cIdx * 0.11);

        const sShadow = document.createElementNS(SVG_NS, "line");
        sShadow.setAttribute("x1", String((xStart + 1.8).toFixed(1)));
        sShadow.setAttribute("y1", String(nutY));
        sShadow.setAttribute("x2", String((xEnd + 1.8).toFixed(1)));
        sShadow.setAttribute("y2", String(soundboardFarY));
        sShadow.setAttribute("stroke", "rgba(0, 0, 0, 0.44)");
        sShadow.setAttribute("stroke-width", (gauge + 0.35).toFixed(2));
        sShadow.setAttribute("pointer-events", "none");
        svg.appendChild(sShadow);

        const sLine = document.createElementNS(SVG_NS, "line");
        sLine.setAttribute("class", "oud-course-string");
        sLine.setAttribute("data-course", String(cObj.course));
        sLine.setAttribute("data-orient", "V");
        sLine.setAttribute("mask", "url(#sbFadeMaskV)");
        sLine.setAttribute("x1", String(xStart.toFixed(1)));
        sLine.setAttribute("y1", String(nutY));
        sLine.setAttribute("x2", String(xEnd.toFixed(1)));
        sLine.setAttribute("y2", String(soundboardFarY));
        sLine.setAttribute("stroke", isWoundBass ? (palette.bassString || "#cf9344") : (palette.trebleString || "#e8eef6"));
        sLine.setAttribute("stroke-width", gauge.toFixed(2));
        sLine.setAttribute("opacity", isWoundBass ? "0.94" : "0.80");
        svg.appendChild(sLine);

        const sSpec = document.createElementNS(SVG_NS, "line");
        sSpec.setAttribute("x1", String((xStart - 0.3).toFixed(1)));
        sSpec.setAttribute("y1", String(nutY));
        sSpec.setAttribute("x2", String((xEnd - 0.3).toFixed(1)));
        sSpec.setAttribute("y2", String(soundboardFarY));
        sSpec.setAttribute("stroke", isWoundBass ? "rgba(255, 240, 206, 0.46)" : "rgba(255, 255, 255, 0.48)");
        sSpec.setAttribute("stroke-width", isWoundBass ? "0.65" : "0.42");
        if (isWoundBass) sSpec.setAttribute("stroke-dasharray", "1.4,1.3");
        sSpec.setAttribute("pointer-events", "none");
        svg.appendChild(sSpec);
      });

      for (let qFromNut = 0; qFromNut <= MAX_NECK_Q; qFromNut++) {
        const absQ = cObj.abs_q + qFromNut;
        const pitchClassQ = ((absQ % 24) + 24) % 24;
        const offsetFromRoot = ((pitchClassQ - effectiveRootQ) % 24 + 24) % 24;
        if (!activeOffsetMap.has(offsetFromRoot)) continue;

        const noteInfo = activeOffsetMap.get(offsetFromRoot);
        const pcData = PITCH_CLASSES_24[pitchClassQ];
        const shapeEval = evaluateShapeAndFinger(qFromNut, state.shapeMode, state.boxAnchorQ);
        const pivotInfo = evaluateShiftPivot(qFromNut, cIdx, tuning);

        const nodeKey = `${cObj.course}:${qFromNut}`;
        const isUnisonTarget = activeShift && activeShift.type === "UNISON" &&
          ((activeShift.toCourse === cObj.course && activeShift.toQ === qFromNut) ||
           (activeShift.fromCourse === cObj.course && activeShift.fromQ === qFromNut));

        const octMatch = octaveNodeMap.get(nodeKey);
        let isSelectedActiveNote = shapeEval.inBox || Boolean(isUnisonTarget);
        if (isOctaveFilterActive) {
          isSelectedActiveNote = Boolean(octMatch) || Boolean(isUnisonTarget);
        } else if (isChordVoicingActive && chordVoicingMap) {
          isSelectedActiveNote = (chordVoicingMap[cObj.course] === qFromNut) || Boolean(isUnisonTarget);
        }
        if (!isSelectedActiveNote && !state.showGhostNotes) continue;

        const noteFreq = cObj.freq_hz * Math.pow(2, (qFromNut * 50 + noteInfo.centsDev) / 1200);
        if (isChordVoicingActive && isSelectedActiveNote) {
          currentChordVoicingFreqs.push({ course: cObj.course, freq: noteFreq });
        }

        const ny = getPhysicalX(qFromNut, nutY, neckLengthPx, false);
        const nxNote = scaleVertX(cxBase, ny);
        coordLookup.set(nodeKey, { x: nxNote, y: ny });
        registerLiveJewel(absQ, {
          x: nxNote,
          y: ny,
          course: cObj.course,
          qFromNut,
          inBox: isSelectedActiveNote,
          absQ
        });

        if (isSelectedActiveNote) {
          visibleActiveNodes.push({ x: nxNote, y: ny, absQ, modOffsetQ: offsetFromRoot });
        }

        const isRoot = offsetFromRoot === 0;
        const isGhammaz = activeStruct.ghammazOffsets.includes(offsetFromRoot);
        const isPlaybackStepHit = (isOctaveFilterActive && octMatch && highlightedStep === octMatch.stepIndex) ||
          (highlightedRegionKey === nodeKey);

        let displayText = pcData.flat;
        if (state.labelMode === "DEGREE") displayText = octMatch ? octMatch.degree : noteInfo.degree;
        else if (state.labelMode === "FINGER") displayText = String(shapeEval.finger);
        else if (state.labelMode === "ARABIC") displayText = pcData.arabic.slice(0, 5);

        appendNoteJewel(
          svg,
          nxNote,
          ny,
          qFromNut,
          absQ,
          pitchClassQ,
          cObj.course,
          shapeEval.finger,
          isRoot,
          isGhammaz,
          pcData.micro,
          isSelectedActiveNote,
          Boolean(isPlaybackStepHit),
          pivotInfo,
          state.showPositionsMap,
          isLight,
          isEn,
          displayText,
          state.labelMode,
          noteFreq,
          palette,
          selectedPitch,
          onNeckJewelSelect,
          regionInteractions?.onPivotAction
        );
      }
    });

    if (showPegbox) {
      svg.appendChild(pegHeadLayer);
    } else {
      svg.appendChild(hiddenCartoucheLayer);
    }

    if (isOctaveFilterActive) {
      const octPoints = octavePathNodes
        .map(n => {
          const pt = coordLookup.get(`${n.course}:${n.qFromNut}`);
          return pt ? { x: pt.x, y: pt.y, stepIdx: n.stepIndex } : null;
        })
        .filter(Boolean);
      renderConnectedVectorTrail(svg, /** @type {any} */ (octPoints), highlightedStep, "#c49be0");
    } else if (state.mode === "MAQAM" && state.showSayr) {
      const entity = /** @type {any} */ (activeStruct.entity);
      const phrase = entity.sayr_phrases?.[state.sayrPhraseIndex];
      if (phrase) renderSayrMelodicPaths(svg, visibleActiveNodes, phrase.steps, highlightedStep);
    }

    renderHandShiftOverlay(svg, state, activeShift, coordLookup, nutY, neckLengthPx, leftX, rightX, true, isLight);

    updateZahfaContext({
      isVert: true,
      isLeftHanded: state.leftHanded,
      tuning,
      nutCoord: nutY,
      neckLengthPx,
      coursePositions,
      getCoursePerpAtQ: getVertCourseXAtQ,
      activeIntervals: activeStruct.intervals,
      effectiveRootQ,
      zahfaSnapEnabled: /** @type {any} */ (state).zahfaSnap !== false
    });
    bindZahfaSlideController(svg);

    const __liveCtx = {
      isVert: true,
      isLeftHanded: state.leftHanded,
      isLight,
      isEn,
      showPegbox,
      shapeMode: state.shapeMode,
      boxAnchorQ: state.boxAnchorQ,
      tuning,
      nutCoord: nutY,
      neckLengthPx,
      coursePositions,
      getCoursePerpAtQ: getVertCourseXAtQ,
      isTapered,
      pegPositions,
      activeJewelsByAbsQ
    };
    renderFreeChromaticLayer(svg, __liveCtx);
    finalizeLivePitchLayer(svg, __liveCtx);

    currentChordVoicingFreqs.sort((a, b) => b.course - a.course);
    return currentChordVoicingFreqs;
  }

  // =========================================================================
  // MODO HORIZONTAL (1120 x 430) — Centralizado (centerY = 220)
  // =========================================================================
  const nutX = state.leftHanded ? 945 : 175;
  const neckEndX = state.leftHanded ? 155 : 965;
  const neckLengthPx = Math.abs(neckEndX - nutX);
  const topY = 106;
  const bottomY = 334;
  const centerY = (topY + bottomY) / 2;

  const soundboardFarX = state.leftHanded ? 2 : 1118;

  const dir = state.leftHanded ? -1 : 1;
  const awayDir = -dir; // Aponta da pestana em direção à coroa do cabeçote
  const getHorizScaleAtX = (/** @type {number} */ xVal) => {
    const t = (xVal - nutX) / (neckEndX - nutX);
    const tClamped = Math.max(0, t);
    return TAPER_NUT_SCALE + (TAPER_END_SCALE - TAPER_NUT_SCALE) * tClamped;
  };
  const scaleHorizY = (/** @type {number} */ baseY, /** @type {number} */ xVal) =>
    centerY + (baseY - centerY) * getHorizScaleAtX(xVal);

  const nutTopSpan = scaleHorizY(topY, nutX);
  const nutBotSpan = scaleHorizY(bottomY, nutX);
  const endTopSpan = scaleHorizY(topY, neckEndX);
  const endBotSpan = scaleHorizY(bottomY, neckEndX);

  const nutTopY = nutTopSpan - 12;
  const nutBotY = nutBotSpan + 12;
  const bodyTopY = endTopSpan - 22;
  const bodyBotY = endBotSpan + 22;

  // Junção tangente C¹ às laterais do braço cônico + bojo em pera orgânica com fade suave (sem pontas)
  const sbStartX = neckEndX - dir * 34;
  const sbStartT = (sbStartX - nutX) / (neckEndX - nutX);
  const sbStartTopY = nutTopY + (bodyTopY - nutTopY) * sbStartT;
  const sbStartBotY = nutBotY + (bodyBotY - nutBotY) * sbStartT;
  const neckTopSlopeH = (bodyTopY - nutTopY) / neckLengthPx; // inclinação natural do braço cônico (< 0 no topo)
  const sbTopY = 44;
  const sbBotY = 396;
  const sbBellyX = neckEndX + dir * 87;

  const rosetteCenterX = state.leftHanded ? 84 : 1036;
  renderArtisticSoundboard(svg, {
    formId: artisticForm,
    isVert: false,
    dir,
    axisOrigin: neckEndX,
    farAxis: soundboardFarX,
    centerPerp: centerY,
    neckStartU: Math.abs(sbStartX - neckEndX) * -1,
    neckHalfPerpAtStart: (sbStartBotY - sbStartTopY) * 0.5,
    neckHalfPerpAtEnd: (bodyBotY - bodyTopY) * 0.5,
    maxHalfPerp: 178,
    rosetteU: Math.abs(rosetteCenterX - neckEndX),
    palette,
    pegStyle,
    isDigitalSurface,
    isBlueprintSurface,
    maskId: "sbFadeMaskH"
  });
  renderArtisticAcousticFocal(svg, {
    formId: artisticForm,
    isVert: false,
    dir,
    axisOrigin: neckEndX,
    farAxis: soundboardFarX,
    centerPerp: centerY,
    focalX: rosetteCenterX,
    focalY: centerY,
    focalRadius: 38,
    maxHalfPerp: 178,
    palette,
    onRosetteClick
  });

  const openRailX = getPhysicalX(0, nutX, neckLengthPx, state.leftHanded);

  // Geometria anatômica afunilada do Banjak Horizontal (base larga na pestana -> ponta estreita abraçando bobinas)
  const pegSpecH = getPegboxSchoolProfile(pegTraditionKey, pegStyle);
  const nutHalfWH = (nutBotY - nutTopY) * 0.5;
  const shoulderX = nutX + awayDir * 126;
  const horizAvailAxis = Math.max(108, Math.abs(openRailX - (state.leftHanded ? 1086 : 34)));

  if (showPegbox) {
    renderHorizontalPegboxBody(svg, {
      traditionKey: pegTraditionKey,
      pegStyle,
      palette,
      nutX,
      openAxis: openRailX,
      nutTopY,
      nutBotY,
      shoulderX,
      centerY,
      awayDir,
      artisticForm
    });
  }

  // Eixo sutil de corda solta (sem caixa tracejada artificial cortando o Banjak)
  const openAxisLine = document.createElementNS(SVG_NS, "line");
  openAxisLine.setAttribute("x1", String(openRailX.toFixed(1)));
  openAxisLine.setAttribute("y1", String((nutTopY + 12).toFixed(1)));
  openAxisLine.setAttribute("x2", String(openRailX.toFixed(1)));
  openAxisLine.setAttribute("y2", String((nutBotY - 12).toFixed(1)));
  openAxisLine.setAttribute("stroke", "url(#guideGoldV)");
  openAxisLine.setAttribute("stroke-width", "0.95");
  openAxisLine.setAttribute("stroke-dasharray", "1.5,3.5");
  openAxisLine.setAttribute("opacity", showPegbox ? "0.42" : "0.60");
  svg.appendChild(openAxisLine);

  const openLbl = document.createElementNS(SVG_NS, "text");
  openLbl.setAttribute("x", String(openRailX));
  openLbl.setAttribute("y", String(bodyBotY + 28));
  openLbl.setAttribute("text-anchor", "middle");
  openLbl.setAttribute("fill", extColors.courseLabel);
  openLbl.setAttribute("font-size", "9.5");
  openLbl.setAttribute("font-weight", "800");
  openLbl.textContent = isEn ? "OPEN (0)" : "SOLTA (0)";
  svg.appendChild(openLbl);

  const neckPts = `${nutX},${nutTopY.toFixed(1)} ${neckEndX},${bodyTopY.toFixed(1)} ${neckEndX},${bodyBotY.toFixed(1)} ${nutX},${nutBotY.toFixed(1)}`;
  const neckPolygon = document.createElementNS(SVG_NS, "polygon");
  neckPolygon.setAttribute("class", "oud-neck-polygon");
  neckPolygon.setAttribute("points", neckPts);
  neckPolygon.setAttribute("fill", "url(#ebonyGrad)");
  neckPolygon.setAttribute("stroke", palette.rosetteRing);
  neckPolygon.setAttribute("stroke-width", "1.4");
  neckPolygon.setAttribute("stroke-opacity", "0.82");
  svg.appendChild(neckPolygon);

  if (!isDigitalSurface) {
    const neckGrain = document.createElementNS(SVG_NS, "polygon");
    neckGrain.setAttribute("points", neckPts);
    neckGrain.setAttribute("fill", "#2c221b");
    neckGrain.setAttribute("filter", "url(#woodGrainEbony)");
    neckGrain.setAttribute("pointer-events", "none");
    svg.appendChild(neckGrain);
  } else if (isBlueprintSurface) {
    const neckGrid = document.createElementNS(SVG_NS, "polygon");
    neckGrid.setAttribute("points", neckPts);
    neckGrid.setAttribute("fill", "url(#blueprintGrid)");
    neckGrid.setAttribute("opacity", "0.55");
    neckGrid.setAttribute("pointer-events", "none");
    svg.appendChild(neckGrid);
  }

  const neckSheen = document.createElementNS(SVG_NS, "polygon");
  neckSheen.setAttribute("points", neckPts);
  neckSheen.setAttribute("fill", "url(#ebonySheen)");
  neckSheen.setAttribute("pointer-events", "none");
  svg.appendChild(neckSheen);

  // Sombra da ponta do espelho projetada sobre a Raqma/tampo + colar dourado na junção
  const endCast = document.createElementNS(SVG_NS, "rect");
  endCast.setAttribute("x", String((dir > 0 ? neckEndX : neckEndX - 10).toFixed(1)));
  endCast.setAttribute("y", String((bodyTopY + 1).toFixed(1)));
  endCast.setAttribute("width", "10");
  endCast.setAttribute("height", String((bodyBotY - bodyTopY - 2).toFixed(1)));
  endCast.setAttribute("fill", "url(#neckJointShadowH)");
  endCast.setAttribute("pointer-events", "none");
  svg.appendChild(endCast);

  renderArtisticNeckDress(svg, {
    formId: artisticForm,
    isVert: false,
    dir,
    nutAxis: nutX,
    endAxis: neckEndX,
    nutPerpA: nutTopY,
    nutPerpB: nutBotY,
    endPerpA: bodyTopY,
    endPerpB: bodyBotY,
    centerPerp: centerY,
    palette
  });

  renderRegionHoverZones(svg, state, nutX, neckLengthPx, bodyTopY, bodyBotY, false, isLight);

  if (state.shapeMode !== "FULL_NECK" || isChordVoicingActive) {
    const x1 = getPhysicalX(posBounds.startQ, nutX, neckLengthPx, state.leftHanded);
    const x2 = getPhysicalX(posBounds.endQ, nutX, neckLengthPx, state.leftHanded);
    const rectX = Math.min(x1, x2) - 16;
    const rectW = Math.abs(x2 - x1) + 32;

    const boxRect = document.createElementNS(SVG_NS, "rect");
    boxRect.setAttribute("x", String(rectX));
    boxRect.setAttribute("y", String(bodyTopY + 6));
    boxRect.setAttribute("width", String(rectW));
    boxRect.setAttribute("height", String(bodyBotY - bodyTopY - 12));
    boxRect.setAttribute("rx", "12");
    boxRect.setAttribute("fill", "url(#activeZoneGrad)");
    boxRect.setAttribute("stroke", palette.rosetteRing);
    boxRect.setAttribute("stroke-width", "1.1");
    boxRect.setAttribute("stroke-opacity", "0.52");
    boxRect.setAttribute("stroke-dasharray", "3,4");
    svg.appendChild(boxRect);
  }

  // Sombra da pestana projetada sobre o início do espelho de ébano
  const nutCastShadow = document.createElementNS(SVG_NS, "rect");
  nutCastShadow.setAttribute("x", String((dir > 0 ? nutX + 4.5 : nutX - 11.5).toFixed(1)));
  nutCastShadow.setAttribute("y", String((nutTopY - 1).toFixed(1)));
  nutCastShadow.setAttribute("width", "7");
  nutCastShadow.setAttribute("height", String((nutBotY - nutTopY + 2).toFixed(1)));
  nutCastShadow.setAttribute("fill", "url(#neckJointShadowH)");
  nutCastShadow.setAttribute("pointer-events", "none");
  svg.appendChild(nutCastShadow);

  // Pestana (Anf) esculpida em marfim/osso 3D com chanfro luminoso
  const nutBlock = document.createElementNS(SVG_NS, "rect");
  nutBlock.setAttribute("x", String((nutX - 4.8).toFixed(1)));
  nutBlock.setAttribute("y", String((nutTopY - 2.5).toFixed(1)));
  nutBlock.setAttribute("width", "9.6");
  nutBlock.setAttribute("height", String((nutBotY - nutTopY + 5).toFixed(1)));
  nutBlock.setAttribute("rx", "2.2");
  nutBlock.setAttribute("fill", "url(#ivoryNutGradH)");
  nutBlock.setAttribute("stroke", "#6e512e");
  nutBlock.setAttribute("stroke-width", "0.9");
  svg.appendChild(nutBlock);

  const nutSpec = document.createElementNS(SVG_NS, "line");
  nutSpec.setAttribute("x1", String((nutX - 1.4).toFixed(1)));
  nutSpec.setAttribute("y1", String((nutTopY - 1).toFixed(1)));
  nutSpec.setAttribute("x2", String((nutX - 1.4).toFixed(1)));
  nutSpec.setAttribute("y2", String((nutBotY + 1).toFixed(1)));
  nutSpec.setAttribute("stroke", "rgba(255, 255, 255, 0.72)");
  nutSpec.setAttribute("stroke-width", "1.1");
  svg.appendChild(nutSpec);

  const nutTag = document.createElementNS(SVG_NS, "text");
  nutTag.setAttribute("x", String(nutX));
  nutTag.setAttribute("y", String(nutTopY - 11));
  nutTag.setAttribute("text-anchor", "middle");
  nutTag.setAttribute("fill", extColors.nutTag);
  nutTag.setAttribute("font-size", "9.2");
  nutTag.setAttribute("font-weight", "800");
  nutTag.textContent = t(state.lang, "nutTagLabel");
  svg.appendChild(nutTag);

  for (let q = 1; q <= MAX_NECK_Q; q++) {
    const isMicro = q % 2 !== 0;
    if (isMicro && !state.showMicroGuides) continue;
    if (!isMicro && !state.showSemiGuides) continue;

    const gx = getPhysicalX(q, nutX, neckLengthPx, state.leftHanded);
    const gTop = isTapered ? (scaleHorizY(topY, gx) - 10) : (nutTopY + 6);
    const gBot = isTapered ? (scaleHorizY(bottomY, gx) + 10) : (nutBotY - 6);
    const gLine = document.createElementNS(SVG_NS, "line");
    gLine.setAttribute("x1", String(gx));
    gLine.setAttribute("y1", String(gTop.toFixed(1)));
    gLine.setAttribute("x2", String(gx));
    gLine.setAttribute("y2", String(gBot.toFixed(1)));
    gLine.setAttribute("stroke", isMicro ? "url(#guideMicroV)" : "url(#guideGoldV)");
    gLine.setAttribute("stroke-width", isMicro ? "0.95" : "1.2");
    if (isMicro) gLine.setAttribute("stroke-dasharray", "2.2,4.5");
    svg.appendChild(gLine);

    if (keySemitones.includes(q)) {
      const inlayStar = document.createElementNS(SVG_NS, "polygon");
      const iy = bodyTopY - 5.5;
      const rO = 4.8;
      const rI = 1.8;
      inlayStar.setAttribute(
        "points",
        `${gx},${iy - rO} ${gx + rI},${iy - rI} ${gx + rO},${iy} ${gx + rI},${iy + rI} ${gx},${iy + rO} ${gx - rI},${iy + rI} ${gx - rO},${iy} ${gx - rI},${iy - rI}`
      );
      inlayStar.setAttribute("fill", isMicro ? extColors.inlayMicro : "#f5ebd6");
      inlayStar.setAttribute("stroke", "url(#goldBezelGrad)");
      inlayStar.setAttribute("stroke-width", "0.65");
      svg.appendChild(inlayStar);
    }

    if (!isMicro || state.showMicroGuides) {
      const lbl = document.createElementNS(SVG_NS, "text");
      lbl.setAttribute("x", String(gx));
      lbl.setAttribute("y", String(bodyBotY + 28));
      lbl.setAttribute("text-anchor", "middle");
      lbl.setAttribute("fill", isMicro ? extColors.microLabel : extColors.semiLabel);
      lbl.setAttribute("font-size", isMicro ? "9.5" : "10.5");
      lbl.setAttribute("font-weight", "700");
      lbl.textContent = isMicro ? `${q}q` : `S${q / 2}`;
      svg.appendChild(lbl);
    }
  }

  renderPositionRegionsOverlay(svg, state, nutX, neckLengthPx, bodyTopY, bodyBotY, false, isLight, regionInteractions);

  const courseSpacing = (bottomY - topY) / 5;
  /** @type {Map<string, { x: number, y: number }>} */
  const coordLookup = new Map();

  // Camadas ordenadas: pinos de madeira no fundo da câmara -> cordas convergentes & bobinas -> cravelhas externas
  const pegShaftLayer = document.createElementNS(SVG_NS, "g");
  const pegStringLayer = document.createElementNS(SVG_NS, "g");
  const pegHeadLayer = document.createElementNS(SVG_NS, "g");
  const hiddenCartoucheLayer = document.createElementNS(SVG_NS, "g");

  if (showPegbox) {
    svg.appendChild(pegShaftLayer);
    svg.appendChild(pegStringLayer);
  }

  const getHorizCourseYAtQ = (/** @type {number} */ courseNum, /** @type {number} */ qVal) => {
    const baseY = coursePositions.get(courseNum);
    if (baseY === undefined) return undefined;
    if (!isTapered) return baseY;
    const xAtQ = getPhysicalX(qVal, nutX, neckLengthPx, state.leftHanded);
    return scaleHorizY(baseY, xAtQ);
  };

  tuning.courses.forEach((cObj, cIdx) => {
    const cyBase = topY + cIdx * courseSpacing;
    const cy = scaleHorizY(cyBase, nutX);
    const cyFar = scaleHorizY(cyBase, soundboardFarX);
    coursePositions.set(cObj.course, cyBase);

    const isWoundBass = cIdx >= 3;
    const hTuner = computeArtisticCourseTuner({
      formId: artisticForm,
      isVert: false,
      slotIndex: cIdx,
      nutAxis: nutX,
      openAxis: openRailX,
      awayDir,
      availAxis: horizAvailAxis,
      centerPerp: centerY,
      openPerp: cy
    });

    if (showPegbox) {
      appendArtisticStringSocket(pegShaftLayer, {
        anchorX: hTuner.anchorX,
        anchorY: hTuner.anchorY,
        nodeX: hTuner.nodeX,
        nodeY: hTuner.nodeY,
        pegStyle,
        isWoundBass
      });

      const pos = renderArtisticTuningNode(pegHeadLayer, {
        nodeX: hTuner.nodeX,
        nodeY: hTuner.nodeY,
        formId: artisticForm,
        school: pegSpecH.school,
        pegStyle,
        courseObj: cObj,
        isVert: false,
        isEn,
        lang: state.lang,
        onPegClick: () => triggerOpenCourseSound(cObj)
      });
      pegPositions.set(cObj.course, { headX: pos.headX, headY: pos.headY, side: hTuner.side });
    } else {
      // Quando o Banjak estiver oculto, os cartuchos clicáveis voltam ao lado da zona SOLTA
      appendCourseCartouche(hiddenCartoucheLayer, openRailX + awayDir * 44, cy, cObj.label, {
        width: 44,
        height: 19,
        fontSize: 10.6,
        isLight,
        courseObj: cObj,
        isEn,
        lang: state.lang,
        onClick: () => triggerOpenCourseSound(cObj)
      });
    }

    if (isChordVoicingActive && chordVoicingMap && chordVoicingMap[cObj.course] === null) {
      const mText = document.createElementNS(SVG_NS, "text");
      mText.setAttribute("x", String(openRailX));
      mText.setAttribute("y", String(cy + 5));
      mText.setAttribute("text-anchor", "middle");
      mText.setAttribute("fill", "#ef6b6b");
      mText.setAttribute("font-size", "14");
      mText.setAttribute("font-weight", "800");
      mText.textContent = "✕";
      svg.appendChild(mText);
    }

    [-1.6, 1.6].forEach((offsetY) => {
      if (showPegbox) {
        const strPathD = hTuner.buildStringPath(offsetY);

        const pegStrShadow = document.createElementNS(SVG_NS, "path");
        pegStrShadow.setAttribute("d", strPathD);
        pegStrShadow.setAttribute("transform", "translate(1.2, 1.8)");
        pegStrShadow.setAttribute("fill", "none");
        pegStrShadow.setAttribute("stroke", "rgba(0, 0, 0, 0.44)");
        pegStrShadow.setAttribute("stroke-width", isWoundBass ? "1.8" : "1.35");
        pegStringLayer.appendChild(pegStrShadow);

        const pegStr = document.createElementNS(SVG_NS, "path");
        pegStr.setAttribute("d", strPathD);
        pegStr.setAttribute("fill", "none");
        pegStr.setAttribute("stroke", isWoundBass ? (palette.bassString || "#d49844") : (palette.trebleString || "#e2eaf4"));
        pegStr.setAttribute("stroke-width", isWoundBass ? "1.4" : "1.0");
        pegStr.setAttribute("opacity", isWoundBass ? "0.90" : "0.80");
        pegStringLayer.appendChild(pegStr);
      } else {
        const stubLine = document.createElementNS(SVG_NS, "line");
        stubLine.setAttribute("x1", String(openRailX - dir * 18));
        stubLine.setAttribute("y1", String(cy + offsetY));
        stubLine.setAttribute("x2", String(nutX));
        stubLine.setAttribute("y2", String(cy + offsetY));
        stubLine.setAttribute("stroke", isWoundBass ? "#b8792c" : "#94a3b8");
        stubLine.setAttribute("stroke-width", "1.1");
        stubLine.setAttribute("opacity", "0.52");
        svg.appendChild(stubLine);
      }

      const yStart = cy + offsetY;
      const yEnd = cyFar + offsetY;
      const gauge = isWoundBass
        ? (1.48 + (cIdx - 3) * 0.22)
        : (1.02 + cIdx * 0.11);

      // Sulco gravado na pestana de marfim
      const nutSlot = document.createElementNS(SVG_NS, "line");
      nutSlot.setAttribute("x1", String((nutX - 4.4).toFixed(1)));
      nutSlot.setAttribute("y1", String(yStart.toFixed(1)));
      nutSlot.setAttribute("x2", String((nutX + 4.4).toFixed(1)));
      nutSlot.setAttribute("y2", String(yStart.toFixed(1)));
      nutSlot.setAttribute("stroke", "rgba(56, 36, 18, 0.58)");
      nutSlot.setAttribute("stroke-width", (gauge * 0.85).toFixed(2));
      nutSlot.setAttribute("pointer-events", "none");
      svg.appendChild(nutSlot);

      // Sombra projetada da corda sobre o espelho de ébano e tampo
      const sShadow = document.createElementNS(SVG_NS, "line");
      sShadow.setAttribute("x1", String(nutX));
      sShadow.setAttribute("y1", String((yStart + 2.0).toFixed(1)));
      sShadow.setAttribute("x2", String(soundboardFarX));
      sShadow.setAttribute("y2", String((yEnd + 2.0).toFixed(1)));
      sShadow.setAttribute("stroke", "rgba(0, 0, 0, 0.44)");
      sShadow.setAttribute("stroke-width", (gauge + 0.35).toFixed(2));
      sShadow.setAttribute("pointer-events", "none");
      svg.appendChild(sShadow);

      // Corda física principal (mantém classe & data-attrs do liveNeckFx.js)
      const sLine = document.createElementNS(SVG_NS, "line");
      sLine.setAttribute("class", "oud-course-string");
      sLine.setAttribute("data-course", String(cObj.course));
      sLine.setAttribute("data-orient", "H");
      sLine.setAttribute("mask", "url(#sbFadeMaskH)");
      sLine.setAttribute("x1", String(nutX));
      sLine.setAttribute("y1", String(yStart.toFixed(1)));
      sLine.setAttribute("x2", String(soundboardFarX));
      sLine.setAttribute("y2", String(yEnd.toFixed(1)));
      sLine.setAttribute("stroke", isWoundBass ? (palette.bassString || "#cf9344") : (palette.trebleString || "#e8eef6"));
      sLine.setAttribute("stroke-width", gauge.toFixed(2));
      sLine.setAttribute("opacity", isWoundBass ? "0.94" : "0.80");
      svg.appendChild(sLine);

      // Micro-trama helicoidal nos bordões enrolados vs. reflexo especular nas agudas de nylon
      const sSpec = document.createElementNS(SVG_NS, "line");
      sSpec.setAttribute("x1", String(nutX));
      sSpec.setAttribute("y1", String((yStart - 0.32).toFixed(1)));
      sSpec.setAttribute("x2", String(soundboardFarX));
      sSpec.setAttribute("y2", String((yEnd - 0.32).toFixed(1)));
      sSpec.setAttribute("stroke", isWoundBass ? "rgba(255, 240, 206, 0.46)" : "rgba(255, 255, 255, 0.48)");
      sSpec.setAttribute("stroke-width", isWoundBass ? "0.65" : "0.42");
      if (isWoundBass) sSpec.setAttribute("stroke-dasharray", "1.4,1.3");
      sSpec.setAttribute("pointer-events", "none");
      svg.appendChild(sSpec);
    });

    for (let qFromNut = 0; qFromNut <= MAX_NECK_Q; qFromNut++) {
      const absQ = cObj.abs_q + qFromNut;
      const pitchClassQ = ((absQ % 24) + 24) % 24;
      const offsetFromRoot = ((pitchClassQ - effectiveRootQ) % 24 + 24) % 24;
      if (!activeOffsetMap.has(offsetFromRoot)) continue;

      const noteInfo = activeOffsetMap.get(offsetFromRoot);
      const pcData = PITCH_CLASSES_24[pitchClassQ];
      const shapeEval = evaluateShapeAndFinger(qFromNut, state.shapeMode, state.boxAnchorQ);
      const pivotInfo = evaluateShiftPivot(qFromNut, cIdx, tuning);

      const nodeKey = `${cObj.course}:${qFromNut}`;
      const isUnisonTarget = activeShift && activeShift.type === "UNISON" &&
        ((activeShift.toCourse === cObj.course && activeShift.toQ === qFromNut) ||
         (activeShift.fromCourse === cObj.course && activeShift.fromQ === qFromNut));

      const octMatch = octaveNodeMap.get(nodeKey);
      let isSelectedActiveNote = shapeEval.inBox || Boolean(isUnisonTarget);
      if (isOctaveFilterActive) {
        isSelectedActiveNote = Boolean(octMatch) || Boolean(isUnisonTarget);
      } else if (isChordVoicingActive && chordVoicingMap) {
        isSelectedActiveNote = (chordVoicingMap[cObj.course] === qFromNut) || Boolean(isUnisonTarget);
      }
      if (!isSelectedActiveNote && !state.showGhostNotes) continue;

      const noteFreq = cObj.freq_hz * Math.pow(2, (qFromNut * 50 + noteInfo.centsDev) / 1200);
      if (isChordVoicingActive && isSelectedActiveNote) {
        currentChordVoicingFreqs.push({ course: cObj.course, freq: noteFreq });
      }

      const nx = getPhysicalX(qFromNut, nutX, neckLengthPx, state.leftHanded);
      const nyNote = scaleHorizY(cyBase, nx);
      coordLookup.set(nodeKey, { x: nx, y: nyNote });
      registerLiveJewel(absQ, {
        x: nx,
        y: nyNote,
        course: cObj.course,
        qFromNut,
        inBox: isSelectedActiveNote,
        absQ
      });

      if (isSelectedActiveNote) {
        visibleActiveNodes.push({ x: nx, y: nyNote, absQ, modOffsetQ: offsetFromRoot });
      }

      const isRoot = offsetFromRoot === 0;
      const isGhammaz = activeStruct.ghammazOffsets.includes(offsetFromRoot);
      const isPlaybackStepHit = (isOctaveFilterActive && octMatch && highlightedStep === octMatch.stepIndex) ||
        (highlightedRegionKey === nodeKey);

      let displayText = pcData.flat;
      if (state.labelMode === "DEGREE") displayText = octMatch ? octMatch.degree : noteInfo.degree;
      else if (state.labelMode === "FINGER") displayText = String(shapeEval.finger);
      else if (state.labelMode === "ARABIC") displayText = pcData.arabic.slice(0, 5);

      appendNoteJewel(
        svg,
        nx,
        nyNote,
        qFromNut,
        absQ,
        pitchClassQ,
        cObj.course,
        shapeEval.finger,
        isRoot,
        isGhammaz,
        pcData.micro,
        isSelectedActiveNote,
        Boolean(isPlaybackStepHit),
        pivotInfo,
        state.showPositionsMap,
        isLight,
        isEn,
        displayText,
        state.labelMode,
        noteFreq,
        palette,
        selectedPitch,
        onNeckJewelSelect,
        regionInteractions?.onPivotAction
      );
    }
  });

  if (showPegbox) {
    svg.appendChild(pegHeadLayer);
  } else {
    svg.appendChild(hiddenCartoucheLayer);
  }

  if (isOctaveFilterActive) {
    const octPoints = octavePathNodes
      .map(n => {
        const pt = coordLookup.get(`${n.course}:${n.qFromNut}`);
        return pt ? { x: pt.x, y: pt.y, stepIdx: n.stepIndex } : null;
      })
      .filter(Boolean);
    renderConnectedVectorTrail(svg, /** @type {any} */ (octPoints), highlightedStep, "#c49be0");
  } else if (state.mode === "MAQAM" && state.showSayr) {
    const entity = /** @type {any} */ (activeStruct.entity);
    const phrase = entity.sayr_phrases?.[state.sayrPhraseIndex];
    if (phrase) renderSayrMelodicPaths(svg, visibleActiveNodes, phrase.steps, highlightedStep);
  }

  renderHandShiftOverlay(svg, state, activeShift, coordLookup, nutX, neckLengthPx, bodyTopY, bodyBotY, false, isLight);

  updateZahfaContext({
    isVert: false,
    isLeftHanded: state.leftHanded,
    tuning,
    nutCoord: nutX,
    neckLengthPx,
    coursePositions,
    getCoursePerpAtQ: getHorizCourseYAtQ,
    activeIntervals: activeStruct.intervals,
    effectiveRootQ,
    zahfaSnapEnabled: /** @type {any} */ (state).zahfaSnap !== false
  });
  bindZahfaSlideController(svg);

  const __liveCtx = {
    isVert: false,
    isLeftHanded: state.leftHanded,
    isLight,
    isEn,
    showPegbox,
    shapeMode: state.shapeMode,
    boxAnchorQ: state.boxAnchorQ,
    tuning,
    nutCoord: nutX,
    neckLengthPx,
    coursePositions,
    getCoursePerpAtQ: getHorizCourseYAtQ,
    isTapered,
    pegPositions,
    activeJewelsByAbsQ
  };
  renderFreeChromaticLayer(svg, __liveCtx);
  finalizeLivePitchLayer(svg, __liveCtx);

  currentChordVoicingFreqs.sort((a, b) => b.course - a.course);
  return currentChordVoicingFreqs;
}
