// @ts-check
/**
 * physicsLabView.js — Painel Compacto de Física Sonora do Oud Visualizer (Fase 3 · Onda 3B)
 * Consome soundPhysicsEngine.js (SSOT sayr-core): Série Harmônica 1–16, Tonnetz 5-Limit e Curva Plomp–Levelt.
 * 100% DOM API / SVG (zero innerHTML, zero emojis, CSP 'self').
 */
import {
  computeHarmonicSeries,
  buildJustTonnetzLattice,
  computePlompLeveltCurve
} from "../core/soundPhysicsEngine.js";

const SVG_NS = "http://www.w3.org/2000/svg";

const PHYS_COPY = Object.freeze({
  pt: {
    tabHarm: "Série 1–16",
    tabTonnetz: "Tonnetz 5-Limit",
    tabPlomp: "Plomp–Levelt",
    hintHarm: "Clique em qualquer parcial (1H–16H) para ouvir sua frequência pura no Oud e comparar o desvio em cents.",
    hintTonnetz: "Eixo horizontal: quintas justas (3:2). Eixo vertical: terças maiores puras (5:4). Clique para ouvir.",
    hintPlomp: "Vales baixos indicam máxima consonância (5:4, 4:3, 3:2); linhas tracejadas mostram os graus do Maqam ativo."
  },
  en: {
    tabHarm: "Series 1–16",
    tabTonnetz: "5-Limit Tonnetz",
    tabPlomp: "Plomp–Levelt",
    hintHarm: "Click any partial (1H–16H) to audition its pure frequency on the Oud and inspect its cents offset.",
    hintTonnetz: "Horizontal axis: pure fifths (3:2). Vertical axis: pure major thirds (5:4). Click any node to listen.",
    hintPlomp: "Lower valleys indicate stronger consonance (5:4, 4:3, 3:2); dashed lines mark active Maqam degrees."
  },
  es: {
    tabHarm: "Serie 1–16",
    tabTonnetz: "Tonnetz 5-Limit",
    tabPlomp: "Plomp–Levelt",
    hintHarm: "Haz clic en cualquier parcial (1H–16H) para escuchar su frecuencia pura y comparar el desvío en cents.",
    hintTonnetz: "Eje horizontal: quintas justas (3:2). Eje vertical: terceras mayores puras (5:4). Haz clic para oír.",
    hintPlomp: "Los valles bajos indican máxima consonancia (5:4, 4:3, 3:2); las líneas punteadas marcan el Maqam activo."
  },
  fr: {
    tabHarm: "Série 1–16",
    tabTonnetz: "Tonnetz 5-Limit",
    tabPlomp: "Plomp–Levelt",
    hintHarm: "Cliquez sur un partiel (1H–16H) pour écouter sa fréquence pure et comparer l'écart en cents.",
    hintTonnetz: "Axe horizontal : quintes pures (3:2). Axe vertical : tierces majeures pures (5:4). Cliquez pour écouter.",
    hintPlomp: "Les creux indiquent la consonance maximale (5:4, 4:3, 3:2) ; les pointillés marquent les degrés du Maqam."
  },
  ar: {
    tabHarm: "السلسلة 1–16",
    tabTonnetz: "شبكة تونيتز 5-Limit",
    tabPlomp: "بلومب–ليفلت",
    hintHarm: "انقر على أي توافقية (1H–16H) للاستماع إلى ترددها النقي ومقارنة الانحراف بالسنت.",
    hintTonnetz: "المحور الأفقي: خامسات نقية (3:2). المحور العمودي: ثالثات كبيرة نقية (5:4). انقر للاستماع.",
    hintPlomp: "القيعان المنخفضة تشير إلى أعلى انسجام (5:4، 4:3، 3:2)؛ الخطوط المتقطعة تُظهر درجات المقام النشط."
  },
  tr: {
    tabHarm: "Seri 1–16",
    tabTonnetz: "5-Limit Tonnetz",
    tabPlomp: "Plomp–Levelt",
    hintHarm: "Saf frekansını dinlemek ve sent sapmasını görmek için herhangi bir armoniğe (1H–16H) tıklayın.",
    hintTonnetz: "Yatay eksen: tam beşliler (3:2). Dikey eksen: saf büyük üçlüler (5:4). Dinlemek için tıklayın.",
    hintPlomp: "Alçak vadiler en yüksek uyumu (5:4, 4:3, 3:2) gösterir; kesikli çizgiler etkin Makam dereceleridir."
  }
});

function mkEl(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}

