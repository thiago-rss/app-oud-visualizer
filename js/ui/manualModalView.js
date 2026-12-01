// @ts-check
/**
 * manualModalView.js — Leitor Integrado do Manual Bilíngue & Cartões Imprimíveis (v5.0.0)
 *
 * - Navegação por capítulos + busca instantânea em tempo real (PT/EN)
 * - Pranchas/Cartões de referência imprimíveis (Print-to-PDF) 100% livres de script inline (CSP-safe)
 */
import { MANUAL_CHAPTERS, searchManualChapters } from "../core/manualContent.js";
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
  const en = ctx?.lang === "en";
  const DB = ctx?.DB || {};

  const printCss = `
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #18181b;
      background: #ffffff;
      margin: 0;
      padding: 24px 28px;
      line-height: 1.48;
      font-size: 13px;
    }
    header {
      border-bottom: 2px solid #9a6b24;
      padding-bottom: 10px;
      margin-bottom: 18px;
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
    }
    h1 { margin: 0; font-size: 20px; color: #1f1b16; }
    h2 { margin: 18px 0 8px; font-size: 15px; color: #7c5216; border-bottom: 1px solid #e4ddd0; padding-bottom: 4px; }
    h3 { margin: 12px 0 5px; font-size: 13.5px; color: #27272a; }
    p { margin: 0 0 8px; }
    ul { margin: 4px 0 10px 18px; padding: 0; }
    li { margin-bottom: 4px; }
    .meta { font-size: 11.5px; color: #52525b; }
    table { width: 100%; border-collapse: collapse; margin: 8px 0 16px; font-size: 12px; }
    th, td { border: 1px solid #d4d4d8; padding: 6px 8px; text-align: left; vertical-align: top; }
    th { background: #f8f5ee; color: #3f311b; font-weight: 600; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .card { border: 1px solid #d6cfc2; border-radius: 8px; padding: 10px 12px; background: #fcfbf8; break-inside: avoid; }
    .badge { display: inline-block; padding: 1px 6px; border-radius: 4px; background: #f3ead7; color: #6a4612; font-weight: 600; font-size: 11px; }
    footer { margin-top: 22px; padding-top: 8px; border-top: 1px solid #e4e4e7; font-size: 11px; color: #71717a; display: flex; justify-content: space-between; }
    @media print {
      body { padding: 10mm 12mm; }
      .card, tr { break-inside: avoid; }
    }
  `;

  let title = "Oud Visualizer";
  let body = "";

  if (sheetKind === "tunings") {
    title = en ? "Pocket Card — Oud Tunings & Positions I-III" : "Cartão de Bolso — Afinações & Posições I–III do Oud";
    const tunings = Array.isArray(DB.tunings) ? DB.tunings : [];
    const rows = tunings.map((raw) => {
      const t = localizeEntity(en ? "en" : "pt", raw);
      const courses = Array.isArray(raw.courses)
        ? raw.courses.map((c) => escapeHtml(c.label || c.name || "")).join(" · ")
        : escapeHtml(t.subtitle || t.description || "");
      return `<tr><td><strong>${escapeHtml(t.name)}</strong></td><td>${courses || "—"}</td><td>${escapeHtml(t.description || "—")}</td></tr>`;
    }).join("");

    body = `
      <h2>${en ? "Standard 6-Course Tunings" : "Afinações Tradicionais de 6 Ordens"}</h2>
      <table>
        <thead><tr><th>${en ? "Tuning" : "Afinação"}</th><th>${en ? "Courses (Low -> High)" : "Ordens (Grave -> Aguda)"}</th><th>${en ? "Tradition & Use" : "Tradição & Uso"}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>

      <h2>${en ? "Anatomical Fingerboard Positions (24-TET)" : "Mapa das Posições Anatômicas no Braço (24-TET)"}</h2>
      <div class="grid-2">
        <div class="card">
          <h3><span class="badge">I</span> ${en ? "1st Position (Open / Nut)" : "1ª Posição (Aberta / Pestana)"}</h3>
          <p>${en ? "Quarter-tones 0 to 6 from the nut. Foundation for Ajnas Rast, Bayati, Kurd, Hijaz, and Nahawand using open courses as resonance anchors." : "Quartos de tom 0 a 6 a partir da pestana. Base para os Ajnas Rast, Bayati, Kurd, Hijaz e Nahawand aproveitando as cordas soltas como apoio acústico."}</p>
        </div>
        <div class="card">
          <h3><span class="badge">II</span> ${en ? "2nd Position (Mid-Neck / Pivot)" : "2ª Posição (Meio do Braço / Pivô)"}</h3>
          <p>${en ? "Quarter-tones 5 to 11. Ideal for reaching upper tetrachords (Ghammaz), smooth shifts (⇄P2), and closed-box transpositions (Taswir)." : "Quartos de tom 5 a 11. Ideal para alcançar o tetracorde superior (Ghammaz), transições suaves (⇄P2) e transposições fechadas (Taswir)."}</p>
        </div>
        <div class="card">
          <h3><span class="badge">III</span> ${en ? "3rd Position (Body / Jawab)" : "3ª Posição (Tampo / Jawab)"}</h3>
          <p>${en ? "Quarter-tones 10 to 24 above the soundboard edge. Used for climax phrasing in Taqsim and upper-octave resolution." : "Quartos de tom 10 a 24 sobre o tampo. Usada para o clímax melódico do Taqsim e resoluções na oitava superior (Jawab)."}</p>
        </div>
        <div class="card">
          <h3><span class="badge">24-TET</span> ${en ? "Reading Quarter-Tones & Fingering" : "Leitura de Quartos de Tom & Dedilhado"}</h3>
          <p>${en ? "Half-flat (b/2 or -) sits ~50 cents below the natural note (traditional cents_dev adjusts E- and B- slightly lower in Bayati/Rast). Use index (1), middle (2), ring (3), and pinky (4) without collapsing the wrist." : "O meio-bemol (-) fica ~50 cents abaixo da nota natural (os cents_dev tradicionais ajustam E- e B- ligeiramente mais baixos em Bayati/Rast). Mantenha o pulso alinhado entre os dedos 1, 2, 3 e 4."}</p>
        </div>
      </div>
    `;
  } else if (sheetKind === "maqamat") {
    title = en ? "Quick Reference — 18 Maqamat & 15 Iqa'at" : "Mapa Rápido — 18 Maqamat & 15 Iqa'at";
    const maqRows = (Array.isArray(DB.maqamat) ? DB.maqamat : []).map((raw) => {
      const m = localizeEntity(en ? "en" : "pt", raw);
      const ints = Array.isArray(raw.intervals_asc) ? raw.intervals_asc.join(", ") : "";
      const degs = Array.isArray(raw.degrees) ? raw.degrees.join(" · ") : "";
      const jins = [raw.lower_jins, raw.upper_jins].filter(Boolean).join(" + ");
      return `<tr><td><strong>${escapeHtml(m.name)}</strong></td><td>${escapeHtml(jins || "—")}</td><td>${escapeHtml(degs || "—")}</td><td><code>${escapeHtml(ints)}</code></td></tr>`;
    }).join("");

    const iqaRows = (Array.isArray(DB.iqaat) ? DB.iqaat : []).map((raw) => {
      const iq = localizeEntity(en ? "en" : "pt", raw);
      const pat = Array.isArray(raw.pattern)
        ? raw.pattern.map((s) => (s.stroke === "REST" ? "·" : s.stroke)).join(" ")
        : "";
      return `<tr><td><strong>${escapeHtml(iq.name)}</strong></td><td>${escapeHtml(raw.meter || raw.timeSignature || "—")}</td><td><code>${escapeHtml(pat)}</code></td></tr>`;
    }).join("");

    body = `
      <h2>${en ? "Classical Maqamat (24-TET Intervals)" : "Maqamat Clássicos (Estrutura 24-TET)"}</h2>
      <table>
        <thead><tr><th>Maqam</th><th>${en ? "Ajnas (Lower + Upper)" : "Ajnas (Base + Superior)"}</th><th>${en ? "Degrees" : "Graus"}</th><th>${en ? "Steps (q)" : "Passos (q)"}</th></tr></thead>
        <tbody>${maqRows}</tbody>
      </table>

      <h2>${en ? "Rhythmic Cycles (Iqa'at)" : "Ciclos Rítmicos (Iqa'at)"}</h2>
      <table>
        <thead><tr><th>Iqa'</th><th>${en ? "Meter" : "Compasso"}</th><th>${en ? "Stroke Pattern (DUM / TAK / KAH)" : "Padrão de Golpes (DUM / TAK / KAH)"}</th></tr></thead>
        <tbody>${iqaRows}</tbody>
      </table>
    `;
  } else if (sheetKind === "routine") {
    title = en ? "Daily 30-Minute Oud Practice Blueprint" : "Roteiro Diário de Prática no Oud (30 Minutos)";
    body = `
      <p>${en ? "A balanced daily routine combining tuning precision, Risha dexterity, microtonal ear training, repertoire, and improvisation inside Oud Visualizer." : "Uma rotina equilibrada combinando afinação precisa, destreza de Risha, ouvido microtonal, repertório e improvisação com o Oud Visualizer."}</p>
      <div class="grid-2">
        <div class="card">
          <h3><span class="badge">01 · 5 min</span> ${en ? "Tuning & Open-String Resonance" : "Afinação & Ressonância nas Cordas Soltas"}</h3>
          <ul>
            <li>${en ? "Open Live Tuner (6-Course mode + ±4¢ Strobe) and calibrate A4." : "Abra o Afinador ao Vivo (6 Ordens + Estrobo ±4¢) e confira o Diapasão A4."}</li>
            <li>${en ? "Play slow downstrokes (Sadda ↓) on each open course, checking even balance across both strings of each pair." : "Toque golpes lentos para baixo (Sadda ↓) em cada ordem solta buscando igualdade entre o par de cordas."}</li>
          </ul>
        </div>
        <div class="card">
          <h3><span class="badge">02 · 7 min</span> ${en ? "Risha & Speed Trainer" : "Técnica de Risha & Speed Trainer"}</h3>
          <ul>
            <li>${en ? "Open Study Guide -> Practice tab and select the active lesson's Risha pattern." : "Abra Guia de Estudos -> aba Praticar e selecione o padrão de Risha da lição ativa."}</li>
            <li>${en ? "Enable Count-in and Speed Trainer (+4 BPM every 2 cycles), keeping wrist relaxed." : "Ative Count-in e Speed Trainer (+4 BPM a cada 2 ciclos), mantendo o pulso solto."}</li>
          </ul>
        </div>
        <div class="card">
          <h3><span class="badge">03 · 8 min</span> ${en ? "Maqam Intonation & Call & Response" : "Intonação do Maqam & Call & Response"}</h3>
          <ul>
            <li>${en ? "Turn on Drone on the Qarar and run YIN Checkpoints in Maqam 24-TET mode." : "Ligue o Drone no Qarar e valide os Checkpoints YIN no modo Maqam 24-TET."}</li>
            <li>${en ? "Practice 3 rounds of Call & Response at 0.65x -> 0.85x -> 1.0x targeting < ±10¢." : "Pratique 3 rodadas de Call & Response em 0.65x -> 0.85x -> 1.0x buscando precisão < ±10¢."}</li>
          </ul>
        </div>
        <div class="card">
          <h3><span class="badge">04 · 10 min</span> ${en ? "Dulab / Repertoire & Taqsim X-Ray" : "Dulab / Repertório & Raio-X de Taqsim"}</h3>
          <ul>
            <li>${en ? "Loop a Dulab or Sama'i section over its Iqa' with humanized groove." : "Estude em loop uma seção de Dulab ou Sama'i sobre o Iqa' correspondente."}</li>
            <li>${en ? "Finish with 2 minutes of free Taqsim recorded in the Melograph and log +10 min in My Progress." : "Finalize com 2 minutos de Taqsim livre no Melógrafo e registre +10 min em Meu Progresso."}</li>
          </ul>
        </div>
      </div>
    `;
  } else {
    title = en ? "App Oud Visualizer — Complete User Manual (v5.0.0)" : "App Oud Visualizer — Manual Completo do Usuário (v5.0.0)";
    body = MANUAL_CHAPTERS.map((ch) => {
      const secs = ch.sections.map((s) => {
        const ps = (en ? s.paragraphsEn : s.paragraphsPt).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
        const bl = (en ? s.bulletsEn : s.bulletsPt) || [];
        const ul = bl.length ? `<ul>${bl.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : "";
        return `<h3>${escapeHtml(en ? s.headingEn : s.headingPt)}</h3>${ps}${ul}`;
      }).join("");
      return `<h2>${ch.number}. ${escapeHtml(en ? ch.titleEn : ch.titlePt)}</h2><p class="meta">${escapeHtml(en ? ch.summaryEn : ch.summaryPt)}</p>${secs}`;
    }).join("");
  }

  const html = `<!DOCTYPE html>
<html lang="${en ? "en" : "pt-BR"}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>${printCss}</style>
</head>
<body>
  <header>
    <h1>${escapeHtml(title)}</h1>
    <span class="meta">App Oud Visualizer · v5.0.0</span>
  </header>
  <main>${body}</main>
  <footer>
    <span>Oud Visualizer 24-TET Studio</span>
    <span>${en ? "Use Browser Print (Cmd/Ctrl + P) -> Save as PDF" : "Use Imprimir (Cmd/Ctrl + P) -> Salvar como PDF"}</span>
  </footer>
</body>
</html>`;

  return { title, html };
}

/**
 * Abre a prancha/cartão em nova aba limpa (Blob URL, 100% CSP-safe) e aciona impressão.
 * @param {"tunings"|"maqamat"|"routine"|"full"} sheetKind
 * @param {{ lang: "pt"|"en", DB: any }} ctx
 */
function openPrintableReferenceSheet(sheetKind, ctx) {
  const en = ctx?.lang === "en";
  try {
    const { html } = buildReferenceSheetHtml(sheetKind, ctx);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank", "noopener");
    if (!win) {
      // Fallback para download direto se pop-up estiver bloqueado
      const a = document.createElement("a");
      a.href = url;
      a.download = `oud-visualizer-${sheetKind}-${en ? "en" : "pt"}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(
        en ? "Pop-up blocked — printable sheet downloaded (.html)" : "Pop-up bloqueado — prancha baixada (.html)",
        { type: "info", icon: "printer", durationMs: 2600 }
      );
    } else {
      showToast(
        en ? "Printable sheet opened — press Cmd/Ctrl+P to Save as PDF" : "Prancha aberta — pressione Cmd/Ctrl+P para salvar em PDF",
        { type: "success", icon: "printer", durationMs: 2800 }
      );
    }
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch {
    showToast(en ? "Could not open printable sheet" : "Não foi possível abrir a prancha imprimível", { type: "error", durationMs: 2200 });
  }
}

/**
 * Controlador do modal integrado de Manual Bilíngue & Cartões Imprimíveis.
 * @param {{ getState: () => any, DB: any }} deps
 */
export function createManualModalController(deps) {
  let activeChapterId = MANUAL_CHAPTERS[0].id;
  let searchQuery = "";

  function isEn() {
    return deps.getState?.()?.lang === "en";
  }

  function closeModal() {
    const el = document.getElementById("sa-manual-modal");
    if (el) el.remove();
  }

  function renderModalContent(modal) {
    const en = isEn();
    const filtered = searchManualChapters(en ? "en" : "pt", searchQuery);
    if (filtered.length && !filtered.some((c) => c.id === activeChapterId)) {
      activeChapterId = filtered[0].id;
    }
    const current = filtered.find((c) => c.id === activeChapterId) || filtered[0] || null;

    const navHtml = filtered.length
      ? filtered.map((ch) => {
          const active = current && ch.id === current.id ? "is-active" : "";
          return `
            <button type="button" class="sa-manual-nav-btn ${active}" data-manual-chapter="${ch.id}">
              <span class="sa-manual-nav-num">${ch.number}</span>
              <span class="sa-manual-nav-title">${escapeHtml(en ? ch.titleEn : ch.titlePt)}</span>
            </button>`;
        }).join("")
      : `<div class="sa-manual-empty">${en ? "No chapters match your search." : "Nenhum capítulo encontrado para essa busca."}</div>`;

    const bodyHtml = current
      ? `
        <article class="sa-manual-article">
          <div class="sa-manual-article-head">
            <span class="sa-manual-chapter-kicker">${uiIcon(current.icon, { size: 15 })} ${en ? "Chapter" : "Capítulo"} ${current.number} / ${MANUAL_CHAPTERS.length}</span>
            <h3>${escapeHtml(en ? current.titleEn : current.titlePt)}</h3>
            <p class="sa-manual-summary">${escapeHtml(en ? current.summaryEn : current.summaryPt)}</p>
          </div>
          ${current.sections.map((sec) => `
            <section class="sa-manual-section">
              <h4>${escapeHtml(en ? sec.headingEn : sec.headingPt)}</h4>
              ${(en ? sec.paragraphsEn : sec.paragraphsPt).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
              ${((en ? sec.bulletsEn : sec.bulletsPt) || []).length
                ? `<ul>${((en ? sec.bulletsEn : sec.bulletsPt) || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                : ""}
            </section>
          `).join("")}
        </article>`
      : `<div class="sa-manual-empty">${en ? "Try another keyword (e.g., Maqam, DI, Risha, Backup, iPhone)." : "Tente outro termo (ex.: Maqam, Linha DI, Risha, Backup, iPhone)."}</div>`;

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

    const en = isEn();
    modal = document.createElement("div");
    modal.id = "sa-manual-modal";
    modal.className = "sa-modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", en ? "User Manual & Printable Reference Sheets" : "Manual de Instruções & Cartões Imprimíveis");

    modal.innerHTML = `
      <div class="sa-modal-card sa-manual-card">
        <div class="sa-modal-head">
          <div class="sa-manual-head-title">
            <strong>${uiIcon("books", { size: 17 })} ${en ? "User Manual & Reference Sheets" : "Manual de Instruções & Pranchas"}</strong>
            <small>${en ? "Complete v5.0.0 Guide · Offline & Printable" : "Guia Completo v5.0.0 · Offline e Imprimível"}</small>
          </div>
          <button type="button" id="sa-manual-close" class="sa-icon-close-btn" aria-label="${en ? "Close" : "Fechar"}">✕</button>
        </div>

        <div class="sa-manual-toolbar">
          <input
            type="search"
            id="sa-manual-search"
            class="sa-manual-search-input"
            placeholder="${en ? "Search manual (e.g. 24-TET, Line DI, Risha, iPhone, Backup)..." : "Buscar no manual (ex.: 24-TET, Linha DI, Risha, iPhone, Backup)..."}"
            autocomplete="off"
          />
          <div class="sa-manual-sheets-bar" role="group" aria-label="${en ? "Printable reference cards" : "Cartões de referência imprimíveis"}">
            <span class="sa-manual-sheets-lbl">${uiIcon("printer", { size: 14 })} ${en ? "Print / PDF:" : "Imprimir / PDF:"}</span>
            <button type="button" class="sa-mini-chip" data-print-sheet="tunings">${en ? "Tunings & Positions" : "Afinações & Posições"}</button>
            <button type="button" class="sa-mini-chip" data-print-sheet="maqamat">${en ? "18 Maqamat & 15 Iqa'at" : "18 Maqamat & 15 Iqa'at"}</button>
            <button type="button" class="sa-mini-chip" data-print-sheet="routine">${en ? "30-Min Routine" : "Roteiro 30 min"}</button>
            <button type="button" class="sa-mini-chip" data-print-sheet="full">${en ? "Full Manual" : "Manual Completo"}</button>
          </div>
        </div>

        <div class="sa-manual-layout">
          <nav id="sa-manual-nav" class="sa-manual-nav" aria-label="${en ? "Manual chapters" : "Capítulos do manual"}"></nav>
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
        openPrintableReferenceSheet(kind, { lang: isEn() ? "en" : "pt", DB: deps.DB });
      });
    });

    window.setTimeout(() => searchInput?.focus(), 40);
  }

  return {
    openModal,
    closeModal
  };
}
