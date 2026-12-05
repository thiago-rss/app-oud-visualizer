// @ts-check
/**
 * themePickerController.js — Controlador modular do Seletor de Paletas & Temas (v4.9.0)
 *
 * Extraído de js/main.js na Onda 3 para desacoplar gerenciamento de estado visual,
 * renderização das 7 paletas e sincronização do backdrop/sheet mobile.
 */
import {
  STUDIO_THEMES,
  loadSavedThemePalette,
  saveThemePalette,
  applyStudioThemeToDom
} from "../core/themes.js";
import { showToast } from "./toastView.js";
import { t } from "../core/i18n.js";

/**
 * @param {{
 *   getState: () => any,
 *   onThemeSelected?: (palette: any) => void
 * }} deps
 */
export function createThemePickerController(deps) {
  const initialState = deps.getState?.() || {};
  let activeThemePalette = loadSavedThemePalette(initialState.theme || "dark");
  if (initialState && typeof initialState === "object") {
    initialState.theme = activeThemePalette.mode;
  }
  applyStudioThemeToDom(activeThemePalette.id);

  let isOpen = false;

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

  function renderMenu() {
    if (typeof document === "undefined") return;
    const host = document.getElementById("theme-picker-list");
    if (!host) return;
    const st = deps.getState?.() || {};
    const lang = st.lang || "pt";
    if (host.dataset.renderedLang === lang && host.children.length > 0) {
      host.querySelectorAll("[data-select-palette]").forEach((btn) => {
        const isSel = btn.getAttribute("data-select-palette") === activeThemePalette.id;
        btn.classList.toggle("selected", isSel);
        btn.setAttribute("aria-checked", isSel ? "true" : "false");
      });
      return;
    }
    host.dataset.renderedLang = lang;
    const darks = STUDIO_THEMES.filter((th) => th.mode === "dark");
    const lights = STUDIO_THEMES.filter((th) => th.mode === "light");
    const renderItem = (th) => {
      const sel = th.id === activeThemePalette.id ? "selected" : "";
      const dots = th.swatches.map((c) => `<span class="theme-swatch-dot" style="background:${c}"></span>`).join("");
      const thName = t(lang, `theme_${th.id}_name`) || th.nameEn;
      const thSub = t(lang, `theme_${th.id}_sub`) || th.subtitleEn;
      return `
        <button type="button" class="theme-swatch-item ${sel}" data-select-palette="${th.id}" role="menuitemradio" aria-checked="${sel ? "true" : "false"}">
          <span class="theme-swatch-meta">
            <strong>${th.icon ? th.icon + " " : ""}${thName}</strong>
            <small>${thSub}</small>
          </span>
          <span class="theme-swatch-dots">${dots}</span>
        </button>`;
    };
    host.innerHTML = `
      <div class="menu-section-label">${t(lang, "themeSecDark")}</div>
      ${darks.map(renderItem).join("")}
      <div class="menu-divider"></div>
      <div class="menu-section-label">${t(lang, "themeSecLight")}</div>
      ${lights.map(renderItem).join("")}
    `;
  }

  function selectPalette(themeId) {
    activeThemePalette = saveThemePalette(themeId);
    const st = deps.getState?.();
    if (st && typeof st === "object") {
      st.theme = activeThemePalette.mode;
    }
    applyStudioThemeToDom(activeThemePalette.id);
    renderMenu();
    setOpen(false);
    deps.onThemeSelected?.(activeThemePalette);
    const lang = st?.lang || "pt";
    showToast(
      `${t(lang, `theme_${activeThemePalette.id}_name`) || activeThemePalette.nameEn}`,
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
    toggleTheme,
    syncMobileSheetChrome
  };
}
