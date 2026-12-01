// @ts-check
/**
 * mobileSheetGestures.js — Swipe-to-Dismiss tátil para Bottom Sheets no mobile (v4.8.0)
 * Permite arrastar gavetas para baixo com resposta em tempo real e fechamento suave.
 */

const SHEET_SELECTOR = ".cmd-popover.open, #theme-picker-popover.open, #header-menu-popover.open, #sa-studio-hub-popover:not([hidden])";
const HANDLE_SELECTOR = ".mobile-sheet-grabber, .mobile-sheet-header, .popover-header";

/**
 * Calcula se o arrasto vertical deve encerrar a gaveta.
 * Função pura testável em Node.
 * @param {number} deltaY
 * @param {number} durationMs
 * @returns {boolean}
 */
export function shouldDismissSheetDrag(deltaY, durationMs) {
  const dy = Number(deltaY) || 0;
  const dt = Math.max(1, Number(durationMs) || 1);
  const velocityPxPerMs = dy / dt;
  return dy >= 76 || (dy >= 34 && velocityPxPerMs >= 0.55);
}

/**
 * Inicializa gestos de arrastar para fechar nos Bottom Sheets mobile (<= 768px).
 * @param {{ onDismissSheet?: (sheetEl: HTMLElement) => void }} [options]
 * @returns {() => void} Função de limpeza
 */
export function initMobileSheetGestures(options = {}) {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return () => {};
  }

  /** @type {HTMLElement | null} */
  let activeSheet = null;
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let lastDy = 0;
  let isDragging = false;
  let startedOnHandle = false;

  const isMobileViewport = () => window.innerWidth <= 768;

  /**
   * @param {HTMLElement} sheet
   */
  const getScrollContainer = (sheet) => {
    const inner = /** @type {HTMLElement | null} */ (sheet.querySelector(".popover-body"));
    return inner || sheet;
  };

  /**
   * @param {HTMLElement} sheet
   */
  const dismissSheet = (sheet) => {
    if (typeof options.onDismissSheet === "function") {
      options.onDismissSheet(sheet);
      return;
    }
    if (sheet.classList.contains("cmd-popover")) {
      const closeBtn = /** @type {HTMLElement | null} */ (
        sheet.querySelector(".popover-close-btn, .btn-close-popover") ||
        document.getElementById("popover-backdrop")
      );
      closeBtn?.click();
    } else {
      const closeBtn = /** @type {HTMLElement | null} */ (
        sheet.querySelector(".mobile-sheet-close") ||
        document.getElementById("mobile-sheet-backdrop")
      );
      closeBtn?.click();
    }
  };

  /** @param {TouchEvent} ev */
  const onTouchStart = (ev) => {
    if (!isMobileViewport() || ev.touches.length !== 1) return;
    const target = /** @type {Element | null} */ (ev.target);
    const sheet = /** @type {HTMLElement | null} */ (target?.closest?.(SHEET_SELECTOR));
    if (!sheet) return;

    // Evita conflito com sliders/inputs interativos dentro da gaveta
    if (target?.closest?.("input, select, textarea")) return;

    const touch = ev.touches[0];
    activeSheet = sheet;
    startX = touch.clientX;
    startY = touch.clientY;
    startTime = Date.now();
    lastDy = 0;
    isDragging = false;
    startedOnHandle = Boolean(target?.closest?.(HANDLE_SELECTOR));
  };

  /** @param {TouchEvent} ev */
  const onTouchMove = (ev) => {
    if (!activeSheet || ev.touches.length !== 1) return;
    const touch = ev.touches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;

    if (!isDragging) {
      if (dy < 8) return;
      if (Math.abs(dx) > Math.abs(dy) * 0.9) {
        activeSheet = null;
        return;
      }
      const scroller = getScrollContainer(activeSheet);
      if (!startedOnHandle && scroller.scrollTop > 2) {
        activeSheet = null;
        return;
      }
      isDragging = true;
      activeSheet.classList.add("is-sheet-dragging");
      activeSheet.style.transition = "none";
    }

    if (isDragging) {
      lastDy = Math.max(0, dy);
      activeSheet.style.transform = `translateY(${lastDy.toFixed(1)}px)`;
      if (ev.cancelable) ev.preventDefault();
    }
  };

  const resetSheetVisual = (/** @type {HTMLElement} */ sheet) => {
    sheet.classList.remove("is-sheet-dragging");
    sheet.style.transition = "";
    sheet.style.transform = "";
  };

  const onTouchEnd = () => {
    if (!activeSheet) return;
    const sheet = activeSheet;
    const dragged = isDragging;
    const dy = lastDy;
    const dt = Date.now() - startTime;

    activeSheet = null;
    isDragging = false;
    lastDy = 0;

    if (!dragged) return;

    if (shouldDismissSheetDrag(dy, dt)) {
      sheet.style.transition = "transform 0.18s ease-out";
      sheet.style.transform = "translateY(100%)";
      window.setTimeout(() => {
        dismissSheet(sheet);
        resetSheetVisual(sheet);
      }, 175);
    } else {
      sheet.style.transition = "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)";
      sheet.style.transform = "translateY(0)";
      window.setTimeout(() => {
        resetSheetVisual(sheet);
      }, 230);
    }
  };

  document.addEventListener("touchstart", onTouchStart, { passive: true });
  document.addEventListener("touchmove", onTouchMove, { passive: false });
  document.addEventListener("touchend", onTouchEnd, { passive: true });
  document.addEventListener("touchcancel", onTouchEnd, { passive: true });

  return () => {
    document.removeEventListener("touchstart", onTouchStart);
    document.removeEventListener("touchmove", onTouchMove);
    document.removeEventListener("touchend", onTouchEnd);
    document.removeEventListener("touchcancel", onTouchEnd);
  };
}
