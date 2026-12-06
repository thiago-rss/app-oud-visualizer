import { toolT } from "../core/i18nToolsLocales.js";
// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
/**
 * modalLabView.js — Laboratório Modal: Comparador Visual (Diff) & Construtor Jins + Jins (v3.22.0)
 */

import {
  computeMaqamDiff,
  buildCustomMaqamFromAjnas,
  encodeCustomMaqamParam,
  loadCustomMaqamSpecs,
  saveCustomMaqamSpec,
  deleteCustomMaqamSpec,
  mergeCustomMaqamatIntoDb
} from "../core/modalLab.js";
import { showToast } from "./toastView.js";
import { escapeHtml as escapeLabHtml } from "../core/uiRuntime.js";
import { TEMPERAMENT_PROFILES, SAMPLE_SCALA_TEXT, getActiveTemperamentId, setActiveTemperamentId, getSavedCustomScl, saveCustomSclFromText, getTemperamentOffsetForRelQ } from "../core/scalaTuning.js";

/**
 * @param {{
 *   getState: () => any,
 *   DB: any,
 *   getPitchClasses24: () => any[],
 *   getA4Hz: () => number,
 *   playFreq: (freqHz: number, durSec?: number) => void,
 *   onApplyMaqam: (maqamId: string, rootQ?: number) => void,
 *   onCustomMaqamatChanged?: (selectedId?: string | null) => void,
 *   onCopyCustomMaqamLink?: (maqamObj: any) => void
 * }} deps
 */

const LAB_TAB_INTRO = {
  diff: {
    pt: {
      kicker: "Comparação Microtonal A / B",
      desc: "Sobreponha dois Maqamat na mesma tônica para enxergar notas compartilhadas, graus exclusivos e desvios exatos em cents — depois projete a comparação direto no espelho do Oud."
    },
    en: {
      kicker: "Microtonal A / B Comparison",
      desc: "Overlay two Maqamat on the same tonic to see shared pitches, exclusive degrees, and exact cent shifts — then project the comparison straight onto the Oud fingerboard."
    },
    es: {
      kicker: "Comparación Microtonal A / B",
      desc: "Superponga dos Maqamat sobre la misma tónica para ver notas compartidas, grados exclusivos y desvíos exactos en cents — y proyecte el mapa en el Oud."
    },
    fr: {
      kicker: "Comparaison Microtonale A / B",
      desc: "Superposez deux Maqamat sur la même tonique pour visualiser les notes communes, degrés exclusifs et écarts en cents — puis projetez la comparaison sur l'Oud."
    },
    ar: {
      kicker: "مقارنة المقامات الدقيقة (أ / ب)",
      desc: "قارن بين مقامين على نفس درجة الركوز لمعرفة النغمات المشتركة والدرجات الفارقة والفروق بالسنت، ثم اعرضها مباشرة على زند العود."
    },
    tr: {
      kicker: "Mikrotonal A / B Karşılaştırma",
      desc: "Aynı karar sesi üzerinde iki makamı üst üste koyarak ortak perdeleri, ayırt edici dereceleri ve sent farklarını görün — ardından ud klavyesine yansıtın."
    }
  },
  builder: {
    pt: {
      kicker: "Composição por Ajnas (Tetracordes / Pentacordes)",
      desc: "Combine um Jins inferior (raiz), o grau pivô (Ghammaz) e um Jins superior para criar escalas híbridas 24-TET, ouvir a prévia e salvar no seu catálogo."
    },
    en: {
      kicker: "Jins Composition (Tetrachords / Pentachords)",
      desc: "Combine a lower Jins (root), the pivot degree (Ghammaz), and an upper Jins to craft custom 24-TET scales, audition them, and save them to your catalog."
    },
    es: {
      kicker: "Composición por Ajnas (Tetracordios)",
      desc: "Combine un Jins inferior, el grado pivote (Ghammaz) y un Jins superior para crear escalas híbridas 24-TET, escucharlas y guardarlas en su catálogo."
    },
    fr: {
      kicker: "Composition par Ajnas (Tétracordes)",
      desc: "Associez un Jins inférieur, le degré pivot (Ghammaz) et un Jins supérieur pour créer des gammes hybrides 24-TET, les écouter et les enregistrer."
    },
    ar: {
      kicker: "تركيب المقامات بالأجناس",
      desc: "ادمج جنس الجذع مع درجة الغمّاز وجنس الفرع لإنشاء مقامات مخصصة بدقة 24-TET والاستماع إليها وحفظها في مكتبتك."
    },
    tr: {
      kicker: "Cins Birleştirme (Dörtlü / Beşli)",
      desc: "Alt cinsi, güçlü perdesini (Gammaz) ve üst cinsi birleştirerek özel 24-TET makamlar oluşturun, dinleyin ve kataloğunuza kaydedin."
    }
  },
  tuning: {
    pt: {
      kicker: "Afinação Histórica & Tabelas Scala (.scl)",
      desc: "Alterne entre 24-TET árabe, 53 komas turcas (Holdrian) e perfis regionais — ou importe um arquivo Scala (.scl) para recalibrar cada intervalo em cents."
    },
    en: {
      kicker: "Historical Temperaments & Scala (.scl)",
      desc: "Switch between Arabic 24-TET, Turkish 53-comma (Holdrian), and regional profiles — or import a Scala (.scl) file to recalibrate every interval in cents."
    },
    es: {
      kicker: "Temperamentos Históricos y Scala (.scl)",
      desc: "Alterne entre 24-TET árabe, 53 komas turcas (Holdrian) y perfiles regionales — o importe un archivo Scala (.scl) para recalibrar cada intervalo en cents."
    },
    fr: {
      kicker: "Tempéraments Historiques & Scala (.scl)",
      desc: "Basculez entre 24-TET arabe, 53 komas turcs (Holdrian) et profils régionaux — ou importez un fichier Scala (.scl) pour recalibrer chaque intervalle en cents."
    },
    ar: {
      kicker: "الدوزان التاريخي وملفات Scala (.scl)",
      desc: "بدّل بين نظام 24-TET العربي و53 كوما التركي والأنظمة الإقليمية، أو استورد ملف Scala (.scl) لمعايرة كل بُعد بالسنت."
    },
    tr: {
      kicker: "Tarihsel Akortlar ve Scala (.scl)",
      desc: "Arap 24-TET, Türk 53-koma (Holdrian) ve bölgesel profiller arasında geçiş yapın veya her aralığı sent cinsinden ayarlamak için Scala (.scl) yükleyin."
    }
  }
};

