import { studyT } from "./i18nStudyLocales.js";
// @ts-check
import { PITCH_CLASSES_24 } from "./database.js";
import { getActiveStructure, computePositionRegionSequence } from "./modalEngine.js";

/**
 * @typedef {"BROKEN_THIRDS"|"GROUPS_OF_3"|"BARIOLAGE_PEDAL"|"MICRO_FOCUS"} TechnicalEtudeKind
 */

/**
 * @typedef {Object} TechnicalEtudeStep
 * @property {number} absQ
 * @property {number} pitchClassQ
 * @property {number} intervalQ
 * @property {number} centsDev
 * @property {string} degree
 * @property {string} noteName
 * @property {"DOWN"|"UP"} risha
 * @property {number} baseDurMs
 * @property {boolean} accent
 * @property {number} [course]
 * @property {string|number} [finger]
 */

/**
 * @typedef {Object} TechnicalEtudeSpec
 * @property {TechnicalEtudeKind} kind
 * @property {string} title
 * @property {string} subtitle
 * @property {string} focusTip
 * @property {TechnicalEtudeStep[]} steps
 */

/**
 * Constrói uma lista base de notas (com `absQ`, `intervalQ`, `degree`, `centsDev`)
 * a partir da posição ativa quando possível, ou de uma oitava ancorada na tônica efetiva.
 * @param {any} state
 * @param {ReturnType<typeof getActiveStructure>} activeStruct
 */
function buildPoolNotes(state, activeStruct) {
  const effRootQ = ((activeStruct.effectiveRootQ % 24) + 24) % 24;
  const baseOctaveQ = effRootQ < 12 ? 24 : 12;
  const rootAbsQ = baseOctaveQ + effRootQ;

  const regionNotes = computePositionRegionSequence(state, state.shapeMode || "OPEN_FIRST_POS");
  const validSet = new Set(activeStruct.intervals.map((/** @type {number} */ q) => ((q % 24) + 24) % 24));

  /** @type {{ absQ: number, pitchClassQ: number, intervalQ: number, centsDev: number, degree: string, course?: number, finger?: string|number }[]} */
  const filteredRegion = [];
  if (Array.isArray(regionNotes) && regionNotes.length > 0) {
    regionNotes.forEach((/** @type {any} */ rn) => {
      const pcQ = ((rn.pitchClassQ % 24) + 24) % 24;
      const modQ = ((pcQ - effRootQ) % 24 + 24) % 24;
      if (validSet.has(modQ)) {
        const idx = activeStruct.intervals.indexOf(modQ);
        filteredRegion.push({
          absQ: rn.absQ,
          pitchClassQ: pcQ,
          intervalQ: rn.absQ - rootAbsQ,
          centsDev: activeStruct.centsMap?.[modQ] ?? activeStruct.centsMap?.[rn.absQ - rootAbsQ] ?? 0,
          degree: idx >= 0 ? (activeStruct.degrees[idx] || "") : "",
          course: rn.course,
          finger: rn.finger
        });
      }
    });
  }

  if (filteredRegion.length >= 5) {
    return filteredRegion.slice(0, 12);
  }

  /** @type {{ absQ: number, pitchClassQ: number, intervalQ: number, centsDev: number, degree: string }[]} */
  const fallback = [];
  const rawIntervals = activeStruct.intervals.slice(0, 8);
  rawIntervals.forEach((/** @type {number} */ intQ, /** @type {number} */ idx) => {
    const absQ = rootAbsQ + intQ;
    const pcQ = ((absQ % 24) + 24) % 24;
    fallback.push({
      absQ,
      pitchClassQ: pcQ,
      intervalQ: intQ,
      centsDev: activeStruct.centsMap?.[intQ] ?? 0,
      degree: activeStruct.degrees[idx] || ""
    });
  });

  // Se houver apenas 1 oitava curta, estende 3 notas para permitir terças e grupos de 3
  if (fallback.length > 0 && fallback.length < 6) {
    const secondOctStart = rootAbsQ + 24;
    rawIntervals.slice(0, 4).forEach((/** @type {number} */ intQ, /** @type {number} */ idx) => {
      const absQ = secondOctStart + intQ;
      const pcQ = ((absQ % 24) + 24) % 24;
      fallback.push({
        absQ,
        pitchClassQ: pcQ,
        intervalQ: absQ - rootAbsQ,
        centsDev: activeStruct.centsMap?.[intQ] ?? 0,
        degree: activeStruct.degrees[idx] || ""
      });
    });
  }

  return fallback;
}

/**
 * Converte uma nota base em `TechnicalEtudeStep` com direção de Risha (`↓` / `↑`).
 * @param {any} n
 * @param {number} stepIndex
 * @param {"DOWN"|"UP"} [forcedRisha]
 * @param {number} [baseDurMs=320]
 * @returns {TechnicalEtudeStep}
 */
