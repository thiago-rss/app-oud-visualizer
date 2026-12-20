// @ts-check
/**
 * themePickerController.js — Galeria Unificada de 16 Temas WCAG AA/AAA × 16 Motivos × 4 Arquiteturas
 * Alinhada visualmente ao Sayr FretLab e ao Sayr Melograph (Sayr Audio Labs).
 */
import {
  ARCHITECTURES,
  STUDIO_THEMES,
  loadSavedThemePalette,
  saveThemePalette,
  applyStudioThemeToDom,
  normalizeShapeId
} from "../core/themes.js";
import { showToast } from "./toastView.js";
import { t } from "../core/i18n.js";
import { getVisualPrefsFromHash } from "../core/urlState.js";

import { setSafeHtml } from '../core/safeDom.js';
const SHAPE_STORAGE_KEY = "sayr_arch_shape_v1";

function loadSavedShapeOverride() {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return normalizeShapeId(window.localStorage.getItem(SHAPE_STORAGE_KEY));
    }
  } catch {}
  return null;
}

function saveShapeOverride(shapeId) {
  const norm = normalizeShapeId(shapeId);
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      if (norm) window.localStorage.setItem(SHAPE_STORAGE_KEY, norm);
      else window.localStorage.removeItem(SHAPE_STORAGE_KEY);
    }
  } catch {}
  return norm;
}

function getMotifBodyMarkup(motifId) {
  let body = "";
  switch (motifId) {
    case "cairo_shamsa":
      body = '<circle cx="60" cy="60" r="46"/><polygon points="60,10 71,42 104,36 81,60 104,84 71,78 60,110 49,78 16,84 39,60 16,36 49,42"/><circle cx="60" cy="60" r="14"/>';
      break;
    case "istanbul_tulip":
      body = '<ellipse cx="60" cy="60" rx="34" ry="48"/><path d="M60 18 C78 40 78 80 60 102 C42 80 42 40 60 18 Z"/><polygon points="60,38 78,60 60,82 42,60"/>';
      break;
    case "baghdad_astrolabe":
      body = '<circle cx="60" cy="60" r="48"/><circle cx="60" cy="60" r="38" stroke-dasharray="4 4"/><circle cx="66" cy="54" r="24"/><line x1="16" y1="84" x2="104" y2="36"/>';
      break;
    case "isfahan_girih":
      body = '<circle cx="60" cy="60" r="48"/><rect x="28" y="28" width="64" height="64"/><rect x="28" y="28" width="64" height="64" transform="rotate(30 60 60)"/><rect x="28" y="28" width="64" height="64" transform="rotate(60 60 60)"/>';
      break;
    case "aleppo_hexagram":
      body = '<polygon points="60,12 102,84 18,84"/><polygon points="60,108 18,36 102,36"/><circle cx="60" cy="60" r="20"/>';
      break;
    case "chiaroscuro_aperture":
      body = '<circle cx="60" cy="60" r="48"/><circle cx="60" cy="60" r="32" stroke-dasharray="10 8"/><circle cx="60" cy="60" r="10"/><line x1="8" y1="60" x2="22" y2="60"/><line x1="98" y1="60" x2="112" y2="60"/>';
      break;
    case "samarqand_mosaic":
      body = '<polygon points="60,8 73,47 112,60 73,73 60,112 47,73 8,60 47,47"/><circle cx="60" cy="60" r="22"/><circle cx="60" cy="60" r="9"/>';
      break;
    case "fez_zellige":
      body = '<circle cx="60" cy="60" r="48"/><rect x="30" y="30" width="60" height="60"/><rect x="30" y="30" width="60" height="60" transform="rotate(45 60 60)"/><circle cx="60" cy="60" r="14"/>';
      break;
    case "tezhip_shamsa":
      body = '<circle cx="60" cy="60" r="44"/><polygon points="60,14 70,44 100,40 78,60 100,80 70,76 60,106 50,76 20,80 42,60 20,40 50,44"/><circle cx="60" cy="60" r="18" stroke-dasharray="3 4"/>';
      break;
    case "kufic_maze":
      body = '<rect x="16" y="16" width="88" height="88"/><rect x="30" y="30" width="60" height="60"/><rect x="44" y="44" width="32" height="32"/><line x1="60" y1="16" x2="60" y2="30"/><line x1="60" y1="90" x2="60" y2="104"/>';
      break;
    case "andalus_arch":
      body = '<rect x="20" y="16" width="80" height="88" rx="4"/><path d="M36 104 V62 A24 24 0 1 1 84 62 V104"/><circle cx="60" cy="54" r="10"/>';
      break;
    case "cordoba_ribs":
      body = '<circle cx="60" cy="60" r="46"/><line x1="27" y1="27" x2="93" y2="93"/><line x1="93" y1="27" x2="27" y2="93"/><line x1="60" y1="14" x2="60" y2="106"/><line x1="14" y1="60" x2="106" y2="60"/><circle cx="60" cy="60" r="18"/>';
      break;
    case "nile_lotus":
      body = '<circle cx="60" cy="60" r="46"/><path d="M60 16 Q82 60 60 104 Q38 60 60 16 Z"/><path d="M16 60 Q60 38 104 60 Q60 82 16 60 Z"/><circle cx="60" cy="60" r="10"/>';
      break;
    case "levant_ablaq":
      body = '<circle cx="60" cy="60" r="48"/><circle cx="60" cy="60" r="36" stroke-width="2.4" stroke-dasharray="12 10"/><polygon points="60,28 92,60 60,92 28,60"/>';
      break;
    case "bosphorus_compass":
      body = '<circle cx="60" cy="60" r="46"/><polygon points="60,12 71,49 108,60 71,71 60,108 49,71 12,60 49,49"/><circle cx="60" cy="60" r="12"/>';
      break;
    case "sadaf_octagram":
    default:
      body = '<circle cx="60" cy="60" r="47" stroke-dasharray="2.5 5.5"/><rect x="31" y="31" width="58" height="58"/><rect x="31" y="31" width="58" height="58" transform="rotate(45 60 60)"/><circle cx="60" cy="60" r="12"/>';
      break;
  }
  return body;
}

