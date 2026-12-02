import { toolT } from "../core/i18nToolsLocales.js";
// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
/**
 * Treinador Auditivo Modal & Microtonal 24-TET (Ear Training Lab)
 * Migrado dos conceitos do String Atlas (earTrainer.js / earLabView.js) para o App Oud Visualizer (v3.14.0).
 * Treina reconhecimento de terças (b3 / 3- / 3), quartos de tom e Ajnas com áudio Web Audio.
 */

import { showToast } from "./toastView.js";

const EAR_DRILLS = Object.freeze([
  {
    id: "thirds_quality",
    titlePt: "Terças: Menor (b3) · Neutra (3-) · Maior (3)",
    titleEn: "Thirds: Minor (b3) · Neutral (3-) · Major (3)",
    descPt: "Ouça a Nota Base seguida da terça e identifique o som: menor (b3), neutra com 1/4 de tom (3-) ou maior (3).",
    descEn: "Hear the Root Note followed by the third and identify its color: minor (b3), neutral quarter-tone (3-), or major (3).",
    options: [
      { id: "m3", intervalQ: 6, labelPt: "Terça Menor (b3 · 300¢)", labelEn: "Minor Third (b3 · 300¢)" },
      { id: "n3", intervalQ: 7, labelPt: "Terça Neutra (3- · 350¢)", labelEn: "Neutral Third (3- · 350¢)" },
      { id: "M3", intervalQ: 8, labelPt: "Terça Maior (3 · 400¢)", labelEn: "Major Third (3 · 400¢)" }
    ]
  },
  {
    id: "quarter_tone_colors",
    titlePt: "Microtons: 2ª Neutra · 4ª Justa · 6ª Neutra",
    titleEn: "Microtones: Neutral 2nd · 4th · Neutral 6th",
    descPt: "Diferencie intervalos neutros característicos do Maqam frente a graus diatônicos estáveis.",
    descEn: "Distinguish characteristic neutral Maqam intervals from stable diatonic degrees.",
    options: [
      { id: "n2", intervalQ: 3, labelPt: "2ª Neutra (3q · 150¢)", labelEn: "Neutral 2nd (3q · 150¢)" },
      { id: "p4", intervalQ: 10, labelPt: "4ª Justa (10q · 500¢)", labelEn: "Perfect 4th (10q · 500¢)" },
      { id: "n6", intervalQ: 17, labelPt: "6ª Neutra (17q · 850¢)", labelEn: "Neutral 6th (17q · 850¢)" }
    ]
  },
  {
    id: "ajnas_signature",
    titlePt: "Blocos Melódicos: Bayati · Hijaz · Rast",
    titleEn: "Scale Blocks (Ajnas): Bayati · Hijaz · Rast",
    descPt: "Reconheça a sonoridade de cada bloco melódico (Jins) a partir da Nota Base.",
    descEn: "Recognize the characteristic sound of each scale block (Jins) from the Root Note.",
    options: [
      { id: "jins_bayati", motifQ: [0, 3, 6, 10], labelPt: "Jins Bayati (3q – 3q – 4q)", labelEn: "Jins Bayati (3q – 3q – 4q)" },
      { id: "jins_hijaz", motifQ: [0, 2, 8, 10], labelPt: "Jins Hijaz (2q – 6q – 2q)", labelEn: "Jins Hijaz (2q – 6q – 2q)" },
      { id: "jins_rast", motifQ: [0, 4, 7, 10], labelPt: "Jins Rast (4q – 3q – 3q)", labelEn: "Jins Rast (4q – 3q – 3q)" }
    ]
  }
]);

const BASE_C3_HZ = 130.81278;

