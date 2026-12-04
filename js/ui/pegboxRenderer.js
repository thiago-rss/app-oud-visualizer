import { t } from "../core/i18n.js";
import { renderArtisticPegboxBody, getSculptedArtisticPegSpec } from "./artisticFormRenderer.js";
// @ts-check
/**
 * pegboxRenderer.js — Luthieria artesanal do cabeçote (Banjak) e cravelhas (Mafatih)
 * com afunilamento anatômico real (base larga na pestana -> ponta estreita abraçando
 * as bobinas das cordas) e diversidade fiel às escolas de Damasco, Cairo e Istambul.
 */

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Paletas e perfis artesanais do cabeçote (Banjak) e cravelhas (Mafatih)
 * alinhados às escolas de luthieria do aplicativo.
 */
export const PEGBOX_STYLES = {
  damascus: {
    schoolKey: "damascus",
    banjakProfile: "levant_taper",
    pegProfile: "levant_teardrop",
    woodLight: "#573924",
    woodMid: "#301d12",
    woodDark: "#140b06",
    chamberTop: "#080503",
    chamberBot: "#18100a",
    purfling: "#eee3cf",
    purflingOpacity: "0.84",
    purflingDash: "6,2.8,1.6,2.8",
    trim: "#dab05a",
    pegLight: "#43332b",
    pegDark: "#110b08",
    collar: "#e5be6a",
    eye: "#f8f1e4",
    crownShape: "octagram"
  },
  cairo: {
    schoolKey: "cairo",
    banjakProfile: "cairo_arch_taper",
    pegProfile: "baroque_petal",
    woodLight: "#764322",
    woodMid: "#43220f",
    woodDark: "#1a0c05",
    chamberTop: "#0b0502",
    chamberBot: "#221208",
    purfling: "#f4dba6",
    purflingOpacity: "0.86",
    purflingDash: "4.5,2.2",
    trim: "#eab34c",
    pegLight: "#733c1d",
    pegDark: "#241006",
    collar: "#f2c868",
    eye: "#fff6e5",
    crownShape: "rosette"
  },
  istanbul: {
    schoolKey: "istanbul",
    banjakProfile: "ottoman_wedge",
    pegProfile: "ottoman_finial",
    woodLight: "#3c353b",
    woodMid: "#211c21",
    woodDark: "#0c0a0d",
    chamberTop: "#050406",
    chamberBot: "#141116",
    purfling: "#e8e2d8",
    purflingOpacity: "0.74",
    purflingDash: "",
    trim: "#d1b379",
    pegLight: "#342e34",
    pegDark: "#0a080c",
    collar: "#e6dfd3",
    eye: "#f7f2ea",
    crownShape: "lozenge"
  },
  andalus: {
    schoolKey: "andalus",
    banjakProfile: "andalus_arch",
    pegProfile: "andalus_leaf",
    woodLight: "#653624",
    woodMid: "#391b11",
    woodDark: "#170905",
    chamberTop: "#0a0403",
    chamberBot: "#1d0e09",
    purfling: "#c8eee1",
    purflingOpacity: "0.84",
    purflingDash: "5,2.4,1.6,2.4",
    trim: "#e2b65e",
    pegLight: "#582a1a",
    pegDark: "#1a0a06",
    collar: "#e6be6c",
    eye: "#9ad6c4",
    crownShape: "octagram"
  },
  obsidian: {
    schoolKey: "digital",
    surfaceStyle: "digital",
    banjakProfile: "studio_faceted",
    pegProfile: "studio_monolith",
    woodLight: "#323846",
    woodMid: "#1a1e27",
    woodDark: "#0b0d12",
    chamberTop: "#050609",
    chamberBot: "#11141c",
    purfling: "#d8e3f2",
    purflingOpacity: "0.66",
    purflingDash: "",
    trim: "#d8b462",
    pegLight: "#2d3340",
    pegDark: "#0a0c11",
    collar: "#dfc076",
    eye: "#eef5ff",
    crownShape: "lozenge"
  },
  alabaster: {
    schoolKey: "digital",
    surfaceStyle: "digital",
    banjakProfile: "studio_faceted",
    pegProfile: "studio_monolith",
    woodLight: "#525766",
    woodMid: "#303440",
    woodDark: "#191c24",
    chamberTop: "#11131a",
    chamberBot: "#222631",
    purfling: "#faf5eb",
    purflingOpacity: "0.78",
    purflingDash: "",
    trim: "#c89b4b",
    pegLight: "#454a59",
    pegDark: "#1b1e26",
    collar: "#e6d2aa",
    eye: "#fffaf0",
    crownShape: "lozenge"
  },
  blueprint: {
    schoolKey: "digital",
    surfaceStyle: "blueprint",
    banjakProfile: "studio_faceted",
    pegProfile: "studio_monolith",
    woodLight: "#1d3d64",
    woodMid: "#10243d",
    woodDark: "#071221",
    chamberTop: "#040b16",
    chamberBot: "#0c1b30",
    purfling: "#7dd5fa",
    purflingOpacity: "0.80",
    purflingDash: "4,2.5",
    trim: "#64c6f2",
    pegLight: "#193659",
    pegDark: "#071324",
    collar: "#8adbfb",
    eye: "#e6f7ff",
    crownShape: "lozenge"
  }
};

/**
 * Parâmetros anatômicos reais de afunilamento por escola (Opção A).
 * Todos afunilam da pestana (t=0) para o ombro/coroa (t=1), eliminando espaços mortos laterais.
 */
const SCHOOL_GEOM_SPECS = {
  damascus: {
    school: "damascus",
    taperRatio: 0.54,      // -46% até o ombro: continuação clássica do braço cônico sírio
    curveBow: 1.8,         // levíssima curvatura orgânica acompanhando o leque das cordas
    wallThick: 10.2,
    crownExtH: 20,
    crownExtV: 18
  },
  istanbul: {
    school: "istanbul",
    taperRatio: 0.46,      // -54% até o ombro: cunha otomana esguia e precisa
    curveBow: -3.0,        // levíssima cintura côncava arquitetônica
    wallThick: 9.0,
    crownExtH: 15,
    crownExtV: 14
  },
  cairo: {
    school: "cairo",
    taperRatio: 0.60,      // -40% até o ombro: afunilamento encorpado e nobre do Cairo
    curveBow: 4.2,         // curvatura macia abraçando as bobinas
    wallThick: 11.0,
    crownExtH: 22,
    crownExtV: 20
  },
  andalus: {
    school: "andalus",
    taperRatio: 0.56,      // -44% até o ombro: elegância cordobesa em arco ogival estreito
    curveBow: 3.0,
    wallThick: 10.4,
    crownExtH: 21,
    crownExtV: 19
  },
  digital: {
    school: "digital",
    taperRatio: 0.48,      // -52% até o ombro: geometria facetada contemporânea de estúdio
    curveBow: -1.6,
    wallThick: 8.8,
    crownExtH: 15,
    crownExtV: 14
  }
};

function resolveSchool(traditionKey, pegStyle) {
  if (traditionKey === "cairo" || traditionKey === "istanbul" || traditionKey === "damascus" || traditionKey === "andalus") {
    return traditionKey;
  }
  if (traditionKey === "obsidian" || traditionKey === "alabaster" || traditionKey === "blueprint" || traditionKey === "digital") {
    return "digital";
  }
  const s = pegStyle?.schoolKey;
  if (s === "cairo" || s === "istanbul" || s === "andalus" || s === "digital") return s;
  return "damascus";
}

/**
 * Retorna o perfil geométrico de afunilamento para a escola ativa.
 * @param {string} traditionKey
 * @param {any} [pegStyle]
 */
export function getPegboxSchoolProfile(traditionKey, pegStyle) {
  const school = resolveSchool(traditionKey, pegStyle);
  return SCHOOL_GEOM_SPECS[school] || SCHOOL_GEOM_SPECS.damascus;
}

/**
 * Avalia exatamente a meia-largura da bochecha do Banjak em t ∈ [0, 1]
 * (corresponde exatamente à curva Bézier quadrática Q desenhada no SVG).
 *
 * @param {number} nutHalfW
 * @param {number} t
 * @param {{ taperRatio: number, curveBow: number }} spec
 * @returns {number}
 */
export function evalTaperedCheekHalfW(nutHalfW, t, spec) {
  const tc = Math.max(0, Math.min(1, t));
  const h0 = nutHalfW;
  const h1 = nutHalfW * spec.taperRatio;
  const hc = (h0 + h1) * 0.5 + spec.curveBow;
  const u = 1 - tc;
  return u * u * h0 + 2 * u * tc * hc + tc * tc * h1;
}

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
 * Desenha o corpo do cabeçote (Banjak) em modo VERTICAL com afunilamento anatômico real
 * (mais estreito no topo que na pestana) e acabamento distinto para Damasco, Cairo e Istambul.
 *
 * @param {SVGElement} svg
 * @param {{
 *   traditionKey: string,
 *   pegStyle: any,
 *   nutY: number,
 *   nutLeftX: number,
 *   nutRightX: number,
 *   shoulderY: number,
 *   centerX: number
 * }} cfg
 */
