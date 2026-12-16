import { normalizeAppLang, SUPPORTED_LANGS } from "./i18nLocales.js";
// @ts-check
import { DB } from "./database.js";
import { safeJsonParse } from "./uiRuntime.js";

/**
 * @typedef {Object} OudAppState
 * @property {"pt"|"en"} lang
 * @property {string} tradition
 * @property {"HORIZONTAL"|"VERTICAL"} orientation
 * @property {string} tuningId
 * @property {"MAQAM"|"JINS"|"SCALE"|"CHORD"|"CADENCE"} mode
 * @property {string} entityId
 * @property {number} rootQ
 * @property {number | null} anchorAbsQ
 * @property {boolean} octavePathOnly
 * @property {"ASC"|"DESC"} octavePathDir
 * @property {"ASC"|"DESC"} direction
 * @property {"FULL_NECK"|"OPEN_FIRST_POS"|"POS_SECOND"|"POS_THIRD_BODY"|"CLOSED_BOX"} shapeMode
 * @property {number} boxAnchorQ
 * @property {"ALL"|"LOWER"|"UPPER"} jinsFilter
 * @property {"NOTE_NAME"|"DEGREE"|"FINGER"|"ARABIC"} labelMode
 * @property {boolean} showSemiGuides
 * @property {boolean} showMicroGuides
 * @property {boolean} showGhostNotes
 * @property {boolean} showSayr
 * @property {number} sayrPhraseIndex
 * @property {boolean} chordVoicingOnly
 * @property {number} cadenceStepIndex
 * @property {string} iqaId
 * @property {number} bpm
 * @property {boolean} showStaff
 * @property {"SCALE"|"SAYR"} staffMode
 * @property {boolean} droneActive
 * @property {boolean} leftHanded
 */

const SESSION_STORAGE_KEY = "oud_session_state_v1";

const VALID_TRADITIONS = new Set(["damascus", "cairo", "istanbul", "andalus", "theme_sync", "obsidian", "alabaster", "blueprint"]);
const VALID_ORIENTATIONS = new Set(["HORIZONTAL", "VERTICAL"]);
const VALID_MODES = new Set(["MAQAM", "JINS", "SCALE", "CHORD", "CADENCE"]);
const VALID_DIRS = new Set(["ASC", "DESC"]);
const VALID_SHAPES = new Set(["FULL_NECK", "OPEN_FIRST_POS", "POS_SECOND", "POS_THIRD_BODY", "CLOSED_BOX"]);
const VALID_JINS_FILTERS = new Set(["ALL", "LOWER", "UPPER"]);
const VALID_LABEL_MODES = new Set(["NOTE_NAME", "DEGREE", "FINGER", "ARABIC"]);
const VALID_STAFF_MODES = new Set(["SCALE", "SAYR"]);

/** @type {Record<string, any> | null} */
let cachedBootExtras = null;

/**
 * Converte um valor em inteiro limitado ao intervalo [min, max].
 * @param {string | number | null | undefined} raw
 * @param {number} fallback
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function parseBoundedInt(raw, fallback, min, max) {
  if (raw === null || raw === undefined) return fallback;
  const str = String(raw).trim();
  if (!str) return fallback;
  const num = Number(str);
  if (!Number.isFinite(num)) return fallback;
  const truncated = Math.trunc(num);
  return Math.min(max, Math.max(min, truncated));
}

/**
 * Verifica se um ID existe em uma coleção do banco de dados.
 * @param {Array<{ id?: string }> | undefined} list
 * @param {string | null | undefined} candidate
 * @param {string} fallback
 * @returns {string}
 */
function sanitizeCatalogId(list, candidate, fallback) {
  if (!candidate || typeof candidate !== "string") return fallback;
  const clean = candidate.trim();
  if (!clean || clean.length > 80) return fallback;
  if (!Array.isArray(list) || list.length === 0) return clean;
  return list.some(item => item && item.id === clean) ? clean : fallback;
}