function sleep(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

/**
 * @param {any} deps
 */
export function createEarTrainerController(deps) {
  let drillId = EAR_DRILLS[0].id;
  /** @type {any} */
  let currentQuestion = null;
  let scoreCorrect = 0;
  let scoreTotal = 0;
  let streak = 0;
  /** @type {{ ok: boolean, text: string, pickedId?: string } | null} */
  let lastFeedback = null;
  let isPlayingPrompt = false;
  let oudAnswerMode = false;
  let lastLiveNoteLabel = "";
  let liveHoldRelQ = null;
  let liveHoldCount = 0;

  const getLang = () => deps.getState?.()?.lang || "pt";
  const isEn = () => getLang() !== "pt";
  const DRILL_KEYS = {
    thirds_micro: { t: "earDrill3rdTitle", d: "earDrill3rdDesc" },
    neutral_3rds: { t: "earDrill3rdTitle", d: "earDrill3rdDesc" },
    quarter_tones: { t: "earDrillQtTitle", d: "earDrillQtDesc" },
    seconds_micro: { t: "earDrillQtTitle", d: "earDrillQtDesc" },
    ajnas_signature: { t: "earDrillJinsTitle", d: "earDrillJinsDesc" }
  };
  const OPT_KEYS = {
    min3: "earOptMin3", m3: "earOptMin3",
    neut3: "earOptNeut3", neutral3: "earOptNeut3", rast3: "earOptNeut3",
    maj3: "earOptMaj3", M3: "earOptMaj3",
    b2: "earOptFlat2", min2: "earOptFlat2",
    neut2: "earOptNeut2", bayati2: "earOptNeut2",
    maj2: "earOptMaj2", M2: "earOptMaj2",
    jins_rast: "earOptJRast",
    jins_bayati: "earOptJBayati",
    jins_hijaz: "earOptJHijaz"
  };
  const locDrillTitle = (d) => DRILL_KEYS[d.id] ? toolT(getLang(), DRILL_KEYS[d.id].t) : (isEn() ? d.titleEn : d.titlePt);
  const locDrillDesc = (d) => DRILL_KEYS[d.id] ? toolT(getLang(), DRILL_KEYS[d.id].d) : (isEn() ? d.descEn : d.descPt);
  const locOptLabel = (o) => o ? (OPT_KEYS[o.id] ? toolT(getLang(), OPT_KEYS[o.id]) : (isEn() ? o.labelEn : o.labelPt)) : "";

  function getRootFreqHz() {
    const st = deps.getState?.() || {};
    const rq = ((Number(st.rootQ) || 0) % 24 + 24) % 24;
    const a4Scale = (Number(deps.getA4Hz?.()) || 440) / 440;
    return BASE_C3_HZ * a4Scale * Math.pow(2, rq / 24);
  }

  function pickNextQuestion() {
    const drill = EAR_DRILLS.find((d) => d.id === drillId) || EAR_DRILLS[0];
    const opt = drill.options[Math.floor(Math.random() * drill.options.length)];
    currentQuestion = {
      drillId: drill.id,
      optionId: opt.id,
      intervalQ: /** @type {any} */ (opt).intervalQ ?? null,
      motifQ: /** @type {any} */ (opt).motifQ ?? null,
      labelPt: opt.labelPt,
      labelEn: opt.labelEn,
      answered: false
    };
    lastFeedback = null;
  }

  async function playCurrentPrompt() {
    if (!currentQuestion) pickNextQuestion();
    if (isPlayingPrompt || !currentQuestion) return;
    isPlayingPrompt = true;
    deps.onSuspendPitch?.(Array.isArray(currentQuestion.motifQ) ? 2400 : 1550);
    liveHoldRelQ = null;
    liveHoldCount = 0;
    try {
      const rootHz = getRootFreqHz();
      deps.playFreq?.(rootHz, 0.75);
      await sleep(520);
      if (Array.isArray(currentQuestion.motifQ)) {
        for (const stepQ of currentQuestion.motifQ) {
          deps.playFreq?.(rootHz * Math.pow(2, stepQ / 24), 0.55);
          await sleep(360);
        }
      } else if (typeof currentQuestion.intervalQ === "number") {
        deps.playFreq?.(rootHz * Math.pow(2, currentQuestion.intervalQ / 24), 0.85);
      }
    } finally {
      isPlayingPrompt = false;
    }
  }

  /**
   * @param {string} chosenId
   */
  function submitAnswer(chosenId) {
    if (!currentQuestion) return;
    const drill = EAR_DRILLS.find((d) => d.id === drillId) || EAR_DRILLS[0];
    const chosenOpt = drill.options.find((o) => o.id === chosenId);
    const correctOpt = drill.options.find((o) => o.id === currentQuestion.optionId);
    const lg = getLang();

    if (!currentQuestion.answered) {
      scoreTotal += 1;
      currentQuestion.answered = true;
      if (chosenId === currentQuestion.optionId) {
        scoreCorrect += 1;
        streak += 1;
        lastFeedback = {
          ok: true,
          pickedId: chosenId,
          text: toolT(lg, "earCorrect", { answer: locOptLabel(correctOpt) })
        };
        showToast(lastFeedback.text, { type: "success", icon: "✓", durationMs: 1800 });
      } else {
        streak = 0;
        const rightLbl = locOptLabel(correctOpt);
        const pickedLbl = locOptLabel(chosenOpt);
        lastFeedback = {
          ok: false,
          pickedId: chosenId,
          text: toolT(lg, "earWrong", { picked: pickedLbl, answer: rightLbl })
        };
        showToast(lastFeedback.text, { type: "warn", icon: "", durationMs: 2400 });
      }
    }
    renderModal();
  }

  /**
   * Permite responder aos desafios do Treinador Auditivo tocando diretamente no Oud (via YIN).
   * @param {any} detection
   */
  function onLiveDetection(detection) {
    if (!oudAnswerMode || isPlayingPrompt || !currentQuestion || currentQuestion.answered) return;
    const modal = document.getElementById("sa-ear-trainer-modal");
    if (!modal || !detection || !detection.active) return;

    const st = deps.getState?.() || {};
    const rootQ = ((Number(st.rootQ) || 0) % 24 + 24) % 24;
    const pcqRaw = Number.isFinite(detection.pitchClassQ)
      ? Number(detection.pitchClassQ)
      : (Number.isFinite(detection.absQ) ? ((Number(detection.absQ) % 24) + 24) % 24 : null);
    if (pcqRaw === null) return;

    const pcq = ((Math.round(pcqRaw) % 24) + 24) % 24;
    const relQ = ((pcq - rootQ) % 24 + 24) % 24;
    const cents = Number.isFinite(detection.centsOff) ? Math.round(detection.centsOff) : 0;
    lastLiveNoteLabel = `${detection.noteName || `Q${pcq}`} (${cents >= 0 ? "+" : ""}${cents}¢)`;

    const liveBadge = modal.querySelector("#sa-ear-live-readout");
    if (liveBadge) liveBadge.textContent = lastLiveNoteLabel;

    if (Math.abs(cents) > 22) return;

    if (liveHoldRelQ === relQ) liveHoldCount += 1;
    else {
      liveHoldRelQ = relQ;
      liveHoldCount = 1;
    }
    if (liveHoldCount < 2) return;

    const drill = EAR_DRILLS.find((d) => d.id === drillId) || EAR_DRILLS[0];
    let matchedOpt = null;

    if (drill.id === "ajnas_signature") {
      // Notas distintivas da 2ª nota de cada Jins: Bayati=3q (2-), Hijaz=2q (b2) ou 8q (3), Rast=4q (2) ou 7q (3-)
      if (relQ === 3) matchedOpt = drill.options.find((o) => o.id === "jins_bayati");
      else if (relQ === 2 || relQ === 8) matchedOpt = drill.options.find((o) => o.id === "jins_hijaz");
      else if (relQ === 4 || relQ === 7) matchedOpt = drill.options.find((o) => o.id === "jins_rast");
    } else {
      matchedOpt = drill.options.find((o) => /** @type {any} */ (o).intervalQ === relQ) || null;
    }

    if (matchedOpt) {
      liveHoldRelQ = null;
      liveHoldCount = 0;
      submitAnswer(matchedOpt.id);
    }
  }

  function openModal() {
    if (typeof document === "undefined") return;
    if (!currentQuestion) pickNextQuestion();

    let modal = document.getElementById("sa-ear-trainer-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sa-ear-trainer-modal";
      modal.className = "sa-modal-backdrop";
      document.body.appendChild(modal);
    }
    renderModal();
  }

  function renderModal() {
    const modal = document.getElementById("sa-ear-trainer-modal");
    if (!modal) return;

    const lg = getLang();
    const drill = EAR_DRILLS.find((d) => d.id === drillId) || EAR_DRILLS[0];
    const pcs = deps.getPitchClasses24?.() || [];
    const st = deps.getState?.() || {};
    const rq = ((Number(st.rootQ) || 0) % 24 + 24) % 24;
    const rootName = pcs[rq]?.flat || "C";

    const drillTabsHtml = EAR_DRILLS.map((d) => {
      const active = d.id === drillId ? "is-active" : "";
      const title = locDrillTitle(d);
      const shortTitle = title.split(":")[0];
      return `<button type="button" class="sa-mini-chip ${active}" data-sa-ear-drill="${d.id}">${shortTitle}</button>`;
    }).join("");

    const optionsHtml = drill.options
      .map((opt) => {
        const lbl = locOptLabel(opt);
        let extraCls = "";
        if (currentQuestion?.answered) {
          if (opt.id === currentQuestion.optionId) extraCls = "is-correct";
          else if (opt.id === lastFeedback?.pickedId) extraCls = "is-wrong";
        }
        return `<button type="button" class="sa-ear-opt-btn ${extraCls}" data-sa-ear-ans="${opt.id}">${lbl}</button>`;
      })
      .join("");

    const accPct = scoreTotal > 0 ? Math.round((scoreCorrect / scoreTotal) * 100) : 0;

    modal.innerHTML = `
      <div class="sa-modal-card" role="dialog" aria-modal="true" aria-label="${toolT(lg, "earTitle")}">
        <div class="sa-modal-header">
          <h3>${uiIcon("headphones", { size: 14 })} ${toolT(lg, "earTitle")}</h3>
          <button type="button" id="sa-close-ear-modal" class="sa-mini-chip">✕</button>
        </div>

        <div class="sa-ear-stats-bar">
          <span>${toolT(lg, "earScore")}: <strong>${scoreCorrect}/${scoreTotal}</strong> (${accPct}%)</span>
          <span>${uiIcon("flame", { size: 14 })} ${toolT(lg, "earStreak")}: <strong>${streak}</strong></span>
          <span>${toolT(lg, "earRoot")}: <strong>${rootName}</strong></span>
        </div>

        <div class="sa-ear-drill-pills">${drillTabsHtml}</div>

        <div class="sa-modal-section">
          <div class="sa-ear-drill-title">${locDrillTitle(drill)}</div>
          <p class="sa-empty-hint">${locDrillDesc(drill)}</p>

          <div class="sa-export-btn-row">
            <button type="button" id="sa-ear-play-btn" class="sa-pill-btn is-active">▶ ${toolT(lg, "earPlayPrompt")}</button>
            <button type="button" id="sa-ear-next-btn" class="sa-pill-btn">${uiIcon("refresh", { size: 14 })} ${toolT(lg, "earNextPlay")}</button>
            <button type="button" id="sa-ear-yin-toggle" class="sa-pill-btn ${oudAnswerMode ? "is-active" : ""}" aria-pressed="${oudAnswerMode ? "true" : "false"}">
              ${uiIcon("mic", { size: 14 })} ${oudAnswerMode ? toolT(lg, "earOudOn") : toolT(lg, "earOudOff")}
            </button>
          </div>
          ${oudAnswerMode ? `
            <div class="sa-ear-live-bar">
              <span>${uiIcon("mic", { size: 14 })} ${toolT(lg, "earOudHint")}</span>
              <strong id="sa-ear-live-readout">${lastLiveNoteLabel || "—"}</strong>
            </div>
          ` : ""}

          <div class="sa-ear-options-grid">${optionsHtml}</div>

          ${lastFeedback ? `<div class="sa-ear-feedback ${lastFeedback.ok ? "is-ok" : "is-err"}">${lastFeedback.text}</div>` : ""}
        </div>
      </div>
    `;

    modal.querySelector("#sa-close-ear-modal")?.addEventListener("click", () => modal.remove());
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) modal.remove();
    });

    modal.querySelectorAll("[data-sa-ear-drill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        drillId = btn.getAttribute("data-sa-ear-drill") || EAR_DRILLS[0].id;
        pickNextQuestion();
        renderModal();
        playCurrentPrompt();
      });
    });

    modal.querySelector("#sa-ear-play-btn")?.addEventListener("click", playCurrentPrompt);
    modal.querySelector("#sa-ear-yin-toggle")?.addEventListener("click", () => {
      oudAnswerMode = !oudAnswerMode;
      liveHoldRelQ = null;
      liveHoldCount = 0;
      if (oudAnswerMode) {
        deps.onEnsureLivePitch?.();
        showToast(
          toolT(lg, "earOudToast"),
          { type: "success", icon: "mic", durationMs: 2200 }
        );
      }
      renderModal();
    });
    modal.querySelector("#sa-ear-next-btn")?.addEventListener("click", () => {
      pickNextQuestion();
      renderModal();
      playCurrentPrompt();
    });

    modal.querySelectorAll("[data-sa-ear-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = btn.getAttribute("data-sa-ear-ans") || "";
        submitAnswer(ans);
      });
    });
  }

  function closeModal() {
    document.getElementById("sa-ear-trainer-modal")?.remove();
  }

  return {
    openModal,
    closeModal,
    playCurrentPrompt,
    onLiveDetection
  };
}
