// @ts-check
/**
 * Codec Portátil .oudpack (oudpack/v1) — v5.4.0
 * Empacota e importa seletivamente Setlists, Afinações Customizadas,
 * Maqamat do Lab Modal, Motivos/Partituras salvos e Snapshots com merge não destrutivo.
 */

import { safeJsonParse, sanitizeTextField } from "./uiRuntime.js";
import { normalizeSetlist, loadSetlists, persistSetlists } from "./setlistStore.js";
import { normalizeSnapshot, loadSnapshots, persistSnapshots } from "./sessionSnapshots.js";
import { loadCustomTunings, importCustomTuningsJson } from "./customTunings.js";
import { loadCustomMaqamSpecs, saveCustomMaqamSpec } from "./modalLab.js";
import { loadSavedMotifs, saveMotifRecord } from "./dulabRepertoire.js";

export const OUDPACK_SCHEMA = "oudpack/v1";
export const SAYRPACK_SCHEMA = "sayrpack/v1";
export const OUDPACK_MAX_BYTES = 512 * 1024; // 512 KB

/**
 * @param {string} title
 */
export function slugifyOudpackFilename(title) {
  const base = String(title || "oud-study-pack")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return `${base || "oud-study-pack"}.oudpack`;
}

/**
 * @param {string} title
 */
export function slugifySayrpackFilename(title) {
  return slugifyOudpackFilename(title).replace(/\.oudpack$/, ".sayrpack");
}

/**
 * Monta um payload universal .sayrpack (sayrpack/v1) interoperável com Sayr FretLab e Melograph.
 * @param {Parameters<typeof buildOudpackPayload>[0]} [opts]
 */
export function buildSayrpackPayload(opts = {}) {
  const base = buildOudpackPayload(opts);
  return {
    ...base,
    schema: SAYRPACK_SCHEMA,
    app: "oud-visualizer",
    stageSetlist: base.content.setlists[0]?.items || [],
    snapshots: base.content.snapshots
  };
}

/**
 * Monta um payload .oudpack versionado e sanitizado.
 * @param {{
 *   meta?: { title?: string, author?: string, description?: string },
 *   selection?: {
 *     setlists?: boolean,
 *     onlySetlistId?: string,
 *     customTunings?: boolean,
 *     customMaqamat?: boolean,
 *     savedMotifs?: boolean,
 *     snapshots?: boolean
 *   },
 *   sources?: {
 *     setlists?: any[],
 *     customTunings?: any[],
 *     customMaqamat?: any[],
 *     savedMotifs?: any[],
 *     snapshots?: any[]
 *   }
 * }} [opts]
 */
export function buildOudpackPayload(opts = {}) {
  const sel = {
    setlists: true,
    customTunings: true,
    customMaqamat: true,
    savedMotifs: true,
    snapshots: true,
    ...(opts.selection || {})
  };
  const src = opts.sources || {};

  let setlists = sel.setlists ? (Array.isArray(src.setlists) ? src.setlists : loadSetlists()) : [];
  if (sel.onlySetlistId) {
    setlists = setlists.filter((s) => s?.id === sel.onlySetlistId);
  }
  const customTunings = sel.customTunings
    ? (Array.isArray(src.customTunings) ? src.customTunings : loadCustomTunings())
    : [];
  const customMaqamat = sel.customMaqamat
    ? (Array.isArray(src.customMaqamat) ? src.customMaqamat : loadCustomMaqamSpecs())
    : [];
  const savedMotifs = sel.savedMotifs
    ? (Array.isArray(src.savedMotifs) ? src.savedMotifs : loadSavedMotifs())
    : [];
  const snapshots = sel.snapshots
    ? (Array.isArray(src.snapshots) ? src.snapshots : loadSnapshots())
    : [];

  return {
    schema: OUDPACK_SCHEMA,
    appVersion: "5.4.0",
    exportedAt: new Date().toISOString(),
    meta: {
      title: sanitizeTextField(opts.meta?.title || "Oud Visualizer Pack", 72) || "Oud Visualizer Pack",
      author: sanitizeTextField(opts.meta?.author || "", 60),
      description: sanitizeTextField(opts.meta?.description || "", 240)
    },
    content: {
      setlists: setlists.map(normalizeSetlist).filter(Boolean).slice(0, 40),
      customTunings: customTunings.slice(0, 30),
      customMaqamat: customMaqamat.slice(0, 40),
      savedMotifs: savedMotifs.slice(0, 60),
      snapshots: snapshots.map(normalizeSnapshot).filter(Boolean).slice(0, 40)
    }
  };
}

