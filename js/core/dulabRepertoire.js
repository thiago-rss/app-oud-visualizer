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
    titlePt: "Longa Nahawand",
    titleEn: "Longa Nahawand",
    summaryPt: "Peça clássica vibrante em 2/4 (estilo Riyad Al-Sunbati / Yorgo Bacanos). Estude separadamente a Khana 1 (tema ascendente) e o refrão Taslim com palhetada alternada ↓/↑.",
    summaryEn: "Vibrant classic 2/4 instrumental piece. Practice Khana 1 (ascending theme) and the Taslim refrain separately with alternating ↓/↑ Risha picking.",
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
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: [
      { relQ: 0, beats: 0.5, risha: "↓", accent: true },
      { relQ: 4, beats: 0.5, risha: "↑" },
      { relQ: 6, beats: 0.5, risha: "↓" },
      { relQ: 10, beats: 0.5, risha: "↑", accent: true },
      { relQ: 14, beats: 1.0, risha: "↓", accent: true },
      { relQ: 16, beats: 0.5, risha: "↑" },
      { relQ: 14, beats: 0.5, risha: "↓" },
      { relQ: 10, beats: 1.0, risha: "↓", accent: true },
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
    id: "piece_samai_bayati",
    form: "Sama'i (10/8)",
    titlePt: "Sama'i Bayati",
    titleEn: "Sama'i Bayati",
    summaryPt: "Forma clássica em 10/8 (Sama'i Thaqil) destacando a 2ª neutra (2-) de Maqam Bayati em Ré. Pratique a Khana 1 e o refrão Taslim com respiro no final de cada ciclo.",
    summaryEn: "Classic 10/8 Sama'i Thaqil showcasing Maqam Bayati's neutral 2nd (2-) on D. Practice Khana 1 and the Taslim refrain with clear breathing.",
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
        steps: [
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 3, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 3, beats: 1.0, risha: "↓", accent: true },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: [
      { relQ: 0, beats: 1.0, risha: "↓", accent: true },
      { relQ: 3, beats: 0.5, risha: "↑" },
      { relQ: 6, beats: 0.5, risha: "↓", accent: true },
      { relQ: 10, beats: 1.0, risha: "↓", accent: true },
      { relQ: 14, beats: 1.0, risha: "↓", accent: true },
      { relQ: 10, beats: 1.0, risha: "↑" },
      { relQ: 10, beats: 0.5, risha: "↓", accent: true },
      { relQ: 6, beats: 0.5, risha: "↑" },
      { relQ: 3, beats: 0.5, risha: "↓" },
      { relQ: 6, beats: 0.5, risha: "↑" },
      { relQ: 3, beats: 1.0, risha: "↓", accent: true },
      { relQ: 0, beats: 1.5, risha: "↓", accent: true }
    ]
  }),
  Object.freeze({
    id: "piece_samai_kurd",
    form: "Sama'i (10/8)",
    titlePt: "Sama'i Kurd",
    titleEn: "Sama'i Kurd",
    summaryPt: "Sama'i lírico em Maqam Kurd (Ré) explorando a tensão expressiva do b2 (Eb) sobre o Qarar e a resolução no Ghammaz (G).",
    summaryEn: "Lyrical Sama'i in Maqam Kurd (D) exploring the expressive b2 (Eb) pull into Qarar and resolution onto Ghammaz (G).",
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
        steps: [
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 2, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 2, beats: 0.5, risha: "↓" },
          { relQ: 0, beats: 1.5, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: [
      { relQ: 0, beats: 1.0, risha: "↓", accent: true },
      { relQ: 2, beats: 0.5, risha: "↑" },
      { relQ: 6, beats: 0.5, risha: "↓" },
      { relQ: 10, beats: 1.0, risha: "↓", accent: true },
      { relQ: 14, beats: 1.0, risha: "↓", accent: true },
      { relQ: 10, beats: 1.0, risha: "↑" },
      { relQ: 10, beats: 0.5, risha: "↓", accent: true },
      { relQ: 6, beats: 0.5, risha: "↑" },
      { relQ: 2, beats: 0.5, risha: "↓" },
      { relQ: 6, beats: 0.5, risha: "↑" },
      { relQ: 2, beats: 0.5, risha: "↓" },
      { relQ: 0, beats: 1.5, risha: "↓", accent: true }
    ]
  })
]);

export function getClassicalPieceList() {
  return CLASSICAL_REPERTOIRE_PIECES;
}

export function getClassicalPieceById(id) {
  return CLASSICAL_REPERTOIRE_PIECES.find((p) => p.id === id) || CLASSICAL_REPERTOIRE_PIECES[0];
}

/**
 * Converte uma peça clássica e seção ("ALL" | "khana1" | "taslim") em um objeto compatível com computeDulabTimeline.
 * @param {any} piece
 * @param {string} [sectionId="ALL"]
 */
function normalizePieceSteps(steps) {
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
      accent: Boolean(s?.accent)
    };
  });
}

export function buildClassicalPieceSectionDulab(piece, sectionId = "ALL") {
  const base = piece || CLASSICAL_REPERTOIRE_PIECES[0];
  const sec = sectionId && sectionId !== "ALL"
    ? (base.sections || []).find((s) => s.id === sectionId)
    : null;
  return {
    id: sec ? `${base.id}_${sec.id}` : base.id,
    maqamId: base.maqamId,
    rootQ: base.rootQ ?? base.defaultRootQ ?? 0,
    defaultBpm: base.defaultBpm ?? base.bpm ?? 100,
    iqaId: base.iqaId || "iqa_maqsum",
    titlePt: sec ? `${base.titlePt} — ${sec.labelPt}` : `${base.titlePt} (${base.form})`,
    titleEn: sec ? `${base.titleEn} — ${sec.labelEn}` : `${base.titleEn} (${base.form})`,
    summaryPt: base.summaryPt,
    summaryEn: base.summaryEn,
    steps: normalizePieceSteps(sec ? sec.steps : base.steps)
  };
}
