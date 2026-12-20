// @ts-check
/**
 * studioModalsView.js — Modais do Estúdio extraídos de stringAtlasBridge.js (Lazy-Loaded)
 *
 * Agrupa os 4 modais utilitários sob o ciclo de vida canônico do modalManager.js:
 *  1. openTeacherAssignmentModal  (Tarefa do Professor / Link de Lição)
 *  2. openStudioDiagnosticsModal  (Diagnóstico de Áudio, rAF, PWA, Storage & Estabilidade)
 *  3. openExportAndSnapshotsModal (Pranchas, MIDI, MusicXML, Oudpack, Snapshots & Backup JSON)
 *  4. openCustomTuningsDrawer     (Biblioteca & Editor de Afinações Customizadas 24-TET)
 */

import { t } from "../core/i18n.js";
import { toolT } from "../core/i18nToolsLocales.js";
import {
  escapeHtml,
  safeStorageGet,
  safeStorageSet,
  triggerSafeBlobDownload
} from "../core/uiRuntime.js";
import { getAllStudyLessons, localizeStudyLesson } from "../core/studyGuide.js";
import { syncStateToUrl } from "../core/urlState.js";
import {
  buildTeacherAssignmentSayrpack,
  buildStudentReportSayrpack,
  inspectOudpackJson,
  slugifySayrpackFilename
} from "../core/oudpackCodec.js";
import {
  loadSnapshots,
  saveSnapshot,
  deleteSnapshot,
  buildFullBackupJson,
  importFullBackupJson
} from "../core/sessionSnapshots.js";
import {
  loadCustomTunings,
  saveCustomTuning,
  deleteCustomTuning,
  mergeCustomTuningsIntoDb,
  formatAbsQ24Label,
  calcFreq440FromAbsQ
} from "../core/customTunings.js";
import { clampA4Hz, saveA4Hz } from "../core/pitchStabilizer.js";
import { NECK_CLARITY_MODES } from "../core/neckClarity.js";
import { mountModal } from "./modalManager.js";
import { uiIcon } from "./icons.js";
import { showToast } from "./toastView.js";

import { setSafeHtml } from '../core/safeDom.js';
const TEACHER_NAME_KEY = "oud_teacher_name_v1";

/**
 * 1. Modal de Tarefa da Semana (Professor -> Aluno via link compartilhável)
 * @param {{ getState: () => any, getLang: () => string, isEn: () => boolean }} ctx
 */
