import { t } from "../core/i18n.js";
// @ts-check
/**
 * pegboxRenderer.js — Luthieria artesanal do cabeçote (Banjak) e cravelhas (Mafatih)
 * com diferenciação orgânica para as 3 escolas: Damasco, Cairo e Istambul.
 */

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Paletas e perfis artesanais do cabeçote (Banjak) e cravelhas (Mafatih)
 * alinhados às 3 escolas de luthieria do aplicativo.
 */
export const PEGBOX_STYLES = {
  damascus: {
    schoolKey: "damascus",
    banjakProfile: "levant_lyre",
    pegProfile: "trilobe_tulip",
    woodLight: "#4c311f",
    woodMid: "#2c1b10",
    woodDark: "#150c07",
    chamberTop: "#090604",
    chamberBot: "#17100b",
    purfling: "#e8decb",
    purflingOpacity: "0.80",
    purflingDash: "6,3,1.8,3",
    trim: "#d4a84f",
    pegLight: "#362b25",
    pegDark: "#100b09",
    collar: "#dfb55e",
    eye: "#f4ecdc",
    crownShape: "octagram"
  },
  cairo: {
    schoolKey: "cairo",
    banjakProfile: "imperial_chalice",
    pegProfile: "baroque_petal",
    woodLight: "#6a3b1d",
    woodMid: "#3f200e",
    woodDark: "#1c0d06",
    chamberTop: "#0d0603",
    chamberBot: "#201209",
    purfling: "#f0d49b",
    purflingOpacity: "0.84",
    purflingDash: "4,2.2",
    trim: "#e4aa44",
    pegLight: "#69371b",
    pegDark: "#241006",
    collar: "#f0c25d",
    eye: "#fff3dd",
    crownShape: "rosette"
  },
  istanbul: {
    schoolKey: "istanbul",
    banjakProfile: "ottoman_slender",
    pegProfile: "ottoman_finial",
    woodLight: "#332d32",
    woodMid: "#1d191d",
    woodDark: "#0c0a0d",
    chamberTop: "#050407",
    chamberBot: "#131015",
    purfling: "#e1dbd0",
    purflingOpacity: "0.68",
    purflingDash: "",
    trim: "#c9a86e",
    pegLight: "#2c272c",
    pegDark: "#0a080b",
    collar: "#e0d9cc",
    eye: "#f5efe4",
    crownShape: "lozenge"
  }
};

/**
 * Gera os vértices de um octagrama regular (estrela de 8 pontas / Rub el Hizb).
 * @param {number} cx
 * @param {number} cy
 * @param {number} outerR
 * @param {number} innerR
 * @returns {string}
 */
export function createOctagramStarPath(cx, cy, outerR, innerR) {
  const points = [];
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 8 - Math.PI / 2;
    points.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return points.join(" ");
}

/**
 * Separa o rótulo da ordem (ex.: "6ª C") em ordinal + cifra para tipografia nas cabeças das cravelhas.
 * @param {string} label
 */
function parseCourseLabel(label) {
  const parts = String(label || "").trim().split(/\s+/);
  if (parts.length >= 2) {
    return { ord: parts[0], note: parts.slice(1).join("") };
  }
  return { ord: "", note: parts[0] || "" };
}

/**
 * Desenha o corpo do cabeçote (Banjak) em modo VERTICAL, variando silhueta,
 * marchetaria e medalhões conforme a escola ativa (Damasco, Cairo ou Istambul).
 *
 * @param {SVGElement} svg
 * @param {{
 *   traditionKey: "damascus"|"cairo"|"istanbul",
 *   pegStyle: any,
 *   nutY: number,
 *   nutLeftX: number,
 *   nutRightX: number,
 *   shoulderY: number,
 *   shoulderLeftX: number,
 *   shoulderRightX: number,
 *   capPeakY: number,
 *   capDipY: number,
 *   centerX: number
 * }} cfg
 */
