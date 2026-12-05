// @ts-check
/**
 * manualModalView.js — Leitor Integrado do Manual Bilíngue & Cartões Imprimíveis (v5.10.0)
 *
 * - Navegação por capítulos + busca instantânea em tempo real (PT/EN)
 * - Pranchas/Cartões de referência imprimíveis (Print-to-PDF) 100% livres de script inline (CSP-safe)
 */
import { MANUAL_CHAPTERS, searchManualChapters } from "../core/manualContent.js";
import { getLocalizedManualChapter, manualT } from "../core/i18nManualLocales.js";
import { escapeHtml } from "../core/uiRuntime.js";
import { localizeEntity } from "../core/i18n.js";
import { uiIcon } from "./icons.js";
import { showToast } from "./toastView.js";

/**
 * Gera HTML autônomo e limpo (sem scripts inline ou handlers on*=) para impressão/PDF.
 * @param {"tunings"|"maqamat"|"routine"|"full"} sheetKind
 * @param {{ lang: "pt"|"en", DB: any }} ctx
 * @returns {{ title: string, html: string }}
 */
export function buildReferenceSheetHtml(sheetKind, ctx) {
  const lang = ctx?.lang || "pt";
  const isRtl = lang === "ar";
  const htmlLang = lang === "pt" ? "pt-BR" : lang;
  const db = ctx?.DB || {};
  const tunings = Array.isArray(db.tunings) ? db.tunings : [];
  const maqamat = Array.isArray(db.maqamat) ? db.maqamat : [];
  const iqaat = Array.isArray(db.iqaat) ? db.iqaat : [];

  let title = "";
  let body = "";

  if (sheetKind === "tunings") {
    title = manualT(lang, "shTunTitle");
    const rows = tunings.map((raw) => {
      const t = localizeEntity(lang, raw);
      const courses = Array.isArray(raw.courses)
        ? raw.courses.map((c) => `${c.course}:${c.label || c.note || ""}`).join(" · ")
        : "";
      return `<tr><td><strong>${escapeHtml(t.name)}</strong></td><td>${escapeHtml(courses)}</td><td>${escapeHtml(t.description || "")}</td></tr>`;
    }).join("");

    body = `
      <h2>${escapeHtml(manualT(lang, "shTunH1"))}</h2>
      <table>
        <thead><tr><th>${escapeHtml(manualT(lang, "shTunCol1"))}</th><th>${escapeHtml(manualT(lang, "shTunCol2"))}</th><th>${escapeHtml(manualT(lang, "shTunCol3"))}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <h2>${escapeHtml(manualT(lang, "shTunH2"))}</h2>
      <div class="grid-2">
        <div class="box">
          <h3><span class="badge">I</span> ${escapeHtml(manualT(lang, "shPos1T"))}</h3>
          <p>${escapeHtml(manualT(lang, "shPos1P"))}</p>
        </div>
        <div class="box">
          <h3><span class="badge">II</span> ${escapeHtml(manualT(lang, "shPos2T"))}</h3>
          <p>${escapeHtml(manualT(lang, "shPos2P"))}</p>
        </div>
        <div class="box">
          <h3><span class="badge">III</span> ${escapeHtml(manualT(lang, "shPos3T"))}</h3>
          <p>${escapeHtml(manualT(lang, "shPos3P"))}</p>
        </div>
        <div class="box">
          <h3><span class="badge">24-TET</span> ${escapeHtml(manualT(lang, "shQtT"))}</h3>
          <p>${escapeHtml(manualT(lang, "shQtP"))}</p>
        </div>
      </div>`;
  } else if (sheetKind === "maqamat") {
    title = manualT(lang, "shMaqTitle");
    const mRows = maqamat.map((raw) => {
      const m = localizeEntity(lang, raw);
      const ajnas = [m.lower_jins, m.upper_jins_asc].filter(Boolean).join(" + ");
      const degs = Array.isArray(raw.degrees) ? raw.degrees.join(" – ") : "";
      return `<tr><td><strong>${escapeHtml(m.name)}</strong></td><td>${escapeHtml(ajnas)}</td><td>${escapeHtml(degs)}</td><td>${escapeHtml(m.description || "")}</td></tr>`;
    }).join("");

    const iRows = iqaat.map((raw) => {
      const iq = localizeEntity(lang, raw);
      const pattern = Array.isArray(raw.pattern) ? raw.pattern.join(" · ") : (raw.beats || "");
      return `<tr><td><strong>${escapeHtml(iq.name)}</strong></td><td>${escapeHtml(raw.meter || "")}</td><td>${escapeHtml(pattern)}</td></tr>`;
    }).join("");

    body = `
      <h2>${escapeHtml(manualT(lang, "shMaqH1"))}</h2>
      <table>
        <thead><tr><th>${escapeHtml(manualT(lang, "shMaqCol1"))}</th><th>${escapeHtml(manualT(lang, "shMaqCol2"))}</th><th>${escapeHtml(manualT(lang, "shMaqCol3"))}</th><th>${escapeHtml(manualT(lang, "shMaqCol4"))}</th></tr></thead>
        <tbody>${mRows}</tbody>
      </table>
      <h2>${escapeHtml(manualT(lang, "shMaqH2"))}</h2>
      <table>
        <thead><tr><th>${escapeHtml(manualT(lang, "shIqaCol1"))}</th><th>${escapeHtml(manualT(lang, "shIqaCol2"))}</th><th>${escapeHtml(manualT(lang, "shIqaCol3"))}</th></tr></thead>
        <tbody>${iRows}</tbody>
      </table>`;
  } else if (sheetKind === "routine") {
    title = manualT(lang, "shRoutTitle");
    body = `
      <p class="meta">${escapeHtml(manualT(lang, "shRoutIntro"))}</p>
      <div class="grid-2">
        <div class="box">
          <h3><span class="badge">01 · 5 min</span> ${escapeHtml(manualT(lang, "shRout1T"))}</h3>
          <ul>
            <li>${escapeHtml(manualT(lang, "shRout1B1"))}</li>
            <li>${escapeHtml(manualT(lang, "shRout1B2"))}</li>
          </ul>
        </div>
        <div class="box">
          <h3><span class="badge">02 · 7 min</span> ${escapeHtml(manualT(lang, "shRout2T"))}</h3>
          <ul>
            <li>${escapeHtml(manualT(lang, "shRout2B1"))}</li>
            <li>${escapeHtml(manualT(lang, "shRout2B2"))}</li>
          </ul>
        </div>
        <div class="box">
          <h3><span class="badge">03 · 8 min</span> ${escapeHtml(manualT(lang, "shRout3T"))}</h3>
          <ul>
            <li>${escapeHtml(manualT(lang, "shRout3B1"))}</li>
            <li>${escapeHtml(manualT(lang, "shRout3B2"))}</li>
          </ul>
        </div>
        <div class="box">
          <h3><span class="badge">04 · 10 min</span> ${escapeHtml(manualT(lang, "shRout4T"))}</h3>
          <ul>
            <li>${escapeHtml(manualT(lang, "shRout4B1"))}</li>
            <li>${escapeHtml(manualT(lang, "shRout4B2"))}</li>
          </ul>
        </div>
      </div>`;
  } else {
    title = manualT(lang, "shFullTitle");
    body = MANUAL_CHAPTERS.map((ch) => {
      const loc = getLocalizedManualChapter(lang, ch);
      const secs = (loc.sections || []).map((s) => {
        const ps = (s.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
        const bl = s.bullets || [];
        const ul = bl.length ? `<ul>${bl.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : "";
        return `<h3>${escapeHtml(s.heading)}</h3>${ps}${ul}`;
      }).join("");
      return `<h2>${ch.number}. ${escapeHtml(loc.title)}</h2><p class="meta">${escapeHtml(loc.summary)}</p>${secs}`;
    }).join("");
  }

  const html = `<!DOCTYPE html>
<html lang="${escapeHtml(htmlLang)}" dir="${isRtl ? "rtl" : "ltr"}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1f1712; background: #fffdf9; margin: 24px; line-height: 1.5; }
    header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #8f5e1c; padding-bottom: 8px; margin-bottom: 16px; gap: 12px; }
    h1 { font-size: 20px; margin: 0; color: #2b1d12; }
    h2 { font-size: 15px; margin: 18px 0 8px; color: #7a4b14; border-bottom: 1px solid #e4d5be; padding-bottom: 4px; }
    h3 { font-size: 13px; margin: 10px 0 4px; color: #3d2817; }
    p, li { font-size: 12px; }
    .meta { color: #6d5b49; font-size: 11.5px; margin-top: 0; }
    .badge { display: inline-block; background: #f4ead6; color: #7a4b14; border: 1px solid #d7be91; border-radius: 4px; padding: 1px 6px; font-size: 10.5px; font-weight: 700; margin-inline-end: 6px; }
    table { width: 100%; border-collapse: collapse; margin: 8px 0 14px; font-size: 11.5px; }
    th, td { border: 1px solid #decfae; padding: 6px 8px; text-align: start; vertical-align: top; }
    th { background: #f8f1e4; color: #4d341c; font-weight: 700; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .box { border: 1px solid #decfae; border-radius: 8px; padding: 10px 12px; background: #fffaf2; break-inside: avoid; }
    .print-note { font-size: 11px; color: #6d5b49; }
    @media print { .print-note { display: none; } body { margin: 12mm; } }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(title)}</h1>
    <span class="print-note">${escapeHtml(manualT(lang, "printHint"))}</span>
  </header>
  ${body}
</body>
</html>`;
  return { title, html };
}

function openPrintableReferenceSheet(sheetKind, ctx) {
  const lang = ctx?.lang || "pt";
  try {
    const { html } = buildReferenceSheetHtml(sheetKind, ctx);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank", "noopener");
    if (!win) {
      const a = document.createElement("a");
      a.href = url;
      a.download = `oud-visualizer-${sheetKind}-${lang}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(manualT(lang, "popupBlocked"), { type: "info", icon: "printer", durationMs: 2600 });
    } else {
      showToast(manualT(lang, "sheetOpened"), { type: "success", icon: "printer", durationMs: 2600 });
    }
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  } catch {
    showToast(manualT(lang, "sheetError"), { type: "error", durationMs: 2200 });
  }
}

export function createManualModalController(deps) {
  let activeChapterId = MANUAL_CHAPTERS[0].id;
  let searchQuery = "";

  function getLang() {
    return deps.getState?.()?.lang || "pt";
  }

  function closeModal() {
    const el = document.getElementById("sa-manual-modal");
    if (el) el.remove();
  }

  function renderModalContent(modal) {
    const lang = getLang();
    const filtered = searchManualChapters(lang, searchQuery);
    if (filtered.length && !filtered.some((c) => c.id === activeChapterId)) {
      activeChapterId = filtered[0].id;
    }
    const current = filtered.find((c) => c.id === activeChapterId) || filtered[0] || null;
    const locCur = current ? getLocalizedManualChapter(lang, current) : null;

    const navHtml = filtered.length
      ? filtered.map((ch) => {
          const active = current && ch.id === current.id ? "is-active" : "";
          return `
            <button type="button" class="sa-manual-nav-btn ${active}" data-manual-chapter="${ch.id}">
              <span class="sa-manual-nav-num">${ch.number}</span>
              <span class="sa-manual-nav-title">${escapeHtml(getLocalizedManualChapter(lang, ch).title)}</span>
            </button>`;
        }).join("")
      : `<div class="sa-manual-empty">${escapeHtml(manualT(lang, "noMatch"))}</div>`;

    const bodyHtml = current
      ? `
        <article class="sa-manual-article">
          <div class="sa-manual-article-head">
            <span class="sa-manual-chapter-kicker">${uiIcon(current.icon, { size: 15 })} ${escapeHtml(manualT(lang, "chapterWord"))} ${current.number} / ${MANUAL_CHAPTERS.length}</span>
            <h3>${escapeHtml(locCur.title)}</h3>
            <p class="sa-manual-summary">${escapeHtml(locCur.summary)}</p>
          </div>
          ${(locCur.sections || []).map((sec) => `
            <section class="sa-manual-section">
              <h4>${escapeHtml(sec.heading)}</h4>
              ${(sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
              ${(sec.bullets || []).length
                ? `<ul>${(sec.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                : ""}
            </section>
          `).join("")}
        </article>`
      : `<div class="sa-manual-empty">${escapeHtml(manualT(lang, "tryOther"))}</div>`;

    const navHost = modal.querySelector("#sa-manual-nav");
    const bodyHost = modal.querySelector("#sa-manual-body");
    if (navHost) navHost.innerHTML = navHtml;
    if (bodyHost) bodyHost.innerHTML = bodyHtml;

    modal.querySelectorAll("[data-manual-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapterId = btn.getAttribute("data-manual-chapter") || MANUAL_CHAPTERS[0].id;
        renderModalContent(modal);
      });
    });
  }

  function openModal(initialChapterId = null) {
    if (typeof document === "undefined") return;
    if (initialChapterId && MANUAL_CHAPTERS.some((c) => c.id === initialChapterId)) {
      activeChapterId = initialChapterId;
    }
    searchQuery = "";

    let modal = document.getElementById("sa-manual-modal");
    if (modal) modal.remove();

    const lang = getLang();
    modal = document.createElement("div");
    modal.id = "sa-manual-modal";
    modal.className = "sa-modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", manualT(lang, "modalTitle"));

    modal.innerHTML = `
      <div class="sa-modal-card sa-manual-card">
        <div class="sa-modal-head">
          <div class="sa-manual-head-title">
            <strong>${uiIcon("books", { size: 17 })} ${escapeHtml(manualT(lang, "modalTitle"))}</strong>
            <small>${escapeHtml(manualT(lang, "modalSub"))}</small>
          </div>
          <button type="button" id="sa-manual-close" class="sa-icon-close-btn" aria-label="${escapeHtml(manualT(lang, "close"))}">✕</button>
        </div>

        <div class="sa-manual-toolbar">
          <input
            type="search"
            id="sa-manual-search"
            class="sa-manual-search-input"
            placeholder="${escapeHtml(manualT(lang, "searchPh"))}"
            autocomplete="off"
          />
          <div class="sa-manual-sheets-bar" role="group" aria-label="${escapeHtml(manualT(lang, "sheetsAria"))}">
            <span class="sa-manual-sheets-lbl">${uiIcon("printer", { size: 14 })} ${escapeHtml(manualT(lang, "printPdfLbl"))}</span>
            <button type="button" class="sa-mini-chip" data-print-sheet="tunings">${escapeHtml(manualT(lang, "sheetTunings"))}</button>
            <button type="button" class="sa-mini-chip" data-print-sheet="maqamat">${escapeHtml(manualT(lang, "sheetMaqamat"))}</button>
            <button type="button" class="sa-mini-chip" data-print-sheet="routine">${escapeHtml(manualT(lang, "sheetRoutine"))}</button>
            <button type="button" class="sa-mini-chip" data-print-sheet="full">${escapeHtml(manualT(lang, "sheetFull"))}</button>
          </div>
        </div>

        <div class="sa-manual-layout">
          <nav id="sa-manual-nav" class="sa-manual-nav" aria-label="${escapeHtml(manualT(lang, "navAria"))}"></nav>
          <div id="sa-manual-body" class="sa-manual-body" tabindex="0"></div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    renderModalContent(modal);

    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) closeModal();
    });
    modal.querySelector("#sa-manual-close")?.addEventListener("click", closeModal);

    const searchInput = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-manual-search"));
    searchInput?.addEventListener("input", () => {
      searchQuery = searchInput.value || "";
      renderModalContent(modal);
    });

    modal.querySelectorAll("[data-print-sheet]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = /** @type {"tunings"|"maqamat"|"routine"|"full"} */ (btn.getAttribute("data-print-sheet") || "full");
        openPrintableReferenceSheet(kind, { lang: getLang(), DB: deps.DB });
      });
    });

    window.setTimeout(() => searchInput?.focus(), 40);
  }

  return {
    openModal,
    closeModal
  };
}
