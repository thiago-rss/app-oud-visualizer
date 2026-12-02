// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
/**
 * chordBuilderView.js — Assistente Interativo de Construção de Acordes 24-TET (v4.0.0)
 */

import {
  normalizeChordIntervals,
  identifyBuiltChord,
  findCompatibleModesForChord,
  loadSavedCustomChords,
  saveCustomChordRecord,
  deleteCustomChordRecord,
  syncCustomChordsIntoDb
} from "../core/chordBuilder.js";
import { showToast } from "./toastView.js";

const THIRD_OPTS = [
  { q: null, pt: "Sem 3ª", en: "No 3rd" },
  { q: 4, pt: "sus2 (2)", en: "sus2 (2)" },
  { q: 6, pt: "Menor (b3)", en: "Minor (b3)" },
  { q: 7, pt: "Neutra (3-)", en: "Neutral (3-)" },
  { q: 8, pt: "Maior (3)", en: "Major (3)" },
  { q: 10, pt: "sus4 (4)", en: "sus4 (4)" }
];

const FIFTH_OPTS = [
  { q: null, pt: "Sem 5ª", en: "No 5th" },
  { q: 12, pt: "Diminuta (b5)", en: "Flat 5 (b5)" },
  { q: 13, pt: "Neutra (5-)", en: "Neutral (5-)" },
  { q: 14, pt: "Justa (5)", en: "Perfect (5)" },
  { q: 16, pt: "Aumentada (#5)", en: "Aug (#5)" }
];

const SEVENTH_OPTS = [
  { q: null, pt: "Nenhuma", en: "None" },
  { q: 18, pt: "6ª (6)", en: "6th (6)" },
  { q: 20, pt: "7ª Menor (b7)", en: "Minor 7 (b7)" },
  { q: 21, pt: "7ª Neutra (7-)", en: "Neutral 7 (7-)" },
  { q: 22, pt: "7ª Maior (7)", en: "Major 7 (7)" }
];

const COLOR_OPTS = [
  { q: 2, label: "b2 / b9" },
  { q: 3, label: "2- (Bayati)" },
  { q: 4, label: "9" },
  { q: 10, label: "11 / 4" },
  { q: 12, label: "#11" },
  { q: 16, label: "b13" }
];

