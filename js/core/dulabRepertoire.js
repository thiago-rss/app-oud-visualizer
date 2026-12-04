// @ts-check
/**
 * dulabRepertoire.js — Catálogo de Dulabs Clássicos (c/ Risha ↓/↑) & Codec de Motivos (v3.23.0)
 */

export const SAVED_MOTIFS_STORAGE_KEY = "oud_saved_motifs_v1";

export const DULAB_CATALOG = [
  {
    id: "dulab_rast",
    titlePt: "Dulab Rast (Clássico em C)",
    titleEn: "Dulab Rast (Classic on C)",
    maqamId: "maqam_rast",
    rootQ: 0,
    iqaId: "iqa_maqsum",
    defaultBpm: 92,
    summaryPt: "Abertura tradicional afirmando o Qarar C, a terça neutra E- (3-) e o repouso no Ghammaz G antes da descida cadencial.",
    summaryEn: "Traditional opening establishing Qarar C, neutral 3rd E- (3-), and Ghammaz G before the cadential descent.",
    steps: [
      { interval_q: 0, beats: 1, risha: "↓", accent: true },
      { interval_q: 14, beats: 1, risha: "↓", accent: true },
      { interval_q: 10, beats: 0.5, risha: "↓" },
      { interval_q: 14, beats: 0.5, risha: "↑" },
      { interval_q: 18, beats: 1, risha: "↓" },
      { interval_q: 14, beats: 1, risha: "↓", accent: true },
      { interval_q: 10, beats: 0.5, risha: "↓" },
      { interval_q: 7, beats: 0.5, risha: "↑" },
      { interval_q: 4, beats: 1, risha: "↓" },
      { interval_q: 7, beats: 0.5, risha: "↓" },
      { interval_q: 4, beats: 0.5, risha: "↑" },
      { interval_q: 0, beats: 2, risha: "↓", accent: true }
    ]
  },
  {
    id: "dulab_bayati",
    titlePt: "Dulab Bayati (Clássico em D)",
    titleEn: "Dulab Bayati (Classic on D)",
    maqamId: "maqam_bayati",
    rootQ: 4,
    iqaId: "iqa_maqsum",
    defaultBpm: 88,
    summaryPt: "Frase lírica sobre o Jins Bayati (D–E-–F–G), destacando a suavidade da 2ª neutra (2-) na queda ao Qarar.",
    summaryEn: "Lyrical phrase over Jins Bayati (D–E-–F–G), highlighting the gentle neutral 2nd (2-) resolving to Qarar.",
    steps: [
      { interval_q: 0, beats: 1, risha: "↓", accent: true },
      { interval_q: 6, beats: 1, risha: "↓" },
      { interval_q: 10, beats: 1, risha: "↓", accent: true },
      { interval_q: 14, beats: 0.5, risha: "↓" },
      { interval_q: 10, beats: 0.5, risha: "↑" },
      { interval_q: 6, beats: 1, risha: "↓" },
      { interval_q: 3, beats: 0.5, risha: "↓" },
      { interval_q: 6, beats: 0.5, risha: "↑" },
      { interval_q: 3, beats: 1, risha: "↓" },
      { interval_q: 0, beats: 2, risha: "↓", accent: true }
    ]
  },
  {
    id: "dulab_hijaz",
    titlePt: "Dulab Hijaz (Clássico em D)",
    titleEn: "Dulab Hijaz (Classic on D)",
    maqamId: "maqam_hijaz",
    rootQ: 4,
    iqaId: "iqa_maqsum",
    defaultBpm: 86,
    summaryPt: "Apresentação vocal do salto b2–3 (Eb–F#) apoiado no Ghammaz G com palhetada alternada nas passagens rápidas.",
    summaryEn: "Vocal presentation of the b2–3 leap (Eb–F#) anchored on Ghammaz G with alternating Risha on swift links.",
    steps: [
      { interval_q: 10, beats: 1, risha: "↓", accent: true },
      { interval_q: 8, beats: 0.5, risha: "↓" },
      { interval_q: 10, beats: 0.5, risha: "↑" },
      { interval_q: 14, beats: 1, risha: "↓" },
      { interval_q: 10, beats: 1, risha: "↓", accent: true },
      { interval_q: 8, beats: 1, risha: "↓" },
      { interval_q: 2, beats: 0.5, risha: "↓" },
      { interval_q: 8, beats: 0.5, risha: "↑" },
      { interval_q: 2, beats: 1, risha: "↓" },
      { interval_q: 0, beats: 2, risha: "↓", accent: true }
    ]
  },
  {
    id: "dulab_nahawand",
    titlePt: "Dulab Nahawand (Clássico em C)",
    titleEn: "Dulab Nahawand (Classic on C)",
    maqamId: "maqam_nahawand",
    rootQ: 0,
    iqaId: "iqa_maqsum",
    defaultBpm: 90,
    summaryPt: "Desenho cantável em modo menor clássico (12-TET), subindo à dominante G e resolvendo pela terça menor Eb.",
    summaryEn: "Cantabile phrase in classic minor (12-TET), rising to dominant G and resolving via minor 3rd Eb.",
    steps: [
      { interval_q: 0, beats: 1, risha: "↓", accent: true },
      { interval_q: 4, beats: 0.5, risha: "↓" },
      { interval_q: 6, beats: 0.5, risha: "↑" },
      { interval_q: 10, beats: 1, risha: "↓" },
      { interval_q: 14, beats: 1, risha: "↓", accent: true },
      { interval_q: 16, beats: 0.5, risha: "↓" },
      { interval_q: 14, beats: 0.5, risha: "↑" },
      { interval_q: 10, beats: 1, risha: "↓" },
      { interval_q: 6, beats: 0.5, risha: "↓" },
      { interval_q: 4, beats: 0.5, risha: "↑" },
      { interval_q: 0, beats: 2, risha: "↓", accent: true }
    ]
  },
  {
    id: "dulab_kurd",
    titlePt: "Dulab Kurd (Moderno / Levantino em D)",
    titleEn: "Dulab Kurd (Levantine on D)",
    maqamId: "maqam_kurd",
    rootQ: 4,
    iqaId: "iqa_maqsum",
    defaultBpm: 94,
    summaryPt: "Célula direta de Jins Kurd (D–Eb–F–G) com acento rítmico moderno e resolução limpa pelo b2.",
    summaryEn: "Direct Jins Kurd motif (D–Eb–F–G) with contemporary pulse and clean b2 resolution.",
    steps: [
      { interval_q: 10, beats: 1, risha: "↓", accent: true },
      { interval_q: 6, beats: 0.5, risha: "↓" },
      { interval_q: 10, beats: 0.5, risha: "↑" },
      { interval_q: 14, beats: 1, risha: "↓" },
      { interval_q: 10, beats: 0.5, risha: "↓" },
      { interval_q: 6, beats: 0.5, risha: "↑" },
      { interval_q: 2, beats: 1, risha: "↓" },
      { interval_q: 6, beats: 0.5, risha: "↓" },
      { interval_q: 2, beats: 0.5, risha: "↑" },
      { interval_q: 0, beats: 2, risha: "↓", accent: true }
    ]
  },
  {
    id: "dulab_huzam",
    titlePt: "Dulab Huzam / Sikah (em E-)",
    titleEn: "Dulab Huzam / Sikah (on E-)",
    maqamId: "maqam_huzam",
    rootQ: 7,
    iqaId: "iqa_samai_thaqil",
    defaultBpm: 86,
    summaryPt: "Ancora o tricorde microtonal Sikah (E-–F–G) e ilumina o 2º Jins Hijaz sobre G antes de repousar em E-.",
    summaryEn: "Anchors the microtonal Sikah trichord (E-–F–G) and illuminates upper Jins Hijaz on G before resting on E-.",
    steps: [
      { interval_q: 0, beats: 1, risha: "↓", accent: true },
      { interval_q: 3, beats: 0.5, risha: "↓" },
      { interval_q: 7, beats: 1.5, risha: "↓", accent: true },
      { interval_q: 9, beats: 0.5, risha: "↓" },
      { interval_q: 15, beats: 0.5, risha: "↑" },
      { interval_q: 17, beats: 1, risha: "↓" },
      { interval_q: 15, beats: 0.5, risha: "↓" },
      { interval_q: 9, beats: 0.5, risha: "↑" },
      { interval_q: 7, beats: 1, risha: "↓" },
      { interval_q: 3, beats: 1, risha: "↓" },
      { interval_q: 0, beats: 2, risha: "↓", accent: true }
    ]
  }
];