export function createModalLabController(deps) {
  /** @type {{ active: boolean, maqamAId: string, maqamBId: string } | null} */
  let activeDiffOverlay = null;
  let lastActiveTab = "diff";

  const getLang = () => deps.getState?.()?.lang || "pt";
  const isEn = () => getLang() !== "pt";

  function pcLabel(pcQ) {
    const pcs = deps.getPitchClasses24?.() || [];
    const item = pcs[((pcQ % 24) + 24) % 24];
    return item ? item.flat : `Q${pcQ}`;
  }

  function playMaqamPreview(maqam, rootQ) {
    if (!maqam) return;
    const intervals = maqam.intervals_asc || [0, 4, 7, 10, 14, 18, 21, 24];
    const centsMap = maqam.cents_dev || {};
    const a4Scale = (Number(deps.getA4Hz?.()) || 440) / 440;
    const baseRootQ = ((Number(rootQ) || 0) % 24 + 24) % 24;
    intervals.forEach((intQ, idx) => {
      window.setTimeout(() => {
        const absQ = 24 + baseRootQ + intQ;
        const cDev = centsMap[intQ] || 0;
        const freqHz = 65.40639132514966 * a4Scale * Math.pow(2, (absQ * 50 + cDev) / 1200);
        deps.playFreq?.(freqHz, 0.45);
      }, idx * 210);
    });
  }

  /**
   * Aplica ou limpa a sobreposição visual do Comparador Diff diretamente no espelho SVG + Faixa de Diff.
   */
  function syncDiffOverlayOnStage() {
    if (typeof document === "undefined") return;
    const svg = document.getElementById("oud-neck") || document.querySelector(".svg-stage-container svg");
    if (svg) {
      svg.querySelectorAll(".note-node").forEach((node) => {
        node.classList.remove("sa-diff-shared", "sa-diff-only-a");
      });
    }

    const existingBanner = document.getElementById("sa-modal-diff-banner");
    if (!activeDiffOverlay || !activeDiffOverlay.active) {
      existingBanner?.remove();
      return;
    }

    const st = deps.getState?.() || {};
    const maqamA = (deps.DB?.maqamat || []).find((m) => m.id === activeDiffOverlay.maqamAId);
    const maqamB = (deps.DB?.maqamat || []).find((m) => m.id === activeDiffOverlay.maqamBId);
    if (!maqamA || !maqamB) {
      existingBanner?.remove();
      return;
    }

    const diff = computeMaqamDiff(maqamA, maqamB, st.rootQ || 0, st.direction || "ASC");
    const sharedSet = new Set(diff.sharedPcQ);
    const onlyASet = new Set(diff.onlyAPcQ);

    if (svg) {
      svg.querySelectorAll(".note-node[data-pcq]").forEach((node) => {
        const pcq = Number(node.getAttribute("data-pcq"));
        if (!Number.isFinite(pcq)) return;
        if (onlyASet.has(pcq)) {
          node.classList.add("sa-diff-only-a");
        } else if (sharedSet.has(pcq)) {
          node.classList.add("sa-diff-shared");
        }
      });
    }

    const host = document.querySelector(".neck-showcase") || document.querySelector("main");
    if (!host) return;
    let banner = existingBanner;
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "sa-modal-diff-banner";
      banner.className = "sa-diff-banner";
      host.insertAdjacentElement("beforebegin", banner);
    }

    const lg = getLang();
    const en = lg !== "pt";
    const onlyANames = diff.onlyAPcQ.map(pcLabel).join(", ") || "—";
    const onlyBNames = diff.onlyBPcQ.map(pcLabel).join(", ") || "—";
    const shiftsTxt = diff.shifts.length
      ? diff.shifts.map((s) => `${pcLabel((diff.rootQ + s.fromQ) % 24)} → ${pcLabel((diff.rootQ + s.toQ) % 24)} (${s.deltaCents > 0 ? "+" : ""}${s.deltaCents}¢)`).join(" · ")
      : (diff.summary.identical ? toolT(lg, "mlIdenticalShort") : "");

    banner.innerHTML = `
      <div class="sa-diff-banner-info">
        <span class="sa-diff-pill is-a">A: ${escapeLabHtml(maqamA.name)}</span>
        <span class="sa-diff-vs">vs</span>
        <span class="sa-diff-pill is-b">B: ${escapeLabHtml(maqamB.name)}</span>
        <span class="sa-diff-meta">
          ${toolT(lg, "mlOnlyA")}: <strong>${onlyANames}</strong> ·
          ${toolT(lg, "mlOnlyB")}: <strong>${onlyBNames}</strong>
          ${shiftsTxt ? ` · <em>${shiftsTxt}</em>` : ""}
        </span>
      </div>
      <div class="sa-diff-banner-actions">
        <button type="button" class="sa-mini-chip" id="sa-diff-swap">⇄ ${toolT(lg, "mlSwapAB")}</button>
        <button type="button" class="sa-mini-chip" id="sa-diff-reopen">${uiIcon("lab", { size: 14 })} ${toolT(lg, "mlLabShort")}</button>
        <button type="button" class="sa-mini-chip" id="sa-diff-clear">✕ ${toolT(lg, "mlExitDiff")}</button>
      </div>
    `;

    banner.querySelector("#sa-diff-swap")?.addEventListener("click", () => {
      const prevA = activeDiffOverlay.maqamAId;
      activeDiffOverlay.maqamAId = activeDiffOverlay.maqamBId;
      activeDiffOverlay.maqamBId = prevA;
      deps.onApplyMaqam?.(activeDiffOverlay.maqamAId);
      window.setTimeout(syncDiffOverlayOnStage, 30);
    });

    banner.querySelector("#sa-diff-reopen")?.addEventListener("click", () => openModal("diff"));
    banner.querySelector("#sa-diff-clear")?.addEventListener("click", () => {
      activeDiffOverlay = null;
      syncDiffOverlayOnStage();
    });
  }

  /**
   * Abre o modal do Laboratório Modal na aba desejada ("diff" | "builder").
   * @param {"diff" | "builder"} [initialTab]
   */
  function openModal(initialTab) {
    if (typeof document === "undefined" || !document.body) return;
    document.getElementById("sa-modal-lab")?.remove();

    let tab = initialTab || lastActiveTab || "diff";
    lastActiveTab = tab;

    const st = deps.getState?.() || {};
    const maqamat = deps.DB?.maqamat || [];
    const ajnas = deps.DB?.ajnas || [];

    let selA = activeDiffOverlay?.maqamAId || (st.mode === "MAQAM" ? st.entityId : maqamat[0]?.id) || "";
    let selB = activeDiffOverlay?.maqamBId || (maqamat.find((m) => m.id !== selA)?.id) || selA;

    let lowerId = ajnas[1]?.id || ajnas[0]?.id || "";
    let upperId = ajnas[2]?.id || ajnas[0]?.id || "";
    let ghammazQ = Number(ajnas.find((j) => j.id === lowerId)?.ghammaz_q) || 10;
    let customName = "";

    const modal = document.createElement("div");
    modal.id = "sa-modal-lab";
    modal.className = "sa-modal-backdrop";
    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) closeModal();
    });

    const render = () => {
      const lg = getLang();
    const en = lg !== "pt";
      const rootQ = Number(deps.getState?.()?.rootQ) || 0;
      const rootName = pcLabel(rootQ);

      let bodyHtml = "";

      if (tab === "diff") {
        const mA = maqamat.find((m) => m.id === selA) || maqamat[0];
        const mB = maqamat.find((m) => m.id === selB) || maqamat[1] || maqamat[0];
        const diff = computeMaqamDiff(mA, mB, rootQ, st.direction || "ASC");

        const optsA = maqamat.map((m) => `<option value="${escapeLabHtml(m.id)}" ${m.id === mA?.id ? "selected" : ""}>${escapeLabHtml(m.name)}</option>`).join("");
        const optsB = maqamat.map((m) => `<option value="${escapeLabHtml(m.id)}" ${m.id === mB?.id ? "selected" : ""}>${escapeLabHtml(m.name)}</option>`).join("");

        // Barra cromática 24-TET (0..23q) comparando A e B
        const stripCells = [];
        for (let q = 0; q < 24; q++) {
          const inA = diff.sharedQ.includes(q) || diff.onlyAQ.includes(q);
          const inB = diff.sharedQ.includes(q) || diff.onlyBQ.includes(q);
          const cls = inA && inB ? "is-shared" : (inA ? "is-a" : (inB ? "is-b" : "is-empty"));
          const lbl = pcLabel((rootQ + q) % 24);
          stripCells.push(`<span class="sa-diff-cell ${cls}" title="${lbl} (${q}q)">${inA || inB ? lbl : "·"}</span>`);
        }

        const shiftsHtml = diff.shifts.length
          ? diff.shifts.map((s) => `
              <span class="sa-diff-shift-chip">
                ${pcLabel((rootQ + s.fromQ) % 24)} (${s.fromDeg}) → ${pcLabel((rootQ + s.toQ) % 24)} (${s.toDeg})
                <strong>${s.deltaCents > 0 ? "+" : ""}${s.deltaCents}¢</strong>
              </span>
            `).join("")
          : `<span class="sa-empty-hint">${diff.summary.identical ? toolT(lg, "mlIdenticalLong") : (en ? "Structural interval difference across degrees." : "Diferença estrutural distribuída nos graus.")}</span>`;

        bodyHtml = `
          <div class="sa-lab-selectors">
            <label class="sa-lab-field">
              <span>${toolT(lg, "mlBaseA")}</span>
              <select id="sa-diff-sel-a" class="sa-lab-select">${optsA}</select>
            </label>
            <button type="button" class="sa-mini-chip" id="sa-diff-modal-swap" title="${toolT(lg, "mlSwapTitle")}">⇄</button>
            <label class="sa-lab-field">
              <span>${toolT(lg, "mlCompareB")}</span>
              <select id="sa-diff-sel-b" class="sa-lab-select">${optsB}</select>
            </label>
          </div>

          <div class="sa-lab-subhead">
            <span>${toolT(lg, "mlMapHeader", { root: rootName })}</span>
            <div class="sa-lab-legend">
              <span class="sa-diff-pill is-shared">${toolT(lg, "mlShared")} (${diff.summary.shared})</span>
              <span class="sa-diff-pill is-a">${toolT(lg, "mlOnlyA")} (${diff.summary.onlyA})</span>
              <span class="sa-diff-pill is-b">${toolT(lg, "mlOnlyB")} (${diff.summary.onlyB})</span>
            </div>
          </div>

          <div class="sa-diff-24-strip">${stripCells.join("")}</div>

          <div class="sa-lab-shifts">
            <strong>${toolT(lg, "mlChangesTitle")}</strong>
            <div class="sa-lab-shifts-list">${shiftsHtml}</div>
          </div>

          <div class="sa-diag-actions">
            <button type="button" class="sa-pill-btn" id="sa-diff-play-a">▶ ${toolT(lg, "mlHearA")}</button>
            <button type="button" class="sa-pill-btn" id="sa-diff-play-b">▶ ${toolT(lg, "mlHearB")}</button>
            <button type="button" class="sa-pill-btn is-active" id="sa-diff-apply-stage">${uiIcon("scaleBalance", { size: 14 })} ${toolT(lg, "mlCompareNeck")}</button>
          </div>
        `;
      } else if (tab === "tuning") {
        const activeTemp = getActiveTemperamentId();
        const savedScl = getSavedCustomScl();
        const profileCards = TEMPERAMENT_PROFILES.map((p) => `
          <button type="button" class="sa-workflow-item ${p.id === activeTemp ? "is-active-temp" : ""}" data-sa-temp-id="${p.id}">
            <strong>${p.id === activeTemp ? "✓ " : ""}${en ? p.nameEn : p.namePt}</strong>
            <small>${en ? p.descEn : p.descPt}</small>
          </button>`).join("");
        const keyRelQs = [{ q: 0, deg: "1" }, { q: 2, deg: "b2" }, { q: 3, deg: "2-" }, { q: 4, deg: "2" }, { q: 6, deg: "b3" }, { q: 7, deg: "3-" }, { q: 8, deg: "3" }, { q: 10, deg: "4" }, { q: 14, deg: "5" }, { q: 17, deg: "6-" }, { q: 21, deg: "7-" }];
        const previewChips = keyRelQs.map((item) => {
          const off = getTemperamentOffsetForRelQ(item.q, activeTemp, savedScl);
          const offTxt = off === null ? "Maqam" : `${off >= 0 ? "+" : ""}${off.toFixed(1)}¢`;
          return `<span class="sa-risha-step"><strong>${item.deg}</strong><small>${offTxt}</small></span>`;
        }).join("");
        const sclTextVal = (savedScl?.rawText || SAMPLE_SCALA_TEXT).replace(/</g, "&lt;");
        bodyHtml = `
          <div class="sa-workflow-list">${profileCards}</div>
          <div class="sa-lab-preview-box">
            <div class="sa-lab-subhead" style="margin-top:0;">
              <strong>${toolT(lg, "mlActiveAdj")}</strong>
              <span>${savedScl && activeTemp === "custom_scl" ? savedScl.description : activeTemp}</span>
            </div>
            <div class="sa-risha-strip" style="margin-top:8px;">${previewChips}</div>
          </div>
          <div class="sa-lab-saved-block" style="margin-top:12px;">
            <div class="sa-lab-subhead" style="margin-top:0;">
              <strong>${toolT(lg, "mlImportSclTitle")}</strong>
              <label class="sa-mini-chip" style="cursor:pointer;">${uiIcon("folder", { size: 14 })} .scl<input type="file" id="sa-scl-file-input" accept=".scl,text/plain" hidden /></label>
            </div>
            <textarea id="sa-scl-textarea" class="sa-scl-textarea" rows="5">${sclTextVal}</textarea>
            <div class="sa-diag-actions">
              <button type="button" id="sa-scl-apply-btn" class="sa-pill-btn is-active">${uiIcon("staff", { size: 14 })} ${toolT(lg, "mlLoadSclBtn")}</button>
            </div>
          </div>`;
      } else {
        const lowerObj = ajnas.find((j) => j.id === lowerId) || ajnas[0];
        const upperObj = ajnas.find((j) => j.id === upperId) || ajnas[0];
        const preview = buildCustomMaqamFromAjnas({
          lowerJins: lowerObj,
          upperJins: upperObj,
          ghammazQ,
          name: customName,
          rootQ
        });

        const lowerOpts = ajnas.map((j) => `<option value="${j.id}" ${j.id === lowerObj?.id ? "selected" : ""}>${j.name}</option>`).join("");
        const upperOpts = ajnas.map((j) => `<option value="${j.id}" ${j.id === upperObj?.id ? "selected" : ""}>${j.name}</option>`).join("");
        const pivots = [
          { q: 6, label: en ? "b3 (6q)" : "b3 (6q)" },
          { q: 10, label: toolT(lg, "mlGhammaz4") },
          { q: 12, label: en ? "#4 (12q)" : "#4 (12q)" },
          { q: 14, label: toolT(lg, "mlGhammaz5") }
        ];
        const pivotOpts = pivots.map((p) => `<option value="${p.q}" ${p.q === ghammazQ ? "selected" : ""}>${p.label}</option>`).join("");

        const previewNotesHtml = preview
          ? preview.intervals_asc.map((q, idx) => {
              const noteName = pcLabel((rootQ + q) % 24);
              const deg = preview.degrees_asc[idx] || "";
              const isPivot = q === preview.ghammaz_q;
              const isRoot = q === 0 || q === 24;
              return `<span class="sa-cr-note ${isRoot ? "is-playing" : (isPivot ? "is-matched" : "")}">${noteName} <small>(${deg})</small></span>`;
            }).join("")
          : "";

        const savedSpecs = loadCustomMaqamSpecs();
        const savedHtml = savedSpecs.length
          ? savedSpecs.map((s) => {
              const mId = s.id || `custom_maqam_${s.lowerId}__${s.upperId}__g${s.ghammazQ}`;
              const label = s.rawName || `${s.lowerId} + ${s.upperId}`;
              return `
                <div class="sa-saved-tuning-row">
                  <div>
                    <strong>${uiIcon("sparkle", { size: 14 })} ${label}</strong>
                    <small style="display:block; opacity:0.75;">${s.lowerId} + ${s.upperId} · Ghammaz ${s.ghammazQ}q</small>
                  </div>
                  <div class="sa-saved-tuning-actions">
                    <button type="button" class="sa-mini-chip" data-sa-cmq-apply="${mId}">${toolT(lg, "mlApply")}</button>
                    <button type="button" class="sa-mini-chip" data-sa-cmq-link="${mId}">${uiIcon("link", { size: 14 })}</button>
                    <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-cmq-del="${mId}">✕</button>
                  </div>
                </div>
              `;
            }).join("")
          : `<p class="sa-empty-hint">${toolT(lg, "mlNoCustomScales")}</p>`;

        bodyHtml = `
          <div class="sa-lab-builder-grid">
            <label class="sa-lab-field">
              <span>${toolT(lg, "mlLowerJins")}</span>
              <select id="sa-bld-lower" class="sa-lab-select">${lowerOpts}</select>
            </label>
            <label class="sa-lab-field">
              <span>${toolT(lg, "mlPivotGhammaz")}</span>
              <select id="sa-bld-pivot" class="sa-lab-select">${pivotOpts}</select>
            </label>
            <label class="sa-lab-field">
              <span>${toolT(lg, "mlUpperJins")}</span>
              <select id="sa-bld-upper" class="sa-lab-select">${upperOpts}</select>
            </label>
            <label class="sa-lab-field">
              <span>${toolT(lg, "mlCustomNameLbl")}</span>
              <input type="text" id="sa-bld-name" class="sa-coach-note-input" maxlength="60" value="${escapeLabHtml(customName)}" placeholder="${toolT(lg, "mlCustomNamePh")}" />
            </label>
          </div>

          <div class="sa-lab-preview-box">
            <div class="sa-lab-subhead">
              <strong>${preview ? escapeLabHtml(preview.name) : ""}</strong>
              <span>${toolT(lg, "mlTonicLbl", { root: rootName })}</span>
            </div>
            <div class="sa-cr-motif" style="margin-top:6px;">${previewNotesHtml}</div>
          </div>

          <div class="sa-diag-actions">
            <button type="button" class="sa-pill-btn" id="sa-bld-play">▶ ${toolT(lg, "mlPreviewScale")}</button>
            <button type="button" class="sa-pill-btn" id="sa-bld-copy-link">${uiIcon("link", { size: 14 })} ${toolT(lg, "mlCopyLink")}</button>
            <button type="button" class="sa-pill-btn is-active" id="sa-bld-save-apply">${uiIcon("save", { size: 14 })} ${toolT(lg, "mlSaveApply")}</button>
          </div>

          <div class="sa-lab-saved-block">
            <h4 style="margin:10px 0 6px; font-size:0.78rem; color:var(--brass,#c99a49);">${toolT(lg, "mlSavedCustomTitle")}</h4>
            <div class="sa-lab-saved-list">${savedHtml}</div>
          </div>
        `;
      }

      const tabMeta = (LAB_TAB_INTRO[tab] && (LAB_TAB_INTRO[tab][lg] || LAB_TAB_INTRO[tab].en)) || { kicker: "", desc: "" };
      modal.innerHTML = `
        <div class="sa-modal-card sa-lab-card" role="dialog" aria-modal="true" aria-label="${toolT(lg, "mlTitle")}">
          <div class="sa-modal-header">
            <h3>${uiIcon("lab", { size: 17 })} ${toolT(lg, "mlTitle")}</h3>
            <button type="button" class="sa-modal-close" id="sa-lab-close" aria-label="${toolT(lg, "mlClose")}">✕</button>
          </div>
          <div class="sa-lab-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${tab === "diff" ? "true" : "false"}" class="sa-pill-btn ${tab === "diff" ? "is-active" : ""}" data-sa-lab-tab="diff">
              ${uiIcon("scaleBalance", { size: 14 })} ${toolT(lg, "mlTabDiff")}
            </button>
            <button type="button" role="tab" aria-selected="${tab === "builder" ? "true" : "false"}" class="sa-pill-btn ${tab === "builder" ? "is-active" : ""}" data-sa-lab-tab="builder">
              ${uiIcon("sparkle", { size: 14 })} ${toolT(lg, "mlTabBuild")}
            </button>
            <button type="button" role="tab" aria-selected="${tab === "tuning" ? "true" : "false"}" class="sa-pill-btn ${tab === "tuning" ? "is-active" : ""}" data-sa-lab-tab="tuning">
              ${uiIcon("sliders", { size: 14 })} ${toolT(lg, "mlTabTuning")}
            </button>
          </div>
          <div class="sa-lab-intro">
            <span class="sa-lab-intro-kicker">${tabMeta.kicker}</span>
            <p class="sa-lab-intro-desc">${tabMeta.desc}</p>
          </div>
          <div class="sa-modal-body">${bodyHtml}</div>
        </div>
      `;

      modal.querySelector("#sa-lab-close")?.addEventListener("click", closeModal);
      modal.querySelectorAll("[data-sa-lab-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const rawTab = btn.getAttribute("data-sa-lab-tab");
          tab = rawTab === "builder" ? "builder" : (rawTab === "tuning" ? "tuning" : "diff");
          lastActiveTab = tab;
          render();
        });
      });

      if (tab === "diff") {
        modal.querySelector("#sa-diff-sel-a")?.addEventListener("change", (ev) => {
          selA = /** @type {HTMLSelectElement} */ (ev.target).value;
          render();
        });
        modal.querySelector("#sa-diff-sel-b")?.addEventListener("change", (ev) => {
          selB = /** @type {HTMLSelectElement} */ (ev.target).value;
          render();
        });
        modal.querySelector("#sa-diff-modal-swap")?.addEventListener("click", () => {
          const tmp = selA;
          selA = selB;
          selB = tmp;
          render();
        });
        modal.querySelector("#sa-diff-play-a")?.addEventListener("click", () => {
          const mA = maqamat.find((m) => m.id === selA);
          playMaqamPreview(mA, rootQ);
        });
        modal.querySelector("#sa-diff-play-b")?.addEventListener("click", () => {
          const mB = maqamat.find((m) => m.id === selB);
          playMaqamPreview(mB, rootQ);
        });
        modal.querySelector("#sa-diff-apply-stage")?.addEventListener("click", () => {
          activeDiffOverlay = { active: true, maqamAId: selA, maqamBId: selB };
          deps.onApplyMaqam?.(selA);
          closeModal();
          window.setTimeout(syncDiffOverlayOnStage, 35);
          showToast(toolT(lg, "mlDiffActiveToast"), { type: "success", icon: "scaleBalance", durationMs: 2000 });
        });
      } else if (tab === "tuning") {
        modal.querySelectorAll("[data-sa-temp-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-sa-temp-id") || "arabic_24tet";
            if (id === "custom_scl" && !getSavedCustomScl()) saveCustomSclFromText(SAMPLE_SCALA_TEXT);
            setActiveTemperamentId(id);
            deps.onTemperamentChanged?.(id);
            render();
            showToast(toolT(lg, "mlTempActiveToast", { id }), { type: "success", icon: "staff", durationMs: 1800 });
          });
        });
        modal.querySelector("#sa-scl-file-input")?.addEventListener("change", (ev) => {
          const file = /** @type {HTMLInputElement} */ (ev.target).files?.[0];
          if (file) file.text().then((txt) => {
            const ta = /** @type {HTMLTextAreaElement | null} */ (modal.querySelector("#sa-scl-textarea"));
            if (ta) ta.value = txt;
          });
        });
        modal.querySelector("#sa-scl-apply-btn")?.addEventListener("click", () => {
          const ta = /** @type {HTMLTextAreaElement | null} */ (modal.querySelector("#sa-scl-textarea"));
          const parsed = saveCustomSclFromText(ta?.value || "");
          if (!parsed) { showToast(toolT(lg, "mlSclInvalidToast"), { type: "error", durationMs: 2200 }); return; }
          setActiveTemperamentId("custom_scl");
          deps.onTemperamentChanged?.("custom_scl");
          render();
          showToast(toolT(lg, "mlSclLoadedToast", { desc: parsed.description }), { type: "success", icon: "staff", durationMs: 2200 });
        });
      } else {
        modal.querySelector("#sa-bld-lower")?.addEventListener("change", (ev) => {
          lowerId = /** @type {HTMLSelectElement} */ (ev.target).value;
          const found = ajnas.find((j) => j.id === lowerId);
          if (found?.ghammaz_q) ghammazQ = found.ghammaz_q;
          render();
        });
        modal.querySelector("#sa-bld-pivot")?.addEventListener("change", (ev) => {
          ghammazQ = Number(/** @type {HTMLSelectElement} */ (ev.target).value) || 10;
          render();
        });
        modal.querySelector("#sa-bld-upper")?.addEventListener("change", (ev) => {
          upperId = /** @type {HTMLSelectElement} */ (ev.target).value;
          render();
        });
        modal.querySelector("#sa-bld-name")?.addEventListener("input", (ev) => {
          customName = /** @type {HTMLInputElement} */ (ev.target).value;
        });

        const buildCurrent = () => {
          const lowerObj = ajnas.find((j) => j.id === lowerId) || ajnas[0];
          const upperObj = ajnas.find((j) => j.id === upperId) || ajnas[0];
          return buildCustomMaqamFromAjnas({
            lowerJins: lowerObj,
            upperJins: upperObj,
            ghammazQ,
            name: customName,
            rootQ
          });
        };

        modal.querySelector("#sa-bld-play")?.addEventListener("click", () => {
          playMaqamPreview(buildCurrent(), rootQ);
        });

        modal.querySelector("#sa-bld-save-apply")?.addEventListener("click", () => {
          const built = buildCurrent();
          if (!built) return;
          saveCustomMaqamSpec({ ...built.customSpec, id: built.id });
          mergeCustomMaqamatIntoDb(deps.DB.maqamat, deps.DB.ajnas);
          deps.onCustomMaqamatChanged?.(built.id);
          closeModal();
          showToast(
            toolT(lg, "mlCustomSavedToast", { name: built.name }),
            { type: "success", icon: "puzzle", durationMs: 2200 }
          );
        });

        modal.querySelector("#sa-bld-copy-link")?.addEventListener("click", () => {
          const built = buildCurrent();
          if (!built) return;
          saveCustomMaqamSpec({ ...built.customSpec, id: built.id });
          mergeCustomMaqamatIntoDb(deps.DB.maqamat, deps.DB.ajnas);
          deps.onCustomMaqamatChanged?.(built.id);
          deps.onCopyCustomMaqamLink?.(built);
          showToast(
            toolT(lg, "mlLinkCopiedToast"),
            { type: "success", icon: "link", durationMs: 2200 }
          );
        });

        modal.querySelectorAll("[data-sa-cmq-apply]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-sa-cmq-apply") || "";
            mergeCustomMaqamatIntoDb(deps.DB.maqamat, deps.DB.ajnas);
            deps.onCustomMaqamatChanged?.(id);
            closeModal();
          });
        });

        modal.querySelectorAll("[data-sa-cmq-link]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-sa-cmq-link") || "";
            const found = (deps.DB?.maqamat || []).find((m) => m.id === id);
            if (found) {
              deps.onCustomMaqamatChanged?.(id);
              deps.onCopyCustomMaqamLink?.(found);
              showToast(toolT(lg, "mlLinkCopiedToast"), { type: "success", icon: "link", durationMs: 1800 });
            }
          });
        });

        modal.querySelectorAll("[data-sa-cmq-del]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-sa-cmq-del") || "";
            deleteCustomMaqamSpec(id);
            mergeCustomMaqamatIntoDb(deps.DB.maqamat, deps.DB.ajnas);
            deps.onCustomMaqamatChanged?.(null);
            render();
            showToast(toolT(lg, "mlCustomDeletedToast"), { type: "info", durationMs: 1500 });
          });
        });
      }
    };

    render();
  }

  function closeModal() {
    document.getElementById("sa-modal-lab")?.remove();
  }

  return {
    openModal,
    closeModal,
    syncDiffOverlayOnStage,
    clearDiffOverlay: () => {
      activeDiffOverlay = null;
      syncDiffOverlayOnStage();
    }
  };
}