function getMotifBadgeSvg(motifId) {
  return `<svg viewBox="0 0 120 120" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${getMotifBodyMarkup(motifId)}</svg>`;
}

function syncBrandMedallion(theme) {
  if (typeof document === "undefined" || !theme) return;
  const med = document.getElementById("brand-medallion");
  if (!med) return;
  const motif = theme.motifId || "sadaf_octagram";
  if (med.dataset.renderedMotif === motif) return;
  med.dataset.renderedMotif = motif;
  med.setAttribute("viewBox", "0 0 120 120");
  setSafeHtml(med, '<circle cx="60" cy="60" r="56" fill="var(--bg-elevated, #211c17)" stroke="var(--accent, #dfb86c)" stroke-opacity="0.58" stroke-width="2.4"/>' +
    '<circle cx="60" cy="60" r="49" fill="none" stroke="var(--accent, #dfb86c)" stroke-opacity="0.24" stroke-width="1.2" stroke-dasharray="2.5 5"/>' +
    '<g transform="translate(14 14) scale(0.7667)" fill="none" stroke="var(--accent, #dfb86c)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
    getMotifBodyMarkup(motif) +
    "</g>");
}

const CYCLE_ICON_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';

/**
 * @param {{
 *   getState: () => any,
 *   onThemeSelected?: (palette: any) => void
 * }} deps
 */