export function getDulabList() {
  return DULAB_CATALOG;
}

export function getDulabById(id) {
  return DULAB_CATALOG.find((d) => d.id === id) || DULAB_CATALOG[0];
}

export function computeDulabTimeline(dulab, opts = {}) {
  const bpm = Math.max(45, Math.min(180, Number(opts.bpm) || dulab.defaultBpm || 90));
  const speed = Math.max(0.4, Math.min(1.5, Number(opts.speed) || 1));
  const a4Scale = (Number(opts.a4Hz) || 440) / 440;
  const rootQ = ((Math.trunc(Number(opts.rootQ ?? dulab.rootQ) || 0) % 24) + 24) % 24;
  const beatMs = (60000 / bpm) / speed;
  const pcs = opts.pitchClasses24 || [];
  const centsMap = opts.centsMap || {};

  let cursorMs = 0;
  const events = (dulab.steps || []).map((step, idx) => {
    const beats = Math.max(0.25, Number(step.beats) || 1);
    const durMs = Math.round(beats * beatMs);
    const absQ = 24 + rootQ + (Number((step.relQ ?? step.interval_q ?? step.q ?? step.offset_q ?? 0)) || 0);
    const pcQ = ((absQ % 24) + 24) % 24;
    const pc = pcs[pcQ] || { flat: `Q${pcQ}` };
    const modQ = ((Number((step.relQ ?? step.interval_q ?? step.q ?? step.offset_q ?? 0)) || 0) % 24 + 24) % 24;
    const cDev = centsMap[(step.relQ ?? step.interval_q ?? step.q ?? step.offset_q ?? 0)] ?? centsMap[modQ] ?? 0;
    const freqHz = 65.40639132514966 * a4Scale * Math.pow(2, (absQ * 50 + cDev) / 1200);
    const ev = {
      index: idx,
      startMs: cursorMs,
      durMs,
      beats,
      absQ,
      pcQ,
      label: pc.flat || `Q${pcQ}`,
      freqHz,
      risha: step.risha === "↑" ? "↑" : "↓",
      accent: Boolean(step.accent)
    };
    cursorMs += durMs;
    return ev;
  });

  return { events, totalMs: cursorMs, bpm, speed, rootQ };
}

