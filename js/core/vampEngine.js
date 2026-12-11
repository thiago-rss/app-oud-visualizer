// @ts-check
/**
 * vampEngine.js — Motor de Vamp Modal & Progressões Sayr em Loop (24-TET)
 * Portado e adaptado do Sayr FretLab para o App Oud Visualizer (zero DOM).
 */
import { PITCH_CLASSES_24 } from "./database.js";

/**
 * @typedef {Object} OudVampStep
 * @property {string} label
 * @property {number} rootQ
 * @property {"MAQAM"|"SCALE"|"JINS"} mode
 * @property {string} entityId
 * @property {number[]} chordOffsetsQ
 * @property {number} bars
 */

/**
 * @typedef {Object} OudVampPreset
 * @property {string} id
 * @property {string} namePt
 * @property {string} nameEn
 * @property {string} descPt
 * @property {string} descEn
 * @property {number} bpm
 * @property {number} beatsPerBar
 * @property {OudVampStep[]} steps
 */

/** @type {readonly OudVampPreset[]} */
export const OUD_VAMP_PRESETS = Object.freeze([
  {
    id: "oud_vamp_bayati_sayr",
    namePt: "Sayr Bayati Clássico (Bayati -> Hijaz na 4a -> Rast -> Bayati)",
    nameEn: "Classic Bayati Sayr (Bayati -> Hijaz on 4th -> Rast -> Bayati)",
    descPt: "Jornada modal clássica em Ré: estabelece Bayati, tensiona modulando para Hijaz no 4o grau (Sol), ilumina em Rast e resolve na tônica.",
    descEn: "Classic D Sayr journey: establishes Bayati, modulates to Hijaz on the 4th (G), brightens into Rast, and resolves home.",
    bpm: 88,
    beatsPerBar: 4,
    steps: [
      { label: "D Bayati (Qarar)", rootQ: 4, mode: "MAQAM", entityId: "bayati", chordOffsetsQ: [0, 10, 14], bars: 2 },
      { label: "G Hijaz (Ghammaz)", rootQ: 14, mode: "MAQAM", entityId: "hijaz", chordOffsetsQ: [0, 8, 14], bars: 2 },
      { label: "G Rast (Luz Neutra)", rootQ: 14, mode: "MAQAM", entityId: "rast", chordOffsetsQ: [0, 7, 14], bars: 2 },
      { label: "D Bayati (Retorno)", rootQ: 4, mode: "MAQAM", entityId: "bayati", chordOffsetsQ: [0, 10, 14], bars: 2 }
    ]
  },
  {
    id: "oud_vamp_rast_suzidil",
    namePt: "Sayr Rast Majestoso (Rast -> Suznak -> Nahawand na 5a -> Rast)",
    nameEn: "Majestic Rast Sayr (Rast -> Suznak -> Nahawand on 5th -> Rast)",
    descPt: "Explora o pilar Dó-Sol do Maqam Rast alternando o jins superior entre Hijaz (Suznak) e Nahawand antes da cadência final.",
    descEn: "Explores the C-G axis of Maqam Rast, alternating upper Hijaz (Suznak) and Nahawand before resolving home.",
    bpm: 92,
    beatsPerBar: 4,
    steps: [
      { label: "C Rast (Qarar)", rootQ: 0, mode: "MAQAM", entityId: "rast", chordOffsetsQ: [0, 7, 14], bars: 2 },
      { label: "C Suznak (Tensão)", rootQ: 0, mode: "MAQAM", entityId: "suznak", chordOffsetsQ: [0, 7, 14], bars: 2 },
      { label: "G Nahawand (5a)", rootQ: 14, mode: "MAQAM", entityId: "nahawand", chordOffsetsQ: [0, 6, 14], bars: 2 },
      { label: "C Rast (Qafla)", rootQ: 0, mode: "MAQAM", entityId: "rast", chordOffsetsQ: [0, 7, 14], bars: 2 }
    ]
  },
  {
    id: "oud_vamp_hijaz_kar",
    namePt: "Vamp Hijaz & Kurd Andaluz (Hijaz -> Kurd na 4a -> Hijaz)",
    nameEn: "Andalusian Hijaz & Kurd Vamp (Hijaz -> Kurd on 4th -> Hijaz)",
    descPt: "Ciclo hipnótico ideal para improviso de Taqsim sobre a 2a aumentada do Hijaz contrastada pelo repouso menor do Kurd.",
    descEn: "Hypnotic loop for Taqsim improvisation contrasting Hijaz augmented 2nd with Kurd resolution.",
    bpm: 96,
    beatsPerBar: 4,
    steps: [
      { label: "D Hijaz (Qarar)", rootQ: 4, mode: "MAQAM", entityId: "hijaz", chordOffsetsQ: [0, 8, 14], bars: 2 },
      { label: "G Kurd (4a)", rootQ: 14, mode: "MAQAM", entityId: "kurd", chordOffsetsQ: [0, 6, 14], bars: 2 },
      { label: "C Rast (Passagem)", rootQ: 0, mode: "MAQAM", entityId: "rast", chordOffsetsQ: [0, 7, 14], bars: 1 },
      { label: "D Hijaz (Cadência)", rootQ: 4, mode: "MAQAM", entityId: "hijaz", chordOffsetsQ: [0, 8, 14], bars: 1 }
    ]
  },
  {
    id: "oud_vamp_nahawand_jazz",
    namePt: "Vamp Nahawand Lírico (Nahawand -> Hijaz na 5a -> Kurd -> Nahawand)",
    nameEn: "Lyrical Nahawand Vamp (Nahawand -> Hijaz on 5th -> Kurd -> Nahawand)",
    descPt: "Progressão 12-TET fluida ligando o caráter menor do Nahawand à dominante Hijaz na 5a.",
    descEn: "Smooth 12-TET modal progression connecting lyrical Nahawand to dominant Hijaz on the 5th.",
    bpm: 94,
    beatsPerBar: 4,
    steps: [
      { label: "C Nahawand (i)", rootQ: 0, mode: "MAQAM", entityId: "nahawand", chordOffsetsQ: [0, 6, 14], bars: 2 },
      { label: "G Hijaz (V)", rootQ: 14, mode: "MAQAM", entityId: "hijaz", chordOffsetsQ: [0, 8, 14], bars: 2 },
      { label: "C Kurd (bII)", rootQ: 0, mode: "MAQAM", entityId: "kurd", chordOffsetsQ: [0, 6, 14], bars: 2 },
      { label: "C Nahawand (i)", rootQ: 0, mode: "MAQAM", entityId: "nahawand", chordOffsetsQ: [0, 6, 14], bars: 2 }
    ]
  }
]);

