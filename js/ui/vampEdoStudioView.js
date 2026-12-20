// @ts-check
/**
 * vampEdoStudioView.js — Estúdio Modal Unificado (Onda 4A: FretLab -> Oud)
 * 3 abas integradas via modalManager (mountModal):
 *   1) Vamp Modal em Loop (jornadas Sayr + Vamp gerado do Maqam atual)
 *   2) Laboratório N-EDO & Razões -> Scala (.scl)
 *   3) Gerador Paramétrico de Células Técnicas (Ouvir & Ver sobre qualquer Maqam)
 */
import { mountModal } from "./modalManager.js";
import { uiIcon } from "./icons.js";
import { escapeHtml } from "../core/uiRuntime.js";
import {
  OUD_VAMP_PRESETS,
  buildVampFromCurrentOud,
  computeVampStepFreqs
} from "../core/vampEngine.js";
import {
  EDO_PRESETS,
  generateEdoScl,
  generateRatiosScl,
  parseScalaScl,
  saveCustomSclFromText,
  setActiveTemperamentId,
  getActiveTemperamentId,
  getSavedCustomScl
} from "../core/scalaTuning.js";
import {
  PARAMETRIC_ETUDE_KINDS,
  generateFreeParametricEtude
} from "../core/technicalEtudes.js";
import { getActiveStructure } from "../core/modalEngine.js";
import {
  playPluckedNote,
  strumChordVoicing,
  getReferenceA4Hz
} from "../audio/synthEngine.js";
import { showToast } from "./toastView.js";
import { createPhysicsLabView } from "./physicsLabView.js";

import { setSafeHtml } from '../core/safeDom.js';
/**
 * @param {{
 *   getState: () => any,
 *   applyStatePatch: (patch: Record<string, any>) => void,
 *   onRefreshAll: () => void
 * }} ctx
 */
