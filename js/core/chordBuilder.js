// @ts-check
import { safeJsonParse } from "./uiRuntime.js";
/**
 * chordBuilder.js — Assistente de Construção e Identificação de Acordes 24-TET (v4.0.0)
 */

export const CUSTOM_CHORDS_STORAGE_KEY = "oud_custom_chords_v1";

/** Mapa de graus 24-TET por intervalo em quartos de tom (0..23) */
export const DEGREE_LABEL_BY_Q = Object.freeze({
  0: "1",
  1: "1+",
  2: "b2",
  3: "2-",
  4: "2",
  5: "2+",
  6: "b3",
  7: "3-",
  8: "3",
  9: "4-",
  10: "4",
  11: "4+",
  12: "#4/b5",
  13: "5-",
  14: "5",
  15: "5+",
  16: "#5/b6",
  17: "6-",
  18: "6",
  19: "6+",
  20: "b7",
  21: "7-",
  22: "7",
  23: "7+"
});

/**
 * Normaliza e ordena lista de intervalos em quartos de tom (sempre contendo 0).
 * @param {number[]} rawIntervals
 */
export function normalizeChordIntervals(rawIntervals) {
  const set = new Set([0]);
  (Array.isArray(rawIntervals) ? rawIntervals : []).forEach((q) => {
    const n = ((Math.round(Number(q)) % 24) + 24) % 24;
    if (Number.isFinite(n)) set.add(n);
  });
  return [...set].sort((a, b) => a - b);
}

/**
 * Gera rótulos de grau correspondentes aos intervalos do acorde.
 * @param {number[]} intervalsQ
 */
export function computeChordDegrees(intervalsQ) {
  const norm = normalizeChordIntervals(intervalsQ);
  const has5 = norm.includes(14);
  return norm.map((q) => {
    if (q === 12) return has5 ? "#11" : "b5";
    if (q === 16) return has5 ? "b13" : "#5";
    if (q === 4 && (norm.includes(6) || norm.includes(7) || norm.includes(8))) return "9";
    if (q === 2 && (norm.includes(8) || norm.includes(20))) return "b9";
    return DEGREE_LABEL_BY_Q[q] || `${q}q`;
  });
}

/**
 * Classifica um acorde construído (símbolo, nome PT/EN e se contém quartos de tom).
 * @param {number[]} intervalsQ
 * @param {string} [rootName="C"]
 */