export function renderVerticalPegboxBody(svg, cfg) {
  const {
    traditionKey,
    pegStyle,
    nutY,
    nutLeftX,
    nutRightX,
    shoulderY,
    shoulderLeftX,
    shoulderRightX,
    capPeakY,
    capDipY,
    centerX
  } = cfg;

  const school = traditionKey === "cairo" || traditionKey === "istanbul" ? traditionKey : "damascus";
  const pegboxG = document.createElementNS(SVG_NS, "g");
  pegboxG.setAttribute("class", "oud-pegbox-group");
  pegboxG.setAttribute("data-banjak-school", school);

  const midY = (nutY + shoulderY) / 2;
  let bodyD = "";
  let chamberD = "";

  if (school === "cairo") {
    // Cairo: cálice imperial mais opulento com volutas amplas e coroa dupla esculpida
    const cPeakY = capPeakY - 3;
    const cDipY = capDipY - 2;
    bodyD = `M ${nutLeftX.toFixed(1)},${nutY} C ${(nutLeftX + 10).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderLeftX - 7).toFixed(1)},${(midY - 10).toFixed(1)} ${(shoulderLeftX - 2).toFixed(1)},${shoulderY} C ${(shoulderLeftX - 9).toFixed(1)},${cPeakY} ${(shoulderLeftX + 26).toFixed(1)},${(cPeakY - 3).toFixed(1)} ${(centerX - 14).toFixed(1)},${cDipY} Q ${centerX.toFixed(1)},${(cDipY - 6).toFixed(1)} ${(centerX + 14).toFixed(1)},${cDipY} C ${(shoulderRightX - 26).toFixed(1)},${(cPeakY - 3).toFixed(1)} ${(shoulderRightX + 9).toFixed(1)},${cPeakY} ${(shoulderRightX + 2).toFixed(1)},${shoulderY} C ${(shoulderRightX + 7).toFixed(1)},${(midY - 10).toFixed(1)} ${(nutRightX - 10).toFixed(1)},${(nutY - 34).toFixed(1)} ${nutRightX.toFixed(1)},${nutY} Z`;
    chamberD = `M ${(nutLeftX + 11.5).toFixed(1)},${nutY - 2} C ${(nutLeftX + 19).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderLeftX + 7).toFixed(1)},${(midY - 8).toFixed(1)} ${(shoulderLeftX + 12).toFixed(1)},${shoulderY + 5} Q ${(centerX - 18).toFixed(1)},${shoulderY + 11} ${centerX.toFixed(1)},${shoulderY + 6} Q ${(centerX + 18).toFixed(1)},${shoulderY + 11} ${(shoulderRightX - 12).toFixed(1)},${shoulderY + 5} C ${(shoulderRightX - 7).toFixed(1)},${(midY - 8).toFixed(1)} ${(nutRightX - 19).toFixed(1)},${(nutY - 34).toFixed(1)} ${(nutRightX - 11.5).toFixed(1)},${nutY - 2} Z`;
  } else if (school === "istanbul") {
    // Istambul: lira otomana esguia com arremate refinado e ombros contidos
    const iPeakY = capPeakY + 3;
    const iDipY = capDipY + 1;
    bodyD = `M ${nutLeftX.toFixed(1)},${nutY} C ${(nutLeftX + 7).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderLeftX - 1).toFixed(1)},${(midY - 14).toFixed(1)} ${(shoulderLeftX + 2).toFixed(1)},${shoulderY} C ${(shoulderLeftX + 1).toFixed(1)},${iPeakY} ${(shoulderLeftX + 22).toFixed(1)},${iPeakY} ${(centerX - 16).toFixed(1)},${iDipY} L ${centerX.toFixed(1)},${(iDipY + 2).toFixed(1)} L ${(centerX + 16).toFixed(1)},${iDipY} C ${(shoulderRightX - 22).toFixed(1)},${iPeakY} ${(shoulderRightX - 1).toFixed(1)},${iPeakY} ${(shoulderRightX - 2).toFixed(1)},${shoulderY} C ${(shoulderRightX + 1).toFixed(1)},${(midY - 14).toFixed(1)} ${(nutRightX - 7).toFixed(1)},${(nutY - 34).toFixed(1)} ${nutRightX.toFixed(1)},${nutY} Z`;
    chamberD = `M ${(nutLeftX + 11.5).toFixed(1)},${nutY - 2} C ${(nutLeftX + 16.5).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderLeftX + 9.5).toFixed(1)},${(midY - 12).toFixed(1)} ${(shoulderLeftX + 13.5).toFixed(1)},${shoulderY + 6} Q ${centerX.toFixed(1)},${shoulderY + 9} ${(shoulderRightX - 13.5).toFixed(1)},${shoulderY + 6} C ${(shoulderRightX - 9.5).toFixed(1)},${(midY - 12).toFixed(1)} ${(nutRightX - 16.5).toFixed(1)},${(nutY - 34).toFixed(1)} ${(nutRightX - 11.5).toFixed(1)},${nutY - 2} Z`;
  } else {
    // Damasco: perfil orgânico em lira/cálice levantino
    bodyD = `M ${nutLeftX.toFixed(1)},${nutY} C ${(nutLeftX + 9).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderLeftX - 4).toFixed(1)},${(midY - 12).toFixed(1)} ${shoulderLeftX.toFixed(1)},${shoulderY} C ${(shoulderLeftX - 4).toFixed(1)},${capPeakY} ${(shoulderLeftX + 26).toFixed(1)},${capPeakY} ${(centerX - 18).toFixed(1)},${capDipY} Q ${centerX.toFixed(1)},${(capDipY + 4).toFixed(1)} ${(centerX + 18).toFixed(1)},${capDipY} C ${(shoulderRightX - 26).toFixed(1)},${capPeakY} ${(shoulderRightX + 4).toFixed(1)},${capPeakY} ${shoulderRightX.toFixed(1)},${shoulderY} C ${(shoulderRightX + 4).toFixed(1)},${(midY - 12).toFixed(1)} ${(nutRightX - 9).toFixed(1)},${(nutY - 34).toFixed(1)} ${nutRightX.toFixed(1)},${nutY} Z`;
    chamberD = `M ${(nutLeftX + 11.5).toFixed(1)},${nutY - 2} C ${(nutLeftX + 18).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderLeftX + 8).toFixed(1)},${(midY - 10).toFixed(1)} ${(shoulderLeftX + 12.5).toFixed(1)},${shoulderY + 5} Q ${centerX.toFixed(1)},${shoulderY + 12} ${(shoulderRightX - 12.5).toFixed(1)},${shoulderY + 5} C ${(shoulderRightX - 8).toFixed(1)},${(midY - 10).toFixed(1)} ${(nutRightX - 18).toFixed(1)},${(nutY - 34).toFixed(1)} ${(nutRightX - 11.5).toFixed(1)},${nutY - 2} Z`;
  }

  const bodyPath = document.createElementNS(SVG_NS, "path");
  bodyPath.setAttribute("class", "oud-banjak-body");
  bodyPath.setAttribute("d", bodyD);
  bodyPath.setAttribute("fill", "url(#pegboxWoodGrad)");
  bodyPath.setAttribute("stroke", pegStyle.trim);
  bodyPath.setAttribute("stroke-width", school === "cairo" ? "2.1" : "1.85");
  pegboxG.appendChild(bodyPath);

  // Filetes curvos de marchetaria acompanhando as bochechas
  const purflingPaths = [
    `M ${(nutLeftX + 4.8).toFixed(1)},${nutY - 2} C ${(nutLeftX + 13).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderLeftX + 1).toFixed(1)},${(midY - 12).toFixed(1)} ${(shoulderLeftX + 5.2).toFixed(1)},${shoulderY}`,
    `M ${(nutRightX - 4.8).toFixed(1)},${nutY - 2} C ${(nutRightX - 13).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderRightX - 1).toFixed(1)},${(midY - 12).toFixed(1)} ${(shoulderRightX - 5.2).toFixed(1)},${shoulderY}`
  ];
  purflingPaths.forEach(dStr => {
    const pLine = document.createElementNS(SVG_NS, "path");
    pLine.setAttribute("d", dStr);
    pLine.setAttribute("fill", "none");
    pLine.setAttribute("stroke", pegStyle.purfling);
    pLine.setAttribute("stroke-width", school === "istanbul" ? "1.1" : "1.45");
    if (pegStyle.purflingDash) pLine.setAttribute("stroke-dasharray", pegStyle.purflingDash);
    pLine.setAttribute("opacity", pegStyle.purflingOpacity);
    pegboxG.appendChild(pLine);
  });

  if (school === "cairo") {
    // Duplo filete dourado interno típico da marchetaria egípcia
    [
      `M ${(nutLeftX + 8.0).toFixed(1)},${nutY - 2} C ${(nutLeftX + 15.5).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderLeftX + 4.2).toFixed(1)},${(midY - 11).toFixed(1)} ${(shoulderLeftX + 8.4).toFixed(1)},${shoulderY + 2}`,
      `M ${(nutRightX - 8.0).toFixed(1)},${nutY - 2} C ${(nutRightX - 15.5).toFixed(1)},${(nutY - 34).toFixed(1)} ${(shoulderRightX - 4.2).toFixed(1)},${(midY - 11).toFixed(1)} ${(shoulderRightX - 8.4).toFixed(1)},${shoulderY + 2}`
    ].forEach(dStr => {
      const innerGold = document.createElementNS(SVG_NS, "path");
      innerGold.setAttribute("d", dStr);
      innerGold.setAttribute("fill", "none");
      innerGold.setAttribute("stroke", pegStyle.trim);
      innerGold.setAttribute("stroke-width", "0.85");
      innerGold.setAttribute("opacity", "0.72");
      pegboxG.appendChild(innerGold);
    });
  }

  const chamberPath = document.createElementNS(SVG_NS, "path");
  chamberPath.setAttribute("d", chamberD);
  chamberPath.setAttribute("fill", "url(#pegChamberGrad)");
  chamberPath.setAttribute("stroke", school === "istanbul" ? "rgba(224, 217, 204, 0.34)" : "rgba(212, 168, 79, 0.44)");
  chamberPath.setAttribute("stroke-width", school === "cairo" ? "1.25" : "1.0");
  pegboxG.appendChild(chamberPath);

  const depthShade = document.createElementNS(SVG_NS, "rect");
  depthShade.setAttribute("x", String((nutLeftX + 12).toFixed(1)));
  depthShade.setAttribute("y", String(nutY - 14));
  depthShade.setAttribute("width", String(((nutRightX - nutLeftX) - 24).toFixed(1)));
  depthShade.setAttribute("height", "12");
  depthShade.setAttribute("fill", "rgba(0, 0, 0, 0.42)");
  pegboxG.appendChild(depthShade);

  // Ornamento central e incrustações nas volutas por escola
  const jewelY = capDipY + 6.5;
  if (school === "cairo") {
    const halo = document.createElementNS(SVG_NS, "circle");
    halo.setAttribute("cx", String(centerX.toFixed(1)));
    halo.setAttribute("cy", String((jewelY - 2).toFixed(1)));
    halo.setAttribute("r", "6.6");
    halo.setAttribute("fill", "rgba(228, 170, 68, 0.22)");
    halo.setAttribute("stroke", pegStyle.trim);
    halo.setAttribute("stroke-width", "0.95");
    pegboxG.appendChild(halo);

    const sun = document.createElementNS(SVG_NS, "polygon");
    sun.setAttribute("points", createOctagramStarPath(centerX, jewelY - 2, 5.2, 2.4));
    sun.setAttribute("fill", pegStyle.purfling);
    sun.setAttribute("stroke", pegStyle.trim);
    sun.setAttribute("stroke-width", "0.7");
    pegboxG.appendChild(sun);

    [shoulderLeftX + 11, shoulderRightX - 11].forEach(vx => {
      const ring = document.createElementNS(SVG_NS, "circle");
      ring.setAttribute("cx", String(vx.toFixed(1)));
      ring.setAttribute("cy", String((capPeakY + 8).toFixed(1)));
      ring.setAttribute("r", "3.0");
      ring.setAttribute("fill", "none");
      ring.setAttribute("stroke", pegStyle.trim);
      ring.setAttribute("stroke-width", "0.85");
      pegboxG.appendChild(ring);

      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("cx", String(vx.toFixed(1)));
      dot.setAttribute("cy", String((capPeakY + 8).toFixed(1)));
      dot.setAttribute("r", "1.45");
      dot.setAttribute("fill", pegStyle.eye);
      pegboxG.appendChild(dot);
    });
  } else if (school === "istanbul") {
    const lozenge = document.createElementNS(SVG_NS, "polygon");
    lozenge.setAttribute(
      "points",
      `${(centerX - 10).toFixed(1)},${jewelY.toFixed(1)} ${centerX.toFixed(1)},${(jewelY - 4.2).toFixed(1)} ${(centerX + 10).toFixed(1)},${jewelY.toFixed(1)} ${centerX.toFixed(1)},${(jewelY + 4.2).toFixed(1)}`
    );
    lozenge.setAttribute("fill", "rgba(225, 219, 208, 0.24)");
    lozenge.setAttribute("stroke", pegStyle.collar);
    lozenge.setAttribute("stroke-width", "0.95");
    pegboxG.appendChild(lozenge);

    const pin = document.createElementNS(SVG_NS, "circle");
    pin.setAttribute("cx", String(centerX.toFixed(1)));
    pin.setAttribute("cy", String(jewelY.toFixed(1)));
    pin.setAttribute("r", "1.5");
    pin.setAttribute("fill", pegStyle.eye);
    pegboxG.appendChild(pin);
  } else {
    const star = document.createElementNS(SVG_NS, "polygon");
    star.setAttribute("points", createOctagramStarPath(centerX, jewelY, 5.2, 2.7));
    star.setAttribute("fill", "rgba(212, 168, 79, 0.34)");
    star.setAttribute("stroke", pegStyle.trim);
    star.setAttribute("stroke-width", "0.9");
    pegboxG.appendChild(star);

    [shoulderLeftX + 12, shoulderRightX - 12].forEach(vx => {
      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("cx", String(vx.toFixed(1)));
      dot.setAttribute("cy", String((capPeakY + 9).toFixed(1)));
      dot.setAttribute("r", "2.1");
      dot.setAttribute("fill", pegStyle.eye);
      dot.setAttribute("stroke", pegStyle.trim);
      dot.setAttribute("stroke-width", "0.75");
      pegboxG.appendChild(dot);
    });
  }

  svg.appendChild(pegboxG);
}