/** @returns {OudAppState} */
export function getDefaultState() {
  return {
    lang: "pt",
    tradition: "damascus",
    orientation: "HORIZONTAL",
    tuningId: "syrian_arabic_c_c",
    mode: "MAQAM",
    entityId: "maqam_rast",
    rootQ: 0,
    anchorAbsQ: null,
    octavePathOnly: false,
    octavePathDir: "ASC",
    direction: "ASC",
    shapeMode: "FULL_NECK",
    boxAnchorQ: 2,
    jinsFilter: "ALL",
    labelMode: "NOTE_NAME",
    showSemiGuides: true,
    showMicroGuides: true,
    showGhostNotes: true,
    showSayr: true,
    sayrPhraseIndex: 0,
    chordVoicingOnly: true,
    cadenceStepIndex: 0,
    iqaId: "iqa_maqsum",
    bpm: 96,
    showStaff: true,
    staffMode: "SCALE",
    droneActive: false,
    leftHanded: false
  };
}

/**
 * Codifica texto UTF-8 em base64url compacto (sem padding '=').
 * @param {string} str
 * @returns {string}
 */
function utf8ToBase64Url(str) {
  if (typeof TextEncoder !== "undefined" && typeof btoa === "function") {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }
  if (typeof Buffer !== "undefined") {
    return Buffer.from(str, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }
  return "";
}

/**
 * Decodifica base64url compacto para texto UTF-8.
 * @param {string} token
 * @returns {string | null}
 */
function base64UrlToUtf8(token) {
  if (!token || typeof token !== "string" || token.length > 2400) return null;
  if (!/^[A-Za-z0-9\-_]+$/.test(token)) return null;
  try {
    const pad = token.length % 4 === 0 ? "" : "=".repeat(4 - (token.length % 4));
    const b64 = token.replace(/-/g, "+").replace(/_/g, "/") + pad;
    if (typeof TextDecoder !== "undefined" && typeof atob === "function") {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }
    if (typeof Buffer !== "undefined") {
      return Buffer.from(b64, "base64").toString("utf8");
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Monta payload delta compacto (chaves curtas, apenas campos diferentes do padrão).
 * @param {OudAppState} state
 * @param {Record<string, any>} [opts]
 * @returns {Record<string, any>}
 */
function buildCompactPayload(state, opts = {}) {
  const def = getDefaultState();
  /** @type {Record<string, any>} */
  const d = {};

  if (state.lang && state.lang !== def.lang) d.l = state.lang;
  if (state.tradition && state.tradition !== def.tradition) d.tr = state.tradition;
  if (state.orientation && state.orientation !== def.orientation) d.o = state.orientation;
  if (state.tuningId && state.tuningId !== def.tuningId) d.t = state.tuningId;
  if (state.mode && state.mode !== def.mode) d.m = state.mode;
  if (state.entityId && state.entityId !== def.entityId) d.i = state.entityId;

  const rVal = parseBoundedInt(state.rootQ, def.rootQ, 0, 23);
  if (rVal !== def.rootQ) d.r = rVal;

  if (state.anchorAbsQ !== null && Number.isFinite(state.anchorAbsQ)) {
    d.a = Math.min(240, Math.max(-48, Math.trunc(state.anchorAbsQ)));
  }
  if (state.octavePathOnly) d.op = 1;
  if (state.octavePathDir && state.octavePathDir !== def.octavePathDir) d.od = state.octavePathDir;
  if (state.direction && state.direction !== def.direction) d.d = state.direction;
  if (state.shapeMode && state.shapeMode !== def.shapeMode) d.sh = state.shapeMode;

  const bxVal = parseBoundedInt(state.boxAnchorQ, def.boxAnchorQ, 1, 10);
  if (bxVal !== def.boxAnchorQ) d.bx = bxVal;

  if (state.jinsFilter && state.jinsFilter !== def.jinsFilter) d.jf = state.jinsFilter;
  if (state.labelMode && state.labelMode !== def.labelMode) d.lb = state.labelMode;
  if (state.showSemiGuides !== def.showSemiGuides) d.gs = state.showSemiGuides ? 1 : 0;
  if (state.showMicroGuides !== def.showMicroGuides) d.gm = state.showMicroGuides ? 1 : 0;
  if (state.showGhostNotes !== def.showGhostNotes) d.gh = state.showGhostNotes ? 1 : 0;
  if (state.showSayr !== def.showSayr) d.sy = state.showSayr ? 1 : 0;

  const spVal = parseBoundedInt(state.sayrPhraseIndex, def.sayrPhraseIndex, 0, 4);
  if (spVal !== def.sayrPhraseIndex) d.sp = spVal;

  if (state.chordVoicingOnly !== def.chordVoicingOnly) d.cv = state.chordVoicingOnly ? 1 : 0;

  const csVal = parseBoundedInt(state.cadenceStepIndex, def.cadenceStepIndex, 0, 24);
  if (csVal !== def.cadenceStepIndex) d.cs = csVal;

  if (state.iqaId && state.iqaId !== def.iqaId) d.iq = state.iqaId;

  const bpmVal = parseBoundedInt(state.bpm, def.bpm, 50, 175);
  if (bpmVal !== def.bpm) d.bp = bpmVal;

  if (state.showStaff !== def.showStaff) d.st = state.showStaff ? 1 : 0;
  if (state.staffMode && state.staffMode !== def.staffMode) d.sm = state.staffMode;
  if (state.leftHanded) d.lh = 1;

  if (opts?.lessonId && typeof opts.lessonId === "string" && opts.lessonId.trim().length > 0) {
    d.les = opts.lessonId.trim().slice(0, 80);
  }
  if (opts?.customMaqamParam && typeof opts.customMaqamParam === "string" && opts.customMaqamParam.trim().length > 0) {
    d.cmq = opts.customMaqamParam.trim().slice(0, 160);
  }
  if (opts?.motifParam && typeof opts.motifParam === "string" && opts.motifParam.trim().length > 0) {
    d.mot = opts.motifParam.trim().slice(0, 400);
  }
  if (opts?.assignmentNote && typeof opts.assignmentNote === "string" && opts.assignmentNote.trim().length > 0) {
    d.tn = opts.assignmentNote.trim().slice(0, 280);
  }
  if (opts?.assignmentBy && typeof opts.assignmentBy === "string" && opts.assignmentBy.trim().length > 0) {
    d.tby = opts.assignmentBy.trim().slice(0, 60);
  }
  if (opts?.assignmentBpm !== undefined && opts?.assignmentBpm !== null && Number.isFinite(Number(opts.assignmentBpm))) {
    d.tbpm = Math.max(50, Math.min(175, Math.round(Number(opts.assignmentBpm))));
  }
  if (opts?.themeId && typeof opts.themeId === "string" && opts.themeId.trim().length > 0) {
    d.th = opts.themeId.trim().slice(0, 32);
  }
  if (opts?.archId && typeof opts.archId === "string" && opts.archId.trim().length > 0) {
    d.arch = opts.archId.trim().slice(0, 24);
  }

  return d;
}

/**
 * Codifica o estado (e extras) em um token curto e opaco (base64url).
 * @param {OudAppState} state
 * @param {Record<string, any>} [opts]
 * @returns {string}
 */
export function encodeStateToken(state, opts = {}) {
  const payload = buildCompactPayload(state, opts);
  const json = JSON.stringify(payload);
  return utf8ToBase64Url(json);
}

/**
 * Decodifica um token opaco `#s=...` com blindagem contra Prototype Pollution.
 * @param {string} token
 * @returns {Record<string, any> | null}
 */
export function decodeStateToken(token) {
  const raw = base64UrlToUtf8(token);
  if (!raw || raw.length > 3000) return null;
  const parsed = safeJsonParse(raw, { maxBytes: 3000, fallback: null });
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
}

/**
 * Aplica um payload compacto decodificado sobre um OudAppState sanitizado.
 * @param {OudAppState} state
 * @param {Record<string, any>} d
 */
function applyCompactPayloadToState(state, d) {
  if (!d || typeof d !== "object") return;
  const rawLang = typeof d.lang === "string" ? d.lang : d.l;
  if (typeof rawLang === "string" && SUPPORTED_LANGS.includes(/** @type {any} */ (rawLang))) state.lang = normalizeAppLang(rawLang);
  if (typeof d.tr === "string" && VALID_TRADITIONS.has(d.tr)) state.tradition = d.tr;
  if (typeof d.o === "string" && VALID_ORIENTATIONS.has(d.o)) {
    state.orientation = /** @type {"HORIZONTAL"|"VERTICAL"} */ (d.o);
  }
  if (typeof d.t === "string") state.tuningId = sanitizeCatalogId(DB.tunings, d.t, state.tuningId);
  if (typeof d.m === "string" && VALID_MODES.has(d.m)) {
    state.mode = /** @type {"MAQAM"|"JINS"|"SCALE"|"CHORD"|"CADENCE"} */ (d.m);
  }
  const rawEntity = typeof d.i === "string" && d.i.trim()
    ? d.i.trim()
    : (typeof d.e === "string" && d.e.trim()
      ? d.e.trim()
      : (typeof d.s === "string" && d.s.trim() ? d.s.trim() : ""));
  if (rawEntity && rawEntity.length <= 80) {
    const candidates = [rawEntity, rawEntity.startsWith("maqam_") ? rawEntity : "maqam_" + rawEntity];
    const matchedMaqam = (DB.maqamat || []).find((x) => candidates.includes(x.id));
    const matchedJins = (DB.ajnas || []).find((x) => candidates.includes(x.id));
    const matchedScale = (DB.scales || []).find((x) => candidates.includes(x.id));
    if (matchedMaqam) {
      state.mode = "MAQAM";
      state.entityId = matchedMaqam.id;
    } else if (matchedJins) {
      state.mode = "JINS";
      state.entityId = matchedJins.id;
    } else if (matchedScale) {
      state.mode = "SCALE";
      state.entityId = matchedScale.id;
    } else if (typeof d.i === "string" && d.i.trim()) {
      state.entityId = d.i.trim();
    }
  }
  if (d.r !== undefined) state.rootQ = parseBoundedInt(d.r, state.rootQ, 0, 23);
  if (d.a !== undefined && d.a !== null && Number.isFinite(Number(d.a))) {
    const numA = Math.trunc(Number(d.a));
    // Evita colisão com a4Hz (415..446 Hz) enviado pelos apps irmãos (Sayr FretLab / Melograph)
    if (numA >= -48 && numA <= 240) {
      state.anchorAbsQ = numA;
    }
  }
  if (d.op !== undefined) state.octavePathOnly = Boolean(d.op);
  if (typeof d.od === "string" && VALID_DIRS.has(d.od)) {
    state.octavePathDir = /** @type {"ASC"|"DESC"} */ (d.od);
  }
  if (typeof d.d === "string" && VALID_DIRS.has(d.d)) {
    state.direction = /** @type {"ASC"|"DESC"} */ (d.d);
  }
  if (typeof d.sh === "string" && VALID_SHAPES.has(d.sh)) {
    state.shapeMode = /** @type {"FULL_NECK"|"OPEN_FIRST_POS"|"POS_SECOND"|"POS_THIRD_BODY"|"CLOSED_BOX"} */ (d.sh);
  }
  if (d.bx !== undefined) state.boxAnchorQ = parseBoundedInt(d.bx, state.boxAnchorQ, 1, 10);
  if (typeof d.jf === "string" && VALID_JINS_FILTERS.has(d.jf)) {
    state.jinsFilter = /** @type {"ALL"|"LOWER"|"UPPER"} */ (d.jf);
  }
  if (typeof d.lb === "string" && VALID_LABEL_MODES.has(d.lb)) {
    state.labelMode = /** @type {"NOTE_NAME"|"DEGREE"|"FINGER"|"ARABIC"} */ (d.lb);
  }
  if (d.gs !== undefined) state.showSemiGuides = Boolean(d.gs);
  if (d.gm !== undefined) state.showMicroGuides = Boolean(d.gm);
  if (d.gh !== undefined) state.showGhostNotes = Boolean(d.gh);
  if (d.sy !== undefined) state.showSayr = Boolean(d.sy);
  if (d.sp !== undefined) state.sayrPhraseIndex = parseBoundedInt(d.sp, state.sayrPhraseIndex, 0, 4);
  if (d.cv !== undefined) state.chordVoicingOnly = Boolean(d.cv);
  if (d.cs !== undefined) state.cadenceStepIndex = parseBoundedInt(d.cs, state.cadenceStepIndex, 0, 24);
  if (typeof d.iq === "string") state.iqaId = sanitizeCatalogId(DB.iqaat, d.iq, state.iqaId);
  if (d.bp !== undefined) state.bpm = parseBoundedInt(d.bp, state.bpm, 50, 175);
  if (d.st !== undefined) state.showStaff = Boolean(d.st);
  if (typeof d.sm === "string" && VALID_STAFF_MODES.has(d.sm)) {
    state.staffMode = /** @type {"SCALE"|"SAYR"} */ (d.sm);
  }
  if (d.lh !== undefined) state.leftHanded = Boolean(d.lh);
}

/**
 * Lê um payload opaco atual (via `#s=` ou `?s=`) ou cacheado no boot.
 * @returns {Record<string, any> | null}
 */
function readOpaquePayloadFromLocation() {
  if (typeof window === "undefined") return cachedBootExtras;
  const rawHash = (window.location?.hash || "").replace(/^#/, "");
  const rawSearch = (window.location?.search || "").replace(/^\?/, "");
  const pHash = rawHash ? new URLSearchParams(rawHash) : null;
  const pSearch = rawSearch ? new URLSearchParams(rawSearch) : null;
  const token = pHash?.get("s") || pSearch?.get("s") || null;
  if (token) {
    const decoded = decodeStateToken(token);
    if (decoded) {
      cachedBootExtras = decoded;
      return decoded;
    }
  }
  return cachedBootExtras;
}

/**
 * Remove o hash/query de parâmetros da barra de endereços para mantê-la limpa no domínio.
 */
export function clearAddressBarHash() {
  if (typeof window === "undefined") return;
  try {
    const hasHash = Boolean(window.location?.hash);
    const hasStateQuery = Boolean(window.location?.search && new URLSearchParams(window.location.search).has("s"));
    if (hasHash || hasStateQuery) {
      const cleanPath = window.location.pathname || "/";
      window.history.replaceState(null, "", cleanPath);
    }
  } catch {
    // Ignora em ambientes sandboxed
  }
}

/** @returns {OudAppState} */
export function getInitialStateFromUrl() {
  const state = getDefaultState();
  const rawHash = (typeof window !== "undefined" && window.location?.hash)
    ? window.location.hash.replace(/^#/, "")
    : "";
  const rawSearch = (typeof window !== "undefined" && window.location?.search)
    ? window.location.search.replace(/^\?/, "")
    : "";

  // 1) Link curto opaco (#s=... ou ?s=...)
  const opaque = readOpaquePayloadFromLocation();
  if (opaque) {
    applyCompactPayloadToState(state, opaque);
    return state;
  }

  // 2) Links legados (#lang=...&m=...&id=...) mantidos 100% retrocompatíveis
  if (rawHash) {
    const p = new URLSearchParams(rawHash);
    const langParam = p.get("lang");
    if (langParam && SUPPORTED_LANGS.includes(/** @type {any} */ (langParam))) state.lang = normalizeAppLang(langParam);

    const trParam = p.get("tr");
    if (trParam && VALID_TRADITIONS.has(trParam)) state.tradition = trParam;

    const orParam = p.get("or");
    if (orParam && VALID_ORIENTATIONS.has(orParam)) {
      state.orientation = /** @type {"HORIZONTAL"|"VERTICAL"} */ (orParam);
    }

    state.tuningId = sanitizeCatalogId(DB.tunings, p.get("t"), state.tuningId);

    const modeParam = p.get("m");
    if (modeParam && VALID_MODES.has(modeParam)) {
      state.mode = /** @type {"MAQAM"|"JINS"|"SCALE"|"CHORD"|"CADENCE"} */ (modeParam);
    }

    const entParam = p.get("id");
    if (entParam && typeof entParam === "string" && entParam.trim().length > 0 && entParam.trim().length <= 80) {
      state.entityId = entParam.trim();
    }

    state.rootQ = parseBoundedInt(p.get("r"), state.rootQ, 0, 23);

    if (p.has("anc")) {
      const ancVal = Number(p.get("anc"));
      if (Number.isFinite(ancVal)) {
        state.anchorAbsQ = Math.min(240, Math.max(-48, Math.trunc(ancVal)));
      }
    }

    if (p.has("oct")) state.octavePathOnly = p.get("oct") === "1";

    const odirParam = p.get("odir");
    if (odirParam && VALID_DIRS.has(odirParam)) {
      state.octavePathDir = /** @type {"ASC"|"DESC"} */ (odirParam);
    }

    const dirParam = p.get("d");
    if (dirParam && VALID_DIRS.has(dirParam)) {
      state.direction = /** @type {"ASC"|"DESC"} */ (dirParam);
    }

    const shapeParam = p.get("sh");
    if (shapeParam && VALID_SHAPES.has(shapeParam)) {
      state.shapeMode = /** @type {"FULL_NECK"|"OPEN_FIRST_POS"|"POS_SECOND"|"POS_THIRD_BODY"|"CLOSED_BOX"} */ (shapeParam);
    }

    state.boxAnchorQ = parseBoundedInt(p.get("bx"), state.boxAnchorQ, 1, 10);

    const jfParam = p.get("jf");
    if (jfParam && VALID_JINS_FILTERS.has(jfParam)) {
      state.jinsFilter = /** @type {"ALL"|"LOWER"|"UPPER"} */ (jfParam);
    }

    const lbParam = p.get("lb");
    if (lbParam && VALID_LABEL_MODES.has(lbParam)) {
      state.labelMode = /** @type {"NOTE_NAME"|"DEGREE"|"FINGER"|"ARABIC"} */ (lbParam);
    }

    if (p.has("gs")) state.showSemiGuides = p.get("gs") === "1";
    if (p.has("gm")) state.showMicroGuides = p.get("gm") === "1";
    if (p.has("gh")) state.showGhostNotes = p.get("gh") === "1";
    if (p.has("sy")) state.showSayr = p.get("sy") === "1";

    state.sayrPhraseIndex = parseBoundedInt(p.get("sp"), state.sayrPhraseIndex, 0, 4);
    if (p.has("cv")) state.chordVoicingOnly = p.get("cv") === "1";
    state.cadenceStepIndex = parseBoundedInt(p.get("cs"), state.cadenceStepIndex, 0, 24);

    state.iqaId = sanitizeCatalogId(DB.iqaat, p.get("iq"), state.iqaId);
    state.bpm = parseBoundedInt(p.get("bpm"), state.bpm, 50, 175);

    if (p.has("st")) state.showStaff = p.get("st") === "1";

    const smParam = p.get("sm");
    if (smParam && VALID_STAFF_MODES.has(smParam)) {
      state.staffMode = /** @type {"SCALE"|"SAYR"} */ (smParam);
    }

    if (p.has("lh")) state.leftHanded = p.get("lh") === "1";
    return state;
  }

  // 3) Sem hash nem query: restaura sessão salva localmente (mantendo URL limpa)
  if (!rawSearch && typeof localStorage !== "undefined") {
    try {
      const savedToken = localStorage.getItem(SESSION_STORAGE_KEY);
      if (savedToken) {
        const decoded = decodeStateToken(savedToken);
        if (decoded) applyCompactPayloadToState(state, decoded);
      }
    } catch {
      // Ignora se localStorage estiver bloqueado
    }
  }

  return state;
}

/**
 * Extrai motivo codificado (#s= ou legado #mot=...) do hash atual, se presente.
 * @returns {string | null}
 */
export function getMotifParamFromHash() {
  const opaque = readOpaquePayloadFromLocation();
  if (opaque && typeof opaque.mot === "string") {
    const clean = opaque.mot.trim();
    if (clean.length > 0 && clean.length <= 400) return clean;
  }
  if (typeof window === "undefined" || !window.location?.hash) return null;
  const rawHash = window.location.hash.replace(/^#/, "");
  if (!rawHash) return null;
  const p = new URLSearchParams(rawHash);
  const mot = p.get("mot");
  if (!mot) return null;
  const clean = mot.trim();
  return clean.length > 0 && clean.length <= 400 ? clean : null;
}

/**
 * Extrai receita customizada de Maqam Jins + Jins (#s= ou legado #cmq=...).
 * @returns {string | null}
 */
export function getCustomMaqamParamFromHash() {
  const opaque = readOpaquePayloadFromLocation();
  if (opaque && typeof opaque.cmq === "string") {
    const clean = opaque.cmq.trim();
    if (clean.length > 0 && clean.length <= 160) return clean;
  }
  if (typeof window === "undefined" || !window.location?.hash) return null;
  const rawHash = window.location.hash.replace(/^#/, "");
  if (!rawHash) return null;
  const p = new URLSearchParams(rawHash);
  const cmq = p.get("cmq");
  if (!cmq) return null;
  const clean = cmq.trim();
  return clean.length > 0 && clean.length <= 160 ? clean : null;
}

/**
 * Extrai dados de uma Tarefa do Professor (#s= ou legado #tn=, #tbpm=, #tby=).
 * @returns {{ note: string, targetBpm: number | null, teacherName: string, lessonId: string | null } | null}
 */
export function getAssignmentFromHash() {
  const opaque = readOpaquePayloadFromLocation();
  if (opaque && (opaque.tn || opaque.tby || opaque.tbpm !== undefined)) {
    const note = String(opaque.tn || "").trim().slice(0, 280);
    const teacherName = String(opaque.tby || "").trim().slice(0, 60);
    const parsedBpm = opaque.tbpm !== undefined ? parseInt(String(opaque.tbpm), 10) : NaN;
    const targetBpm = Number.isFinite(parsedBpm) ? Math.max(50, Math.min(175, parsedBpm)) : null;
    const lessonId = String(opaque.les || "").trim().slice(0, 80) || null;
    if (note || teacherName || targetBpm !== null) {
      return { note, targetBpm, teacherName, lessonId };
    }
  }
  if (typeof window === "undefined" || !window.location?.hash) return null;
  const rawHash = window.location.hash.replace(/^#/, "");
  if (!rawHash) return null;
  const p = new URLSearchParams(rawHash);
  const note = (p.get("tn") || "").trim().slice(0, 280);
  const teacherName = (p.get("tby") || "").trim().slice(0, 60);
  const rawBpm = p.get("tbpm");
  const parsedBpm = rawBpm !== null ? parseInt(rawBpm, 10) : NaN;
  const targetBpm = Number.isFinite(parsedBpm) ? Math.max(50, Math.min(175, parsedBpm)) : null;
  const lessonId = (p.get("les") || "").trim().slice(0, 80) || null;
  if (!note && !teacherName && targetBpm === null) return null;
  return { note, targetBpm, teacherName, lessonId };
}

/**
 * Extrai o identificador de lição (#s= ou legado #les=...).
 * @returns {string | null}
 */
export function getStudyLessonIdFromHash() {
  const opaque = readOpaquePayloadFromLocation();
  if (opaque && typeof opaque.les === "string") {
    const clean = opaque.les.trim();
    if (clean.length > 0 && clean.length <= 80) return clean;
  }
  if (typeof window === "undefined" || !window.location?.hash) return null;
  const rawHash = window.location.hash.replace(/^#/, "");
  if (!rawHash) return null;
  const p = new URLSearchParams(rawHash);
  const les = p.get("les");
  if (!les) return null;
  const clean = les.trim();
  return clean.length > 0 && clean.length <= 80 ? clean : null;
}

/**
 * Persiste o estado localmente sem poluir a barra do navegador e retorna um link curto e opaco (`#s=...`) para compartilhamento.
 * @param {OudAppState} state
 * @param {Record<string, any>} [opts]
 * @returns {string}
 */
export function syncStateToUrl(state, opts = {}) {
  const sessionToken = encodeStateToken(state);
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, sessionToken);
    } catch {
      // Ignora se localStorage estiver bloqueado
    }
  }

  // Mantém a barra de navegação limpa no domínio durante o uso normal
  clearAddressBarHash();

  const shareToken = encodeStateToken(state, opts);
  const base = (typeof window !== "undefined" && window.location)
    ? `${window.location.origin}${window.location.pathname}`
    : "";
  // Se o estado é idêntico ao padrão e não há extras, retorna apenas a URL limpa raiz
  if (!shareToken || shareToken === "e30") {
    return base;
  }
  return `${base}#s=${shareToken}`;
}

export const SAYR_HUB_URLS = Object.freeze({
  melograph: "https://thiago-rss.github.io/app-sayr-melograph/",
  fretlab: "https://thiago-rss.github.io/app-sayr-fretlab/",
  microlab: "https://thiago-rss.github.io/app-sayr-microlab/",
  iqa: "https://thiago-rss.github.io/app-sayr-iqa/",
  portal: "https://thiago-rss.github.io/sayr-audio-labs/"
});

/**
 * Extrai preferências visuais cross-app (tema Sayr e arquitetura) presentes no hash #s=... de entrada.
 * @returns {{ themeId: string | null, archId: string | null } | null}
 */
export function getVisualPrefsFromHash(hashOverride = "") {
  let opaque = null;
  if (typeof hashOverride === "string" && hashOverride.trim()) {
    const m = hashOverride.trim().match(/^#?s=([A-Za-z0-9_-]{4,2048})$/);
    if (m) opaque = decodeStateToken(m[1]);
  } else {
    opaque = readOpaquePayloadFromLocation();
  }
  if (!opaque || typeof opaque !== "object") return null;
  const themeId = typeof opaque.th === "string" && opaque.th.trim() ? opaque.th.trim().slice(0, 32) : null;
  const archId = typeof opaque.arch === "string" && opaque.arch.trim() ? opaque.arch.trim().slice(0, 24) : null;
  const rawA4 = Number(opaque.a4 ?? opaque.a);
  const a4Hz = Number.isFinite(rawA4) && rawA4 >= 415 && rawA4 <= 446 ? Math.round(rawA4) : null;
  if (!themeId && !archId && !a4Hz) return null;
  return { themeId, archId, a4Hz };
}

/**
 * Gera URLs HTTPS interoperáveis (#s=...) para os demais estúdios Sayr Audio Labs,
 * propagando Maqam/escala, tônica, A4, idioma, tema Sayr e arquitetura.
 * @param {any} state
 * @param {{ themeId?: string, archId?: string, a4Hz?: number }} [visual]
 */
export function buildSayrHubUrls(state, visual = {}) {
  const entityId = String(state?.entityId || "maqam_rast").trim().slice(0, 48);
  const rootQ = parseBoundedInt(state?.rootQ, 0, 0, 23);
  const a4Hz = parseBoundedInt(visual?.a4Hz, 440, 415, 446);
  const lang = normalizeAppLang(state?.lang || "pt");
  const th = String(visual?.themeId || "damascus_oud").trim().slice(0, 32);
  const arch = String(visual?.archId || "fluid").trim().slice(0, 24);
  const mode = state?.mode === "JINS" || state?.mode === "SCALE" ? state.mode : "MAQAM";

  const meloPayload = {
    v: 1,
    m: mode,
    e: entityId,
    r: rootQ,
    j: state?.jinsFilter || "ALL",
    t: "arabic_24tet",
    c: "",
    a: a4Hz,
    i: "oud",
    tol: 8,
    th,
    arch,
    l: lang,
    lang
  };

  const fretPayload = {
    v: 1,
    e: entityId,
    r: rootQ,
    a: a4Hz,
    th,
    arch,
    lang
  };

  const microPayload = {
    v: 1,
    e: entityId.replace(/^maqam_/, ""),
    r: rootQ,
    t: "arabic_24tet",
    a: a4Hz,
    th,
    arch,
    l: lang,
    lang
  };

  return {
    melograph: SAYR_HUB_URLS.melograph + "#s=" + utf8ToBase64Url(JSON.stringify(meloPayload)),
    fretlab: SAYR_HUB_URLS.fretlab + "#s=" + utf8ToBase64Url(JSON.stringify(fretPayload)),
    microlab: SAYR_HUB_URLS.microlab + "#s=" + utf8ToBase64Url(JSON.stringify(microPayload)),
    iqa: SAYR_HUB_URLS.iqa + "#s=" + utf8ToBase64Url(JSON.stringify({
      v: 1,
      src: "oud",
      app: "iqa",
      e: String(state?.entityId || "rast"),
      th: String(visual?.themeId || "damascus_oud"),
      arch: String(visual?.archId || "fluid"),
      l: String(state?.lang || "pt"),
      lang: String(state?.lang || "pt")
    })),
    portal: SAYR_HUB_URLS.portal
  };
}