export function encodeMotifParam(steps) {
  if (!Array.isArray(steps) || !steps.length) return "";
  return steps
    .slice(0, 32)
    .map((s) => {
      const absQ = Math.max(0, Math.min(120, Math.trunc(Number(s.absQ) || 24)));
      const b10 = Math.max(2, Math.min(40, Math.round((Number(s.beats) || 1) * 10)));
      const r = s.risha === "↑" ? "U" : "D";
      return `${absQ}.${b10}.${r}`;
    })
    .join("-");
}

export function decodeMotifParam(raw, pitchClasses24 = []) {
  if (!raw || typeof raw !== "string") return [];
  const parts = raw.trim().split("-").slice(0, 32);
  const out = [];
  for (const token of parts) {
    const segs = token.split(".");
    if (segs.length < 2) continue;
    const absQ = Math.trunc(Number(segs[0]));
    const b10 = Math.trunc(Number(segs[1]));
    if (!Number.isFinite(absQ) || absQ < 0 || absQ > 120) continue;
    const beats = Number.isFinite(b10) && b10 >= 2 && b10 <= 40 ? b10 / 10 : 1;
    const risha = segs[2] === "U" ? "↑" : "↓";
    const pcQ = ((absQ % 24) + 24) % 24;
    const pc = pitchClasses24[pcQ] || { flat: `Q${pcQ}` };
    out.push({ absQ, pcQ, label: pc.flat || `Q${pcQ}`, beats, risha });
  }
  return out;
}

export function loadSavedMotifs() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const raw = window.localStorage.getItem(SAVED_MOTIFS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((m) => m && m.id && Array.isArray(m.steps)) : [];
  } catch {
    return [];
  }
}