export function renderVerticalPegboxBody(svg, cfg) {
  const { traditionKey, pegStyle, nutY, nutLeftX, nutRightX, shoulderY, centerX, artisticForm } = cfg;

  const spec = getPegboxSchoolProfile(traditionKey, pegStyle);
  const school = spec.school;
  if (artisticForm && artisticForm !== "classic") {
    const nutHalfW = (nutRightX - nutLeftX) * 0.5;
    renderArtisticPegboxBody(svg, {
      formId: artisticForm,
      school,
      pegStyle,
      palette: cfg.palette,
      isVert: true,
      nutAxis: nutY,
      openAxis: cfg.openAxis,
      shoulderAxis: shoulderY,
      awayDir: -1,
      centerPerp: centerX,
      nutHalfW
    });
    return;
  }
  const pegboxG = document.createElementNS(SVG_NS, "g");
  pegboxG.setAttribute("class", "oud-pegbox-group");
  pegboxG.setAttribute("data-banjak-school", school);

  const nutHalfW = (nutRightX - nutLeftX) * 0.5;
  const shoulderHalfW = nutHalfW * spec.taperRatio;
  const ctrlHalfW = (nutHalfW + shoulderHalfW) * 0.5 + spec.curveBow;
  const midY = (nutY + shoulderY) * 0.5;

  const shL = centerX - shoulderHalfW;
  const shR = centerX + shoulderHalfW;
  const ctrlL = centerX - ctrlHalfW;
  const ctrlR = centerX + ctrlHalfW;
  const crownTipY = shoulderY - spec.crownExtV;

  // Câmara interna justa às bobinas (acompanhando exatamente o afunilamento)
  const wIn = spec.wallThick;
  const chNutL = nutLeftX + wIn;
  const chNutR = nutRightX - wIn;
  const chShY = shoulderY + 5;
  const chShHalfW = Math.max(20, shoulderHalfW - wIn + 0.5);
  const chCtrlHalfW = Math.max(26, ctrlHalfW - wIn);
  const chMidY = (nutY - 1.5 + chShY) * 0.5;

  let crownOuterD = "";
  let crownBevelD = "";
  let chamberTopD = "";

  if (school === "istanbul" || school === "digital") {
    // Istambul / Estúdio Digital: cunha arquitetônica afiada com bisel chanfrado reto
    const stepL = shL + 9;
    const stepR = shR - 9;
    const stepY = crownTipY + 4;
    crownOuterD = `L ${stepL.toFixed(1)},${stepY.toFixed(1)} L ${(centerX - 18).toFixed(1)},${crownTipY.toFixed(1)} L ${(centerX + 18).toFixed(1)},${crownTipY.toFixed(1)} L ${stepR.toFixed(1)},${stepY.toFixed(1)} L ${shR.toFixed(1)},${shoulderY.toFixed(1)}`;
    crownBevelD = `M ${(stepL + 2).toFixed(1)},${(stepY + 1.5).toFixed(1)} L ${(centerX - 16).toFixed(1)},${(crownTipY + 2.5).toFixed(1)} L ${(centerX + 16).toFixed(1)},${(crownTipY + 2.5).toFixed(1)} L ${(stepR - 2).toFixed(1)},${(stepY + 1.5).toFixed(1)}`;
    chamberTopD = `L ${(centerX + chShHalfW).toFixed(1)},${chShY.toFixed(1)}`;
  } else if (school === "cairo") {
    // Cairo: coroa curta em arco imperial arredondado com suave destaque central
    crownOuterD = `C ${(shL + 4).toFixed(1)},${(crownTipY + 3).toFixed(1)} ${(centerX - 24).toFixed(1)},${(crownTipY - 1).toFixed(1)} ${centerX.toFixed(1)},${(crownTipY - 2).toFixed(1)} C ${(centerX + 24).toFixed(1)},${(crownTipY - 1).toFixed(1)} ${(shR - 4).toFixed(1)},${(crownTipY + 3).toFixed(1)} ${shR.toFixed(1)},${shoulderY.toFixed(1)}`;
    crownBevelD = `M ${(shL + 8).toFixed(1)},${(shoulderY - 1).toFixed(1)} Q ${centerX.toFixed(1)},${(crownTipY + 4).toFixed(1)} ${(shR - 8).toFixed(1)},${(shoulderY - 1).toFixed(1)}`;
    chamberTopD = `Q ${centerX.toFixed(1)},${(chShY - 6).toFixed(1)} ${(centerX + chShHalfW).toFixed(1)},${chShY.toFixed(1)}`;
  } else {
    // Damasco: arremate clássico levantino estreito em arco suave contínuo
    crownOuterD = `C ${(shL + 5).toFixed(1)},${(crownTipY + 4).toFixed(1)} ${(centerX - 22).toFixed(1)},${(crownTipY + 1).toFixed(1)} ${centerX.toFixed(1)},${crownTipY.toFixed(1)} C ${(centerX + 22).toFixed(1)},${(crownTipY + 1).toFixed(1)} ${(shR - 5).toFixed(1)},${(crownTipY + 4).toFixed(1)} ${shR.toFixed(1)},${shoulderY.toFixed(1)}`;
    crownBevelD = `M ${(shL + 7).toFixed(1)},${(shoulderY - 1).toFixed(1)} Q ${centerX.toFixed(1)},${(crownTipY + 5).toFixed(1)} ${(shR - 7).toFixed(1)},${(shoulderY - 1).toFixed(1)}`;
    chamberTopD = `Q ${centerX.toFixed(1)},${(chShY - 4).toFixed(1)} ${(centerX + chShHalfW).toFixed(1)},${chShY.toFixed(1)}`;
  }

  const bodyD = [
    `M ${nutLeftX.toFixed(1)},${nutY.toFixed(1)}`,
    `Q ${ctrlL.toFixed(1)},${midY.toFixed(1)} ${shL.toFixed(1)},${shoulderY.toFixed(1)}`,
    crownOuterD,
    `Q ${ctrlR.toFixed(1)},${midY.toFixed(1)} ${nutRightX.toFixed(1)},${nutY.toFixed(1)}`,
    "Z"
  ].join(" ");

  const chamberD = [
    `M ${chNutL.toFixed(1)},${(nutY - 1.5).toFixed(1)}`,
    `Q ${(centerX - chCtrlHalfW).toFixed(1)},${chMidY.toFixed(1)} ${(centerX - chShHalfW).toFixed(1)},${chShY.toFixed(1)}`,
    chamberTopD,
    `Q ${(centerX + chCtrlHalfW).toFixed(1)},${chMidY.toFixed(1)} ${chNutR.toFixed(1)},${(nutY - 1.5).toFixed(1)}`,
    "Z"
  ].join(" ");

  // Sombra projetada suave sob o cabeçote
  const dropShadow = document.createElementNS(SVG_NS, "path");
  dropShadow.setAttribute("d", bodyD);
  dropShadow.setAttribute("transform", "translate(0, 3.0)");
  dropShadow.setAttribute("fill", "#050302");
  dropShadow.setAttribute("opacity", "0.34");
  dropShadow.setAttribute("pointer-events", "none");
  pegboxG.appendChild(dropShadow);

  const bodyPath = document.createElementNS(SVG_NS, "path");
  bodyPath.setAttribute("class", "oud-banjak-body");
  bodyPath.setAttribute("d", bodyD);
  bodyPath.setAttribute("fill", "url(#pegboxWoodGrad)");
  bodyPath.setAttribute("stroke", pegStyle.trim);
  bodyPath.setAttribute("stroke-width", school === "cairo" ? "1.95" : "1.7");
  pegboxG.appendChild(bodyPath);

  if (school !== "digital") {
    const bodyGrain = document.createElementNS(SVG_NS, "path");
    bodyGrain.setAttribute("d", bodyD);
    bodyGrain.setAttribute("fill", "#2c2018");
    bodyGrain.setAttribute("filter", "url(#woodGrainEbony)");
    bodyGrain.setAttribute("pointer-events", "none");
    pegboxG.appendChild(bodyGrain);
  }

  const bodySheen = document.createElementNS(SVG_NS, "path");
  bodySheen.setAttribute("class", "oud-banjak-sheen");
  bodySheen.setAttribute("d", bodyD);
  bodySheen.setAttribute("fill", "url(#ebonySheen)");
  bodySheen.setAttribute("pointer-events", "none");
  pegboxG.appendChild(bodySheen);

  const crownBevel = document.createElementNS(SVG_NS, "path");
  crownBevel.setAttribute("d", crownBevelD);
  crownBevel.setAttribute("fill", "none");
  crownBevel.setAttribute("stroke", "rgba(255, 245, 224, 0.24)");
  crownBevel.setAttribute("stroke-width", "1.05");
  crownBevel.setAttribute("stroke-linecap", "round");
  crownBevel.setAttribute("pointer-events", "none");
  pegboxG.appendChild(crownBevel);

  // Filetes de marchetaria seguindo fielmente o ângulo afunilado das bochechas
  const pOff = school === "istanbul" ? 3.8 : 4.4;
  [
    `M ${(nutLeftX + pOff).toFixed(1)},${(nutY - 2).toFixed(1)} Q ${(ctrlL + pOff).toFixed(1)},${midY.toFixed(1)} ${(shL + pOff).toFixed(1)},${(shoulderY + 1).toFixed(1)}`,
    `M ${(nutRightX - pOff).toFixed(1)},${(nutY - 2).toFixed(1)} Q ${(ctrlR - pOff).toFixed(1)},${midY.toFixed(1)} ${(shR - pOff).toFixed(1)},${(shoulderY + 1).toFixed(1)}`
  ].forEach((dStr) => {
    const pBed = document.createElementNS(SVG_NS, "path");
    pBed.setAttribute("d", dStr);
    pBed.setAttribute("fill", "none");
    pBed.setAttribute("stroke", "#0a0604");
    pBed.setAttribute("stroke-width", "2.1");
    pBed.setAttribute("opacity", "0.52");
    pegboxG.appendChild(pBed);

    const pLine = document.createElementNS(SVG_NS, "path");
    pLine.setAttribute("d", dStr);
    pLine.setAttribute("fill", "none");
    pLine.setAttribute("stroke", pegStyle.purfling);
    pLine.setAttribute("stroke-width", school === "istanbul" ? "0.95" : "1.25");
    if (pegStyle.purflingDash) pLine.setAttribute("stroke-dasharray", pegStyle.purflingDash);
    pLine.setAttribute("opacity", pegStyle.purflingOpacity);
    pegboxG.appendChild(pLine);
  });

  if (school === "cairo") {
    const gOff = 7.4;
    [
      `M ${(nutLeftX + gOff).toFixed(1)},${(nutY - 2).toFixed(1)} Q ${(ctrlL + gOff).toFixed(1)},${midY.toFixed(1)} ${(shL + gOff).toFixed(1)},${(shoulderY + 2).toFixed(1)}`,
      `M ${(nutRightX - gOff).toFixed(1)},${(nutY - 2).toFixed(1)} Q ${(ctrlR - gOff).toFixed(1)},${midY.toFixed(1)} ${(shR - gOff).toFixed(1)},${(shoulderY + 2).toFixed(1)}`
    ].forEach((dStr) => {
      const innerGold = document.createElementNS(SVG_NS, "path");
      innerGold.setAttribute("d", dStr);
      innerGold.setAttribute("fill", "none");
      innerGold.setAttribute("stroke", pegStyle.trim);
      innerGold.setAttribute("stroke-width", "0.8");
      innerGold.setAttribute("opacity", "0.74");
      pegboxG.appendChild(innerGold);
    });
  }

  // Câmara interna rebaixada
  const chamberRim = document.createElementNS(SVG_NS, "path");
  chamberRim.setAttribute("d", chamberD);
  chamberRim.setAttribute("fill", "none");
  chamberRim.setAttribute("stroke", "#050302");
  chamberRim.setAttribute("stroke-width", "2.8");
  chamberRim.setAttribute("opacity", "0.62");
  pegboxG.appendChild(chamberRim);

  const chamberPath = document.createElementNS(SVG_NS, "path");
  chamberPath.setAttribute("d", chamberD);
  chamberPath.setAttribute("fill", "url(#pegChamberGrad)");
  chamberPath.setAttribute("stroke", school === "istanbul" ? "rgba(232, 226, 216, 0.34)" : "rgba(218, 176, 90, 0.44)");
  chamberPath.setAttribute("stroke-width", school === "cairo" ? "1.15" : "0.9");
  pegboxG.appendChild(chamberPath);

  if (school !== "digital") {
    const chamberGrain = document.createElementNS(SVG_NS, "path");
    chamberGrain.setAttribute("d", chamberD);
    chamberGrain.setAttribute("fill", pegStyle.woodDark);
    chamberGrain.setAttribute("opacity", "0.52");
    chamberGrain.setAttribute("filter", "url(#woodGrainEbony)");
    chamberGrain.setAttribute("pointer-events", "none");
    pegboxG.appendChild(chamberGrain);
  }

  const chamberSpine = document.createElementNS(SVG_NS, "line");
  chamberSpine.setAttribute("x1", String(centerX.toFixed(1)));
  chamberSpine.setAttribute("y1", String((nutY - 4).toFixed(1)));
  chamberSpine.setAttribute("x2", String(centerX.toFixed(1)));
  chamberSpine.setAttribute("y2", String((chShY + 2).toFixed(1)));
  chamberSpine.setAttribute("stroke", "rgba(255, 236, 204, 0.08)");
  chamberSpine.setAttribute("stroke-width", "0.9");
  chamberSpine.setAttribute("pointer-events", "none");
  pegboxG.appendChild(chamberSpine);

  const bendShadow = document.createElementNS(SVG_NS, "path");
  bendShadow.setAttribute(
    "d",
    `M ${(chNutL + 1).toFixed(1)},${(nutY - 2).toFixed(1)} L ${(chNutR - 1).toFixed(1)},${(nutY - 2).toFixed(1)} Q ${centerX.toFixed(1)},${(nutY - 20).toFixed(1)} ${(chNutL + 1).toFixed(1)},${(nutY - 2).toFixed(1)} Z`
  );
  bendShadow.setAttribute("fill", "rgba(0, 0, 0, 0.38)");
  bendShadow.setAttribute("pointer-events", "none");
  pegboxG.appendChild(bendShadow);

  // Ornamento da coroa estreita por escola
  const jewelY = (crownTipY + shoulderY) * 0.5 + 1.5;
  if (school === "cairo") {
    const halo = document.createElementNS(SVG_NS, "circle");
    halo.setAttribute("cx", String(centerX.toFixed(1)));
    halo.setAttribute("cy", String(jewelY.toFixed(1)));
    halo.setAttribute("r", "5.8");
    halo.setAttribute("fill", "rgba(234, 179, 76, 0.24)");
    halo.setAttribute("stroke", pegStyle.trim);
    halo.setAttribute("stroke-width", "0.9");
    pegboxG.appendChild(halo);

    const sun = document.createElementNS(SVG_NS, "polygon");
    sun.setAttribute("points", createOctagramStarPath(centerX, jewelY, 4.6, 2.1));
    sun.setAttribute("fill", pegStyle.purfling);
    sun.setAttribute("stroke", pegStyle.trim);
    sun.setAttribute("stroke-width", "0.65");
    pegboxG.appendChild(sun);
  } else if (school === "istanbul" || school === "digital") {
    const lozenge = document.createElementNS(SVG_NS, "polygon");
    lozenge.setAttribute(
      "points",
      `${(centerX - 9.5).toFixed(1)},${jewelY.toFixed(1)} ${centerX.toFixed(1)},${(jewelY - 3.2).toFixed(1)} ${(centerX + 9.5).toFixed(1)},${jewelY.toFixed(1)} ${centerX.toFixed(1)},${(jewelY + 3.2).toFixed(1)}`
    );
    lozenge.setAttribute("fill", "rgba(232, 226, 216, 0.22)");
    lozenge.setAttribute("stroke", pegStyle.collar);
    lozenge.setAttribute("stroke-width", "0.85");
    pegboxG.appendChild(lozenge);

    const pin = document.createElementNS(SVG_NS, "circle");
    pin.setAttribute("cx", String(centerX.toFixed(1)));
    pin.setAttribute("cy", String(jewelY.toFixed(1)));
    pin.setAttribute("r", "1.35");
    pin.setAttribute("fill", pegStyle.eye);
    pegboxG.appendChild(pin);
  } else {
    const star = document.createElementNS(SVG_NS, "polygon");
    star.setAttribute("points", createOctagramStarPath(centerX, jewelY, 4.8, 2.3));
    star.setAttribute("fill", pegStyle.eye);
    star.setAttribute("fill-opacity", "0.86");
    star.setAttribute("stroke", pegStyle.trim);
    star.setAttribute("stroke-width", "0.8");
    pegboxG.appendChild(star);

    [centerX - 18, centerX + 18].forEach((vx) => {
      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("cx", String(vx.toFixed(1)));
      dot.setAttribute("cy", String((jewelY + 1).toFixed(1)));
      dot.setAttribute("r", "1.45");
      dot.setAttribute("fill", pegStyle.eye);
      dot.setAttribute("opacity", "0.82");
      pegboxG.appendChild(dot);
    });
  }

  svg.appendChild(pegboxG);
}

