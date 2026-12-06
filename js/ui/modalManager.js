// @ts-check
/**
 * modalManager.js — Gerenciador Canônico de Modais (Pilha LIFO, Focus Trap, Escape único & Registry)
 *
 * Centraliza o ciclo de vida de todos os modais dinâmicos do App Oud Visualizer:
 *  - Pilha LIFO com empilhamento determinístico e fechamento seguro por ID ou topo;
 *  - 1 único listener global de teclado (Escape + Focus Trap Tab/Shift+Tab), anexado apenas
 *    enquanto houver ao menos 1 modal aberto (0 listeners ociosos no estado normal);
 *  - Restauração automática de foco para o elemento que disparou o modal;
 *  - Registro programático por ID canônico (registerModal / openRegisteredModal) para
 *    paleta de comandos, atalhos, Hub e testes automatizados;
 *  - Auto-limpeza (self-healing) caso algum elemento seja removido externamente do DOM.
 */

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])'
].join(", ");

/**
 * @typedef {{
 *   id: string,
 *   domId: string,
 *   el: HTMLElement,
 *   closeOnBackdrop: boolean,
 *   closeOnEscape: boolean,
 *   restoreFocusEl: HTMLElement | null,
 *   onClose: ((reason: string) => void) | null,
 *   onKeyDown: ((ev: KeyboardEvent) => boolean | void) | null,
 *   onBackdropClick: (ev: MouseEvent) => void,
 *   closing: boolean
 * }} ManagedModalEntry
 */

/** @type {ManagedModalEntry[]} */
const openStack = [];

/** @type {Map<string, (...args: any[]) => any>} */
const modalRegistry = new Map();

let globalKeyListenerBound = false;

/**
 * Remove entradas cujo elemento já foi desconectado externamente do DOM.
 */
function pruneDisconnectedModals() {
  if (typeof document === "undefined") return;
  for (let i = openStack.length - 1; i >= 0; i--) {
    const entry = openStack[i];
    if (!entry.el || !entry.el.isConnected) {
      openStack.splice(i, 1);
    }
  }
  syncBodyModalState();
}

/**
 * Sincroniza classe no <body> e anexo/desanexo do listener global de teclado.
 */
function syncBodyModalState() {
  if (typeof document === "undefined") return;
  const hasAny = openStack.length > 0;
  document.body?.classList.toggle("sa-modal-open", hasAny);
  if (hasAny && !globalKeyListenerBound) {
    document.addEventListener("keydown", handleGlobalModalKeydown, true);
    globalKeyListenerBound = true;
  } else if (!hasAny && globalKeyListenerBound) {
    document.removeEventListener("keydown", handleGlobalModalKeydown, true);
    globalKeyListenerBound = false;
  }
}

/**
 * Retorna os elementos focáveis visíveis dentro de um container modal.
 * @param {HTMLElement} rootEl
 * @returns {HTMLElement[]}
 */
function getFocusableElements(rootEl) {
  if (!rootEl || typeof rootEl.querySelectorAll !== "function") return [];
  return Array.from(rootEl.querySelectorAll(FOCUSABLE_SELECTOR)).filter((node) => {
    const el = /** @type {HTMLElement} */ (node);
    if (!el.isConnected) return false;
    if (el.hasAttribute("disabled") || el.getAttribute("aria-hidden") === "true") return false;
    if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
      const st = window.getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden") return false;
    }
    return true;
  });
}

/**
 * Listener único global para o modal no topo da pilha (Escape + Focus Trap + hook opcional).
 * @param {KeyboardEvent} ev
 */
function handleGlobalModalKeydown(ev) {
  pruneDisconnectedModals();
  if (openStack.length === 0) return;
  const top = openStack[openStack.length - 1];
  if (!top) return;

  if (typeof top.onKeyDown === "function") {
    try {
      const handled = top.onKeyDown(ev);
      if (handled === true) return;
    } catch {
      // Isola falhas de callback do modal
    }
  }

  if (ev.key === "Escape") {
    if (top.closeOnEscape) {
      ev.preventDefault();
      ev.stopPropagation();
      closeModal(top.id, "escape");
    }
    return;
  }

  if (ev.key === "Tab") {
    const focusables = getFocusableElements(top.el);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = /** @type {HTMLElement | null} */ (document.activeElement);
    const inside = Boolean(active && top.el.contains(active));

    if (ev.shiftKey) {
      if (!inside || active === first) {
        ev.preventDefault();
        last.focus();
      }
    } else if (!inside || active === last) {
      ev.preventDefault();
      first.focus();
    }
  }
}