/**
 * Converte um pitch-class 24-TET (0..23) em nome legível de nota.
 * @param {number} q
 */
function noteLabelQ(q) {
  const idx = ((Math.trunc(Number(q) || 0) % 24) + 24) % 24;
  return PITCH_CLASSES_24[idx]?.flat || PITCH_CLASSES_24[idx]?.name || "C";
}

/**
 * Constrói um Vamp de 4 passos a partir do Maqam/Escala atualmente selecionado no Oud.
 * @param {any} state
 * @param {any} activeStruct
 * @returns {OudVampPreset}
 */
export function buildVampFromCurrentOud(state, activeStruct) {
  const rootQ = (((Math.trunc(Number(state?.rootQ) || 0) % 24) + 24) % 24);
  const intervals = Array.isArray(activeStruct?.intervals) && activeStruct.intervals.length >= 3
    ? activeStruct.intervals
    : [0, 4, 7, 10, 14];
  const thirdQ = intervals[2] ?? 7;
  const ghammazQ = intervals.includes(14) ? 14 : (intervals.includes(10) ? 10 : (intervals[3] ?? 10));
  const secondRootQ = (rootQ + ghammazQ) % 24;
  const subRootQ = (rootQ + 20) % 24;
  const baseMode = state?.mode === "SCALE" || state?.mode === "JINS" ? state.mode : "MAQAM";
  const baseEntity = String(state?.entityId || "rast");
  const title = activeStruct?.name || baseEntity;
  const rName = noteLabelQ(rootQ);
  const gName = noteLabelQ(secondRootQ);
  const sName = noteLabelQ(subRootQ);

  return {
    id: "oud_vamp_custom_active",
    namePt: `Vamp Gerado · ${rName} ${title}`,
    nameEn: `Generated Vamp · ${rName} ${title}`,
    descPt: "Progressão de 4 passos criada dinamicamente a partir da tônica (Qarar), Ghammaz e sub-tônica do modo ativo.",
    descEn: "4-step modal vamp built dynamically from active Qarar, Ghammaz, and sub-tonic.",
    bpm: Math.max(55, Math.min(165, Math.round(Number(state?.bpm) || 92))),
    beatsPerBar: 4,
    steps: [
      { label: `${rName} ${title} (Qarar)`, rootQ, mode: baseMode, entityId: baseEntity, chordOffsetsQ: [0, thirdQ, ghammazQ], bars: 2 },
      { label: `${gName} Ghammaz`, rootQ: secondRootQ, mode: "MAQAM", entityId: ghammazQ === 10 ? "hijaz" : "rast", chordOffsetsQ: [0, 7, 14], bars: 2 },
      { label: `${sName} Sub-tônica`, rootQ: subRootQ, mode: "MAQAM", entityId: "nahawand", chordOffsetsQ: [0, 6, 14], bars: 1 },
      { label: `${rName} ${title} (Qafla)`, rootQ, mode: baseMode, entityId: baseEntity, chordOffsetsQ: [0, thirdQ, ghammazQ], bars: 1 }
    ]
  };
}

/**
 * Calcula as frequências em Hz de um passo de Vamp (oitava grave/média do Oud).
 * @param {OudVampStep} step
 * @param {number} [a4Hz=440]
 * @returns {number[]}
 */
export function computeVampStepFreqs(step, a4Hz = 440) {
  const refA4 = Number.isFinite(Number(a4Hz)) ? Number(a4Hz) : 440;
  const rootQ = (((Math.trunc(Number(step?.rootQ) || 0) % 24) + 24) % 24);
  const offsets = Array.isArray(step?.chordOffsetsQ) && step.chordOffsetsQ.length
    ? step.chordOffsetsQ
    : [0, 14];
  const c3QFromA4 = -42;
  return offsets.map((offQ) => {
    const qRel = c3QFromA4 + rootQ + Number(offQ || 0);
    const freq = refA4 * Math.pow(2, qRel / 24);
    return Math.round(freq * 100) / 100;
  });
}