/**
 * Desenha o corpo do cabeçote (Banjak) em modo HORIZONTAL (destro e canhoto),
 * variando silhueta, marchetaria e medalhões para Damasco, Cairo e Istambul.
 *
 * @param {SVGElement} svg
 * @param {{
 *   traditionKey: "damascus"|"cairo"|"istanbul",
 *   pegStyle: any,
 *   nutX: number,
 *   nutTopY: number,
 *   nutBotY: number,
 *   shoulderX: number,
 *   shoulderTopY: number,
 *   shoulderBotY: number,
 *   capPeakX: number,
 *   capDipX: number,
 *   centerY: number,
 *   awayDir: number
 * }} cfg
 */
export function renderHorizontalPegboxBody(svg, cfg) {
  const {
    traditionKey,
    pegStyle,
    nutX,
    nutTopY,
    nutBotY,
    shoulderX,
    shoulderTopY,
    shoulderBotY,
    capPeakX,
    capDipX,
    centerY,
    awayDir
  } = cfg;

  const school = traditionKey === "cairo" || traditionKey === "istanbul" ? traditionKey : "damascus";
  const pegboxG = document.createElementNS(SVG_NS, "g");
  pegboxG.setAttribute("class", "oud-pegbox-group");
  pegboxG.setAttribute("data-banjak-school", school);

  const midX = (nutX + shoulderX) / 2;
  const chamberFarX = shoulderX - awayDir * 8;
  let bodyD = "";
  let chamberD = "";

  if (school === "cairo") {
    // Cairo: cálice imperial mais largo nas volutas com coroa trilobada dourada
    const cPeakX = capPeakX + awayDir * 4;
    const cDipX = capDipX + awayDir * 2;
    bodyD = `M ${nutX},${nutTopY.toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutTopY + 11).toFixed(1)} ${(midX + awayDir * 16).toFixed(1)},${(shoulderTopY - 7).toFixed(1)} ${shoulderX.toFixed(1)},${(shoulderTopY - 2).toFixed(1)} C ${cPeakX.toFixed(1)},${(shoulderTopY - 9).toFixed(1)} ${(cPeakX + awayDir * 3).toFixed(1)},${(shoulderTopY + 30).toFixed(1)} ${cDipX.toFixed(1)},${(centerY - 18).toFixed(1)} Q ${(cDipX + awayDir * 7).toFixed(1)},${centerY.toFixed(1)} ${cDipX.toFixed(1)},${(centerY + 18).toFixed(1)} C ${(cPeakX + awayDir * 3).toFixed(1)},${(shoulderBotY - 30).toFixed(1)} ${cPeakX.toFixed(1)},${(shoulderBotY + 9).toFixed(1)} ${shoulderX.toFixed(1)},${(shoulderBotY + 2).toFixed(1)} C ${(midX + awayDir * 16).toFixed(1)},${(shoulderBotY + 7).toFixed(1)} ${(nutX + awayDir * 36).toFixed(1)},${(nutBotY - 11).toFixed(1)} ${nutX},${nutBotY.toFixed(1)} Z`;
    chamberD = `M ${nutX + awayDir * 2},${(nutTopY + 12).toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutTopY + 21).toFixed(1)} ${(midX + awayDir * 14).toFixed(1)},${(shoulderTopY + 7).toFixed(1)} ${chamberFarX.toFixed(1)},${(shoulderTopY + 12).toFixed(1)} Q ${(chamberFarX - awayDir * 10).toFixed(1)},${(centerY - 22).toFixed(1)} ${(chamberFarX - awayDir * 4).toFixed(1)},${centerY.toFixed(1)} Q ${(chamberFarX - awayDir * 10).toFixed(1)},${(centerY + 22).toFixed(1)} ${chamberFarX.toFixed(1)},${(shoulderBotY - 12).toFixed(1)} C ${(midX + awayDir * 14).toFixed(1)},${(shoulderBotY - 7).toFixed(1)} ${(nutX + awayDir * 36).toFixed(1)},${(nutBotY - 21).toFixed(1)} ${nutX + awayDir * 2},${(nutBotY - 12).toFixed(1)} Z`;
  } else if (school === "istanbul") {
    // Istambul: lira otomana esguia com linhas limpas e vale facetado elegante
    const iPeakX = capPeakX - awayDir * 4;
    const iDipX = capDipX - awayDir * 1;
    bodyD = `M ${nutX},${nutTopY.toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutTopY + 7).toFixed(1)} ${(midX + awayDir * 20).toFixed(1)},${(shoulderTopY - 1).toFixed(1)} ${shoulderX.toFixed(1)},${(shoulderTopY + 2).toFixed(1)} C ${iPeakX.toFixed(1)},${(shoulderTopY + 1).toFixed(1)} ${iPeakX.toFixed(1)},${(shoulderTopY + 28).toFixed(1)} ${iDipX.toFixed(1)},${(centerY - 19).toFixed(1)} L ${(iDipX - awayDir * 3).toFixed(1)},${centerY.toFixed(1)} L ${iDipX.toFixed(1)},${(centerY + 19).toFixed(1)} C ${iPeakX.toFixed(1)},${(shoulderBotY - 28).toFixed(1)} ${iPeakX.toFixed(1)},${(shoulderBotY - 1).toFixed(1)} ${shoulderX.toFixed(1)},${(shoulderBotY - 2).toFixed(1)} C ${(midX + awayDir * 20).toFixed(1)},${(shoulderBotY + 1).toFixed(1)} ${(nutX + awayDir * 36).toFixed(1)},${(nutBotY - 7).toFixed(1)} ${nutX},${nutBotY.toFixed(1)} Z`;
    chamberD = `M ${nutX + awayDir * 2},${(nutTopY + 12).toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutTopY + 17.5).toFixed(1)} ${(midX + awayDir * 18).toFixed(1)},${(shoulderTopY + 10.5).toFixed(1)} ${(chamberFarX - awayDir * 2).toFixed(1)},${(shoulderTopY + 14.5).toFixed(1)} Q ${(chamberFarX - awayDir * 7).toFixed(1)},${centerY.toFixed(1)} ${(chamberFarX - awayDir * 2).toFixed(1)},${(shoulderBotY - 14.5).toFixed(1)} C ${(midX + awayDir * 18).toFixed(1)},${(shoulderBotY - 10.5).toFixed(1)} ${(nutX + awayDir * 36).toFixed(1)},${(nutBotY - 17.5).toFixed(1)} ${nutX + awayDir * 2},${(nutBotY - 12).toFixed(1)} Z`;
  } else {
    // Damasco: perfil clássico em lira com curvas S e vale côncavo
    bodyD = `M ${nutX},${nutTopY.toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutTopY + 10).toFixed(1)} ${(midX + awayDir * 18).toFixed(1)},${(shoulderTopY - 4).toFixed(1)} ${shoulderX.toFixed(1)},${shoulderTopY.toFixed(1)} C ${capPeakX.toFixed(1)},${(shoulderTopY - 5).toFixed(1)} ${capPeakX.toFixed(1)},${(shoulderTopY + 32).toFixed(1)} ${capDipX.toFixed(1)},${(centerY - 22).toFixed(1)} Q ${(capDipX - awayDir * 5).toFixed(1)},${centerY.toFixed(1)} ${capDipX.toFixed(1)},${(centerY + 22).toFixed(1)} C ${capPeakX.toFixed(1)},${(shoulderBotY - 32).toFixed(1)} ${capPeakX.toFixed(1)},${(shoulderBotY + 5).toFixed(1)} ${shoulderX.toFixed(1)},${shoulderBotY.toFixed(1)} C ${(midX + awayDir * 18).toFixed(1)},${(shoulderBotY + 4).toFixed(1)} ${(nutX + awayDir * 36).toFixed(1)},${(nutBotY - 10).toFixed(1)} ${nutX},${nutBotY.toFixed(1)} Z`;
    chamberD = `M ${nutX + awayDir * 2},${(nutTopY + 12).toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutTopY + 20).toFixed(1)} ${(midX + awayDir * 16).toFixed(1)},${(shoulderTopY + 9).toFixed(1)} ${chamberFarX.toFixed(1)},${(shoulderTopY + 13).toFixed(1)} Q ${(chamberFarX - awayDir * 8).toFixed(1)},${centerY.toFixed(1)} ${chamberFarX.toFixed(1)},${(shoulderBotY - 13).toFixed(1)} C ${(midX + awayDir * 16).toFixed(1)},${(shoulderBotY - 9).toFixed(1)} ${(nutX + awayDir * 36).toFixed(1)},${(nutBotY - 20).toFixed(1)} ${nutX + awayDir * 2},${(nutBotY - 12).toFixed(1)} Z`;
  }

  const bodyPath = document.createElementNS(SVG_NS, "path");
  bodyPath.setAttribute("class", "oud-banjak-body");
  bodyPath.setAttribute("d", bodyD);
  bodyPath.setAttribute("fill", "url(#pegboxWoodGrad)");
  bodyPath.setAttribute("stroke", pegStyle.trim);
  bodyPath.setAttribute("stroke-width", school === "cairo" ? "2.2" : "1.95");
  pegboxG.appendChild(bodyPath);

  // Filetes curvos de madrepérola / marchetaria nas bochechas
  [
    `M ${nutX + awayDir * 2},${(nutTopY + 5.2).toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutTopY + 15).toFixed(1)} ${(midX + awayDir * 18).toFixed(1)},${(shoulderTopY + 1.5).toFixed(1)} ${(shoulderX - awayDir * 1).toFixed(1)},${(shoulderTopY + 5.5).toFixed(1)}`,
    `M ${nutX + awayDir * 2},${(nutBotY - 5.2).toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutBotY - 15).toFixed(1)} ${(midX + awayDir * 18).toFixed(1)},${(shoulderBotY - 1.5).toFixed(1)} ${(shoulderX - awayDir * 1).toFixed(1)},${(shoulderBotY - 5.5).toFixed(1)}`
  ].forEach(dStr => {
    const pLine = document.createElementNS(SVG_NS, "path");
    pLine.setAttribute("d", dStr);
    pLine.setAttribute("fill", "none");
    pLine.setAttribute("stroke", pegStyle.purfling);
    pLine.setAttribute("stroke-width", school === "istanbul" ? "1.15" : "1.5");
    if (pegStyle.purflingDash) pLine.setAttribute("stroke-dasharray", pegStyle.purflingDash);
    pLine.setAttribute("opacity", pegStyle.purflingOpacity);
    pegboxG.appendChild(pLine);
  });

  if (school === "cairo") {
    // Segundo filete dourado interno na escola do Cairo
    [
      `M ${nutX + awayDir * 2},${(nutTopY + 8.6).toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutTopY + 18).toFixed(1)} ${(midX + awayDir * 17).toFixed(1)},${(shoulderTopY + 4.8).toFixed(1)} ${(shoulderX - awayDir * 3).toFixed(1)},${(shoulderTopY + 8.6).toFixed(1)}`,
      `M ${nutX + awayDir * 2},${(nutBotY - 8.6).toFixed(1)} C ${(nutX + awayDir * 36).toFixed(1)},${(nutBotY - 18).toFixed(1)} ${(midX + awayDir * 17).toFixed(1)},${(shoulderBotY - 4.8).toFixed(1)} ${(shoulderX - awayDir * 3).toFixed(1)},${(shoulderBotY - 8.6).toFixed(1)}`
    ].forEach(dStr => {
      const innerGold = document.createElementNS(SVG_NS, "path");
      innerGold.setAttribute("d", dStr);
      innerGold.setAttribute("fill", "none");
      innerGold.setAttribute("stroke", pegStyle.trim);
      innerGold.setAttribute("stroke-width", "0.9");
      innerGold.setAttribute("opacity", "0.75");
      pegboxG.appendChild(innerGold);
    });
  }

  const chamberPath = document.createElementNS(SVG_NS, "path");
  chamberPath.setAttribute("d", chamberD);
  chamberPath.setAttribute("fill", "url(#pegChamberGrad)");
  chamberPath.setAttribute("stroke", school === "istanbul" ? "rgba(224, 217, 204, 0.34)" : "rgba(212, 168, 79, 0.44)");
  chamberPath.setAttribute("stroke-width", school === "cairo" ? "1.3" : "1.05");
  pegboxG.appendChild(chamberPath);

  // Sombra sutil logo atrás da pestana sugerindo a dobra inclinada do Banjak
  const depthShadeX = awayDir < 0 ? nutX - 16 : nutX + 2;
  const depthShade = document.createElementNS(SVG_NS, "rect");
  depthShade.setAttribute("x", String(depthShadeX));
  depthShade.setAttribute("y", String((nutTopY + 12).toFixed(1)));
  depthShade.setAttribute("width", "14");
  depthShade.setAttribute("height", String(((nutBotY - nutTopY) - 24).toFixed(1)));
  depthShade.setAttribute("fill", "rgba(0, 0, 0, 0.44)");
  pegboxG.appendChild(depthShade);

  // Medalhão central + ornamentos das volutas conforme a escola
  const medX = capDipX - awayDir * 8;
  if (school === "cairo") {
    const halo = document.createElementNS(SVG_NS, "circle");
    halo.setAttribute("cx", String((medX + awayDir * 2).toFixed(1)));
    halo.setAttribute("cy", String(centerY.toFixed(1)));
    halo.setAttribute("r", "7.8");
    halo.setAttribute("fill", "rgba(228, 170, 68, 0.22)");
    halo.setAttribute("stroke", pegStyle.trim);
    halo.setAttribute("stroke-width", "1.05");
    pegboxG.appendChild(halo);

    const rosette = document.createElementNS(SVG_NS, "polygon");
    rosette.setAttribute("points", createOctagramStarPath(medX + awayDir * 2, centerY, 6.2, 2.8));
    rosette.setAttribute("fill", pegStyle.purfling);
    rosette.setAttribute("stroke", pegStyle.trim);
    rosette.setAttribute("stroke-width", "0.75");
    pegboxG.appendChild(rosette);

    [shoulderTopY + 13, shoulderBotY - 13].forEach(vy => {
      const vx = capPeakX - awayDir * 9;
      const ring = document.createElementNS(SVG_NS, "circle");
      ring.setAttribute("cx", String(vx.toFixed(1)));
      ring.setAttribute("cy", String(vy.toFixed(1)));
      ring.setAttribute("r", "3.4");
      ring.setAttribute("fill", "none");
      ring.setAttribute("stroke", pegStyle.trim);
      ring.setAttribute("stroke-width", "0.9");
      pegboxG.appendChild(ring);

      const vDot = document.createElementNS(SVG_NS, "circle");
      vDot.setAttribute("cx", String(vx.toFixed(1)));
      vDot.setAttribute("cy", String(vy.toFixed(1)));
      vDot.setAttribute("r", "1.65");
      vDot.setAttribute("fill", pegStyle.eye);
      pegboxG.appendChild(vDot);
    });
  } else if (school === "istanbul") {
    const lozenge = document.createElementNS(SVG_NS, "polygon");
    lozenge.setAttribute(
      "points",
      `${medX.toFixed(1)},${(centerY - 11).toFixed(1)} ${(medX + 4.8).toFixed(1)},${centerY.toFixed(1)} ${medX.toFixed(1)},${(centerY + 11).toFixed(1)} ${(medX - 4.8).toFixed(1)},${centerY.toFixed(1)}`
    );
    lozenge.setAttribute("fill", "rgba(225, 219, 208, 0.22)");
    lozenge.setAttribute("stroke", pegStyle.collar);
    lozenge.setAttribute("stroke-width", "1.0");
    pegboxG.appendChild(lozenge);

    const pin = document.createElementNS(SVG_NS, "circle");
    pin.setAttribute("cx", String(medX.toFixed(1)));
    pin.setAttribute("cy", String(centerY.toFixed(1)));
    pin.setAttribute("r", "1.8");
    pin.setAttribute("fill", pegStyle.eye);
    pegboxG.appendChild(pin);
  } else {
    const star = document.createElementNS(SVG_NS, "polygon");
    star.setAttribute("points", createOctagramStarPath(medX, centerY, 6.2, 3.2));
    star.setAttribute("fill", "rgba(212, 168, 79, 0.34)");
    star.setAttribute("stroke", pegStyle.trim);
    star.setAttribute("stroke-width", "0.95");
    pegboxG.appendChild(star);

    [shoulderTopY + 14, shoulderBotY - 14].forEach(vy => {
      const vDot = document.createElementNS(SVG_NS, "circle");
      vDot.setAttribute("cx", String((capPeakX - awayDir * 11).toFixed(1)));
      vDot.setAttribute("cy", String(vy.toFixed(1)));
      vDot.setAttribute("r", "2.4");
      vDot.setAttribute("fill", pegStyle.eye);
      vDot.setAttribute("stroke", pegStyle.trim);
      vDot.setAttribute("stroke-width", "0.85");
      pegboxG.appendChild(vDot);
    });
  }

  svg.appendChild(pegboxG);
}

