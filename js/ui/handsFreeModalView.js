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
import { midiMpeBridge } from "../audio/midiMpeBridge.js";

import { setSafeHtml } from '../core/safeDom.js';
const MPE_UI_COPY = {
  pt: { title: "Web MIDI / MPE (Microtonal)", connect: "Conectar MIDI / MPE", connected: "Conectado", idle: "Desconectado", out: "Saída MIDI", inp: "Entrada MIDI", none: "Nenhuma porta", mpe: "MPE 15 ch", range: "Bend", thru: "MIDI In -> Áudio", test: "Testar ¼ tom" },
  en: { title: "Web MIDI / MPE (Microtonal)", connect: "Connect MIDI / MPE", connected: "Connected", idle: "Disconnected", out: "MIDI Out", inp: "MIDI In", none: "No port", mpe: "MPE 15 ch", range: "Bend", thru: "MIDI In -> Audio", test: "Test ¼ tone" },
  es: { title: "Web MIDI / MPE (Microtonal)", connect: "Conectar MIDI / MPE", connected: "Conectado", idle: "Desconectado", out: "Salida MIDI", inp: "Entrada MIDI", none: "Sin puerto", mpe: "MPE 15 ch", range: "Bend", thru: "MIDI In -> Audio", test: "Probar ¼ tono" },
  fr: { title: "Web MIDI / MPE (Microtonal)", connect: "Connecter MIDI / MPE", connected: "Connecté", idle: "Déconnecté", out: "Sortie MIDI", inp: "Entrée MIDI", none: "Aucun port", mpe: "MPE 15 ch", range: "Bend", thru: "MIDI In -> Audio", test: "Tester ¼ ton" },
  ar: { title: "Web MIDI / MPE (رباعي النغمة)", connect: "اتصال MIDI / MPE", connected: "متصل", idle: "غير متصل", out: "مخرج MIDI", inp: "مدخل MIDI", none: "لا يوجد منفذ", mpe: "MPE 15 ch", range: "انحناء", thru: "MIDI In -> صوت", test: "اختبار ربع تون" },
  tr: { title: "Web MIDI / MPE (Mikrotonal)", connect: "MIDI / MPE Bağlan", connected: "Bağlı", idle: "Bağlı değil", out: "MIDI Çıkış", inp: "MIDI Giriş", none: "Port yok", mpe: "MPE 15 ch", range: "Bend", thru: "MIDI In -> Ses", test: "¼ ton dene" }
};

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

    setSafeHtml(modalBackdrop, `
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

        <div class="sa-hf-box sa-mpe-box">
          <div class="sa-hf-box-head">
            <strong>${escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).title)}</strong>
            <span class="sa-hf-status ${midiMpeBridge.connected ? "is-ok" : ""}">${escapeHtml(midiMpeBridge.connected ? (MPE_UI_COPY[lg] || MPE_UI_COPY.pt).connected : (MPE_UI_COPY[lg] || MPE_UI_COPY.pt).idle)}</span>
          </div>
          <div class="sa-hf-box-actions">
            <button type="button" id="sa-mpe-connect" class="sa-mini-chip ${midiMpeBridge.connected ? "is-active" : ""}" ${!midiMpeBridge.supported ? "disabled" : ""}>
              ${escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).connect)}
            </button>
            <label class="sa-hf-toggle">
              <input type="checkbox" id="sa-mpe-enabled" ${midiMpeBridge.mpeEnabled ? "checked" : ""} />
              <span>${escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).mpe)}</span>
            </label>
            <label class="sa-hf-toggle">
              <input type="checkbox" id="sa-mpe-thru" ${midiMpeBridge.inputThruAudio ? "checked" : ""} />
              <span>${escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).thru)}</span>
            </label>
            <select id="sa-mpe-range" class="sa-mini-chip" aria-label="Pitch Bend Range">
              <option value="2" ${midiMpeBridge.bendRangeSemitones === 2 ? "selected" : ""}>${escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).range)} ±2st</option>
              <option value="48" ${midiMpeBridge.bendRangeSemitones === 48 ? "selected" : ""}>${escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).range)} ±48st</option>
            </select>
            <button type="button" id="sa-mpe-test" class="sa-mini-chip" ${!midiMpeBridge.connected ? "disabled" : ""}>
              ${escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).test)}
            </button>
          </div>
          <div class="sa-hf-box-actions">
            <label class="sa-hf-toggle">
              <span>${escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).out)}</span>
              <select id="sa-mpe-out" class="sa-mini-chip">
                ${midiMpeBridge.getStatus().outputs.length
                  ? midiMpeBridge.getStatus().outputs.map((p) => '<option value="' + escapeHtml(p.id) + '"' + (p.id === midiMpeBridge.selectedOutputId ? ' selected' : '') + '>' + escapeHtml(p.name) + '</option>').join("")
                  : '<option value="">' + escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).none) + '</option>'}
              </select>
            </label>
            <label class="sa-hf-toggle">
              <span>${escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).inp)}</span>
              <select id="sa-mpe-in" class="sa-mini-chip">
                ${midiMpeBridge.getStatus().inputs.length
                  ? midiMpeBridge.getStatus().inputs.map((p) => '<option value="' + escapeHtml(p.id) + '"' + (p.id === midiMpeBridge.selectedInputId ? ' selected' : '') + '>' + escapeHtml(p.name) + '</option>').join("")
                  : '<option value="">' + escapeHtml((MPE_UI_COPY[lg] || MPE_UI_COPY.pt).none) + '</option>'}
              </select>
            </label>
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
    `);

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
    modalBackdrop.querySelector("#sa-mpe-connect")?.addEventListener("click", async () => {
      const ok = await midiMpeBridge.connect();
      showToast(ok ? "Web MIDI / MPE OK" : (midiMpeBridge.error || "Web MIDI / MPE"), { type: ok ? "success" : "warn", icon: "pedal", durationMs: 2200 });
      renderModal();
    });
    modalBackdrop.querySelector("#sa-mpe-enabled")?.addEventListener("change", (ev) => {
      midiMpeBridge.setConfig({ mpeEnabled: /** @type {HTMLInputElement} */ (ev.target).checked });
    });
    modalBackdrop.querySelector("#sa-mpe-thru")?.addEventListener("change", (ev) => {
      midiMpeBridge.setConfig({ inputThruAudio: /** @type {HTMLInputElement} */ (ev.target).checked });
    });
    modalBackdrop.querySelector("#sa-mpe-range")?.addEventListener("change", (ev) => {
      midiMpeBridge.setConfig({ bendRangeSemitones: Number(/** @type {HTMLSelectElement} */ (ev.target).value) === 48 ? 48 : 2 });
    });
    modalBackdrop.querySelector("#sa-mpe-out")?.addEventListener("change", (ev) => {
      midiMpeBridge.setOutputPort(/** @type {HTMLSelectElement} */ (ev.target).value);
    });
    modalBackdrop.querySelector("#sa-mpe-in")?.addEventListener("change", (ev) => {
      midiMpeBridge.setInputPort(/** @type {HTMLSelectElement} */ (ev.target).value);
    });
    modalBackdrop.querySelector("#sa-mpe-test")?.addEventListener("click", () => {
      midiMpeBridge.sendNoteQ(103, { durationSec: 0.75, velocity: 0.8 });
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
