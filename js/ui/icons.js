// @ts-check
/**
 * icons.js — Sistema de ícones SVG autorais do Oud Visualizer (v4.8.0)
 * Traço fino monocromático (currentColor) herdando automaticamente as 7 paletas.
 */

const ICON_PATHS = Object.freeze({
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="12.5" cy="8.2" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.8" cy="10.4" r="1.2" fill="currentColor" stroke="none"/><path d="M13.5 14.5c0-1.1.9-2 2-2h1.3a2.2 2.2 0 0 1 0 4.4h-.8a2.5 2.5 0 0 0-2.5 2.5c0 .7-.4 1.3-1.1 1.5"/>',
  more: '<circle cx="5.5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
  play: '<path d="M7.5 5.8 18.2 12 7.5 18.2V5.8Z" fill="currentColor" stroke-linejoin="round"/>',
  drone: '<path d="M4 12h2.2l2-4.8 3.1 9.6 2.8-7.4 1.9 2.6H20"/><circle cx="12" cy="12" r="9" opacity="0.28"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10" rx="3"/><path d="M6 10.5a6 6 0 0 0 12 0"/><path d="M12 16.5v4"/><path d="M8.8 20.5h6.4"/>',
  lineIn: '<path d="M9 3v5"/><path d="M15 3v5"/><path d="M7 8h10v3.5a5 5 0 0 1-10 0V8Z"/><path d="M12 16.5V21"/>',
  studio: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/><circle cx="9" cy="7" r="2" fill="var(--bg-surface, currentColor)"/><circle cx="15" cy="12" r="2" fill="var(--bg-surface, currentColor)"/><circle cx="10.5" cy="17" r="2" fill="var(--bg-surface, currentColor)"/>',
  study: '<path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z"/><path d="M6.5 11.4v4.4c0 1.4 2.5 2.7 5.5 2.7s5.5-1.3 5.5-2.7v-4.4"/><path d="M21 9.5v5"/>',
  close: '<path d="M6.5 6.5 17.5 17.5"/><path d="M17.5 6.5 6.5 17.5"/>',
  tuning: '<path d="M8 4v6a4 4 0 0 0 8 0V4"/><path d="M12 14v6.5"/><path d="M9.2 20.5h5.6"/>',
  maqam: '<path d="M16.5 16.5A7.5 7.5 0 0 1 9.8 4.4a7.8 7.8 0 1 0 10.1 10.1 7.4 7.4 0 0 1-3.4 2Z"/>',
  fingerboard: '<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M3.5 10h17"/><path d="M3.5 14h17"/><path d="M9 6v12"/><path d="M15 6v12"/><circle cx="12" cy="10" r="1.4" fill="currentColor" stroke="none"/>',
  rhythm: '<ellipse cx="12" cy="7" rx="7.5" ry="3"/><path d="M4.5 7v5.5c0 2.1 2.2 3.8 4 5.2v2.3h7v-2.3c1.8-1.4 4-3.1 4-5.2V7"/><path d="M8 9.6v3.4"/><path d="M12 10v3.8"/><path d="M16 9.6v3.4"/>',
  staff: '<path d="M3.5 7.5h17"/><path d="M3.5 11.5h17"/><path d="M3.5 15.5h17"/><circle cx="9.5" cy="15.5" r="2.1" fill="currentColor" stroke="none"/><path d="M11.6 15.5V6l5.4-1.2v8.2"/><circle cx="14.9" cy="13" r="2.1" fill="currentColor" stroke="none"/>',
  dulab: '<path d="M9 17.5V6.5l10-2v11"/><circle cx="6.8" cy="17.5" r="2.2"/><circle cx="16.8" cy="15.5" r="2.2"/>',
  chords: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M9 5v14"/><path d="M15 5v14"/><rect x="7.4" y="5" width="3.2" height="8" rx="0.8" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.2" height="8" rx="0.8" fill="currentColor" stroke="none"/>',
  lab: '<path d="M9.5 3.5h5"/><path d="M10.5 3.5v5.2L5.6 17a2.4 2.4 0 0 0 2.1 3.5h8.6a2.4 2.4 0 0 0 2.1-3.5l-4.9-8.3V3.5"/><path d="M8 15h8"/>',
  ear: '<path d="M6.5 10.5a5.5 5.5 0 1 1 10.3 2.7c-.8 1.5-2.1 2.2-2.6 3.5-.4 1.1-1.3 1.8-2.4 1.8a2.3 2.3 0 0 1-2.3-2.3"/><path d="M9.5 10.5a2.5 2.5 0 0 1 4.6 1.3"/>',
  melograph: '<path d="M4 19.5h16"/><path d="M4 4.5v15"/><path d="M6 15c2.2-5 4.2-6 6-2s3.8 1.5 6-5.5"/>',
  export: '<path d="M12 15V4.5"/><path d="m8 8.5 4-4 4 4"/><path d="M4.5 14.5v4a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2"/><path d="M12 18.3v2.2"/><path d="M3.5 12h2.2"/><path d="M18.3 12h2.2"/><path d="m6 6 1.6 1.6"/><path d="m16.4 16.4 1.6 1.6"/><path d="m18 6-1.6 1.6"/><path d="m7.6 16.4-1.6 1.6"/>'
});

/** @typedef {keyof typeof ICON_PATHS} UiIconName */

export const UI_ICON_NAMES = Object.freeze(Object.keys(ICON_PATHS));

/**
 * Gera markup SVG limpo para um ícone autoral do sistema.
 * @param {string} name
 * @param {{ size?: number, className?: string }} [options]
 * @returns {string}
 */
export function uiIcon(name, options = {}) {
  const body = ICON_PATHS[/** @type {UiIconName} */ (name)];
  if (!body) return "";
  const size = Math.max(12, Math.min(32, Math.trunc(Number(options.size) || 16)));
  const cls = options.className ? `ui-svg-icon ${options.className}` : "ui-svg-icon";
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

/**
 * Hidrata placeholders estáticos `[data-ui-icon]` dentro de um contêiner DOM.
 * @param {ParentNode | null} [rootNode]
 */

/**
 * Monta HTML seguro com ícone SVG + rótulo escapado.
 * @param {string} iconName
 * @param {string} label
 * @param {number} [size=15]
 * @returns {string}
 */
export function iconLabelHtml(iconName, label, size = 15) {
  const svg = uiIcon(iconName, { size });
  const safeText = String(label ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
  return svg ? `${svg}<span>${safeText}</span>` : safeText;
}

/**
 * Atualiza um elemento HTML com ícone SVG + texto seguro.
 * @param {Element | null | undefined} el
 * @param {string} iconName
 * @param {string} label
 * @param {number} [size=15]
 */
export function setIconButtonContent(el, iconName, label, size = 15) {
  if (!el) return;
  el.innerHTML = iconLabelHtml(iconName, label, size);
}

export function hydrateStaticIcons(rootNode = typeof document !== "undefined" ? document : null) {
  if (!rootNode || typeof rootNode.querySelectorAll !== "function") return 0;
  let count = 0;
  rootNode.querySelectorAll("[data-ui-icon]").forEach((el) => {
    const iconName = el.getAttribute("data-ui-icon") || "";
    const rawSize = Number(el.getAttribute("data-ui-icon-size")) || 16;
    const svgMarkup = uiIcon(iconName, { size: rawSize });
    if (svgMarkup) {
      el.innerHTML = svgMarkup;
      count += 1;
    }
  });
  return count;
}