export function openTeacherAssignmentModal(ctx) {
  if (typeof document === "undefined") return;
  const shell = mountModal({
    id: "teacherAssignment",
    domId: "sa-teacher-assignment-modal"
  });
  const modal = shell.el;

  const lg = ctx.getLang();
  const en = ctx.isEn();
  const st = ctx.getState?.() || {};
  const lessons = getAllStudyLessons();
  const savedTeacher = safeStorageGet(TEACHER_NAME_KEY, "") || "";
  const activeLesId = safeStorageGet("oud_study_active_v3", "") || lessons[0]?.id || "";

  const lessonOpts = [
    `<option value="">${escapeHtml(toolT(lg, "sbAssignNoLesson"))}</option>`,
    ...lessons.map((l) => {
      const loc = localizeStudyLesson(st.lang || "pt", l);
      return `<option value="${escapeHtml(l.id)}" ${l.id === activeLesId ? "selected" : ""}>#${escapeHtml(loc.number)} — ${escapeHtml(loc.title)}</option>`;
    })
  ].join("");

  setSafeHtml(modal, `
    <div class="sa-modal-card sa-lab-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(toolT(lg, "sbAssignTitle"))}">
      <div class="sa-modal-head">
        <h3>${uiIcon("study", { size: 14 })} ${escapeHtml(toolT(lg, "sbAssignTitle"))}</h3>
        <button type="button" class="sa-modal-close" id="sa-assign-close" aria-label="${escapeHtml(toolT(lg, "msClose"))}">✕</button>
      </div>
      <p class="sa-onb-text">
        ${en
          ? "Build a single link with the current Oud scale/rhythm, selected lesson, target BPM, and your weekly note. When your student opens it, everything loads automatically."
          : "Gere um link único com a escala/ritmo atuais, a lição escolhida, o BPM alvo e seu recado da semana. Ao abrir, o app do aluno configura tudo automaticamente."}
      </p>

      <div class="sa-assign-form">
        <label class="sa-lab-field">
          <span>${escapeHtml(toolT(lg, "sbAssignLessonLbl"))}</span>
          <select id="sa-assign-lesson" class="tuner-input-select">${lessonOpts}</select>
        </label>

        <div class="sa-assign-row-2">
          <label class="sa-lab-field">
            <span>${escapeHtml(toolT(lg, "sbAssignTeacherLbl"))}</span>
            <input type="text" id="sa-assign-teacher" class="sa-coach-note-input" maxlength="60" value="${escapeHtml(savedTeacher)}" placeholder="${en ? "e.g. Prof. Layla" : "Ex.: Prof. Tariq"}" />
          </label>
          <label class="sa-lab-field">
            <span>${escapeHtml(toolT(lg, "sbAssignBpmLbl"))}</span>
            <input type="number" id="sa-assign-bpm" class="sa-coach-note-input" min="50" max="175" value="${Number(st.bpm) || 90}" />
          </label>
        </div>

        <label class="sa-lab-field">
          <span>${escapeHtml(toolT(lg, "sbAssignNoteLbl"))}</span>
          <textarea id="sa-assign-note" class="sa-coach-note-textarea" rows="3" maxlength="280" placeholder="${escapeHtml(toolT(lg, "sbAssignNotePh"))}"></textarea>
        </label>

        <div id="sa-assign-preview-box" class="sa-assign-preview" hidden>
          <small>${escapeHtml(toolT(lg, "sbAssignLinkLbl"))}</small>
          <input type="text" id="sa-assign-url-out" class="sa-coach-note-input" readonly />
        </div>

        <div id="sa-assign-pack-panel" class="sa-assign-preview" hidden></div>

        <div class="sa-modal-actions-end">
          <label class="sa-pill-btn">
            ${uiIcon("staff", { size: 14 })} ${en ? "Import .sayrpack" : "Importar .sayrpack"}
            <input type="file" id="sa-assign-import-pack" accept=".sayrpack,.oudpack,.json" hidden />
          </label>
          <button type="button" class="sa-pill-btn" id="sa-assign-export-pack">${uiIcon("study", { size: 14 })} ${en ? "Export .sayrpack" : "Exportar .sayrpack"}</button>
          <button type="button" class="sa-pill-btn is-active" id="sa-assign-copy">${uiIcon("link", { size: 14 })} ${escapeHtml(toolT(lg, "sbAssignCopyBtn"))}</button>
          <button type="button" class="sa-pill-btn" id="sa-assign-cancel">${escapeHtml(toolT(lg, "msClose"))}</button>
        </div>
      </div>
    </div>
  `);

  modal.hidden = false;
  const close = () => { shell.close("button"); };
  modal.querySelector("#sa-assign-close")?.addEventListener("click", close);
  modal.querySelector("#sa-assign-cancel")?.addEventListener("click", close);
  shell.focusFirst();

  /** @type {any} */
  let loadedAssignment = null;
  /** @type {Set<number>} */
  const checkedIdx = new Set();

  const renderPackPanel = (reportObj = null) => {
    const panel = modal.querySelector("#sa-assign-pack-panel");
    if (!panel) return;
    if (reportObj) {
      panel.hidden = false;
      setSafeHtml(panel, [
        "<strong>" + escapeHtml(en ? "Student Report (.sayrpack)" : "Relatório do Aluno (.sayrpack)") + "</strong>",
        "<div>" + escapeHtml(reportObj.studentName) + " · " + escapeHtml(reportObj.assignmentTitle) + " · " + reportObj.scorePct + "% (" + reportObj.completedSteps + "/" + reportObj.totalSteps + ") · " + (reportObj.achievedBpm || "—") + " BPM</div>",
        reportObj.notes ? "<small>" + escapeHtml(reportObj.notes) + "</small>" : ""
      ].join(""));
      return;
    }
    if (!loadedAssignment) {
      panel.hidden = true;
      panel.replaceChildren();
      return;
    }
    panel.hidden = false;
    const itemsHtml = (loadedAssignment.checklist || []).map((step, i) => {
      const on = checkedIdx.has(i);
      return '<label class="sa-hf-toggle"><input type="checkbox" data-sa-asg-step="' + i + '"' + (on ? " checked" : "") + " /><span>" + escapeHtml(step) + "</span></label>";
    }).join("");
    setSafeHtml(panel, [
      "<strong>" + escapeHtml(loadedAssignment.title) + (loadedAssignment.teacher ? " · " + escapeHtml(loadedAssignment.teacher) : "") + "</strong>",
      loadedAssignment.instructions ? "<small>" + escapeHtml(loadedAssignment.instructions) + "</small>" : "",
      "<div>" + itemsHtml + "</div>",
      '<div class="sa-assign-row-2">',
      '<input type="text" id="sa-student-name" class="sa-coach-note-input" maxlength="60" placeholder="' + escapeHtml(en ? "Student name" : "Nome do aluno") + '" />',
      '<input type="text" id="sa-student-notes" class="sa-coach-note-input" maxlength="200" placeholder="' + escapeHtml(en ? "Session notes" : "Observações da prática") + '" />',
      "</div>",
      '<button type="button" class="sa-pill-btn is-active" id="sa-export-student-report">' + escapeHtml(en ? "Export Student Report .sayrpack" : "Exportar Relatório do Aluno .sayrpack") + "</button>"
    ].join(""));

    panel.querySelectorAll("[data-sa-asg-step]").forEach((cb) => {
      cb.addEventListener("change", (ev) => {
        const idx = Number(cb.getAttribute("data-sa-asg-step"));
        if (/** @type {HTMLInputElement} */ (ev.target).checked) checkedIdx.add(idx);
        else checkedIdx.delete(idx);
      });
    });
    panel.querySelector("#sa-export-student-report")?.addEventListener("click", () => {
      const studentName = (/** @type {HTMLInputElement | null} */ (panel.querySelector("#sa-student-name"))?.value || "").trim() || (en ? "Student" : "Aluno");
      const notes = (/** @type {HTMLInputElement | null} */ (panel.querySelector("#sa-student-notes"))?.value || "").trim();
      const reportPack = buildStudentReportSayrpack(ctx.getState?.() || st, loadedAssignment, {
        studentName,
        notes,
        checkedIndices: [...checkedIdx]
      });
      const fname = slugifySayrpackFilename("relatorio-" + studentName);
      triggerSafeBlobDownload(JSON.stringify(reportPack, null, 2), fname, "application/json;charset=utf-8");
      showToast(en ? "Student report .sayrpack exported!" : "Relatório do aluno (.sayrpack) exportado!", { type: "success", icon: "study", durationMs: 2400 });
    });
  };

  modal.querySelector("#sa-assign-export-pack")?.addEventListener("click", () => {
    const curLang = ctx.getLang();
    const lesId = /** @type {HTMLSelectElement | null} */ (modal.querySelector("#sa-assign-lesson"))?.value || "";
    const teacher = (/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-assign-teacher"))?.value || "").trim();
    const targetBpm = Number(/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-assign-bpm"))?.value || st.bpm || 90);
    const note = (/** @type {HTMLTextAreaElement | null} */ (modal.querySelector("#sa-assign-note"))?.value || "").trim();
    if (teacher) safeStorageSet(TEACHER_NAME_KEY, teacher);
    const pack = buildTeacherAssignmentSayrpack(ctx.getState?.() || st, {
      title: (lesId ? ("Lição " + lesId + " · ") : "") + String(st.entityId || "Oud"),
      teacher,
      lessonId: lesId,
      targetBpm,
      instructions: note || toolT(curLang, "sbAssignDefaultNote")
    });
    const fname = slugifySayrpackFilename(pack.assignment?.title || "tarefa-oud");
    triggerSafeBlobDownload(JSON.stringify(pack, null, 2), fname, "application/json;charset=utf-8");
    showToast(en ? "Assignment .sayrpack exported!" : "Tarefa .sayrpack exportada!", { type: "success", icon: "study", durationMs: 2400 });
  });

  modal.querySelector("#sa-assign-import-pack")?.addEventListener("change", async (ev) => {
    const inp = /** @type {HTMLInputElement} */ (ev.target);
    const file = inp.files?.[0];
    inp.value = "";
    if (!file) return;
    const text = await file.text();
    const inspected = inspectOudpackJson(text);
    if (!inspected.ok) {
      showToast(en ? "Invalid .sayrpack file" : "Arquivo .sayrpack inválido", { type: "warn", icon: "study", durationMs: 2400 });
      return;
    }
    if (inspected.studentReport) {
      loadedAssignment = inspected.assignment || null;
      renderPackPanel(inspected.studentReport);
      showToast(en ? "Student report loaded!" : "Relatório do aluno carregado!", { type: "success", icon: "study", durationMs: 2400 });
      return;
    }
    if (inspected.assignment) {
      loadedAssignment = inspected.assignment;
      checkedIdx.clear();
      renderPackPanel(null);
      showToast(en ? "Assignment loaded!" : "Tarefa carregada!", { type: "success", icon: "study", durationMs: 2400 });
      return;
    }
    showToast(en ? "No assignment/report found in .sayrpack" : "Nenhuma tarefa/relatório encontrado neste .sayrpack", { type: "warn", icon: "study", durationMs: 2400 });
  });

  modal.querySelector("#sa-assign-copy")?.addEventListener("click", () => {
    const curLang = ctx.getLang();
    const lesId = /** @type {HTMLSelectElement | null} */ (modal.querySelector("#sa-assign-lesson"))?.value || "";
    const teacher = (/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-assign-teacher"))?.value || "").trim();
    const targetBpm = Number(/** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-assign-bpm"))?.value || st.bpm || 90);
    const note = (/** @type {HTMLTextAreaElement | null} */ (modal.querySelector("#sa-assign-note"))?.value || "").trim();

    if (teacher) safeStorageSet(TEACHER_NAME_KEY, teacher);

    const shareUrl = syncStateToUrl(st, {
      lessonId: lesId || undefined,
      assignmentNote: note || toolT(curLang, "sbAssignDefaultNote"),
      assignmentBy: teacher || undefined,
      assignmentBpm: Number.isFinite(targetBpm) ? targetBpm : undefined
    });

    const prevBox = modal.querySelector("#sa-assign-preview-box");
    const outInp = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-assign-url-out"));
    if (prevBox) prevBox.hidden = false;
    if (outInp) {
      outInp.value = shareUrl;
      outInp.focus();
      outInp.select();
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast(toolT(curLang, "sbAssignCopiedToast"), { type: "success", icon: "study", durationMs: 2400 });
      }).catch(() => {
        showToast(toolT(curLang, "sbAssignGenToast"), { type: "info", icon: "link", durationMs: 2200 });
      });
    } else {
      showToast(toolT(curLang, "sbAssignGenToast"), { type: "info", icon: "link", durationMs: 2200 });
    }
  });
}

/**
 * 2. Modal de Diagnóstico de Estúdio (Áudio, rAF, PWA, Storage e Estabilidade Runtime)
 * @param {{ getLang: () => string, collectDiagnostics?: () => Promise<any> }} ctx
 */
export async function openStudioDiagnosticsModal(ctx) {
  if (typeof document === "undefined") return;
  const lg = ctx.getLang();

  const shell = mountModal({
    id: "studioDiagnostics",
    domId: "sa-diagnostics-modal"
  });
  const modal = shell.el;
  setSafeHtml(modal, `
    <div class="sa-modal-card sa-diag-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(toolT(lg, "sbDiagTitle"))}">
      <div class="sa-modal-header">
        <h3>${uiIcon("diagnostics", { size: 14 })} ${escapeHtml(toolT(lg, "sbDiagTitle"))}</h3>
        <button type="button" class="sa-modal-close" id="sa-diag-close" aria-label="${escapeHtml(toolT(lg, "msClose"))}">✕</button>
      </div>
      <div class="sa-modal-body" id="sa-diag-body">
        <p class="sa-empty-hint">${escapeHtml(toolT(lg, "sbDiagCollecting"))}</p>
      </div>
    </div>
  `);

  const closeModal = () => shell.close("button");
  modal.querySelector("#sa-diag-close")?.addEventListener("click", closeModal);
  shell.focusFirst();

  const renderData = async () => {
    const curLang = ctx.getLang();
    const body = modal.querySelector("#sa-diag-body");
    if (!body || !modal.isConnected) return;
    const report = typeof ctx.collectDiagnostics === "function"
      ? await ctx.collectDiagnostics()
      : null;
    if (!modal.isConnected) return;
    if (!report) {
      setSafeHtml(body, `<p class="sa-empty-hint">${escapeHtml(toolT(curLang, "sbDiagUnavail"))}</p>`);
      return;
    }

    const latStr = report.audio.baseLatencyMs !== null
      ? `${report.audio.baseLatencyMs} ms${report.audio.outputLatencyMs !== null ? ` / out ${report.audio.outputLatencyMs} ms` : ""}`
      : toolT(curLang, "sbDiagNa");
    const srStr = report.audio.sampleRate ? `${report.audio.sampleRate} Hz` : "—";
    const cachesStr = report.pwa.cacheKeys.length ? report.pwa.cacheKeys.join(", ") : toolT(curLang, "sbDiagNone");
    const fb = report.frameBudget;
    const stab = report.stability || { guardActive: false, incidentCount: 0 };

    setSafeHtml(body, `
      <div class="sa-diag-grid">
        <div class="sa-diag-box">
          <h4>${uiIcon("volume", { size: 14 })} ${escapeHtml(toolT(curLang, "sbDiagAudioSec"))}</h4>
          <dl class="sa-diag-list">
            <dt>AudioContext</dt><dd>${escapeHtml(report.audio.state)}</dd>
            <dt>${escapeHtml(toolT(curLang, "sbDiagSr"))}</dt><dd>${escapeHtml(srStr)}</dd>
            <dt>${escapeHtml(toolT(curLang, "sbDiagLat"))}</dt><dd>${escapeHtml(latStr)}</dd>
            <dt>A4 / Timbre</dt><dd>${escapeHtml(report.audio.a4Hz)} Hz · ${escapeHtml(report.audio.timbreProfile)}</dd>
            <dt>${escapeHtml(toolT(curLang, "sbDiagActive"))}</dt><dd>Mic: ${report.audio.pitchListening ? "ON" : "OFF"} · Drone: ${report.audio.droneActive ? "ON" : "OFF"} · Iqa': ${report.audio.iqaActive ? "ON" : "OFF"}</dd>
          </dl>
        </div>
        <div class="sa-diag-box">
          <h4>${uiIcon("bolt", { size: 14 })} ${escapeHtml(toolT(curLang, "sbDiagRafSec"))}</h4>
          <dl class="sa-diag-list">
            <dt>${escapeHtml(toolT(curLang, "sbDiagFrames"))}</dt><dd>${escapeHtml(fb.totalRecorded)} (${escapeHtml(fb.samples)} ${escapeHtml(toolT(curLang, "sbDiagWindow"))})</dd>
            <dt>${escapeHtml(toolT(curLang, "sbDiagAvgPeak"))}</dt><dd>${escapeHtml(fb.avgMs)} ms / ${escapeHtml(fb.maxMs)} ms</dd>
            <dt>${escapeHtml(toolT(curLang, "sbDiagOver"))}</dt><dd>${escapeHtml(fb.overBudgetTotal)}</dd>
            <dt>Viewport</dt><dd>${escapeHtml(report.viewport)}</dd>
          </dl>
        </div>
        <div class="sa-diag-box">
          <h4>${uiIcon("packageBox", { size: 14 })} ${escapeHtml(toolT(curLang, "sbDiagPwaSec"))}</h4>
          <dl class="sa-diag-list">
            <dt>${escapeHtml(toolT(curLang, "sbDiagNet"))}</dt><dd>${report.online ? "Online" : "Offline"}</dd>
            <dt>Service Worker</dt><dd>${escapeHtml(report.pwa.swStatus)}${report.pwa.swScript ? ` (${escapeHtml(report.pwa.swScript)})` : ""}</dd>
            <dt>Caches</dt><dd class="sa-diag-mono">${escapeHtml(cachesStr)}</dd>
          </dl>
        </div>
        <div class="sa-diag-box">
          <h4>${uiIcon("save", { size: 14 })} localStorage &amp; Runtime</h4>
          <dl class="sa-diag-list">
            <dt>${escapeHtml(toolT(curLang, "sbDiagKeys"))}</dt><dd>${escapeHtml(report.storage.oudKeys)} / ${escapeHtml(report.storage.totalKeys)}</dd>
            <dt>${escapeHtml(toolT(curLang, "sbDiagUsage"))}</dt><dd>${escapeHtml(report.storage.oudBytesLabel)} (total ${escapeHtml(report.storage.totalBytesLabel)})</dd>
            <dt>Stability Guard</dt><dd>${stab.guardActive ? "ON" : "OFF"} · ${escapeHtml(stab.incidentCount)} err</dd>
          </dl>
        </div>
      </div>
      <div class="sa-diag-actions">
        <button type="button" class="sa-pill-btn" id="sa-diag-refresh">${uiIcon("refresh", { size: 14 })} ${escapeHtml(toolT(curLang, "sbDiagRefresh"))}</button>
        <button type="button" class="sa-pill-btn is-active" id="sa-diag-copy">${uiIcon("clipboard", { size: 14 })} ${escapeHtml(toolT(curLang, "sbDiagCopy"))}</button>
      </div>
    `);

    body.querySelector("#sa-diag-refresh")?.addEventListener("click", () => { renderData(); });
    body.querySelector("#sa-diag-copy")?.addEventListener("click", () => {
      const json = JSON.stringify(report, null, 2);
      navigator.clipboard?.writeText?.(json).catch(() => {});
      showToast(toolT(ctx.getLang(), "sbDiagCopied"), { type: "success", icon: "clipboard", durationMs: 1800 });
    });
  };

  await renderData();
}

/**
 * 3. Modal de Exportação, Snapshots, Oudpack e Backup JSON
 * @param {{
 *   deps: any,
 *   getLang: () => string,
 *   isEn: () => boolean,
 *   getStageHeaderLabels: () => { title: string },
 *   getCurrentA4: () => number,
 *   setCurrentA4: (hz: number) => void,
 *   getCurrentClarity: () => string,
 *   setClarityProgrammatically: (mode: string) => void,
 *   triggerExportPng: () => void,
 *   triggerExportSvg: () => void,
 *   triggerExportMidi: (useSayr: boolean) => void,
 *   triggerExportMusicXml: () => void,
 *   openOudpackExport: () => void,
 *   openOudpackImport: () => void
 * }} ctx
 */
export function openExportAndSnapshotsModal(ctx) {
  if (typeof document === "undefined") return;
  const shell = mountModal({
    id: "exportSnapshots",
    domId: "sa-export-snapshots-modal"
  });
  const modal = shell.el;

  const renderBody = () => {
    const lg = ctx.getLang();
    const en = ctx.isEn();
    const lbl = ctx.getStageHeaderLabels();
    const snaps = loadSnapshots();

    const snapsHtml = snaps.length
      ? snaps
          .map(
            (s) => `
        <div class="sa-saved-tuning-row">
          <div>
            <strong>${escapeHtml(s.name)}</strong>
            <div class="sa-saved-tuning-sub">${escapeHtml(s.state.mode)} · A4 ${escapeHtml(s.a4Hz)} Hz · ${escapeHtml(s.state.bpm)} BPM</div>
          </div>
          <div class="sa-saved-tuning-actions">
            <button type="button" class="sa-mini-chip" data-sa-load-snap="${escapeHtml(s.id)}">${escapeHtml(toolT(lg, "sbSnapLoad"))}</button>
            <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-del-snap="${escapeHtml(s.id)}">✕</button>
          </div>
        </div>`
          )
          .join("")
      : `<p class="sa-empty-hint">${escapeHtml(toolT(lg, "sbSnapEmpty"))}</p>`;

    setSafeHtml(modal, `
      <div class="sa-modal-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(toolT(lg, "sbExpTitle"))}">
        <div class="sa-modal-header">
          <h3>${uiIcon("camera", { size: 14 })} ${escapeHtml(toolT(lg, "sbExpTitle"))}</h3>
          <button type="button" id="sa-close-export-modal" class="sa-mini-chip">✕</button>
        </div>

        <div class="sa-modal-section">
          <div class="sa-toolbar-label">${escapeHtml(toolT(lg, "sbExpPlateLbl"))} · ${escapeHtml(lbl.title)}</div>
          <div class="sa-export-btn-row">
            <button type="button" id="sa-do-export-png" class="sa-pill-btn is-active">${uiIcon("image", { size: 14 })} ${escapeHtml(toolT(lg, "sbExpPngBtn"))}</button>
            <button type="button" id="sa-do-export-svg" class="sa-pill-btn">${uiIcon("regions", { size: 14 })} ${escapeHtml(toolT(lg, "sbExpSvgBtn"))}</button>
            <button type="button" id="sa-do-export-midi-scale" class="sa-pill-btn">${uiIcon("chords", { size: 14 })} ${escapeHtml(toolT(lg, "sbExpMidiScale"))}</button>
            <button type="button" id="sa-do-export-midi-sayr" class="sa-pill-btn">${uiIcon("staff", { size: 14 })} ${escapeHtml(toolT(lg, "sbExpMidiSayr"))}</button>
            <button type="button" id="sa-do-export-musicxml" class="sa-pill-btn">${uiIcon("file", { size: 14 })} ${escapeHtml(toolT(lg, "sbExpXmlBtn"))}</button>
          </div>
        </div>

        <div class="sa-modal-section">
          <div class="sa-toolbar-label">${escapeHtml(toolT(lg, "sbSnapSection"))}</div>
          <div class="sa-snap-create-row">
            <input type="text" id="sa-new-snap-name" placeholder="${escapeHtml(toolT(lg, "sbSnapPh"))}" maxlength="64" />
            <button type="button" id="sa-btn-save-snap" class="sa-pill-btn is-active">＋ ${escapeHtml(toolT(lg, "sbSave"))}</button>
          </div>
          <div class="sa-saved-tuning-list">${snapsHtml}</div>
        </div>

        <div class="sa-modal-section">
          <div class="sa-toolbar-label">${escapeHtml(toolT(lg, "opSectionTitle"))}</div>
          <div class="sa-export-btn-row">
            <button type="button" id="sa-btn-oudpack-export" class="sa-pill-btn is-active">${uiIcon("packageBox", { size: 14 })} ${escapeHtml(toolT(lg, "opExportBtn"))}</button>
            <button type="button" id="sa-btn-oudpack-import" class="sa-pill-btn">${uiIcon("upload", { size: 14 })} ${escapeHtml(toolT(lg, "opImportBtn"))}</button>
          </div>
        </div>

        <div class="sa-modal-section">
          <div class="sa-toolbar-label">${escapeHtml(toolT(lg, "sbBackupSec"))}</div>
          <div class="sa-export-btn-row">
            <button type="button" id="sa-btn-backup-json" class="sa-pill-btn">${uiIcon("download", { size: 14 })} ${escapeHtml(toolT(lg, "sbBackupExp"))}</button>
            <label class="sa-pill-btn sa-file-label">
              ${uiIcon("upload", { size: 14 })} ${escapeHtml(toolT(lg, "sbBackupImp"))}
              <input type="file" id="sa-input-import-json" accept="application/json,.json" hidden />
            </label>
          </div>
        </div>
      </div>
    `);

    modal.querySelector("#sa-close-export-modal")?.addEventListener("click", () => shell.close("button"));

    modal.querySelector("#sa-do-export-png")?.addEventListener("click", ctx.triggerExportPng);
    modal.querySelector("#sa-do-export-svg")?.addEventListener("click", ctx.triggerExportSvg);
    modal.querySelector("#sa-do-export-midi-scale")?.addEventListener("click", () => ctx.triggerExportMidi(false));
    modal.querySelector("#sa-do-export-midi-sayr")?.addEventListener("click", () => ctx.triggerExportMidi(true));
    modal.querySelector("#sa-do-export-musicxml")?.addEventListener("click", ctx.triggerExportMusicXml);
    modal.querySelector("#sa-btn-oudpack-export")?.addEventListener("click", () => { shell.close("replace"); ctx.openOudpackExport(); });
    modal.querySelector("#sa-btn-oudpack-import")?.addEventListener("click", () => { shell.close("replace"); ctx.openOudpackImport(); });

    modal.querySelector("#sa-btn-save-snap")?.addEventListener("click", () => {
      const inp = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-new-snap-name"));
      const name = (inp?.value || "").trim() || lbl.title;
      saveSnapshot({
        name,
        state: ctx.deps.getState?.() || {},
        a4Hz: ctx.getCurrentA4(),
        clarityMode: ctx.getCurrentClarity()
      });
      showToast(toolT(ctx.getLang(), "sbSnapSaved", { name }), { type: "success", icon: "save" });
      renderBody();
    });

    modal.querySelectorAll("[data-sa-load-snap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sa-load-snap");
        const snap = loadSnapshots().find((x) => x.id === id);
        if (!snap) return;
        const nextA4 = saveA4Hz(clampA4Hz(snap.a4Hz));
        ctx.setCurrentA4(nextA4);
        ctx.deps.onA4Changed?.(nextA4);
        ctx.setClarityProgrammatically(snap.clarityMode || NECK_CLARITY_MODES.POSITION);
        ctx.deps.onRestoreSnapshotState?.(snap.state);
        showToast(toolT(ctx.getLang(), "sbSnapLoaded", { name: snap.name }), { type: "success", icon: "sparkle" });
        shell.close("load");
      });
    });

    modal.querySelectorAll("[data-sa-del-snap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sa-del-snap") || "";
        deleteSnapshot(id);
        showToast(toolT(ctx.getLang(), "sbSnapDel"), { type: "info" });
        renderBody();
      });
    });

    modal.querySelector("#sa-btn-backup-json")?.addEventListener("click", () => {
      const json = buildFullBackupJson();
      triggerSafeBlobDownload(
        json,
        `oud-visualizer-backup-${new Date().toISOString().slice(0, 10)}.json`,
        "application/json;charset=utf-8"
      );
      showToast(toolT(ctx.getLang(), "sbBackupToast"), { type: "success", icon: "" });
    });

    modal.querySelector("#sa-input-import-json")?.addEventListener("change", async (ev) => {
      const file = /** @type {HTMLInputElement} */ (ev.target).files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const res = importFullBackupJson(text);
        if (ctx.deps.DB?.tunings) mergeCustomTuningsIntoDb(ctx.deps.DB.tunings);
        ctx.deps.onCustomTuningsChanged?.();
        showToast(
          en
            ? `Imported ${res.snapshotsImported} snapshots & ${res.tuningsImported} tunings`
            : `Importados: ${res.snapshotsImported} snapshots e ${res.tuningsImported} afinações`,
          { type: "success", icon: "" }
        );
        renderBody();
      } catch {
        showToast(toolT(ctx.getLang(), "sbBackupErr"), { type: "error" });
      }
    });
  };

  renderBody();
  shell.focusFirst();
}