export function createThemePickerController(deps) {
  const initialState = deps.getState?.() || {};
  const hashVisual = getVisualPrefsFromHash();
  let activeThemePalette = hashVisual?.themeId
    ? saveThemePalette(hashVisual.themeId)
    : loadSavedThemePalette(initialState.theme || "dark");
  let activeShapeOverride = hashVisual?.archId
    ? saveShapeOverride(hashVisual.archId)
    : loadSavedShapeOverride();
  if (initialState && typeof initialState === "object") {
    initialState.theme = activeThemePalette.mode;
  }
  applyStudioThemeToDom(activeThemePalette.id, activeShapeOverride);
  syncBrandMedallion(activeThemePalette);

  let isOpen = false;

  function getPaletteKey(th) {
    return th.oudPalette || th.id;
  }

  function syncMobileSheetChrome() {
    if (typeof document === "undefined") return;
    const headerEl = document.querySelector(".studio-header");
    const mainOpen = Boolean(document.getElementById("header-menu-popover")?.classList.contains("open"));
    const hubPop = document.getElementById("sa-studio-hub-popover");
    const hubOpen = Boolean(hubPop && !hubPop.hidden);
    if (headerEl) headerEl.classList.toggle("header-sheet-active", isOpen || mainOpen);
    const backdrop = document.getElementById("mobile-sheet-backdrop");
    if (backdrop) backdrop.classList.toggle("open", isOpen || mainOpen || hubOpen);
  }

  function setOpen(open) {
    isOpen = Boolean(open);
    if (isOpen && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("oud:close-mobile-sheets", { detail: { except: "theme-picker" } }));
    }
    if (typeof document === "undefined") return;
    const pop = document.getElementById("theme-picker-popover");
    const btn = document.getElementById("btn-theme-picker");
    if (pop) {
      pop.classList.toggle("open", isOpen);
      pop.setAttribute("aria-hidden", isOpen ? "false" : "true");
      if ("inert" in pop) /** @type {any} */ (pop).inert = !isOpen;
    }
    if (btn) {
      btn.classList.toggle("active-menu-btn", isOpen);
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }
    syncMobileSheetChrome();
  }

  function selectShape(shapeId) {
    activeShapeOverride = saveShapeOverride(shapeId);
    applyStudioThemeToDom(activeThemePalette.id, activeShapeOverride);
  syncBrandMedallion(activeThemePalette);
    renderMenu();
    const st = deps.getState?.() || {};
    const isPt = (st.lang || "pt") === "pt";
    const arch = ARCHITECTURES.find((a) => a.id === (activeShapeOverride || activeThemePalette.shape));
    if (arch) {
      showToast(isPt ? arch.labelPt : arch.labelEn, { type: "info", icon: "palette", durationMs: 1300 });
    }
  }

  function cycleNextPalette() {
    const idx = STUDIO_THEMES.findIndex((th) => th.id === activeThemePalette.id);
    const next = STUDIO_THEMES[(idx + 1) % STUDIO_THEMES.length];
    activeThemePalette = saveThemePalette(next.id);
    activeShapeOverride = saveShapeOverride(null);
    const st = deps.getState?.();
    if (st && typeof st === "object") st.theme = activeThemePalette.mode;
    applyStudioThemeToDom(activeThemePalette.id, null);
    syncBrandMedallion(activeThemePalette);
    renderMenu();
    deps.onThemeSelected?.(activeThemePalette);
    const isPt = (st?.lang || "pt") === "pt";
    showToast(isPt ? activeThemePalette.namePt : activeThemePalette.nameEn, { type: "info", icon: "palette", durationMs: 1400 });
  }

  function renderMenu() {
    if (typeof document === "undefined") return;
    const host = document.getElementById("theme-picker-list");
    if (!host) return;
    const st = deps.getState?.() || {};
    const lang = st.lang || "pt";
    const isPt = lang === "pt";
    const effectiveShape = activeShapeOverride || activeThemePalette.shape || "fluid";
    const activeKey = getPaletteKey(activeThemePalette);

    if (!host.dataset.galleryBound) {
      host.dataset.galleryBound = "1";
      host.addEventListener("click", (ev) => {
        const el = ev.target instanceof Element ? ev.target : null;
        if (!el) return;
        const shapeBtn = el.closest("[data-select-shape]");
        if (shapeBtn) {
          ev.stopPropagation();
          selectShape(shapeBtn.getAttribute("data-select-shape"));
          return;
        }
        const cycleBtn = el.closest("[data-cycle-theme]");
        if (cycleBtn) {
          ev.stopPropagation();
          cycleNextPalette();
        }
      });
    }

    if (host.dataset.renderedLang === lang && host.children.length > 0) {
      host.querySelectorAll("[data-select-palette]").forEach((btn) => {
        const isSel = btn.getAttribute("data-select-palette") === activeKey;
        btn.classList.toggle("is-active", isSel);
        btn.classList.toggle("selected", isSel);
        btn.setAttribute("aria-checked", isSel ? "true" : "false");
      });
      host.querySelectorAll("[data-select-shape]").forEach((btn) => {
        const isAct = btn.getAttribute("data-select-shape") === effectiveShape;
        btn.classList.toggle("is-active", isAct);
        btn.setAttribute("aria-pressed", isAct ? "true" : "false");
      });
      return;
    }

    host.dataset.renderedLang = lang;
    const darks = STUDIO_THEMES.filter((th) => th.mode === "dark");
    const lights = STUDIO_THEMES.filter((th) => th.mode === "light");

    const renderCard = (th) => {
      const palKey = getPaletteKey(th);
      const isSel = palKey === activeKey;
      const thName = isPt ? th.namePt : th.nameEn;
      const shortTitle = thName.split("·")[0].trim();
      const thSub = isPt ? (th.ornamentTagPt || th.subtitlePt) : (th.ornamentTagEn || th.subtitleEn);
      const swatches = th.swatches
        .slice(0, 4)
        .map((c) => `<span class="sayr-oud-card-swatch" style="background:${c}"></span>`)
        .join("");

      return `
        <button type="button"
          class="sayr-oud-theme-card ${isSel ? "is-active selected" : ""}"
          data-select-palette="${palKey}"
          data-sayr-theme="${th.id}"
          role="menuitemradio"
          aria-checked="${isSel ? "true" : "false"}"
          style="--tc-bg:${th.bgPrimary};--tc-panel:${th.bgElevated};--tc-ink:${th.textPrimary};--tc-muted:${th.textMuted};--tc-accent:${th.accentGold};--tc-amb:${th.ambientA}">
          <span class="sayr-oud-card-emblem">${getMotifBadgeSvg(th.motifId)}</span>
          <span class="sayr-oud-card-meta">
            <strong class="sayr-oud-card-title">${shortTitle}</strong>
            <small class="sayr-oud-card-tag">${thSub}</small>
            <span class="sayr-oud-card-swatches">${swatches}</span>
          </span>
        </button>`;
    };

    setSafeHtml(host, `
      <div class="sayr-oud-gallery-head">
        <div class="sayr-oud-gallery-title">
          <strong>${isPt ? "Galeria Visual" : "Visual Gallery"}</strong>
          <span class="sayr-oud-wcag-tag">16 Sayr · WCAG AA/AAA</span>
        </div>
        <button type="button" class="sayr-oud-cycle-btn" data-cycle-theme="1" title="${isPt ? "Alternar próximo tema" : "Cycle next theme"}">
          ${CYCLE_ICON_SVG}
          <span>${isPt ? "Alternar" : "Cycle"}</span>
        </button>
      </div>

      <div class="sayr-oud-shape-bar" role="group" aria-label="${isPt ? "Arquitetura de Forma" : "Interface Architecture"}">
        ${ARCHITECTURES.map((a) => `
          <button type="button" class="sayr-oud-shape-btn ${a.id === effectiveShape ? "is-active" : ""}" data-select-shape="${a.id}" aria-pressed="${a.id === effectiveShape ? "true" : "false"}">
            ${isPt ? a.labelPt : a.labelEn}
          </button>`).join("")}
      </div>

      <div class="sayr-oud-section-label">${t(lang, "themeSecDark")} (8)</div>
      <div class="sayr-oud-gallery-grid">${darks.map(renderCard).join("")}</div>

      <div class="sayr-oud-section-label">${t(lang, "themeSecLight")} (8)</div>
      <div class="sayr-oud-gallery-grid">${lights.map(renderCard).join("")}</div>
    `);
  }

  function selectPalette(themeId) {
    activeThemePalette = saveThemePalette(themeId);
    activeShapeOverride = saveShapeOverride(null);
    const st = deps.getState?.();
    if (st && typeof st === "object") {
      st.theme = activeThemePalette.mode;
    }
    applyStudioThemeToDom(activeThemePalette.id, null);
    syncBrandMedallion(activeThemePalette);
    renderMenu();
    setOpen(false);
    deps.onThemeSelected?.(activeThemePalette);
    const isPt = (st?.lang || "pt") === "pt";
    showToast(
      isPt ? activeThemePalette.namePt : activeThemePalette.nameEn,
      { type: "info", icon: "palette", durationMs: 1600 }
    );
  }

  function toggleTheme() {
    const nextId = activeThemePalette.mode === "light" ? "layl" : "nahar";
    selectPalette(nextId);
  }

  return {
    getActivePalette: () => activeThemePalette,
    isOpen: () => isOpen,
    setOpen,
    renderMenu,
    selectPalette,
    selectShape,
    toggleTheme,
    syncMobileSheetChrome
  };
}