/**
 * Desenha o corpo do cabeçote (Banjak) em modo HORIZONTAL (destro e canhoto)
 * com afunilamento anatômico real da pestana até a ponta estreita e diversidade
 * fiel às escolas de Damasco, Cairo e Istambul.
 *
 * @param {SVGElement} svg
 * @param {{
 *   traditionKey: string,
 *   pegStyle: any,
 *   nutX: number,
 *   nutTopY: number,
 *   nutBotY: number,
 *   shoulderX: number,
 *   centerY: number,
 *   awayDir: number
 * }} cfg
 */
export function renderHorizontalPegboxBody(svg, cfg) {
  const { traditionKey, pegStyle, nutX, nutTopY, nutBotY, shoulderX, centerY, awayDir, artisticForm } = cfg;

  const spec = getPegboxSchoolProfile(traditionKey, pegStyle);
  const school = spec.school;
  if (artisticForm && artisticForm !== "classic") {
    const nutHalfW = (nutBotY - nutTopY) * 0.5;
    renderArtisticPegboxBody(svg, {
      formId: artisticForm,
      school,
      pegStyle,
      palette: cfg.palette,
      isVert: false,
      nutAxis: nutX,
      openAxis: cfg.openAxis,
      shoulderAxis: shoulderX,
      awayDir,
      centerPerp: centerY,
      nutHalfW
    });
    return;
  }
  const pegboxG = document.createElementNS(SVG_NS, "g");
  pegboxG.setAttribute("class", "oud-pegbox-group");
  pegboxG.setAttribute("data-banjak-school", school);

  const nutHalfW = (nutBotY - nutTopY) * 0.5;
  const shoulderHalfW = nutHalfW * spec.taperRatio;
  const ctrlHalfW = (nutHalfW + shoulderHalfW) * 0.5 + spec.curveBow;
  const midX = (nutX + shoulderX) * 0.5;

  const shTopY = centerY - shoulderHalfW;
  const shBotY = centerY + shoulderHalfW;
  const ctrlTopY = centerY - ctrlHalfW;
  const ctrlBotY = centerY + ctrlHalfW;
  const crownTipX = shoulderX + awayDir * spec.crownExtH;

  // Câmara interna acompanhando exatamente a conicidade da madeira (zero vazio lateral)
  const wIn = spec.wallThick;
  const chNutTopY = nutTopY + wIn;
  const chNutBotY = nutBotY - wIn;
  const chShX = shoulderX - awayDir * 5.5;
  const chShHalfW = Math.max(20, shoulderHalfW - wIn + 0.5);
  const chCtrlHalfW = Math.max(26, ctrlHalfW - wIn);
  const chMidX = (nutX + awayDir * 1.5 + chShX) * 0.5;

  let crownOuterD = "";
  let crownBevelD = "";
  let chamberFarD = "";

  if (school === "istanbul" || school === "digital") {
    // Istambul / Estúdio Digital: cunha esguia fechando em bisel reto chanfrado minimalista
    const stepTopY = shTopY + 9;
    const stepBotY = shBotY - 9;
    const stepX = crownTipX - awayDir * 4;
    crownOuterD = `L ${stepX.toFixed(1)},${stepTopY.toFixed(1)} L ${crownTipX.toFixed(1)},${(centerY - 19).toFixed(1)} L ${crownTipX.toFixed(1)},${(centerY + 19).toFixed(1)} L ${stepX.toFixed(1)},${stepBotY.toFixed(1)} L ${shoulderX.toFixed(1)},${shBotY.toFixed(1)}`;
    crownBevelD = `M ${(stepX - awayDir * 1.5).toFixed(1)},${(stepTopY + 2).toFixed(1)} L ${(crownTipX - awayDir * 2.5).toFixed(1)},${(centerY - 17).toFixed(1)} L ${(crownTipX - awayDir * 2.5).toFixed(1)},${(centerY + 17).toFixed(1)} L ${(stepX - awayDir * 1.5).toFixed(1)},${(stepBotY - 2).toFixed(1)}`;
    chamberFarD = `L ${chShX.toFixed(1)},${(centerY + chShHalfW).toFixed(1)}`;
  } else if (school === "cairo") {
    // Cairo: afunilamento encorpado fechando em arco arredondado imperial
    crownOuterD = `C ${(crownTipX - awayDir * 3).toFixed(1)},${(shTopY + 4).toFixed(1)} ${(crownTipX + awayDir * 1).toFixed(1)},${(centerY - 25).toFixed(1)} ${(crownTipX + awayDir * 2.5).toFixed(1)},${centerY.toFixed(1)} C ${(crownTipX + awayDir * 1).toFixed(1)},${(centerY + 25).toFixed(1)} ${(crownTipX - awayDir * 3).toFixed(1)},${(shBotY - 4).toFixed(1)} ${shoulderX.toFixed(1)},${shBotY.toFixed(1)}`;
    crownBevelD = `M ${(shoulderX + awayDir * 1).toFixed(1)},${(shTopY + 9).toFixed(1)} Q ${(crownTipX - awayDir * 4).toFixed(1)},${centerY.toFixed(1)} ${(shoulderX + awayDir * 1).toFixed(1)},${(shBotY - 9).toFixed(1)}`;
    chamberFarD = `Q ${(chShX + awayDir * 6.5).toFixed(1)},${centerY.toFixed(1)} ${chShX.toFixed(1)},${(centerY + chShHalfW).toFixed(1)}`;
  } else {
    // Damasco: afunilamento clássico sírio encerrando em arco estreito suave
    crownOuterD = `C ${(crownTipX - awayDir * 4).toFixed(1)},${(shTopY + 5).toFixed(1)} ${(crownTipX - awayDir * 1).toFixed(1)},${(centerY - 23).toFixed(1)} ${crownTipX.toFixed(1)},${centerY.toFixed(1)} C ${(crownTipX - awayDir * 1).toFixed(1)},${(centerY + 23).toFixed(1)} ${(crownTipX - awayDir * 4).toFixed(1)},${(shBotY - 5).toFixed(1)} ${shoulderX.toFixed(1)},${shBotY.toFixed(1)}`;
    crownBevelD = `M ${(shoulderX + awayDir * 1).toFixed(1)},${(shTopY + 8).toFixed(1)} Q ${(crownTipX - awayDir * 5).toFixed(1)},${centerY.toFixed(1)} ${(shoulderX + awayDir * 1).toFixed(1)},${(shBotY - 8).toFixed(1)}`;
    chamberFarD = `Q ${(chShX + awayDir * 4.5).toFixed(1)},${centerY.toFixed(1)} ${chShX.toFixed(1)},${(centerY + chShHalfW).toFixed(1)}`;
  }

  const bodyD = [
    `M ${nutX.toFixed(1)},${nutTopY.toFixed(1)}`,
    `Q ${midX.toFixed(1)},${ctrlTopY.toFixed(1)} ${shoulderX.toFixed(1)},${shTopY.toFixed(1)}`,
    crownOuterD,
    `Q ${midX.toFixed(1)},${ctrlBotY.toFixed(1)} ${nutX.toFixed(1)},${nutBotY.toFixed(1)}`,
    "Z"
  ].join(" ");

  const chamberD = [
    `M ${(nutX + awayDir * 1.5).toFixed(1)},${chNutTopY.toFixed(1)}`,
    `Q ${chMidX.toFixed(1)},${(centerY - chCtrlHalfW).toFixed(1)} ${chShX.toFixed(1)},${(centerY - chShHalfW).toFixed(1)}`,
    chamberFarD,
    `Q ${chMidX.toFixed(1)},${(centerY + chCtrlHalfW).toFixed(1)} ${(nutX + awayDir * 1.5).toFixed(1)},${chNutBotY.toFixed(1)}`,
    "Z"
  ].join(" ");

  // Sombra suave projetada para destacar o Banjak do fundo
  const dropShadow = document.createElementNS(SVG_NS, "path");
  dropShadow.setAttribute("d", bodyD);
  dropShadow.setAttribute("transform", "translate(0, 3.8)");
  dropShadow.setAttribute("fill", "#050302");
  dropShadow.setAttribute("opacity", "0.35");
  dropShadow.setAttribute("pointer-events", "none");
  pegboxG.appendChild(dropShadow);

  const bodyPath = document.createElementNS(SVG_NS, "path");
  bodyPath.setAttribute("class", "oud-banjak-body");
  bodyPath.setAttribute("d", bodyD);
  bodyPath.setAttribute("fill", "url(#pegboxWoodGrad)");
  bodyPath.setAttribute("stroke", pegStyle.trim);
  bodyPath.setAttribute("stroke-width", school === "cairo" ? "2.0" : "1.75");
  pegboxG.appendChild(bodyPath);

  if (school !== "digital") {
    const bodyGrain = document.createElementNS(SVG_NS, "path");
    bodyGrain.setAttribute("d", bodyD);
    bodyGrain.setAttribute("fill", "#2c2018");
    bodyGrain.setAttribute("filter", "url(#woodGrainEbony)");
    bodyGrain.setAttribute("pointer-events", "none");
    pegboxG.appendChild(bodyGrain);
  }

  const bodySheen = document.createElementNS(SVG_NS, "path");
  bodySheen.setAttribute("class", "oud-banjak-sheen");
  bodySheen.setAttribute("d", bodyD);
  bodySheen.setAttribute("fill", "url(#ebonySheen)");
  bodySheen.setAttribute("pointer-events", "none");
  pegboxG.appendChild(bodySheen);

  const crownBevel = document.createElementNS(SVG_NS, "path");
  crownBevel.setAttribute("d", crownBevelD);
  crownBevel.setAttribute("fill", "none");
  crownBevel.setAttribute("stroke", "rgba(255, 245, 224, 0.22)");
  crownBevel.setAttribute("stroke-width", "1.1");
  crownBevel.setAttribute("stroke-linecap", "round");
  crownBevel.setAttribute("pointer-events", "none");
  pegboxG.appendChild(crownBevel);

  // Filetes de madrepérola acompanhando fielmente a linha afunilada das bochechas
  const pOff = school === "istanbul" ? 3.9 : 4.5;
  [
    `M ${(nutX + awayDir * 2).toFixed(1)},${(nutTopY + pOff).toFixed(1)} Q ${midX.toFixed(1)},${(ctrlTopY + pOff).toFixed(1)} ${(shoulderX - awayDir * 1).toFixed(1)},${(shTopY + pOff).toFixed(1)}`,
    `M ${(nutX + awayDir * 2).toFixed(1)},${(nutBotY - pOff).toFixed(1)} Q ${midX.toFixed(1)},${(ctrlBotY - pOff).toFixed(1)} ${(shoulderX - awayDir * 1).toFixed(1)},${(shBotY - pOff).toFixed(1)}`
  ].forEach((dStr) => {
    const pBed = document.createElementNS(SVG_NS, "path");
    pBed.setAttribute("d", dStr);
    pBed.setAttribute("fill", "none");
    pBed.setAttribute("stroke", "#0a0604");
    pBed.setAttribute("stroke-width", "2.2");
    pBed.setAttribute("opacity", "0.54");
    pegboxG.appendChild(pBed);

    const pLine = document.createElementNS(SVG_NS, "path");
    pLine.setAttribute("d", dStr);
    pLine.setAttribute("fill", "none");
    pLine.setAttribute("stroke", pegStyle.purfling);
    pLine.setAttribute("stroke-width", school === "istanbul" ? "1.0" : "1.3");
    if (pegStyle.purflingDash) pLine.setAttribute("stroke-dasharray", pegStyle.purflingDash);
    pLine.setAttribute("opacity", pegStyle.purflingOpacity);
    pegboxG.appendChild(pLine);
  });

  if (school === "cairo") {
    const gOff = 7.6;
    [
      `M ${(nutX + awayDir * 2).toFixed(1)},${(nutTopY + gOff).toFixed(1)} Q ${midX.toFixed(1)},${(ctrlTopY + gOff).toFixed(1)} ${(shoulderX - awayDir * 2.5).toFixed(1)},${(shTopY + gOff).toFixed(1)}`,
      `M ${(nutX + awayDir * 2).toFixed(1)},${(nutBotY - gOff).toFixed(1)} Q ${midX.toFixed(1)},${(ctrlBotY - gOff).toFixed(1)} ${(shoulderX - awayDir * 2.5).toFixed(1)},${(shBotY - gOff).toFixed(1)}`
    ].forEach((dStr) => {
      const innerGold = document.createElementNS(SVG_NS, "path");
      innerGold.setAttribute("d", dStr);
      innerGold.setAttribute("fill", "none");
      innerGold.setAttribute("stroke", pegStyle.trim);
      innerGold.setAttribute("stroke-width", "0.85");
      innerGold.setAttribute("opacity", "0.76");
      pegboxG.appendChild(innerGold);
    });
  }

  // Câmara interna rebaixada
  const chamberRim = document.createElementNS(SVG_NS, "path");
  chamberRim.setAttribute("d", chamberD);
  chamberRim.setAttribute("fill", "none");
  chamberRim.setAttribute("stroke", "#050302");
  chamberRim.setAttribute("stroke-width", "3.0");
  chamberRim.setAttribute("opacity", "0.64");
  pegboxG.appendChild(chamberRim);

  const chamberPath = document.createElementNS(SVG_NS, "path");
  chamberPath.setAttribute("d", chamberD);
  chamberPath.setAttribute("fill", "url(#pegChamberGrad)");
  chamberPath.setAttribute("stroke", school === "istanbul" ? "rgba(232, 226, 216, 0.34)" : "rgba(218, 176, 90, 0.45)");
  chamberPath.setAttribute("stroke-width", school === "cairo" ? "1.2" : "0.95");
  pegboxG.appendChild(chamberPath);

  if (school !== "digital") {
    const chamberGrain = document.createElementNS(SVG_NS, "path");
    chamberGrain.setAttribute("d", chamberD);
    chamberGrain.setAttribute("fill", pegStyle.woodDark);
    chamberGrain.setAttribute("opacity", "0.52");
    chamberGrain.setAttribute("filter", "url(#woodGrainEbony)");
    chamberGrain.setAttribute("pointer-events", "none");
    pegboxG.appendChild(chamberGrain);
  }

  const chamberSpine = document.createElementNS(SVG_NS, "line");
  chamberSpine.setAttribute("x1", String((nutX + awayDir * 4).toFixed(1)));
  chamberSpine.setAttribute("y1", String(centerY.toFixed(1)));
  chamberSpine.setAttribute("x2", String((chShX - awayDir * 2).toFixed(1)));
  chamberSpine.setAttribute("y2", String(centerY.toFixed(1)));
  chamberSpine.setAttribute("stroke", "rgba(255, 236, 204, 0.08)");
  chamberSpine.setAttribute("stroke-width", "0.95");
  chamberSpine.setAttribute("pointer-events", "none");
  pegboxG.appendChild(chamberSpine);

  const bendShadow = document.createElementNS(SVG_NS, "path");
  bendShadow.setAttribute(
    "d",
    `M ${(nutX + awayDir * 2).toFixed(1)},${(chNutTopY + 1).toFixed(1)} L ${(nutX + awayDir * 2).toFixed(1)},${(chNutBotY - 1).toFixed(1)} Q ${(nutX + awayDir * 22).toFixed(1)},${centerY.toFixed(1)} ${(nutX + awayDir * 2).toFixed(1)},${(chNutTopY + 1).toFixed(1)} Z`
  );
  bendShadow.setAttribute("fill", "rgba(0, 0, 0, 0.38)");
  bendShadow.setAttribute("pointer-events", "none");
  pegboxG.appendChild(bendShadow);

  // Medalhão discreto e proporcional na coroa estreita
  const medX = (shoulderX + crownTipX) * 0.5 - awayDir * 1.5;
  if (school === "cairo") {
    const halo = document.createElementNS(SVG_NS, "circle");
    halo.setAttribute("cx", String(medX.toFixed(1)));
    halo.setAttribute("cy", String(centerY.toFixed(1)));
    halo.setAttribute("r", "6.6");
    halo.setAttribute("fill", "rgba(234, 179, 76, 0.24)");
    halo.setAttribute("stroke", pegStyle.trim);
    halo.setAttribute("stroke-width", "0.95");
    pegboxG.appendChild(halo);

    const rosette = document.createElementNS(SVG_NS, "polygon");
    rosette.setAttribute("points", createOctagramStarPath(medX, centerY, 5.2, 2.3));
    rosette.setAttribute("fill", pegStyle.purfling);
    rosette.setAttribute("stroke", pegStyle.trim);
    rosette.setAttribute("stroke-width", "0.7");
    pegboxG.appendChild(rosette);
  } else if (school === "istanbul" || school === "digital") {
    const lozenge = document.createElementNS(SVG_NS, "polygon");
    lozenge.setAttribute(
      "points",
      `${medX.toFixed(1)},${(centerY - 10.5).toFixed(1)} ${(medX + 3.6).toFixed(1)},${centerY.toFixed(1)} ${medX.toFixed(1)},${(centerY + 10.5).toFixed(1)} ${(medX - 3.6).toFixed(1)},${centerY.toFixed(1)}`
    );
    lozenge.setAttribute("fill", "rgba(232, 226, 216, 0.22)");
    lozenge.setAttribute("stroke", pegStyle.collar);
    lozenge.setAttribute("stroke-width", "0.9");
    pegboxG.appendChild(lozenge);

    const pin = document.createElementNS(SVG_NS, "circle");
    pin.setAttribute("cx", String(medX.toFixed(1)));
    pin.setAttribute("cy", String(centerY.toFixed(1)));
    pin.setAttribute("r", "1.45");
    pin.setAttribute("fill", pegStyle.eye);
    pegboxG.appendChild(pin);
  } else {
    const star = document.createElementNS(SVG_NS, "polygon");
    star.setAttribute("points", createOctagramStarPath(medX, centerY, 5.4, 2.6));
    star.setAttribute("fill", pegStyle.eye);
    star.setAttribute("fill-opacity", "0.88");
    star.setAttribute("stroke", pegStyle.trim);
    star.setAttribute("stroke-width", "0.85");
    pegboxG.appendChild(star);

    [centerY - 19, centerY + 19].forEach((vy) => {
      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("cx", String((medX - awayDir * 1.5).toFixed(1)));
      dot.setAttribute("cy", String(vy.toFixed(1)));
      dot.setAttribute("r", "1.6");
      dot.setAttribute("fill", pegStyle.eye);
      dot.setAttribute("opacity", "0.82");
      pegboxG.appendChild(dot);
    });
  }

  svg.appendChild(pegboxG);
}

