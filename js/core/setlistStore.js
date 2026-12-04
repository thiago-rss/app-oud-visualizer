// @ts-check
/**
 * Armazenamento & Lógica de Setlists de Palco (v5.4.0)
 * Persistência local segura (oud_setlists_v1) + detecção de troca física de afinação.
 */

import { safeJsonParse, sanitizeTextField } from "./uiRuntime.js";

export const SETLISTS_STORAGE_KEY = "oud_setlists_v1";
export const SETLISTS_ACTIVE_KEY = "oud_setlists_active_v1";

/**
 * @param {any} [storageOverride]
 */
function resolveStorage(storageOverride) {
  if (storageOverride && typeof storageOverride.getItem === "function") return storageOverride;
  try {
    if (typeof window !== "undefined" && window.localStorage) return window.localStorage;
  } catch {
    return null;
  }
  return null;
}

/**
 * @param {string} prefix
 */
function makeId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

/**
 * @param {any} raw
 */
export function normalizeSetlistItem(raw) {
  if (!raw || typeof raw !== "object") return null;
  const title = sanitizeTextField(raw.title || "", 80) || "Untitled";
  const id = typeof raw.id === "string" && raw.id.startsWith("sli_") ? raw.id.slice(0, 48) : makeId("sli");
  const rootQNum = Number(raw.rootQ);
  const bpmNum = Number(raw.bpm);
  const a4Num = Number(raw.a4Hz);

  return {
    id,
    title,
    stageNote: sanitizeTextField(raw.stageNote || "", 240),
    tuningId: sanitizeTextField(raw.tuningId || "syrian_arabic_c_c", 64) || "syrian_arabic_c_c",
    mode: ["MAQAM", "JINS", "SCALE", "CHORD", "CADENCE"].includes(String(raw.mode)) ? String(raw.mode) : "MAQAM",
    entityId: sanitizeTextField(raw.entityId || "maqam_rast", 64) || "maqam_rast",
    rootQ: Number.isFinite(rootQNum) ? ((Math.round(rootQNum) % 24) + 24) % 24 : 0,
    iqaId: sanitizeTextField(raw.iqaId || "iqa_maqsum", 64) || "iqa_maqsum",
    bpm: Number.isFinite(bpmNum) ? Math.max(40, Math.min(220, Math.round(bpmNum))) : 96,
    droneOn: Boolean(raw.droneOn),
    clarityMode: ["FREE", "POSITION", "OCTAVE", "FULL"].includes(String(raw.clarityMode))
      ? String(raw.clarityMode)
      : "POSITION",
    showStaff: typeof raw.showStaff === "boolean" ? raw.showStaff : true,
    oudTab: Boolean(raw.oudTab),
    a4Hz: Number.isFinite(a4Num) ? Math.max(415, Math.min(446, Math.round(a4Num * 10) / 10)) : 440,
    repertoirePieceId: sanitizeTextField(raw.repertoirePieceId || "", 64),
    motifId: sanitizeTextField(raw.motifId || "", 64)
  };
}

/**
 * @param {any} raw
 */
export function normalizeSetlist(raw) {
  if (!raw || typeof raw !== "object") return null;
  const name = sanitizeTextField(raw.name || "", 64);
  if (!name) return null;
  const id = typeof raw.id === "string" && raw.id.startsWith("sl_") ? raw.id.slice(0, 48) : makeId("sl");
  const rawItems = Array.isArray(raw.items) ? raw.items : [];
  const items = rawItems.map(normalizeSetlistItem).filter(Boolean).slice(0, 60);
  const updatedAt = Number.isFinite(Number(raw.updatedAt)) ? Number(raw.updatedAt) : Date.now();
  return {
    id,
    name,
    venue: sanitizeTextField(raw.venue || "", 80),
    updatedAt,
    items: /** @type {NonNullable<ReturnType<typeof normalizeSetlistItem>>[]} */ (items)
  };
}

/**
 * @param {any} [storageOverride]
 */