/**
 * Desenha uma cravelha (Miftah) torneada com estilo diferenciado por escola de luthieria
 * (Damasco: tulipa trilobada, Cairo: pétala barroca imperial, Istambul: pináculo otomano esguio)
 * e rótulo da corda solta sempre legível na horizontal.
 *
 * @param {SVGElement} parent
 * @param {{
 *   baseX: number,
 *   baseY: number,
 *   side: "TOP"|"BOTTOM"|"LEFT"|"RIGHT",
 *   traditionKey?: "damascus"|"cairo"|"istanbul",
 *   pegStyle: any,
 *   courseObj: any,
 *   isEn: boolean,
 *   onPegClick: () => void
 * }} opts
 * @returns {{ headX: number, headY: number }}
 */
export function appendSculptedPeg(parent, opts) {
  const { baseX, baseY, side, traditionKey, pegStyle, courseObj, isEn, lang: optLang, onPegClick } = opts;
  const lang = optLang || (isEn ? "en" : "pt");
  const school = traditionKey === "cairo" || traditionKey === "istanbul"
    ? traditionKey
    : (pegStyle?.schoolKey === "cairo" || pegStyle?.schoolKey === "istanbul" ? pegStyle.schoolKey : "damascus");

  const isHorizontalPeg = side === "LEFT" || side === "RIGHT";
  const angleDeg = side === "TOP" ? 0 : (side === "BOTTOM" ? 180 : (side === "LEFT" ? -90 : 90));
  const headDist = isHorizontalPeg ? 29.5 : 34;

  let headX = baseX;
  let headY = baseY;
  if (side === "TOP") headY -= headDist;
  else if (side === "BOTTOM") headY += headDist;
  else if (side === "LEFT") headX -= headDist;
  else if (side === "RIGHT") headX += headDist;

  const rootG = document.createElementNS(SVG_NS, "g");
  rootG.setAttribute("class", "peg-node");
  rootG.setAttribute("data-peg-school", school);

  const title = document.createElementNS(SVG_NS, "title");
  const locOrd = courseObj?.course ? t(lang, `courseOrd${courseObj.course}`) : "";
  const parsedCourse = parseCourseLabel(courseObj.label);
  const locCourseLbl = locOrd ? `${locOrd} ${parsedCourse.note}` : courseObj.label;
  title.textContent = `${t(lang, "pegClickPrefix")} ${locCourseLbl} (${courseObj.freq_hz.toFixed(1)} Hz)`;
  rootG.appendChild(title);

  const geomG = document.createElementNS(SVG_NS, "g");
  geomG.setAttribute("transform", `translate(${baseX.toFixed(1)}, ${baseY.toFixed(1)}) rotate(${angleDeg})`);

  if (isHorizontalPeg) {
    // Modo Vertical (cravelhas saindo para ESQUERDA ou DIREITA)
    const hitArea = document.createElementNS(SVG_NS, "rect");
    hitArea.setAttribute("x", "-13");
    hitArea.setAttribute("y", "-49");
    hitArea.setAttribute("width", "26");
    hitArea.setAttribute("height", "50");
    hitArea.setAttribute("fill", "transparent");
    geomG.appendChild(hitArea);

    const neck = document.createElementNS(SVG_NS, "path");
    neck.setAttribute("d", "M -3.2,0 C -2.8,-4.5 -1.6,-8.5 -2.2,-13.2 L 2.2,-13.2 C 1.6,-8.5 2.8,-4.5 3.2,0 Z");
    neck.setAttribute("fill", "url(#pegHeadGrad)");
    neck.setAttribute("stroke", "#080605");
    neck.setAttribute("stroke-width", "0.75");
    geomG.appendChild(neck);

    const baseCollar = document.createElementNS(SVG_NS, "rect");
    baseCollar.setAttribute("x", "-4.6");
    baseCollar.setAttribute("y", "-3.2");
    baseCollar.setAttribute("width", "9.2");
    baseCollar.setAttribute("height", "3.2");
    baseCollar.setAttribute("rx", "1.4");
    baseCollar.setAttribute("fill", pegStyle.collar);
    baseCollar.setAttribute("stroke", "#140d07");
    baseCollar.setAttribute("stroke-width", "0.55");
    geomG.appendChild(baseCollar);

    const waistRing = document.createElementNS(SVG_NS, "ellipse");
    waistRing.setAttribute("cx", "0");
    waistRing.setAttribute("cy", "-12.6");
    waistRing.setAttribute("rx", school === "cairo" ? "4.5" : "3.9");
    waistRing.setAttribute("ry", "1.6");
    waistRing.setAttribute("fill", pegStyle.collar);
    waistRing.setAttribute("stroke", "#140d07");
    waistRing.setAttribute("stroke-width", "0.5");
    geomG.appendChild(waistRing);

    let headD = "M -2.6,-13.4 C -7.8,-15.2 -11.4,-19.8 -11.0,-26.8 C -10.8,-31.4 -12.6,-36.0 -9.6,-40.6 C -7.0,-44.4 -3.2,-44.2 0,-46.8 C 3.2,-44.2 7.0,-44.4 9.6,-40.6 C 12.6,-36.0 10.8,-31.4 11.0,-26.8 C 11.4,-19.8 7.8,-15.2 2.6,-13.4 Z";
    let frameD = "M -1.8,-16.0 C -5.8,-17.5 -8.4,-21.4 -8.2,-27.0 C -8.0,-31.0 -9.4,-34.8 -7.2,-38.2 C -5.2,-41.0 -2.4,-41.2 0,-43.2 C 2.4,-41.2 5.2,-41.0 7.2,-38.2 C 9.4,-34.8 8.0,-31.0 8.2,-27.0 C 8.4,-21.4 5.8,-17.5 1.8,-16.0 Z";

    if (school === "cairo") {
      headD = "M -2.8,-13.4 C -9.2,-15.0 -12.8,-21.0 -12.2,-28.5 C -11.6,-35.6 -10.6,-41.4 -5.8,-44.4 C -2.8,-46.2 -1.8,-47.8 0,-48.6 C 1.8,-47.8 2.8,-46.2 5.8,-44.4 C 10.6,-41.4 11.6,-35.6 12.2,-28.5 C 12.8,-21.0 9.2,-15.0 2.8,-13.4 Z";
      frameD = "M -2.0,-16.2 C -6.8,-17.6 -9.6,-22.2 -9.2,-28.6 C -8.8,-34.4 -7.8,-39.0 -4.2,-41.4 C -2.0,-42.8 -1.2,-44.0 0,-44.8 C 1.2,-44.0 2.0,-42.8 4.2,-41.4 C 7.8,-39.0 8.8,-34.4 9.2,-28.6 C 9.6,-22.2 6.8,-17.6 2.0,-16.2 Z";
    } else if (school === "istanbul") {
      headD = "M -2.4,-13.4 C -7.0,-15.6 -9.8,-21.2 -9.6,-29.2 C -9.4,-36.8 -6.6,-42.6 0,-46.8 C 6.6,-42.6 9.4,-36.8 9.6,-29.2 C 9.8,-21.2 7.0,-15.6 2.4,-13.4 Z";
      frameD = "M -1.6,-16.4 C -5.2,-18.2 -7.4,-22.8 -7.2,-29.2 C -7.0,-35.2 -4.8,-39.8 0,-43.2 C 4.8,-39.8 7.0,-35.2 7.2,-29.2 C 7.4,-22.8 5.2,-18.2 1.6,-16.4 Z";
    }

    const head = document.createElementNS(SVG_NS, "path");
    head.setAttribute("d", headD);
    head.setAttribute("fill", "url(#pegHeadGrad)");
    head.setAttribute("stroke", pegStyle.trim);
    head.setAttribute("stroke-width", school === "cairo" ? "1.35" : "1.15");
    geomG.appendChild(head);

    const innerFrame = document.createElementNS(SVG_NS, "path");
    innerFrame.setAttribute("d", frameD);
    innerFrame.setAttribute("fill", "rgba(8, 5, 4, 0.36)");
    innerFrame.setAttribute("stroke", pegStyle.trim);
    innerFrame.setAttribute("stroke-width", school === "istanbul" ? "0.6" : "0.72");
    innerFrame.setAttribute("stroke-opacity", "0.64");
    geomG.appendChild(innerFrame);

    const pearls = school === "istanbul"
      ? [{ x: 0, y: -42.4, r: 1.8, eye: 1.15 }]
      : (school === "cairo"
        ? [{ x: 0, y: -44.0, r: 2.35, eye: 1.5 }]
        : [
            { x: 0, y: -42.8, r: 1.9, eye: 1.2 },
            { x: -6.4, y: -39.4, r: 1.15, eye: 0.7 },
            { x: 6.4, y: -39.4, r: 1.15, eye: 0.7 }
          ]);

    pearls.forEach(p => {
      const pr = document.createElementNS(SVG_NS, "circle");
      pr.setAttribute("cx", String(p.x));
      pr.setAttribute("cy", String(p.y));
      pr.setAttribute("r", String(p.r));
      pr.setAttribute("fill", pegStyle.collar);
      geomG.appendChild(pr);

      const pd = document.createElementNS(SVG_NS, "circle");
      pd.setAttribute("cx", String(p.x));
      pd.setAttribute("cy", String(p.y));
      pd.setAttribute("r", String(p.eye));
      pd.setAttribute("fill", pegStyle.eye);
      geomG.appendChild(pd);
    });
  } else {
    // Modo Horizontal (cravelhas saindo para CIMA ou BAIXO)
    const hitArea = document.createElementNS(SVG_NS, "rect");
    hitArea.setAttribute("x", "-16");
    hitArea.setAttribute("y", "-56");
    hitArea.setAttribute("width", "32");
    hitArea.setAttribute("height", "57");
    hitArea.setAttribute("fill", "transparent");
    geomG.appendChild(hitArea);

    const neck = document.createElementNS(SVG_NS, "path");
    neck.setAttribute("d", "M -3.6,0 C -3.0,-5.4 -1.8,-10.5 -2.5,-16.8 L 2.5,-16.8 C 1.8,-10.5 3.0,-5.4 3.6,0 Z");
    neck.setAttribute("fill", "url(#pegHeadGrad)");
    neck.setAttribute("stroke", "#080605");
    neck.setAttribute("stroke-width", "0.8");
    geomG.appendChild(neck);

    const baseCollar = document.createElementNS(SVG_NS, "rect");
    baseCollar.setAttribute("x", "-5.2");
    baseCollar.setAttribute("y", "-3.6");
    baseCollar.setAttribute("width", "10.4");
    baseCollar.setAttribute("height", "3.7");
    baseCollar.setAttribute("rx", "1.6");
    baseCollar.setAttribute("fill", pegStyle.collar);
    baseCollar.setAttribute("stroke", "#140d07");
    baseCollar.setAttribute("stroke-width", "0.6");
    geomG.appendChild(baseCollar);

    if (school !== "istanbul") {
      const midBead = document.createElementNS(SVG_NS, "ellipse");
      midBead.setAttribute("cx", "0");
      midBead.setAttribute("cy", "-9.2");
      midBead.setAttribute("rx", school === "cairo" ? "3.7" : "3.2");
      midBead.setAttribute("ry", "1.35");
      midBead.setAttribute("fill", pegStyle.collar);
      midBead.setAttribute("opacity", "0.90");
      geomG.appendChild(midBead);
    }

    const waistCollar = document.createElementNS(SVG_NS, "ellipse");
    waistCollar.setAttribute("cx", "0");
    waistCollar.setAttribute("cy", "-16.2");
    waistCollar.setAttribute("rx", school === "cairo" ? "5.2" : "4.5");
    waistCollar.setAttribute("ry", "1.8");
    waistCollar.setAttribute("fill", pegStyle.collar);
    waistCollar.setAttribute("stroke", "#140d07");
    waistCollar.setAttribute("stroke-width", "0.55");
    geomG.appendChild(waistCollar);

    let headD = "M -3.2,-17.0 C -9.6,-19.0 -14.2,-24.2 -13.6,-31.8 C -13.2,-37.2 -15.6,-42.2 -11.6,-47.0 C -8.2,-51.0 -3.8,-50.0 0,-53.2 C 3.8,-50.0 8.2,-51.0 11.6,-47.0 C 15.6,-42.2 13.2,-37.2 13.6,-31.8 C 14.2,-24.2 9.6,-19.0 3.2,-17.0 Z";
    let frameD = "M -2.2,-19.8 C -7.2,-21.4 -10.8,-25.6 -10.4,-32.0 C -10.0,-36.4 -11.8,-40.4 -8.8,-44.0 C -6.2,-47.0 -2.8,-46.8 0,-49.0 C 2.8,-46.8 6.2,-47.0 8.8,-44.0 C 11.8,-40.4 10.0,-36.4 10.4,-32.0 C 10.8,-25.6 7.2,-21.4 2.2,-19.8 Z";

    if (school === "cairo") {
      // Cairo: medalhão imperial barroco em pétala ampla com ápice realçado
      headD = "M -3.4,-17.0 C -11.4,-18.8 -15.4,-25.4 -14.8,-33.8 C -14.2,-41.8 -12.4,-47.6 -6.8,-50.6 C -3.4,-52.4 -2.0,-54.2 0,-55.2 C 2.0,-54.2 3.4,-52.4 6.8,-50.6 C 12.4,-47.6 14.2,-41.8 14.8,-33.8 C 15.4,-25.4 11.4,-18.8 3.4,-17.0 Z";
      frameD = "M -2.4,-20.0 C -8.6,-21.4 -11.8,-26.6 -11.4,-33.8 C -10.8,-40.2 -9.4,-44.8 -5.0,-47.4 C -2.4,-48.8 -1.4,-50.0 0,-50.8 C 1.4,-50.0 2.4,-48.8 5.0,-47.4 C 9.4,-44.8 10.8,-40.2 11.4,-33.8 C 11.8,-26.6 8.6,-21.4 2.4,-20.0 Z";
    } else if (school === "istanbul") {
      // Istambul: pináculo otomano esguio e limpo em ébano
      headD = "M -2.9,-17.0 C -8.6,-19.6 -12.0,-25.8 -11.8,-34.4 C -11.6,-42.8 -7.8,-49.2 0,-53.6 C 7.8,-49.2 11.6,-42.8 11.8,-34.4 C 12.0,-25.8 8.6,-19.6 2.9,-17.0 Z";
      frameD = "M -2.0,-20.2 C -6.4,-22.2 -9.0,-27.2 -8.8,-34.4 C -8.6,-41.0 -5.8,-46.0 0,-49.4 C 5.8,-46.0 8.6,-41.0 8.8,-34.4 C 9.0,-27.2 6.4,-22.2 2.0,-20.2 Z";
    }

    const head = document.createElementNS(SVG_NS, "path");
    head.setAttribute("d", headD);
    head.setAttribute("fill", "url(#pegHeadGrad)");
    head.setAttribute("stroke", pegStyle.trim);
    head.setAttribute("stroke-width", school === "cairo" ? "1.45" : "1.25");
    geomG.appendChild(head);

    const sheen = document.createElementNS(SVG_NS, "path");
    sheen.setAttribute("d", "M -9.2,-24.5 C -11.0,-30.5 -11.2,-39.5 -7.4,-44.8");
    sheen.setAttribute("fill", "none");
    sheen.setAttribute("stroke", "rgba(255, 248, 232, 0.26)");
    sheen.setAttribute("stroke-width", "1.15");
    sheen.setAttribute("stroke-linecap", "round");
    geomG.appendChild(sheen);

    const innerFrame = document.createElementNS(SVG_NS, "path");
    innerFrame.setAttribute("d", frameD);
    innerFrame.setAttribute("fill", "rgba(8, 5, 4, 0.40)");
    innerFrame.setAttribute("stroke", pegStyle.trim);
    innerFrame.setAttribute("stroke-width", school === "istanbul" ? "0.68" : "0.85");
    innerFrame.setAttribute("stroke-opacity", "0.66");
    geomG.appendChild(innerFrame);

    if (school === "damascus") {
      [-7.6, 7.6].forEach(lx => {
        const sidePearl = document.createElementNS(SVG_NS, "circle");
        sidePearl.setAttribute("cx", String(lx));
        sidePearl.setAttribute("cy", "-44.8");
        sidePearl.setAttribute("r", "1.35");
        sidePearl.setAttribute("fill", pegStyle.collar);
        geomG.appendChild(sidePearl);

        const sideEye = document.createElementNS(SVG_NS, "circle");
        sideEye.setAttribute("cx", String(lx));
        sideEye.setAttribute("cy", "-44.8");
        sideEye.setAttribute("r", "0.8");
        sideEye.setAttribute("fill", pegStyle.eye);
        geomG.appendChild(sideEye);
      });
    }

    const pearlY = school === "cairo" ? "-48.8" : "-47.2";
    const pearlRing = document.createElementNS(SVG_NS, "circle");
    pearlRing.setAttribute("cx", "0");
    pearlRing.setAttribute("cy", pearlY);
    pearlRing.setAttribute("r", school === "cairo" ? "2.8" : (school === "istanbul" ? "2.0" : "2.4"));
    pearlRing.setAttribute("fill", pegStyle.collar);
    geomG.appendChild(pearlRing);

    const pearlDot = document.createElementNS(SVG_NS, "circle");
    pearlDot.setAttribute("cx", "0");
    pearlDot.setAttribute("cy", pearlY);
    pearlDot.setAttribute("r", school === "cairo" ? "1.8" : (school === "istanbul" ? "1.25" : "1.55"));
    pearlDot.setAttribute("fill", pegStyle.eye);
    geomG.appendChild(pearlDot);
  }

  rootG.appendChild(geomG);

  // Tipografia sempre reta e legível (fora da rotação da geometria)
  const { ord: rawOrd, note } = parseCourseLabel(courseObj.label);
  const ord = courseObj?.course ? t(lang, `courseOrd${courseObj.course}`) : rawOrd;
  const labelG = document.createElementNS(SVG_NS, "g");
  labelG.setAttribute("pointer-events", "none");

  if (isHorizontalPeg) {
    const tx = headX + (side === "LEFT" ? 2.6 : -2.6);
    const ty = headY + 3.4;

    const textEl = document.createElementNS(SVG_NS, "text");
    textEl.setAttribute("x", String(tx));
    textEl.setAttribute("y", String(ty));
    textEl.setAttribute("text-anchor", "middle");
    textEl.setAttribute("font-weight", "800");

    if (ord) {
      const tOrd = document.createElementNS(SVG_NS, "tspan");
      tOrd.setAttribute("fill", pegStyle.collar);
      tOrd.setAttribute("font-size", "7.4");
      tOrd.textContent = `${ord} `;
      textEl.appendChild(tOrd);
    }

    const tNote = document.createElementNS(SVG_NS, "tspan");
    tNote.setAttribute("fill", "#f8f1e4");
    tNote.setAttribute("font-size", "10.2");
    tNote.textContent = note;
    textEl.appendChild(tNote);

    labelG.appendChild(textEl);
  } else {
    const yShift = side === "TOP" ? 2.4 : -2.2;

    if (ord) {
      const ordText = document.createElementNS(SVG_NS, "text");
      ordText.setAttribute("x", String(headX));
      ordText.setAttribute("y", String(headY - 3.6 + yShift));
      ordText.setAttribute("text-anchor", "middle");
      ordText.setAttribute("fill", pegStyle.collar);
      ordText.setAttribute("font-size", "7.6");
      ordText.setAttribute("font-weight", "800");
      ordText.textContent = ord;
      labelG.appendChild(ordText);
    }

    const noteText = document.createElementNS(SVG_NS, "text");
    noteText.setAttribute("x", String(headX));
    noteText.setAttribute("y", String(headY + 7.6 + yShift));
    noteText.setAttribute("text-anchor", "middle");
    noteText.setAttribute("fill", "#f8f1e4");
    noteText.setAttribute("font-size", "11.4");
    noteText.setAttribute("font-weight", "800");
    noteText.textContent = note;
    labelG.appendChild(noteText);
  }

  rootG.appendChild(labelG);

  rootG.addEventListener("click", (ev) => {
    ev.stopPropagation();
    onPegClick();
  });

  parent.appendChild(rootG);
  return { headX, headY };
}

