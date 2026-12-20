import { toolT } from "../core/i18nToolsLocales.js";
import { setSafeHtml } from '../core/safeDom.js';
// @ts-check

/**
 * Cria controlador de menus, popovers, loupe de toque e gaveta de glossário.
 * @param {any} deps
 */
export function createOverlaysAndModals(deps) {
  /**
   * Move ou limpa o foco antes de aplicar aria-hidden="true" e inert (conformidade WAI-ARIA).
   * @param {HTMLElement | null | undefined} el
   * @param {boolean} hidden
   * @param {HTMLElement | null} [fallbackFocusEl=null]
   */
  function setOverlayAriaHidden(el, hidden, fallbackFocusEl = null) {
    if (!el) return;
    if (hidden) {
      const active = document.activeElement;
      if (active instanceof HTMLElement && el.contains(active)) {
        if (
          fallbackFocusEl instanceof HTMLElement &&
          fallbackFocusEl.isConnected &&
          !el.contains(fallbackFocusEl)
        ) {
          fallbackFocusEl.focus({ preventScroll: true });
        } else {
          active.blur();
        }
      }
      el.setAttribute("aria-hidden", "true");
      if ("inert" in el) /** @type {any} */ (el).inert = true;
    } else {
      if ("inert" in el) /** @type {any} */ (el).inert = false;
      el.setAttribute("aria-hidden", "false");
    }
  }

  /**
   * @param {"main" | "audio" | null} menuKey
   */
  function setActiveHeaderMenu(menuKey) {
    const nextMenu = menuKey === "main" || menuKey === "audio" ? menuKey : null;
    deps.setActiveHeaderMenu(nextMenu);

    if (nextMenu !== null && deps.getActivePopoverIdx && deps.getActivePopoverIdx() !== null) {
      setActivePopover(null);
    }

    const isMainOpen = nextMenu === "main";
    const mainDrop = document.getElementById("header-menu-popover");
    const mainBtn = document.getElementById("btn-header-menu");
    if (mainDrop) {
      mainDrop.classList.toggle("open", isMainOpen);
      setOverlayAriaHidden(mainDrop, !(isMainOpen));
    }
    if (mainBtn) {
      mainBtn.classList.toggle("active-menu-btn", isMainOpen);
      mainBtn.setAttribute("aria-expanded", isMainOpen ? "true" : "false");
    }
    if (isMainOpen && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("oud:close-mobile-sheets", { detail: { except: "header-menu" } }));
    }
    const headerEl = document.querySelector(".studio-header");
    const themeOpen = Boolean(document.getElementById("theme-picker-popover")?.classList.contains("open"));
    const hubPop = document.getElementById("sa-studio-hub-popover");
    const hubOpen = Boolean(hubPop && !hubPop.hidden);
    if (headerEl) headerEl.classList.toggle("header-sheet-active", isMainOpen || themeOpen);
    const sheetBackdrop = document.getElementById("mobile-sheet-backdrop");
    if (sheetBackdrop) sheetBackdrop.classList.toggle("open", isMainOpen || themeOpen || hubOpen);

    const isAudioOpen = nextMenu === "audio";
    const audioDrop = document.getElementById("audio-dropdown");
    const audioBtn = document.getElementById("btn-audio-menu");
    if (audioDrop) {
      audioDrop.classList.toggle("open", isAudioOpen);
      setOverlayAriaHidden(audioDrop, !(isAudioOpen));
    }
    if (audioBtn) {
      audioBtn.classList.toggle("active-menu-btn", isAudioOpen);
      audioBtn.setAttribute("aria-expanded", isAudioOpen ? "true" : "false");
    }
  }

  /**
   * @param {number | null} idx
   */
  function setActivePopover(idx) {
    deps.setActivePopoverIdx(idx);
    if (idx !== null && deps.getActiveHeaderMenu() !== null) {
      setActiveHeaderMenu(null);
    }

    const backdrop = document.getElementById("popover-backdrop");
    document.querySelectorAll(".cmd-popover").forEach((el) => {
      const panel = /** @type {HTMLElement} */ (el);
      const isOpen = idx !== null && Number(panel.dataset.panelId) === idx;
      panel.classList.toggle("open", isOpen);
      const triggerForPanel = /** @type {HTMLElement | null} */ (document.querySelector(`.cmd-trigger[data-panel="${panel.dataset.panelId}"]`));
      setOverlayAriaHidden(panel, !isOpen, idx === null ? triggerForPanel : null);
    });

    document.querySelectorAll(".cmd-trigger").forEach((el) => {
      const btn = /** @type {HTMLElement} */ (el);
      const isActive = idx !== null && Number(btn.dataset.panel) === idx;
      btn.classList.toggle("active-trigger", isActive);
      btn.setAttribute("aria-expanded", isActive ? "true" : "false");
    });

    if (backdrop) {
      backdrop.classList.toggle("open", idx !== null);
    }
  }

  /**
   * @param {any} noteInfo
   */
  function showTouchLoupeFeedback(noteInfo) {
    const loupe = document.getElementById("touch-loupe-badge");
    if (!loupe || noteInfo?.pitchClassQ === null || noteInfo?.pitchClassQ === undefined) return;

    const pitchClasses = deps.getPitchClasses24();
    const pcIdx = ((noteInfo.pitchClassQ % 24) + 24) % 24;
    const pc = pitchClasses[pcIdx] || pitchClasses[0];
    const lg = deps.getState().lang || "pt";
    const quarterToneLabel = deps.t(lg, "quarterToneLabel");

    const microTag = pc.micro ? ` · ${quarterToneLabel}` : "";
    const degTag = noteInfo.degree ? ` · ${toolT(lg, "ovlDegShort")} ${noteInfo.degree}` : "";
    const centsVal = typeof noteInfo.centsDev === "number" && noteInfo.centsDev !== 0
      ? ` (${noteInfo.centsDev > 0 ? "+" : ""}${noteInfo.centsDev}¢)`
      : "";

    loupe.textContent = `${pc.flat} (${pc.arabic})${centsVal}${microTag}${degTag}`;
    loupe.classList.add("visible");

    if (deps.scheduleUiTimeout) {
      deps.scheduleUiTimeout(() => {
        loupe.classList.remove("visible");
      }, 1100);
    }
  }

  /**
   * @param {string | undefined} [focusTermId]
   */
  function renderGlossaryList(focusTermId, opts = {}) {
    const listEl = document.getElementById("glossary-list");
    if (!listEl) return;
    const drawer = document.getElementById("glossary-drawer");
    const isDrawerOpen = Boolean(drawer?.classList.contains("open"));
    if (!opts?.force && !focusTermId && !isDrawerOpen) {
      listEl.dataset.glossaryDirty = "1";
      return;
    }
    delete listEl.dataset.glossaryDirty;
    listEl.replaceChildren();

    const st = deps.getState();
    const query = deps.getGlossaryQuery() || "";
    const category = deps.getGlossaryCategory() || "ALL";
    const entries = deps.getGlossaryEntries() || [];

    const normalize = (/** @type {string} */ str) =>
      str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const qNorm = normalize(query.trim());

    const filtered = entries.filter((/** @type {any} */ rawEntry) => {
      const matchCat = category === "ALL" || rawEntry.category === category;
      if (!matchCat) return false;
      if (!qNorm) return true;
      const locEntry = deps.localizeGlossaryEntry(st.lang, rawEntry);
      const haystack = normalize(
        `${rawEntry.term} ${rawEntry.literal} ${rawEntry.definition} ${locEntry.term} ${locEntry.literal} ${locEntry.definition} ${locEntry.oudApplication}`
      ) + " " + rawEntry.arabic;
      return haystack.includes(qNorm);
    });

    if (!filtered.length) {
      setSafeHtml(listEl, `<div style="text-align:center; color:var(--text-muted); padding:24px; font-size:0.84rem;">${deps.escapeHtml(deps.t(st.lang, "glossaryEmpty"))} "${deps.escapeHtml(query)}".</div>`);
      return;
    }

    filtered.forEach((/** @type {any} */ rawEntry) => {
      const entry = deps.localizeGlossaryEntry(st.lang, rawEntry);
      const card = document.createElement("article");
      const isFocused = focusTermId === entry.id;
      card.className = `glossary-item ${isFocused ? "highlighted" : ""}`;
      card.id = `gloss-entry-${entry.id}`;
      const arabicBadge = st.lang === "ar" && entry.arabic
        ? `<span class="glossary-arabic" lang="ar">${deps.escapeHtml(entry.arabic)}</span>`
        : "";
      setSafeHtml(card, `
        <div class="glossary-item-top">
          <span class="glossary-term-title">${deps.escapeHtml(entry.term)}</span>
          ${arabicBadge}
        </div>
        <div class="glossary-meta-row">
          <span class="glossary-literal">${deps.escapeHtml(deps.t(st.lang, "glossaryTranslationLbl"))}: "${deps.escapeHtml(entry.literal)}"</span>
          <span class="glossary-cat-tag">${deps.escapeHtml(entry.categoryLabel)}</span>
        </div>
        <p class="glossary-def">${deps.escapeHtml(entry.definition)}</p>
 <div class="glossary-app-note"> <strong>${deps.escapeHtml(deps.t(st.lang, "glossaryAppLbl"))}:</strong> ${deps.escapeHtml(entry.oudApplication)}</div>
      `);
      listEl.appendChild(card);
    });

    if (focusTermId) {
      requestAnimationFrame(() => {
        document.getElementById(`gloss-entry-${focusTermId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }

  /**
   * @param {string | undefined} [termId]
   */
  function openGlossary(termId) {
    setActivePopover(null);
    setActiveHeaderMenu(null);
    const drawer = document.getElementById("glossary-drawer");
    const backdrop = document.getElementById("glossary-backdrop");
    if (!drawer || !backdrop) return;

    if (termId) {
      deps.setGlossaryCategory("ALL");
      deps.setGlossaryQuery("");
      const searchInput = /** @type {HTMLInputElement | null} */ (document.getElementById("glossary-search-input"));
      if (searchInput) searchInput.value = "";
      document.querySelectorAll(".gloss-cat-btn").forEach((b) => {
        b.classList.toggle("selected", /** @type {HTMLElement} */ (b).dataset.cat === "ALL");
      });
    }

    renderGlossaryList(termId, { force: true });
    drawer.classList.add("open");
    setOverlayAriaHidden(drawer, false);
    backdrop.classList.add("open");
  }

  function closeGlossary() {
    const drawer = document.getElementById("glossary-drawer");
    const backdrop = document.getElementById("glossary-backdrop");
    drawer?.classList.remove("open");
    setOverlayAriaHidden(drawer, true);
    backdrop?.classList.remove("open");
  }


  function closeTermQuickCard() {
    document.getElementById("term-quick-popover")?.remove();
  }

  /**
   * Exibe um cartão flutuante leve ao clicar em ⓘ sem abrir a gaveta inteira do Glossário.
   * @param {string | undefined} termId
   * @param {HTMLElement | null} [anchorEl]
   */
  function openTermQuickCard(termId, anchorEl = null) {
    if (typeof document === "undefined" || !termId) return;
    const entries = deps.getGlossaryEntries?.() || [];
    const rawEntry = entries.find((/** @type {any} */ item) => item.id === termId);
    if (!rawEntry) {
      openGlossary(termId);
      return;
    }

    const st = deps.getState();
    const lg = st.lang || "pt";
    const entry = deps.localizeGlossaryEntry(st.lang, rawEntry);

    closeTermQuickCard();

    const card = document.createElement("aside");
    card.id = "term-quick-popover";
    card.className = "term-quick-popover";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-label", entry.term);
    setSafeHtml(card, `
      <div class="term-quick-head">
        <div class="term-quick-title-row">
          <strong>${deps.escapeHtml(entry.term)}</strong>
          ${st.lang === "ar" && entry.arabic ? `<span class="term-quick-arabic" lang="ar">${deps.escapeHtml(entry.arabic)}</span>` : ""}
        </div>
        <button type="button" class="term-quick-close" id="btn-close-term-quick" aria-label="${toolT(lg, "ovlClose")}">✕</button>
      </div>
      ${entry.literal ? `<div class="term-quick-literal">${deps.escapeHtml(deps.t(st.lang, "glossaryTranslationLbl"))}: "${deps.escapeHtml(entry.literal)}"</div>` : ""}
      <p class="term-quick-def">${deps.escapeHtml(entry.definition)}</p>
 ${entry.oudApplication ? `<div class="term-quick-app"> <strong>${deps.escapeHtml(deps.t(st.lang, "glossaryAppLbl"))}:</strong> ${deps.escapeHtml(entry.oudApplication)}</div>` : ""}
      <div class="term-quick-foot">
        <button type="button" class="ghost-btn compact-btn" id="btn-term-quick-full">
 ${toolT(lg, "ovlOpenGlossary")}
        </button>
      </div>
    `);
    document.body.appendChild(card);

    // Posiciona próximo ao botão ⓘ respeitando as bordas da janela
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (anchorEl && vw > 640) {
      const rect = anchorEl.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      let left = rect.left + rect.width / 2 - cardRect.width / 2;
      left = Math.max(12, Math.min(vw - cardRect.width - 12, left));
      let top = rect.bottom + 10;
      if (top + cardRect.height > vh - 12) {
        top = Math.max(12, rect.top - cardRect.height - 10);
      }
      card.style.left = `${Math.round(left)}px`;
      card.style.top = `${Math.round(top)}px`;
    } else {
      card.classList.add("is-centered");
    }

    card.querySelector("#btn-close-term-quick")?.addEventListener("click", closeTermQuickCard);
    card.querySelector("#btn-term-quick-full")?.addEventListener("click", () => {
      closeTermQuickCard();
      openGlossary(termId);
    });

    const onOutside = (/** @type {MouseEvent} */ ev) => {
      const target = ev.target instanceof Node ? ev.target : null;
      if (!target) return;
      if (card.contains(target) || (anchorEl && anchorEl.contains(target))) return;
      closeTermQuickCard();
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
    const onEsc = (/** @type {KeyboardEvent} */ ev) => {
      if (ev.key === "Escape") {
        closeTermQuickCard();
        document.removeEventListener("mousedown", onOutside);
        document.removeEventListener("keydown", onEsc);
      }
    };
    window.setTimeout(() => {
      document.addEventListener("mousedown", onOutside);
      document.addEventListener("keydown", onEsc);
    }, 0);
  }

  return {
    setActiveHeaderMenu,
    setActivePopover,
    showTouchLoupeFeedback,
    renderGlossaryList,
    openGlossary,
    closeGlossary,
    openTermQuickCard,
    closeTermQuickCard,
  };
}