function mkSvg(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

/**
 * @param {HTMLElement | null} host
 * @param {{
 *   getLang?: () => string,
 *   getBaseHz?: () => number,
 *   getA4Hz?: () => number,
 *   getRootPc?: () => number,
 *   getScaleCents?: () => number[],
 *   onPlayFreq?: (freqHz: number, label: string) => void
 * }} deps
 */
export function createPhysicsLabView(host, deps = {}) {
  if (!host) return { render() {} };
  let activeSubTab = "harmonics";

  function getCopy() {
    const lg = String(deps.getLang?.() || "pt").slice(0, 2).toLowerCase();
    return PHYS_COPY[/** @type {keyof typeof PHYS_COPY} */ (lg)] || PHYS_COPY.pt;
  }

  function renderHarmonics(body, baseHz, a4Hz, copy) {
    const f0 = baseHz > 220 ? baseHz / 2 : baseHz;
    const series = computeHarmonicSeries({ baseHz: f0, count: 16, a4Hz });
    const grid = mkEl("div", "sayr-phys-harm-grid");
    for (const h of series) {
      const btn = mkEl("button", "sayr-phys-harm-btn" + (h.isMicrotonal ? " is-micro" : ""));
      btn.type = "button";
      btn.title = h.hint + " (" + h.freqHz.toFixed(1) + " Hz)";
      const barWrap = mkEl("div", "sayr-phys-bar-wrap");
      const bar = mkEl("div", "sayr-phys-bar");
      bar.style.height = Math.max(12, Math.round(h.amplitude * 100)) + "%";
      barWrap.append(bar);
      const sign = h.centsFrom12Tet >= 0 ? "+" : "";
      btn.append(
        barWrap,
        mkEl("strong", "", h.n + "H"),
        mkEl("span", "sayr-phys-note", h.noteLabel),
        mkEl("small", "", sign + h.centsFrom12Tet.toFixed(0) + "¢")
      );
      btn.addEventListener("click", () => deps.onPlayFreq?.(h.freqHz, h.n + "H · " + h.noteLabel));
      grid.append(btn);
    }
    body.replaceChildren(grid, mkEl("p", "sayr-phys-hint", copy.hintHarm));
  }

  function renderTonnetz(body, baseHz, rootPc, copy) {
    const lattice = buildJustTonnetzLattice({ baseHz, rootPc, cols: 5, rows: 3 });
    const grid = mkEl("div", "sayr-phys-tonnetz-grid");
    for (const node of lattice.nodes) {
      const btn = mkEl("button", "sayr-phys-tonnetz-node" + (node.isOrigin ? " is-origin" : ""));
      btn.type = "button";
      const sign = node.deltaFrom12Tet >= 0 ? "+" : "";
      btn.title = node.noteName + " (" + node.freqHz.toFixed(1) + " Hz · " + sign + node.deltaFrom12Tet.toFixed(1) + "¢)";
      btn.append(mkEl("strong", "", node.noteName), mkEl("small", "", sign + node.deltaFrom12Tet.toFixed(0) + "¢"));
      btn.addEventListener("click", () => deps.onPlayFreq?.(node.freqHz, "Tonnetz " + node.noteName));
      grid.append(btn);
    }
    body.replaceChildren(grid, mkEl("p", "sayr-phys-hint", copy.hintTonnetz));
  }

  function renderPlompLevelt(body, baseHz, copy) {
    const curve = computePlompLeveltCurve({ baseHz, stepCents: 15, partials: 6 });
    const scaleCents = deps.getScaleCents?.() || [];
    const w = 360;
    const h = 124;
    const padX = 16;
    const padY = 14;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2 - 14;
    const svg = mkSvg("svg", {
      viewBox: "0 0 " + w + " " + h,
      class: "sayr-phys-plomp-svg",
      role: "img",
      "aria-label": "Plomp-Levelt Sensory Roughness Curve (0 to 1200 cents)"
    });
    svg.append(mkSvg("line", {
      x1: padX,
      y1: padY + innerH,
      x2: padX + innerW,
      y2: padY + innerH,
      stroke: "currentColor",
      "stroke-opacity": "0.22",
      "stroke-width": "1"
    }));
    for (const c of scaleCents) {
      const x = padX + (Math.max(0, Math.min(1200, Number(c) || 0)) / 1200) * innerW;
      svg.append(mkSvg("line", {
        x1: x.toFixed(1),
        y1: padY,
        x2: x.toFixed(1),
        y2: padY + innerH,
        stroke: "var(--accent-gold, #d4a654)",
        "stroke-opacity": "0.42",
        "stroke-dasharray": "2 2",
        "stroke-width": "1"
      }));
    }
    const pts = curve.points
      .map((p) => (padX + (p.cents / 1200) * innerW).toFixed(1) + "," + (padY + innerH - p.roughness * innerH).toFixed(1))
      .join(" ");
    svg.append(mkSvg("polyline", {
      points: pts,
      fill: "none",
      stroke: "var(--accent-gold, #d4a654)",
      "stroke-width": "2",
      "stroke-linejoin": "round"
    }));
    for (const v of curve.valleys) {
      const lbl = mkSvg("text", {
        x: (padX + (v.cents / 1200) * innerW).toFixed(1),
        y: h - 3,
        "text-anchor": "middle",
        fill: "currentColor",
        "fill-opacity": "0.78",
        "font-size": "9"
      });
      lbl.textContent = v.label;
      svg.append(lbl);
    }
    body.replaceChildren(svg, mkEl("p", "sayr-phys-hint", copy.hintPlomp));
  }

  function render() {
    const copy = getCopy();
    const baseHz = Number(deps.getBaseHz?.()) || 261.6256;
    const a4Hz = Number(deps.getA4Hz?.()) || 440;
    const rootPc = Number(deps.getRootPc?.()) || 0;
    const tabs = mkEl("div", "sayr-phys-tabs");
    tabs.setAttribute("role", "tablist");
    for (const d of [
      { id: "harmonics", label: copy.tabHarm },
      { id: "tonnetz", label: copy.tabTonnetz },
      { id: "plomp", label: copy.tabPlomp }
    ]) {
      const b = mkEl("button", "sa-mini-chip sayr-phys-tab" + (activeSubTab === d.id ? " is-active" : ""), d.label);
      b.type = "button";
      b.dataset.physTab = d.id;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(activeSubTab === d.id));
      b.addEventListener("click", () => {
        activeSubTab = d.id;
        render();
      });
      tabs.append(b);
    }
    const body = mkEl("div", "sayr-phys-body");
    if (activeSubTab === "harmonics") renderHarmonics(body, baseHz, a4Hz, copy);
    else if (activeSubTab === "tonnetz") renderTonnetz(body, baseHz, rootPc, copy);
    else renderPlompLevelt(body, baseHz, copy);
    host.replaceChildren(tabs, body);
  }

  render();
  return { render };
}