/**
 * Desenha o cartucho clicável da ordem (usado quando o cabeçote Banjak está oculto).
 * @param {SVGElement} parent
 * @param {number} cx
 * @param {number} cy
 * @param {string} label
 * @param {{ width: number, height: number, fontSize: number, isLight: boolean, courseObj: any, isEn: boolean, onClick: () => void }} opts
 */
export function appendCourseCartouche(parent, cx, cy, label, opts) {
  const { width, height, fontSize, isLight, courseObj, isEn, lang: optLang, onClick } = opts;
  const lang = optLang || (isEn ? "en" : "pt");

  const g = document.createElementNS(SVG_NS, "g");
  g.setAttribute("class", "course-cartouche-btn");

  const title = document.createElementNS(SVG_NS, "title");
  const locOrd = courseObj?.course ? t(lang, `courseOrd${courseObj.course}`) : "";
  const parsedC = parseCourseLabel(courseObj.label);
  const locCartLbl = locOrd ? `${locOrd} ${parsedC.note}` : label;
  title.textContent = `${t(lang, "pegClickPrefix")} ${locCartLbl} (${courseObj.freq_hz.toFixed(1)} Hz)`;
  g.appendChild(title);

  const bgFill = isLight ? "#fcfaf6" : "#181310";
  const strokeCol = isLight ? "#8f5e1c" : "#c99a49";
  const textFill = isLight ? "#2b1e14" : "#efe6d8";

  const rect = document.createElementNS(SVG_NS, "rect");
  rect.setAttribute("x", String(cx - width / 2));
  rect.setAttribute("y", String(cy - height / 2));
  rect.setAttribute("width", String(width));
  rect.setAttribute("height", String(height));
  rect.setAttribute("rx", "5.5");
  rect.setAttribute("fill", bgFill);
  rect.setAttribute("fill-opacity", "0.96");
  rect.setAttribute("stroke", strokeCol);
  rect.setAttribute("stroke-width", "1.2");
  g.appendChild(rect);

  const text = document.createElementNS(SVG_NS, "text");
  text.setAttribute("x", String(cx));
  text.setAttribute("y", String(cy + fontSize * 0.35));
  text.setAttribute("text-anchor", "middle");
  text.setAttribute("fill", textFill);
  text.setAttribute("font-size", String(fontSize));
  text.setAttribute("font-weight", "800");
  text.setAttribute("pointer-events", "none");
  text.textContent = locCartLbl;
  g.appendChild(text);

  g.addEventListener("click", (ev) => {
    ev.stopPropagation();
    onClick();
  });

  parent.appendChild(g);
}

