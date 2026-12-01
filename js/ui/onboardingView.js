// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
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

  const isEn = () => deps.getState?.()?.lang === "en";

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
    const en = isEn();
    return [
      {
        icon: "sliders",
        shortLabel: en ? "Controls" : "Controles",
        title: en ? "Choose Tuning, Scale & Rhythm" : "Escolha Afinação, Escala e Ritmo",
        body: en
          ? "Use the top control bar to pick your Oud tuning, choose a root note, explore scales (Maqamat), blocks (Ajnas) or chords, adjust hand position, and turn on rhythmic accompaniment."
          : "Na barra superior de controles você escolhe a afinação do seu Oud, define a Nota Base, explora escalas (Maqamat), blocos ou acordes, ajusta a posição da mão e liga o ritmo de acompanhamento.",
        tip: en
          ? "Click any of the 4 cards in the top bar to open its options without leaving the neck."
          : "Clique em qualquer um dos 4 blocos da barra superior para abrir as opções sem sair da visão do braço.",
        highlightSelector: ".command-bar-shell",
        ctaLabel: null,
        ctaAction: null
      },
      {
        icon: "oud",
        shortLabel: en ? "Neck" : "Braço",
        title: en ? "Explore the Interactive Neck & Pegs" : "Explore o Braço Interativo e as Cravelhas",
        body: en
          ? "Click any note on the neck or any tuning peg on the headstock to hear the Oud sound. Double-click any note to set it as the new Root Note and isolate a 1-octave path."
          : "Clique em qualquer nota no braço ou nas cravelhas do cabeçote para ouvir o som do Oud. Dê duplo clique em uma nota para defini-la como nova Nota Base e ver um caminho claro de 1 oitava.",
        tip: en
          ? "Use the bar above the neck to switch between Free Mode, Position, 1st Octave, and Full Neck."
          : "Use os botões acima do braço para alternar entre Modo Livre, Posição, 1ª Oitava e Espelho Todo.",
        highlightSelector: "#oud-neck",
        ctaLabel: null,
        ctaAction: null
      },
      {
        icon: "staff",
        shortLabel: en ? "Staff & Audio" : "Partitura & Som",
        title: en ? "Sheet Music, Drone & Rhythms" : "Partitura, Drone e Acompanhamento Rítmico",
        body: en
          ? "Toggle the interactive sheet music whenever you want to connect notes on the staff with fingerings on the neck. Turn on the continuous reference note (Drone) and rhythmic cycles to train your ear and timing."
          : "Ative ou oculte a partitura interativa quando quiser relacionar cada nota escrita com o ponto exato no braço. Ligue o Drone (nota contínua de referência) e os ritmos para treinar ouvido e pulsação.",
        tip: en
          ? "Click a note directly on the staff to highlight every place it appears on the neck."
          : "Clique em uma nota na partitura para destacar automaticamente todos os lugares onde ela aparece no braço.",
        highlightSelector: "#staff-stage-box",
        fallbackSelector: "#sa-btn-staff-toggle",
        ctaLabel: null,
        ctaAction: null
      },
      {
        icon: "mic",
        shortLabel: en ? "Tuner" : "Afinador",
        title: en ? "Tuner & Real-Time Pitch Listener" : "Afinador e Escuta ao Vivo do Seu Oud",
        body: en
          ? "Play your real Oud using your microphone or a cable/audio interface. Tune all 6 courses, check quarter-tones against the active scale, and use the fine precision gauge (±4¢) for accurate intonation."
          : "Toque seu Oud real pelo microfone ou por cabo/interface de áudio. Afine as 6 ordens, confira a afinação dos quartos de tom na escala escolhida e acompanhe o indicador de precisão fina (±4¢).",
        tip: en
          ? "Using headphones helps keep the Drone and Rhythm from bleeding into the microphone."
          : "Se estiver usando microfone junto com Drone ou Ritmo, prefira fones de ouvido para leitura mais limpa.",
        highlightSelector: "#btn-header-menu",
        ctaLabel: en ? "Open Tuner & Live Pitch" : "Abrir Afinador ao Vivo",
        ctaAction: () => deps.onOpenLivePitch?.()
      },
      {
        icon: "study",
        shortLabel: en ? "Study" : "Estudos",
        title: en ? "Guided Lessons, Risha Practice & Notes" : "Guia de Estudos, Treino de Risha e Progresso",
        body: en
          ? "In the Study Guide at the bottom, each lesson has 3 organized tabs: Lesson Guide (mission and deep dive), Practice (Risha patterns, Listen & Repeat, Live Pitch Check, and 10m warm-up), and My Progress (mastery stage and personal notes)."
          : "No Guia de Estudos abaixo do braço, cada lição reúne 3 abas: Guia da Lição (missão e aprofundamento), Praticar (Treino de Risha, Ouça e Repita, Testar Afinação e aquecimento) e Meu Progresso (nível e anotações pessoais).",
        tip: en
          ? "Click '▶ Apply to Oud' in any lesson to set up the scale, position, and rhythm automatically."
          : "Clique em '▶ Aplicar no Oud' em qualquer lição para configurar escala, posição e ritmo automaticamente.",
        highlightSelector: ".studio-deck",
        ctaLabel: en ? "Go to Study Guide" : "Ir para o Guia de Estudos",
        ctaAction: () => deps.onOpenStudyTab?.()
      },
      {
        icon: "sparkle",
        shortLabel: en ? "Shortcuts" : "Atalhos",
        title: en ? "Quick Search, Focus Mode & Menu " : "Busca Rápida, Modo Imersivo e Menu ",
        body: en
          ? "Press K (or /) anytime to jump straight to any scale, lesson, or tool. Press F for distraction-free Focus Mode, or Esc to stop all audio immediately. You can reopen this tutorial anytime from the  menu at the top right."
          : "Pressione K (ou /) para ir direto a qualquer escala, lição ou ferramenta. Use F para entrar no Modo Imersivo sem distrações e Esc para parar todo o áudio. Sempre que quiser rever este guia, abra o menu  no canto superior direito.",
        tip: en
          ? "In the  menu you also find the Glossary, Themes, Language (PT | EN), and Keyboard Shortcuts."
          : "No menu  você também encontra o Glossário Musical, Temas, Idioma (PT | EN) e Atalhos de Teclado.",
        highlightSelector: "#btn-header-menu",
        ctaLabel: en ? "Open Quick Search (K)" : "Abrir Busca Rápida (K)",
        ctaAction: () => deps.onOpenPalette?.()
      }
    ];
  }

  function close(markDone = true) {
    if (markDone) markOnboardingCompleted();
    clearTargetHighlight();
    if (keydownHandler && typeof document !== "undefined") {
      document.removeEventListener("keydown", keydownHandler);
      keydownHandler = null;
    }
    document.getElementById("sa-onboarding-modal")?.remove();
  }

  function open(startAt = 0) {
    if (typeof document === "undefined" || !document.body) return;
    close(false);

    const totalSteps = getSteps().length;
    stepIdx = Math.max(0, Math.min(totalSteps - 1, startAt));

    const modal = document.createElement("div");
    modal.id = "sa-onboarding-modal";
    modal.className = "sa-modal-backdrop sa-tutorial-backdrop";
    document.body.appendChild(modal);

    const render = () => {
      const en = isEn();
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

      modal.innerHTML = `
        <div class="sa-modal-card sa-onb-card sa-tutorial-card" role="dialog" aria-modal="true" aria-labelledby="sa-onb-title">
          <div class="sa-modal-header sa-tutorial-header">
            <div class="sa-tutorial-title-wrap">
              <span class="sa-tutorial-kicker">
                ${uiIcon("compass", { size: 14 })} ${en ? "Interactive Tutorial" : "Tutorial Interativo"} · ${stepIdx + 1}/${steps.length}
              </span>
              <h3 id="sa-onb-title"><span class="ui-ico-slot" aria-hidden="true">${uiIcon(step.icon || "compass", { size: 18 })}</span> <span>${step.title}</span></h3>
            </div>
            <button type="button" class="sa-modal-close" id="sa-onb-close" aria-label="${en ? "Close" : "Fechar"}">✕</button>
          </div>

          <div class="sa-tutorial-progress-track" aria-hidden="true">
            <div class="sa-tutorial-progress-fill" style="width:${pct}%"></div>
          </div>

          <div class="sa-tutorial-steps-nav" role="tablist" aria-label="${en ? "Tutorial steps" : "Passos do tutorial"}">
            ${stepPillsHtml}
          </div>

          <div class="sa-modal-body sa-onb-body sa-tutorial-body">
            <p class="sa-onb-text">${step.body}</p>

            ${step.tip ? `
              <div class="sa-tutorial-tip">
                <strong>${uiIcon("lightbulb", { size: 14 })} ${en ? "Tip:" : "Dica:"}</strong> ${step.tip}
              </div>
            ` : ""}

            ${step.ctaLabel ? `
              <div class="sa-onb-quick">
                <button type="button" class="sa-pill-btn" id="sa-onb-cta">${step.ctaLabel}</button>
              </div>
            ` : ""}

            <div class="sa-onb-footer">
              <span class="sa-tutorial-kbd-hint">
                ${en ? "Use ← → keys or Esc to close" : "Use as setas ← → ou Esc para fechar"}
              </span>
              <div class="sa-onb-nav">
                <button type="button" class="sa-mini-chip" id="sa-onb-skip">${en ? "Close" : "Fechar"}</button>
                ${stepIdx > 0 ? `<button type="button" class="sa-mini-chip" id="sa-onb-prev">← ${en ? "Back" : "Voltar"}</button>` : ""}
                <button type="button" class="sa-pill-btn is-active" id="sa-onb-next">
                  ${stepIdx < steps.length - 1 ? (en ? "Next →" : "Próximo →") : (en ? "Start Exploring" : "Começar a Explorar")}
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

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

    keydownHandler = (ev) => {
      if (!document.getElementById("sa-onboarding-modal")) return;
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        const maxIdx = getSteps().length - 1;
        if (stepIdx < maxIdx) {
          stepIdx += 1;
          render();
        }
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        if (stepIdx > 0) {
          stepIdx -= 1;
          render();
        }
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        close(true);
      }
    };
    document.addEventListener("keydown", keydownHandler);

    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) close(true);
    });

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