/**
 * Registra uma função de abertura para um ID canônico de modal.
 * @param {string} id
 * @param {(...args: any[]) => any} openerFn
 */
export function registerModal(id, openerFn) {
  if (!id || typeof openerFn !== "function") return;
  modalRegistry.set(String(id), openerFn);
}

/**
 * Abre um modal previamente registrado pelo seu ID canônico.
 * @param {string} id
 * @param {...any} args
 */
export function openRegisteredModal(id, ...args) {
  const opener = modalRegistry.get(String(id));
  if (typeof opener !== "function") return null;
  return opener(...args);
}

/**
 * Lista os IDs canônicos registrados no gerenciador.
 * @returns {string[]}
 */
export function listRegisteredModals() {
  return Array.from(modalRegistry.keys());
}

/**
 * Monta e empilha um modal gerenciado no DOM.
 * Se o mesmo `id` já estiver aberto, substitui de forma idempotente sem duplicar listeners.
 *
 * @param {{
 *   id: string,
 *   domId?: string,
 *   className?: string,
 *   ariaLabel?: string,
 *   ariaLabelledBy?: string,
 *   closeOnBackdrop?: boolean,
 *   closeOnEscape?: boolean,
 *   closeOthers?: boolean,
 *   restoreFocus?: boolean,
 *   onClose?: (reason: string) => void,
 *   onKeyDown?: (ev: KeyboardEvent) => boolean | void
 * }} options
 */
export function mountModal(options) {
  if (typeof document === "undefined") {
    throw new Error("mountModal requer ambiente DOM.");
  }
  const id = String(options?.id || "").trim();
  if (!id) throw new Error("mountModal requer options.id não vazio.");

  pruneDisconnectedModals();

  if (options.closeOthers) {
    closeAllModals("replace");
  } else if (hasOpenModal(id)) {
    closeModal(id, "remount");
  }

  const domId = String(options.domId || id);
  // Limpa eventual elemento legado com o mesmo domId
  const stale = document.getElementById(domId);
  if (stale && stale.parentNode) {
    stale.remove();
  }

  const restoreFocusEl =
    options.restoreFocus === false
      ? null
      : (document.activeElement instanceof HTMLElement ? document.activeElement : null);

  const el = document.createElement("div");
  el.id = domId;
  el.className = options.className ? String(options.className) : "sa-modal-backdrop";
  el.dataset.modalId = id;
  el.dataset.modalManaged = "1";
  if (options.ariaLabel) {
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", String(options.ariaLabel));
  } else if (options.ariaLabelledBy) {
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-labelledby", String(options.ariaLabelledBy));
  }

  const closeOnBackdrop = options.closeOnBackdrop !== false;
  const closeOnEscape = options.closeOnEscape !== false;

  /** @param {MouseEvent} ev */
  const onBackdropClick = (ev) => {
    if (closeOnBackdrop && ev.target === el) {
      closeModal(id, "backdrop");
    }
  };
  el.addEventListener("click", onBackdropClick);

  /** @type {ManagedModalEntry} */
  const entry = {
    id,
    domId,
    el,
    closeOnBackdrop,
    closeOnEscape,
    restoreFocusEl,
    onClose: typeof options.onClose === "function" ? options.onClose : null,
    onKeyDown: typeof options.onKeyDown === "function" ? options.onKeyDown : null,
    onBackdropClick,
    closing: false
  };

  document.body.appendChild(el);
  openStack.push(entry);
  syncBodyModalState();

  return {
    id,
    domId,
    el,
    /** @param {string} [reason="api"] */
    close: (reason = "api") => closeModal(id, reason),
    isOpen: () => hasOpenModal(id),
    /** Move o foco inicial para o primeiro elemento focável dentro do modal. */
    focusFirst: () => {
      const focusables = getFocusableElements(el);
      const preferred =
        /** @type {HTMLElement | null} */ (el.querySelector("[data-modal-autofocus], input:not([type='hidden']), select, textarea"))
        || focusables[0]
        || null;
      if (preferred && typeof preferred.focus === "function") {
        try {
          preferred.focus({ preventScroll: true });
        } catch {
          try { preferred.focus(); } catch {}
        }
      }
    }
  };
}

