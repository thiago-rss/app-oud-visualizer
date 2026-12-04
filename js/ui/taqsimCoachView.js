// @ts-check
/**
 * Painel Retrátil do Coach de Arco de Taqsim ao Vivo (v5.4.0)
 * Acoplado acima do braço (padrão Melógrafo), com leitura híbrida (Mic/DI YIN + braço virtual),
 * sugestões de modulação no Ato 2 (Intiqal) e cartão-resumo pós-improviso.
 */

import { toolT } from "../core/i18nToolsLocales.js";
import { escapeHtml } from "../core/uiRuntime.js";
import { uiIcon } from "./icons.js";
import { showToast } from "./toastView.js";
import {
  TAQSIM_ACTS,
  buildTaqsimArcBlueprint,
  createTaqsimSession
} from "../core/taqsimArcEngine.js";

/**
 * @param {number} ms
 */
function formatClock(ms) {
  const totalSec = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * @param {number} relQ
 * @param {number} rootQ
 * @param {any[]} pcs
 */
function formatRelQLabel(relQ, rootQ, pcs) {
  const idx = ((Math.round(rootQ + relQ) % 24) + 24) % 24;
  const noteName = pcs?.[idx]?.flat || `${idx}q`;
  return relQ >= 24 ? `${noteName}'` : noteName;
}

/**
 * @param {{
 *   getState: () => any,
 *   DB: any,
 *   getPitchClasses24: () => any[],
 *   isPitchListening?: () => boolean,
 *   onOpenLivePitch?: () => void,
 *   onApplyModulation?: (maqamId: string) => void,
 *   onVisibilityChange?: (visible: boolean) => void
 * }} deps
 */
export function createTaqsimCoachController(deps) {
  let panelVisible = false;
  let durationMode = /** @type {"2m" | "4m" | "free"} */ ("2m");
  /** @type {ReturnType<typeof createTaqsimSession> | null} */
  let session = null;
  /** @type {any} */
  let lastSummary = null;
  /** @type {{ entityId: string, mode: string, rootQ: number } | null} */
  let originContext = null;
  /** @type {number | null} */
  let tickerId = null;

  const getLang = () => deps.getState?.()?.lang || "pt";

  function resolveActiveEntity() {
    const st = deps.getState?.() || {};
    const pools = {
      MAQAM: deps.DB?.maqamat || [],
      JINS: deps.DB?.ajnas || [],
      SCALE: deps.DB?.scales || [],
      CHORD: deps.DB?.chords || [],
      CADENCE: deps.DB?.cadences || []
    };
    const pool = pools[st.mode] || pools.MAQAM;
    const entity = pool.find((x) => x.id === st.entityId) || pool[0] || deps.DB?.maqamat?.[0];
    return { entity, rootQ: Number(st.rootQ) || 0, mode: st.mode || "MAQAM" };
  }

  function ensureFreshBlueprint() {
    const { entity, rootQ } = resolveActiveEntity();
    return buildTaqsimArcBlueprint(entity, rootQ, deps.DB);
  }

  function stopTicker() {
    if (tickerId !== null && typeof window !== "undefined") {
      window.clearInterval(tickerId);
      tickerId = null;
    }
  }

  function startTicker() {
    stopTicker();
    if (typeof window === "undefined") return;
    tickerId = window.setInterval(() => {
      if (!panelVisible || !session) return;
      const snap = session.getSnapshot();
      if (snap.status !== "running") return;
      const clockEl = document.getElementById("sa-tq-clock");
      if (clockEl) {
        const budget = snap.totalBudgetMs > 0 ? ` / ${formatClock(snap.totalBudgetMs)}` : "";
        clockEl.textContent = `${formatClock(snap.elapsedMs)}${budget}`;
      }
    }, 500);
  }

  function startNewSession() {
    const st = deps.getState?.() || {};
    originContext = {
      entityId: st.entityId || "maqam_rast",
      mode: st.mode || "MAQAM",
      rootQ: Number(st.rootQ) || 0
    };
    const bp = ensureFreshBlueprint();
    session = createTaqsimSession({ blueprint: bp, durationMode });
    session.start();
    lastSummary = null;
    startTicker();
    renderBar();
  }

  function finishActiveSession() {
    if (!session) return;
    lastSummary = session.finish();
    stopTicker();
    renderBar();
  }

  function setPanelVisible(visible) {
    panelVisible = Boolean(visible);
    if (!panelVisible) {
      stopTicker();
    } else if (session?.getSnapshot?.().status === "running") {
      startTicker();
    }
    renderBar();
    deps.onVisibilityChange?.(panelVisible);
  }

  function togglePanel() {
    setPanelVisible(!panelVisible);
  }

  /**
   * Recebe leitura viva do detector YIN (Mic/DI) ou Zahfa.
   * @param {any} detection
   */
  function onLiveDetection(detection) {
    if (!panelVisible || !session || !detection) return;
    const snap = session.getSnapshot();
    if (snap.status !== "running") return;
    const absQ = Number.isFinite(detection.absQ) ? Number(detection.absQ) : null;
    if (absQ === null) return;
    session.feedNote({
      absQ,
      cents: Number(detection.cents) || 0,
      status: detection.status || "IN_TUNE",
      label: detection.noteName || detection.label || "",
      source: "mic"
    });
    renderBar();
  }

  /**
   * Recebe nota clicada diretamente no braço SVG (modo virtual sem microfone).
   * @param {{ absQ: number, label?: string }} detail
   */
  function onVirtualNote(detail) {
    if (!panelVisible || !session || !detail) return;
    const snap = session.getSnapshot();
    if (snap.status !== "running") return;
    if (!Number.isFinite(detail.absQ)) return;
    session.feedNote({
      absQ: Number(detail.absQ),
      cents: 0,
      status: "IN_TUNE",
      label: detail.label || "",
      source: "virtual"
    });
    renderBar();
  }

  function renderBar() {
    if (typeof document === "undefined") return;
    const host =
      document.querySelector(".neck-showcase") ||
      document.querySelector(".fretboard-panel") ||
      document.querySelector("main");
    if (!host) return;

    let bar = document.getElementById("sa-taqsim-coach-bar");
    if (!panelVisible) {
      if (bar) bar.hidden = true;
      return;
    }

    if (!bar) {
      bar = document.createElement("section");
      bar.id = "sa-taqsim-coach-bar";
      bar.className = "sa-taqsim-coach-bar";
      bar.setAttribute("aria-label", toolT(getLang(), "tqTitle"));
      const stageAnchor =
        document.getElementById("sa-melograph-bar") ||
        document.getElementById("sa-stage-toolbar")?.nextElementSibling ||
        host.firstElementChild;
      if (stageAnchor && stageAnchor.parentElement === host) {
        host.insertBefore(bar, stageAnchor);
      } else {
        host.prepend(bar);
      }
    }
    bar.hidden = false;

    const lg = getLang();
    const pcs = deps.getPitchClasses24?.() || [];
    const bp = session ? session.blueprint : ensureFreshBlueprint();
    const snap = session ? session.getSnapshot() : null;
    const isRunning = snap?.status === "running";
    const isPaused = snap?.status === "paused";
    const isFinished = snap?.status === "finished" && Boolean(lastSummary);
    const activeIdx = snap ? snap.activeActIndex : 0;
    const listeningMic = Boolean(deps.isPitchListening?.());

    const actsHtml = TAQSIM_ACTS.map((act) => {
      const pct = snap ? snap.actProgress[act.index] : 0;
      const isCur = !isFinished && activeIdx === act.index;
      const isDone = snap ? (act.index < activeIdx || pct >= 100) : false;
      return `
        <button type="button" class="sa-tq-act-card ${isCur ? "is-current" : ""} ${isDone ? "is-done" : ""}" data-sa-tq-act="${act.index}">
          <span class="sa-tq-act-head">
            <span class="sa-tq-act-num">${act.index + 1}</span>
            <strong>${escapeHtml(toolT(lg, act.nameKey))}</strong>
            <span class="sa-tq-act-pct">${pct}%</span>
          </span>
          <span class="sa-tq-act-track"><span class="sa-tq-act-fill" data-pct="${pct}"></span></span>
        </button>
      `;
    }).join("");

    const activeActMeta = TAQSIM_ACTS[activeIdx] || TAQSIM_ACTS[0];
    const targetDegrees = bp.actTargets[activeIdx] || [];
    const hitSet = new Set(snap?.actHitTargets?.[activeIdx] || []);
    const targetChipsHtml = targetDegrees.map((tq) => {
      const hit = hitSet.has(tq);
      const lbl = formatRelQLabel(tq, bp.rootQ, pcs);
      return `<span class="sa-tq-deg-chip ${hit ? "is-hit" : ""}">${escapeHtml(lbl)}</span>`;
    }).join("");

    const modButtonsHtml = (activeIdx === 1 && bp.suggestedModulations.length)
      ? `
        <div class="sa-tq-mod-row">
          <span class="sa-tq-meta-lbl">${uiIcon("compass", { size: 13 })} ${escapeHtml(toolT(lg, "tqModSuggest"))}</span>
          ${bp.suggestedModulations.map((m) => `
            <button type="button" class="sa-mini-chip" data-sa-tq-mod="${escapeHtml(m.id)}" data-sa-tq-mod-name="${escapeHtml(m.name)}">
              ${uiIcon("bolt", { size: 12 })} ${escapeHtml(m.name)}
            </button>
          `).join("")}
        </div>
      `
      : "";

    const curSt = deps.getState?.() || {};
    const canReturnOrigin = Boolean(
      originContext && originContext.entityId && curSt.entityId !== originContext.entityId
    );
    const returnOriginBtnHtml = canReturnOrigin
      ? `<button type="button" id="sa-tq-return-origin" class="sa-mini-chip is-active">${uiIcon("undo", { size: 13 })} ${escapeHtml(toolT(lg, "tqReturnOrigin"))}</button>`
      : "";

    const summaryHtml = isFinished && lastSummary
      ? `
        <div class="sa-tq-summary-card">
          <div class="sa-tq-summary-head">
            <strong>${uiIcon("sparkle", { size: 14 })} ${escapeHtml(toolT(lg, "tqSummaryTitle"))}</strong>
            <button type="button" id="sa-tq-new-btn" class="sa-pill-btn is-active">${uiIcon("refresh", { size: 13 })} ${escapeHtml(toolT(lg, "tqNew"))}</button>
          </div>
          <div class="sa-tq-summary-metrics">
            <span class="sa-tq-metric"><span>${escapeHtml(toolT(lg, "tqSummaryDuration"))}</span><strong>${formatClock(lastSummary.elapsedMs)}</strong></span>
            <span class="sa-tq-metric"><span>${escapeHtml(toolT(lg, "tqSummaryAccuracy"))}</span><strong>${lastSummary.accuracyPct}% (${lastSummary.meanAbsCents}¢)</strong></span>
            <span class="sa-tq-metric"><span>${escapeHtml(toolT(lg, "tqSummaryStable"))}</span><strong>${lastSummary.mostStable ? escapeHtml(formatRelQLabel(lastSummary.mostStable.relQ, bp.rootQ, pcs)) : "—"}</strong></span>
            <span class="sa-tq-metric"><span>${escapeHtml(toolT(lg, "tqSummaryFocus"))}</span><strong>${lastSummary.needsAttention ? escapeHtml(formatRelQLabel(lastSummary.needsAttention.relQ, bp.rootQ, pcs)) : "—"}</strong></span>
          </div>
          <div class="sa-tq-summary-flags">
            <span class="sa-tq-flag ${lastSummary.reachedJawab ? "is-ok" : ""}">${escapeHtml(toolT(lg, lastSummary.reachedJawab ? "tqSummaryJawabOk" : "tqSummaryJawabMiss"))}</span>
            <span class="sa-tq-flag ${lastSummary.resolvedQafla ? "is-ok" : ""}">${escapeHtml(toolT(lg, lastSummary.resolvedQafla ? "tqSummaryQaflaOk" : "tqSummaryQaflaMiss"))}</span>
          </div>
          <p class="sa-tq-summary-tip">${uiIcon("lightbulb", { size: 13 })} ${escapeHtml(toolT(lg, lastSummary.focusTipKey))}</p>
        </div>
      `
      : `
        <div class="sa-tq-live-row">
          <div class="sa-tq-goal-col">
            <p class="sa-tq-goal-text">${escapeHtml(toolT(lg, activeActMeta.goalKey))}</p>
            <div class="sa-tq-deg-row">
              <span class="sa-tq-meta-lbl">${uiIcon("target", { size: 13 })} ${escapeHtml(toolT(lg, "tqTargetDegrees"))}:</span>
              ${targetChipsHtml}
              ${returnOriginBtnHtml}
            </div>
            ${modButtonsHtml}
          </div>
          <div class="sa-tq-telemetry-col">
            <span class="sa-tq-source-pill ${listeningMic ? "is-mic" : ""}">
              ${uiIcon(listeningMic ? "mic" : "fingerboard", { size: 13 })}
              ${escapeHtml(toolT(lg, listeningMic ? "tqSourceMic" : "tqSourceVirtual"))}
            </span>
            ${snap ? `<span class="sa-tq-acc-pill">${snap.accuracyPct}% · ${snap.meanAbsCents}¢</span>` : ""}
          </div>
        </div>
      `;

    const budgetSuffix = snap && snap.totalBudgetMs > 0 ? ` / ${formatClock(snap.totalBudgetMs)}` : "";
    const clockText = snap ? `${formatClock(snap.elapsedMs)}${budgetSuffix}` : "00:00";

    bar.innerHTML = `
      <div class="sa-tq-header">
        <div class="sa-tq-title-group">
          <span class="sa-tq-title">${uiIcon("dulab", { size: 15 })} <strong>${escapeHtml(toolT(lg, "tqTitle"))}</strong></span>
          <span class="sa-tq-context-badge">${escapeHtml(bp.entityName)} (${escapeHtml(formatRelQLabel(0, bp.rootQ, pcs))})</span>
          <span id="sa-tq-clock" class="sa-tq-clock">${uiIcon("timer", { size: 13 })} ${clockText}</span>
        </div>
        <div class="sa-tq-controls">
          <div class="sa-tq-dur-group" role="group" aria-label="Duration">
            ${(["2m", "4m", "free"]).map((dm) => {
              const k = dm === "2m" ? "tqDur2m" : (dm === "4m" ? "tqDur4m" : "tqDurFree");
              return `<button type="button" class="sa-mini-chip ${durationMode === dm ? "is-active" : ""}" data-sa-tq-dur="${dm}">${escapeHtml(toolT(lg, k))}</button>`;
            }).join("")}
          </div>
          ${(!isRunning && !isPaused)
            ? `<button type="button" id="sa-tq-btn-start" class="sa-pill-btn is-active">${uiIcon("play", { size: 13 })} ${escapeHtml(toolT(lg, "tqStart"))}</button>`
            : (isRunning
              ? `<button type="button" id="sa-tq-btn-pause" class="sa-pill-btn">${uiIcon("pause", { size: 13 })} ${escapeHtml(toolT(lg, "tqPause"))}</button>`
              : `<button type="button" id="sa-tq-btn-resume" class="sa-pill-btn is-active">${uiIcon("play", { size: 13 })} ${escapeHtml(toolT(lg, "tqResume"))}</button>`)}
          ${(isRunning || isPaused)
            ? `<button type="button" id="sa-tq-btn-next" class="sa-mini-chip">${escapeHtml(toolT(lg, "tqNextAct"))} ▶</button>
               <button type="button" id="sa-tq-btn-finish" class="sa-mini-chip">${escapeHtml(toolT(lg, "tqFinish"))}</button>`
            : ""}
          <button type="button" id="sa-tq-btn-close" class="sa-mini-chip" aria-label="${escapeHtml(toolT(lg, "tqClose"))}">✕</button>
        </div>
      </div>
      <div class="sa-tq-acts-grid">${actsHtml}</div>
      ${summaryHtml}
    `;

    // Aplica larguras das barras de progresso via DOM (CSP-safe)
    bar.querySelectorAll(".sa-tq-act-fill").forEach((el) => {
      const pct = Number(el.getAttribute("data-pct") || "0");
      /** @type {HTMLElement} */ (el).style.width = `${Math.max(0, Math.min(100, pct))}%`;
    });

    // Listeners
    bar.querySelector("#sa-tq-btn-close")?.addEventListener("click", () => setPanelVisible(false));
    bar.querySelector("#sa-tq-btn-start")?.addEventListener("click", startNewSession);
    bar.querySelector("#sa-tq-new-btn")?.addEventListener("click", startNewSession);
    bar.querySelector("#sa-tq-btn-pause")?.addEventListener("click", () => {
      session?.pause();
      renderBar();
    });
    bar.querySelector("#sa-tq-btn-resume")?.addEventListener("click", () => {
      session?.resume();
      startTicker();
      renderBar();
    });
    bar.querySelector("#sa-tq-btn-next")?.addEventListener("click", () => {
      if (!session) return;
      const curSnap = session.getSnapshot();
      if (curSnap.activeActIndex >= 3) {
        finishActiveSession();
      } else {
        session.nextAct("manual");
        renderBar();
      }
    });
    bar.querySelector("#sa-tq-btn-finish")?.addEventListener("click", finishActiveSession);

    bar.querySelectorAll("[data-sa-tq-dur]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dm = btn.getAttribute("data-sa-tq-dur");
        if (dm === "2m" || dm === "4m" || dm === "free") {
          durationMode = dm;
          if (!session || session.getSnapshot().status === "finished") {
            renderBar();
          } else {
            startNewSession();
          }
        }
      });
    });

    bar.querySelectorAll("[data-sa-tq-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-sa-tq-act"));
        if (!session) {
          startNewSession();
        }
        session?.setAct(idx, "manual");
        renderBar();
      });
    });

    bar.querySelectorAll("[data-sa-tq-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sa-tq-mod") || "";
        const name = btn.getAttribute("data-sa-tq-mod-name") || id;
        if (!id) return;
        deps.onApplyModulation?.(id);
        session?.recordModulation(id, name);
        showToast(toolT(getLang(), "tqModApplied", { name }), { type: "info", icon: "compass", durationMs: 1800 });
        renderBar();
      });
    });

    bar.querySelector("#sa-tq-return-origin")?.addEventListener("click", () => {
      if (!originContext) return;
      deps.onApplyModulation?.(originContext.entityId);
      if (session && session.getSnapshot().activeActIndex < 3) {
        session.setAct(3, "return_origin");
      }
      renderBar();
    });
  }

  return {
    isPanelVisible: () => panelVisible,
    setPanelVisible,
    togglePanel,
    startNewSession,
    finishActiveSession,
    onLiveDetection,
    onVirtualNote,
    renderBar
  };
}