/**
 * Inspeciona e valida um arquivo .oudpack antes da importação (sem gravar nada).
 * @param {string} jsonText
 */
export function inspectOudpackJson(jsonText) {
  if (typeof jsonText !== "string" || !jsonText.trim()) {
    return { ok: false, error: "EMPTY_PAYLOAD" };
  }
  if (jsonText.length > OUDPACK_MAX_BYTES) {
    return { ok: false, error: "FILE_TOO_LARGE" };
  }

  const parsed = safeJsonParse(jsonText, { fallback: null, maxBytes: OUDPACK_MAX_BYTES });
  if (!parsed || typeof parsed !== "object") {
    return { ok: false, error: "INVALID_JSON" };
  }
  const isOudSchema = parsed.schema === OUDPACK_SCHEMA && parsed.content && typeof parsed.content === "object";
  const isSayrSchema = parsed.schema === SAYRPACK_SCHEMA;
  if (!isOudSchema && !isSayrSchema) {
    return { ok: false, error: "INVALID_SCHEMA" };
  }

  const rawContent = (parsed.content && typeof parsed.content === "object")
    ? parsed.content
    : {
        setlists: Array.isArray(parsed.stageSetlist) && parsed.stageSetlist.length
          ? [{
              id: "sayr_import_" + Date.now().toString(36),
              name: sanitizeTextField(parsed.meta?.title || "Sayr Pack Setlist", 64) || "Sayr Pack Setlist",
              items: parsed.stageSetlist.slice(0, 40).map((it, idx) => ({
                id: sanitizeTextField(it?.id || ("item_" + idx), 40),
                title: sanitizeTextField(it?.title || it?.label || ("Item " + (idx + 1)), 64),
                mode: "MAQAM",
                entityId: sanitizeTextField(String(it?.scaleId || it?.entityId || "rast").replace(/^maqam_/, ""), 48),
                rootQ: Number.isFinite(Number(it?.rootQ)) ? (((Math.trunc(Number(it.rootQ)) % 24) + 24) % 24) : 0,
                bpm: Math.max(50, Math.min(175, Math.round(Number(it?.bpm) || 92)))
              }))
            }]
          : [],
        snapshots: Array.isArray(parsed.snapshots) ? parsed.snapshots : [],
        customTunings: Array.isArray(parsed.customTunings) ? parsed.customTunings : [],
        customMaqamat: [],
        savedMotifs: []
      };
  const setlists = (Array.isArray(rawContent.setlists) ? rawContent.setlists : [])
    .map(normalizeSetlist)
    .filter(Boolean)
    .slice(0, 40);

  const snapshots = (Array.isArray(rawContent.snapshots) ? rawContent.snapshots : [])
    .map(normalizeSnapshot)
    .filter(Boolean)
    .slice(0, 40);

  const customTunings = (Array.isArray(rawContent.customTunings) ? rawContent.customTunings : [])
    .filter((t) => t && typeof t === "object" && typeof t.name === "string" && Array.isArray(t.strings))
    .slice(0, 30);

  const customMaqamat = (Array.isArray(rawContent.customMaqamat) ? rawContent.customMaqamat : [])
    .filter((m) => m && typeof m === "object" && typeof m.name === "string")
    .slice(0, 40);

  const savedMotifs = (Array.isArray(rawContent.savedMotifs) ? rawContent.savedMotifs : [])
    .filter((m) => m && typeof m === "object" && typeof m.name === "string" && Array.isArray(m.steps))
    .slice(0, 60);

  const meta = {
    title: sanitizeTextField(parsed.meta?.title || "Oud Pack", 72) || "Oud Pack",
    author: sanitizeTextField(parsed.meta?.author || "", 60),
    description: sanitizeTextField(parsed.meta?.description || "", 240),
    exportedAt: typeof parsed.exportedAt === "string" ? parsed.exportedAt.slice(0, 40) : ""
  };

  const counts = {
    setlists: setlists.length,
    customTunings: customTunings.length,
    customMaqamat: customMaqamat.length,
    savedMotifs: savedMotifs.length,
    snapshots: snapshots.length,
    total: setlists.length + customTunings.length + customMaqamat.length + savedMotifs.length + snapshots.length
  };

  return {
    ok: true,
    meta,
    counts,
    normalized: {
      setlists,
      customTunings,
      customMaqamat,
      savedMotifs,
      snapshots
    }
  };
}