export function createChordBuilderController(deps) {
  syncCustomChordsIntoDb(deps.DB);

  let rootQ = 0;
  /** @type {number | null} */
  let selThird = 8;
  /** @type {number | null} */
  let selFifth = 14;
  /** @type {number | null} */
  let selSeventh = null;
  /** @type {Set<number>} */
  const selColors = new Set();

  const isEn = () => deps.getState?.()?.lang !== "pt";

  function getBuiltIntervals() {
    const raw = [0];
    if (selThird !== null) raw.push(selThird);
    if (selFifth !== null) raw.push(selFifth);
    if (selSeventh !== null) raw.push(selSeventh);
    selColors.forEach((q) => raw.push(q));
    return normalizeChordIntervals(raw);
  }

  function computeChordFreqs(intervalsQ, rQ) {
    const a4Scale = (Number(deps.getA4Hz?.()) || 440) / 440;
    const baseAbsQ = 24 + ((rQ % 24) + 24) % 24;
    return intervalsQ.map((q) => {
      const absQ = baseAbsQ + q;
      return 65.40639132514966 * a4Scale * Math.pow(2, (absQ * 50) / 1200);
    });
  }

  function auditionChord(arpeggio = false) {
    const freqs = computeChordFreqs(getBuiltIntervals(), rootQ);
    deps.onSuspendPitch?.(arpeggio ? freqs.length * 220 + 500 : 950);
    freqs.forEach((hz, idx) => {
      const delay = arpeggio ? idx * 175 : idx * 38;
      window.setTimeout(() => {
        deps.playFreq?.(hz, arpeggio ? 1.15 : 1.35);
      }, delay);
    });
  }

  function projectToNeck(customId, customRecord) {
    const st = deps.getState?.() || {};
    const info = identifyBuiltChord(getBuiltIntervals(), (deps.getPitchClasses24?.() || [])[rootQ]?.flat || "C");
    const id = customId || "chord_custom_live";
    const rec = customRecord || {
      id,
      name: `${uiIcon("sparkle", { size: 14 })} ${info.symbol} — ${isEn() ? info.nameEn : info.namePt}`,
      short_symbol: info.shortSymbol,
      description: `${isEn() ? "Built chord" : "Acorde construído"} (${info.degrees.join(" – ")}).`,
      traditional_root_q: rootQ,
      intervals_q: info.intervalsQ,
      degrees: info.degrees,
      cents_dev: {},
      bridge_maqam: "maqam_rast",
      bridge_text: info.isMicrotonal ? "24-TET" : "12-TET"
    };

    if (deps.DB && Array.isArray(deps.DB.chords)) {
      const idx = deps.DB.chords.findIndex((c) => c.id === id);
      if (idx >= 0) deps.DB.chords[idx] = rec;
      else deps.DB.chords.push(rec);
    }

    deps.onApplyBuiltChord?.(id, rootQ);
    showToast(
      isEn() ? `Projected on Oud: ${info.symbol}` : `Projetado no Oud: ${info.symbol}`,
      { type: "success", icon: "oud", durationMs: 1800 }
    );
  }

  function closeModal() {
    document.getElementById("sa-chord-builder-modal")?.remove();
  }

  function openModal() {
    if (typeof document === "undefined") return;
    const st = deps.getState?.() || {};
    rootQ = ((Number(st.rootQ) || 0) % 24 + 24) % 24;

    let modal = document.getElementById("sa-chord-builder-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sa-chord-builder-modal";
      modal.className = "sa-modal-backdrop";
      document.body.appendChild(modal);
    }

    const render = () => {
      const en = isEn();
      const pcs = deps.getPitchClasses24?.() || [];
      const rootPc = pcs[rootQ] || { flat: "C", arabic: "Rast" };
      const intervals = getBuiltIntervals();
      const info = identifyBuiltChord(intervals, rootPc.flat);
      const compat = findCompatibleModesForChord(intervals, deps.DB);
      const savedList = loadSavedCustomChords();

      const noteNames = intervals.map((q) => {
        const pc = pcs[(rootQ + q) % 24];
        return pc ? pc.flat : `${q}q`;
      });

      const rootOptions = pcs.map((pc) => `
        <option value="${pc.q}" ${pc.q === rootQ ? "selected" : ""}>${pc.flat} (${pc.arabic})${pc.micro ? " · ¼t" : ""}</option>
      `).join("");

      const mkGroup = (opts, curVal, attr) => opts.map((o) => `
        <button type="button" class="sa-mini-chip ${curVal === o.q ? "is-active" : ""}" ${attr}="${o.q === null ? "NONE" : o.q}">
          ${en ? o.en : o.pt}
        </button>
      `).join("");

      const colorsHtml = COLOR_OPTS.map((c) => `
        <button type="button" class="sa-mini-chip ${selColors.has(c.q) ? "is-active" : ""}" data-cb-color="${c.q}">
          ${c.label}
        </button>
      `).join("");

      const compatHtml = compat.length
        ? compat.map((m) => `<span class="sa-heat-chip">${m.name}</span>`).join("")
        : `<span style="font-size:0.75rem; color:var(--text-muted);">${en ? "Free / open chord" : "Acorde livre / aberto"}</span>`;

      const savedHtml = savedList.length
        ? savedList.map((c) => `
            <div class="sa-saved-tuning-row">
              <span><strong>${c.name}</strong> <small style="color:var(--text-muted);">(${(c.degrees || []).join("–")})</small></span>
              <span style="display:flex; gap:4px;">
                <button type="button" class="sa-mini-chip" data-cb-load="${c.id}">${uiIcon("oud", { size: 14 })} ${en ? "Use" : "Usar"}</button>
                <button type="button" class="sa-mini-chip" data-cb-del="${c.id}" aria-label="${en ? "Delete" : "Excluir"}">✕</button>
              </span>
            </div>
          `).join("")
        : `<p class="sa-empty-hint" style="margin:4px 0;">${en ? "No custom chords saved yet." : "Nenhum acorde customizado salvo ainda."}</p>`;

      modal.innerHTML = `
        <div class="sa-modal-card sa-lab-card" role="dialog" aria-modal="true" aria-label="${en ? "Chord Builder" : "Construtor de Acordes"}">
          <div class="sa-modal-header">
            <h3>${uiIcon("chords", { size: 14 })} ${en ? "Chord Builder" : "Construtor de Acordes"}</h3>
            <button type="button" class="sa-modal-close" id="sa-cb-close" aria-label="${en ? "Close" : "Fechar"}">✕</button>
          </div>
          <div class="sa-modal-body">
            <div class="sa-cb-preview">
              <div>
                <div class="sa-cb-symbol">${info.symbol}</div>
                <div class="sa-cb-name">${en ? info.nameEn : info.namePt}</div>
              </div>
              <div class="sa-cb-notes">
                <span><strong>${en ? "Notes:" : "Notas:"}</strong> ${noteNames.join(" · ")}</span>
                <span><strong>${en ? "Degrees:" : "Graus:"}</strong> ${info.degrees.join(" – ")}</span>
              </div>
            </div>

            <div class="sa-cb-grid">
              <div class="sa-cb-row">
                <label for="sa-cb-root">${en ? "Root Note (Qarar)" : "Nota Base (Qarar)"}</label>
                <select id="sa-cb-root" class="study-chapter-select">${rootOptions}</select>
              </div>
              <div class="sa-cb-row">
                <label>${en ? "3rd / Suspension" : "3ª / Suspensão"}</label>
                <div class="sa-cr-speeds">${mkGroup(THIRD_OPTS, selThird, "data-cb-third")}</div>
              </div>
              <div class="sa-cb-row">
                <label>${en ? "5th Quality" : "Qualidade da 5ª"}</label>
                <div class="sa-cr-speeds">${mkGroup(FIFTH_OPTS, selFifth, "data-cb-fifth")}</div>
              </div>
              <div class="sa-cb-row">
                <label>${en ? "6th / 7th" : "6ª / 7ª"}</label>
                <div class="sa-cr-speeds">${mkGroup(SEVENTH_OPTS, selSeventh, "data-cb-seventh")}</div>
              </div>
              <div class="sa-cb-row">
                <label>${en ? "Color Tones & Microtones" : "Coloridos & Tensões (Opcional)"}</label>
                <div class="sa-cr-speeds">${colorsHtml}</div>
              </div>
            </div>

            <div class="sa-cb-compat">
              <div class="sa-toolbar-label" style="margin-bottom:5px;">${en ? "Compatible Maqamat & Scales" : "Maqamat & Escalas Compatíveis"}</div>
              <div class="sa-melo-heatmap">${compatHtml}</div>
            </div>

            <div class="sa-dulab-controls" style="margin-top:12px;">
              <div class="sa-cr-speeds">
                <button type="button" id="sa-cb-strum" class="sa-pill-btn">${uiIcon("volume", { size: 14 })} ${en ? "Strum" : "Rasguear"}</button>
                <button type="button" id="sa-cb-arp" class="sa-pill-btn">${uiIcon("note", { size: 14 })} ${en ? "Arpeggiate" : "Arpejar"}</button>
              </div>
              <div class="sa-cr-speeds">
                <button type="button" id="sa-cb-save" class="sa-pill-btn">${uiIcon("save", { size: 14 })} ${en ? "Save to Dictionary" : "Salvar no Dicionário"}</button>
                <button type="button" id="sa-cb-project" class="sa-pill-btn is-active">${uiIcon("oud", { size: 14 })} ${en ? "Project on Oud" : "Projetar no Oud"}</button>
              </div>
            </div>

            <div class="sa-lab-saved-block" style="margin-top:12px;">
              <div class="sa-toolbar-label" style="margin-bottom:4px;">${en ? "Saved Custom Chords" : "Meus Acordes Salvos"}</div>
              <div class="sa-saved-tuning-list">${savedHtml}</div>
            </div>
          </div>
        </div>
      `;

      modal.querySelector("#sa-cb-close")?.addEventListener("click", closeModal);
      modal.querySelector("#sa-cb-root")?.addEventListener("change", (ev) => {
        rootQ = Number(/** @type {HTMLSelectElement} */ (ev.currentTarget).value) || 0;
        render();
      });
      modal.querySelectorAll("[data-cb-third]").forEach((b) => {
        b.addEventListener("click", () => {
          const v = b.getAttribute("data-cb-third");
          selThird = v === "NONE" ? null : Number(v);
          render();
        });
      });
      modal.querySelectorAll("[data-cb-fifth]").forEach((b) => {
        b.addEventListener("click", () => {
          const v = b.getAttribute("data-cb-fifth");
          selFifth = v === "NONE" ? null : Number(v);
          render();
        });
      });
      modal.querySelectorAll("[data-cb-seventh]").forEach((b) => {
        b.addEventListener("click", () => {
          const v = b.getAttribute("data-cb-seventh");
          selSeventh = v === "NONE" ? null : Number(v);
          render();
        });
      });
      modal.querySelectorAll("[data-cb-color]").forEach((b) => {
        b.addEventListener("click", () => {
          const q = Number(b.getAttribute("data-cb-color"));
          if (selColors.has(q)) selColors.delete(q);
          else selColors.add(q);
          render();
        });
      });
      modal.querySelector("#sa-cb-strum")?.addEventListener("click", () => auditionChord(false));
      modal.querySelector("#sa-cb-arp")?.addEventListener("click", () => auditionChord(true));
      modal.querySelector("#sa-cb-project")?.addEventListener("click", () => {
        projectToNeck();
        closeModal();
      });
      modal.querySelector("#sa-cb-save")?.addEventListener("click", () => {
        const id = `chord_custom_${Date.now().toString(36)}`;
        const rec = {
          id,
          name: `${uiIcon("sparkle", { size: 14 })} ${info.symbol} — ${en ? info.nameEn : info.namePt}`,
          short_symbol: info.shortSymbol,
          description: `${en ? "Custom chord" : "Acorde personalizado"} (${info.degrees.join(" – ")}).`,
          traditional_root_q: rootQ,
          intervals_q: info.intervalsQ,
          degrees: info.degrees,
          cents_dev: {},
          bridge_maqam: compat[0]?.kind === "MAQAM" ? compat[0].id : "maqam_rast",
          bridge_text: compat[0]?.name || (info.isMicrotonal ? "24-TET" : "12-TET")
        };
        saveCustomChordRecord(rec);
        syncCustomChordsIntoDb(deps.DB);
        showToast(en ? `Saved: ${info.symbol}` : `Acorde salvo no dicionário: ${info.symbol}`, { type: "success", icon: "save", durationMs: 1800 });
        render();
      });
      modal.querySelectorAll("[data-cb-load]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-cb-load") || "";
          const found = loadSavedCustomChords().find((c) => c.id === id);
          if (!found) return;
          rootQ = found.traditional_root_q ?? rootQ;
          projectToNeck(found.id, found);
          closeModal();
        });
      });
      modal.querySelectorAll("[data-cb-del]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-cb-del") || "";
          deleteCustomChordRecord(id);
          syncCustomChordsIntoDb(deps.DB);
          render();
        });
      });
    };

    modal.onclick = (ev) => {
      if (ev.target === modal) closeModal();
    };
    render();
  }

  return {
    openModal,
    closeModal
  };
}
