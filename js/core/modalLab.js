// @ts-check
import { safeJsonParse } from "./uiRuntime.js";
/**
 * modalLab.js — Motor Puro do Laboratório Modal (v3.22.0)
 *
 * - Comparador Visual (Diff) entre dois Maqamat sobre a mesma tônica (rootQ)
 * - Construtor de Maqam customizado combinando 1º Jins + Pivô (Ghammaz) + 2º Jins
 * - Persistência em localStorage e serialização compacta na URL (#cmq=...)
 */

export const CUSTOM_MAQAMAT_STORAGE_KEY = "oud_custom_maqamat_v1";

const DEGREE_BY_Q = Object.freeze({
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
  12: "#4",
  13: "5-",
  14: "5",
  15: "5+",
  16: "b6",
  17: "6-",
  18: "6",
  19: "6+",
  20: "b7",
  21: "7-",
  22: "7",
  23: "7+",
  24: "8"
});

/**
 * Normaliza lista de intervalos para conjunto único em [0..23] dentro da oitava.
 * @param {number[]} intervals
 * @returns {number[]}
 */
function normalizeOctaveIntervals(intervals) {
  const seen = new Set();
  const out = [];
  (intervals || []).forEach((raw) => {
    const n = Number(raw);
    if (!Number.isFinite(n)) return;
    const mod = ((Math.trunc(n) % 24) + 24) % 24;
    if (!seen.has(mod)) {
      seen.add(mod);
      out.push(mod);
    }
  });
  out.sort((a, b) => a - b);
  return out;
}

/**
 * Compara dois Maqamat na mesma tônica (rootQ) e direção (ASC / DESC).
 * @param {any} maqamA
 * @param {any} maqamB
 * @param {number} rootQ
 * @param {"ASC"|"DESC"} [direction="ASC"]
 */
export function computeMaqamDiff(maqamA, maqamB, rootQ = 0, direction = "ASC") {
  const safeRootQ = ((Math.trunc(Number(rootQ) || 0) % 24) + 24) % 24;
  const arrA = normalizeOctaveIntervals(
    direction === "DESC" ? (maqamA?.intervals_desc || maqamA?.intervals_asc) : maqamA?.intervals_asc
  );
  const arrB = normalizeOctaveIntervals(
    direction === "DESC" ? (maqamB?.intervals_desc || maqamB?.intervals_asc) : maqamB?.intervals_asc
  );

  const setA = new Set(arrA);
  const setB = new Set(arrB);

  /** @type {number[]} */
  const sharedQ = [];
  /** @type {number[]} */
  const onlyAQ = [];
  /** @type {number[]} */
  const onlyBQ = [];

  arrA.forEach((q) => {
    if (setB.has(q)) sharedQ.push(q);
    else onlyAQ.push(q);
  });
  arrB.forEach((q) => {
    if (!setA.has(q)) onlyBQ.push(q);
  });

  // Detecta pares de deslocamento próximos (diferença de 1 ou 2 quartos de tom)
  const usedB = new Set();
  /** @type {{ fromQ: number, toQ: number, deltaQ: number, deltaCents: number, fromDeg: string, toDeg: string }[]} */
  const shifts = [];
  onlyAQ.forEach((qa) => {
    let bestQb = null;
    let bestDist = 99;
    onlyBQ.forEach((qb) => {
      if (usedB.has(qb)) return;
      const d = Math.abs(qb - qa);
      if (d > 0 && d <= 2 && d < bestDist) {
        bestDist = d;
        bestQb = qb;
      }
    });
    if (bestQb !== null) {
      usedB.add(bestQb);
      const deltaQ = bestQb - qa;
      shifts.push({
        fromQ: qa,
        toQ: bestQb,
        deltaQ,
        deltaCents: deltaQ * 50,
        fromDeg: DEGREE_BY_Q[qa] || `${qa}q`,
        toDeg: DEGREE_BY_Q[bestQb] || `${bestQb}q`
      });
    }
  });

  const toPcList = (qs) => qs.map((q) => (safeRootQ + q) % 24);

  return {
    rootQ: safeRootQ,
    direction,
    maqamAId: maqamA?.id || "",
    maqamBId: maqamB?.id || "",
    sharedQ,
    onlyAQ,
    onlyBQ,
    sharedPcQ: toPcList(sharedQ),
    onlyAPcQ: toPcList(onlyAQ),
    onlyBPcQ: toPcList(onlyBQ),
    shifts,
    summary: {
      shared: sharedQ.length,
      onlyA: onlyAQ.length,
      onlyB: onlyBQ.length,
      identical: onlyAQ.length === 0 && onlyBQ.length === 0
    }
  };
}

