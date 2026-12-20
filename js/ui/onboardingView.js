import { mountModal, closeModal as closeManagedModal, hasOpenModal } from "./modalManager.js";
import { toolT } from "../core/i18nToolsLocales.js";
// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
import { setSafeHtml } from '../core/safeDom.js';
/**
 * onboardingView.js — Tutorial Interativo do Oud Visualizer (6 Passos · PT / EN)
 *
 * Acessível na primeira visita e a qualquer momento pelo menu  ("Como usar o app").
 * Apresenta o estúdio em linguagem acessível, preservando o termo Risha.
 */

export const ONBOARDING_STORAGE_KEY = "oud_onboarding_done_v1";

function hasCompletedOnboarding() {
  try {
    return typeof window !== "undefined" && window.localStorage?.getItem(ONBOARDING_STORAGE_KEY) === "1";
  } catch {
    return true;
  }
}

function markOnboardingCompleted() {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(ONBOARDING_STORAGE_KEY, "1");
    }
  } catch {
    // modo privado
  }
}

/**
 * @param {{
 *   getState: () => any,
 *   onOpenLivePitch?: () => void,
 *   onOpenStudyTab?: () => void,
 *   onOpenPalette?: () => void
 * }} deps
 */
export function createOnboardingController(deps) {
  let stepIdx = 0;
  /** @type {Element | null} */
  let highlightedEl = null;
  /** @type {((ev: KeyboardEvent) => void) | null} */
  let keydownHandler = null;

  const getLang = () => deps.getState?.()?.lang || "pt";

  function clearTargetHighlight() {
    if (highlightedEl) {
      highlightedEl.classList.remove("sa-tutorial-highlight");
      highlightedEl = null;
    }
  }

  /**
   * @param {string | null} selector
   * @param {string | null} [fallbackSelector=null]
   */
  function applyTargetHighlight(selector, fallbackSelector = null) {
    clearTargetHighlight();
    if (typeof document === "undefined") return;
    const isVisible = (node) => {
      if (!node || !(node instanceof HTMLElement || node instanceof SVGElement)) return false;
      const cs = window.getComputedStyle(node);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const rect = node.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    };
    let el = selector ? document.querySelector(selector) : null;
    if (!isVisible(el) && fallbackSelector) {
      el = document.querySelector(fallbackSelector);
    }
    if (!isVisible(el)) return;
    highlightedEl = el;
    el.classList.add("sa-tutorial-highlight");
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    try {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center", inline: "nearest" });
    } catch {
      // fallback silencioso
    }
  }

  function getSteps() {
    const lg = getLang();
    return [
      {
        icon: "sliders",
        shortLabel: toolT(lg, "onb1Short"),
        title: toolT(lg, "onb1Title"),
        body: toolT(lg, "onb1Body"),
        tip: toolT(lg, "onb1Tip"),
        highlightSelector: ".command-bar-shell",
        ctaLabel: null,
        ctaAction: null
      },
      {
        icon: "oud",
        shortLabel: toolT(lg, "onb2Short"),
        title: toolT(lg, "onb2Title"),
        body: toolT(lg, "onb2Body"),
        tip: toolT(lg, "onb2Tip"),
        highlightSelector: "#oud-neck",
        ctaLabel: null,
        ctaAction: null
      },
      {
        icon: "staff",
        shortLabel: toolT(lg, "onb3Short"),
        title: toolT(lg, "onb3Title"),
        body: toolT(lg, "onb3Body"),
        tip: toolT(lg, "onb3Tip"),
        highlightSelector: "#staff-stage-box",
        fallbackSelector: "#sa-btn-staff-toggle",
        ctaLabel: null,
        ctaAction: null
      },
      {
        icon: "mic",
        shortLabel: toolT(lg, "onb4Short"),
        title: toolT(lg, "onb4Title"),
        body: toolT(lg, "onb4Body"),
        tip: toolT(lg, "onb4Tip"),
        highlightSelector: "#btn-header-menu",
        ctaLabel: toolT(lg, "onb4Cta"),
        ctaAction: () => deps.onOpenLivePitch?.()
      },
      {
        icon: "study",
        shortLabel: toolT(lg, "onb5Short"),
        title: toolT(lg, "onb5Title"),
        body: toolT(lg, "onb5Body"),
        tip: toolT(lg, "onb5Tip"),
        highlightSelector: ".studio-deck",
        ctaLabel: toolT(lg, "onb5Cta"),
        ctaAction: () => deps.onOpenStudyTab?.()
      },
      {
        icon: "sparkle",
        shortLabel: toolT(lg, "onb6Short"),
        title: toolT(lg, "onb6Title"),
        body: toolT(lg, "onb6Body"),
        tip: toolT(lg, "onb6Tip"),
        highlightSelector: "#btn-header-menu",
        ctaLabel: toolT(lg, "onb6Cta"),
        ctaAction: () => deps.onOpenPalette?.()
      }
    ];
  }

  function close(markDone = true) {
    if (hasOpenModal("onboarding")) {
      closeManagedModal("onboarding", markDone ? "api" : "silent");
      return;
    }
    if (markDone) markOnboardingCompleted();
    clearTargetHighlight();
  }

  function open(startAt = 0) {
    if (typeof document === "undefined" || !document.body) return;
    close(false);

    const totalSteps = getSteps().length;
    stepIdx = Math.max(0, Math.min(totalSteps - 1, startAt));

    let render = () => {};
    const shell = mountModal({
      id: "onboarding",
      domId: "sa-onboarding-modal",
      className: "sa-modal-backdrop sa-tutorial-backdrop",
      onClose: (reason) => {
        if (reason !== "silent" && reason !== "remount") {
          markOnboardingCompleted();
        }
        clearTargetHighlight();
      },
      onKeyDown: (ev) => {
        if (ev.key === "ArrowRight") {
          ev.preventDefault();
          const maxIdx = getSteps().length - 1;
          if (stepIdx < maxIdx) {
            stepIdx += 1;
            render();
          }
          return true;
        }
        if (ev.key === "ArrowLeft") {
          ev.preventDefault();
          if (stepIdx > 0) {
            stepIdx -= 1;
            render();
          }
          return true;
        }
        return false;
      }
    });
    const modal = shell.el;

    render = () => {
      const lg = getLang();
      const steps = getSteps();
      const step = steps[stepIdx] || steps[0];
      const pct = Math.round(((stepIdx + 1) / steps.length) * 100);

      applyTargetHighlight(step.highlightSelector, /** @type {any} */ (step).fallbackSelector || null);

      const stepPillsHtml = steps
        .map((st, idx) => `
          <button
            type="button"
            class="sa-tut-step-pill ${idx === stepIdx ? "is-active" : ""} ${idx < stepIdx ? "is-visited" : ""}"
            data-tut-step="${idx}"
            aria-current="${idx === stepIdx ? "step" : "false"}"
          >
            <span class="sa-tut-step-num">${idx + 1}</span>
            <span class="sa-tut-step-lbl">${st.shortLabel}</span>
          </button>
        `)
        .join("");

      setSafeHtml(modal, `
        <div class="sa-modal-card sa-onb-card sa-tutorial-card" role="dialog" aria-modal="true" aria-labelledby="sa-onb-title">
          <div class="sa-modal-header sa-tutorial-header">
            <div class="sa-tutorial-title-wrap">
              <span class="sa-tutorial-kicker">
                ${uiIcon("compass", { size: 14 })} ${toolT(lg, "onbKicker")} · ${stepIdx + 1}/${steps.length}
              </span>
              <h3 id="sa-onb-title"><span class="ui-ico-slot" aria-hidden="true">${uiIcon(step.icon || "compass", { size: 18 })}</span> <span>${step.title}</span></h3>
            </div>
            <button type="button" class="sa-modal-close" id="sa-onb-close" aria-label="${toolT(lg, "onbClose")}">✕</button>
          </div>

          <div class="sa-tutorial-progress-track" aria-hidden="true">
            <div class="sa-tutorial-progress-fill" style="width:${pct}%"></div>
          </div>

          <div class="sa-tutorial-steps-nav" role="tablist" aria-label="${toolT(lg, "onbStepsAria")}">
            ${stepPillsHtml}
          </div>

          <div class="sa-modal-body sa-onb-body sa-tutorial-body">
            <p class="sa-onb-text">${step.body}</p>

            ${step.tip ? `
              <div class="sa-tutorial-tip">
                <strong>${uiIcon("lightbulb", { size: 14 })} ${toolT(lg, "onbTipLabel")}</strong> ${step.tip}
              </div>
            ` : ""}

            ${step.ctaLabel ? `
              <div class="sa-onb-quick">
                <button type="button" class="sa-pill-btn" id="sa-onb-cta">${step.ctaLabel}</button>
              </div>
            ` : ""}

            <div class="sa-onb-footer">
              <span class="sa-tutorial-kbd-hint">
                ${toolT(lg, "onbKbdHint")}
              </span>
              <div class="sa-onb-nav">
                <button type="button" class="sa-mini-chip" id="sa-onb-skip">${toolT(lg, "onbClose")}</button>
                ${stepIdx > 0 ? `<button type="button" class="sa-mini-chip" id="sa-onb-prev">← ${toolT(lg, "onbBack")}</button>` : ""}
                <button type="button" class="sa-pill-btn is-active" id="sa-onb-next">
                  ${stepIdx < steps.length - 1 ? toolT(lg, "onbNext") : toolT(lg, "onbStart")}
                </button>
              </div>
            </div>
          </div>
        </div>
      `);

      modal.querySelector("#sa-onb-close")?.addEventListener("click", () => close(true));
      modal.querySelector("#sa-onb-skip")?.addEventListener("click", () => close(true));
      modal.querySelector("#sa-onb-prev")?.addEventListener("click", () => {
        stepIdx = Math.max(0, stepIdx - 1);
        render();
      });
      modal.querySelector("#sa-onb-next")?.addEventListener("click", () => {
        if (stepIdx < steps.length - 1) {
          stepIdx += 1;
          render();
        } else {
          close(true);
        }
      });
      modal.querySelector("#sa-onb-cta")?.addEventListener("click", () => {
        const fn = step.ctaAction;
        close(true);
        fn?.();
      });
      modal.querySelectorAll("[data-tut-step]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextIdx = Number(btn.getAttribute("data-tut-step"));
          if (Number.isInteger(nextIdx) && nextIdx >= 0 && nextIdx < steps.length) {
            stepIdx = nextIdx;
            render();
          }
        });
      });

      const primaryBtn = /** @type {HTMLElement | null} */ (modal.querySelector("#sa-onb-next"));
      primaryBtn?.focus();
    };

    // Teclado (ArrowLeft/ArrowRight/Escape) e clique no backdrop gerenciados pelo modalManager

    render();
  }

  function maybeAutoShow() {
    if (hasCompletedOnboarding()) return;
    // Evita interromper quando o usuário chega por link direto de aula (#les=...)
    if (typeof window !== "undefined" && window.location.hash.includes("les=")) {
      markOnboardingCompleted();
      return;
    }
    window.setTimeout(() => {
      if (!hasCompletedOnboarding()) {
        open(0);
      }
    }, 900);
  }

  return {
    open,
    close,
    maybeAutoShow
  };
}
