// @ts-check
/**
 * Gerenciador de Setlist de Palco + HUD Flutuante no Zen Stage + Fluxos .oudpack (v5.4.0)
 * Suporta múltiplos setlists, captura em 1 clique, alerta de troca de afinação física,
 * navegação por pedal Bluetooth (PageDown / PageUp / Alt+Setas) e import/export .oudpack.
 */

import { toolT } from "../core/i18nToolsLocales.js";
import { escapeHtml } from "../core/uiRuntime.js";
import { uiIcon } from "./icons.js";
import { showToast } from "./toastView.js";
import {
  loadSetlists,
  loadActiveSetlistPointer,
  saveActiveSetlistPointer,
  createSetlist,
  renameSetlist,
  duplicateSetlist,
  deleteSetlist,
  addSetlistItem,
  updateSetlistItem,
  removeSetlistItem,
  moveSetlistItem,
  detectTuningChangeBetween,
  captureStateToSetlistItem
} from "../core/setlistStore.js";
import {
  buildOudpackPayload,
  inspectOudpackJson,
  mergeOudpackData,
  slugifyOudpackFilename
} from "../core/oudpackCodec.js";

/**
 * @param {string} filename
 * @param {string} text
 */
function triggerDownloadText(filename, text) {
  if (typeof document === "undefined") return;
  const blob = new Blob([text], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * @param {{
 *   getState: () => any,
 *   DB: any,
 *   getPitchClasses24: () => any[],
 *   getA4Hz: () => number,
 *   getClarityMode: () => string,
 *   getAudioActivity?: () => { drone?: boolean, iqa?: boolean, mic?: boolean },
 *   onApplySetlistItem: (item: any) => void,
 *   onEnterZenStage?: () => void,
 *   onAfterOudpackImport?: () => void
 * }} deps
 */
export function createSetlistStageController(deps) {
  const getLang = () => deps.getState?.()?.lang || "pt";

  let pointer = loadActiveSetlistPointer();
  let hudPinned = false;

  function getTuningShortName(tuningId) {
    const tObj = deps.DB?.tunings?.find((x) => x.id === tuningId);
    if (!tObj?.name) return tuningId || "Oud";
    return String(tObj.name).split("—")[0].split("(")[0].trim().slice(0, 22);
  }

  function getEntityShortName(mode, entityId, rootQ) {
    const pools = {
      MAQAM: deps.DB?.maqamat || [],
      JINS: deps.DB?.ajnas || [],
      SCALE: deps.DB?.scales || [],
      CHORD: deps.DB?.chords || [],
      CADENCE: deps.DB?.cadences || []
    };
    const pool = pools[mode] || pools.MAQAM;
    const ent = pool.find((x) => x.id === entityId);
    const pcs = deps.getPitchClasses24?.() || [];
    const rootName = pcs[((Number(rootQ) || 0) % 24 + 24) % 24]?.flat || "C";
    const entName = ent?.name ? String(ent.name).replace(/^\[.*?\]\s*/, "") : entityId;
    return `${entName} (${rootName})`;
  }

  function ensureActiveSetlist() {
    const all = loadSetlists();
    if (!all.length) {
      return { all, active: null };
    }
    let active = all.find((s) => s.id === pointer.setlistId) || all[0];
    if (active.id !== pointer.setlistId) {
      pointer = { setlistId: active.id, itemIndex: 0 };
      saveActiveSetlistPointer(pointer.setlistId, pointer.itemIndex);
    }
    if (pointer.itemIndex >= active.items.length) {
      pointer.itemIndex = Math.max(0, active.items.length - 1);
      saveActiveSetlistPointer(pointer.setlistId, pointer.itemIndex);
    }
    return { all, active };
  }

  /**
   * Aplica o número indicado pelo índice do setlist ativo.
   * @param {number} idx
   */
  function activateItemAt(idx) {
    const { active } = ensureActiveSetlist();
    if (!active || !active.items.length) return false;
    const clamped = Math.max(0, Math.min(active.items.length - 1, Math.trunc(idx)));
    pointer = { setlistId: active.id, itemIndex: clamped };
    saveActiveSetlistPointer(pointer.setlistId, pointer.itemIndex);
    const item = active.items[clamped];
    deps.onApplySetlistItem?.(item);
    renderZenSetlistHud();
    showToast(toolT(getLang(), "slAppliedToast", { title: item.title }), {
      type: "success",
      icon: "folder",
      durationMs: 1800
    });
    return true;
  }

  function stepItem(delta) {
    const { active } = ensureActiveSetlist();
    if (!active || !active.items.length) return false;
    const nextIdx = pointer.itemIndex + (delta < 0 ? -1 : 1);
    if (nextIdx < 0 || nextIdx >= active.items.length) return false;
    return activateItemAt(nextIdx);
  }

  /**
   * Renderiza a faixa de palco acoplada ao Zen Stage (ou quando fixada).
   */
  function renderZenSetlistHud() {
    if (typeof document === "undefined") return;
    const isZen = document.body?.getAttribute("data-zen") === "true";
    const { active } = ensureActiveSetlist();

    let hud = document.getElementById("sa-zen-setlist-hud");
    if ((!isZen && !hudPinned) || !active || !active.items.length) {
      if (hud) hud.hidden = true;
      return;
    }

    if (!hud) {
      hud = document.createElement("aside");
      hud.id = "sa-zen-setlist-hud";
      hud.className = "sa-zen-setlist-hud";
      document.body.appendChild(hud);
    }
    hud.hidden = false;

    const lg = getLang();
    const curIdx = Math.max(0, Math.min(active.items.length - 1, pointer.itemIndex));
    const cur = active.items[curIdx];
    const next = active.items[curIdx + 1] || null;
    const tuningDelta = next ? detectTuningChangeBetween(cur, next) : { changed: false, fromTuningId: "", toTuningId: "" };

    const tuningAlertHtml = tuningDelta.changed
      ? `<span class="sa-sl-tuning-alert">${uiIcon("warning", { size: 13 })} ${escapeHtml(toolT(lg, "slTuningAlertShort", {
          from: getTuningShortName(tuningDelta.fromTuningId),
          to: getTuningShortName(tuningDelta.toTuningId)
        }))}</span>`
      : "";

    const nextHtml = next
      ? `<span class="sa-sl-hud-next">${escapeHtml(toolT(lg, "slNextUp"))}: <strong>${escapeHtml(next.title)}</strong></span>`
      : `<span class="sa-sl-hud-next">${escapeHtml(toolT(lg, "slEndOfSet"))}</span>`;

    hud.innerHTML = `
      <div class="sa-sl-hud-main">
        <span class="sa-sl-hud-counter">${curIdx + 1}/${active.items.length}</span>
        <div class="sa-sl-hud-info">
          <div class="sa-sl-hud-title-line">
            <strong>${escapeHtml(cur.title)}</strong>
            <span class="sa-sl-hud-meta">${escapeHtml(getEntityShortName(cur.mode, cur.entityId, cur.rootQ))} · ${escapeHtml(getTuningShortName(cur.tuningId))} · ${cur.bpm} BPM</span>
          </div>
          ${cur.stageNote ? `<div class="sa-sl-hud-note">${escapeHtml(cur.stageNote)}</div>` : ""}
        </div>
      </div>
      <div class="sa-sl-hud-right">
        ${tuningAlertHtml}
        ${nextHtml}
        <div class="sa-sl-hud-actions">
          <button type="button" id="sa-sl-hud-prev" class="sa-mini-chip" ${curIdx <= 0 ? "disabled" : ""}>◀ ${escapeHtml(toolT(lg, "slPrev"))}</button>
          <button type="button" id="sa-sl-hud-next" class="sa-pill-btn is-active" ${!next ? "disabled" : ""}>${escapeHtml(toolT(lg, "slNext"))} ▶</button>
          <button type="button" id="sa-sl-hud-manage" class="sa-mini-chip">${uiIcon("folder", { size: 13 })}</button>
        </div>
      </div>
    `;

    hud.querySelector("#sa-sl-hud-prev")?.addEventListener("click", () => stepItem(-1));
    hud.querySelector("#sa-sl-hud-next")?.addEventListener("click", () => stepItem(1));
    hud.querySelector("#sa-sl-hud-manage")?.addEventListener("click", () => openModal());
  }

  /**
   * Abre o modal de exportação seletiva de pacote .oudpack.
   * @param {{ onlySetlistId?: string, defaultTitle?: string }} [opts]
   */
  function openOudpackExportModal(opts = {}) {
    if (typeof document === "undefined") return;
    let modal = document.getElementById("sa-oudpack-export-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sa-oudpack-export-modal";
      modal.className = "sa-modal-backdrop";
      document.body.appendChild(modal);
    }
    const lg = getLang();
    const onlyId = opts.onlySetlistId || "";
    const defTitle = opts.defaultTitle || "Oud Visualizer Pack";

    modal.innerHTML = `
      <div class="sa-modal-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(toolT(lg, "opModalExportTitle"))}">
        <div class="sa-modal-header">
          <h3>${uiIcon("packageBox", { size: 15 })} ${escapeHtml(toolT(lg, "opModalExportTitle"))}</h3>
          <button type="button" id="sa-op-exp-close" class="sa-mini-chip">✕</button>
        </div>
        <div class="sa-modal-section sa-op-form">
          <label class="sa-op-field">
            <span>${escapeHtml(toolT(lg, "opFieldTitle"))}</span>
            <input type="text" id="sa-op-title" value="${escapeHtml(defTitle)}" maxlength="72" />
          </label>
          <label class="sa-op-field">
            <span>${escapeHtml(toolT(lg, "opFieldAuthor"))}</span>
            <input type="text" id="sa-op-author" value="" maxlength="60" />
          </label>
          <label class="sa-op-field">
            <span>${escapeHtml(toolT(lg, "opFieldDesc"))}</span>
            <input type="text" id="sa-op-desc" value="" maxlength="240" />
          </label>
          <div class="sa-op-checks">
            <label><input type="checkbox" id="sa-op-inc-sl" checked /> ${escapeHtml(toolT(lg, "opIncludeSetlists"))}</label>
            <label><input type="checkbox" id="sa-op-inc-tun" ${onlyId ? "" : "checked"} /> ${escapeHtml(toolT(lg, "opIncludeTunings"))}</label>
            <label><input type="checkbox" id="sa-op-inc-mq" ${onlyId ? "" : "checked"} /> ${escapeHtml(toolT(lg, "opIncludeMaqamat"))}</label>
            <label><input type="checkbox" id="sa-op-inc-mot" ${onlyId ? "" : "checked"} /> ${escapeHtml(toolT(lg, "opIncludeMotifs"))}</label>
            <label><input type="checkbox" id="sa-op-inc-snp" ${onlyId ? "" : "checked"} /> ${escapeHtml(toolT(lg, "opIncludeSnapshots"))}</label>
          </div>
          <div class="sa-export-btn-row">
            <button type="button" id="sa-op-do-download" class="sa-pill-btn is-active">${uiIcon("download", { size: 14 })} ${escapeHtml(toolT(lg, "opDownloadBtn"))}</button>
          </div>
        </div>
      </div>
    `;

    modal.querySelector("#sa-op-exp-close")?.addEventListener("click", () => modal.remove());
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) modal.remove();
    });

    modal.querySelector("#sa-op-do-download")?.addEventListener("click", () => {
      const title = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-op-title"))?.value || defTitle;
      const author = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-op-author"))?.value || "";
      const description = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-op-desc"))?.value || "";
      const payload = buildOudpackPayload({
        meta: { title, author, description },
        selection: {
          setlists: Boolean(/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-op-inc-sl"))?.checked),
          onlySetlistId: onlyId || undefined,
          customTunings: Boolean(/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-op-inc-tun"))?.checked),
          customMaqamat: Boolean(/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-op-inc-mq"))?.checked),
          savedMotifs: Boolean(/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-op-inc-mot"))?.checked),
          snapshots: Boolean(/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-op-inc-snp"))?.checked)
        }
      });
      const filename = slugifyOudpackFilename(title);
      triggerDownloadText(filename, JSON.stringify(payload, null, 2));
      showToast(toolT(getLang(), "opExportedToast", { file: filename }), { type: "success", icon: "packageBox" });
      modal.remove();
    });
  }

  /**
   * Abre o fluxo de importação de .oudpack com pré-visualização segura antes do merge.
   * @param {string} [prefilledJson]
   */
  function openOudpackImportModal(prefilledJson = "") {
    if (typeof document === "undefined") return;
    let modal = document.getElementById("sa-oudpack-import-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sa-oudpack-import-modal";
      modal.className = "sa-modal-backdrop";
      document.body.appendChild(modal);
    }

    /** @type {ReturnType<typeof inspectOudpackJson> | null} */
    let inspected = prefilledJson ? inspectOudpackJson(prefilledJson) : null;

    const renderImport = () => {
      const lg = getLang();
      let previewHtml = "";
      if (inspected) {
        if (!inspected.ok) {
          const errKey = inspected.error === "FILE_TOO_LARGE" ? "opTooLargeToast" : "opInvalidToast";
          previewHtml = `<p class="sa-sl-error-box">${uiIcon("warning", { size: 14 })} ${escapeHtml(toolT(lg, errKey))}</p>`;
        } else {
          const c = inspected.counts;
          previewHtml = `
            <div class="sa-op-preview-card">
              <strong>${escapeHtml(inspected.meta.title)}</strong>
              ${inspected.meta.author ? `<div class="sa-saved-tuning-sub">${escapeHtml(inspected.meta.author)}</div>` : ""}
              ${inspected.meta.description ? `<p class="sa-op-preview-desc">${escapeHtml(inspected.meta.description)}</p>` : ""}
              <div class="sa-op-count-grid">
                <span>${escapeHtml(toolT(lg, "opIncludeSetlists"))}: <strong>${c.setlists}</strong></span>
                <span>${escapeHtml(toolT(lg, "opIncludeTunings"))}: <strong>${c.customTunings}</strong></span>
                <span>${escapeHtml(toolT(lg, "opIncludeMaqamat"))}: <strong>${c.customMaqamat}</strong></span>
                <span>${escapeHtml(toolT(lg, "opIncludeMotifs"))}: <strong>${c.savedMotifs}</strong></span>
                <span>${escapeHtml(toolT(lg, "opIncludeSnapshots"))}: <strong>${c.snapshots}</strong></span>
              </div>
              <button type="button" id="sa-op-confirm-merge" class="sa-pill-btn is-active">${uiIcon("upload", { size: 14 })} ${escapeHtml(toolT(lg, "opConfirmMerge"))} (${c.total})</button>
            </div>
          `;
        }
      }

      modal.innerHTML = `
        <div class="sa-modal-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(toolT(lg, "opModalImportTitle"))}">
          <div class="sa-modal-header">
            <h3>${uiIcon("packageBox", { size: 15 })} ${escapeHtml(toolT(lg, "opModalImportTitle"))}</h3>
            <button type="button" id="sa-op-imp-close" class="sa-mini-chip">✕</button>
          </div>
          <div class="sa-modal-section">
            <label class="sa-pill-btn sa-file-label">
              ${uiIcon("upload", { size: 14 })} ${escapeHtml(toolT(lg, "opImportBtn"))}
              <input type="file" id="sa-op-file-input" accept=".oudpack,.json,application/json" hidden />
            </label>
            ${previewHtml}
          </div>
        </div>
      `;

      modal.querySelector("#sa-op-imp-close")?.addEventListener("click", () => modal.remove());
      modal.addEventListener("click", (ev) => {
        if (ev.target === modal) modal.remove();
      });

      const fileInp = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-op-file-input"));
      fileInp?.addEventListener("change", async () => {
        const f = fileInp.files?.[0];
        if (!f) return;
        const txt = await f.text();
        inspected = inspectOudpackJson(txt);
        renderImport();
      });

      modal.querySelector("#sa-op-confirm-merge")?.addEventListener("click", () => {
        if (!inspected?.ok || !inspected.normalized) return;
        const res = mergeOudpackData(inspected.normalized);
        showToast(toolT(getLang(), "opImportedToast", { n: String(res.total) }), {
          type: "success",
          icon: "packageBox"
        });
        modal.remove();
        deps.onAfterOudpackImport?.();
        renderZenSetlistHud();
      });
    };

    renderImport();
  }

  /**
   * Abre o modal principal do Setlist de Palco.
   */
  function openModal() {
    if (typeof document === "undefined") return;
    let modal = document.getElementById("sa-setlist-stage-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sa-setlist-stage-modal";
      modal.className = "sa-modal-backdrop";
      document.body.appendChild(modal);
    }

    const renderBody = () => {
      const lg = getLang();
      const { all, active } = ensureActiveSetlist();
      const st = deps.getState?.() || {};
      const defaultCaptureTitle = getEntityShortName(st.mode || "MAQAM", st.entityId || "maqam_rast", st.rootQ || 0);

      const selectorOptions = all.map((sl) =>
        `<option value="${escapeHtml(sl.id)}" ${active?.id === sl.id ? "selected" : ""}>${escapeHtml(sl.name)} (${sl.items.length})</option>`
      ).join("");

      const itemsHtml = active && active.items.length
        ? active.items.map((item, idx) => {
            const isCur = idx === pointer.itemIndex;
            const prevItem = idx > 0 ? active.items[idx - 1] : null;
            const tunDelta = prevItem ? detectTuningChangeBetween(prevItem, item) : { changed: false, fromTuningId: "", toTuningId: "" };
            const alertBadge = tunDelta.changed
              ? `<div class="sa-sl-tuning-alert">${uiIcon("warning", { size: 13 })} ${escapeHtml(toolT(lg, "slTuningAlert", {
                  from: getTuningShortName(tunDelta.fromTuningId),
                  to: getTuningShortName(tunDelta.toTuningId)
                }))}</div>`
              : "";
            return `
              ${alertBadge}
              <div class="sa-sl-item-row ${isCur ? "is-current" : ""}">
                <div class="sa-sl-item-main">
                  <div class="sa-sl-item-title-row">
                    <span class="sa-sl-item-num">${idx + 1}</span>
                    <strong>${escapeHtml(item.title)}</strong>
                  </div>
                  <div class="sa-sl-item-meta">
                    <span>${escapeHtml(getEntityShortName(item.mode, item.entityId, item.rootQ))}</span>
                    <span>· ${escapeHtml(getTuningShortName(item.tuningId))}</span>
                    <span>· ${item.bpm} BPM</span>
                    ${item.droneOn ? `<span>· Drone</span>` : ""}
                    ${item.oudTab ? `<span>· Oud-Tab</span>` : ""}
                  </div>
                  ${item.stageNote ? `<div class="sa-sl-item-note">${escapeHtml(item.stageNote)}</div>` : ""}
                </div>
                <div class="sa-sl-item-actions">
                  <button type="button" class="sa-mini-chip" data-sa-sl-apply="${idx}">${uiIcon("play", { size: 12 })} ${escapeHtml(toolT(lg, "slApplyItem"))}</button>
                  <button type="button" class="sa-mini-chip" data-sa-sl-up="${escapeHtml(item.id)}" ${idx === 0 ? "disabled" : ""} aria-label="Up">↑</button>
                  <button type="button" class="sa-mini-chip" data-sa-sl-down="${escapeHtml(item.id)}" ${idx === active.items.length - 1 ? "disabled" : ""} aria-label="Down">↓</button>
                  <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-sl-del-item="${escapeHtml(item.id)}" aria-label="Remove">✕</button>
                </div>
              </div>
            `;
          }).join("")
        : `<p class="sa-empty-hint">${escapeHtml(toolT(lg, active ? "slEmptyItems" : "slEmptyLists"))}</p>`;

      modal.innerHTML = `
        <div class="sa-modal-card sa-modal-card--wide" role="dialog" aria-modal="true" aria-label="${escapeHtml(toolT(lg, "slModalTitle"))}">
          <div class="sa-modal-header">
            <h3>${uiIcon("folder", { size: 15 })} ${escapeHtml(toolT(lg, "slModalTitle"))}</h3>
            <button type="button" id="sa-sl-close" class="sa-mini-chip">✕</button>
          </div>

          <div class="sa-modal-section">
            <div class="sa-sl-toolbar">
              ${all.length
                ? `<select id="sa-sl-select" class="sa-sl-select">${selectorOptions}</select>`
                : ""}
              <input type="text" id="sa-sl-new-name" placeholder="${escapeHtml(toolT(lg, "slNewPh"))}" maxlength="64" />
              <button type="button" id="sa-sl-create" class="sa-pill-btn is-active">＋ ${escapeHtml(toolT(lg, "slNew"))}</button>
              ${active ? `
                <button type="button" id="sa-sl-dup" class="sa-mini-chip">${escapeHtml(toolT(lg, "slDuplicate"))}</button>
                <button type="button" id="sa-sl-del-list" class="sa-mini-chip sa-danger-chip">${uiIcon("trash", { size: 13 })}</button>
              ` : ""}
            </div>
          </div>

          <div class="sa-modal-section">
            <div class="sa-sl-capture-grid">
              <input type="text" id="sa-sl-cap-title" value="${escapeHtml(defaultCaptureTitle)}" placeholder="${escapeHtml(toolT(lg, "slItemTitlePh"))}" maxlength="80" />
              <input type="text" id="sa-sl-cap-note" value="" placeholder="${escapeHtml(toolT(lg, "slStageNotePh"))}" maxlength="240" />
              <button type="button" id="sa-sl-capture" class="sa-pill-btn is-active">${uiIcon("save", { size: 13 })} ${escapeHtml(toolT(lg, "slCaptureCurrent"))}</button>
            </div>
          </div>

          <div class="sa-modal-section sa-sl-list-wrap">
            ${itemsHtml}
          </div>

          <div class="sa-modal-section sa-sl-footer">
            <div class="sa-export-btn-row">
              ${active && active.items.length ? `
                <button type="button" id="sa-sl-enter-stage" class="sa-pill-btn is-active">${uiIcon("zen", { size: 14 })} ${escapeHtml(toolT(lg, "slStageMode"))}</button>
                <button type="button" id="sa-sl-export-pack" class="sa-pill-btn">${uiIcon("packageBox", { size: 14 })} ${escapeHtml(toolT(lg, "opExportSetlistBtn"))}</button>
              ` : ""}
              <button type="button" id="sa-sl-import-pack" class="sa-pill-btn">${uiIcon("upload", { size: 14 })} ${escapeHtml(toolT(lg, "opImportBtn"))}</button>
            </div>
            <p class="sa-sl-pedal-hint">${uiIcon("pedal", { size: 13 })} ${escapeHtml(toolT(lg, "slPedalHint"))}</p>
          </div>
        </div>
      `;

      modal.querySelector("#sa-sl-close")?.addEventListener("click", () => modal.remove());
      modal.addEventListener("click", (ev) => {
        if (ev.target === modal) modal.remove();
      });

      modal.querySelector("#sa-sl-select")?.addEventListener("change", (ev) => {
        const val = /** @type {HTMLSelectElement} */ (ev.target).value;
        pointer = { setlistId: val, itemIndex: 0 };
        saveActiveSetlistPointer(pointer.setlistId, pointer.itemIndex);
        renderBody();
        renderZenSetlistHud();
      });

      modal.querySelector("#sa-sl-create")?.addEventListener("click", () => {
        const inp = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-sl-new-name"));
        const name = (inp?.value || "").trim() || `Setlist ${all.length + 1}`;
        const created = createSetlist(name);
        if (created) {
          pointer = { setlistId: created.id, itemIndex: 0 };
          saveActiveSetlistPointer(pointer.setlistId, pointer.itemIndex);
          showToast(toolT(getLang(), "slCreatedToast", { name: created.name }), { type: "success", icon: "folder" });
        }
        renderBody();
      });

      modal.querySelector("#sa-sl-dup")?.addEventListener("click", () => {
        if (!active) return;
        const copy = duplicateSetlist(active.id);
        if (copy) {
          pointer = { setlistId: copy.id, itemIndex: 0 };
          saveActiveSetlistPointer(pointer.setlistId, pointer.itemIndex);
        }
        renderBody();
      });

      modal.querySelector("#sa-sl-del-list")?.addEventListener("click", () => {
        if (!active) return;
        deleteSetlist(active.id);
        pointer = { setlistId: "", itemIndex: 0 };
        saveActiveSetlistPointer("", 0);
        renderBody();
        renderZenSetlistHud();
      });

      modal.querySelector("#sa-sl-capture")?.addEventListener("click", () => {
        let targetId = active?.id || "";
        if (!targetId) {
          const autoSl = createSetlist("Recital");
          if (!autoSl) return;
          targetId = autoSl.id;
          pointer = { setlistId: targetId, itemIndex: 0 };
          saveActiveSetlistPointer(targetId, 0);
        }
        const title = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-sl-cap-title"))?.value || defaultCaptureTitle;
        const stageNote = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-sl-cap-note"))?.value || "";
        const actAudio = deps.getAudioActivity?.() || {};
        const item = captureStateToSetlistItem(deps.getState?.(), {
          title,
          stageNote,
          droneOn: Boolean(actAudio.drone),
          clarityMode: deps.getClarityMode?.() || "POSITION",
          a4Hz: deps.getA4Hz?.() || 440
        });
        if (item) {
          addSetlistItem(targetId, item);
          showToast(toolT(getLang(), "slCapturedToast", { title: item.title }), { type: "success", icon: "save" });
        }
        renderBody();
        renderZenSetlistHud();
      });

      modal.querySelectorAll("[data-sa-sl-apply]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-sa-sl-apply"));
          activateItemAt(idx);
          renderBody();
        });
      });

      modal.querySelectorAll("[data-sa-sl-up]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!active) return;
          moveSetlistItem(active.id, btn.getAttribute("data-sa-sl-up") || "", -1);
          renderBody();
          renderZenSetlistHud();
        });
      });

      modal.querySelectorAll("[data-sa-sl-down]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!active) return;
          moveSetlistItem(active.id, btn.getAttribute("data-sa-sl-down") || "", 1);
          renderBody();
          renderZenSetlistHud();
        });
      });

      modal.querySelectorAll("[data-sa-sl-del-item]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!active) return;
          removeSetlistItem(active.id, btn.getAttribute("data-sa-sl-del-item") || "");
          renderBody();
          renderZenSetlistHud();
        });
      });

      modal.querySelector("#sa-sl-enter-stage")?.addEventListener("click", () => {
        if (!active || !active.items.length) return;
        activateItemAt(pointer.itemIndex);
        modal.remove();
        if (document.body?.getAttribute("data-zen") !== "true") {
          deps.onEnterZenStage?.();
        }
        window.setTimeout(() => renderZenSetlistHud(), 80);
      });

      modal.querySelector("#sa-sl-export-pack")?.addEventListener("click", () => {
        if (!active) return;
        openOudpackExportModal({ onlySetlistId: active.id, defaultTitle: active.name });
      });

      modal.querySelector("#sa-sl-import-pack")?.addEventListener("click", () => {
        openOudpackImportModal();
      });
    };

    renderBody();
  }

  // Navegação sem mãos no Zen Stage (pedais Bluetooth PageDown/PageUp + Alt+Setas)
  if (typeof window !== "undefined" && !/** @type {any} */ (window).__oudSetlistStageKeysBound) {
    /** @type {any} */ (window).__oudSetlistStageKeysBound = true;
    window.addEventListener("keydown", (ev) => {
      const isZen = document.body?.getAttribute("data-zen") === "true";
      if (!isZen && !hudPinned) return;
      const tag = /** @type {HTMLElement | null} */ (ev.target)?.tagName || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (ev.key === "PageDown" || (ev.altKey && ev.key === "ArrowRight")) {
        if (stepItem(1)) ev.preventDefault();
      } else if (ev.key === "PageUp" || (ev.altKey && ev.key === "ArrowLeft")) {
        if (stepItem(-1)) ev.preventDefault();
      }
    });

    // Observa entrada/saída do Zen Stage para sincronizar HUD do Setlist automaticamente
    const obs = new MutationObserver(() => renderZenSetlistHud());
    if (document.body) {
      obs.observe(document.body, { attributes: true, attributeFilter: ["data-zen"] });
    }
  }

  return {
    openModal,
    openOudpackExportModal,
    openOudpackImportModal,
    renderZenSetlistHud,
    activateItemAt,
    stepItem,
    setHudPinned: (v) => {
      hudPinned = Boolean(v);
      renderZenSetlistHud();
    }
  };
}