/**
 * Constrói um objeto Maqam completo compatível com DB.maqamat a partir de 2 Ajnas + pivô Ghammaz.
 * @param {{
 *   lowerJins: any,
 *   upperJins: any,
 *   ghammazQ?: number,
 *   name?: string,
 *   rootQ?: number,
 *   id?: string
 * }} spec
 */
export function buildCustomMaqamFromAjnas(spec) {
  const lower = spec?.lowerJins;
  const upper = spec?.upperJins;
  if (!lower || !upper) return null;

  const rawPivot = Number(spec.ghammazQ);
  const ghammazQ = Number.isFinite(rawPivot) && rawPivot >= 6 && rawPivot <= 16
    ? Math.trunc(rawPivot)
    : (Number(lower.ghammaz_q) || 10);

  const safeRootQ = ((Math.trunc(Number(spec.rootQ ?? lower.traditional_root_q) || 0) % 24) + 24) % 24;

  /** @type {Map<number, number>} */
  const centsMap = new Map();
  const intervalSet = new Set([0]);

  (lower.intervals_q || [0, 4, 7, 10]).forEach((q, idx) => {
    const val = Math.trunc(Number(q) || 0);
    if (val >= 0 && val <= ghammazQ) {
      intervalSet.add(val);
      const dev = Number(lower.cents_dev?.[idx]) || 0;
      if (dev !== 0) centsMap.set(val, dev);
    }
  });

  intervalSet.add(ghammazQ);

  (upper.intervals_q || [0, 4, 7, 10]).forEach((q, idx) => {
    const shifted = ghammazQ + Math.trunc(Number(q) || 0);
    if (shifted >= ghammazQ && shifted <= 24) {
      intervalSet.add(shifted);
      const dev = Number(upper.cents_dev?.[idx]) || 0;
      if (dev !== 0 && !centsMap.has(shifted)) centsMap.set(shifted, dev);
    }
  });

  intervalSet.add(24);
  const intervalsAsc = Array.from(intervalSet).sort((a, b) => a - b);
  const degreesAsc = intervalsAsc.map((q) => DEGREE_BY_Q[q] || `${q}q`);

  /** @type {Record<number, number>} */
  const centsDevObj = {};
  centsMap.forEach((v, k) => {
    centsDevObj[k] = v;
  });

  const cleanLowerName = String(lower.name || lower.id).replace(/\s*\([^)]*\)\s*/g, "").trim();
  const cleanUpperName = String(upper.name || upper.id).replace(/\s*\([^)]*\)\s*/g, "").trim();
  const defaultTitle = `${cleanLowerName} + ${cleanUpperName}`;
  const finalName = String(spec.name || "").trim().slice(0, 60) || defaultTitle;
  const slug = `${lower.id}__${upper.id}__g${ghammazQ}`.replace(/[^a-zA-Z0-9_]/g, "");
  const id = spec.id && String(spec.id).startsWith("custom_maqam_")
    ? String(spec.id).slice(0, 80)
    : `custom_maqam_${slug}`;

  const lowerNotes = intervalsAsc.filter((q) => q <= ghammazQ);
  const upperNotes = intervalsAsc.filter((q) => q >= ghammazQ);
  const phrase1Steps = [
    ...lowerNotes.slice(0, 4).map((q, idx) => ({ interval_q: q, dur_ms: idx === 0 ? 440 : 320, accent: idx === 0 })),
    { interval_q: lowerNotes[1] ?? 0, dur_ms: 300 },
    { interval_q: 0, dur_ms: 560, accent: true }
  ];
  const phrase2Steps = [
    ...upperNotes.slice(0, 4).map((q, idx) => ({ interval_q: q, dur_ms: 320, accent: idx === 0 })),
    ...lowerNotes.slice().reverse().slice(0, 3).map((q) => ({ interval_q: q, dur_ms: 340 })),
    { interval_q: 0, dur_ms: 600, accent: true }
  ];

  return {
    id,
    name: `✦ ${finalName}`,
    isCustom: true,
    customSpec: {
      lowerId: lower.id,
      upperId: upper.id,
      ghammazQ,
      rawName: finalName
    },
    description: `Maqam customizado combinando ${cleanLowerName} (base) + pivô ${DEGREE_BY_Q[ghammazQ] || `${ghammazQ}q`} + ${cleanUpperName} (superior).`,
    descriptionEn: `Custom Maqam combining ${cleanLowerName} (lower) + pivot ${DEGREE_BY_Q[ghammazQ] || `${ghammazQ}q`} + ${cleanUpperName} (upper).`,
    traditional_root_q: safeRootQ,
    ghammaz_q: ghammazQ,
    lower_jins: `${cleanLowerName} (${lowerNotes.map((q) => DEGREE_BY_Q[q] || `${q}q`).join(" – ")})`,
    upper_jins_asc: `${cleanUpperName} (${upperNotes.map((q) => DEGREE_BY_Q[q] || `${q}q`).join(" – ")})`,
    upper_jins_desc: `${cleanUpperName} (${upperNotes.map((q) => DEGREE_BY_Q[q] || `${q}q`).join(" – ")})`,
    intervals_asc: intervalsAsc,
    degrees_asc: degreesAsc,
    intervals_desc: intervalsAsc.slice(),
    degrees_desc: degreesAsc.slice(),
    cents_dev: centsDevObj,
    sayr_phrases: [
      {
        title: `1. Istihlal — ${cleanLowerName}`,
        summary: `Apresentação do 1º Jins (${cleanLowerName}) e repouso no Qarar.`,
        steps: phrase1Steps
      },
      {
        title: `2. Ghammaz & ${cleanUpperName}`,
        summary: `Ascensão pelo pivô (${DEGREE_BY_Q[ghammazQ] || `${ghammazQ}q`}) explorando ${cleanUpperName} e retornando à tônica.`,
        steps: phrase2Steps
      }
    ]
  };
}