export function identifyBuiltChord(intervalsQ, rootName = "C") {
  const norm = normalizeChordIntervals(intervalsQ);
  const key = norm.join(",");
  const hasMicro = norm.some((q) => q % 2 !== 0);

  const KNOWN = {
    "0,14": { sym: "5", pt: "Power Voicing (1–5)", en: "Power Voicing (1–5)" },
    "0,8,14": { sym: "", pt: "Tríade Maior", en: "Major Triad" },
    "0,6,14": { sym: "m", pt: "Tríade Menor", en: "Minor Triad" },
    "0,7,14": { sym: "n", pt: "Tríade Neutra (Rast)", en: "Neutral Triad (Rast)" },
    "0,6,12": { sym: "dim", pt: "Tríade Diminuta", en: "Diminished Triad" },
    "0,8,16": { sym: "aug", pt: "Tríade Aumentada", en: "Augmented Triad" },
    "0,4,14": { sym: "sus2", pt: "Suspenso sus2", en: "Suspended sus2" },
    "0,10,14": { sym: "sus4", pt: "Suspenso sus4", en: "Suspended sus4" },
    "0,10,20": { sym: "4th", pt: "Acorde Quartal", en: "Quartal Chord" },
    "0,8,14,22": { sym: "Maj7", pt: "Maior com 7ª Maior", en: "Major 7th" },
    "0,8,14,20": { sym: "7", pt: "Dominante com 7ª", en: "Dominant 7th" },
    "0,6,14,20": { sym: "m7", pt: "Menor com 7ª", en: "Minor 7th" },
    "0,6,14,22": { sym: "m(Maj7)", pt: "Menor com 7ª Maior", en: "Minor Major 7th" },
    "0,6,12,20": { sym: "m7(b5)", pt: "Meio-Diminuto", en: "Half-Diminished" },
    "0,6,12,18": { sym: "dim7", pt: "Diminuto com 7ª", en: "Diminished 7th" },
    "0,8,14,18": { sym: "6", pt: "Maior com 6ª", en: "Major 6th" },
    "0,6,14,18": { sym: "m6", pt: "Menor com 6ª", en: "Minor 6th" },
    "0,10,14,20": { sym: "7sus4", pt: "Dominante 7sus4", en: "Dominant 7sus4" },
    "0,4,8,14": { sym: "add9", pt: "Maior com 9ª", en: "Major add9" },
    "0,4,6,14": { sym: "m(add9)", pt: "Menor com 9ª", en: "Minor add9" },
    "0,2,8,14,20": { sym: "7(b9)", pt: "Dominante 7(b9) · Hijaz", en: "Dominant 7(b9) · Hijaz" },
    "0,8,12,14,22": { sym: "Maj7(#11)", pt: "Lídio Maj7(#11)", en: "Lydian Maj7(#11)" },
    "0,7,14,21": { sym: "Rast7", pt: "Tétrade Neutra Rast 24-TET", en: "Rast Neutral 7th 24-TET" },
    "0,7,13": { sym: "Sikah", pt: "Tríade Sikah 24-TET", en: "Sikah Triad 24-TET" },
    "0,3,10,14": { sym: "Bayati", pt: "Acorde Modal Bayati 24-TET", en: "Bayati Modal Chord 24-TET" },
    "0,2,8,14": { sym: "Hijaz", pt: "Acorde Modal Hijaz", en: "Hijaz Modal Chord" }
  };

  if (KNOWN[key]) {
    const k = KNOWN[key];
    return {
      symbol: `${rootName}${k.sym}`,
      shortSymbol: k.sym,
      namePt: k.pt,
      nameEn: k.en,
      isMicrotonal: hasMicro,
      intervalsQ: norm,
      degrees: computeChordDegrees(norm)
    };
  }

  // Fallback descritivo automático
  const degs = computeChordDegrees(norm);
  let tag = hasMicro ? "24-TET" : "Custom";
  if (norm.includes(7)) tag = "Neutral";
  else if (norm.includes(8) && norm.includes(20)) tag = "7*";
  else if (norm.includes(8) && norm.includes(22)) tag = "Maj7*";
  else if (norm.includes(6) && norm.includes(20)) tag = "m7*";
  else if (norm.includes(8)) tag = "Maj*";
  else if (norm.includes(6)) tag = "m*";

  return {
    symbol: `${rootName} (${tag})`,
    shortSymbol: tag,
    namePt: `Acorde ${hasMicro ? "Microtonal 24-TET" : "Customizado"} (${degs.join("–")})`,
    nameEn: `${hasMicro ? "Microtonal 24-TET" : "Custom"} Chord (${degs.join("–")})`,
    isMicrotonal: hasMicro,
    intervalsQ: norm,
    degrees: degs
  };
}

/**
 * Encontra Maqamat e Escalas do catálogo que contêm todos os intervalos do acorde.
 * @param {number[]} intervalsQ
 * @param {{ maqamat?: any[], scales?: any[] }} db
 */
export function findCompatibleModesForChord(intervalsQ, db) {
  const req = normalizeChordIntervals(intervalsQ);
  const matches = [];
  const checkPool = (list, kind) => {
    (list || []).forEach((item) => {
      const ints = item.intervals_asc || item.intervals_q || [];
      const modSet = new Set(ints.map((q) => ((q % 24) + 24) % 24));
      if (req.every((q) => modSet.has(q))) {
        matches.push({ id: item.id, name: item.name, kind });
      }
    });
  };
  checkPool(db?.maqamat, "MAQAM");
  checkPool(db?.scales, "SCALE");
  return matches.slice(0, 8);
}

export function loadSavedCustomChords() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const raw = window.localStorage.getItem(CUSTOM_CHORDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = safeJsonParse(raw, { maxBytes: 128 * 1024, fallback: [] });
    return Array.isArray(parsed) ? parsed.filter((c) => c && c.id && Array.isArray(c.intervals_q)) : [];
  } catch {
    return [];
  }
}

export function saveCustomChordRecord(chordObj) {
  const list = loadSavedCustomChords().filter((c) => c.id !== chordObj.id);
  const next = [chordObj, ...list].slice(0, 24);
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(CUSTOM_CHORDS_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {}
  return next;
}

export function deleteCustomChordRecord(id) {
  const next = loadSavedCustomChords().filter((c) => c.id !== id);
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(CUSTOM_CHORDS_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {}
  return next;
}

/**
 * Sincroniza acordes customizados salvos em localStorage dentro de DB.chords (idempotente).
 * @param {any} db
 */
export function syncCustomChordsIntoDb(db) {
  if (!db || !Array.isArray(db.chords)) return [];
  const saved = loadSavedCustomChords();
  // Remove entradas customizadas antigas e re-insere as atuais
  for (let i = db.chords.length - 1; i >= 0; i--) {
    if (String(db.chords[i]?.id || "").startsWith("chord_custom_")) {
      db.chords.splice(i, 1);
    }
  }
  saved.forEach((c) => db.chords.push(c));
  return saved;
}
