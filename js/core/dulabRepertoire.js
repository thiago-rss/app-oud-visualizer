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
    const absQ = 24 + rootQ + (Number(step.interval_q) || 0);
    const pcQ = ((absQ % 24) + 24) % 24;
    const pc = pcs[pcQ] || { flat: `Q${pcQ}` };
    const modQ = ((Number(step.interval_q) || 0) % 24 + 24) % 24;
    const cDev = centsMap[step.interval_q] ?? centsMap[modQ] ?? 0;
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