/**
 * Serializa uma receita Jins + Jins para inclusão compacta no hash da URL (#cmq=...).
 * @param {{ lowerId: string, upperId: string, ghammazQ: number, rawName?: string }} customSpec
 * @returns {string}
 */
export function encodeCustomMaqamParam(customSpec) {
  if (!customSpec?.lowerId || !customSpec?.upperId) return "";
  const g = Math.trunc(Number(customSpec.ghammazQ) || 10);
  const safeName = String(customSpec.rawName || "").trim().slice(0, 40).replace(/[|~]/g, " ");
  return `${customSpec.lowerId}~${customSpec.upperId}~${g}${safeName ? `~${safeName}` : ""}`;
}

/**
 * Decodifica o parâmetro #cmq=... da URL e reconstrói o objeto Maqam customizado.
 * @param {string | null | undefined} raw
 * @param {any[]} ajnasList
 */
export function decodeCustomMaqamParam(raw, ajnasList) {
  if (!raw || typeof raw !== "string" || !Array.isArray(ajnasList)) return null;
  const parts = raw.split("~");
  if (parts.length < 3) return null;
  const [lowerId, upperId, gRaw, ...nameRest] = parts;
  const lowerJins = ajnasList.find((j) => j.id === lowerId);
  const upperJins = ajnasList.find((j) => j.id === upperId);
  if (!lowerJins || !upperJins) return null;
  const ghammazQ = Math.max(6, Math.min(16, Math.trunc(Number(gRaw) || 10)));
  const name = nameRest.join("~").trim();
  return buildCustomMaqamFromAjnas({ lowerJins, upperJins, ghammazQ, name });
}

