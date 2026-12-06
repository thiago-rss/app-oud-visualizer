// @ts-check
import { mountModal, closeModal as closeManagedModal, hasOpenModal } from "./modalManager.js";
import { escapeHtml } from "../core/uiRuntime.js";
/**
 * handsFreeModalView.js — Interface modal para configurar Pedal MIDI (USB/BLE) e Bluetooth HID.
 */

import { toolT } from "../core/i18nToolsLocales.js";
import { HANDS_FREE_ACTIONS, formatTriggerLabel } from "../core/handsFreePedal.js";
import { uiIcon } from "./icons.js";
import { showToast } from "./toastView.js";

/**
 * @param {{
 *   getLang: () => string,
 *   pedalCtrl: ReturnType<import("../core/handsFreePedal.js").createHandsFreePedalController>
 * }} deps
 */
export function createHandsFreeModalController(deps) {
  let isOpen = false;
  /** @type {HTMLElement | null} */
  let modalBackdrop = null;

  const getLang = () => deps.getLang?.() || "pt";

  function closeModal() {
    if (hasOpenModal("handsFree")) {
      closeManagedModal("handsFree", "api");
      return;
    }
    isOpen = false;
    deps.pedalCtrl?.cancelLearn?.();
    modalBackdrop = null;
  }

  function renderModal() {
    if (typeof document === "undefined" || !isOpen) return;
    if (!modalBackdrop || !modalBackdrop.isConnected) {
      const shell = mountModal({
        id: "handsFree",
        domId: "sa-handsfree-modal",
        onClose: () => {
          isOpen = false;
          deps.pedalCtrl?.cancelLearn?.();
          modalBackdrop = null;
        }
      });
      modalBackdrop = shell.el;
    }

    const lg = getLang();
    const snap = deps.pedalCtrl.getSnapshot();
    const cfg = snap.config;

    const midiStatusLabel = snap.midiStatus === "CONNECTED"
      ? toolT(lg, "hfMidiConnected", { count: snap.connectedInputs.length })
      : snap.midiStatus === "UNSUPPORTED"
        ? toolT(lg, "hfMidiUnsupported")
        : snap.midiStatus === "DENIED"
          ? toolT(lg, "hfMidiDenied")
          : toolT(lg, "hfMidiIdle");

    const devicesHtml = snap.connectedInputs.length
      ? snap.connectedInputs.map((d) => `<span class="sa-hf-dev-chip">${uiIcon("pedal", { size: 12 })} ${escapeHtml(d.name)}</span>`).join("")
      : `<span class="sa-hf-muted">${toolT(lg, "hfNoMidiDevices")}</span>`;

    const rowsHtml = HANDS_FREE_ACTIONS.map((act) => {
      const midiVal = cfg.bindings?.[act.id] || "";
      const hidVal = cfg.hidBindings?.[act.id] || "";
      const isLearning = snap.learningActionId === act.id;
      const pills = [
        midiVal ? `<span class="sa-hf-bind-pill is-midi">${escapeHtml(formatTriggerLabel(midiVal))}</span>` : "",
        hidVal ? `<span class="sa-hf-bind-pill is-hid">${escapeHtml(formatTriggerLabel(hidVal))}</span>` : ""
      ].filter(Boolean).join(" ") || `<span class="sa-hf-muted">—</span>`;

      return `
        <div class="sa-hf-row ${isLearning ? "is-learning" : ""}">
          <div class="sa-hf-act-name">
            <strong>${toolT(lg, act.labelKey)}</strong>
            <div class="sa-hf-binds">${pills}</div>
          </div>
          <div class="sa-hf-row-btns">
            <button type="button" class="sa-mini-chip ${isLearning ? "is-active" : ""}" data-hf-learn="${act.id}">
              ${isLearning ? toolT(lg, "hfLearningNow") : toolT(lg, "hfLearnBtn")}
            </button>
            <button type="button" class="sa-mini-chip" data-hf-test="${act.id}" title="${toolT(lg, "hfTestBtn")}">▶</button>
            <button type="button" class="sa-mini-chip" data-hf-clear="${act.id}" title="${toolT(lg, "hfClearBtn")}">✕</button>
          </div>
        </div>
      `;
    }).join("");

    modalBackdrop.innerHTML = `
      <div class="sa-modal-card sa-hf-modal-card" role="dialog" aria-modal="true" aria-label="${toolT(lg, "hfTitle")}">
        <div class="sa-modal-head">
          <div>
            <h3>${uiIcon("pedal", { size: 17 })} ${toolT(lg, "hfTitle")}</h3>
            <p class="sa-modal-sub">${toolT(lg, "hfSubtitle")}</p>
          </div>
          <button type="button" id="sa-hf-close" class="sa-mini-chip" aria-label="Close">✕</button>
        </div>

        <div class="sa-hf-section-grid">
          <div class="sa-hf-box">
            <div class="sa-hf-box-head">
              <strong>Web MIDI (USB / BLE-MIDI)</strong>
              <span class="sa-hf-status ${snap.midiStatus === "CONNECTED" ? "is-ok" : ""}">${midiStatusLabel}</span>
            </div>
            <div class="sa-hf-box-actions">
              <button type="button" id="sa-hf-connect-midi" class="sa-mini-chip ${cfg.midiEnabled ? "is-active" : ""}" ${!snap.midiSupported ? "disabled" : ""}>
                ${toolT(lg, "hfConnectMidiBtn")}
              </button>
              <label class="sa-hf-toggle">
                <input type="checkbox" id="sa-hf-midi-en" ${cfg.midiEnabled ? "checked" : ""} ${!snap.midiSupported ? "disabled" : ""} />
                <span>${toolT(lg, "hfEnabledLbl")}</span>
              </label>
            </div>
            <div class="sa-hf-devices">${devicesHtml}</div>
          </div>

          <div class="sa-hf-box">
            <div class="sa-hf-box-head">
              <strong>${toolT(lg, "hfHidTitle")}</strong>
              <label class="sa-hf-toggle">
                <input type="checkbox" id="sa-hf-hid-en" ${cfg.hidEnabled ? "checked" : ""} />
                <span>${cfg.hidEnabled ? toolT(lg, "hfActiveLbl") : toolT(lg, "hfOffLbl")}</span>
              </label>
            </div>
            <p class="sa-hf-hint">${toolT(lg, "hfHidHint")}</p>
          </div>
        </div>

        <div class="sa-hf-monitor">
          <span>${toolT(lg, "hfLastSignal")}:</span>
          <strong>${snap.lastSignalLabel || toolT(lg, "hfWaitingSignal")}</strong>
        </div>

        <div class="sa-hf-list">
          ${rowsHtml}
        </div>

        <div class="sa-modal-foot sa-hf-foot">
          <button type="button" id="sa-hf-reset" class="sa-mini-chip">${toolT(lg, "hfResetBtn")}</button>
          <button type="button" id="sa-hf-done" class="sa-mini-chip is-active">${toolT(lg, "hfDoneBtn")}</button>
        </div>
      </div>
    `;

    modalBackdrop.querySelector("#sa-hf-close")?.addEventListener("click", closeModal);
    modalBackdrop.querySelector("#sa-hf-done")?.addEventListener("click", closeModal);
    modalBackdrop.querySelector("#sa-hf-connect-midi")?.addEventListener("click", async () => {
      const ok = await deps.pedalCtrl.connectMidi();
      showToast(
        ok ? toolT(lg, "hfMidiReadyToast") : toolT(lg, "hfMidiFailToast"),
        { type: ok ? "success" : "warn", icon: "pedal", durationMs: 2200 }
      );
      renderModal();
    });
    modalBackdrop.querySelector("#sa-hf-midi-en")?.addEventListener("change", (ev) => {
      deps.pedalCtrl.setMidiEnabled(/** @type {HTMLInputElement} */ (ev.target).checked);
    });
    modalBackdrop.querySelector("#sa-hf-hid-en")?.addEventListener("change", (ev) => {
      deps.pedalCtrl.setHidEnabled(/** @type {HTMLInputElement} */ (ev.target).checked);
    });
    modalBackdrop.querySelector("#sa-hf-reset")?.addEventListener("click", () => {
      deps.pedalCtrl.resetAll();
      showToast(toolT(lg, "hfResetToast"), { type: "info", icon: "pedal", durationMs: 1800 });
    });

    modalBackdrop.querySelectorAll("[data-hf-learn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const actId = btn.getAttribute("data-hf-learn");
        if (actId) deps.pedalCtrl.startLearn(actId);
      });
    });
    modalBackdrop.querySelectorAll("[data-hf-test]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const actId = btn.getAttribute("data-hf-test");
        if (actId) deps.pedalCtrl.triggerActionDirect(actId);
      });
    });
    modalBackdrop.querySelectorAll("[data-hf-clear]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const actId = btn.getAttribute("data-hf-clear");
        if (actId) deps.pedalCtrl.clearBinding(actId);
      });
    });
  }

  function openModal() {
    isOpen = true;
    renderModal();
  }

  return {
    openModal,
    closeModal,
    refresh: () => { if (isOpen) renderModal(); },
    isOpen: () => isOpen
  };
}