/**
 * Desenha o enrolamento helicoidal metálico da corda ao redor do pino dentro da câmara do Banjak.
 * @param {SVGElement} parent
 * @param {number} cx
 * @param {number} cy
 * @param {boolean} isVert
 * @param {boolean} isWoundBass
 */
export function appendPegStringCoil(parent, cx, cy, isVert, isWoundBass) {
  const coilColor = isWoundBass ? "#d69842" : "#dbe4f0";
  const coilShadow = isWoundBass ? "#5c340b" : "#475569";

  const g = document.createElementNS(SVG_NS, "g");
  g.setAttribute("pointer-events", "none");

  const sleeve = document.createElementNS(SVG_NS, "rect");
  if (isVert) {
    sleeve.setAttribute("x", String(cx - 5.2));
    sleeve.setAttribute("y", String(cy - 2.6));
    sleeve.setAttribute("width", "10.4");
    sleeve.setAttribute("height", "5.2");
  } else {
    sleeve.setAttribute("x", String(cx - 2.6));
    sleeve.setAttribute("y", String(cy - 5.2));
    sleeve.setAttribute("width", "5.2");
    sleeve.setAttribute("height", "10.4");
  }
  sleeve.setAttribute("rx", "1.5");
  sleeve.setAttribute("fill", coilShadow);
  sleeve.setAttribute("stroke", coilColor);
  sleeve.setAttribute("stroke-width", "0.85");
  g.appendChild(sleeve);

  [-2.6, 0, 2.6].forEach((offset) => {
    const ridge = document.createElementNS(SVG_NS, "line");
    if (isVert) {
      ridge.setAttribute("x1", String(cx + offset));
      ridge.setAttribute("y1", String(cy - 2.4));
      ridge.setAttribute("x2", String(cx + offset));
      ridge.setAttribute("y2", String(cy + 2.4));
    } else {
      ridge.setAttribute("x1", String(cx - 2.4));
      ridge.setAttribute("y1", String(cy + offset));
      ridge.setAttribute("x2", String(cx + 2.4));
      ridge.setAttribute("y2", String(cy + offset));
    }
    ridge.setAttribute("stroke", coilColor);
    ridge.setAttribute("stroke-width", "1.1");
    ridge.setAttribute("stroke-linecap", "round");
    g.appendChild(ridge);
  });

  parent.appendChild(g);
}