export function loadSetlists(storageOverride) {
  const st = resolveStorage(storageOverride);
  if (!st) return [];
  const parsed = safeJsonParse(st.getItem(SETLISTS_STORAGE_KEY) || "[]", { fallback: [] });
  if (!Array.isArray(parsed)) return [];
  return parsed.map(normalizeSetlist).filter(Boolean).slice(0, 40);
}

/**
 * @param {ReturnType<typeof normalizeSetlist>[]} list
 * @param {any} [storageOverride]
 */
export function persistSetlists(list, storageOverride) {
  const st = resolveStorage(storageOverride);
  const clean = (Array.isArray(list) ? list : []).map(normalizeSetlist).filter(Boolean).slice(0, 40);
  if (st) {
    try {
      st.setItem(SETLISTS_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // ignora quota exceeded
    }
  }
  return clean;
}

/**
 * @param {any} [storageOverride]
 * @returns {{ setlistId: string, itemIndex: number }}
 */
export function loadActiveSetlistPointer(storageOverride) {
  const st = resolveStorage(storageOverride);
  if (!st) return { setlistId: "", itemIndex: 0 };
  const parsed = safeJsonParse(st.getItem(SETLISTS_ACTIVE_KEY) || "{}", { fallback: {} });
  return {
    setlistId: typeof parsed?.setlistId === "string" ? parsed.setlistId : "",
    itemIndex: Number.isFinite(Number(parsed?.itemIndex)) ? Math.max(0, Math.trunc(Number(parsed.itemIndex))) : 0
  };
}

/**
 * @param {string} setlistId
 * @param {number} itemIndex
 * @param {any} [storageOverride]
 */
export function saveActiveSetlistPointer(setlistId, itemIndex, storageOverride) {
  const st = resolveStorage(storageOverride);
  if (!st) return;
  try {
    st.setItem(SETLISTS_ACTIVE_KEY, JSON.stringify({
      setlistId: String(setlistId || ""),
      itemIndex: Math.max(0, Math.trunc(Number(itemIndex) || 0))
    }));
  } catch {
    // ignora
  }
}

/**
 * @param {string} name
 * @param {{ venue?: string, items?: any[] }} [opts]
 * @param {any} [storageOverride]
 */
export function createSetlist(name, opts = {}, storageOverride) {
  const list = loadSetlists(storageOverride);
  const created = normalizeSetlist({
    id: makeId("sl"),
    name: name || "Setlist",
    venue: opts.venue || "",
    updatedAt: Date.now(),
    items: Array.isArray(opts.items) ? opts.items : []
  });
  if (!created) return null;
  list.unshift(created);
  persistSetlists(list, storageOverride);
  return created;
}

/**
 * @param {string} setlistId
 * @param {string} newName
 * @param {any} [storageOverride]
 */
export function renameSetlist(setlistId, newName, storageOverride) {
  const cleanName = sanitizeTextField(newName || "", 64);
  if (!cleanName) return null;
  const list = loadSetlists(storageOverride);
  const target = list.find((s) => s.id === setlistId);
  if (!target) return null;
  target.name = cleanName;
  target.updatedAt = Date.now();
  persistSetlists(list, storageOverride);
  return target;
}

/**
 * @param {string} setlistId
 * @param {string} [suffix]
 * @param {any} [storageOverride]
 */
export function duplicateSetlist(setlistId, suffix = " (2)", storageOverride) {
  const list = loadSetlists(storageOverride);
  const src = list.find((s) => s.id === setlistId);
  if (!src) return null;
  const copy = normalizeSetlist({
    ...src,
    id: makeId("sl"),
    name: `${src.name}${suffix}`.slice(0, 64),
    updatedAt: Date.now(),
    items: src.items.map((it) => ({ ...it, id: makeId("sli") }))
  });
  if (!copy) return null;
  list.unshift(copy);
  persistSetlists(list, storageOverride);
  return copy;
}

/**
 * @param {string} setlistId
 * @param {any} [storageOverride]
 */
export function deleteSetlist(setlistId, storageOverride) {
  const list = loadSetlists(storageOverride).filter((s) => s.id !== setlistId);
  return persistSetlists(list, storageOverride);
}

/**
 * @param {string} setlistId
 * @param {any} rawItem
 * @param {any} [storageOverride]
 */
export function addSetlistItem(setlistId, rawItem, storageOverride) {
  const list = loadSetlists(storageOverride);
  const target = list.find((s) => s.id === setlistId);
  const norm = normalizeSetlistItem(rawItem);
  if (!target || !norm) return null;
  target.items.push(norm);
  target.updatedAt = Date.now();
  persistSetlists(list, storageOverride);
  return norm;
}

/**
 * @param {string} setlistId
 * @param {string} itemId
 * @param {Record<string, any>} patch
 * @param {any} [storageOverride]
 */
export function updateSetlistItem(setlistId, itemId, patch, storageOverride) {
  const list = loadSetlists(storageOverride);
  const target = list.find((s) => s.id === setlistId);
  if (!target) return null;
  const idx = target.items.findIndex((x) => x.id === itemId);
  if (idx < 0) return null;
  const updated = normalizeSetlistItem({ ...target.items[idx], ...patch, id: itemId });
  if (!updated) return null;
  target.items[idx] = updated;
  target.updatedAt = Date.now();
  persistSetlists(list, storageOverride);
  return updated;
}

/**
 * @param {string} setlistId
 * @param {string} itemId
 * @param {any} [storageOverride]
 */
export function removeSetlistItem(setlistId, itemId, storageOverride) {
  const list = loadSetlists(storageOverride);
  const target = list.find((s) => s.id === setlistId);
  if (!target) return null;
  target.items = target.items.filter((x) => x.id !== itemId);
  target.updatedAt = Date.now();
  persistSetlists(list, storageOverride);
  return target;
}

/**
 * @param {string} setlistId
 * @param {string} itemId
 * @param {-1 | 1} direction
 * @param {any} [storageOverride]
 */
export function moveSetlistItem(setlistId, itemId, direction, storageOverride) {
  const list = loadSetlists(storageOverride);
  const target = list.find((s) => s.id === setlistId);
  if (!target) return null;
  const idx = target.items.findIndex((x) => x.id === itemId);
  const nextIdx = idx + (direction < 0 ? -1 : 1);
  if (idx < 0 || nextIdx < 0 || nextIdx >= target.items.length) return target;
  const [moved] = target.items.splice(idx, 1);
  target.items.splice(nextIdx, 0, moved);
  target.updatedAt = Date.now();
  persistSetlists(list, storageOverride);
  return target;
}

/**
 * Detecta se há mudança de afinação física entre dois números consecutivos do setlist.
 * @param {any} currentItem
 * @param {any} nextItem
 */
export function detectTuningChangeBetween(currentItem, nextItem) {
  const fromId = String(currentItem?.tuningId || "");
  const toId = String(nextItem?.tuningId || "");
  const changed = Boolean(fromId && toId && fromId !== toId);
  return {
    changed,
    fromTuningId: fromId,
    toTuningId: toId
  };
}

/**
 * Captura o estado ativo da aplicação como item de setlist.
 * @param {any} appState
 * @param {{ title?: string, stageNote?: string, droneOn?: boolean, clarityMode?: string, a4Hz?: number, oudTab?: boolean }} [opts]
 */
export function captureStateToSetlistItem(appState, opts = {}) {
  const st = appState || {};
  return normalizeSetlistItem({
    title: opts.title || "Performance Item",
    stageNote: opts.stageNote || "",
    tuningId: st.tuningId || "syrian_arabic_c_c",
    mode: st.mode || "MAQAM",
    entityId: st.entityId || "maqam_rast",
    rootQ: Number(st.rootQ) || 0,
    iqaId: st.iqaId || "iqa_maqsum",
    bpm: Number(st.bpm) || 96,
    droneOn: Boolean(opts.droneOn),
    clarityMode: opts.clarityMode || "POSITION",
    showStaff: typeof st.showStaff === "boolean" ? st.showStaff : true,
    oudTab: Boolean(opts.oudTab ?? st.showOudTab),
    a4Hz: Number(opts.a4Hz) || 440
  });
}