/**
 * 4. Modal de Afinações Customizadas (Scordatura 24-TET)
 * @param {{ deps: any, getLang: () => string }} ctx
 */
export function openCustomTuningsDrawer(ctx) {
  if (typeof document === "undefined") return;
  const shell = mountModal({
    id: "customTunings",
    domId: "sa-custom-tunings-modal"
  });
  const modal = shell.el;

  const state = ctx.deps.getState?.() || {};
  const activeTuning =
    ctx.deps.DB?.tunings?.find((tn) => tn.id === state.tuningId) || ctx.deps.DB?.tunings?.[0];
  const baseCourses = activeTuning?.courses || [
    { course: 1, label: "C4", open_q: 96, freq_hz: 261.63 },
    { course: 2, label: "G3", open_q: 82, freq_hz: 196.0 },
    { course: 3, label: "D3", open_q: 68, freq_hz: 146.83 },
    { course: 4, label: "A2", open_q: 54, freq_hz: 110.0 },
    { course: 5, label: "F2", open_q: 44, freq_hz: 87.31 },
    { course: 6, label: "C2", open_q: 34, freq_hz: 65.41 }
  ];

  const renderModalBody = () => {
    const lg = ctx.getLang();
    const saved = loadCustomTunings();

    const savedListHtml = saved.length
      ? saved
          .map(
            (tn) => `
        <div class="sa-saved-tuning-row">
          <div>
            <strong>${escapeHtml(tn.name)}</strong>
            <div class="sa-saved-tuning-sub">${tn.courses.map((c) => escapeHtml(c.label)).join(" – ")}</div>
          </div>
          <div class="sa-saved-tuning-actions">
            <button type="button" class="sa-mini-chip" data-sa-apply-tuning="${escapeHtml(tn.id)}">${escapeHtml(toolT(lg, "sbTunApply"))}</button>
            <button type="button" class="sa-mini-chip sa-danger-chip" data-sa-del-tuning="${escapeHtml(tn.id)}">✕</button>
          </div>
        </div>`
          )
          .join("")
      : `<p class="sa-empty-hint">${escapeHtml(toolT(lg, "sbTunEmpty"))}</p>`;

    const courseInputsHtml = baseCourses
      .map(
        (c, idx) => `
      <label class="sa-course-edit-cell">
        <span>${escapeHtml(t(lg, `courseOrd${idx + 1}`))} ${escapeHtml(t(lg, "courseWord"))}</span>
        <input type="number" min="24" max="144" step="1" data-sa-course-q="${idx}" value="${escapeHtml(c.open_q)}" />
        <small data-sa-course-lbl="${idx}">${escapeHtml(c.label)}</small>
      </label>`
      )
      .join("");

    setSafeHtml(modal, `
      <div class="sa-modal-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(toolT(lg, "sbTunAria"))}">
        <div class="sa-modal-header">
          <h3>${uiIcon("sparkle", { size: 14 })} ${escapeHtml(toolT(lg, "sbTunTitle"))}</h3>
          <button type="button" id="sa-close-tunings-modal" class="sa-mini-chip">✕</button>
        </div>
        <div class="sa-modal-section">
          <label class="sa-field-label">
            <span>${escapeHtml(toolT(lg, "sbTunNameLbl"))}</span>
            <input type="text" id="sa-new-tuning-name" placeholder="${escapeHtml(toolT(lg, "sbTunNamePh"))}" maxlength="60" />
          </label>
          <div class="sa-course-edit-grid">${courseInputsHtml}</div>
          <button type="button" id="sa-btn-create-tuning" class="sa-pill-btn is-active">
            ＋ ${escapeHtml(toolT(lg, "sbTunSaveBtn"))}
          </button>
        </div>
        <div class="sa-modal-section">
          <h4>${escapeHtml(toolT(lg, "sbTunSavedLib"))}</h4>
          <div class="sa-saved-tuning-list">${savedListHtml}</div>
        </div>
      </div>
    `);

    modal.querySelector("#sa-close-tunings-modal")?.addEventListener("click", () => {
      shell.close("button");
    });

    modal.querySelectorAll("[data-sa-course-q]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = inp.getAttribute("data-sa-course-q");
        const q = Number(/** @type {HTMLInputElement} */ (inp).value);
        const lbl = modal.querySelector(`[data-sa-course-lbl="${idx}"]`);
        if (lbl && Number.isFinite(q)) {
          lbl.textContent = formatAbsQ24Label(q);
        }
      });
    });

    modal.querySelector("#sa-btn-create-tuning")?.addEventListener("click", () => {
      const nameInput = /** @type {HTMLInputElement | null} */ (modal.querySelector("#sa-new-tuning-name"));
      const name = (nameInput?.value || "").trim();
      if (!name) {
        showToast(toolT(ctx.getLang(), "sbTunNeedName"), { type: "warn" });
        return;
      }
      const courses = Array.from(modal.querySelectorAll("[data-sa-course-q]")).map((el, idx) => {
        const openQ = Math.round(Number(/** @type {HTMLInputElement} */ (el).value));
        return {
          course: idx + 1,
          open_q: openQ,
          label: formatAbsQ24Label(openQ),
          freq_hz: calcFreq440FromAbsQ(openQ)
        };
      });

      const created = saveCustomTuning({ name, courses, tradition: state.tradition || "damascus" });
      if (ctx.deps.DB?.tunings) mergeCustomTuningsIntoDb(ctx.deps.DB.tunings);
      if (typeof ctx.deps.onCustomTuningsChanged === "function") {
        ctx.deps.onCustomTuningsChanged(created.id);
      }
      showToast(toolT(ctx.getLang(), "sbTunSaved", { name: created.name }), { type: "success" });
      renderModalBody();
    });

    modal.querySelectorAll("[data-sa-apply-tuning]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sa-apply-tuning") || "";
        if (ctx.deps.DB?.tunings) mergeCustomTuningsIntoDb(ctx.deps.DB.tunings);
        if (typeof ctx.deps.onCustomTuningsChanged === "function") {
          ctx.deps.onCustomTuningsChanged(id);
        }
        showToast(toolT(ctx.getLang(), "sbTunApplied"), { type: "success" });
        shell.close("apply");
      });
    });

    modal.querySelectorAll("[data-sa-del-tuning]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sa-del-tuning") || "";
        deleteCustomTuning(id);
        if (ctx.deps.DB?.tunings) mergeCustomTuningsIntoDb(ctx.deps.DB.tunings);
        if (typeof ctx.deps.onCustomTuningsChanged === "function") {
          ctx.deps.onCustomTuningsChanged();
        }
        showToast(toolT(ctx.getLang(), "sbTunDeleted"), { type: "info" });
        renderModalBody();
      });
    });
  };

  renderModalBody();
  shell.focusFirst();
}