function toEtudeStep(n, stepIndex, forcedRisha, baseDurMs = 320) {
  const pc = PITCH_CLASSES_24[((n.pitchClassQ % 24) + 24) % 24] || PITCH_CLASSES_24[0];
  /** @type {"DOWN"|"UP"} */
  const risha = forcedRisha || (stepIndex % 2 === 0 ? "DOWN" : "UP");
  return {
    absQ: n.absQ,
    pitchClassQ: n.pitchClassQ,
    intervalQ: n.intervalQ,
    centsDev: n.centsDev || 0,
    degree: n.degree || "",
    noteName: pc.flat,
    risha,
    baseDurMs,
    accent: stepIndex === 0 || risha === "DOWN",
    course: n.course,
    finger: n.finger
  };
}

/**
 * Retorna os tipos de estudo técnico recomendados para a lição atual.
 * @param {any} lesson
 * @returns {TechnicalEtudeKind[]}
 */
export function getAvailableEtudeKinds(lesson) {
  /** @type {TechnicalEtudeKind[]} */
  const base = ["BROKEN_THIRDS", "GROUPS_OF_3", "BARIOLAGE_PEDAL"];
  const p = lesson?.preset || {};
  const hasMicro =
    Boolean(p.showMicroGuides) ||
    Boolean(lesson?.suggestLivePitch) ||
    (typeof p.entityId === "string" && (p.entityId.includes("sikah") || p.entityId.includes("bayati") || p.entityId.includes("rast") || p.entityId.includes("saba") || p.entityId.includes("huzam") || p.entityId.includes("blues_micro")));

  if (hasMicro) {
    return ["MICRO_FOCUS", "BROKEN_THIRDS", "GROUPS_OF_3", "BARIOLAGE_PEDAL"];
  }
  return base;
}

/**
 * Gera um estudo técnico procedural específico para a lição, estado atual e tipo escolhido.
 * @param {any} state
 * @param {any} lesson
 * @param {TechnicalEtudeKind} kind
 * @returns {TechnicalEtudeSpec}
 */