/**
 * Desenha uma cravelha (Miftah) torneada e esguia em madeira polida,
 * escalonada organicamente sobre a bochecha afunilada do Banjak.
 *
 * @param {SVGElement} parent
 * @param {{
 *   baseX: number,
 *   baseY: number,
 *   side: "TOP"|"BOTTOM"|"LEFT"|"RIGHT",
 *   traditionKey?: string,
 *   pegStyle: any,
 *   courseObj: any,
 *   isEn: boolean,
 *   lang?: string,
 *   onPegClick: () => void
 * }} opts
 * @returns {{ headX: number, headY: number }}
 */
export function appendSculptedPeg(parent, opts) {
  const { baseX, baseY, side, traditionKey, pegStyle, courseObj, isEn, lang: optLang, onPegClick, artisticForm, fanTiltDeg = 0 } = opts;
  const lang = optLang || (isEn ? "en" : "pt");
  const school = resolveSchool(traditionKey, pegStyle);

  const isHorizontalPeg = side === "LEFT" || side === "RIGHT";

  // Modo Escultórico 8B: cravelha ampla com raiz larga integrada diretamente à cintura do cabeçote
  if (artisticForm && artisticForm !== "classic") {
    const artSpec = getSculptedArtisticPegSpec(artisticForm);
    const sc = isHorizontalPeg ? 0.92 : 1.04;
    const baseAngle = side === "TOP" ? 0 : (side === "BOTTOM" ? 180 : (side === "LEFT" ? -90 : 90));
    const totalAngle = baseAngle + Number(fanTiltDeg || 0);
    const rad = ((totalAngle - 90) * Math.PI) / 180;
    const dist = artSpec.centroidDist * sc;
    const headX = baseX + Math.cos(rad) * dist;
    const headY = baseY + Math.sin(rad) * dist;

    const rootG = document.createElementNS(SVG_NS, "g");
    rootG.setAttribute("class", "peg-node");
    rootG.setAttribute("data-peg-school", school);
    rootG.setAttribute("data-artistic-form", artisticForm);

    const title = document.createElementNS(SVG_NS, "title");
    const locOrd = courseObj?.course ? t(lang, `courseOrd${courseObj.course}`) : "";
    const parsedCourse = parseCourseLabel(courseObj.label);
    const locCourseLbl = locOrd ? `${locOrd} ${parsedCourse.note}` : courseObj.label;
    title.textContent = `${t(lang, "pegClickPrefix")} ${locCourseLbl} (${courseObj.freq_hz.toFixed(1)} Hz)`;
    rootG.appendChild(title);

    const geomG = document.createElementNS(SVG_NS, "g");
    geomG.setAttribute("transform", `translate(${baseX.toFixed(1)}, ${baseY.toFixed(1)}) rotate(${totalAngle.toFixed(1)}) scale(${sc.toFixed(2)})`);

    const hitArea = document.createElementNS(SVG_NS, "rect");
    hitArea.setAttribute("x", "-18");
    hitArea.setAttribute("y", "-56");
    hitArea.setAttribute("width", "36");
    hitArea.setAttribute("height", "62");
    hitArea.setAttribute("fill", "transparent");
    geomG.appendChild(hitArea);

    // Sombra macia do conjunto articulado (pescoço + cabeça)
    const shNeck = document.createElementNS(SVG_NS, "path");
    shNeck.setAttribute("d", artSpec.neckD);
    shNeck.setAttribute("transform", "translate(1.3, 2.0)");
    shNeck.setAttribute("fill", "#040201");
    shNeck.setAttribute("opacity", "0.32");
    shNeck.setAttribute("pointer-events", "none");
    geomG.appendChild(shNeck);

    const sh = document.createElementNS(SVG_NS, "path");
    sh.setAttribute("d", artSpec.outerD);
    sh.setAttribute("transform", "translate(1.4, 2.2)");
    sh.setAttribute("fill", "#040201");
    sh.setAttribute("opacity", "0.30");
    sh.setAttribute("pointer-events", "none");
    geomG.appendChild(sh);

    // Pescoço ergonômico robusto saindo do espelho metálico da bochecha
    const neckEl = document.createElementNS(SVG_NS, "path");
    neckEl.setAttribute("d", artSpec.neckD);
    neckEl.setAttribute("fill", "url(#artSpindleGrad)");
    neckEl.setAttribute("stroke", "#120a05");
    neckEl.setAttribute("stroke-width", "0.75");
    geomG.appendChild(neckEl);

    // Colar metálico articulado entre pescoço e cabeça
    const collarEl = document.createElementNS(SVG_NS, "ellipse");
    collarEl.setAttribute("cx", "0");
    collarEl.setAttribute("cy", String(artSpec.collarY.toFixed(1)));
    collarEl.setAttribute("rx", String(artSpec.collarRx.toFixed(1)));
    collarEl.setAttribute("ry", "1.7");
    collarEl.setAttribute("fill", pegStyle.collar || "#d8ac54");
    collarEl.setAttribute("stroke", "#120a05");
    collarEl.setAttribute("stroke-width", "0.55");
    geomG.appendChild(collarEl);

    // Cabeça escultórica generosa e refinada
    const body = document.createElementNS(SVG_NS, "path");
    body.setAttribute("d", artSpec.outerD);
    body.setAttribute("fill", "url(#artPegSculptGrad)");
    body.setAttribute("stroke", pegStyle.trim || pegStyle.collar);
    body.setAttribute("stroke-width", "1.05");
    body.setAttribute("stroke-opacity", "0.84");
    geomG.appendChild(body);

    // Recesso/camada interna suave
    const inner = document.createElementNS(SVG_NS, "path");
    inner.setAttribute("d", artSpec.innerD);
    inner.setAttribute("fill", "url(#artPegInnerPool)");
    inner.setAttribute("stroke", "rgba(255, 245, 224, 0.24)");
    inner.setAttribute("stroke-width", "0.65");
    inner.setAttribute("pointer-events", "none");
    geomG.appendChild(inner);

    // Veio especular orgânico
    const vein = document.createElementNS(SVG_NS, "path");
    vein.setAttribute("d", artSpec.veinD);
    vein.setAttribute("fill", "none");
    vein.setAttribute("stroke", "rgba(255, 248, 232, 0.42)");
    vein.setAttribute("stroke-width", "1.05");
    vein.setAttribute("stroke-linecap", "round");
    vein.setAttribute("pointer-events", "none");
    geomG.appendChild(vein);

    // Gema/olho sutil no ápice
    const gem = document.createElementNS(SVG_NS, "circle");
    gem.setAttribute("cx", "0");
    gem.setAttribute("cy", String(artSpec.gemY.toFixed(1)));
    gem.setAttribute("r", "1.7");
    gem.setAttribute("fill", pegStyle.eye || "#f5edde");
    gem.setAttribute("stroke", pegStyle.collar || "#d8ac54");
    gem.setAttribute("stroke-width", "0.5");
    gem.setAttribute("opacity", "0.92");
    gem.setAttribute("pointer-events", "none");
    geomG.appendChild(gem);

    rootG.appendChild(geomG);

    // Tipografia nítida e proporcional centralizada no corpo da cravelha escultórica
    const { ord: rawOrd, note } = parseCourseLabel(courseObj.label);
    const ord = courseObj?.course ? t(lang, `courseOrd${courseObj.course}`) : rawOrd;
    const labelG = document.createElementNS(SVG_NS, "g");
    labelG.setAttribute("pointer-events", "none");

    if (isHorizontalPeg) {
      const textEl = document.createElementNS(SVG_NS, "text");
      textEl.setAttribute("x", String(headX.toFixed(1)));
      textEl.setAttribute("y", String((headY + 3.4).toFixed(1)));
      textEl.setAttribute("text-anchor", "middle");
      textEl.setAttribute("font-weight", "700");
      if (ord) {
        const tOrd = document.createElementNS(SVG_NS, "tspan");
        tOrd.setAttribute("fill", pegStyle.collar || "#e1b760");
        tOrd.setAttribute("font-size", "7.0");
        tOrd.textContent = `${ord} `;
        textEl.appendChild(tOrd);
      }
      const tNote = document.createElementNS(SVG_NS, "tspan");
      tNote.setAttribute("fill", "#fbf5ea");
      tNote.setAttribute("font-size", "10.2");
      tNote.textContent = note;
      textEl.appendChild(tNote);
      labelG.appendChild(textEl);
    } else {
      if (ord) {
        const ordText = document.createElementNS(SVG_NS, "text");
        ordText.setAttribute("x", String(headX.toFixed(1)));
        ordText.setAttribute("y", String((headY - 3.6).toFixed(1)));
        ordText.setAttribute("text-anchor", "middle");
        ordText.setAttribute("fill", pegStyle.collar || "#e1b760");
        ordText.setAttribute("font-size", "7.3");
        ordText.setAttribute("font-weight", "700");
        ordText.textContent = ord;
        labelG.appendChild(ordText);
      }
      const noteText = document.createElementNS(SVG_NS, "text");
      noteText.setAttribute("x", String(headX.toFixed(1)));
      noteText.setAttribute("y", String((headY + 7.4).toFixed(1)));
      noteText.setAttribute("text-anchor", "middle");
      noteText.setAttribute("fill", "#fbf5ea");
      noteText.setAttribute("font-size", "11.2");
      noteText.setAttribute("font-weight", "800");
      noteText.textContent = note;
      labelG.appendChild(noteText);
    }
    rootG.appendChild(labelG);

    if (typeof onPegClick === "function") {
      rootG.style.cursor = "pointer";
      rootG.addEventListener("click", (ev) => {
        ev.stopPropagation();
        onPegClick();
      });
    }

    parent.appendChild(rootG);
    return { headX, headY };
  }

  const angleDeg = side === "TOP" ? 0 : (side === "BOTTOM" ? 180 : (side === "LEFT" ? -90 : 90));
  const headDist = isHorizontalPeg ? 27.5 : 31.5;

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

  const sc = isHorizontalPeg ? 0.85 : 0.96;
  const shapeG = document.createElementNS(SVG_NS, "g");
  shapeG.setAttribute("transform", `scale(${sc.toFixed(2)})`);

  const hitArea = document.createElementNS(SVG_NS, "rect");
  hitArea.setAttribute("x", "-14");
  hitArea.setAttribute("y", "-55");
  hitArea.setAttribute("width", "28");
  hitArea.setAttribute("height", "60");
  hitArea.setAttribute("fill", "transparent");
  shapeG.appendChild(hitArea);

  // 1. Bucha torneada encaixada exatamente na parede externa do Banjak
  const bushing = document.createElementNS(SVG_NS, "path");
  bushing.setAttribute("d", "M -4.6,3.2 L -3.9,-2.0 Q 0,-3.0 3.9,-2.0 L 4.6,3.2 Q 0,4.2 -4.6,3.2 Z");
  bushing.setAttribute("fill", "url(#pegSculptRadial)");
  bushing.setAttribute("stroke", pegStyle.collar);
  bushing.setAttribute("stroke-opacity", "0.55");
  bushing.setAttribute("stroke-width", "0.65");
  shapeG.appendChild(bushing);

  // 2. Silhuetas mais esguias e nobres por escola (inspiradas em cravelhas reais de Oud)
  let headD = "M -2.3,-16.8 C -6.8,-18.6 -10.4,-23.8 -10.2,-30.8 C -10.0,-37.0 -10.4,-42.2 -6.8,-46.4 C -4.4,-49.0 -1.8,-49.6 0,-52.0 C 1.8,-49.6 4.4,-49.0 6.8,-46.4 C 10.4,-42.2 10.0,-37.0 10.2,-30.8 C 10.4,-23.8 6.8,-18.6 2.3,-16.8 Z";
  let bowlD = "M -1.5,-20.6 C -4.6,-21.8 -7.0,-25.6 -6.9,-31.0 C -6.8,-35.6 -7.0,-39.4 -4.6,-42.2 C -2.8,-44.0 -1.2,-44.4 0,-45.8 C 1.2,-44.4 2.8,-44.0 4.6,-42.2 C 7.0,-39.4 6.8,-35.6 6.9,-31.0 C 7.0,-25.6 4.6,-21.8 1.5,-20.6 Z";
  let specArcD = "M -7.6,-26.0 C -9.0,-32.2 -8.4,-39.8 -3.8,-45.6";
  let finialEyeY = -47.4;

  if (school === "cairo") {
    headD = "M -2.5,-16.8 C -8.2,-18.4 -11.4,-24.2 -11.2,-31.6 C -11.0,-38.8 -9.4,-44.8 -4.8,-48.0 C -2.4,-49.6 -1.2,-51.0 0,-52.6 C 1.2,-51.0 2.4,-49.6 4.8,-48.0 C 9.4,-44.8 11.0,-38.8 11.2,-31.6 C 11.4,-24.2 8.2,-18.4 2.5,-16.8 Z";
    bowlD = "M -1.6,-20.6 C -5.4,-21.8 -7.6,-26.0 -7.5,-31.6 C -7.4,-36.8 -6.2,-40.8 -3.0,-43.2 C -1.5,-44.2 -0.8,-45.0 0,-46.0 C 0.8,-45.0 1.5,-44.2 3.0,-43.2 C 6.2,-40.8 7.4,-36.8 7.5,-31.6 C 7.6,-26.0 5.4,-21.8 1.6,-20.6 Z";
    specArcD = "M -8.6,-26.5 C -9.8,-33.2 -8.8,-41.0 -4.2,-46.4";
    finialEyeY = -48.0;
  } else if (school === "istanbul") {
    headD = "M -2.1,-16.8 C -6.0,-19.2 -8.8,-25.2 -8.6,-33.0 C -8.4,-40.6 -5.4,-46.8 0,-52.0 C 5.4,-46.8 8.4,-40.6 8.6,-33.0 C 8.8,-25.2 6.0,-19.2 2.1,-16.8 Z";
    bowlD = "M -1.3,-20.8 C -4.0,-22.4 -5.9,-26.8 -5.8,-32.6 C -5.6,-38.0 -3.6,-42.2 0,-45.4 C 3.6,-42.2 5.6,-38.0 5.8,-32.6 C 5.9,-26.8 4.0,-22.4 1.3,-20.8 Z";
    specArcD = "M -6.4,-27.0 C -7.4,-34.0 -6.4,-41.4 -2.2,-47.2";
    finialEyeY = -47.2;
  } else if (school === "andalus") {
    headD = "M -2.4,-16.8 C -7.6,-18.8 -10.8,-24.6 -10.4,-31.8 C -10.0,-38.8 -7.8,-44.4 -3.6,-48.0 Q 0,-51.8 3.6,-48.0 C 7.8,-44.4 10.0,-38.8 10.4,-31.8 C 10.8,-24.6 7.6,-18.8 2.4,-16.8 Z";
    bowlD = "M -1.5,-20.6 C -5.0,-22.0 -7.2,-26.0 -7.0,-31.6 C -6.8,-36.8 -5.0,-41.0 0,-44.8 C 5.0,-41.0 6.8,-36.8 7.0,-31.6 C 7.2,-26.0 5.0,-22.0 1.5,-20.6 Z";
    specArcD = "M -7.8,-26.2 C -8.8,-33.0 -7.4,-40.4 -3.2,-46.0";
    finialEyeY = -47.6;
  } else if (school === "digital") {
    // Cravelha monolítica facetada de estúdio digital
    headD = "M -2.1,-16.8 L -8.6,-23.6 L -9.0,-36.4 L -5.2,-46.4 L 0,-51.4 L 5.2,-46.4 L 9.0,-36.4 L 8.6,-23.6 L 2.1,-16.8 Z";
    bowlD = "M -1.4,-20.6 L -5.8,-25.6 L -6.0,-35.6 L -3.4,-42.2 L 0,-45.2 L 3.4,-42.2 L 6.0,-35.6 L 5.8,-25.6 L 1.4,-20.6 Z";
    specArcD = "M -6.8,-25.8 L -7.0,-35.8 L -3.8,-44.4";
    finialEyeY = -47.2;
  }

  const neckD = "M -3.1,1.6 C -2.4,-4.4 -1.3,-10.0 -1.9,-17.0 L 1.9,-17.0 C 1.3,-10.0 2.4,-4.4 3.1,1.6 Z";

  const castG = document.createElementNS(SVG_NS, "g");
  castG.setAttribute("transform", "translate(1.3, 2.0)");
  castG.setAttribute("opacity", "0.34");
  const shNeck = document.createElementNS(SVG_NS, "path");
  shNeck.setAttribute("d", neckD);
  shNeck.setAttribute("fill", "#040201");
  castG.appendChild(shNeck);
  const shHead = document.createElementNS(SVG_NS, "path");
  shHead.setAttribute("d", headD);
  shHead.setAttribute("fill", "#040201");
  castG.appendChild(shHead);
  shapeG.appendChild(castG);

  const neck = document.createElementNS(SVG_NS, "path");
  neck.setAttribute("d", neckD);
  neck.setAttribute("fill", "url(#pegWoodTurned)");
  neck.setAttribute("stroke", "#0a0604");
  neck.setAttribute("stroke-width", "0.7");
  shapeG.appendChild(neck);

  const collarRing = document.createElementNS(SVG_NS, "ellipse");
  collarRing.setAttribute("cx", "0");
  collarRing.setAttribute("cy", "-1.8");
  collarRing.setAttribute("rx", "4.0");
  collarRing.setAttribute("ry", "1.15");
  collarRing.setAttribute("fill", pegStyle.collar);
  collarRing.setAttribute("opacity", "0.88");
  shapeG.appendChild(collarRing);

  const midBead = document.createElementNS(SVG_NS, "ellipse");
  midBead.setAttribute("cx", "0");
  midBead.setAttribute("cy", "-9.0");
  midBead.setAttribute("rx", "2.5");
  midBead.setAttribute("ry", "1.0");
  midBead.setAttribute("fill", "url(#pegSculptRadial)");
  midBead.setAttribute("stroke", "rgba(255, 244, 222, 0.24)");
  midBead.setAttribute("stroke-width", "0.48");
  shapeG.appendChild(midBead);

  const waistCollar = document.createElementNS(SVG_NS, "ellipse");
  waistCollar.setAttribute("cx", "0");
  waistCollar.setAttribute("cy", "-16.3");
  waistCollar.setAttribute("rx", school === "cairo" ? "3.8" : "3.2");
  waistCollar.setAttribute("ry", "1.15");
  waistCollar.setAttribute("fill", pegStyle.collar);
  waistCollar.setAttribute("opacity", "0.90");
  shapeG.appendChild(waistCollar);

  const head = document.createElementNS(SVG_NS, "path");
  head.setAttribute("d", headD);
  head.setAttribute("fill", "url(#pegSculptRadial)");
  head.setAttribute("stroke", "#120a06");
  head.setAttribute("stroke-width", "1.0");
  shapeG.appendChild(head);

  const bowl = document.createElementNS(SVG_NS, "path");
  bowl.setAttribute("d", bowlD);
  bowl.setAttribute("fill", "url(#pegBowlRecess)");
  bowl.setAttribute("stroke", "rgba(255, 244, 220, 0.14)");
  bowl.setAttribute("stroke-width", "0.52");
  bowl.setAttribute("pointer-events", "none");
  shapeG.appendChild(bowl);

  const specArc = document.createElementNS(SVG_NS, "path");
  specArc.setAttribute("d", specArcD);
  specArc.setAttribute("fill", "none");
  specArc.setAttribute("stroke", "rgba(255, 248, 232, 0.34)");
  specArc.setAttribute("stroke-width", "0.95");
  specArc.setAttribute("stroke-linecap", "round");
  specArc.setAttribute("pointer-events", "none");
  shapeG.appendChild(specArc);

  const rimLight = document.createElementNS(SVG_NS, "path");
  rimLight.setAttribute("d", headD);
  rimLight.setAttribute("fill", "none");
  rimLight.setAttribute("stroke", "rgba(255, 245, 224, 0.22)");
  rimLight.setAttribute("stroke-width", "0.62");
  rimLight.setAttribute("pointer-events", "none");
  shapeG.appendChild(rimLight);

  const eyeRing = document.createElementNS(SVG_NS, "circle");
  eyeRing.setAttribute("cx", "0");
  eyeRing.setAttribute("cy", String(finialEyeY.toFixed(1)));
  eyeRing.setAttribute("r", "1.45");
  eyeRing.setAttribute("fill", pegStyle.eye);
  eyeRing.setAttribute("stroke", pegStyle.collar);
  eyeRing.setAttribute("stroke-width", "0.42");
  eyeRing.setAttribute("opacity", "0.92");
  eyeRing.setAttribute("pointer-events", "none");
  shapeG.appendChild(eyeRing);

  geomG.appendChild(shapeG);
  rootG.appendChild(geomG);

  // Gravação tipográfica integrada à concavidade da madeira (sempre horizontal e nítida)
  const { ord: rawOrd, note } = parseCourseLabel(courseObj.label);
  const ord = courseObj?.course ? t(lang, `courseOrd${courseObj.course}`) : rawOrd;
  const labelG = document.createElementNS(SVG_NS, "g");
  labelG.setAttribute("pointer-events", "none");

  if (isHorizontalPeg) {
    const tx = headX + (side === "LEFT" ? 2.0 : -2.0);
    const ty = headY + 2.9;

    const textEl = document.createElementNS(SVG_NS, "text");
    textEl.setAttribute("x", String(tx.toFixed(1)));
    textEl.setAttribute("y", String(ty.toFixed(1)));
    textEl.setAttribute("text-anchor", "middle");
    textEl.setAttribute("font-weight", "700");

    if (ord) {
      const tOrd = document.createElementNS(SVG_NS, "tspan");
      tOrd.setAttribute("fill", pegStyle.collar);
      tOrd.setAttribute("font-size", "6.4");
      tOrd.setAttribute("opacity", "0.90");
      tOrd.textContent = `${ord} `;
      textEl.appendChild(tOrd);
    }

    const tNote = document.createElementNS(SVG_NS, "tspan");
    tNote.setAttribute("fill", "#f8f0e4");
    tNote.setAttribute("font-size", "9.2");
    tNote.textContent = note;
    textEl.appendChild(tNote);

    labelG.appendChild(textEl);
  } else {
    const yShift = side === "TOP" ? 1.8 : -1.8;

    if (ord) {
      const ordText = document.createElementNS(SVG_NS, "text");
      ordText.setAttribute("x", String(headX.toFixed(1)));
      ordText.setAttribute("y", String((headY - 3.5 + yShift).toFixed(1)));
      ordText.setAttribute("text-anchor", "middle");
      ordText.setAttribute("fill", pegStyle.collar);
      ordText.setAttribute("font-size", "6.7");
      ordText.setAttribute("font-weight", "700");
      ordText.setAttribute("opacity", "0.90");
      ordText.textContent = ord;
      labelG.appendChild(ordText);
    }

    const noteText = document.createElementNS(SVG_NS, "text");
    noteText.setAttribute("x", String(headX.toFixed(1)));
    noteText.setAttribute("y", String((headY + 6.4 + yShift).toFixed(1)));
    noteText.setAttribute("text-anchor", "middle");
    noteText.setAttribute("fill", "#f8f0e4");
    noteText.setAttribute("font-size", "10.0");
    noteText.setAttribute("font-weight", "700");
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
 * @param {{ width: number, height: number, fontSize: number, isLight: boolean, courseObj: any, isEn: boolean, lang?: string, onClick: () => void }} opts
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
 * Desenha o fuso cônico de madeira torneada atravessando a câmara afunilada do Banjak,
 * integrado coaxialmente à cravelha de um lado e ancorado na bochecha oposta com ponteira de Sadaf.
 *
 * @param {SVGElement} parent
 * @param {{
 *   isVert: boolean,
 *   axisCoord: number,
 *   cheekStart: number,
 *   cheekEnd: number,
 *   wallInset?: number,
 *   pegSide: "TOP"|"BOTTOM"|"LEFT"|"RIGHT",
 *   pegStyle: any,
 *   courseNum?: number
 * }} opts
 */
export function appendIntegratedPegShaft(parent, opts) {
  const { isVert, axisCoord, cheekStart, cheekEnd, wallInset = 9.8, pegSide, pegStyle, courseNum } = opts;

  const pegIsAtStart = pegSide === "LEFT" || pegSide === "TOP";
  const innerStart = cheekStart + wallInset;
  const innerEnd = cheekEnd - wallInset;

  const p0 = pegIsAtStart ? innerStart : innerEnd;
  const p1 = pegIsAtStart ? innerEnd : innerStart;
  const dirStep = p1 > p0 ? 1 : -1;

  const rThick = isVert ? 2.75 : 3.1;
  const rThin = isVert ? 1.7 : 1.9;

  const g = document.createElementNS(SVG_NS, "g");
  g.setAttribute("class", "peg-spindle");
  if (courseNum) g.setAttribute("data-course", String(courseNum));
  g.setAttribute("pointer-events", "none");

  const buildTaperPath = (a0, a1, r0, r1, dx = 0, dy = 0) => {
    if (isVert) {
      return `M ${(a0 + dx).toFixed(1)},${(axisCoord - r0 + dy).toFixed(1)} L ${(a1 + dx).toFixed(1)},${(axisCoord - r1 + dy).toFixed(1)} L ${(a1 + dx).toFixed(1)},${(axisCoord + r1 + dy).toFixed(1)} L ${(a0 + dx).toFixed(1)},${(axisCoord + r0 + dy).toFixed(1)} Z`;
    }
    return `M ${(axisCoord - r0 + dx).toFixed(1)},${(a0 + dy).toFixed(1)} L ${(axisCoord - r1 + dx).toFixed(1)},${(a1 + dy).toFixed(1)} L ${(axisCoord + r1 + dx).toFixed(1)},${(a1 + dy).toFixed(1)} L ${(axisCoord + r0 + dx).toFixed(1)},${(a0 + dy).toFixed(1)} Z`;
  };

  // 1. Sombra macia projetada no fundo rebaixado da câmara
  const castShadow = document.createElementNS(SVG_NS, "path");
  castShadow.setAttribute("d", buildTaperPath(p0, p1, rThick + 0.6, rThin + 0.5, isVert ? 0 : 2.3, isVert ? 2.4 : 0));
  castShadow.setAttribute("fill", "#040201");
  castShadow.setAttribute("opacity", "0.52");
  g.appendChild(castShadow);

  // 2. Orifícios internos na parede de madeira do Banjak
  [
    { pos: p0 - dirStep * 0.4, r: rThick + 1.0 },
    { pos: p1 + dirStep * 0.4, r: rThin + 0.9 }
  ].forEach(({ pos, r }) => {
    const bore = document.createElementNS(SVG_NS, "ellipse");
    if (isVert) {
      bore.setAttribute("cx", String(pos.toFixed(1)));
      bore.setAttribute("cy", String(axisCoord.toFixed(1)));
      bore.setAttribute("rx", "1.5");
      bore.setAttribute("ry", String(r.toFixed(1)));
    } else {
      bore.setAttribute("cx", String(axisCoord.toFixed(1)));
      bore.setAttribute("cy", String(pos.toFixed(1)));
      bore.setAttribute("rx", String(r.toFixed(1)));
      bore.setAttribute("ry", "1.5");
    }
    bore.setAttribute("fill", "#050302");
    bore.setAttribute("opacity", "0.86");
    g.appendChild(bore);
  });

  // 3. Corpo cônico do fuso torneado em madeira 3D
  const shaftBody = document.createElementNS(SVG_NS, "path");
  shaftBody.setAttribute("d", buildTaperPath(p0 - dirStep * 0.5, p1 + dirStep * 0.5, rThick, rThin));
  shaftBody.setAttribute("fill", "url(#pegShaftWoodGrad)");
  shaftBody.setAttribute("stroke", "#0a0604");
  shaftBody.setAttribute("stroke-width", "0.62");
  g.appendChild(shaftBody);

  // 4. Reflexo especular acompanhando a conicidade
  const sheen = document.createElementNS(SVG_NS, "line");
  if (isVert) {
    sheen.setAttribute("x1", String((p0 + dirStep * 1.5).toFixed(1)));
    sheen.setAttribute("y1", String((axisCoord - rThick * 0.42).toFixed(1)));
    sheen.setAttribute("x2", String((p1 - dirStep * 1.5).toFixed(1)));
    sheen.setAttribute("y2", String((axisCoord - rThin * 0.42).toFixed(1)));
  } else {
    sheen.setAttribute("x1", String((axisCoord - rThick * 0.42).toFixed(1)));
    sheen.setAttribute("y1", String((p0 + dirStep * 1.5).toFixed(1)));
    sheen.setAttribute("x2", String((axisCoord - rThin * 0.42).toFixed(1)));
    sheen.setAttribute("y2", String((p1 - dirStep * 1.5).toFixed(1)));
  }
  sheen.setAttribute("stroke", "rgba(255, 245, 224, 0.34)");
  sheen.setAttribute("stroke-width", "0.82");
  sheen.setAttribute("stroke-linecap", "round");
  g.appendChild(sheen);

  // 5. Virola interna na entrada do fuso (continuidade visual com a cravelha)
  const innerFerrulePos = p0 + dirStep * 2.0;
  const ferrule = document.createElementNS(SVG_NS, "ellipse");
  if (isVert) {
    ferrule.setAttribute("cx", String(innerFerrulePos.toFixed(1)));
    ferrule.setAttribute("cy", String(axisCoord.toFixed(1)));
    ferrule.setAttribute("rx", "1.1");
    ferrule.setAttribute("ry", String((rThick + 0.42).toFixed(1)));
  } else {
    ferrule.setAttribute("cx", String(axisCoord.toFixed(1)));
    ferrule.setAttribute("cy", String(innerFerrulePos.toFixed(1)));
    ferrule.setAttribute("rx", String((rThick + 0.42).toFixed(1)));
    ferrule.setAttribute("ry", "1.1");
  }
  ferrule.setAttribute("fill", pegStyle.collar);
  ferrule.setAttribute("opacity", "0.74");
  g.appendChild(ferrule);

  // 6. Ponteira torneada aflorando na bochecha externa oposta
  const oppInset = Math.min(4.8, wallInset * 0.45);
  const oppOuterCoord = pegIsAtStart ? (cheekEnd - oppInset) : (cheekStart + oppInset);
  const oppSocket = document.createElementNS(SVG_NS, "circle");
  oppSocket.setAttribute("cx", String((isVert ? oppOuterCoord : axisCoord).toFixed(1)));
  oppSocket.setAttribute("cy", String((isVert ? axisCoord : oppOuterCoord).toFixed(1)));
  oppSocket.setAttribute("r", isVert ? "2.45" : "2.65");
  oppSocket.setAttribute("fill", "url(#pegSculptRadial)");
  oppSocket.setAttribute("stroke", pegStyle.collar);
  oppSocket.setAttribute("stroke-opacity", "0.68");
  oppSocket.setAttribute("stroke-width", "0.62");
  g.appendChild(oppSocket);

  const oppEye = document.createElementNS(SVG_NS, "circle");
  oppEye.setAttribute("cx", String((isVert ? oppOuterCoord : axisCoord).toFixed(1)));
  oppEye.setAttribute("cy", String((isVert ? axisCoord : oppOuterCoord).toFixed(1)));
  oppEye.setAttribute("r", isVert ? "0.98" : "1.08");
  oppEye.setAttribute("fill", pegStyle.eye);
  oppEye.setAttribute("opacity", "0.90");
  g.appendChild(oppEye);

  parent.appendChild(g);
}

/**
 * Desenha o enrolamento helicoidal orgânico da corda abraçando o fuso cônico
 * dentro da câmara do Banjak.
 * @param {SVGElement} parent
 * @param {number} cx
 * @param {number} cy
 * @param {boolean} isVert
 * @param {boolean} isWoundBass
 */
export function appendPegStringCoil(parent, cx, cy, isVert, isWoundBass) {
  const coilHi = isWoundBass ? "#f2c374" : "#f4f8fc";
  const coilMain = isWoundBass ? "#cd8d38" : "#c5d3e3";
  const coilDark = isWoundBass ? "#4c2808" : "#3a495c";

  const g = document.createElementNS(SVG_NS, "g");
  g.setAttribute("class", "peg-string-coil");
  g.setAttribute("pointer-events", "none");

  const bed = document.createElementNS(SVG_NS, "ellipse");
  bed.setAttribute("cx", String((cx + (isVert ? 0.4 : 0.7)).toFixed(1)));
  bed.setAttribute("cy", String((cy + (isVert ? 0.7 : 0.4)).toFixed(1)));
  bed.setAttribute("rx", isVert ? "6.0" : "3.4");
  bed.setAttribute("ry", isVert ? "3.4" : "6.0");
  bed.setAttribute("fill", "#050302");
  bed.setAttribute("opacity", "0.52");
  g.appendChild(bed);

  const offsets = [-4.0, -2.0, 0, 2.0, 4.0];
  const rCross = isVert ? 2.8 : 3.2;
  offsets.forEach((off, idx) => {
    const halfSpan = rCross + (idx === 2 ? 0.22 : 0);
    const groove = document.createElementNS(SVG_NS, "path");
    const wire = document.createElementNS(SVG_NS, "path");
    const glint = document.createElementNS(SVG_NS, "circle");

    if (isVert) {
      const x0 = cx + off - 0.6;
      const x1 = cx + off + 0.6;
      const d = `M ${x0.toFixed(1)},${(cy - halfSpan).toFixed(1)} Q ${(cx + off + 1.1).toFixed(1)},${cy.toFixed(1)} ${x1.toFixed(1)},${(cy + halfSpan).toFixed(1)}`;
      groove.setAttribute("d", d);
      wire.setAttribute("d", d);
      glint.setAttribute("cx", String((cx + off + 0.2).toFixed(1)));
      glint.setAttribute("cy", String((cy - halfSpan * 0.42).toFixed(1)));
    } else {
      const y0 = cy + off - 0.6;
      const y1 = cy + off + 0.6;
      const d = `M ${(cx - halfSpan).toFixed(1)},${y0.toFixed(1)} Q ${cx.toFixed(1)},${(cy + off + 1.1).toFixed(1)} ${(cx + halfSpan).toFixed(1)},${y1.toFixed(1)}`;
      groove.setAttribute("d", d);
      wire.setAttribute("d", d);
      glint.setAttribute("cx", String((cx - halfSpan * 0.42).toFixed(1)));
      glint.setAttribute("cy", String((cy + off + 0.2).toFixed(1)));
    }

    groove.setAttribute("fill", "none");
    groove.setAttribute("stroke", coilDark);
    groove.setAttribute("stroke-width", isWoundBass ? "2.4" : "2.0");
    groove.setAttribute("stroke-linecap", "round");
    g.appendChild(groove);

    wire.setAttribute("fill", "none");
    wire.setAttribute("stroke", coilMain);
    wire.setAttribute("stroke-width", isWoundBass ? "1.4" : "1.1");
    wire.setAttribute("stroke-linecap", "round");
    g.appendChild(wire);

    glint.setAttribute("r", isWoundBass ? "0.6" : "0.5");
    glint.setAttribute("fill", coilHi);
    glint.setAttribute("opacity", "0.88");
    g.appendChild(glint);
  });

  parent.appendChild(g);
}