export function saveMotifRecord(name, steps, bpm = 92) {
  const list = loadSavedMotifs();
  const cleanName = String(name || "").trim().slice(0, 60) || `Motivo ${list.length + 1}`;
  const rec = {
    id: `mot_${Date.now().toString(36)}`,
    name: cleanName,
    bpm: Math.max(50, Math.min(175, Math.trunc(Number(bpm) || 92))),
    steps: steps.slice(0, 32),
    savedAt: Date.now()
  };
  list.unshift(rec);
  try {
    window.localStorage.setItem(SAVED_MOTIFS_STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
  } catch {}
  return rec;
}

export function deleteMotifRecord(id) {
  const next = loadSavedMotifs().filter((m) => m.id !== id);
  try {
    window.localStorage.setItem(SAVED_MOTIFS_STORAGE_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export const CLASSICAL_REPERTOIRE_PIECES = Object.freeze([
  Object.freeze({
    id: "piece_longa_nahawand",
    form: "Longa (2/4)",
    titlePt: "Longa Nahawand (Forma Completa)",
    titleEn: "Longa Nahawand (Full Form)",
    summaryPt: "Peça clássica vibrante em 2/4 (Khana 1–4 + Taslim). Percorre o tema principal em Nahawand, modula ao Ghammaz com cor de Hijaz, explora saltos de Risha na Khana 3 e fecha em coda virtuosa.",
    summaryEn: "Vibrant classic 2/4 instrumental piece (Khana 1–4 + Taslim). Moves from the main Nahawand theme to Hijaz color on the Ghammaz, agile Risha leaps in Khana 3, and a spirited finale.",
    maqamId: "maqam_nahawand",
    rootQ: 0,
    defaultRootQ: 0,
    defaultBpm: 112,
    bpm: 112,
    iqaId: "iqa_ayyub",
    sections: Object.freeze([
      Object.freeze({
        id: "khana1",
        labelPt: "Khana 1 (Tema)",
        labelEn: "Khana 1 (Theme)",
        modulationPt: "Nahawand (C) · 2/4",
        modulationEn: "Nahawand (C) · 2/4",
        steps: [
          { relQ: 0, beats: 0.5, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 0.5, risha: "↑", accent: true },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "taslim",
        labelPt: "Taslim (Refrão)",
        labelEn: "Taslim (Refrain)",
        modulationPt: "Retorno ao Qarar C",
        modulationEn: "Return to Qarar C",
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana2",
        labelPt: "Khana 2 (Hijaz no G)",
        labelEn: "Khana 2 (Hijaz on G)",
        modulationPt: "Modulação Jins Hijaz em G",
        modulationEn: "Jins Hijaz modulation on G",
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 22, beats: 0.5, risha: "↓", accent: true },
          { relQ: 24, beats: 0.5, risha: "↑" },
          { relQ: 22, beats: 0.5, risha: "↓" },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana3",
        labelPt: "Khana 3 (Jawab & Saltos)",
        labelEn: "Khana 3 (Jawab & Leaps)",
        modulationPt: "Registro Agudo (Jawab C)",
        modulationEn: "Upper Register (Jawab C)",
        steps: [
          { relQ: 24, beats: 0.5, risha: "↓", accent: true },
          { relQ: 20, beats: 0.5, risha: "↑" },
          { relQ: 18, beats: 0.5, risha: "↓" },
          { relQ: 20, beats: 0.5, risha: "↑" },
          { relQ: 24, beats: 0.5, risha: "↓", accent: true },
          { relQ: 22, beats: 0.5, risha: "↑" },
          { relQ: 20, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana4",
        labelPt: "Khana 4 (Coda Rápida)",
        labelEn: "Khana 4 (Virtuosic Finale)",
        modulationPt: "Arpejos & Palhetada Alternada",
        modulationEn: "Arpeggios & Alternate Picking",
        steps: [
          { relQ: 0, beats: 0.5, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 24, beats: 0.5, risha: "↑", accent: true },
          { relQ: 20, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 4, beats: 0.5, risha: "↓" },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),
  Object.freeze({
    id: "piece_samai_bayati",
    form: "Sama'i (10/8 → 6/8)",
    titlePt: "Sama'i Bayati (Forma Completa)",
    titleEn: "Sama'i Bayati (Full Form)",
    summaryPt: "Sama'i clássico em 10/8 (Sama'i Thaqil) com todas as 4 Khanas e Taslim: exposição em Bayati (D), visita ao Rast em G (Khana 2), clímax no Jawab (Khana 3) e mudança de compasso para 6/8 na Khana 4.",
    summaryEn: "Classic 10/8 Sama'i Thaqil with all 4 Khanas and Taslim: Bayati exposition on D, Rast color on G (Khana 2), Jawab climax (Khana 3), and 6/8 Sama'i Darij meter shift in Khana 4.",
    maqamId: "maqam_bayati",
    rootQ: 4,
    defaultRootQ: 4,
    defaultBpm: 104,
    bpm: 104,
    iqaId: "iqa_samai_thaqil",
    sections: Object.freeze([
      Object.freeze({
        id: "khana1",
        labelPt: "Khana 1 (Exposição)",
        labelEn: "Khana 1 (Exposition)",
        modulationPt: "Bayati (D) · 10/8",
        modulationEn: "Bayati (D) · 10/8",
        steps: [
          { relQ: 0, beats: 1.0, risha: "↓", accent: true },
          { relQ: 3, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 1.0, risha: "↓", accent: true },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 10, beats: 1.0, risha: "↑" }
        ]
      }),
      Object.freeze({
        id: "taslim",
        labelPt: "Taslim (Refrão)",
        labelEn: "Taslim (Refrain)",
        modulationPt: "Qafla em Bayati (D)",
        modulationEn: "Bayati Qafla on D",
        steps: [
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 3, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 3, beats: 1.0, risha: "↓", accent: true },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana2",
        labelPt: "Khana 2 (Rast em G)",
        labelEn: "Khana 2 (Rast on G)",
        modulationPt: "Ghammaz G · Jins Rast (3-)",
        modulationEn: "Ghammaz G · Jins Rast (3-)",
        steps: [
          { relQ: 10, beats: 1.0, risha: "↓", accent: true },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 17, beats: 0.5, risha: "↓", accent: true },
          { relQ: 20, beats: 1.0, risha: "↓", accent: true },
          { relQ: 17, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana3",
        labelPt: "Khana 3 (Jawab & Clímax)",
        labelEn: "Khana 3 (Jawab Climax)",
        modulationPt: "Oitava Superior (Jawab D)",
        modulationEn: "Upper Octave (Jawab D)",
        steps: [
          { relQ: 20, beats: 0.5, risha: "↓", accent: true },
          { relQ: 24, beats: 1.0, risha: "↓", accent: true },
          { relQ: 20, beats: 0.5, risha: "↑" },
          { relQ: 17, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 16, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" }
        ]
      }),
      Object.freeze({
        id: "khana4",
        labelPt: "Khana 4 (Sama'i Darij 6/8)",
        labelEn: "Khana 4 (Sama'i Darij 6/8)",
        modulationPt: "Troca de Compasso · 6/8 Fluido",
        modulationEn: "Meter Shift · Flowing 6/8",
        iqaId: "iqa_chaabi_68",
        steps: [
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑", accent: true },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 3, beats: 0.5, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 3, beats: 0.5, risha: "↓" },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),
  Object.freeze({
    id: "piece_samai_kurd",
    form: "Sama'i (10/8 → 6/8)",
    titlePt: "Sama'i Kurd (Forma Completa)",
    titleEn: "Sama'i Kurd (Full Form)",
    summaryPt: "Sama'i lírico completo em Maqam Kurd (D): tensão expressiva do b2 (Eb) na Khana 1, Nahawand no Ghammaz G na Khana 2, voo agudo com sabor de Hijaz na Khana 3 e dança 6/8 na Khana 4.",
    summaryEn: "Full lyrical Sama'i in Maqam Kurd (D): expressive b2 (Eb) pull in Khana 1, Nahawand on Ghammaz G in Khana 2, high Hijaz flight in Khana 3, and 6/8 dance in Khana 4.",
    maqamId: "maqam_kurd",
    rootQ: 4,
    defaultRootQ: 4,
    defaultBpm: 106,
    bpm: 106,
    iqaId: "iqa_samai_thaqil",
    sections: Object.freeze([
      Object.freeze({
        id: "khana1",
        labelPt: "Khana 1 (Lírica)",
        labelEn: "Khana 1 (Lyrical)",
        modulationPt: "Kurd (D) · 10/8",
        modulationEn: "Kurd (D) · 10/8",
        steps: [
          { relQ: 0, beats: 1.0, risha: "↓", accent: true },
          { relQ: 2, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 1.0, risha: "↓", accent: true },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 10, beats: 1.0, risha: "↑" }
        ]
      }),
      Object.freeze({
        id: "taslim",
        labelPt: "Taslim (Qafla)",
        labelEn: "Taslim (Qafla)",
        modulationPt: "Resolução b2 → Qarar D",
        modulationEn: "b2 → Qarar D resolution",
        steps: [
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 2, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 2, beats: 0.5, risha: "↓" },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana2",
        labelPt: "Khana 2 (Nahawand em G)",
        labelEn: "Khana 2 (Nahawand on G)",
        modulationPt: "Jins Nahawand sobre G",
        modulationEn: "Jins Nahawand over G",
        steps: [
          { relQ: 10, beats: 1.0, risha: "↓", accent: true },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 16, beats: 0.5, risha: "↓", accent: true },
          { relQ: 20, beats: 1.0, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana3",
        labelPt: "Khana 3 (Jawab & Ajam)",
        labelEn: "Khana 3 (Jawab & Ajam)",
        modulationPt: "Brilho Maior (Ajam em Bb) + Jawab D",
        modulationEn: "Bright Ajam on Bb + Jawab D",
        steps: [
          { relQ: 16, beats: 0.5, risha: "↓", accent: true },
          { relQ: 20, beats: 0.5, risha: "↑" },
          { relQ: 24, beats: 1.0, risha: "↓", accent: true },
          { relQ: 20, beats: 0.5, risha: "↑" },
          { relQ: 16, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 10, beats: 1.0, risha: "↑" }
        ]
      }),
      Object.freeze({
        id: "khana4",
        labelPt: "Khana 4 (Sama'i Darij 6/8)",
        labelEn: "Khana 4 (Sama'i Darij 6/8)",
        modulationPt: "Troca de Compasso · 6/8 Vivo",
        modulationEn: "Meter Shift · Lively 6/8",
        iqaId: "iqa_chaabi_68",
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 0.5, risha: "↑", accent: true },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 2, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓", accent: true },
          { relQ: 2, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),
  Object.freeze({
    id: "piece_samai_rast",
    form: "Sama'i (10/8 → 6/8)",
    titlePt: "Sama'i Rast (Forma Completa)",
    titleEn: "Sama'i Rast (Full Form)",
    summaryPt: "Pilar do repertório clássico em Maqam Rast (C): afirma a terça neutra E- (3-) na Khana 1, modula para Suznak (Hijaz em G) na Khana 2, contrasta B- ascendente e Bb descendente na Khana 3 e conclui em 6/8.",
    summaryEn: "Cornerstone classical repertoire in Maqam Rast (C): establishes neutral 3rd E- (3-) in Khana 1, modulates to Suznak (Hijaz on G) in Khana 2, contrasts ascending B- vs descending Bb in Khana 3, and closes in 6/8.",
    maqamId: "maqam_rast",
    rootQ: 0,
    defaultRootQ: 0,
    defaultBpm: 102,
    bpm: 102,
    iqaId: "iqa_samai_thaqil",
    sections: Object.freeze([
      Object.freeze({
        id: "khana1",
        labelPt: "Khana 1 (Rast em C)",
        labelEn: "Khana 1 (Rast on C)",
        modulationPt: "Rast (C) · Terça Neutra E- · 10/8",
        modulationEn: "Rast (C) · Neutral 3rd E- · 10/8",
        steps: [
          { relQ: 0, beats: 1.0, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 7, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 1.0, risha: "↓" },
          { relQ: 14, beats: 1.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" }
        ]
      }),
      Object.freeze({
        id: "taslim",
        labelPt: "Taslim (Refrão)",
        labelEn: "Taslim (Refrain)",
        modulationPt: "Descida Clássica ao Qarar C",
        modulationEn: "Classic Descent to Qarar C",
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 7, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 7, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana2",
        labelPt: "Khana 2 (Suznak em G)",
        labelEn: "Khana 2 (Suznak on G)",
        modulationPt: "Modulação Hijaz sobre Ghammaz G",
        modulationEn: "Hijaz modulation on Ghammaz G",
        steps: [
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 22, beats: 0.5, risha: "↓", accent: true },
          { relQ: 24, beats: 1.0, risha: "↓", accent: true },
          { relQ: 22, beats: 0.5, risha: "↑" },
          { relQ: 16, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana3",
        labelPt: "Khana 3 (Jawab B- ↑ / Bb ↓)",
        labelEn: "Khana 3 (Jawab B- ↑ / Bb ↓)",
        modulationPt: "Awj (B-) na subida · Nahawand (Bb) na descida",
        modulationEn: "Ascending Awj (B-) · Descending Bb",
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 18, beats: 0.5, risha: "↑" },
          { relQ: 21, beats: 0.5, risha: "↓", accent: true },
          { relQ: 24, beats: 1.0, risha: "↓", accent: true },
          { relQ: 20, beats: 0.5, risha: "↑" },
          { relQ: 18, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "khana4",
        labelPt: "Khana 4 (Sama'i Darij 6/8)",
        labelEn: "Khana 4 (Sama'i Darij 6/8)",
        modulationPt: "Troca de Compasso · 6/8 Dançante",
        modulationEn: "Meter Shift · Dancing 6/8",
        iqaId: "iqa_chaabi_68",
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 18, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 0.5, risha: "↑", accent: true },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 7, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 7, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  })
]);

export function getClassicalPieceList() {
  return CLASSICAL_REPERTOIRE_PIECES;
}

export function getClassicalPieceById(id) {
  return CLASSICAL_REPERTOIRE_PIECES.find((p) => p.id === id) || CLASSICAL_REPERTOIRE_PIECES[0];
}

function normalizePieceSteps(steps, sectionMeta = null) {
  if (!Array.isArray(steps)) return [];
  return steps.map((s) => {
    const rawQ = Number(s?.relQ ?? s?.interval_q ?? s?.q ?? s?.offset_q ?? 0);
    const q = Number.isFinite(rawQ) ? rawQ : 0;
    return {
      ...s,
      relQ: q,
      interval_q: q,
      beats: Number.isFinite(Number(s?.beats)) ? Number(s.beats) : 1,
      risha: s?.risha === "↑" ? "↑" : "↓",
      accent: Boolean(s?.accent),
      sectionId: sectionMeta?.id || s?.sectionId || "",
      sectionLabelPt: sectionMeta?.labelPt || s?.sectionLabelPt || "",
      sectionLabelEn: sectionMeta?.labelEn || s?.sectionLabelEn || ""
    };
  });
}

/**
 * Monta a forma Rondó clássica integral: Khana 1 → Taslim → Khana 2 → Taslim → Khana 3 → Taslim → Khana 4 → Taslim.
 * @param {any} piece
 */
export function buildFullPieceRondoSteps(piece) {
  const base = piece || CLASSICAL_REPERTOIRE_PIECES[0];
  const sections = Array.isArray(base.sections) ? base.sections : [];
  const taslim = sections.find((s) => s.id === "taslim");
  const khanas = sections.filter((s) => s.id !== "taslim");
  if (!khanas.length) {
    return normalizePieceSteps(base.steps || []);
  }
  const out = [];
  for (const kh of khanas) {
    out.push(...normalizePieceSteps(kh.steps, kh));
    if (taslim) {
      out.push(...normalizePieceSteps(taslim.steps, taslim));
    }
  }
  return out;
}

/**
 * Converte uma peça clássica e seção ("ALL" | "khana1".."khana4" | "taslim") em objeto compatível com computeDulabTimeline.
 * @param {any} piece
 * @param {string} [sectionId="ALL"]
 */
export function buildClassicalPieceSectionDulab(piece, sectionId = "ALL") {
  const base = piece || CLASSICAL_REPERTOIRE_PIECES[0];
  const sec = sectionId && sectionId !== "ALL"
    ? (base.sections || []).find((s) => s.id === sectionId)
    : null;
  const resolvedSteps = sec
    ? normalizePieceSteps(sec.steps, sec)
    : buildFullPieceRondoSteps(base);
  return {
    id: sec ? `${base.id}_${sec.id}` : base.id,
    maqamId: base.maqamId,
    rootQ: base.rootQ ?? base.defaultRootQ ?? 0,
    defaultBpm: base.defaultBpm ?? base.bpm ?? 100,
    iqaId: sec?.iqaId || base.iqaId || "iqa_maqsum",
    titlePt: sec ? `${base.titlePt} — ${sec.labelPt}` : `${base.titlePt} (${base.form})`,
    titleEn: sec ? `${base.titleEn} — ${sec.labelEn}` : `${base.titleEn} (${base.form})`,
    modulationPt: sec?.modulationPt || `${base.form} · Khana 1–4 + Taslim`,
    modulationEn: sec?.modulationEn || `${base.form} · Khana 1–4 + Taslim`,
    summaryPt: base.summaryPt,
    summaryEn: base.summaryEn,
    steps: resolvedSteps
  };
}