export function generateTechnicalEtude(state, lesson, kind) {
  const lang = state?.lang || "pt";
  const activeStruct = getActiveStructure(state);
  const pool = buildPoolNotes(state, activeStruct);
  const effRootQ = ((activeStruct.effectiveRootQ % 24) + 24) % 24;
  const rootAbsQ = (effRootQ < 12 ? 24 : 12) + effRootQ;

  if (!pool.length) {
    return {
      kind,
      title: studyT(lang, "etDefaultTitle"),
      subtitle: "",
      focusTip: "",
      steps: []
    };
  }

  if (kind === "BROKEN_THIRDS") {
    // Padrão 0 -> +2 -> +1 -> +3 (terças quebradas / ziguezague intervalar)
    /** @type {TechnicalEtudeStep[]} */
    const steps = [];
    const maxStart = Math.max(0, pool.length - 3);
    for (let i = 0; i < maxStart; i++) {
      const a = pool[i];
      const b = pool[Math.min(pool.length - 1, i + 2)];
      const c = pool[Math.min(pool.length - 1, i + 1)];
      steps.push(toEtudeStep(a, steps.length, "DOWN", 300));
      steps.push(toEtudeStep(b, steps.length, "UP", 300));
      steps.push(toEtudeStep(c, steps.length, "DOWN", 300));
    }
    if (steps.length < 3 && pool.length >= 2) {
      steps.push(toEtudeStep(pool[0], 0, "DOWN", 320));
      steps.push(toEtudeStep(pool[pool.length - 1], 1, "UP", 320));
      steps.push(toEtudeStep(pool[0], 2, "DOWN", 380));
    }

    return {
      kind,
      title: studyT(lang, "etBrokenTitle"),
      subtitle: studyT(lang, "etBrokenSub"),
      focusTip: studyT(lang, "etBrokenTip"),
      steps
    };
  }

  if (kind === "GROUPS_OF_3") {
    // Grupos de 3 notas avançando de grau em grau
    /** @type {TechnicalEtudeStep[]} */
    const steps = [];
    const limit = Math.min(Math.max(1, pool.length - 2), 6);
    for (let i = 0; i < limit; i++) {
      for (let g = 0; g < 3; g++) {
        const note = pool[Math.min(pool.length - 1, i + g)];
        const risha = g === 0 ? "DOWN" : (g === 1 ? "UP" : "DOWN");
        steps.push(toEtudeStep(note, steps.length, risha, 290));
      }
    }

    return {
      kind,
      title: studyT(lang, "etGroupsTitle"),
      subtitle: studyT(lang, "etGroupsSub"),
      focusTip: studyT(lang, "etGroupsTip"),
      steps
    };
  }

  if (kind === "BARIOLAGE_PEDAL") {
    // Alterna notas da célula com o Qarar / tônica efetiva como pedal
    /** @type {TechnicalEtudeStep[]} */
    const steps = [];
    const pedalNote = {
      absQ: rootAbsQ,
      pitchClassQ: effRootQ,
      intervalQ: 0,
      centsDev: activeStruct.centsMap?.[0] ?? 0,
      degree: activeStruct.degrees[0] || "1"
    };

    const melodySlice = pool.slice(1, Math.min(pool.length, 6));
    const targetSeq = melodySlice.length ? melodySlice : pool.slice(0, Math.min(pool.length, 4));
    targetSeq.forEach((melNote) => {
      steps.push(toEtudeStep(melNote, steps.length, "DOWN", 310));
      steps.push(toEtudeStep(pedalNote, steps.length, "UP", 310));
    });

    return {
      kind,
      title: studyT(lang, "etPedalTitle"),
      subtitle: studyT(lang, "etPedalSub"),
      focusTip: studyT(lang, "etPedalTip"),
      steps
    };
  }

  if (kind === "LINEAR_STRING") {
    /** @type {TechnicalEtudeStep[]} */
    const steps = [];
    const asc = pool.slice(0, Math.min(pool.length, 8));
    const desc = asc.length > 2 ? [...asc].reverse().slice(1) : [];
    const pathNotes = [...asc, ...desc];
    pathNotes.forEach((n, idx) => {
      steps.push(toEtudeStep(n, idx, idx % 2 === 0 ? "DOWN" : "UP", idx === 0 || idx === asc.length - 1 ? 380 : 275));
    });
    return {
      kind: /** @type {any} */ ("LINEAR_STRING"),
      title: lang === "en" ? "Single-String Linear Phrasing" : "Fraseado Linear em Corda Única",
      subtitle: lang === "en" ? "Horizontal glissando & alternate Risha" : "Consciência horizontal e Risha alternada",
      focusTip: lang === "en"
        ? "Slide smoothly into neutral degrees without lifting the finger; keep Risha strictly alternating."
        : "Deslize entre os graus neutros mantendo o contato com a madeira; alterne Risha para baixo e para cima.",
      steps
    };
  }

  if (kind === "SKIP_LEAPS") {
    /** @type {TechnicalEtudeStep[]} */
    const steps = [];
    const seqIdx = [0, 2, 4, 1, 3, 5, 2, 4, 6, 3, 5, 0];
    seqIdx.forEach((pi, idx) => {
      const note = pool[pi % pool.length];
      if (!note) return;
      const isAccent = idx % 5 === 0 || idx % 5 === 3;
      steps.push(toEtudeStep(note, steps.length, isAccent ? "DOWN" : (idx % 2 === 0 ? "DOWN" : "UP"), isAccent ? 340 : 265));
    });
    return {
      kind: /** @type {any} */ ("SKIP_LEAPS"),
      title: lang === "en" ? "Intervallic Leaps & Asymmetric Accents" : "Saltos Intervalares & Células Assimétricas",
      subtitle: lang === "en" ? "Broken 3rds/4ths in 3+2 phrasing" : "Terças e quartas modais em agrupamento 3+2",
      focusTip: lang === "en"
        ? "Accent the 1st and 4th notes of every 5-note cell to unlock melodic independence across courses."
        : "Acentue a 1a e a 4a nota de cada bloco de 5 notas para destravar saltos entre ordens.",
      steps
    };
  }

  // MICRO_FOCUS: destaca graus microtonais (pitchClass.micro ou |centsDev| > 0) intercalados com a tônica
  /** @type {TechnicalEtudeStep[]} */
  const steps = [];
  const microCandidates = pool.filter(n => {
    const pc = PITCH_CLASSES_24[((n.pitchClassQ % 24) + 24) % 24];
    return Boolean(pc?.micro) || Math.abs(n.centsDev || 0) > 0;
  });
  const targets = microCandidates.length ? microCandidates.slice(0, 4) : pool.slice(1, Math.min(pool.length, 4));
  const tonicRef = pool[0];

  targets.forEach((tNote) => {
    steps.push(toEtudeStep(tonicRef, steps.length, "DOWN", 340));
    steps.push(toEtudeStep(tNote, steps.length, "UP", 460));
    steps.push(toEtudeStep(tNote, steps.length, "DOWN", 380));
  });

  return {
    kind: "MICRO_FOCUS",
    title: studyT(lang, "etMicroTitle"),
    subtitle: studyT(lang, "etMicroSub"),
    focusTip: studyT(lang, "etMicroTip"),
    steps
  };
}

export const PARAMETRIC_ETUDE_KINDS = Object.freeze([
  "BROKEN_THIRDS",
  "GROUPS_OF_3",
  "BARIOLAGE_PEDAL",
  "MICRO_FOCUS",
  "LINEAR_STRING",
  "SKIP_LEAPS"
]);

/**
 * Gera uma célula técnica paramétrica sobre qualquer Maqam/Escala ativo sem exigir lição fixa.
 * @param {any} state
 * @param {string} [kind="BROKEN_THIRDS"]
 */
export function generateFreeParametricEtude(state, kind = "BROKEN_THIRDS") {
  const safeKind = PARAMETRIC_ETUDE_KINDS.includes(/** @type {any} */ (kind)) ? kind : "BROKEN_THIRDS";
  return generateTechnicalEtude(state, null, /** @type {any} */ (safeKind));
}
