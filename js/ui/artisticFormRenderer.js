// @ts-check
import { parseCourseLabel } from "../core/uiRuntime.js";
/**
 * artisticFormRenderer.js — Motor Escultórico Pós-Esqueumórfico (Fase 8D · v5.8.0)
 *
 * Liberta completamente tanto a zona de afinação (ex-Banjak) quanto a zona de
 * ressonância (ex-tampo/bojo) do esqueumorfismo literal do instrumento:
 * - 4 topologias abertas de afinação (Cascata Diagonal de Harpa, Arco Orbital/Solar,
 *   Asas em Chevron Vazado e Espiral Assimétrica em S) sem caixa oca nem pinos frágeis.
 * - 10 composições escultóricas abertas de corpo com espaço negativo real, planos
 *   flutuantes translúcidos e aberturas acústicas exclusivas por movimento.
 */

import { t } from "../core/i18n.js";

import { setSafeHtml } from '../core/safeDom.js';
const SVG_NS = "http://www.w3.org/2000/svg";

export const ARTISTIC_FORM_STORAGE_KEY = "oud_artistic_form_v1";

export const ARTISTIC_FORMS = Object.freeze([
  Object.freeze({
    id: "arabesque",
    defaultTheme: "layl",
    namePt: "Astrolábio Árabe · Caligrafia Thuluth",
    nameEn: "Arabesque Astrolabe · Thuluth Calligraphy",
    subtitlePt: "Anéis orbitais abertos, crescente caligráfico e astros em constelação",
    subtitleEn: "Open orbital rings, calligraphic crescent & constellation tuners"
  }),
  Object.freeze({
    id: "iznik",
    defaultTheme: "bosphorus",
    namePt: "Lira Otomana & Folha Saz",
    nameEn: "Ottoman Lyre & Saz Leaf",
    subtitlePt: "Asas botânicas independentes em espaço negativo e lira aberta",
    subtitleEn: "Floating Saz-leaf wings in negative space & open lyre arc"
  }),
  Object.freeze({
    id: "mesopotamia",
    defaultTheme: "baghdad",
    namePt: "Terraços Astrais & Safávida",
    nameEn: "Astral Terraces & Safavid",
    subtitlePt: "Arcos concêntricos suspensos em camadas e anfiteatro escalonado",
    subtitleEn: "Suspended concentric layered arcs & stepped crescent tuners"
  }),
  Object.freeze({
    id: "artdeco",
    defaultTheme: "oled",
    namePt: "Art Déco · Streamline & Lalique",
    nameEn: "Art Deco · Streamline & Lalique",
    subtitlePt: "Lâminas metálicas vazadas em leque e teclas prismáticas em chevron",
    subtitleEn: "Open layered metallic fan blades & chevron prism tuners"
  }),
  Object.freeze({
    id: "african",
    defaultTheme: "timbuktu",
    namePt: "Escultura Africana · Dogon & Baule",
    nameEn: "African Sculpture · Dogon & Baule",
    subtitlePt: "Crescentes totêmicos vazados em contraponto e escudos rítmicos",
    subtitleEn: "Opposing carved lunar totems in negative space & rhythmic shields"
  }),
  Object.freeze({
    id: "egyptian",
    defaultTheme: "nahar",
    namePt: "Horizonte Solar · Kemet & Ísis",
    nameEn: "Solar Horizon · Kemet & Isis",
    subtitlePt: "Asas abertas em plumas independentes e colar solar Usekh",
    subtitleEn: "Independent feathered wings & wide Usekh solar-collar tuners"
  }),
  Object.freeze({
    id: "artnouveau",
    defaultTheme: "andalus",
    namePt: "Art Nouveau · Vitral Assimétrico",
    nameEn: "Art Nouveau · Asymmetric Stained Glass",
    subtitlePt: "Asa translúcida assimétrica de libélula e espiral botânica em S",
    subtitleEn: "Asymmetric dragonfly stained-glass wing & S-scroll botanical vine"
  }),
  Object.freeze({
    id: "vanguarda",
    defaultTheme: "brasilia",
    namePt: "Vanguardas Brasileiras · Neoconcreto",
    nameEn: "Brazilian Avant-Garde · Neo-Concrete",
    subtitlePt: "Planos flutuantes Lygia Clark, arco Niemeyer e cascata diagonal de harpa",
    subtitleEn: "Floating Neo-Concrete planes, Niemeyer arc & diagonal harp cascade"
  }),
  Object.freeze({
    id: "ukiyoe",
    defaultTheme: "ukiyoe",
    namePt: "Onda Sumi-e, Ma & Kintsugi",
    nameEn: "Sumi-e Wave, Ma & Kintsugi",
    subtitlePt: "Ondas abertas em espaço negativo, luas Hangetsu e selos Hanko em cascata",
    subtitleEn: "Open Sumi-e waves in Ma negative space, Hangetsu moons & Hanko cascade"
  }),
  Object.freeze({
    id: "bauhaus",
    defaultTheme: "manuscript",
    namePt: "Bauhaus · Kandinsky & Jean Arp",
    nameEn: "Bauhaus · Kandinsky & Jean Arp",
    subtitlePt: "Formas primárias e biomórficas flutuantes com escala construtiva diagonal",
    subtitleEn: "Floating primary & biomorphic forms with diagonal constructive scale"
  }),
  Object.freeze({
    id: "safavid",
    defaultTheme: "isfahan",
    namePt: "Arco Safávida · Barbat & Shamsa",
    nameEn: "Safavid Arch · Barbat & Shamsa",
    subtitlePt: "Arco ogival persa Iwan, medalhão Shamsa de 12 lóbulos e cúpula aberta",
    subtitleEn: "Persian Iwan ogival arch, 12-lobed Shamsa medallion & open dome"
  }),
  Object.freeze({
    id: "khatam",
    defaultTheme: "aleppo",
    namePt: "Marchetaria Girih · Sadaf de Alepo",
    nameEn: "Girih Marquetry · Aleppo Sadaf",
    subtitlePt: "Planos facetados em losangos de madrepérola, estrela Girih de 16 pontas e gotas peroladas",
    subtitleEn: "Faceted mother-of-pearl diamond inlays, 16-point Girih star & pearl drops"
  }),
  Object.freeze({
    id: "baroque",
    defaultTheme: "chiaroscuro",
    namePt: "Alaúde Barroco · Chiaroscuro & Voluta",
    nameEn: "Baroque Lute · Chiaroscuro & Scroll",
    subtitlePt: "Bojo periforme esculpido, renda acústica barroca e cabeçote em voluta dupla",
    subtitleEn: "Sculpted pear-shaped body, baroque filigree rose & double-scroll pegbox"
  }),
  Object.freeze({
    id: "zellij",
    defaultTheme: "fez",
    namePt: "Mosaico Zellij · Arco Magrebino",
    nameEn: "Zellij Mosaic · Maghrebi Arch",
    subtitlePt: "Arco ferradura de Fez, estrela octogonal Rub el Hizb e azulejaria geométrica",
    subtitleEn: "Fez horseshoe arch, octagonal Rub el Hizb star & geometric tilework"
  }),
  Object.freeze({
    id: "tezhip",
    defaultTheme: "tezhip",
    namePt: "Iluminura Tezhip · Tulipa Lale",
    nameEn: "Tezhip Illumination · Lale Tulip",
    subtitlePt: "Arabescos Rumi orgânicos, roseta em tulipa otomana e coroa caligráfica",
    subtitleEn: "Organic Rumi arabesques, Ottoman tulip rosette & calligraphic crown"
  }),
  Object.freeze({
    id: "kufic",
    defaultTheme: "kufic",
    namePt: "Caligrafia Kufic · Pórtico em Pedra",
    nameEn: "Kufic Calligraphy · Carved Stone",
    subtitlePt: "Chanfros arquitetônicos ortogonais, labirinto Kufic quadrado e pórtico monolítico",
    subtitleEn: "Orthogonal architectural chamfers, square Kufic labyrinth & monolithic portal"
  })
]);

const VALID_ARTISTIC_FORM_IDS = new Set(ARTISTIC_FORMS.map((f) => f.id));

/** @param {string | null | undefined} pref */
export function normalizeArtisticFormPref(pref) {
  const key = String(pref || "auto").trim().toLowerCase();
  if (key === "auto") return "auto";
  return VALID_ARTISTIC_FORM_IDS.has(key) ? key : "auto";
}

/** @param {string | null | undefined} pref @param {any} studioTheme */
export function resolveEffectiveArtisticForm(pref, studioTheme) {
  const norm = normalizeArtisticFormPref(pref);
  if (norm !== "auto") return norm;
  const fromTheme = String(studioTheme?.artisticForm || "").trim().toLowerCase();
  if (VALID_ARTISTIC_FORM_IDS.has(fromTheme)) return fromTheme;
  return "arabesque";
}

export function loadSavedArtisticForm() {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return normalizeArtisticFormPref(window.localStorage.getItem(ARTISTIC_FORM_STORAGE_KEY));
    }
  } catch {}
  return "auto";
}

/** @param {string} pref */
export function saveArtisticForm(pref) {
  const norm = normalizeArtisticFormPref(pref);
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(ARTISTIC_FORM_STORAGE_KEY, norm);
    }
  } catch {}
  return norm;
}

/** @param {number} n */
function f1(n) {
  return Number(n).toFixed(1);
}

