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

import { SAYRPACK_SCHEMA as CORE_SAYRPACK_SCHEMA, LEGACY_OUDPACK_SCHEMA } from "./sayrpackCodec.js";
export const OUDPACK_SCHEMA = LEGACY_OUDPACK_SCHEMA;
export const SAYRPACK_SCHEMA = CORE_SAYRPACK_SCHEMA;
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

  const assignment = sanitizeOudAssignment(parsed.assignment);
  const studentReport = sanitizeOudStudentReport(parsed.studentReport);
  const kind = sanitizeTextField(parsed.kind || "", 32) || null;

  return {
    ok: true,
    kind,
    meta,
    counts,
    assignment,
    studentReport,
    session: parsed.session && typeof parsed.session === "object" ? parsed.session : null,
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

/**
 * Sanitiza uma tarefa pedagógica (Professor -> Aluno) em sayrpack/v1.
 * @param {any} raw
 */
export function sanitizeOudAssignment(raw) {
  if (!raw || typeof raw !== "object") return null;
  const title = sanitizeTextField(raw.title || "", 80);
  if (!title) return null;
  const checklist = Array.isArray(raw.checklist)
    ? raw.checklist.map((item) => sanitizeTextField(item, 96)).filter(Boolean).slice(0, 6)
    : [];
  return {
    id: sanitizeTextField(raw.id || ("asg_" + Date.now().toString(36)), 40),
    title,
    teacher: sanitizeTextField(raw.teacher || "", 60),
    lessonId: sanitizeTextField(raw.lessonId || "", 48),
    instructions: sanitizeTextField(raw.instructions || "", 360),
    targetBpm: Math.max(40, Math.min(220, Math.round(Number(raw.targetBpm) || 90))),
    targetMinutes: Math.max(3, Math.min(120, Math.round(Number(raw.targetMinutes) || 15))),
    mode: raw.mode === "JINS" || raw.mode === "SCALE" ? raw.mode : "MAQAM",
    entityId: sanitizeTextField(String(raw.entityId || raw.scaleId || "rast").replace(/^maqam_/, ""), 48),
    rootQ: Number.isFinite(Number(raw.rootQ)) ? (((Math.trunc(Number(raw.rootQ)) % 24) + 24) % 24) : 0,
    tuningId: sanitizeTextField(raw.tuningId || "", 48),
    iqaId: sanitizeTextField(raw.iqaId || "", 48),
    checklist: checklist.length ? checklist : ["Afinação e tônica (Qarar)", "Execução limpa no BPM alvo", "Cadência final (Qafla)"],
    createdAt: sanitizeTextField(raw.createdAt || new Date().toISOString(), 40)
  };
}

/**
 * Sanitiza um relatório de prática do aluno (Aluno -> Professor) em sayrpack/v1.
 * @param {any} raw
 */
export function sanitizeOudStudentReport(raw) {
  if (!raw || typeof raw !== "object") return null;
  const totalSteps = Math.max(0, Math.min(20, Math.trunc(Number(raw.totalSteps) || 0)));
  const completedSteps = Math.max(0, Math.min(totalSteps || 20, Math.trunc(Number(raw.completedSteps) || 0)));
  const fallbackPct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
  const scorePct = Math.max(0, Math.min(100, Math.round(Number.isFinite(Number(raw.scorePct)) ? Number(raw.scorePct) : fallbackPct)));
  return {
    assignmentId: sanitizeTextField(raw.assignmentId || "", 48),
    assignmentTitle: sanitizeTextField(raw.assignmentTitle || "Tarefa", 80),
    studentName: sanitizeTextField(raw.studentName || "Aluno", 60),
    teacher: sanitizeTextField(raw.teacher || "", 60),
    completedSteps,
    totalSteps,
    checkedItems: Array.isArray(raw.checkedItems)
      ? raw.checkedItems.map((x) => sanitizeTextField(x, 96)).filter(Boolean).slice(0, 12)
      : [],
    scorePct,
    practicedMinutes: Math.max(0, Math.min(360, Math.round(Number(raw.practicedMinutes) || 0))),
    achievedBpm: Math.max(0, Math.min(260, Math.round(Number(raw.achievedBpm) || 0))),
    notes: sanitizeTextField(raw.notes || "", 360),
    submittedAt: sanitizeTextField(raw.submittedAt || new Date().toISOString(), 40)
  };
}

/**
 * Constrói um pacote .sayrpack de Tarefa do Professor (interoperável com FretLab e Melograph).
 * @param {any} state
 * @param {any} formMeta
 */
export function buildTeacherAssignmentSayrpack(state = {}, formMeta = {}) {
  const entityId = sanitizeTextField(String(state.entityId || state.maqamId || "rast"), 48);
  const assignment = sanitizeOudAssignment({
    ...formMeta,
    title: formMeta.title || ("Estudo · " + entityId),
    mode: state.mode || "MAQAM",
    entityId,
    rootQ: Number.isFinite(Number(state.rootQ)) ? Number(state.rootQ) : 0,
    tuningId: state.tuningId || "",
    iqaId: state.iqaId || ""
  });
  const base = buildSayrpackPayload({
    title: assignment?.title || "Tarefa Oud",
    author: assignment?.teacher || "",
    description: assignment?.instructions || ""
  });
  return {
    ...base,
    app: "oud-visualizer",
    kind: "teacher-assignment",
    session: {
      mode: assignment?.mode || "MAQAM",
      entityId: assignment?.entityId || "rast",
      rootQ: assignment?.rootQ || 0,
      bpm: assignment?.targetBpm || 90,
      tuningId: assignment?.tuningId || ""
    },
    assignment
  };
}

/**
 * Constrói um pacote .sayrpack de Relatório do Aluno (Aluno -> Professor).
 * @param {any} state
 * @param {any} assignment
 * @param {any} reportMeta
 */
export function buildStudentReportSayrpack(state = {}, assignment = null, reportMeta = {}) {
  const cleanAsg = sanitizeOudAssignment(assignment);
  const checklist = cleanAsg?.checklist || [];
  const checkedIndices = Array.isArray(reportMeta.checkedIndices) ? reportMeta.checkedIndices : [];
  const checkedItems = checkedIndices
    .map((idx) => checklist[idx])
    .filter((s) => typeof s === "string" && s.trim());
  const studentReport = sanitizeOudStudentReport({
    assignmentId: cleanAsg?.id || "",
    assignmentTitle: cleanAsg?.title || reportMeta.assignmentTitle || "Sessão Oud",
    studentName: reportMeta.studentName || "Aluno",
    teacher: cleanAsg?.teacher || "",
    completedSteps: checkedItems.length,
    totalSteps: checklist.length,
    checkedItems,
    scorePct: checklist.length ? Math.round((checkedItems.length / checklist.length) * 100) : 100,
    practicedMinutes: reportMeta.practicedMinutes ?? cleanAsg?.targetMinutes ?? 15,
    achievedBpm: reportMeta.achievedBpm ?? Number(state.bpm) ?? cleanAsg?.targetBpm ?? 90,
    notes: reportMeta.notes || "",
    submittedAt: new Date().toISOString()
  });
  const base = buildSayrpackPayload({
    title: "Relatório · " + (studentReport?.studentName || "Aluno"),
    author: studentReport?.studentName || "",
    description: studentReport?.notes || ""
  });
  return {
    ...base,
    app: "oud-visualizer",
    kind: "student-report",
    session: {
      mode: state.mode || cleanAsg?.mode || "MAQAM",
      entityId: String(state.entityId || cleanAsg?.entityId || "rast"),
      rootQ: Number.isFinite(Number(state.rootQ)) ? Number(state.rootQ) : (cleanAsg?.rootQ || 0),
      bpm: Number(state.bpm) || cleanAsg?.targetBpm || 90
    },
    assignment: cleanAsg,
    studentReport
  };
}