export function openVampEdoStudioModal(ctx) {
  if (typeof document === "undefined") return null;

  let activeTab = "vamp";
  let selectedPresetId = OUD_VAMP_PRESETS[0].id;
  let customVamp = null;
  let vampPlaying = false;
  let vampStepIdx = 0;
  /** @type {number | null} */
  let vampTimer = null;

  let activeEdoN = "";
  let ratiosInput = "9/8, 11/9, 4/3, 3/2, 27/16, 11/6, 2/1";
  let selectedEtudeKind = "LINEAR_STRING";
  /** @type {number[]} */
  let etudeTimers = [];

  const getLang = () => ctx.getState?.()?.lang || "pt";
  const isEn = () => getLang() === "en";

  function stopVampLoop() {
    vampPlaying = false;
    if (vampTimer !== null) {
      window.clearTimeout(vampTimer);
      vampTimer = null;
    }
  }

  function stopEtudePreview() {
    etudeTimers.forEach((id) => window.clearTimeout(id));
    etudeTimers = [];
  }

  function getActiveVamp() {
    if (selectedPresetId === "oud_vamp_custom_active" && customVamp) return customVamp;
    return OUD_VAMP_PRESETS.find((p) => p.id === selectedPresetId) || OUD_VAMP_PRESETS[0];
  }

  function applyVampStep(step) {
    if (!step) return;
    ctx.applyStatePatch?.({
      mode: step.mode || "MAQAM",
      entityId: step.entityId || "rast",
      rootQ: step.rootQ ?? 0
    });
    const freqs = computeVampStepFreqs(step, getReferenceA4Hz());
    if (freqs.length) {
      strumChordVoicing(freqs, { direction: "DOWN", spreadMs: 28 });
    }
  }

  function tickVampStep(renderFn) {
    if (!vampPlaying) return;
    const vamp = getActiveVamp();
    const steps = vamp.steps || [];
    if (!steps.length) {
      stopVampLoop();
      return;
    }
    const idx = vampStepIdx % steps.length;
    const step = steps[idx];
    applyVampStep(step);
    renderFn();
    const bpm = Math.max(50, Math.min(175, Number(ctx.getState?.()?.bpm || vamp.bpm || 90)));
    const msPerBeat = 60000 / bpm;
    const durMs = Math.max(900, Math.round(msPerBeat * (vamp.beatsPerBar || 4) * (step.bars || 1)));
    vampStepIdx = (idx + 1) % steps.length;
    vampTimer = window.setTimeout(() => tickVampStep(renderFn), durMs);
  }

  const shell = mountModal({
    id: "vampEdoStudio",
    domId: "sa-vamp-edo-modal",
    onClose: () => {
      stopVampLoop();
      stopEtudePreview();
    }
  });
  const modal = shell.el;

  function render() {
    const en = isEn();
    const state = ctx.getState?.() || {};
    const activeStruct = getActiveStructure(state);
    const activeVamp = getActiveVamp();
    const savedScl = getSavedCustomScl();
    const activeTemp = getActiveTemperamentId();

    const tabBtns = [
      { id: "vamp", ico: "dulab", label: en ? "Modal Vamp" : "Vamp Modal" },
      { id: "edo", ico: "lab", label: en ? "N-EDO & Ratios (.scl)" : "Lab N-EDO & Razões" },
      { id: "cells", ico: "note", label: en ? "Parametric Cells" : "Células Técnicas" },
      { id: "physics", ico: "sparkle", label: en ? "Sound Physics" : "Física Sonora" }
    ].map((tb) => `
      <button type="button" class="sa-pill-btn ${activeTab === tb.id ? "is-active" : ""}" data-ve-tab="${tb.id}">
        ${uiIcon(tb.ico, { size: 14 })} ${escapeHtml(tb.label)}
      </button>
    `).join("");

    let bodyHtml = "";

    if (activeTab === "vamp") {
      const presetOptions = OUD_VAMP_PRESETS.map((p) => `
        <option value="${escapeHtml(p.id)}" ${selectedPresetId === p.id ? "selected" : ""}>${escapeHtml(en ? p.nameEn : p.namePt)}</option>
      `).join("");
      const customOption = customVamp
        ? `<option value="oud_vamp_custom_active" ${selectedPresetId === "oud_vamp_custom_active" ? "selected" : ""}>${escapeHtml(en ? customVamp.nameEn : customVamp.namePt)}</option>`
        : "";
      const currentPlayingIdx = vampPlaying ? ((vampStepIdx - 1 + activeVamp.steps.length) % activeVamp.steps.length) : -1;

      bodyHtml = `
        <div class="sa-ve-section">
          <p class="sa-ve-desc">${escapeHtml(en ? activeVamp.descEn : activeVamp.descPt)}</p>
          <div class="sa-ve-controls-row">
            <select class="sa-ve-select" data-ve-preset="1" aria-label="${en ? "Vamp Preset" : "Progressão de Vamp"}">
              ${presetOptions}
              ${customOption}
            </select>
            <button type="button" class="sa-pill-btn" data-ve-act="buildCurrent">
              ${uiIcon("sparkle", { size: 14 })} ${en ? "Build from Active Maqam" : "Gerar do Maqam Atual"}
            </button>
            <button type="button" class="sa-pill-btn ${vampPlaying ? "is-active" : ""}" data-ve-act="toggleVamp">
              ${uiIcon("volume", { size: 14 })} ${vampPlaying ? (en ? "Stop Loop" : "Parar Loop") : (en ? "Play Loop" : "Tocar em Loop")}
            </button>
          </div>
          <div class="sa-ve-steps-grid">
            ${activeVamp.steps.map((st, idx) => `
              <button type="button" class="sa-ve-step-card ${currentPlayingIdx === idx ? "is-playing" : ""}" data-ve-step="${idx}">
                <span class="sa-ve-step-num">${idx + 1}</span>
                <strong>${escapeHtml(st.label)}</strong>
                <small>${st.bars} ${st.bars === 1 ? (en ? "bar" : "compasso") : (en ? "bars" : "compassos")}</small>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    } else if (activeTab === "edo") {
      const edoChips = EDO_PRESETS.map((n) => `
        <button type="button" class="sa-mini-chip ${activeEdoN === String(n) ? "is-active" : ""}" data-ve-edo="${n}">
          ${n}-EDO
        </button>
      `).join("");
      const activeBadge = activeTemp === "custom_scl" && savedScl
        ? `${escapeHtml(savedScl.description)} (${savedScl.noteCount ?? Math.max(0, (savedScl.centsList?.length || 1) - 1)} ${en ? "degrees" : "graus"})`
        : (en ? "Standard 24-TET active" : "24-TET padrão ativo");

      bodyHtml = `
        <div class="sa-ve-section">
          <div class="sa-ve-status-row">
            <span>${uiIcon("tuning", { size: 14 })} <strong>${activeBadge}</strong></span>
            <button type="button" class="sa-mini-chip" data-ve-act="reset24tet">
              ${uiIcon("refresh", { size: 13 })} ${en ? "Reset 24-TET" : "Restaurar 24-TET"}
            </button>
          </div>
          <div class="sa-ve-edo-row">${edoChips}</div>
          <div class="sa-ve-ratios-box">
            <label class="sa-ve-label">${en ? "Just Ratios or Cents (comma-separated -> .scl)" : "Razões Justas ou Cents (separados por vírgula -> .scl)"}</label>
            <div class="sa-ve-controls-row">
              <input type="text" class="sa-ve-input" data-ve-ratios="1" value="${escapeHtml(ratiosInput)}" />
              <button type="button" class="sa-pill-btn is-active" data-ve-act="applyRatios">
                ${uiIcon("lab", { size: 14 })} ${en ? "Apply .scl" : "Aplicar .scl"}
              </button>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === "physics") {
      bodyHtml = `<div class="sa-ve-section" data-ve-physics-host="1"></div>`;
    } else {
      const etude = generateFreeParametricEtude(state, selectedEtudeKind);
      const kindLabels = {
        BROKEN_THIRDS: en ? "Broken 3rds" : "Terças Quebradas",
        GROUPS_OF_3: en ? "Groups of 3" : "Grupos de 3",
        BARIOLAGE_PEDAL: en ? "Qarar Pedal" : "Pedal no Qarar",
        MICRO_FOCUS: en ? "Microtonal Focus" : "Foco Microtonal",
        LINEAR_STRING: en ? "Single-String Linear" : "Linear Corda Única",
        SKIP_LEAPS: en ? "Asymmetric Leaps" : "Saltos Assimétricos"
      };
      const kindChips = PARAMETRIC_ETUDE_KINDS.map((k) => `
        <button type="button" class="sa-mini-chip ${selectedEtudeKind === k ? "is-active" : ""}" data-ve-etude="${k}">
          ${escapeHtml(kindLabels[k] || k)}
        </button>
      `).join("");

      bodyHtml = `
        <div class="sa-ve-section">
          <div class="sa-ve-edo-row">${kindChips}</div>
          <div class="sa-ve-etude-head">
            <div>
              <strong>${escapeHtml(etude.title)} · ${escapeHtml(activeStruct?.name || "")}</strong>
              <p class="sa-ve-desc">${escapeHtml(etude.focusTip)}</p>
            </div>
            <button type="button" class="sa-pill-btn is-active" data-ve-act="playEtude">
              ${uiIcon("volume", { size: 14 })} ${en ? "Listen Cell" : "Ouvir Célula"}
            </button>
          </div>
          <div class="sa-ve-cells-strip">
            ${etude.steps.slice(0, 24).map((s) => `
              <span class="sa-ve-cell-chip ${s.accent ? "is-accent" : ""}">
                <strong>${escapeHtml(s.noteName)}</strong>
                <small>${escapeHtml(s.degree)} · ${s.risha === "DOWN" ? "v" : "^"}</small>
              </span>
            `).join("")}
          </div>
        </div>
      `;
    }

    setSafeHtml(modal, `
      <div class="sa-modal-card sa-vamp-edo-card" role="dialog" aria-modal="true" aria-label="${en ? "Vamp, EDO & Cells Studio" : "Estúdio Vamp, EDO & Células"}">
        <div class="sa-modal-header">
          <h3>${uiIcon("lab", { size: 16 })} ${en ? "Modal Vamp · N-EDO Lab · Parametric Cells" : "Vamp Modal · Lab N-EDO · Células Técnicas"}</h3>
          <button type="button" class="sa-mini-chip" data-ve-act="close" aria-label="${en ? "Close" : "Fechar"}">✕</button>
        </div>
        <div class="sa-ve-tabs">${tabBtns}</div>
        ${bodyHtml}
      </div>
    `);

    const physHost = /** @type {HTMLElement | null} */ (modal.querySelector('[data-ve-physics-host="1"]'));
    if (physHost) {
      const a4Hz = getReferenceA4Hz();
      const rootQ = Number(state.rootQ) || 0;
      const baseHz = a4Hz * Math.pow(2, ((rootQ - 18) * 50) / 1200);
      const rootPc = Math.round((((rootQ % 24) + 24) % 24) / 2) % 12;
      const scaleCents = (activeStruct?.intervals || []).map((q) => (((Number(q) || 0) % 24) + 24) % 24 * 50);
      createPhysicsLabView(physHost, {
        getLang,
        getBaseHz: () => baseHz,
        getA4Hz: () => a4Hz,
        getRootPc: () => rootPc,
        getScaleCents: () => scaleCents,
        onPlayFreq: (freqHz) => {
          if (Number.isFinite(freqHz) && freqHz > 40 && freqHz < 2800) {
            playPluckedNote(freqHz, 0.72, 0.44);
          }
        }
      });
    }

    modal.querySelector('[data-ve-act="close"]')?.addEventListener("click", () => shell.close("button"));

    modal.querySelectorAll("[data-ve-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-ve-tab") || "vamp";
        render();
      });
    });

    modal.querySelector("[data-ve-preset]")?.addEventListener("change", (ev) => {
      selectedPresetId = /** @type {HTMLSelectElement} */ (ev.target).value;
      vampStepIdx = 0;
      render();
    });

    modal.querySelector('[data-ve-act="buildCurrent"]')?.addEventListener("click", () => {
      const curState = ctx.getState?.() || {};
      customVamp = buildVampFromCurrentOud(curState, getActiveStructure(curState));
      selectedPresetId = "oud_vamp_custom_active";
      vampStepIdx = 0;
      render();
    });

    modal.querySelector('[data-ve-act="toggleVamp"]')?.addEventListener("click", () => {
      if (vampPlaying) {
        stopVampLoop();
        render();
      } else {
        vampPlaying = true;
        vampStepIdx = 0;
        tickVampStep(render);
      }
    });

    modal.querySelectorAll("[data-ve-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-ve-step") || 0);
        const st = getActiveVamp().steps[idx];
        if (st) {
          applyVampStep(st);
          render();
        }
      });
    });

    modal.querySelectorAll("[data-ve-edo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const n = Number(btn.getAttribute("data-ve-edo") || 24);
        const sclText = generateEdoScl(n);
        const saved = saveCustomSclFromText(sclText);
        if (saved) {
          activeEdoN = String(n);
          setActiveTemperamentId("custom_scl");
          ctx.onRefreshAll?.();
          showToast(isEn() ? `Applied ${n}-EDO Scala (.scl)` : `Aplicado ${n}-EDO no braço (.scl)`);
          render();
        }
      });
    });

    modal.querySelector('[data-ve-act="applyRatios"]')?.addEventListener("click", () => {
      const inp = /** @type {HTMLInputElement | null} */ (modal.querySelector("[data-ve-ratios]"));
      ratiosInput = inp ? inp.value : ratiosInput;
      const sclText = generateRatiosScl(ratiosInput, "Sayr Just Ratios");
      if (!sclText || !parseScalaScl(sclText)) {
        showToast(isEn() ? "Invalid ratio list (use e.g. 9/8, 11/9, 4/3, 3/2)" : "Razões inválidas (ex.: 9/8, 11/9, 4/3, 3/2)");
        return;
      }
      saveCustomSclFromText(sclText);
      activeEdoN = "";
      setActiveTemperamentId("custom_scl");
      ctx.onRefreshAll?.();
      showToast(isEn() ? "Just Ratios (.scl) applied!" : "Razões Justas (.scl) aplicadas!");
      render();
    });

    modal.querySelector('[data-ve-act="reset24tet"]')?.addEventListener("click", () => {
      activeEdoN = "";
      setActiveTemperamentId("arabic_24tet");
      ctx.onRefreshAll?.();
      showToast(isEn() ? "Restored Classic 24-TET" : "24-TET Clássico restaurado");
      render();
    });

    modal.querySelectorAll("[data-ve-etude]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedEtudeKind = btn.getAttribute("data-ve-etude") || "BROKEN_THIRDS";
        render();
      });
    });

    modal.querySelector('[data-ve-act="playEtude"]')?.addEventListener("click", () => {
      stopEtudePreview();
      const curState = ctx.getState?.() || {};
      const et = generateFreeParametricEtude(curState, selectedEtudeKind);
      const a4 = getReferenceA4Hz();
      let accMs = 0;
      et.steps.slice(0, 16).forEach((step) => {
        const tId = window.setTimeout(() => {
          const freq = a4 * Math.pow(2, ((step.absQ - 45) * 100 + (step.centsDev || 0)) / 1200);
          if (Number.isFinite(freq) && freq > 40 && freq < 2200) {
            playPluckedNote(freq, 0.72, step.accent ? 0.42 : 0.31, { rishaDir: step.risha });
          }
        }, accMs);
        etudeTimers.push(tId);
        accMs += Math.max(180, Math.round((step.baseDurMs || 280) * 0.92));
      });
    });
  }

  render();
  return shell;
}