/**
 * Executa merge não destrutivo por ID das coleções validadas de um .oudpack.
 * @param {NonNullable<ReturnType<typeof inspectOudpackJson>["normalized"]>} normalized
 * @param {{
 *   loadSetlists?: () => any[],
 *   persistSetlists?: (list: any[]) => any,
 *   loadSnapshots?: () => any[],
 *   persistSnapshots?: (list: any[]) => any,
 *   importTunings?: (tunings: any[]) => number,
 *   saveMaqam?: (spec: any) => any,
 *   saveMotif?: (motif: any) => any
 * }} [adapters]
 */
export function mergeOudpackData(normalized, adapters = {}) {
  const imported = {
    setlists: 0,
    customTunings: 0,
    customMaqamat: 0,
    savedMotifs: 0,
    snapshots: 0,
    total: 0
  };

  if (!normalized || typeof normalized !== "object") return imported;

  // 1. Setlists (merge por ID preservando existentes)
  if (Array.isArray(normalized.setlists) && normalized.setlists.length) {
    const getSl = adapters.loadSetlists || (() => loadSetlists());
    const setSl = adapters.persistSetlists || ((list) => persistSetlists(list));
    const existing = getSl();
    const byId = new Map(existing.map((s) => [s.id, s]));
    for (const sl of normalized.setlists) {
      if (sl?.id) {
        byId.set(sl.id, sl);
        imported.setlists += 1;
      }
    }
    setSl(Array.from(byId.values()).slice(0, 40));
  }

  // 2. Snapshots (merge por ID preservando existentes)
  if (Array.isArray(normalized.snapshots) && normalized.snapshots.length) {
    const getSn = adapters.loadSnapshots || (() => loadSnapshots());
    const setSn = adapters.persistSnapshots || ((list) => persistSnapshots(list));
    const existing = getSn();
    const byId = new Map(existing.map((s) => [s.id, s]));
    for (const sn of normalized.snapshots) {
      if (sn?.id) {
        byId.set(sn.id, sn);
        imported.snapshots += 1;
      }
    }
    setSn(Array.from(byId.values()).slice(0, 40));
  }

  // 3. Afinações customizadas
  if (Array.isArray(normalized.customTunings) && normalized.customTunings.length) {
    if (adapters.importTunings) {
      imported.customTunings = adapters.importTunings(normalized.customTunings);
    } else {
      imported.customTunings = importCustomTuningsJson(JSON.stringify({ tunings: normalized.customTunings }));
    }
  }

  // 4. Maqamat customizados do Lab Modal
  if (Array.isArray(normalized.customMaqamat) && normalized.customMaqamat.length) {
    const saveMq = adapters.saveMaqam || ((spec) => saveCustomMaqamSpec(spec));
    for (const mq of normalized.customMaqamat) {
      try {
        saveMq(mq);
        imported.customMaqamat += 1;
      } catch {
        // ignora spec incompatível
      }
    }
  }

  // 5. Motivos / Peças salvos
  if (Array.isArray(normalized.savedMotifs) && normalized.savedMotifs.length) {
    const saveMf = adapters.saveMotif || ((motif) => saveMotifRecord(motif));
    for (const mf of normalized.savedMotifs) {
      try {
        saveMf(mf);
        imported.savedMotifs += 1;
      } catch {
        // ignora motivo incompatível
      }
    }
  }

  imported.total =
    imported.setlists +
    imported.customTunings +
    imported.customMaqamat +
    imported.savedMotifs +
    imported.snapshots;

  return imported;
}