/**
 * Carrega receitas customizadas salvas em localStorage.
 * @returns {Array<{ lowerId: string, upperId: string, ghammazQ: number, rawName: string, id?: string }>}
 */
export function loadCustomMaqamSpecs() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const raw = window.localStorage.getItem(CUSTOM_MAQAMAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = safeJsonParse(raw, { maxBytes: 128 * 1024, fallback: [] });
    return Array.isArray(parsed) ? parsed.filter((x) => x && x.lowerId && x.upperId) : [];
  } catch {
    return [];
  }
}

/**
 * @param {Array<{ lowerId: string, upperId: string, ghammazQ: number, rawName: string, id?: string }>} list
 */
function persistCustomMaqamSpecs(list) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.setItem(CUSTOM_MAQAMAT_STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
  } catch {
    // quota / modo privado
  }
}

/**
 * Salva ou atualiza uma receita de Maqam customizado em localStorage.
 * @param {{ lowerId: string, upperId: string, ghammazQ: number, rawName: string, id?: string }} spec
 */
export function saveCustomMaqamSpec(spec) {
  const list = loadCustomMaqamSpecs();
  const key = `${spec.lowerId}__${spec.upperId}__g${spec.ghammazQ}`;
  const filtered = list.filter(
    (item) => `${item.lowerId}__${item.upperId}__g${item.ghammazQ}` !== key && item.id !== spec.id
  );
  filtered.unshift(spec);
  persistCustomMaqamSpecs(filtered);
  return filtered;
}

/**
 * Remove uma receita salva pelo ID do Maqam customizado.
 * @param {string} maqamId
 */
export function deleteCustomMaqamSpec(maqamId) {
  const list = loadCustomMaqamSpecs().filter((item) => {
    const builtId = item.id || `custom_maqam_${item.lowerId}__${item.upperId}__g${item.ghammazQ}`;
    return builtId !== maqamId;
  });
  persistCustomMaqamSpecs(list);
  return list;
}

/**
 * Injeta Maqamat customizados salvos (e um opcional vindo da URL) no array DB.maqamat sem duplicatas.
 * @param {any[]} dbMaqamat
 * @param {any[]} ajnasList
 * @param {any | null} [urlCustomMaqam=null]
 */
export function mergeCustomMaqamatIntoDb(dbMaqamat, ajnasList, urlCustomMaqam = null) {
  if (!Array.isArray(dbMaqamat) || !Array.isArray(ajnasList)) return [];
  for (let i = dbMaqamat.length - 1; i >= 0; i--) {
    if (dbMaqamat[i]?.isCustom) dbMaqamat.splice(i, 1);
  }
  const builtList = [];
  const specs = loadCustomMaqamSpecs();
  specs.forEach((s) => {
    const lowerJins = ajnasList.find((j) => j.id === s.lowerId);
    const upperJins = ajnasList.find((j) => j.id === s.upperId);
    if (!lowerJins || !upperJins) return;
    const obj = buildCustomMaqamFromAjnas({
      lowerJins,
      upperJins,
      ghammazQ: s.ghammazQ,
      name: s.rawName,
      id: s.id
    });
    if (obj && !dbMaqamat.some((m) => m.id === obj.id)) {
      dbMaqamat.push(obj);
      builtList.push(obj);
    }
  });
  if (urlCustomMaqam && !dbMaqamat.some((m) => m.id === urlCustomMaqam.id)) {
    dbMaqamat.push(urlCustomMaqam);
    builtList.push(urlCustomMaqam);
  }
  return builtList;
}