/**
 * Fecha um modal específico pelo `id` canônico (ou `domId`).
 * @param {string} idOrDomId
 * @param {string} [reason="api"]
 * @returns {boolean}
 */
export function closeModal(idOrDomId, reason = "api") {
  pruneDisconnectedModals();
  const idx = openStack.findIndex((m) => m.id === idOrDomId || m.domId === idOrDomId);
  if (idx === -1) return false;
  const entry = openStack[idx];
  if (entry.closing) return false;
  entry.closing = true;

  openStack.splice(idx, 1);
  try {
    entry.el.removeEventListener("click", entry.onBackdropClick);
    entry.el.remove();
  } catch {
    // Ignora falha de remoção
  }

  syncBodyModalState();

  if (typeof entry.onClose === "function") {
    try {
      entry.onClose(reason);
    } catch {
      // Isola erro de callback de fechamento
    }
  }

  // Restaura foco ao fechar (para o disparador original ou para o modal subjacente na pilha)
  const topAfterClose = openStack.length > 0 ? openStack[openStack.length - 1] : null;
  const canRestoreFocus =
    reason !== "remount" &&
    reason !== "replace" &&
    Boolean(entry.restoreFocusEl && entry.restoreFocusEl.isConnected) &&
    (!topAfterClose || topAfterClose.el.contains(entry.restoreFocusEl));

  if (canRestoreFocus && entry.restoreFocusEl) {
    try {
      entry.restoreFocusEl.focus({ preventScroll: true });
    } catch {
      try { entry.restoreFocusEl.focus(); } catch {}
    }
  }

  return true;
}

/**
 * Fecha o modal que está no topo da pilha LIFO.
 * @param {string} [reason="api"]
 * @returns {boolean}
 */
export function closeTopModal(reason = "api") {
  pruneDisconnectedModals();
  if (openStack.length === 0) return false;
  const top = openStack[openStack.length - 1];
  return closeModal(top.id, reason);
}

/**
 * Fecha todos os modais gerenciados (do topo para a base).
 * @param {string} [reason="closeAll"]
 * @returns {number} quantidade de modais fechados
 */
export function closeAllModals(reason = "closeAll") {
  pruneDisconnectedModals();
  let count = 0;
  while (openStack.length > 0) {
    const top = openStack[openStack.length - 1];
    if (closeModal(top.id, reason)) count += 1;
    else break;
  }
  return count;
}

/**
 * Verifica se há algum modal aberto (ou um modal específico por ID).
 * @param {string} [idOrDomId]
 * @returns {boolean}
 */
export function hasOpenModal(idOrDomId) {
  pruneDisconnectedModals();
  if (!idOrDomId) return openStack.length > 0;
  return openStack.some((m) => m.id === idOrDomId || m.domId === idOrDomId);
}

/**
 * Retorna os IDs dos modais abertos em ordem de empilhamento (base -> topo).
 * @returns {string[]}
 */
export function getOpenModalIds() {
  pruneDisconnectedModals();
  return openStack.map((m) => m.id);
}

/**
 * Retorna o elemento raiz de um modal aberto pelo ID.
 * @param {string} idOrDomId
 * @returns {HTMLElement | null}
 */
export function getModalElement(idOrDomId) {
  pruneDisconnectedModals();
  const found = openStack.find((m) => m.id === idOrDomId || m.domId === idOrDomId);
  return found ? found.el : null;
}

/**
 * Helper exclusivo para testes unitários limparem pilha e registro.
 */
export function _resetModalManagerForTests() {
  closeAllModals("testReset");
  modalRegistry.clear();
}