/** @param {string} tag @param {Record<string, string | number>} [attrs] */
function el(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

// parseCourseLabel importado de ../core/uiRuntime.js

/**
 * Garante gradientes suaves, véus translúcidos e acabamentos escultóricos no <defs>.
 * @param {SVGElement} svg
 * @param {any} palette
 * @param {any} [pegStyle]
 */
function ensureArtisticDefs(svg, palette, pegStyle) {
  let defs = svg.querySelector("defs");
  if (!defs) {
    defs = el("defs");
    svg.insertBefore(defs, svg.firstChild);
  }
  if (defs.querySelector("#artGlassPlaneA")) return;

  const accent = palette?.rosetteRing || "#d4a84f";
  const inlay = palette?.inlayStripe || palette?.sadaf || "#f2e7d3";
  const sb = palette?.soundboard || "#bd8d57";
  const sbEdge = palette?.soundboardEdge || "#6b4320";
  const eb = palette?.ebony || "#17120f";
  const pLight = pegStyle?.woodLight || "#4e3322";
  const pMid = pegStyle?.woodMid || "#261810";
  const pDark = pegStyle?.woodDark || "#110a06";
  const collar = pegStyle?.collar || accent;

  const frag = document.createElementNS(SVG_NS, "g");
  setSafeHtml(frag, `
    <linearGradient id="artGlassPlaneA" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${sb}" stop-opacity="0.72" />
      <stop offset="55%" stop-color="${accent}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${sbEdge}" stop-opacity="0.14" />
    </linearGradient>
    <linearGradient id="artGlassPlaneB" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${inlay}" stop-opacity="0.34" />
      <stop offset="48%" stop-color="${accent}" stop-opacity="0.20" />
      <stop offset="100%" stop-color="${eb}" stop-opacity="0.44" />
    </linearGradient>
    <linearGradient id="artHeadSculptGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pLight}" stop-opacity="0.88" />
      <stop offset="52%" stop-color="${pMid}" stop-opacity="0.74" />
      <stop offset="100%" stop-color="${pDark}" stop-opacity="0.58" />
    </linearGradient>
    <linearGradient id="artNodeFill" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pLight}" />
      <stop offset="52%" stop-color="${pMid}" />
      <stop offset="100%" stop-color="${pDark}" />
    </linearGradient>
    <radialGradient id="artNodeCore" cx="38%" cy="34%" r="68%">
      <stop offset="0%" stop-color="${pMid}" stop-opacity="0.96" />
      <stop offset="72%" stop-color="${pDark}" stop-opacity="0.96" />
      <stop offset="100%" stop-color="#060403" stop-opacity="0.98" />
    </radialGradient>
    <linearGradient id="artNeckDissolveH" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${eb}" stop-opacity="0.86" />
      <stop offset="55%" stop-color="${eb}" stop-opacity="0.32" />
      <stop offset="100%" stop-color="${eb}" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="artNeckDissolveV" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${eb}" stop-opacity="0.86" />
      <stop offset="55%" stop-color="${eb}" stop-opacity="0.32" />
      <stop offset="100%" stop-color="${eb}" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="artApertureCavity" cx="40%" cy="36%" r="68%">
      <stop offset="0%" stop-color="#050302" stop-opacity="0.94" />
      <stop offset="68%" stop-color="#110b08" stop-opacity="0.88" />
      <stop offset="100%" stop-color="${eb}" stop-opacity="0.72" />
    </radialGradient>
    <linearGradient id="artRibbonStroke" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${inlay}" stop-opacity="0.88" />
      <stop offset="50%" stop-color="${collar}" stop-opacity="0.92" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0.55" />
    </linearGradient>
    <filter id="artSoftShadow" x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="1.2" dy="2.4" stdDeviation="2.8" flood-color="#050302" flood-opacity="0.32" />
    </filter>
  `);
  while (frag.firstChild) {
    defs.appendChild(frag.firstChild);
  }
}

/** @param {number} cx @param {number} cy @param {number} pts @param {number} outerR @param {number} innerR @param {number} [rot] */
function starPoints(cx, cy, pts, outerR, innerR, rot = -Math.PI / 2) {
  const out = [];
  for (let i = 0; i < pts * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rot + (i * Math.PI) / pts;
    out.push(`${f1(cx + r * Math.cos(a))},${f1(cy + r * Math.sin(a))}`);
  }
  return out.join(" ");
}

/**
 * Converte coordenadas locais do corpo (u = avanço a partir da junção 10q, v = perpendicular ao centro).
 * @param {{ isVert: boolean, dir?: number, axisOrigin: number, centerPerp: number }} frame
 * @param {number} u
 * @param {number} v
 * @returns {[number, number]}
 */
function mapBodyPt(frame, u, v) {
  if (frame.isVert) {
    return [frame.centerPerp + v, frame.axisOrigin + u];
  }
  const d = frame.dir || 1;
  return [frame.axisOrigin + d * u, frame.centerPerp + v];
}

/**
 * Converte coordenadas locais da zona de afinação (u = distância a partir de openAxis em direção a awayDir,
 * v = deslocamento perpendicular ao centro).
 * @param {{ isVert: boolean, awayDir: number, openAxis: number, centerPerp: number }} frame
 * @param {number} u
 * @param {number} v
 * @returns {[number, number]}
 */
function mapHeadPt(frame, u, v) {
  if (frame.isVert) {
    return [frame.centerPerp + v, frame.openAxis + frame.awayDir * u];
  }
  return [frame.openAxis + frame.awayDir * u, frame.centerPerp + v];
}

// =============================================================================
// 1. ZONA DE AFINAÇÃO PÓS-ESQUEUMÓRFICA (4 TOPOLOGIAS ABERTAS · ZERO CAIXA OCA)
// =============================================================================

/**
 * Calcula a posição escultórica (u, v) de cada uma das 6 ordens na zona de afinação
 * conforme a topologia do movimento ativo — sem caixa fechada, sem orelhas laterais
 * e sem dobras bruscas.
 *
 * @param {string} formId
 * @param {number} slotIndex 0..5 (topo→base no Horizontal; esq→dir no Vertical)
 * @param {number} openRel deslocamento perpendicular da corda na pestana (openPerp - centerPerp)
 * @param {number} availAxis espaço útil axial entre openRail e a margem segura
 * @returns {{ u: number, v: number, topology: string, straight: boolean }}
 */
function evalCourseTunerUV(formId, slotIndex, openRel, availAxis) {
  const norm = (slotIndex - 2.5) / 2.5; // -1.0, -0.6, -0.2, +0.2, +0.6, +1.0
  const tier = slotIndex < 3 ? slotIndex : (5 - slotIndex); // 0 = externa, 1 = média, 2 = interna

  if (formId === "vanguarda" || formId === "bauhaus" || formId === "ukiyoe") {
    // TOPOLOGIA A: Cascata Diagonal de Harpa (cordas quase retas paralelas em comprimentos escalonados!)
    const tDiag = formId === "bauhaus" ? (1 - slotIndex / 5) : (slotIndex / 5);
    const u = availAxis * (0.34 + 0.62 * (1 - tDiag));
    const v = openRel * 1.08;
    return { u, v, topology: "diagonal_cascade", straight: true };
  }

  if (formId === "egyptian") {
    // TOPOLOGIA B1: Colar Solar Usekh abrindo em cálice largo côncavo (externas mais longas!)
    const u = availAxis * (0.42 + 0.50 * Math.pow(Math.abs(norm), 1.35));
    const v = openRel * 1.24;
    return { u, v, topology: "solar_crescent", straight: false };
  }

  if (formId === "arabesque") {
    // TOPOLOGIA B2: Constelação orbital de Astrolábio (arco caligráfico assimétrico aberto)
    const u = availAxis * (0.64 + 0.24 * Math.sin(norm * 1.48) + 0.12 * Math.abs(norm));
    const v = openRel * 1.22;
    return { u, v, topology: "solar_crescent", straight: false };
  }

  if (formId === "mesopotamia") {
    // TOPOLOGIA B3: Anfiteatro escalonado em 3 terraços suspensos abertos
    const tierU = tier === 0 ? 0.92 : (tier === 1 ? 0.68 : 0.44);
    const u = availAxis * tierU;
    const v = openRel * 1.24;
    return { u, v, topology: "solar_crescent", straight: false };
  }

  if (formId === "artdeco" || formId === "african") {
    // TOPOLOGIA C: Asas Escultóricas em Chevron Vazado (espaço negativo central, V aberto para fora)
    const tierU = tier === 0 ? 0.92 : (tier === 1 ? 0.66 : 0.42);
    const u = availAxis * tierU;
    const v = openRel * (formId === "artdeco" ? 1.26 : 1.28);
    return { u, v, topology: "chevron_wing", straight: false };
  }

  if (formId === "artnouveau") {
    // TOPOLOGIA D1: Espiral Assimétrica em "S" (coup de fouet — zero simetria!)
    const u = availAxis * (0.64 - 0.28 * Math.sin(norm * Math.PI * 0.88) - 0.06 * norm);
    const v = openRel * 1.20;
    return { u, v, topology: "whiplash_scroll", straight: false };
  }

  if (formId === "safavid") {
    // Arco ogival persa convergindo em cúpula elevada no centro
    const u = availAxis * (0.46 + 0.46 * (1 - Math.pow(Math.abs(norm), 1.45)));
    const v = openRel * 1.24;
    return { u, v, topology: "solar_crescent", straight: false };
  }

  if (formId === "khatam") {
    // Facetação Girih em degraus alternados de diamante
    const zig = (slotIndex % 2 === 0 ? 0.10 : -0.06);
    const tierU = tier === 0 ? 0.86 : (tier === 1 ? 0.64 : 0.44);
    const u = availAxis * Math.min(0.95, Math.max(0.36, tierU + zig));
    const v = openRel * 1.25;
    return { u, v, topology: "chevron_wing", straight: false };
  }

  if (formId === "baroque") {
    // Voluta barroca suave em S alongado com recuo gracioso
    const u = availAxis * (0.60 + 0.26 * Math.cos(norm * Math.PI * 0.72) - 0.08 * norm);
    const v = openRel * 1.18;
    return { u, v, topology: "whiplash_scroll", straight: false };
  }

  if (formId === "zellij") {
    // Arco ferradura magrebino expandido lateralmente
    const u = availAxis * (0.44 + 0.48 * Math.pow(Math.abs(norm), 0.85));
    const v = openRel * 1.30;
    return { u, v, topology: "solar_crescent", straight: false };
  }

  if (formId === "tezhip") {
    // Coroa de tulipa Lale em três pétalas ascendentes
    const petal = tier === 0 ? 0.88 : (tier === 1 ? 0.56 : 0.78);
    const u = availAxis * petal;
    const v = openRel * 1.22;
    return { u, v, topology: "whiplash_scroll", straight: false };
  }

  if (formId === "kufic") {
    // Pórtico Kufic escalonado em matriz ortogonal exata
    const stepU = slotIndex < 3 ? (0.40 + slotIndex * 0.24) : (0.88 - (slotIndex - 3) * 0.24);
    const u = availAxis * stepU;
    const v = openRel * 1.12;
    return { u, v, topology: "diagonal_cascade", straight: true };
  }

  // iznik — TOPOLOGIA D2: Lira Otomana Aberta (duas asas curvas em folha Saz)
  const tierU = tier === 0 ? 0.90 : (tier === 1 ? 0.64 : 0.40);
  const u = availAxis * tierU;
  const v = openRel * 1.26;
  return { u, v, topology: "whiplash_scroll", straight: false };
}

/**
 * Calcula toda a geometria de uma ordem na nova zona de afinação pós-esqueumórfica:
 * posição do nó clicável, ponto de ancoragem da corda e função geradora do caminho da corda.
 *
 * @param {{
 *   formId: string,
 *   isVert: boolean,
 *   slotIndex: number,
 *   nutAxis: number,
 *   openAxis: number,
 *   awayDir: number,
 *   availAxis: number,
 *   centerPerp: number,
 *   openPerp: number
 * }} cfg
 */
export function computeArtisticCourseTuner(cfg) {
  const { formId, isVert, slotIndex, nutAxis, openAxis, awayDir, availAxis, centerPerp, openPerp } = cfg;
  const openRel = openPerp - centerPerp;
  const uv = evalCourseTunerUV(formId, slotIndex, openRel, availAxis);
  const frame = { isVert, awayDir, openAxis, centerPerp };
  const [nodeX, nodeY] = mapHeadPt(frame, uv.u, uv.v);
  // A corda entra exatamente na borda proximal do nó escultórico (zero lacuna!)
  const anchorU = Math.max(8, uv.u - 11.5);
  const anchorV = uv.straight ? (openRel + (uv.v - openRel) * 0.88) : (openRel + (uv.v - openRel) * 0.86);
  const [anchorX, anchorY] = mapHeadPt(frame, anchorU, anchorV);

  const side = isVert
    ? (slotIndex < 3 ? "LEFT" : "RIGHT")
    : (slotIndex < 3 ? "TOP" : "BOTTOM");

  /**
   * Gera o path contínuo de um dos fios da ordem dupla (offset = ±1.5px).
   * @param {number} offset
   */
  const buildStringPath = (offset) => {
    const startP = openPerp + offset;
    const endP = centerPerp + anchorV + offset * 0.42;
    const axNut = nutAxis;
    const axOpen = openAxis;
    const axEnd = openAxis + awayDir * anchorU;

    if (uv.straight) {
      const midAx = (axOpen + axEnd) * 0.5;
      if (isVert) {
        return `M ${f1(startP)},${f1(axNut)} L ${f1(startP)},${f1(axOpen)} C ${f1(startP)},${f1(midAx)} ${f1(endP)},${f1(midAx)} ${f1(endP)},${f1(axEnd)}`;
      }
      return `M ${f1(axNut)},${f1(startP)} L ${f1(axOpen)},${f1(startP)} C ${f1(midAx)},${f1(startP)} ${f1(midAx)},${f1(endP)} ${f1(axEnd)},${f1(endP)}`;
    }

    const c1Ax = axOpen + awayDir * (anchorU * 0.48);
    const c2Ax = axOpen + awayDir * (anchorU * 0.72);
    if (isVert) {
      return `M ${f1(startP)},${f1(axNut)} L ${f1(startP)},${f1(axOpen)} C ${f1(startP)},${f1(c1Ax)} ${f1(endP)},${f1(c2Ax)} ${f1(endP)},${f1(axEnd)}`;
    }
    return `M ${f1(axNut)},${f1(startP)} L ${f1(axOpen)},${f1(startP)} C ${f1(c1Ax)},${f1(startP)} ${f1(c2Ax)},${f1(endP)} ${f1(axEnd)},${f1(endP)}`;
  };

  return {
    u: uv.u,
    v: uv.v,
    topology: uv.topology,
    straight: uv.straight,
    nodeX,
    nodeY,
    anchorX,
    anchorY,
    side,
    buildStringPath
  };
}

/**
 * Renderiza a escultura aberta da zona de afinação (substituindo a caixa do Banjak!).
 * Desenha os planos translúcidos, arcos aéreos e nervuras que unem os 6 nós de afinação
 * no espaço negativo — sem caixa fechada, sem buraco preto e sem simetria fálica.
 *
 * @param {SVGElement} svg
 * @param {{
 *   formId: string,
 *   school: string,
 *   pegStyle: any,
 *   palette?: any,
 *   isVert: boolean,
 *   nutAxis: number,
 *   openAxis?: number,
 *   shoulderAxis: number,
 *   awayDir: number,
 *   centerPerp: number,
 *   nutHalfW: number
 * }} cfg
 */
export function renderArtisticPegboxBody(svg, cfg) {
  const {
    formId,
    school,
    pegStyle,
    palette,
    isVert,
    nutAxis,
    openAxis: optOpenAxis,
    shoulderAxis,
    awayDir,
    centerPerp,
    nutHalfW
  } = cfg;

  ensureArtisticDefs(svg, palette || { rosetteRing: pegStyle.trim, inlayStripe: pegStyle.purfling }, pegStyle);

  const openAxis = typeof optOpenAxis === "number" ? optOpenAxis : (nutAxis + awayDir * 16);
  const availAxis = Math.max(92, Math.abs(shoulderAxis - openAxis) + (isVert ? 12 : 16));
  const frame = { isVert, awayDir, openAxis, centerPerp };

  // Variação sutil por escola de luthieria (garante identidade + compatibilidade E2E das 3 escolas)
  const schoolDelta = school === "cairo" ? 3.2 : (school === "istanbul" ? -2.4 : (school === "andalus" ? 1.5 : 0));
  const A = availAxis + schoolDelta;
  const H = nutHalfW;

  /** @param {number} u @param {number} v */
  const pt = (u, v) => {
    const [x, y] = mapHeadPt(frame, u, v);
    return `${f1(x)},${f1(y)}`;
  };
  /** @param {number} u @param {number} v */
  const xy = (u, v) => mapHeadPt(frame, u, v);

  const pegboxG = el("g", {
    class: "oud-pegbox-group",
    "data-banjak-school": school,
    "data-artistic-form": formId
  });

  const accent = pegStyle.trim || palette?.rosetteRing || "#d4a84f";
  const eye = pegStyle.eye || palette?.inlayStripe || "#f5edde";

  let mainSculptD = "";
  let fillMode = "url(#artHeadSculptGrad)";
  let fillOpacity = "0.78";
  /** @type {SVGElement[]} */
  const layers = [];

  if (formId === "vanguarda") {
    // Plano dobrado Neoconcreto (Lygia Clark) + grande arco livre Niemeyer ligando a cascata diagonal
    mainSculptD = [
      `M ${pt(-4, -(H * 0.92))}`,
      `L ${pt(A * 1.04, -(H * 1.14))}`,
      `Q ${pt(A * 0.72, 0)} ${pt(A * 0.34, H * 1.12)}`,
      `L ${pt(-4, H * 0.88)}`,
      `Q ${pt(A * 0.24, 0)} ${pt(-4, -(H * 0.92))} Z`
    ].join(" ");
    fillOpacity = "0.56";
    // Segundo plano translúcido deslocado fora de eixo
    layers.push(el("path", {
      d: `M ${pt(A * 0.14, -(H * 1.08))} L ${pt(A * 0.96, -(H * 0.82))} L ${pt(A * 0.56, H * 0.96)} L ${pt(A * 0.08, H * 0.42)} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.52", stroke: accent, "stroke-width": "0.9", "stroke-opacity": "0.55"
    }));
    // Trave diagonal arquitetônica atravessando os 6 discos
    layers.push(el("path", {
      d: `M ${pt(A * 1.02, -(H * 1.18))} L ${pt(A * 0.30, H * 1.18)}`,
      fill: "none", stroke: "url(#artRibbonStroke)", "stroke-width": "2.2"
    }));
  } else if (formId === "safavid") {
    // Cúpula persa Iwan em arco ogival pontiagudo + arcos turquesa internos
    mainSculptD = [
      `M ${pt(A * 0.14, -(H * 0.88))}`,
      `C ${pt(A * 0.56, -(H * 1.22))} ${pt(A * 0.86, -(H * 0.62))} ${pt(A * 1.06, 0)}`,
      `C ${pt(A * 0.86, H * 0.62)} ${pt(A * 0.56, H * 1.22)} ${pt(A * 0.14, H * 0.88)}`,
      `C ${pt(A * 0.44, H * 0.66)} ${pt(A * 0.54, H * 0.28)} ${pt(A * 0.62, 0)}`,
      `C ${pt(A * 0.54, -(H * 0.28))} ${pt(A * 0.44, -(H * 0.66))} ${pt(A * 0.14, -(H * 0.88))} Z`
    ].join(" ");
    fillOpacity = "0.70";
    layers.push(
      el("path", {
        d: `M ${pt(A * 0.24, -(H * 0.72))} Q ${pt(A * 0.78, 0)} ${pt(A * 0.24, H * 0.72)}`,
        fill: "none", stroke: eye, "stroke-width": "1.2", "stroke-opacity": "0.68"
      }),
      el("path", {
        d: `M ${pt(A * 0.36, -(H * 0.96))} Q ${pt(A * 0.94, 0)} ${pt(A * 0.36, H * 0.96)}`,
        fill: "none", stroke: accent, "stroke-width": "1.0", "stroke-opacity": "0.62"
      })
    );
  } else if (formId === "khatam") {
    // Moldura facetada Girih em losangos de madrepérola Sadaf
    mainSculptD = [
      `M ${pt(A * 0.16, -(H * 0.94))}`,
      `L ${pt(A * 0.64, -(H * 1.24))}`,
      `L ${pt(A * 1.04, -(H * 0.52))}`,
      `L ${pt(A * 0.84, 0)}`,
      `L ${pt(A * 1.04, H * 0.52)}`,
      `L ${pt(A * 0.64, H * 1.24)}`,
      `L ${pt(A * 0.16, H * 0.94)}`,
      `L ${pt(A * 0.46, H * 0.46)}`,
      `L ${pt(A * 0.32, 0)}`,
      `L ${pt(A * 0.46, -(H * 0.46))} Z`
    ].join(" ");
    fillOpacity = "0.68";
    layers.push(
      el("path", {
        d: `M ${pt(A * 0.52, -(H * 0.88))} L ${pt(A * 0.82, 0)} L ${pt(A * 0.52, H * 0.88)} L ${pt(A * 0.38, 0)} Z`,
        fill: "none", stroke: eye, "stroke-width": "1.25", "stroke-opacity": "0.78"
      })
    );
  } else if (formId === "baroque") {
    // Voluta barroca esculpida de alaúde renascentista/barroco
    mainSculptD = [
      `M ${pt(A * 0.12, -(H * 0.82))}`,
      `C ${pt(A * 0.44, -(H * 1.26))} ${pt(A * 0.98, -(H * 1.04))} ${pt(A * 1.02, -(H * 0.24))}`,
      `C ${pt(A * 1.06, H * 0.46)} ${pt(A * 0.82, H * 1.24)} ${pt(A * 0.24, H * 1.04)}`,
      `C ${pt(A * 0.52, H * 0.78)} ${pt(A * 0.66, H * 0.24)} ${pt(A * 0.56, -(H * 0.18))}`,
      `C ${pt(A * 0.48, -(H * 0.54))} ${pt(A * 0.30, -(H * 0.72))} ${pt(A * 0.12, -(H * 0.82))} Z`
    ].join(" ");
    fillOpacity = "0.74";
    layers.push(
      el("path", {
        d: `M ${pt(A * 0.26, -(H * 0.86))} C ${pt(A * 0.74, -(H * 0.76))} ${pt(A * 0.88, H * 0.58)} ${pt(A * 0.36, H * 0.86)}`,
        fill: "none", stroke: accent, "stroke-width": "1.35", "stroke-opacity": "0.76"
      })
    );
  } else if (formId === "zellij") {
    // Arco ferradura magrebino de Fez com recortes geométricos
    mainSculptD = [
      `M ${pt(A * 0.96, -(H * 1.28))}`,
      `C ${pt(A * 0.36, -(H * 1.26))} ${pt(A * 0.12, -(H * 0.58))} ${pt(A * 0.28, 0)}`,
      `C ${pt(A * 0.12, H * 0.58)} ${pt(A * 0.36, H * 1.26)} ${pt(A * 0.96, H * 1.28)}`,
      `L ${pt(A * 0.78, H * 0.94)}`,
      `C ${pt(A * 0.48, H * 0.86)} ${pt(A * 0.42, H * 0.34)} ${pt(A * 0.52, 0)}`,
      `C ${pt(A * 0.42, -(H * 0.34))} ${pt(A * 0.48, -(H * 0.86))} ${pt(A * 0.78, -(H * 0.94))} Z`
    ].join(" ");
    fillOpacity = "0.68";
    layers.push(
      el("path", {
        d: `M ${pt(A * 0.86, -(H * 1.12))} L ${pt(A * 0.46, -(H * 0.54))} L ${pt(A * 0.46, H * 0.54)} L ${pt(A * 0.86, H * 1.12)}`,
        fill: "none", stroke: eye, "stroke-width": "1.15", "stroke-opacity": "0.72"
      })
    );
  } else if (formId === "tezhip") {
    // Coroa de tulipa Lale otomana com pétala central apontada
    mainSculptD = [
      `M ${pt(A * 0.16, -(H * 0.96))}`,
      `C ${pt(A * 0.58, -(H * 1.28))} ${pt(A * 0.98, -(H * 0.92))} ${pt(A * 0.92, -(H * 0.38))}`,
      `L ${pt(A * 1.08, 0)}`,
      `L ${pt(A * 0.92, H * 0.38)}`,
      `C ${pt(A * 0.98, H * 0.92)} ${pt(A * 0.58, H * 1.28)} ${pt(A * 0.16, H * 0.96)}`,
      `C ${pt(A * 0.48, H * 0.70)} ${pt(A * 0.58, H * 0.24)} ${pt(A * 0.42, 0)}`,
      `C ${pt(A * 0.58, -(H * 0.24))} ${pt(A * 0.48, -(H * 0.70))} ${pt(A * 0.16, -(H * 0.96))} Z`
    ].join(" ");
    fillOpacity = "0.70";
    layers.push(
      el("path", {
        d: `M ${pt(A * 0.28, -(H * 0.78))} Q ${pt(A * 0.84, -(H * 0.48))} ${pt(A * 0.98, 0)} Q ${pt(A * 0.84, H * 0.48)} ${pt(A * 0.28, H * 0.78)}`,
        fill: "none", stroke: accent, "stroke-width": "1.3", "stroke-opacity": "0.76"
      })
    );
  } else if (formId === "kufic") {
    // Pórtico Kufic quadrado em bloco arquitetônico chanfrado
    mainSculptD = [
      `M ${pt(A * 0.14, -(H * 1.10))}`,
      `L ${pt(A * 0.96, -(H * 1.10))}`,
      `L ${pt(A * 0.96, -(H * 0.78))}`,
      `L ${pt(A * 0.42, -(H * 0.78))}`,
      `L ${pt(A * 0.42, H * 0.78)}`,
      `L ${pt(A * 0.96, H * 0.78)}`,
      `L ${pt(A * 0.96, H * 1.10)}`,
      `L ${pt(A * 0.14, H * 1.10)} Z`
    ].join(" ");
    fillOpacity = "0.68";
    layers.push(
      el("path", {
        d: `M ${pt(A * 0.62, -(H * 0.56))} L ${pt(A * 0.88, -(H * 0.56))} L ${pt(A * 0.88, H * 0.56)} L ${pt(A * 0.62, H * 0.56)}`,
        fill: "none", stroke: eye, "stroke-width": "1.4", "stroke-opacity": "0.74"
      })
    );
  } else if (formId === "bauhaus") {
    // Composição construtiva Kandinsky: barra diagonal + arco vazado excêntrico
    mainSculptD = [
      `M ${pt(A * 0.28, -(H * 1.14))}`,
      `L ${pt(A * 1.02, H * 1.14)}`,
      `L ${pt(A * 0.72, H * 1.14)}`,
      `L ${pt(A * 0.06, -(H * 1.14))} Z`
    ].join(" ");
    fillOpacity = "0.62";
    const [cx, cy] = xy(A * 0.58, -(H * 0.24));
    layers.push(
      el("circle", {
        cx: f1(cx), cy: f1(cy), r: f1(H * 0.56),
        fill: "none", stroke: accent, "stroke-width": "1.3", "stroke-opacity": "0.66"
      }),
      el("path", {
        d: `M ${pt(A * 0.26, -(H * 1.16))} L ${pt(A * 1.02, H * 1.16)}`,
        fill: "none", stroke: eye, "stroke-width": "1.6", "stroke-opacity": "0.75"
      })
    );
  } else if (formId === "ukiyoe") {
    // Traço fluido Sumi-e + veio dourado Kintsugi em espaço negativo (Ma)
    mainSculptD = [
      `M ${pt(A * 1.06, -(H * 1.16))}`,
      `C ${pt(A * 0.92, -(H * 0.36))} ${pt(A * 0.68, H * 0.42)} ${pt(A * 0.34, H * 1.14)}`,
      `C ${pt(A * 0.18, H * 1.04)} ${pt(A * 0.44, H * 0.30)} ${pt(A * 0.76, -(H * 0.44))}`,
      `C ${pt(A * 0.88, -(H * 0.78))} ${pt(A * 0.86, -(H * 1.08))} ${pt(A * 1.06, -(H * 1.16))} Z`
    ].join(" ");
    fillOpacity = "0.68";
    // Arco sutil de Torii aéreo + linha dourada Kintsugi
    layers.push(
      el("path", {
        d: `M ${pt(A * 1.02, -(H * 1.18))} C ${pt(A * 0.78, -(H * 0.30))} ${pt(A * 0.62, H * 0.36)} ${pt(A * 0.30, H * 1.16)}`,
        fill: "none", stroke: "#eab949", "stroke-width": "1.8", "stroke-opacity": "0.86", "stroke-linecap": "round"
      }),
      el("path", {
        d: `M ${pt(A * 0.12, -(H * 0.82))} Q ${pt(A * 0.48, -(H * 0.20))} ${pt(A * 0.18, H * 0.86)}`,
        fill: "none", stroke: accent, "stroke-width": "0.95", "stroke-opacity": "0.42"
      })
    );
  } else if (formId === "egyptian") {
    // Colar Solar Usekh abrindo em arco côncavo majestoso (totalmente aberto para fora!)
    mainSculptD = [
      `M ${pt(A * 1.02, -(H * 1.24))}`,
      `C ${pt(A * 0.56, -(H * 0.78))} ${pt(A * 0.56, H * 0.78)} ${pt(A * 1.02, H * 1.24)}`,
      `C ${pt(A * 0.80, H * 1.26)} ${pt(A * 0.24, H * 0.72)} ${pt(A * 0.24, 0)}`,
      `C ${pt(A * 0.24, -(H * 0.72))} ${pt(A * 0.80, -(H * 1.26))} ${pt(A * 1.02, -(H * 1.24))} Z`
    ].join(" ");
    fillOpacity = "0.66";
    // Três arcos concêntricos de joalheria solar + disco de Rá no horizonte
    [0.54, 0.72].forEach((k) => {
      layers.push(el("path", {
        d: `M ${pt(A * (k + 0.28), -(H * 1.16))} Q ${pt(A * (k - 0.24), 0)} ${pt(A * (k + 0.28), H * 1.16)}`,
        fill: "none", stroke: accent, "stroke-width": "1.05", "stroke-opacity": "0.58"
      }));
    });
    const [sx, sy] = xy(A * 0.84, 0);
    layers.push(el("circle", {
      cx: f1(sx), cy: f1(sy), r: "10.5",
      fill: accent, "fill-opacity": "0.28", stroke: eye, "stroke-width": "1.1"
    }));
  } else if (formId === "arabesque") {
    // Grande crescente aberto de Astrolábio + dois anéis orbitais vazados
    mainSculptD = [
      `M ${pt(A * 0.86, -(H * 1.22))}`,
      `C ${pt(A * 0.42, -(H * 0.64))} ${pt(A * 0.96, H * 0.36)} ${pt(A * 0.98, H * 1.18)}`,
      `C ${pt(A * 0.74, H * 1.22)} ${pt(A * 0.66, H * 0.34)} ${pt(A * 0.22, -(H * 0.52))}`,
      `C ${pt(A * 0.36, -(H * 0.96))} ${pt(A * 0.64, -(H * 1.22))} ${pt(A * 0.86, -(H * 1.22))} Z`
    ].join(" ");
    fillOpacity = "0.66";
    const [ox, oy] = xy(A * 0.62, 0);
    layers.push(
      el("circle", {
        cx: f1(ox), cy: f1(oy), r: f1(H * 0.88),
        fill: "none", stroke: accent, "stroke-width": "1.05", "stroke-opacity": "0.52", "stroke-dasharray": "4,3"
      }),
      el("circle", {
        cx: f1(ox), cy: f1(oy), r: f1(H * 0.48),
        fill: "none", stroke: eye, "stroke-width": "0.85", "stroke-opacity": "0.42"
      })
    );
  } else if (formId === "mesopotamia") {
    // Três arcos aéreos suspensos em degraus concêntricos
    mainSculptD = [
      `M ${pt(A * 1.00, -(H * 1.22))}`,
      `C ${pt(A * 0.62, -(H * 0.88))} ${pt(A * 0.36, -(H * 0.36))} ${pt(A * 0.36, 0)}`,
      `C ${pt(A * 0.36, H * 0.36)} ${pt(A * 0.62, H * 0.88)} ${pt(A * 1.00, H * 1.22)}`,
      `L ${pt(A * 0.78, H * 1.22)}`,
      `C ${pt(A * 0.42, H * 0.86)} ${pt(A * 0.20, H * 0.34)} ${pt(A * 0.20, 0)}`,
      `C ${pt(A * 0.20, -(H * 0.34))} ${pt(A * 0.42, -(H * 0.86))} ${pt(A * 0.78, -(H * 1.22))} Z`
    ].join(" ");
    fillOpacity = "0.70";
    layers.push(el("path", {
      d: `M ${pt(A * 0.94, -(H * 0.96))} Q ${pt(A * 0.48, 0)} ${pt(A * 0.94, H * 0.96)}`,
      fill: "none", stroke: "url(#artRibbonStroke)", "stroke-width": "1.4"
    }));
  } else if (formId === "artdeco") {
    // Chevron aberto Streamline em duas asas metálicas com vazio luminoso central
    mainSculptD = [
      `M ${pt(A * 1.02, -(H * 1.26))}`,
      `L ${pt(A * 0.34, -(H * 0.14))}`,
      `L ${pt(A * 1.02, H * 1.26)}`,
      `L ${pt(A * 0.74, H * 1.26)}`,
      `L ${pt(A * 0.16, H * 0.14)}`,
      `L ${pt(A * 0.16, -(H * 0.14))}`,
      `L ${pt(A * 0.74, -(H * 1.26))} Z`
    ].join(" ");
    fillOpacity = "0.74";
    // Filetes paralelos Streamline
    [0.14, 0.28].forEach((off) => {
      layers.push(el("path", {
        d: `M ${pt(A * (1.00 - off), -(H * 1.20))} L ${pt(A * (0.34 - off * 0.5), 0)} L ${pt(A * (1.00 - off), H * 1.20)}`,
        fill: "none", stroke: accent, "stroke-width": "1.05", "stroke-opacity": "0.62"
      }));
    });
  } else if (formId === "african") {
    // Máscara/escudo aberto Baule com grande espaço negativo lunar ao centro
    mainSculptD = [
      `M ${pt(A * 1.00, -(H * 1.28))}`,
      `C ${pt(A * 0.62, -(H * 1.02))} ${pt(A * 0.32, -(H * 0.56))} ${pt(A * 0.30, 0)}`,
      `C ${pt(A * 0.32, H * 0.56)} ${pt(A * 0.62, H * 1.02)} ${pt(A * 1.00, H * 1.28)}`,
      `C ${pt(A * 0.72, H * 1.32)} ${pt(A * 0.12, H * 0.72)} ${pt(A * 0.12, 0)}`,
      `C ${pt(A * 0.12, -(H * 0.72))} ${pt(A * 0.72, -(H * 1.32))} ${pt(A * 1.00, -(H * 1.28))} Z`
    ].join(" ");
    fillOpacity = "0.74";
    // Incisões lunares internas
    layers.push(el("path", {
      d: `M ${pt(A * 0.88, -(H * 1.12))} Q ${pt(A * 0.44, 0)} ${pt(A * 0.88, H * 1.12)}`,
      fill: "none", stroke: eye, "stroke-width": "1.2", "stroke-opacity": "0.56", "stroke-dasharray": "6,4"
    }));
  } else if (formId === "artnouveau") {
    // Grande fita orgânica assimétrica em "S" (ferro forjado Guimard/Mucha)
    mainSculptD = [
      `M ${pt(A * 0.94, -(H * 1.20))}`,
      `C ${pt(A * 0.34, -(H * 0.76))} ${pt(A * 0.98, H * 0.08)} ${pt(A * 0.46, H * 1.16)}`,
      `C ${pt(A * 0.24, H * 1.12)} ${pt(A * 0.72, H * 0.10)} ${pt(A * 0.18, -(H * 0.74))}`,
      `C ${pt(A * 0.42, -(H * 1.16))} ${pt(A * 0.76, -(H * 1.24))} ${pt(A * 0.94, -(H * 1.20))} Z`
    ].join(" ");
    fillOpacity = "0.68";
    // Ramo botânico luminoso guiando os 6 botões
    layers.push(el("path", {
      d: `M ${pt(A * 0.88, -(H * 1.18))} C ${pt(A * 0.28, -(H * 0.72))} ${pt(A * 0.94, H * 0.10)} ${pt(A * 0.40, H * 1.16)}`,
      fill: "none", stroke: "url(#artRibbonStroke)", "stroke-width": "1.65"
    }));
  } else {
    // iznik — Lira aberta em duas folhas Saz flutuantes com espaço negativo central
    mainSculptD = [
      `M ${pt(A * 0.98, -(H * 1.26))}`,
      `C ${pt(A * 0.56, -(H * 0.86))} ${pt(A * 0.30, -(H * 0.38))} ${pt(A * 0.34, 0)}`,
      `C ${pt(A * 0.30, H * 0.38)} ${pt(A * 0.56, H * 0.86)} ${pt(A * 0.98, H * 1.26)}`,
      `C ${pt(A * 0.70, H * 1.18)} ${pt(A * 0.16, H * 0.64)} ${pt(A * 0.18, 0)}`,
      `C ${pt(A * 0.16, -(H * 0.64))} ${pt(A * 0.70, -(H * 1.18))} ${pt(A * 0.98, -(H * 1.26))} Z`
    ].join(" ");
    fillOpacity = "0.68";
    layers.push(el("path", {
      d: `M ${pt(A * 0.92, -(H * 1.16))} Q ${pt(A * 0.28, 0)} ${pt(A * 0.92, H * 1.16)}`,
      fill: "none", stroke: eye, "stroke-width": "1.1", "stroke-opacity": "0.62"
    }));
  }

  // Peça escultórica principal (.oud-banjak-body exigido pela trava E2E)
  pegboxG.appendChild(el("path", {
    class: "oud-banjak-body",
    d: mainSculptD,
    fill: fillMode,
    "fill-opacity": fillOpacity,
    stroke: accent,
    "stroke-width": "1.2",
    "stroke-opacity": "0.80",
    filter: "url(#artSoftShadow)"
  }));

  layers.forEach((node) => {
    node.setAttribute("pointer-events", "none");
    pegboxG.appendChild(node);
  });

  svg.appendChild(pegboxG);
}

/**
 * Renderiza o soquete/anel de ancoragem da corda (carrega .oud-art-peg-spindle
 * preservando telemetria e integrando visualmente a corda ao nó escultórico).
 *
 * @param {SVGElement} parent
 * @param {{
 *   anchorX: number,
 *   anchorY: number,
 *   nodeX: number,
 *   nodeY: number,
 *   pegStyle: any,
 *   isWoundBass: boolean
 * }} cfg
 */
export function appendArtisticStringSocket(parent, cfg) {
  const { anchorX, anchorY, nodeX, nodeY, pegStyle, isWoundBass } = cfg;
  const g = el("g", { class: "oud-art-peg-spindle", "pointer-events": "none" });
  const collar = pegStyle.collar || "#d8ac54";

  // Conector metálico curto e firme ligando o ponto de entrada da corda ao núcleo do nó
  g.appendChild(el("line", {
    x1: f1(anchorX), y1: f1(anchorY),
    x2: f1(nodeX), y2: f1(nodeY),
    stroke: collar,
    "stroke-width": "2.6",
    "stroke-linecap": "round",
    opacity: "0.78"
  }));
  // Cabrestante minimalista onde a corda engata
  g.appendChild(el("circle", {
    cx: f1(anchorX), cy: f1(anchorY), r: "3.1",
    fill: pegStyle.chamberTop || "#090604",
    stroke: isWoundBass ? "#d89c46" : "#dce6f2",
    "stroke-width": "1.25"
  }));

  parent.appendChild(g);
}

/**
 * Renderiza o nó/joia escultórica de afinação de uma ordem (clicável, com cifra nítida
 * e silhueta própria para cada um dos 10 movimentos — zero "palitinho"!).
 *
 * @param {SVGElement} parent
 * @param {{
 *   nodeX: number,
 *   nodeY: number,
 *   formId: string,
 *   school: string,
 *   pegStyle: any,
 *   courseObj: any,
 *   isVert: boolean,
 *   isEn: boolean,
 *   lang?: string,
 *   onPegClick?: () => void
 * }} opts
 */
export function renderArtisticTuningNode(parent, opts) {
  const { nodeX, nodeY, formId, school, pegStyle, courseObj, isVert, isEn, lang: optLang, onPegClick } = opts;
  const lang = optLang || (isEn ? "en" : "pt");
  const r = isVert ? 13.8 : 15.2;
  const accent = pegStyle.trim || pegStyle.collar || "#d8ac54";
  const collar = pegStyle.collar || "#e1b760";
  const eye = pegStyle.eye || "#f5edde";

  const rootG = el("g", {
    class: "peg-node",
    "data-peg-school": school,
    "data-artistic-form": formId
  });

  const locOrd = courseObj?.course ? t(lang, `courseOrd${courseObj.course}`) : "";
  const parsed = parseCourseLabel(courseObj.label);
  const locCourseLbl = locOrd ? `${locOrd} ${parsed.note}` : courseObj.label;
  const title = el("title");
  title.textContent = `${t(lang, "pegClickPrefix")} ${locCourseLbl} (${courseObj.freq_hz.toFixed(1)} Hz)`;
  rootG.appendChild(title);

  const shapeG = el("g", {
    transform: `translate(${f1(nodeX)}, ${f1(nodeY)})`
  });

  // Hit-target generoso
  shapeG.appendChild(el("circle", {
    cx: "0", cy: "0", r: f1(r + 4),
    fill: "transparent"
  }));

  // Silhueta escultórica exclusiva por movimento (todas com amplo centro escuro de alto contraste!)
  if (formId === "arabesque") {
    // Medalhão-astrolábio de 8 pontas com anel luminoso
    shapeG.appendChild(el("polygon", {
      points: starPoints(0, 0, 8, r * 1.14, r * 0.88),
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.1", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.78),
      fill: "url(#artNodeCore)", stroke: eye, "stroke-width": "0.6", "stroke-opacity": "0.45"
    }));
  } else if (formId === "artdeco") {
    // Prisma octogonal lapidado Art Déco com friso duplo
    const d = r * 1.06;
    const c = d * 0.48;
    const pts = `${f1(-c)},${f1(-d)} ${f1(c)},${f1(-d)} ${f1(d)},${f1(-c)} ${f1(d)},${f1(c)} ${f1(c)},${f1(d)} ${f1(-c)},${f1(d)} ${f1(-d)},${f1(c)} ${f1(-d)},${f1(-c)}`;
    shapeG.appendChild(el("polygon", {
      points: pts, fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.25", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.76),
      fill: "url(#artNodeCore)", stroke: collar, "stroke-width": "0.65", "stroke-opacity": "0.55"
    }));
  } else if (formId === "ukiyoe") {
    // Selo Hanko japonês arredondado com filete Kintsugi dourado
    const s = r * 1.92;
    shapeG.appendChild(el("rect", {
      x: f1(-s * 0.5), y: f1(-s * 0.5), width: f1(s), height: f1(s), rx: "6.5",
      fill: "url(#artNodeFill)", stroke: "#eab949", "stroke-width": "1.25", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("rect", {
      x: f1(-s * 0.40), y: f1(-s * 0.40), width: f1(s * 0.80), height: f1(s * 0.80), rx: "4.5",
      fill: "url(#artNodeCore)", stroke: eye, "stroke-width": "0.55", "stroke-opacity": "0.35"
    }));
  } else if (formId === "vanguarda") {
    // Disco Neoconcreto com arco deslocado flutuante
    shapeG.appendChild(el("path", {
      d: `M ${f1(-r * 1.15)},${f1(-r * 0.25)} A ${f1(r * 1.18)},${f1(r * 1.18)} 0 0 1 ${f1(r * 0.95)},${f1(-r * 0.72)}`,
      fill: "none", stroke: accent, "stroke-width": "2.0", "stroke-linecap": "round"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.98),
      fill: "url(#artNodeCore)", stroke: accent, "stroke-width": "1.2", filter: "url(#artSoftShadow)"
    }));
  } else if (formId === "safavid") {
    // Medalhão persa lobulado com halo dourado
    shapeG.appendChild(el("polygon", {
      points: starPoints(0, 0, 6, r * 1.18, r * 0.88),
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.2", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.74),
      fill: "url(#artNodeCore)", stroke: eye, "stroke-width": "0.7", "stroke-opacity": "0.58"
    }));
  } else if (formId === "khatam") {
    // Losango de madrepérola Sadaf em estrela de 8 pontas
    shapeG.appendChild(el("polygon", {
      points: starPoints(0, 0, 8, r * 1.16, r * 0.86, Math.PI / 8),
      fill: "url(#artNodeFill)", stroke: eye, "stroke-width": "1.15", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.72),
      fill: "url(#artNodeCore)", stroke: accent, "stroke-width": "0.75"
    }));
  } else if (formId === "baroque") {
    // Camafeu oval barroco com moldura dupla dourada
    shapeG.appendChild(el("ellipse", {
      cx: "0", cy: "0", rx: f1(r * 1.10), ry: f1(r * 0.94),
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.35", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("ellipse", {
      cx: "0", cy: "0", rx: f1(r * 0.82), ry: f1(r * 0.70),
      fill: "url(#artNodeCore)", stroke: collar, "stroke-width": "0.8"
    }));
  } else if (formId === "zellij") {
    // Estrela octogonal Rub el Hizb de azulejo Zellij
    shapeG.appendChild(el("rect", {
      x: f1(-r * 0.86), y: f1(-r * 0.86), width: f1(r * 1.72), height: f1(r * 1.72), rx: "1.6",
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.15", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("rect", {
      x: f1(-r * 0.86), y: f1(-r * 0.86), width: f1(r * 1.72), height: f1(r * 1.72), rx: "1.6",
      transform: "rotate(45)",
      fill: "url(#artNodeCore)", stroke: eye, "stroke-width": "0.95"
    }));
  } else if (formId === "tezhip") {
    // Flor de tulipa Lale estilizada
    shapeG.appendChild(el("path", {
      d: `M 0,${f1(-r * 1.18)} C ${f1(r * 0.95)},${f1(-r * 0.75)} ${f1(r * 1.05)},${f1(r * 0.55)} 0,${f1(r * 1.12)} C ${f1(-r * 1.05)},${f1(r * 0.55)} ${f1(-r * 0.95)},${f1(-r * 0.75)} 0,${f1(-r * 1.18)} Z`,
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.2", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.72),
      fill: "url(#artNodeCore)", stroke: collar, "stroke-width": "0.75"
    }));
  } else if (formId === "kufic") {
    // Quadrado arquitetônico Kufic chanfrado
    shapeG.appendChild(el("rect", {
      x: f1(-r * 0.96), y: f1(-r * 0.96), width: f1(r * 1.92), height: f1(r * 1.92), rx: "2.2",
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.25", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("rect", {
      x: f1(-r * 0.74), y: f1(-r * 0.74), width: f1(r * 1.48), height: f1(r * 1.48), rx: "1.2",
      fill: "url(#artNodeCore)", stroke: eye, "stroke-width": "0.75", "stroke-opacity": "0.65"
    }));
  } else if (formId === "bauhaus") {
    // Anel duplo Kandinsky com ponto de eixo geométrico
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 1.06),
      fill: "none", stroke: accent, "stroke-width": "1.1", "stroke-opacity": "0.75"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.88),
      fill: "url(#artNodeCore)", stroke: eye, "stroke-width": "0.95", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("circle", {
      cx: f1(-r * 0.82), cy: f1(-r * 0.62), r: "2.3",
      fill: accent
    }));
  } else if (formId === "egyptian") {
    // Cartucho Solar Shenu (oval suave com barra horizontal solar)
    shapeG.appendChild(el("ellipse", {
      cx: "0", cy: "0", rx: f1(r * 1.12), ry: f1(r * 0.96),
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.3", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("ellipse", {
      cx: "0", cy: "0", rx: f1(r * 0.86), ry: f1(r * 0.74),
      fill: "url(#artNodeCore)", stroke: eye, "stroke-width": "0.6", "stroke-opacity": "0.45"
    }));
  } else if (formId === "artnouveau") {
    // Botão de vitral assimétrico em gota orgânica
    shapeG.appendChild(el("path", {
      d: `M ${f1(-r * 0.96)},${f1(r * 0.20)} C ${f1(-r * 1.14)},${f1(-r * 0.86)} ${f1(r * 0.34)},${f1(-r * 1.24)} ${f1(r * 0.96)},${f1(-r * 0.38)} C ${f1(r * 1.24)},${f1(r * 0.68)} ${f1(-r * 0.22)},${f1(r * 1.22)} ${f1(-r * 0.96)},${f1(r * 0.20)} Z`,
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.2", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.76),
      fill: "url(#artNodeCore)", stroke: eye, "stroke-width": "0.6", "stroke-opacity": "0.42"
    }));
  } else if (formId === "african") {
    // Escudo esculpido Baule com halo duplo pontilhado
    shapeG.appendChild(el("path", {
      d: `M 0,${f1(-r * 1.14)} C ${f1(r * 1.06)},${f1(-r * 0.88)} ${f1(r * 1.06)},${f1(r * 0.88)} 0,${f1(r * 1.14)} C ${f1(-r * 1.06)},${f1(r * 0.88)} ${f1(-r * 1.06)},${f1(-r * 0.88)} 0,${f1(-r * 1.14)} Z`,
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.25", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.76),
      fill: "url(#artNodeCore)", stroke: collar, "stroke-width": "0.75", "stroke-dasharray": "2,2"
    }));
  } else {
    // iznik / mesopotamia — Gema floral em anel crescente
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 1.06),
      fill: "url(#artNodeFill)", stroke: accent, "stroke-width": "1.2", filter: "url(#artSoftShadow)"
    }));
    shapeG.appendChild(el("circle", {
      cx: "0", cy: "0", r: f1(r * 0.80),
      fill: "url(#artNodeCore)", stroke: eye, "stroke-width": "0.65", "stroke-opacity": "0.50"
    }));
  }

  // Tipografia nítida de alto contraste no coração da joia de afinação
  const ord = locOrd || parsed.ord;
  const note = parsed.note;
  if (ord) {
    const ordEl = el("text", {
      x: "0", y: f1(isVert ? -3.0 : -3.4),
      "text-anchor": "middle",
      fill: collar,
      "font-size": isVert ? "6.6" : "7.0",
      "font-weight": "700",
      "pointer-events": "none"
    });
    ordEl.textContent = ord;
    shapeG.appendChild(ordEl);
  }
  const noteEl = el("text", {
    x: "0", y: f1(isVert ? 6.6 : 7.2),
    "text-anchor": "middle",
    fill: "#fbf6ec",
    "font-size": isVert ? "9.8" : "10.6",
    "font-weight": "800",
    "pointer-events": "none"
  });
  noteEl.textContent = note;
  shapeG.appendChild(noteEl);

  rootG.appendChild(shapeG);

  if (typeof onPegClick === "function") {
    rootG.style.cursor = "pointer";
    rootG.addEventListener("click", (ev) => {
      ev.stopPropagation();
      onPegClick();
    });
  }

  parent.appendChild(rootG);
  return { headX: nodeX, headY: nodeY };
}

// =============================================================================
// 2. CORPO PÓS-ESQUEUMÓRFICO (10 INSTALAÇÕES ABERTAS EM ESPAÇO NEGATIVO!)
// =============================================================================

/**
 * Renderiza a escultura aberta de ressonância no lugar do antigo bojo de alaúde.
 * Abandona a forma anatômica fechada em pêra: usa planos flutuantes separados,
 * espaço negativo real, camadas translúcidas e linhas caligráficas/arquitetônicas.
 *
 * @param {SVGElement} svg
 * @param {{
 *   formId: string,
 *   isVert: boolean,
 *   dir: number,
 *   axisOrigin: number,
 *   farAxis: number,
 *   centerPerp: number,
 *   neckStartU: number,
 *   neckHalfPerpAtStart: number,
 *   neckHalfPerpAtEnd: number,
 *   maxHalfPerp: number,
 *   rosetteU: number,
 *   palette: any,
 *   pegStyle?: any,
 *   isDigitalSurface: boolean,
 *   isBlueprintSurface: boolean,
 *   maskId: string
 * }} cfg
 */
export function renderArtisticSoundboard(svg, cfg) {
  const {
    formId,
    isVert,
    dir,
    axisOrigin,
    farAxis,
    centerPerp,
    neckHalfPerpAtEnd,
    maxHalfPerp,
    rosetteU,
    palette,
    pegStyle,
    isDigitalSurface,
    isBlueprintSurface,
    maskId
  } = cfg;

  ensureArtisticDefs(svg, palette, pegStyle);

  const frame = { isVert, dir, axisOrigin, centerPerp };
  const farU = Math.abs(farAxis - axisOrigin);
  const hE = neckHalfPerpAtEnd;
  const W = maxHalfPerp;
  const accent = palette.rosetteRing || "#d4a84f";
  const inlay = palette.inlayStripe || palette.sadaf || "#f3e7d3";

  /** @param {number} u @param {number} v */
  const pt = (u, v) => {
    const [x, y] = mapBodyPt(frame, u, v);
    return `${f1(x)},${f1(y)}`;
  };
  /** @param {number} u @param {number} v */
  const xy = (u, v) => mapBodyPt(frame, u, v);

  let primarySculptD = "";
  let primaryOpacity = "0.84";
  /** @type {{ d: string, fill: string, opacity?: string, stroke?: string, sw?: string }[]} */
  const floatingPlanes = [];
  /** @type {SVGElement[]} */
  const graphicLines = [];

  if (formId === "vanguarda") {
    // NEOCONCRETISMO (Lygia Clark / Niemeyer / Athos Bulcão): ZERO BOJO!
    // Grande arco livre superior + plano trapezoidal flutuante inferior separados por espaço negativo
    primarySculptD = [
      `M ${pt(-6, -(hE * 0.96))}`,
      `C ${pt(34, -(W * 1.04))} ${pt(108, -(W * 0.92))} ${pt(farU, -(W * 0.42))}`,
      `L ${pt(farU, -(W * 0.06))}`,
      `C ${pt(98, -(W * 0.24))} ${pt(42, -(W * 0.36))} ${pt(-6, -(hE * 0.32))} Z`
    ].join(" ");
    primaryOpacity = "0.86";
    // Plano inferior deslocado e dobrado (totalmente separado da asa superior!)
    floatingPlanes.push(
      {
        d: `M ${pt(18, W * 0.26)} L ${pt(farU, W * 0.14)} L ${pt(farU, W * 0.94)} L ${pt(46, W * 0.88)} Z`,
        fill: "url(#artGlassPlaneB)", opacity: "0.82", stroke: accent, sw: "1.0"
      },
      {
        d: `M ${pt(28, W * 0.56)} L ${pt(74, W * 0.56)} L ${pt(28, W * 0.92)} Z`,
        fill: accent, opacity: "0.28"
      }
    );
    graphicLines.push(
      el("path", {
        d: `M ${pt(4, -(hE * 0.92))} C ${pt(46, -(W * 1.00))} ${pt(112, -(W * 0.86))} ${pt(farU - 2, -(W * 0.38))}`,
        fill: "none", stroke: accent, "stroke-width": "1.6", "stroke-opacity": "0.78"
      }),
      el("path", {
        d: `M ${pt(12, W * 0.24)} L ${pt(farU - 2, W * 0.12)}`,
        fill: "none", stroke: inlay, "stroke-width": "1.1", "stroke-opacity": "0.62"
      })
    );
  } else if (formId === "safavid") {
    // ARCO OGIVAL SAFÁVIDA (BARBAT PERSA): portal apontado com planos em lápis e filetes dourados
    primarySculptD = [
      `M ${pt(-4, -(hE * 0.92))}`,
      `C ${pt(24, -(W * 1.02))} ${pt(88, -(W * 1.04))} ${pt(farU, -(W * 0.42))}`,
      `L ${pt(farU, W * 0.42)}`,
      `C ${pt(88, W * 1.04)} ${pt(24, W * 1.02)} ${pt(-4, hE * 0.92)}`,
      `C ${pt(20, W * 0.44)} ${pt(20, -(W * 0.44))} ${pt(-4, -(hE * 0.92))} Z`
    ].join(" ");
    primaryOpacity = "0.84";
    floatingPlanes.push({
      d: `M ${pt(22, -(W * 0.78))} C ${pt(64, -(W * 0.96))} ${pt(112, -(W * 0.76))} ${pt(farU, -(W * 0.24))} L ${pt(farU, -(W * 0.56))} C ${pt(108, -(W * 0.94))} ${pt(58, -(W * 1.06))} ${pt(22, -(W * 0.78))} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.76", stroke: accent, sw: "1.05"
    });
    floatingPlanes.push({
      d: `M ${pt(22, W * 0.78)} C ${pt(64, W * 0.96)} ${pt(112, W * 0.76)} ${pt(farU, W * 0.24)} L ${pt(farU, W * 0.56)} C ${pt(108, W * 0.94)} ${pt(58, W * 1.06)} ${pt(22, W * 0.78)} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.76", stroke: accent, sw: "1.05"
    });
    graphicLines.push(el("path", {
      d: `M ${pt(14, -(W * 0.64))} C ${pt(56, -(W * 0.82))} ${pt(102, -(W * 0.58))} ${pt(farU - 4, -(W * 0.16))}`,
      fill: "none", stroke: inlay, "stroke-width": "1.1", "stroke-opacity": "0.62"
    }));
  } else if (formId === "khatam") {
    // MARCHETARIA GIRIH DE ALEPO: silhueta facetada em diamantes e faixas de madrepérola Sadaf
    primarySculptD = [
      `M ${pt(-2, -(hE * 0.94))}`,
      `L ${pt(38, -(W * 0.94))}`,
      `L ${pt(98, -(W * 1.02))}`,
      `L ${pt(farU, -(W * 0.54))}`,
      `L ${pt(farU, W * 0.54)}`,
      `L ${pt(98, W * 1.02)}`,
      `L ${pt(38, W * 0.94)}`,
      `L ${pt(-2, hE * 0.94)} Z`
    ].join(" ");
    primaryOpacity = "0.84";
    floatingPlanes.push({
      d: `M ${pt(42, -(W * 0.86))} L ${pt(96, -(W * 0.94))} L ${pt(132, -(W * 0.62))} L ${pt(80, -(W * 0.54))} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.78", stroke: inlay, sw: "1.0"
    });
    floatingPlanes.push({
      d: `M ${pt(42, W * 0.86)} L ${pt(96, W * 0.94)} L ${pt(132, W * 0.62)} L ${pt(80, W * 0.54)} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.78", stroke: inlay, sw: "1.0"
    });
    graphicLines.push(el("path", {
      d: `M ${pt(18, -(W * 0.72))} L ${pt(92, -(W * 0.86))} L ${pt(farU - 6, -(W * 0.44))} M ${pt(18, W * 0.72)} L ${pt(92, W * 0.86)} L ${pt(farU - 6, W * 0.44)}`,
      fill: "none", stroke: accent, "stroke-width": "1.15", "stroke-opacity": "0.66"
    }));
  } else if (formId === "baroque") {
    // ALAÚDE BARROCO (CHIAROSCURO): bojo periforme orgânico com nervuras douradas e sombra profunda
    primarySculptD = [
      `M ${pt(-6, -(hE * 0.86))}`,
      `C ${pt(28, -(W * 0.82))} ${pt(74, -(W * 1.08))} ${pt(farU, -(W * 0.72))}`,
      `L ${pt(farU, W * 0.72)}`,
      `C ${pt(74, W * 1.08)} ${pt(28, W * 0.82)} ${pt(-6, hE * 0.86)} Z`
    ].join(" ");
    primaryOpacity = "0.86";
    floatingPlanes.push({
      d: `M ${pt(16, -(W * 0.64))} C ${pt(62, -(W * 0.92))} ${pt(114, -(W * 0.94))} ${pt(farU, -(W * 0.60))} L ${pt(farU, -(W * 0.78))} C ${pt(108, -(W * 1.08))} ${pt(54, -(W * 0.98))} ${pt(16, -(W * 0.64))} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.80", stroke: accent, sw: "1.1"
    });
    graphicLines.push(
      el("path", {
        d: `M ${pt(6, -(hE * 0.64))} C ${pt(52, -(W * 0.78))} ${pt(104, -(W * 0.84))} ${pt(farU - 4, -(W * 0.56))}`,
        fill: "none", stroke: inlay, "stroke-width": "1.0", "stroke-opacity": "0.52"
      }),
      el("path", {
        d: `M ${pt(6, hE * 0.64)} C ${pt(52, W * 0.78)} ${pt(104, W * 0.84)} ${pt(farU - 4, W * 0.56)}`,
        fill: "none", stroke: inlay, "stroke-width": "1.0", "stroke-opacity": "0.52"
      })
    );
  } else if (formId === "zellij") {
    // ARCO FERRADURA MAGREBINO & ZELLIJ DE FEZ: abas recortadas em azulejo geométrico
    primarySculptD = [
      `M ${pt(-2, -(hE * 0.88))}`,
      `C ${pt(16, -(W * 1.08))} ${pt(78, -(W * 1.06))} ${pt(118, -(W * 0.76))}`,
      `L ${pt(farU, -(W * 0.66))}`,
      `L ${pt(farU, W * 0.66)}`,
      `L ${pt(118, W * 0.76)}`,
      `C ${pt(78, W * 1.06)} ${pt(16, W * 1.08)} ${pt(-2, hE * 0.88)} Z`
    ].join(" ");
    primaryOpacity = "0.82";
    floatingPlanes.push({
      d: `M ${pt(24, -(W * 0.92))} L ${pt(72, -(W * 0.98))} L ${pt(102, -(W * 0.78))} L ${pt(54, -(W * 0.72))} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.80", stroke: accent, sw: "1.0"
    });
    floatingPlanes.push({
      d: `M ${pt(24, W * 0.92)} L ${pt(72, W * 0.98)} L ${pt(102, W * 0.78)} L ${pt(54, W * 0.72)} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.80", stroke: accent, sw: "1.0"
    });
    graphicLines.push(el("path", {
      d: `M ${pt(10, -(W * 0.80))} L ${pt(62, -(W * 0.90))} L ${pt(114, -(W * 0.68))} M ${pt(10, W * 0.80)} L ${pt(62, W * 0.90)} L ${pt(114, W * 0.68)}`,
      fill: "none", stroke: inlay, "stroke-width": "1.1", "stroke-opacity": "0.58"
    }));
  } else if (formId === "tezhip") {
    // ILUMINURA TEZHIP & TULIPA LALE: curvas botânicas em folha Rumi com arabesco dourado
    primarySculptD = [
      `M ${pt(-4, -(hE * 0.90))}`,
      `C ${pt(34, -(W * 1.04))} ${pt(86, -(W * 0.90))} ${pt(126, -(W * 0.98))}`,
      `L ${pt(farU, -(W * 0.48))}`,
      `L ${pt(farU, W * 0.48)}`,
      `L ${pt(126, W * 0.98)}`,
      `C ${pt(86, W * 0.90)} ${pt(34, W * 1.04)} ${pt(-4, hE * 0.90)} Z`
    ].join(" ");
    primaryOpacity = "0.82";
    floatingPlanes.push({
      d: `M ${pt(20, -(W * 0.84))} C ${pt(66, -(W * 0.70))} ${pt(106, -(W * 0.92))} ${pt(farU, -(W * 0.68))} L ${pt(farU, -(W * 0.44))} C ${pt(102, -(W * 0.68))} ${pt(64, -(W * 0.56))} ${pt(20, -(W * 0.84))} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.78", stroke: accent, sw: "1.0"
    });
    graphicLines.push(el("path", {
      d: `M ${pt(14, -(W * 0.74))} C ${pt(58, -(W * 0.92))} ${pt(98, -(W * 0.68))} ${pt(farU - 4, -(W * 0.52))} M ${pt(14, W * 0.74)} C ${pt(58, W * 0.92)} ${pt(98, W * 0.68)} ${pt(farU - 4, W * 0.52)}`,
      fill: "none", stroke: accent, "stroke-width": "1.2", "stroke-opacity": "0.64"
    }));
  } else if (formId === "kufic") {
    // CALIGRAFIA KUFIC QUADRADA: planos monolíticos ortogonais em travertino chanfrado
    primarySculptD = [
      `M ${pt(2, -(W * 0.88))}`,
      `L ${pt(farU, -(W * 0.88))}`,
      `L ${pt(farU, W * 0.88)}`,
      `L ${pt(2, W * 0.88)}`,
      `L ${pt(2, W * 0.54)}`,
      `L ${pt(28, W * 0.54)}`,
      `L ${pt(28, -(W * 0.54))}`,
      `L ${pt(2, -(W * 0.54))} Z`
    ].join(" ");
    primaryOpacity = "0.78";
    floatingPlanes.push({
      d: `M ${pt(38, -(W * 0.78))} L ${pt(farU - 8, -(W * 0.78))} L ${pt(farU - 8, -(W * 0.56))} L ${pt(38, -(W * 0.56))} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.82", stroke: accent, sw: "1.1"
    });
    floatingPlanes.push({
      d: `M ${pt(38, W * 0.56)} L ${pt(farU - 8, W * 0.56)} L ${pt(farU - 8, W * 0.78)} L ${pt(38, W * 0.78)} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.82", stroke: accent, sw: "1.1"
    });
    graphicLines.push(el("path", {
      d: `M ${pt(14, -(W * 0.68))} L ${pt(farU - 4, -(W * 0.68))} M ${pt(14, W * 0.68)} L ${pt(farU - 4, W * 0.68)}`,
      fill: "none", stroke: inlay, "stroke-width": "1.1", "stroke-opacity": "0.60"
    }));
  } else if (formId === "bauhaus") {
    // KANDINSKY & JEAN ARP: formas primárias e biomórficas independentes em equilíbrio puro
    primarySculptD = [
      `M ${pt(10, -(W * 0.92))}`,
      `A 124,124 0 0 ${isVert ? 1 : (dir > 0 ? 1 : 0)} ${pt(farU, W * 0.20)}`,
      `L ${pt(farU, -(W * 0.92))} Z`
    ].join(" ");
    primaryOpacity = "0.74";
    floatingPlanes.push({
      d: `M ${pt(26, W * 0.34)} C ${pt(68, W * 0.16)} ${pt(122, W * 0.38)} ${pt(farU, W * 0.88)} L ${pt(48, W * 0.96)} C ${pt(18, W * 0.84)} ${pt(10, W * 0.52)} ${pt(26, W * 0.34)} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.78", stroke: accent, sw: "1.0"
    });
    const [cx, cy] = xy(52, -(W * 0.56));
    graphicLines.push(
      el("circle", {
        cx: f1(cx), cy: f1(cy), r: "22",
        fill: "none", stroke: accent, "stroke-width": "1.4", "stroke-opacity": "0.68"
      }),
      el("line", {
        x1: f1(xy(4, W * 0.42)[0]), y1: f1(xy(4, W * 0.42)[1]),
        x2: f1(xy(farU - 4, -(W * 0.76))[0]), y2: f1(xy(farU - 4, -(W * 0.76))[1]),
        stroke: inlay, "stroke-width": "1.15", "stroke-opacity": "0.52"
      })
    );
  } else if (formId === "ukiyoe") {
    // ONDA SUMI-E & ESPAÇO NEGATIVO (MA): duas grandes ondas abertas independentes + veio Kintsugi
    primarySculptD = [
      `M ${pt(4, -(W * 0.78))}`,
      `C ${pt(44, -(W * 1.04))} ${pt(102, -(W * 0.90))} ${pt(farU, -(W * 0.54))}`,
      `L ${pt(farU, -(W * 0.12))}`,
      `C ${pt(98, -(W * 0.42))} ${pt(46, -(W * 0.52))} ${pt(4, -(W * 0.78))} Z`
    ].join(" ");
    primaryOpacity = "0.84";
    floatingPlanes.push({
      d: `M ${pt(22, W * 0.84)} C ${pt(58, W * 0.46)} ${pt(106, W * 0.36)} ${pt(farU, W * 0.56)} L ${pt(farU, W * 0.96)} C ${pt(104, W * 0.94)} ${pt(60, W * 0.96)} ${pt(22, W * 0.84)} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.84", stroke: accent, sw: "0.95"
    });
    // Fratura de ouro líquido Kintsugi atravessando o espaço negativo entre as ondas
    graphicLines.push(el("path", {
      d: `M ${pt(12, -(W * 0.72))} C ${pt(48, -(W * 0.46))} ${pt(68, -10)} ${pt(96, W * 0.24)} S ${pt(132, W * 0.58)} ${pt(farU - 4, W * 0.74)}`,
      fill: "none", stroke: "#eab949", "stroke-width": "1.8", "stroke-opacity": "0.86", "stroke-linecap": "round"
    }));
  } else if (formId === "artnouveau") {
    // ASA TRANSLÚCIDA ASSIMÉTRICA DE LIBÉLULA + RAMO BOTÂNICO NO VAZIO
    primarySculptD = [
      `M ${pt(-4, -(hE * 0.88))}`,
      `C ${pt(22, -(W * 1.06))} ${pt(92, -(W * 1.00))} ${pt(farU, -(W * 0.46))}`,
      `C ${pt(112, -(W * 0.08))} ${pt(68, W * 0.14)} ${pt(28, -(W * 0.16))}`,
      `C ${pt(8, -(W * 0.32))} ${pt(0, -(hE * 0.58))} ${pt(-4, -(hE * 0.88))} Z`
    ].join(" ");
    primaryOpacity = "0.82";
    // Contrapeso botânico assimétrico delgado na parte inferior (espaço negativo amplo!)
    floatingPlanes.push({
      d: `M ${pt(26, W * 0.58)} C ${pt(64, W * 0.94)} ${pt(114, W * 0.92)} ${pt(farU, W * 0.64)} C ${pt(112, W * 0.72)} ${pt(66, W * 0.64)} ${pt(26, W * 0.58)} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.86", stroke: accent, sw: "1.0"
    });
    graphicLines.push(el("path", {
      d: `M ${pt(0, -(hE * 0.60))} C ${pt(44, -(W * 0.84))} ${pt(98, -(W * 0.58))} ${pt(farU - 4, -(W * 0.36))}`,
      fill: "none", stroke: inlay, "stroke-width": "1.15", "stroke-opacity": "0.62"
    }));
  } else if (formId === "egyptian") {
    // DUAS ASAS DE ÍSIS INDEPENDENTES ABERTAS PARA FORA (espaço negativo no eixo solar!)
    primarySculptD = [
      `M ${pt(4, -(hE * 0.78))}`,
      `C ${pt(38, -(W * 1.04))} ${pt(104, -(W * 0.98))} ${pt(farU, -(W * 0.78))}`,
      `L ${pt(farU, -(W * 0.32))}`,
      `C ${pt(96, -(W * 0.44))} ${pt(44, -(W * 0.50))} ${pt(4, -(hE * 0.78))} Z`
    ].join(" ");
    primaryOpacity = "0.84";
    floatingPlanes.push({
      d: `M ${pt(4, hE * 0.78)} C ${pt(38, W * 1.04)} ${pt(104, W * 0.98)} ${pt(farU, W * 0.78)} L ${pt(farU, W * 0.32)} C ${pt(96, W * 0.44)} ${pt(44, W * 0.50)} ${pt(4, hE * 0.78)} Z`,
      fill: "url(#soundboardGrad)", opacity: "0.84", stroke: accent, sw: "1.2"
    });
    // Camadas de plumas translúcidas
    [-1, 1].forEach((sgn) => {
      [0.54, 0.72, 0.88].forEach((r) => {
        graphicLines.push(el("path", {
          d: `M ${pt(18, sgn * (hE * 0.82))} C ${pt(54, sgn * (W * r))} ${pt(104, sgn * (W * (r - 0.04)))} ${pt(farU - 2, sgn * (W * (r - 0.14)))}`,
          fill: "none", stroke: accent, "stroke-width": "0.95", "stroke-opacity": "0.52"
        }));
      });
    });
  } else if (formId === "artdeco") {
    // LEQUE STREAMLINE DE LÂMINAS FLUTUANTES VAZADAS (zero bojo fechado!)
    primarySculptD = [
      `M ${pt(12, -(W * 0.84))}`,
      `C ${pt(64, -(W * 1.02))} ${pt(118, -(W * 0.96))} ${pt(farU, -(W * 0.82))}`,
      `L ${pt(farU, -(W * 0.44))}`,
      `C ${pt(112, -(W * 0.58))} ${pt(64, -(W * 0.62))} ${pt(12, -(W * 0.84))} Z`
    ].join(" ");
    primaryOpacity = "0.82";
    floatingPlanes.push(
      {
        d: `M ${pt(12, W * 0.84)} C ${pt(64, W * 1.02)} ${pt(118, W * 0.96)} ${pt(farU, W * 0.82)} L ${pt(farU, W * 0.44)} C ${pt(112, W * 0.58)} ${pt(64, W * 0.62)} ${pt(12, W * 0.84)} Z`,
        fill: "url(#soundboardGrad)", opacity: "0.82", stroke: accent, sw: "1.2"
      },
      {
        d: `M ${pt(34, -(W * 0.42))} C ${pt(84, -(W * 0.54))} ${pt(124, -(W * 0.46))} ${pt(farU, -(W * 0.32))} L ${pt(farU, W * 0.32)} C ${pt(124, W * 0.46)} ${pt(84, W * 0.54)} ${pt(34, W * 0.42)} C ${pt(54, 0)} ${pt(54, 0)} ${pt(34, -(W * 0.42))} Z`,
        fill: "url(#artGlassPlaneB)", opacity: "0.62", stroke: inlay, sw: "0.9"
      }
    );
  } else if (formId === "african") {
    // DOIS CRESCENTES TOTÊMICOS OPOSTOS EM ESPAÇO NEGATIVO (escultura Dogon/Baule!)
    primarySculptD = [
      `M ${pt(8, -(W * 0.72))}`,
      `C ${pt(46, -(W * 1.04))} ${pt(108, -(W * 0.96))} ${pt(farU, -(W * 0.64))}`,
      `C ${pt(106, -(W * 0.66))} ${pt(58, -(W * 0.64))} ${pt(24, -(W * 0.28))}`,
      `C ${pt(12, -(W * 0.44))} ${pt(8, -(W * 0.58))} ${pt(8, -(W * 0.72))} Z`
    ].join(" ");
    primaryOpacity = "0.86";
    floatingPlanes.push({
      d: `M ${pt(8, W * 0.72)} C ${pt(46, W * 1.04)} ${pt(108, W * 0.96)} ${pt(farU, W * 0.64)} C ${pt(106, W * 0.66)} ${pt(58, W * 0.64)} ${pt(24, W * 0.28)} C ${pt(12, W * 0.44)} ${pt(8, W * 0.58)} ${pt(8, W * 0.72)} Z`,
      fill: "url(#soundboardGrad)", opacity: "0.86", stroke: accent, sw: "1.2"
    });
  } else if (formId === "iznik") {
    // DUAS LONGAS FOLHAS SAZ INDEPENDENTES EM GRAVURA DE PORCELANA
    primarySculptD = [
      `M ${pt(6, -(hE * 0.76))}`,
      `C ${pt(42, -(W * 1.02))} ${pt(108, -(W * 0.94))} ${pt(farU, -(W * 0.44))}`,
      `C ${pt(106, -(W * 0.56))} ${pt(52, -(W * 0.48))} ${pt(6, -(hE * 0.76))} Z`
    ].join(" ");
    primaryOpacity = "0.84";
    floatingPlanes.push({
      d: `M ${pt(6, hE * 0.76)} C ${pt(42, W * 1.02)} ${pt(108, W * 0.94)} ${pt(farU, W * 0.44)} C ${pt(106, W * 0.56)} ${pt(52, W * 0.48)} ${pt(6, hE * 0.76)} Z`,
      fill: "url(#soundboardGrad)", opacity: "0.84", stroke: accent, sw: "1.15"
    });
  } else if (formId === "mesopotamia") {
    // TRÊS ARCOS AÉREOS CONCÊNTRICOS SUSPENSOS (sem caixa acústica!)
    primarySculptD = [
      `M ${pt(16, -(W * 0.94))}`,
      `C ${pt(78, -(W * 1.00))} ${pt(126, -(W * 0.70))} ${pt(farU, -(W * 0.34))}`,
      `L ${pt(farU, -(W * 0.08))}`,
      `C ${pt(118, -(W * 0.40))} ${pt(72, -(W * 0.64))} ${pt(16, -(W * 0.58))} Z`
    ].join(" ");
    primaryOpacity = "0.82";
    floatingPlanes.push({
      d: `M ${pt(16, W * 0.94)} C ${pt(78, W * 1.00)} ${pt(126, W * 0.70)} ${pt(farU, W * 0.34)} L ${pt(farU, W * 0.08)} C ${pt(118, W * 0.40)} ${pt(72, W * 0.64)} ${pt(16, W * 0.58)} Z`,
      fill: "url(#soundboardGrad)", opacity: "0.82", stroke: accent, sw: "1.15"
    });
  } else {
    // arabesque — CRESCENTE CALIGRÁFICO FLUTUANTE + ANÉIS DE ASTROLÁBIO ABERTOS (ZERO BOJO!)
    primarySculptD = [
      `M ${pt(6, -(W * 0.88))}`,
      `C ${pt(56, -(W * 1.04))} ${pt(118, -(W * 0.78))} ${pt(farU, -(W * 0.24))}`,
      `C ${pt(112, -(W * 0.46))} ${pt(64, -(W * 0.56))} ${pt(18, -(W * 0.36))}`,
      `C ${pt(10, -(W * 0.56))} ${pt(6, -(W * 0.72))} ${pt(6, -(W * 0.88))} Z`
    ].join(" ");
    primaryOpacity = "0.86";
    floatingPlanes.push({
      d: `M ${pt(22, W * 0.86)} C ${pt(68, W * 1.02)} ${pt(122, W * 0.84)} ${pt(farU, W * 0.36)} C ${pt(114, W * 0.54)} ${pt(70, W * 0.58)} ${pt(30, W * 0.38)} C ${pt(24, W * 0.56)} ${pt(22, W * 0.72)} ${pt(22, W * 0.86)} Z`,
      fill: "url(#artGlassPlaneB)", opacity: "0.82", stroke: accent, sw: "1.1"
    });
    const [ax, ay] = xy(rosetteU, 0);
    graphicLines.push(el("circle", {
      cx: f1(ax), cy: f1(ay), r: f1(W * 0.68),
      fill: "none", stroke: accent, "stroke-width": "0.95", "stroke-opacity": "0.42", "stroke-dasharray": "5,4"
    }));
  }

  const sbGroup = el("g", {
    class: "oud-soundboard-group",
    "data-artistic-form": formId,
    mask: `url(#${maskId})`
  });

  // Plano escultórico principal (.oud-soundboard-body preserva gradiente das Escolas de Luthieria)
  sbGroup.appendChild(el("path", {
    class: "oud-soundboard-body",
    d: primarySculptD,
    fill: "url(#soundboardGrad)",
    "fill-opacity": primaryOpacity,
    stroke: isBlueprintSurface ? accent : "url(#goldBezelGrad)",
    "stroke-width": "1.25",
    "stroke-opacity": "0.82"
  }));

  if (isBlueprintSurface) {
    sbGroup.appendChild(el("path", {
      d: primarySculptD,
      fill: "url(#blueprintGrid)",
      opacity: "0.65",
      "pointer-events": "none"
    }));
  } else if (!isDigitalSurface && (formId === "egyptian" || formId === "african" || formId === "iznik")) {
    // Pátina orgânica muito sutil apenas nas escolas táteis (zero textura pesada de madeira!)
    sbGroup.appendChild(el("path", {
      d: primarySculptD,
      fill: "#8c5726",
      filter: "url(#woodGrainSpruce)",
      opacity: "0.18",
      "pointer-events": "none"
    }));
  }

  // Planos flutuantes complementares separados por espaço negativo
  floatingPlanes.forEach((p) => {
    sbGroup.appendChild(el("path", {
      d: p.d,
      fill: p.fill,
      "fill-opacity": p.opacity || "0.78",
      stroke: p.stroke || "none",
      "stroke-width": p.sw || "0",
      "stroke-opacity": "0.72",
      "pointer-events": "none"
    }));
  });

  graphicLines.forEach((n) => {
    n.setAttribute("pointer-events", "none");
    sbGroup.appendChild(n);
  });

  svg.appendChild(sbGroup);
}

// =============================================================================
// 3. 10 ESCULTURAS ACÚSTICAS FOCAIS ABSTRATAS (INTERATIVAS NO CENTRO DO TAMPO)
// =============================================================================

/**
 * @param {SVGElement} svg
 * @param {{
 *   formId: string,
 *   isVert: boolean,
 *   dir: number,
 *   axisOrigin: number,
 *   farAxis: number,
 *   centerPerp: number,
 *   focalX: number,
 *   focalY: number,
 *   focalRadius: number,
 *   maxHalfPerp: number,
 *   palette: any,
 *   onRosetteClick?: () => void
 * }} cfg
 */
export function renderArtisticAcousticFocal(svg, cfg) {
  const {
    formId,
    isVert,
    dir,
    axisOrigin,
    farAxis,
    centerPerp,
    focalX,
    focalY,
    focalRadius,
    maxHalfPerp,
    palette,
    onRosetteClick
  } = cfg;

  const frame = { isVert, dir, axisOrigin, centerPerp };
  const farU = Math.abs(farAxis - axisOrigin);
  const fU = isVert ? (focalY - axisOrigin) : Math.abs(focalX - axisOrigin);
  const W = maxHalfPerp;
  const R = focalRadius;
  const accent = palette.rosetteRing || "#d4a84f";
  const inlay = palette.sadaf || palette.inlayStripe || "#f4e8d1";

  /** @param {number} u @param {number} v */
  const pt = (u, v) => {
    const [x, y] = mapBodyPt(frame, u, v);
    return `${f1(x)},${f1(y)}`;
  };
  /** @param {number} u @param {number} v */
  const xy = (u, v) => mapBodyPt(frame, u, v);

  const g = el("g", {
    class: "oud-shamsiyya-rosette oud-acoustic-artwork",
    "data-rosette-role": "main",
    "data-artistic-form": formId,
    "data-aperture-style": formId,
    "data-cx": f1(focalX),
    "data-cy": f1(focalY),
    "data-r": f1(R)
  });

  if (onRosetteClick) {
    g.style.cursor = "pointer";
    g.addEventListener("click", (ev) => {
      ev.stopPropagation();
      onRosetteClick();
    });
  }

  if (formId === "arabesque") {
    const [ex, ey] = xy(fU - 6, 7);
    g.appendChild(el("circle", {
      cx: f1(focalX), cy: f1(focalY), r: f1(R * 1.08),
      fill: "url(#artApertureCavity)", stroke: "url(#goldBezelGrad)", "stroke-width": "1.5"
    }));
    g.appendChild(el("circle", {
      cx: f1(ex), cy: f1(ey), r: f1(R * 0.70),
      fill: "none", stroke: inlay, "stroke-width": "1.05", "stroke-opacity": "0.78"
    }));
    g.appendChild(el("polygon", {
      points: starPoints(focalX, focalY, 8, R * 0.90, R * 0.40),
      fill: accent, "fill-opacity": "0.14", stroke: accent, "stroke-width": "0.95"
    }));
  } else if (formId === "iznik") {
    g.appendChild(el("path", {
      d: `M ${pt(fU - 28, 0)} C ${pt(fU - 14, -30)} ${pt(fU + 20, -34)} ${pt(fU + 32, 0)} C ${pt(fU + 20, 34)} ${pt(fU - 14, 30)} ${pt(fU - 28, 0)} Z`,
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.4"
    }));
    g.appendChild(el("path", {
      d: `M ${pt(fU - 14, 0)} Q ${pt(fU + 4, -15)} ${pt(fU + 18, 0)} Q ${pt(fU + 4, 15)} ${pt(fU - 14, 0)} Z`,
      fill: accent, "fill-opacity": "0.26", stroke: inlay, "stroke-width": "0.9"
    }));
  } else if (formId === "mesopotamia") {
    [0, 1, 2].forEach((tier) => {
      const uA = fU - 26 + tier * 11;
      const uB = fU + 34 - tier * 7;
      const spanV = 44 - tier * 10;
      g.appendChild(el("path", {
        d: `M ${pt(uA, -spanV)} C ${pt(uA - 10, -(spanV * 0.45))} ${pt(uA - 10, spanV * 0.45)} ${pt(uA, spanV)} L ${pt(uB, spanV * 0.72)} C ${pt(uB + 12, spanV * 0.30)} ${pt(uB + 12, -(spanV * 0.30))} ${pt(uB, -(spanV * 0.72))} Z`,
        fill: tier === 0 ? "url(#artApertureCavity)" : "none",
        stroke: tier % 2 === 0 ? accent : inlay,
        "stroke-width": tier === 0 ? "1.4" : "0.95"
      }));
    });
  } else if (formId === "artdeco") {
    g.appendChild(el("path", {
      d: `M ${pt(fU - 28, -52)} C ${pt(fU + 22, -56)} ${pt(fU + 42, -24)} ${pt(fU + 42, 0)} C ${pt(fU + 42, 24)} ${pt(fU + 22, 56)} ${pt(fU - 28, 52)} C ${pt(fU - 12, 22)} ${pt(fU - 12, -22)} ${pt(fU - 28, -52)} Z`,
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.45"
    }));
    [-36, -24, -12, 0, 12, 24, 36].forEach((vOff, idx) => {
      const reach = Math.sqrt(Math.max(120, 52 * 52 - vOff * vOff)) * 0.56;
      const [x1, y1] = xy(fU - reach * 0.48, vOff);
      const [x2, y2] = xy(fU + reach * 0.86, vOff);
      g.appendChild(el("line", {
        x1: f1(x1), y1: f1(y1), x2: f1(x2), y2: f1(y2),
        stroke: idx % 2 === 0 ? accent : inlay, "stroke-width": idx % 2 === 0 ? "1.6" : "0.9"
      }));
    });
  } else if (formId === "african") {
    g.appendChild(el("path", {
      d: `M ${pt(fU, -(W * 0.54))} C ${pt(fU + 28, -(W * 0.22))} ${pt(fU + 28, W * 0.22)} ${pt(fU, W * 0.54)} C ${pt(fU - 22, W * 0.22)} ${pt(fU - 22, -(W * 0.22))} ${pt(fU, -(W * 0.54))} Z`,
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.5"
    }));
    g.appendChild(el("path", {
      d: `M ${pt(fU + 2, -(W * 0.30))} C ${pt(fU + 14, -(W * 0.10))} ${pt(fU + 14, W * 0.10)} ${pt(fU + 2, W * 0.30)} C ${pt(fU - 10, W * 0.10)} ${pt(fU - 10, -(W * 0.10))} ${pt(fU + 2, -(W * 0.30))} Z`,
      fill: "none", stroke: inlay, "stroke-width": "1.1", "stroke-opacity": "0.80"
    }));
  } else if (formId === "egyptian") {
    g.appendChild(el("circle", {
      cx: f1(focalX), cy: f1(focalY), r: f1(R * 0.94),
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.75"
    }));
    g.appendChild(el("circle", {
      cx: f1(focalX), cy: f1(focalY), r: f1(R * 0.56),
      fill: accent, "fill-opacity": "0.28", stroke: inlay, "stroke-width": "1.05"
    }));
  } else if (formId === "artnouveau") {
    g.appendChild(el("path", {
      d: `M ${pt(fU - 24, -18)} C ${pt(fU - 10, -54)} ${pt(fU + 36, -40)} ${pt(fU + 30, 8)} C ${pt(fU + 24, 46)} ${pt(fU - 18, 42)} ${pt(fU - 24, -18)} Z`,
      fill: "url(#artApertureCavity)", stroke: "url(#goldBezelGrad)", "stroke-width": "1.45"
    }));
    g.appendChild(el("path", {
      d: `M ${pt(24, -(W * 0.62))} C ${pt(58, -(W * 0.42))} ${pt(fU + 10, -14)} ${pt(fU + 14, 24)} S ${pt(88, W * 0.72)} ${pt(34, W * 0.66)}`,
      fill: "none", stroke: accent, "stroke-width": "1.35", "stroke-opacity": "0.72"
    }));
  } else if (formId === "vanguarda") {
    const [sx, sy] = xy(fU + 6, -12);
    g.appendChild(el("path", {
      d: `M ${pt(fU - 18, -54)} C ${pt(fU + 38, -52)} ${pt(fU + 38, 22)} ${pt(fU - 12, 32)} Z`,
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.45"
    }));
    g.appendChild(el("path", {
      d: `M ${pt(fU - 28, -4)} L ${pt(fU + 22, -34)} L ${pt(fU + 26, 22)} L ${pt(fU - 22, 46)} Z`,
      fill: accent, "fill-opacity": "0.18", stroke: accent, "stroke-width": "1.05"
    }));
    g.appendChild(el("circle", { cx: f1(sx), cy: f1(sy), r: "4.5", fill: inlay, opacity: "0.86" }));
  } else if (formId === "ukiyoe") {
    g.appendChild(el("path", {
      d: `M ${pt(fU - 14, -62)} C ${pt(fU + 32, -50)} ${pt(fU + 34, 8)} ${pt(fU - 12, 22)} C ${pt(fU + 12, 0)} ${pt(fU + 10, -38)} ${pt(fU - 14, -62)} Z`,
      fill: "url(#artApertureCavity)", stroke: "#eab949", "stroke-width": "1.45"
    }));
    g.appendChild(el("path", {
      d: `M ${pt(fU + 22, W * 0.44)} C ${pt(fU - 14, W * 0.54)} ${pt(fU - 14, W * 0.80)} ${pt(fU + 24, W * 0.84)} C ${pt(fU + 4, W * 0.72)} ${pt(fU + 4, W * 0.56)} ${pt(fU + 22, W * 0.44)} Z`,
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.15"
    }));
  } else if (formId === "safavid") {
    // Roseta Shamsa safávida de 12 lóbulos com estrela interna turquesa
    g.appendChild(el("polygon", {
      points: starPoints(focalX, focalY, 12, R * 1.16, R * 0.86),
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.5"
    }));
    g.appendChild(el("polygon", {
      points: starPoints(focalX, focalY, 12, R * 0.72, R * 0.44, Math.PI / 12),
      fill: "none", stroke: inlay, "stroke-width": "1.05", "stroke-opacity": "0.82"
    }));
    g.appendChild(el("circle", {
      cx: f1(focalX), cy: f1(focalY), r: f1(R * 0.34),
      fill: "none", stroke: accent, "stroke-width": "0.95"
    }));
  } else if (formId === "khatam") {
    // Estrela Girih de 16 pontas em marchetaria Sadaf
    g.appendChild(el("polygon", {
      points: starPoints(focalX, focalY, 16, R * 1.18, R * 0.82),
      fill: "url(#artApertureCavity)", stroke: inlay, "stroke-width": "1.35"
    }));
    g.appendChild(el("polygon", {
      points: starPoints(focalX, focalY, 8, R * 0.78, R * 0.46),
      fill: "none", stroke: accent, "stroke-width": "1.15"
    }));
    g.appendChild(el("polygon", {
      points: starPoints(focalX, focalY, 8, R * 0.78, R * 0.46, Math.PI / 8),
      fill: "none", stroke: inlay, "stroke-width": "0.9", "stroke-opacity": "0.75"
    }));
  } else if (formId === "baroque") {
    // Renda acústica barroca concêntrica em filigrana de alaúde
    g.appendChild(el("circle", {
      cx: f1(focalX), cy: f1(focalY), r: f1(R * 1.14),
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.65"
    }));
    g.appendChild(el("circle", {
      cx: f1(focalX), cy: f1(focalY), r: f1(R * 0.92),
      fill: "none", stroke: inlay, "stroke-width": "1.0", "stroke-dasharray": "4,3"
    }));
    g.appendChild(el("polygon", {
      points: starPoints(focalX, focalY, 6, R * 0.78, R * 0.36),
      fill: "none", stroke: accent, "stroke-width": "1.1"
    }));
    g.appendChild(el("polygon", {
      points: starPoints(focalX, focalY, 6, R * 0.78, R * 0.36, Math.PI / 6),
      fill: "none", stroke: inlay, "stroke-width": "0.9", "stroke-opacity": "0.78"
    }));
  } else if (formId === "zellij") {
    // Estrela octogonal Rub el Hizb de mosaico Zellij
    const sq = R * 1.44;
    const hq = sq * 0.5;
    g.appendChild(el("rect", {
      x: f1(focalX - hq), y: f1(focalY - hq), width: f1(sq), height: f1(sq), rx: "2.5",
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.45"
    }));
    g.appendChild(el("rect", {
      x: f1(focalX - hq), y: f1(focalY - hq), width: f1(sq), height: f1(sq), rx: "2.5",
      transform: `rotate(45 ${f1(focalX)} ${f1(focalY)})`,
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.45"
    }));
    g.appendChild(el("polygon", {
      points: starPoints(focalX, focalY, 8, R * 0.62, R * 0.38),
      fill: "none", stroke: inlay, "stroke-width": "1.05"
    }));
  } else if (formId === "tezhip") {
    // Roseta em Tulipa Lale otomana + halo caligráfico Rumi
    g.appendChild(el("circle", {
      cx: f1(focalX), cy: f1(focalY), r: f1(R * 1.12),
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.45"
    }));
    g.appendChild(el("path", {
      d: `M ${pt(fU - R * 0.82, 0)} C ${pt(fU - R * 0.24, -R * 0.92)} ${pt(fU + R * 0.54, -R * 0.76)} ${pt(fU + R * 0.88, 0)} C ${pt(fU + R * 0.54, R * 0.76)} ${pt(fU - R * 0.24, R * 0.92)} ${pt(fU - R * 0.82, 0)} Z`,
      fill: "none", stroke: inlay, "stroke-width": "1.3"
    }));
    g.appendChild(el("path", {
      d: `M ${pt(fU - R * 0.46, 0)} Q ${pt(fU + R * 0.10, -R * 0.48)} ${pt(fU + R * 0.62, 0)} Q ${pt(fU + R * 0.10, R * 0.48)} ${pt(fU - R * 0.46, 0)} Z`,
      fill: accent, "fill-opacity": "0.22", stroke: accent, "stroke-width": "1.05"
    }));
  } else if (formId === "kufic") {
    // Labirinto Kufic quadrado em espiral ortogonal
    const s1 = R * 1.88;
    const s2 = R * 1.32;
    const s3 = R * 0.76;
    g.appendChild(el("rect", {
      x: f1(focalX - s1 * 0.5), y: f1(focalY - s1 * 0.5), width: f1(s1), height: f1(s1), rx: "2",
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.55"
    }));
    g.appendChild(el("rect", {
      x: f1(focalX - s2 * 0.5), y: f1(focalY - s2 * 0.5), width: f1(s2), height: f1(s2), rx: "1.2",
      fill: "none", stroke: inlay, "stroke-width": "1.2"
    }));
    g.appendChild(el("rect", {
      x: f1(focalX - s3 * 0.5), y: f1(focalY - s3 * 0.5), width: f1(s3), height: f1(s3), rx: "1",
      fill: "none", stroke: accent, "stroke-width": "1.1"
    }));
  } else {
    const [cx1, cy1] = xy(fU + 6, -16);
    g.appendChild(el("circle", {
      cx: f1(cx1), cy: f1(cy1), r: f1(R * 0.90),
      fill: "url(#artApertureCavity)", stroke: accent, "stroke-width": "1.45"
    }));
    g.appendChild(el("path", {
      d: `M ${pt(fU - 16, -8)} L ${pt(fU - 3, -8)} L ${pt(fU - 3, W * 0.74)} L ${pt(fU - 16, W * 0.74)} Z`,
      fill: "url(#artApertureCavity)", stroke: inlay, "stroke-width": "1.05"
    }));
  }

  g.appendChild(el("circle", {
    class: "oud-rosette-core",
    cx: f1(focalX), cy: f1(focalY), r: "4.5",
    fill: "url(#rosetteCoreGlow)",
    opacity: "0.72",
    "pointer-events": "none"
  }));

  svg.appendChild(g);
}

// =============================================================================
// 4. BRAÇO ESTILIZADO — FILETES REFINADOS & DISSOLUÇÃO SUAVE EM 10q
// =============================================================================

/**
 * @param {SVGElement} svg
 * @param {{
 *   formId: string,
 *   isVert: boolean,
 *   dir: number,
 *   nutAxis: number,
 *   endAxis: number,
 *   nutPerpA: number,
 *   nutPerpB: number,
 *   endPerpA: number,
 *   endPerpB: number,
 *   centerPerp: number,
 *   palette: any
 * }} cfg
 */
export function renderArtisticNeckDress(svg, cfg) {
  const {
    formId,
    isVert,
    dir,
    nutAxis,
    endAxis,
    nutPerpA,
    nutPerpB,
    endPerpA,
    endPerpB,
    centerPerp,
    palette
  } = cfg;

  const g = el("g", {
    class: "oud-neck-artistic-dress",
    "data-artistic-form": formId,
    "pointer-events": "none"
  });

  const accent = palette.rosetteRing || "#d4a84f";
  const inlay = palette.inlayStripe || palette.sadaf || "#efe6d4";
  const d = isVert ? 1 : dir;
  const axLen = Math.abs(endAxis - nutAxis);
  const endHalf = Math.abs(endPerpB - endPerpA) * 0.5;
  /** @param {number} ax @param {number} pr */
  const pt = (ax, pr) => (isVert ? `${f1(pr)},${f1(ax)}` : `${f1(ax)},${f1(pr)}`);

  const inset = 3.0;
  const a1 = nutPerpA + inset;
  const a2 = endPerpA + inset;
  const b1 = nutPerpB - inset;
  const b2 = endPerpB - inset;
  const midAx = nutAxis + d * (axLen * 0.52);

  if (formId === "artnouveau" || formId === "vanguarda" || formId === "ukiyoe" || formId === "bauhaus" || formId === "tezhip" || formId === "baroque") {
    g.appendChild(el("path", {
      d: `M ${pt(nutAxis, a1)} Q ${pt(midAx, (a1 + a2) * 0.5 - 2.2)} ${pt(endAxis, a2)}`,
      fill: "none", stroke: accent, "stroke-width": "1.25", opacity: "0.68"
    }));
    g.appendChild(el("path", {
      d: `M ${pt(nutAxis, b1)} Q ${pt(midAx, (b1 + b2) * 0.5 + 1.0)} ${pt(endAxis, b2)}`,
      fill: "none", stroke: inlay, "stroke-width": "0.80", opacity: "0.42"
    }));
  } else {
    g.appendChild(el("path", {
      d: `M ${pt(nutAxis, a1)} L ${pt(endAxis, a2)} M ${pt(nutAxis, b1)} L ${pt(endAxis, b2)}`,
      fill: "none", stroke: inlay, "stroke-width": "0.90", opacity: "0.44"
    }));
  }

  // Dissolução líquida do espelho em 10q dentro do espaço aberto da escultura
  const waveOut = 24;
  const asym = (formId === "vanguarda" || formId === "artnouveau" || formId === "ukiyoe" || formId === "bauhaus") ? 12 : 0;
  const dissolveD = [
    `M ${pt(endAxis - d * 2, endPerpA)}`,
    `C ${pt(endAxis + d * (waveOut + asym), centerPerp - endHalf * 0.54)} ${pt(endAxis + d * (waveOut * 0.25), centerPerp + endHalf * 0.16)} ${pt(endAxis + d * (waveOut * 0.65), endPerpB)}`,
    `L ${pt(endAxis - d * 2, endPerpB)} Z`
  ].join(" ");

  g.appendChild(el("path", {
    d: dissolveD,
    fill: isVert ? "url(#artNeckDissolveV)" : "url(#artNeckDissolveH)",
    opacity: "0.72"
  }));

  svg.appendChild(g);
}

// =============================================================================
// 5. EXPORTS DE COMPATIBILIDADE (mantém pegboxRenderer.js 100% íntegro)
// =============================================================================

export function evalArtisticCheekHalfW(nutHalfW, t) {
  return Math.max(28, nutHalfW * (1 - 0.55 * Math.max(0, Math.min(1, t))));
}

export function evalArtisticStringConvergePerp(openPerp) {
  return openPerp;
}

export function appendArtisticPegSpindle(parent, cfg) {
  appendArtisticStringSocket(parent, {
    anchorX: cfg.isVert ? cfg.coilPerp : cfg.pegAxis,
    anchorY: cfg.isVert ? cfg.pegAxis : cfg.coilPerp,
    nodeX: cfg.isVert ? cfg.cheekPerp : cfg.pegAxis,
    nodeY: cfg.isVert ? cfg.pegAxis : cfg.cheekPerp,
    pegStyle: cfg.pegStyle,
    isWoundBass: cfg.isWoundBass
  });
}

export function getSculptedArtisticPegSpec() {
  return {
    neckD: "M -4,2 L -3,-14 L 3,-14 L 4,2 Z",
    collarY: -14,
    collarRx: 4.5,
    outerD: "M -4,-14 C -12,-20 -12,-44 0,-50 C 12,-44 12,-20 4,-14 Z",
    innerD: "M -2,-18 C -8,-22 -8,-40 0,-44 C 8,-40 8,-22 2,-18 Z",
    veinD: "M -9,-26 C -10,-34 -8,-42 -2,-46",
    centroidDist: 32,
    gemY: -46
  };
}
