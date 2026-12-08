#!/usr/bin/env node
import { pathToFileURL } from "node:url";
/**
 * App Oud Visualizer — Validador Pré-Commit (estilo String Atlas)
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
let failures = 0;

function ok(msg) {
  console.log(`  ✓ ${msg}`);
}

function fail(msg) {
  console.error(`  ✕ ${msg}`);
  failures += 1;
}

function walkJsFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkJsFiles(full, acc);
    } else if (entry.isFile() && (entry.name.endsWith(".js") || entry.name.endsWith(".mjs"))) {
      acc.push(full);
    }
  }
  return acc;
}

console.log("\n=== 1. Verificação de Sintaxe (node --check) ===");
const jsFiles = [
  ...walkJsFiles(path.join(ROOT, "js")),
  ...(fs.existsSync(path.join(ROOT, "sw.js")) ? [path.join(ROOT, "sw.js")] : [])
];

for (const file of jsFiles) {
  const rel = path.relative(ROOT, file);
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
    ok(rel);
  } catch (err) {
    fail(`${rel} — erro de sintaxe: ${err.stderr?.toString().trim() || err.message}`);
  }
}

console.log("\n=== 2. Verificação de Imports ESM Relativos ===");
const importRegex = /(?:import|export)\s+(?:[\s\S]*?\s+from\s+)?["'](\.[^"']+)["']/g;
for (const file of jsFiles) {
  const rel = path.relative(ROOT, file);
  const src = fs.readFileSync(file, "utf8");
  let match;
  let missingInFile = 0;
  while ((match = importRegex.exec(src)) !== null) {
    const target = path.resolve(path.dirname(file), match[1]);
    if (!fs.existsSync(target)) {
      fail(`${rel} importa caminho inexistente: ${match[1]}`);
      missingInFile += 1;
    }
  }
  if (missingInFile === 0) ok(`${rel} (imports OK)`);
}

console.log("\n=== 3. Conferência de CORE_ASSETS no sw.js ===");
const swPath = path.join(ROOT, "sw.js");
if (fs.existsSync(swPath)) {
  const swSrc = fs.readFileSync(swPath, "utf8");
  const cacheMatch = swSrc.match(/CACHE_NAME\s*=\s*["']([^"']+)["']/);
  if (cacheMatch) {
    ok(`CACHE_NAME = ${cacheMatch[1]}`);
  } else {
    fail("CACHE_NAME não encontrado em sw.js");
  }

  const assetsBlock = swSrc.match(/CORE_ASSETS\s*=\s*\[([\s\S]*?)\]/);
  if (!assetsBlock) {
    fail("CORE_ASSETS não encontrado em sw.js");
  } else {
    const assetMatches = [...assetsBlock[1].matchAll(/["'](\.\/[^"']*)["']/g)].map((m) => m[1]);
    let missingAssets = 0;
    for (const asset of assetMatches) {
      if (asset === "./") continue;
      const diskPath = path.join(ROOT, asset.slice(2));
      if (!fs.existsSync(diskPath)) {
        fail(`Asset ausente no disco listado no sw.js: ${asset}`);
        missingAssets += 1;
      }
    }
    if (missingAssets === 0) {
      ok(`${assetMatches.length} assets em CORE_ASSETS verificados no disco`);
    }
    const assetSet = new Set(assetMatches.filter((a) => a !== "./").map((a) => a.slice(2)));
    const cssFilesOnDisk = fs.existsSync(path.join(ROOT, "styles"))
      ? fs.readdirSync(path.join(ROOT, "styles")).filter((f) => f.endsWith(".css")).map((f) => `styles/${f}`)
      : [];
    const jsFilesOnDisk = walkJsFiles(path.join(ROOT, "js"))
      .filter((f) => f.endsWith(".js"))
      .map((f) => path.relative(ROOT, f).replace(/\\/g, "/"));
    const unlistedAssets = [...jsFilesOnDisk, ...cssFilesOnDisk].filter((rel) => !assetSet.has(rel));
    if (unlistedAssets.length > 0) {
      fail(`Arquivos fora do CORE_ASSETS no sw.js (risco offline): ${unlistedAssets.join(", ")}`);
    } else {
      ok(`Cobertura offline 100%: todos os ${jsFilesOnDisk.length} módulos JS e ${cssFilesOnDisk.length} folhas CSS listados no sw.js`);
    }
  }
} else {
  fail("sw.js não encontrado na raiz");
}

console.log("\n=== 4. Testes Funcionais dos Novos Módulos (Bloco A / B / C) ===");
async function runUnitChecks() {
  const stabilizerPath = path.join(ROOT, "js/core/pitchStabilizer.js");
  if (fs.existsSync(stabilizerPath)) {
    const mod = await import(`file://${stabilizerPath}`);
    if (mod.clampA4Hz(432) !== 432 || mod.clampA4Hz(500) !== 446 || mod.clampA4Hz(300) !== 415) {
      fail("clampA4Hz fora dos limites 415–446 Hz");
    } else {
      ok("clampA4Hz (415–446 Hz) OK");
    }

    const strobeLocked = mod.computeStrobeTelemetry(3.2);
    const strobeDrift = mod.computeStrobeTelemetry(-18);
    if (!strobeLocked.locked || strobeDrift.locked || strobeDrift.driftDirection !== -1) {
      fail("computeStrobeTelemetry falhou na trava ±4¢");
    } else {
      ok("computeStrobeTelemetry (±4¢) OK");
    }

    const stab = new mod.PitchStabilizer();
    const f1 = stab.stabilizeFrequency(65.4);
    const f2 = stab.stabilizeFrequency(65.5);
    const fJump = stab.stabilizeFrequency(196.0);
    if (Math.abs(fJump - 196.0) > 1.0 || f1 <= 0 || f2 <= 0) {
      fail("PitchStabilizer não respondeu corretamente ao snap > 70¢");
    } else {
      ok("PitchStabilizer (mediana graves + snap > 70¢) OK");
    }
  }

  const clarityPath = path.join(ROOT, "js/core/neckClarity.js");
  if (fs.existsSync(clarityPath)) {
    const mod = await import(`file://${clarityPath}`);
    const t1 = mod.computeJewelVisualTier({ isRoot: true, clarityMode: "POSITION", inBox: true });
    const t2 = mod.computeJewelVisualTier({ isMicrotone: true, clarityMode: "POSITION", inBox: true });
    const t3 = mod.computeJewelVisualTier({ clarityMode: "POSITION", inBox: true });
    const ghost = mod.computeJewelVisualTier({ clarityMode: "POSITION", inBox: false });
    if (!(t1.radius > t2.radius && t2.radius > t3.radius && t3.ringOnly && ghost.isGhost)) {
      fail("Hierarquia de 3 camadas em neckClarity.js inconsistente");
    } else {
      ok("neckClarity.js (4 modos + hierarquia em 3 camadas) OK");
    }
  }

  const customPath = path.join(ROOT, "js/core/customTunings.js");
  if (fs.existsSync(customPath)) {
    const mod = await import(`file://${customPath}`);
    const norm = mod.normalizeCustomTuning({
      name: "Teste Sírio",
      courses: [
        { course: 1, open_q: 96 },
        { course: 2, open_q: 82 },
        { course: 3, open_q: 68 },
        { course: 4, open_q: 54 },
        { course: 5, open_q: 44 },
        { course: 6, open_q: 34 }
      ]
    });
    if (!norm || norm.courses.length !== 6 || !norm.isCustom) {
      fail("normalizeCustomTuning falhou na validação de 6 ordens");
    } else {
      ok("customTunings.js (6 ordens 24-TET) OK");
    }
  }
}

async function runCoreAndCurriculumTests() {
  console.log("\n=== 5. Testes Unitários Core & Integridade Curricular ===");

  const { DB } = await import(`file://${path.join(ROOT, "js/core/database.js")}`);
  const { getDefaultState, encodeStateToken, decodeStateToken } = await import(`file://${path.join(ROOT, "js/core/urlState.js")}`);
  const { getActiveStructure, getPhysicalX, getQFromPhysicalX, applyZahfaMagneticSnap, getPositionBounds } =
    await import(`file://${path.join(ROOT, "js/core/modalEngine.js")}`);
  const { clampInt, applyStatePatch } =
    await import(`file://${path.join(ROOT, "js/core/stateTransitions.js")}`);
  const { normalizeStudyKey, normalizeDeckTab, resolveStudyTuningId, resolveStudyEntityId, resolveStudyIqaId } =
    await import(`file://${path.join(ROOT, "js/core/studyResolver.js")}`);
  const { computeLessonReviewInfo, getDueReviews } =
    await import(`file://${path.join(ROOT, "js/core/spacedReview.js")}`);
  const { formatBytes, createFrameBudgetTracker } =
    await import(`file://${path.join(ROOT, "js/core/diagnostics.js")}`);
  const { getAllStudyLessons } =
    await import(`file://${path.join(ROOT, "js/core/studyGuide.js")}`);
  const { STUDY_DOSSIERS } =
    await import(`file://${path.join(ROOT, "js/core/studyDossiers.js")}`);

  // 5.1 modalEngine.js
  const baseState = getDefaultState();
  const rastStruct = getActiveStructure({ ...baseState, mode: "MAQAM", entityId: "maqam_rast", rootQ: 0 });
  const x0 = getPhysicalX(0, 100, 600, false);
  const x12 = getPhysicalX(12, 100, 600, false);
  const qBack = getQFromPhysicalX(x12, 100, 600, false);
  const snapHit = applyZahfaMagneticSnap(7.18, 0, [0, 4, 7, 10, 14, 18, 21, 24], 0, 0.72);
  const snapMiss = applyZahfaMagneticSnap(5.5, 0, [0, 4, 7, 10, 14, 18, 21, 24], 0, 0.72);
  if (!snapHit.snapped || Math.abs(snapHit.q - 7) >= 0.12 || snapMiss.snapped) {
    fail(`applyZahfaMagneticSnap inesperado: hit=${JSON.stringify(snapHit)}, miss=${JSON.stringify(snapMiss)}`);
  }
  if (Math.abs(qBack - 12) > 0.001) {
    fail(`getQFromPhysicalX impreciso: esperado 12, obtido ${qBack}`);
  }
  const tok = encodeStateToken({ ...getDefaultState(), entityId: "maqam_hijaz", rootQ: 4 });
  const dec = decodeStateToken(tok);
  if (!tok || tok.includes("maqam_hijaz") || dec?.i !== "maqam_hijaz" || dec?.r !== 4) {
    fail("Codec opaco de URL (#s=...) falhou no round-trip");
  }
  const bounds = getPositionBounds("OPEN_FIRST_POS", 2);
  if (!rastStruct?.intervals?.includes(7) || x0 !== 68 || !(x12 > 100) || bounds?.startQ !== 0 || bounds?.endQ !== 8) {
    fail("modalEngine.js falhou na validação de Maqam Rast (3-), geometria física ou limites de posição");
    const { PEGBOX_STYLES, createOctagramStarPath } = await import(`file://${path.join(ROOT, "js/ui/pegboxRenderer.js")}`);
    const { isRecentZahfaDrag } = await import(`file://${path.join(ROOT, "js/ui/zahfaController.js")}`);
    const profiles = new Set(["damascus", "cairo", "istanbul"].map((k) => PEGBOX_STYLES[k]?.banjakProfile));
    const pegProfiles = new Set(["damascus", "cairo", "istanbul"].map((k) => PEGBOX_STYLES[k]?.pegProfile));
    if (profiles.size !== 3 || pegProfiles.size !== 3 || createOctagramStarPath(0, 0, 10, 5).split(" ").length !== 16 || typeof isRecentZahfaDrag !== "function") {
      fail("Modularização Etapa 2 (pegboxRenderer.js / zahfaController.js) inconsistente");
    }
    fail("Etapa 2: pegboxRenderer.js (3 escolas de Banjak/Cravelhas) & zahfaController.js OK");
    const { buildGuidedGhostTrack, computeMelographDiagnosis } = await import(`file://${path.join(ROOT, "js/ui/melographView.js")}`);
    const { PITCH_CLASSES_24 } = await import(`file://${path.join(ROOT, "js/core/database.js")}`);
    const rastStruct = getActiveStructure({ ...getDefaultState(), mode: "MAQAM", entityId: "maqam_rast", rootQ: 0 });
    const ghost = buildGuidedGhostTrack(rastStruct, PITCH_CLASSES_24, 0);
    const diag = computeMelographDiagnosis(
      [
        [0, { count: 4, sumCents: 4, inTuneCount: 4, label: "C", micro: false }],
        [7, { count: 5, sumCents: 65, inTuneCount: 1, label: "E-", micro: true }],
        [18, { count: 3, sumCents: -36, inTuneCount: 0, label: "A", micro: false }]
      ],
      rastStruct,
      PITCH_CLASSES_24
    );
    if (ghost.steps.length < 4 || !diag.hasData || diag.worstDegree?.label !== "E-" || diag.worstDegree?.status !== "SHARP" || diag.microAvgAbsCents !== 13 || diag.upperAvgAbsCents !== 12) {
      fail(`Etapa 3 (Melógrafo Guiado) falhou: ghost=${ghost.steps.length}, diag=${JSON.stringify(diag)}`);
    }
    fail("Etapa 3: Melógrafo Guiado (trilho Sayr + diagnóstico por Grau & Jins) OK");
  } else {
    ok("modalEngine.js (Maqam Rast 24-TET, geometria física e limites de posição) OK");
  }

  // 5.2 stateTransitions.js
  const clamped = clampInt("999", 96, 50, 175);
  const patched = applyStatePatch(
    { ...baseState, mode: "MAQAM", shapeMode: "FULL_NECK", sayrPhraseIndex: 2, cadenceStepIndex: 3 },
    { mode: "CHORD", bpm: 300 }
  );
  if (clamped !== 175 || patched.mode !== "CHORD" || patched.shapeMode !== "OPEN_FIRST_POS" || patched.sayrPhraseIndex !== 0 || patched.cadenceStepIndex !== 0) {
    fail("stateTransitions.js falhou em clampInt / applyStatePatch");
  } else {
    ok("stateTransitions.js (clampInt e invariantes de modo/posição/cadência) OK");
  }

  // 5.3 studyResolver.js
  const nk = normalizeStudyKey("Maqām Bayātī");
  const tab = normalizeDeckTab("guide");
  const tId = resolveStudyTuningId(DB, "syrian_arabic_c_c", ["syrian"]);
  const eId = resolveStudyEntityId(DB, "MAQAM", "maqam_hijaz", ["hijaz"]);
  const iId = resolveStudyIqaId(DB, "iqa_maqsum", "maqsum", null);
  if (nk !== "maqam bayati" || tab !== "study" || !tId || !eId || !iId) {
    fail("studyResolver.js falhou na normalização/resolução de catálogo");
  } else {
    ok("studyResolver.js (normalização, tabs, afinação, entidade e Iqa') OK");
  }

  // 5.4 spacedReview.js
  const now = 1_700_000_000_000;
  const stats = {
    les_old: { sessions: 2, lastPracticedAt: now - 6 * 86400000, bestAvgCents: 6.2 },
    les_fresh: { sessions: 1, lastPracticedAt: now - 1 * 86400000, bestAvgCents: 9.0 }
  };
  const mastery = { les_old: "PRACTICING", les_fresh: "PRACTICING" };
  const due = getDueReviews([{ id: "les_old" }, { id: "les_fresh" }], stats, mastery, new Set(), now);
  const oldInfo = computeLessonReviewInfo("les_old", stats, mastery, new Set(), now);
  if (due.length !== 1 || due[0].lesson.id !== "les_old" || !oldInfo.isDue) {
    fail("spacedReview.js falhou no cálculo de lições vencidas");
  } else {
    ok("spacedReview.js (intervalos de revisão e fila ordenada) OK");
  }

  // 5.5 diagnostics.js
  const tracker = createFrameBudgetTracker(10);
  tracker.recordFrame(4.0);
  tracker.recordFrame(20.0);
  const fStats = tracker.getStats();
  if (formatBytes(2048) !== "2.0 KB" || fStats.avgMs !== 12 || fStats.maxMs !== 20 || fStats.overBudgetTotal !== 1) {
    fail("diagnostics.js falhou em formatBytes / createFrameBudgetTracker");
  } else {
    ok("diagnostics.js (formatBytes e FrameBudgetTracker) OK");
  }

  // 5.5c dulabRepertoire.js (Catálogo Dulab, timeline Risha e codec #mot)
  const { getDulabList, computeDulabTimeline, encodeMotifParam, decodeMotifParam } =
    await import(`file://${path.join(ROOT, "js/core/dulabRepertoire.js")}`);
  const dulabs = getDulabList();
  const tl = computeDulabTimeline(dulabs[0], { bpm: 90, speed: 0.5, a4Hz: 440 });
  const encMot = encodeMotifParam([
    { absQ: 24, beats: 1, risha: "↓" },
    { absQ: 31, beats: 0.5, risha: "↑" },
    { absQ: 38, beats: 2, risha: "↓" }
  ]);
  const decMot = decodeMotifParam(encMot);
  if (dulabs.length < 6 || !tl.events.length || tl.totalMs <= 0 || decMot.length !== 3 || decMot[1].risha !== "↑" || decMot[1].beats !== 0.5) {
    fail("dulabRepertoire.js falhou no catálogo, timeline ou codec #mot");
  } else {
    ok(`dulabRepertoire.js (${dulabs.length} Dulabs c/ Risha ↓/↑ e codec #mot) OK`);
  }

  // 5.5d midiExporter.js (SMF 24-TET Pitch Bend) & Melograph CSV
  const { absQToMidiAndBend, buildMicrotonalMidiBytes } =
    await import(`file://${path.join(ROOT, "js/core/midiExporter.js")}`);
  const { formatMelographCsv } =
    await import(`file://${path.join(ROOT, "js/ui/melographView.js")}`);
  const qTone = absQToMidiAndBend(25, 0);
  const midiBytes = buildMicrotonalMidiBytes([{ absQ: 24, beats: 1 }, { absQ: 31, beats: 1, centsDev: -8 }], { bpm: 96 });
  const hdr = String.fromCharCode(midiBytes[0], midiBytes[1], midiBytes[2], midiBytes[3]);
  const csvOut = formatMelographCsv([{ ts: 1000, pcq: 7, label: "E-", cents: -4.2, status: "IN_TUNE", freqHz: 160.1 }]);
  if (
    hdr !== "MThd" ||
    midiBytes.length < 40 ||
    Math.abs(qTone.pitchBend14 - 8192) < 1500 ||
    !csvOut.includes("E-,7,160.10,-4.2,IN_TUNE")
  ) {
    fail("midiExporter.js ou formatMelographCsv falhou na geração binária/CSV");
  } else {
    ok("midiExporter.js (SMF MThd + Pitch Bend 24-TET) & Melograph CSV OK");
  }

  // 5.5e scalaTuning.js (53-TET Otomano, Parser .scl) & Catálogo Expandido
  const { parseScalaScl, SAMPLE_SCALA_TEXT, getTemperamentOffsetForRelQ, applyTemperamentToCentsMap } =
    await import(`file://${path.join(ROOT, "js/core/scalaTuning.js")}`);
  const parsedScl = parseScalaScl(SAMPLE_SCALA_TEXT);
  const segah53 = getTemperamentOffsetForRelQ(7, "ottoman_53tet");
  const fifth53 = getTemperamentOffsetForRelQ(14, "ottoman_53tet");
  const sclMap = applyTemperamentToCentsMap({}, [0, 4, 7, 10, 14], "custom_scl", parsedScl);
  if (DB.maqamat.length < 18 || DB.iqaat.length < 14 || !parsedScl || parsedScl.noteCount !== 7 || !(segah53 > 25 && segah53 < 45) || !(fifth53 > 1 && fifth53 < 3) || typeof sclMap[7] !== "number") {
    fail("scalaTuning.js (53-TET / .scl) ou catálogo expandido falhou");
  } else {
    ok(`scalaTuning.js (53-TET komas + Parser .scl) & Catálogo (${DB.maqamat.length} Maqamat, ${DB.iqaat.length} Iqa'at) OK`);
  }

  // 5.5f studioProfiles.js (Planos declarativos dos 4 Perfis de Estúdio)
  const { resolveStudioProfilePlan, executeStudioWorkflowPreset } =
    await import(`file://${path.join(ROOT, "js/core/studioProfiles.js")}`);
  const tuningPlan = resolveStudioProfilePlan("TUNING");
  const taqsimPlan = resolveStudioProfilePlan("TAQSIM");
  let zenTriggered = false;
  const ranZen = executeStudioWorkflowPreset("ZEN", { toggleZenMode: (v) => { zenTriggered = v; } });
  if (
    tuningPlan?.liveTunerMode !== "TUNER_6" ||
    taqsimPlan?.deckTab !== "theory" ||
    !ranZen ||
    !zenTriggered ||
    resolveStudioProfilePlan("INVALIDO") !== null
  ) {
    fail("studioProfiles.js falhou na resolução ou execução dos perfis");
  } else {
    ok("studioProfiles.js (4 Perfis de Estúdio declarativos) OK");
  }

  // 5.5g rhythmTransport.js (Tap Tempo, Speed Trainer & Mixer)
  const { computeTapTempoFromTaps, computeSpeedTrainerBpm, clampGainLevel } =
    await import(`file://${path.join(ROOT, "js/core/rhythmTransport.js")}`);
  const tapRes = computeTapTempoFromTaps([1000, 1600, 2200]); // 600 ms por pulso = 100 BPM
  const stBpm = computeSpeedTrainerBpm({ enabled: true, startBpm: 80, targetBpm: 110, stepBpm: 5, cyclesPerStep: 2, completedCycles: 4 });
  if (tapRes.bpm !== 100 || stBpm !== 90 || clampGainLevel(2.5, 1) !== 1.5) {
    fail("rhythmTransport.js falhou no Tap Tempo, Speed Trainer ou clampGainLevel");
  } else {
    ok("rhythmTransport.js (Tap Tempo, Speed Trainer & Mixer) OK");

  // 5.14 Onda 3 (v4.9.0): Humanização de Iqa'at, Mixer Room e ThemePickerController
  {
    const rt = await import(new URL("../js/core/rhythmTransport.js", import.meta.url).href);
    const dum = rt.computeHumanizedIqaStep(0, "DUM");
    const tak = rt.computeHumanizedIqaStep(1, "TAK");
    const kah = rt.computeHumanizedIqaStep(2, "KAH");
    const rest = rt.computeHumanizedIqaStep(3, "REST");
    if (
      Math.abs(dum.offsetMs) > 10 || Math.abs(tak.offsetMs) > 10 || Math.abs(kah.offsetMs) > 10 ||
      rest.offsetMs !== 0 || dum.accentLabel !== "strong" || tak.accentLabel !== "medium" ||
      typeof rt.DEFAULT_MIXER_LEVELS?.room !== "number"
    ) {
      fail("rhythmTransport.js (Onda 3): humanização ou canal room fora dos invariantes");
    } else {
      ok("Onda 3 (v4.9.0): humanização Iqa' (<= ±10 ms), canal Room e themePickerController.js OK");

  // 5.15 Onda 4 (v5.0.0): Manual Bilíngue, Busca, Docs Markdown & Cartões Imprimíveis
  {
    const mc = await import(new URL("../js/core/manualContent.js", import.meta.url).href);
    const mm = await import(new URL("../js/ui/manualModalView.js", import.meta.url).href);
    const dbMod = await import(new URL("../js/core/database.js", import.meta.url).href);
    const hitsPt = mc.searchManualChapters("pt", "Linha DI");
    const hitsEn = mc.searchManualChapters("en", "MusicXML");
    const sheetTunings = mm.buildReferenceSheetHtml("tunings", { lang: "pt", DB: dbMod.DB });
    const sheetMaq = mm.buildReferenceSheetHtml("maqamat", { lang: "en", DB: dbMod.DB });
    const hasPtDoc = fs.existsSync(path.join(ROOT, "docs/MANUAL_PT.md"));
    const hasEnDoc = fs.existsSync(path.join(ROOT, "docs/MANUAL_EN.md"));
    if (
      !Array.isArray(mc.MANUAL_CHAPTERS) || mc.MANUAL_CHAPTERS.length < 8 ||
      hitsPt.length < 1 || hitsEn.length < 1 ||
      !sheetTunings.html.includes("<table") || !sheetMaq.html.includes("Rast") ||
      /on[a-z]+\s*=/i.test(sheetTunings.html + sheetMaq.html) ||
      !hasPtDoc || !hasEnDoc
    ) {
      fail("Onda 4 (v5.0.0): manual bilíngue, busca, docs/MANUAL_*.md ou pranchas imprimíveis inválidos");
    } else {
      ok(`Onda 4 (v5.0.0): Manual Bilíngue (${mc.MANUAL_CHAPTERS.length} cap.), docs/MANUAL_PT/EN.md e pranchas imprimíveis CSP-safe OK`);
    }
  }

    }
    const tp = await import(new URL("../js/ui/themePickerController.js", import.meta.url).href);
    if (typeof tp.createThemePickerController !== "function") {
      fail("js/ui/themePickerController.js não exporta createThemePickerController");
    }
  }

  }

  // 5.5h studyCoachView.js (Checkpoints acústicos YIN)
  const { buildLessonAcousticCheckpoints } =
    await import(`file://${path.join(ROOT, "js/ui/studyCoachView.js")}`);
  const cps = buildLessonAcousticCheckpoints({ id: "les_01" }, { intervals: [0, 4, 7, 10, 14], degrees: ["1", "2", "3-", "4", "5"], ghammazOffsets: [14] }, 4);
  if (!Array.isArray(cps) || cps.length < 3 || cps[0].targetPcq !== 4) {
    fail("buildLessonAcousticCheckpoints falhou ao gerar metas da lição");
  } else {
    ok("studyCoachView.js (Checkpoints acústicos YIN por lição) OK");
  }

  // 5.5i musicXmlExporter.js (24-TET <alter> ±0.5) & Repertório Clássico
  const { absQToMusicXmlPitch, buildMicrotonalMusicXml } =
    await import(`file://${path.join(ROOT, "js/core/musicXmlExporter.js")}`);
  const { CLASSICAL_REPERTOIRE_PIECES } =
    await import(`file://${path.join(ROOT, "js/core/dulabRepertoire.js")}`);
  const qPitch = absQToMusicXmlPitch(27, 0); // 2- (3 quartos acima de C3) -> alter -0.5
  const xmlDoc = buildMicrotonalMusicXml([{ absQ: 24, beats: 0.5 }, { absQ: 27, beats: 1.5 }, { absQ: 30, beats: 2 }, { absQ: 34, beats: 1 }], { title: "Test", bpm: 100 });
  if (Math.abs(qPitch.alter) !== 0.5 || !xmlDoc.includes("<type>eighth</type>") || !xmlDoc.includes("<dot/>") || !xmlDoc.includes('<measure number="2">') || !Array.isArray(CLASSICAL_REPERTOIRE_PIECES) || CLASSICAL_REPERTOIRE_PIECES.length < 3) {
    fail("musicXmlExporter.js ou CLASSICAL_REPERTOIRE_PIECES falhou na validação");
  } else {
    ok("musicXmlExporter.js (24-TET MusicXML <alter>) & Repertório Clássico OK");
  }

  // 5.5j themes.js & artisticFormRenderer.js (16 Temas × 16 Formas Artísticas · v5.10.0)
  const { STUDIO_THEMES, resolveStudioTheme } =
    await import(`file://${path.join(ROOT, "js/core/themes.js")}`);
  const { ARTISTIC_FORMS, resolveEffectiveArtisticForm } =
    await import(`file://${path.join(ROOT, "js/ui/artisticFormRenderer.js")}`);
  const darkCount = STUDIO_THEMES.filter((t) => t.mode === "dark").length;
  const lightCount = STUDIO_THEMES.filter((t) => t.mode === "light").length;
  const autoResOk =
    resolveEffectiveArtisticForm("auto", resolveStudioTheme("brasilia")) === "vanguarda" &&
    resolveEffectiveArtisticForm("auto", resolveStudioTheme("timbuktu")) === "african" &&
    resolveEffectiveArtisticForm("auto", resolveStudioTheme("ukiyoe")) === "ukiyoe" &&
    resolveEffectiveArtisticForm("auto", resolveStudioTheme("isfahan")) === "safavid" &&
    resolveEffectiveArtisticForm("auto", resolveStudioTheme("aleppo")) === "khatam" &&
    resolveEffectiveArtisticForm("auto", resolveStudioTheme("chiaroscuro")) === "baroque" &&
    resolveEffectiveArtisticForm("auto", resolveStudioTheme("fez")) === "zellij" &&
    resolveEffectiveArtisticForm("auto", resolveStudioTheme("tezhip")) === "tezhip" &&
    resolveEffectiveArtisticForm("auto", resolveStudioTheme("kufic")) === "kufic" &&
    resolveEffectiveArtisticForm("artdeco", resolveStudioTheme("nahar")) === "artdeco";
  const mainCssCheck = fs.readFileSync(path.join(ROOT, "styles/main.css"), "utf8");
  const htmlCheck = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const noTradConflict =
    !mainCssCheck.includes("body[data-tradition=") &&
    !htmlCheck.includes('id="select-tradition"') &&
    htmlCheck.includes('id="select-timbre"');
  if (
    STUDIO_THEMES.length !== 16 ||
    darkCount !== 8 ||
    lightCount !== 8 ||
    ARTISTIC_FORMS.length !== 16 ||
    !autoResOk ||
    !noTradConflict
  ) {
    fail(`themes.js/artisticFormRenderer.js falhou (themes=${STUDIO_THEMES.length}, forms=${ARTISTIC_FORMS.length}, autoResOk=${autoResOk}, noTradConflict=${noTradConflict})`);
  } else {
    ok("themes.js & artisticFormRenderer.js (16 temas: 8 escuros + 8 claros × 16 formas artísticas + 0 conflito de tradição) OK");
  }

  // 5.5k chordBuilder.js & Dicionário Expandido (27 acordes)
  const { identifyBuiltChord, findCompatibleModesForChord } =
    await import(`file://${path.join(ROOT, "js/core/chordBuilder.js")}`);
  const rast7 = identifyBuiltChord([0, 7, 14, 21], "C");
  const compatRast = findCompatibleModesForChord([0, 7, 14, 21], DB);
  if ((DB.chords?.length || 0) < 25 || !rast7.isMicrotonal || !compatRast.some((m) => m.id === "maqam_rast")) {
    fail("chordBuilder.js ou DB.chords expandido falhou na validação");
  } else {
    ok(`chordBuilder.js (24-TET) & Dicionário de ${DB.chords.length} acordes OK`);
  }

  // 5.6 Integridade Referencial das 51 Lições & Dossiês
  const lessons = getAllStudyLessons();
  const seenIds = new Set();
  let refErrors = 0;
  for (const les of lessons) {
    if (!les.id || seenIds.has(les.id)) {
      fail(`ID de lição ausente ou duplicado: ${les.id}`);
      refErrors++;
      continue;
    }
    seenIds.add(les.id);
    if (!STUDY_DOSSIERS[les.id]) {
      fail(`Lição ${les.id} sem dossiê correspondente em STUDY_DOSSIERS`);
      refErrors++;
    }
    const p = les.preset || {};
    const entOk = resolveStudyEntityId(DB, p.mode, p.entityId, p.entityKeywords);
    if (!entOk) {
      fail(`Preset da lição ${les.id} não resolve entidade válida (${p.mode} / ${p.entityId})`);
      refErrors++;
    }
  }
  if (refErrors === 0) {
    ok(`Integridade curricular: ${lessons.length} lições únicas, ${lessons.length} dossiês e presets resolvidos OK`);
  }

  // 5.7 Auditoria de i18n (100% DB_EN / GLOSSARY_EN) e Referências de Glossário
  const { DB_EN, GLOSSARY_EN } = await import(`file://${path.join(ROOT, "js/core/i18n.js")}`);
  const { GLOSSARY_ENTRIES } = await import(`file://${path.join(ROOT, "js/core/glossary.js")}`);
  let i18nErrors = 0;
  for (const cat of ["maqamat", "ajnas", "scales", "chords", "iqaat"]) {
    const missing = (DB[cat] || []).filter((x) => !DB_EN[x.id]).map((x) => x.id);
    if (missing.length) {
      fail(`DB.${cat} sem tradução em DB_EN: ${missing.join(", ")}`);
      i18nErrors++;
    }
  }
  const glossIds = new Set((GLOSSARY_ENTRIES || []).map((g) => g.id));
  const missingGlossEn = (GLOSSARY_ENTRIES || []).filter((g) => !GLOSSARY_EN[g.id]).map((g) => g.id);
  if (missingGlossEn.length) {
    fail(`GLOSSARY_ENTRIES sem tradução em GLOSSARY_EN: ${missingGlossEn.join(", ")}`);
    i18nErrors++;
  }
  const invalidLessonTerms = [...new Set(lessons.map((l) => l.glossaryTerm).filter((t) => t && !glossIds.has(t)))];
  if (invalidLessonTerms.length) {
    fail(`Lições com glossaryTerm inexistente em glossary.js: ${invalidLessonTerms.join(", ")}`);
    i18nErrors++;
  }
  if (i18nErrors === 0) {
    ok(`Auditoria i18n & Glossário: 100% DB_EN, ${glossIds.size} verbetes PT/EN e ${lessons.length} links de glossário OK`);
  }

}


async function runEngineeringAndMobileGuards() {
  console.log("\n=== 6. Blindagem Mobile, Áudio & Coerência de Versão (v4.5) ===");

  // 6.1 mobileAudioGuard.js (race-safe Wake Lock + anti-burst)
  const { createMobileSessionGuard, hasWakeLockSupport } =
    await import(`file://${path.join(ROOT, "js/core/mobileAudioGuard.js")}`);
  let reqCount = 0;
  let releasedCount = 0;
  let resolveReq = null;
  const mockNav = {
    wakeLock: {
      request: () => {
        reqCount += 1;
        return new Promise((res) => {
          resolveReq = () => res({
            released: false,
            addEventListener: () => {},
            release: async () => { releasedCount += 1; }
          });
        });
      }
    }
  };
  const mockDoc = { visibilityState: "visible" };
  const store = new Map();
  const mockStore = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); }
  };
  const guard = createMobileSessionGuard({ navigatorRef: mockNav, documentRef: mockDoc, storageRef: mockStore });
  const p1 = guard.requestWakeLockIfNeeded(true);
  const p2 = guard.requestWakeLockIfNeeded(true); // chamada concorrente não deve disparar 2º request
  resolveReq();
  await Promise.all([p1, p2]);
  const wasActive = guard.isWakeLockActive();
  await guard.releaseWakeLock();
  guard.markResumedNow(1000);
  const inBurst = guard.isInAntiBurstWindow(1120, 260);
  const outBurst = guard.isInAntiBurstWindow(1400, 260);
  if (!hasWakeLockSupport(mockNav) || reqCount !== 1 || !wasActive || guard.isWakeLockActive() || releasedCount !== 1 || !inBurst || outBurst) {
    fail("mobileAudioGuard.js falhou no teste de concorrência Wake Lock / anti-burst");
  } else {
    ok("mobileAudioGuard.js (Wake Lock race-safe + anti-burst) OK");
  }

  // 6.2 tunerController.js (gateRmsToVuPct)
  const { gateRmsToVuPct } = await import(`file://${path.join(ROOT, "js/ui/tunerController.js")}`);
  const vuLow = gateRmsToVuPct(0.004);
  const vuHigh = gateRmsToVuPct(0.018);
  if (!(vuLow > 0 && vuHigh > vuLow && vuHigh < 100)) {
    fail("tunerController.js falhou na escala VU de Noise Gate");
  } else {
    ok("tunerController.js (gateRmsToVuPct) OK");
  }

  // 6.3 manifest.json válido
  const manifestPath = path.join(ROOT, "manifest.json");
  try {
    const mf = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    if (!mf.name || !mf.short_name || !Array.isArray(mf.icons) || mf.icons.length === 0) {
      fail("manifest.json incompleto (name, short_name ou icons ausentes)");
    } else {
      ok(`manifest.json válido (${mf.short_name})`);
    }
  } catch (err) {
    fail(`manifest.json inválido: ${err.message}`);
  }

  // 6.4 Sincronia de versão entre index.html, sw.js e README.md
  const htmlSrc = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const swSrc = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const readmeSrc = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
  const vHtml = htmlSrc.match(/<span class="badge">(v\d+\.\d+\.\d+)<\/span>/)?.[1];
  const vSw = swSrc.match(/CACHE_NAME\s*=\s*["']oud-visualizer-(v\d+\.\d+\.\d+)["']/)?.[1];
  const vReadme = readmeSrc.match(/Oud Visualizer — (v\d+\.\d+\.\d+)/)?.[1];
  if (!vHtml || vHtml !== vSw || vHtml !== vReadme) {
    fail(`Versões dessincronizadas: index.html=${vHtml}, sw.js=${vSw}, README.md=${vReadme}`);
  } else {
    ok(`Versão sincronizada em index.html, sw.js e README.md (${vHtml})`);
  }

  console.log("\n=== 7. Auditoria Estática de CSS, Temas & IDs do DOM ===");

  // 7.1 Balanceamento de chaves e variáveis CSS indefinidas
  const mainCss = fs.readFileSync(path.join(ROOT, "styles/main.css"), "utf8");
  const addonsCss = fs.readFileSync(path.join(ROOT, "styles/string-atlas-addons.css"), "utf8");
  const atelierCss = fs.readFileSync(path.join(ROOT, "styles/atelier-organic.css"), "utf8");
  const themesSrc = fs.readFileSync(path.join(ROOT, "js/core/themes.js"), "utf8");

  for (const [label, cssBody] of [["styles/main.css", mainCss], ["styles/string-atlas-addons.css", addonsCss], ["styles/atelier-organic.css", atelierCss]]) {
    const stripped = cssBody.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(["'])(?:\\.|(?!\1).)*\1/g, "");
    const opens = (stripped.match(/\{/g) || []).length;
    const closes = (stripped.match(/\}/g) || []).length;
    if (opens !== closes) {
      fail(`${label}: chaves CSS desbalanceadas ({=${opens}, }=${closes})`);
    } else {
      ok(`${label}: sintaxe de blocos balanceada (${opens} blocos)`);
    }
  }

  const definedCssVars = new Set([
    ...[...(mainCss + "\n" + addonsCss).matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]),
    ...[...themesSrc.matchAll(/["'](--[a-zA-Z0-9_-]+)["']/g)].map((m) => m[1])
  ]);
  const usedAddonsVars = [...addonsCss.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,[^)]+)?\)/g)].map((m) => m[1]);
  const undefinedCssVars = [...new Set(usedAddonsVars.filter((v) => !definedCssVars.has(v)))];
  if (undefinedCssVars.length > 0) {
    fail(`Variáveis CSS indefinidas em string-atlas-addons.css: ${undefinedCssVars.join(", ")}`);
  } else {
    ok(`Auditoria de variáveis CSS: 100% das variáveis em string-atlas-addons.css definidas nos 16 temas`);
  }

  // 7.2 Integridade de getElementById() contra index.html + IDs criados dinamicamente em js/
  const allJsSources = walkJsFiles(path.join(ROOT, "js")).map((f) => fs.readFileSync(f, "utf8")).join("\n");
  const knownIds = new Set([
    ...[...htmlSrc.matchAll(/\bid=["']([a-zA-Z0-9_-]+)["']/g)].map((m) => m[1]),
    ...[...allJsSources.matchAll(/(?:\bid=["']|\.id\s*=\s*["']|\bdomId\s*:\s*["']|setAttribute\(\s*["']id["']\s*,\s*["'])([a-zA-Z0-9_-]+)["']/g)].map((m) => m[1])
  ]);
  const queriedIds = [...new Set([...allJsSources.matchAll(/getElementById\(\s*["']([a-zA-Z0-9_-]+)["']\s*\)/g)].map((m) => m[1]))];
  const orphanIds = queriedIds.filter((id) => !knownIds.has(id));
  if (orphanIds.length > 0) {
    fail(`getElementById() sem elemento correspondente no HTML/JS: ${orphanIds.join(", ")}`);
  } else {
    ok(`Integridade DOM: ${queriedIds.length} chamadas getElementById() validadas sem IDs órfãos`);
  }

  // 7.3 Garante que toda chamada a showToast() tenha import ou declaração local
  const missingShowToastFiles = [];
  for (const f of walkJsFiles(path.join(ROOT, "js"))) {
    const src = fs.readFileSync(f, "utf8");
    if (/(?<!\.)\bshowToast\s*\(/.test(src)) {
      const hasImp = /\bimport\b[\s\S]*?\bshowToast\b[\s\S]*?\bfrom\b/.test(src);
      const hasDecl = /\b(?:export\s+)?(?:function|const|let|var)\s+showToast\b/.test(src);
      if (!hasImp && !hasDecl) {
        missingShowToastFiles.push(path.relative(ROOT, f));
      }
    }
  }
  if (missingShowToastFiles.length > 0) {
    fail(`Chamada a showToast() sem import/declaração em: ${missingShowToastFiles.join(", ")}`);
  } else {
    ok("Integridade de notificações: todas as chamadas showToast() com import verificado");
  }
}

await runUnitChecks();
await runCoreAndCurriculumTests();

// 8. Auditoria de Segurança, CSP, Sanitização & EventBus (v4.7)
async function runSecurityAndArchitectureGuards() {
  const { default: assert } = await import("node:assert/strict");
  console.log("\n=== 8. Auditoria de Segurança, CSP, Sanitização & EventBus (v4.7) ===");
  const htmlSrc = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

  // 8.1 Verifica CSP estrita e Referrer-Policy em index.html
  const cspMatch = htmlSrc.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
  if (!cspMatch) {
    fail("Meta tag Content-Security-Policy ausente em index.html");
  } else {
    const csp = cspMatch[1];
    const hasScriptSelf = /script-src\s+[^;]*'self'/.test(csp) && !/script-src\s+[^;]*'unsafe-inline'/.test(csp);
    const hasObjectNone = /object-src\s+'none'/.test(csp);
    const hasBaseSelf = /base-uri\s+'self'/.test(csp);
    const hasNoUnsafeEval = !/unsafe-eval/i.test(csp);
    if (hasScriptSelf && hasObjectNone && hasBaseSelf && hasNoUnsafeEval) {
      ok("CSP estrita verificada em index.html (script-src 'self', object-src 'none', base-uri 'self')");
    } else {
      fail("Diretivas críticas da CSP incompletas em index.html");
    }
  }

  // 8.2 Bloqueia eval, new Function, javascript:, handlers inline on*= e target=_blank sem noopener
  const secViolations = [];
  if (/\bon(?:click|load|error|change|input|submit)\s*=/i.test(htmlSrc)) {
    secViolations.push("index.html contém handler inline on*=");
  }
  for (const f of walkJsFiles(path.join(ROOT, "js"))) {
    const rel = path.relative(ROOT, f);
    const src = fs.readFileSync(f, "utf8");
    if (/\beval\s*\(|\bnew\s+Function\s*\(/.test(src)) {
      secViolations.push(`${rel} usa eval/new Function`);
    }
    if (/\bon(?:click|load|error|change|input|submit)\s*=\s*["']/.test(src)) {
      secViolations.push(`${rel} injeta handler inline on*=`);
    }
    const blankTags = src.match(/target=["']_blank["'][^>]*>/g) || [];
    for (const tag of blankTags) {
      if (!tag.includes("noopener")) secViolations.push(`${rel} tem target=_blank sem noopener`);
    }
    const httpLinks = src.match(/http:\/\/[^\s"'<>)]+/g) || [];
    for (const u of httpLinks) {
      const xmlStdNs = ["http://www.w3.org/2000/svg", "http://www.w3.org/1999/xlink", "http://www.musicxml.org/dtds/"];
      if (!xmlStdNs.some((ns) => u.startsWith(ns)) && !u.includes("localhost") && !u.includes("127.0.0.1")) {
        secViolations.push(`${rel} contém link http:// inseguro (${u})`);
      }
    }
  }
  if (secViolations.length > 0) {
    fail(`Violações estáticas de segurança: ${secViolations.join("; ")}`);
  } else {
    ok("Varredura estática limpa: 0 eval/Function, 0 on*= inline, 0 target=_blank sem noopener e 0 http:// externo");
  }

  // 8.3 Testes unitários de sanitização, Prototype Pollution, limites e EventBus
  try {
    const rt = await import(new URL("../js/core/uiRuntime.js", import.meta.url).href);
    const polluted = rt.safeJsonParse('{"ok":1,"__proto__":{"pwned":true},"constructor":{"bad":1},"nested":{"prototype":{"x":2},"v":42}}');
    assert.strictEqual(polluted.ok, 1);
    assert.strictEqual(polluted.nested.v, 42);
    assert.strictEqual(({}).pwned, undefined);
    assert.strictEqual(Object.prototype.hasOwnProperty.call(polluted, "__proto__"), false);
    assert.strictEqual(Object.prototype.hasOwnProperty.call(polluted, "constructor"), false);
    assert.strictEqual(Object.prototype.hasOwnProperty.call(polluted.nested, "prototype"), false);

    // Limite de bytes em safeJsonParse
    assert.strictEqual(rt.safeJsonParse('{"a":"' + "x".repeat(500) + '"}', { maxBytes: 128, fallback: "TOO_BIG" }), "TOO_BIG");

    // Sanitização de URL externa e texto
    assert.strictEqual(rt.sanitizeExternalUrl("https://example.com/oud?q=1"), "https://example.com/oud?q=1");
    assert.strictEqual(rt.sanitizeExternalUrl("javascript:alert(1)"), null);
    assert.strictEqual(rt.sanitizeExternalUrl("http://insecure.example.com"), null);
    assert.strictEqual(rt.sanitizeTextField("  Rast\u0000\u0007 Maqam  ", 10), "Rast Maqam");
    ok("uiRuntime.js (safeJsonParse anti-Prototype Pollution, limites de bytes, URL https: e texto) OK");
  } catch (e) {
    fail(`uiRuntime.js segurança falhou: ${e.message}`);
  }

  try {
    const sc = await import(new URL("../js/core/scalaTuning.js", import.meta.url).href);
    assert.strictEqual(sc.parseScalaScl("!".repeat(70000)), null);
    const ebMod = await import(new URL("../js/core/eventBus.js", import.meta.url).href);
    const bus = ebMod.createEventBus();
    let hits = 0;
    const unsub = bus.on("test:evt", (p) => { hits += p.n; });
    bus.on("test:evt", () => { throw new Error("isolated"); });
    bus.once("test:evt", (p) => { hits += p.n * 10; });
    const origWarn = console.warn;
    console.warn = () => {};
    try {
      const okRan = bus.emit("test:evt", { n: 2 });
      assert.strictEqual(okRan, 2);
      assert.strictEqual(hits, 22);
      unsub();
      bus.emit("test:evt", { n: 5 });
      assert.strictEqual(hits, 22);
    } finally {
      console.warn = origWarn;
    }
    ok("eventBus.js (on/once/off + isolamento de falha) & limite de .scl OK");

  // 8.4 Blindagem de Segurança de Dados & Privacidade (zero-telemetria, anti-XXE, CSV injection, safeJsonParse)
  const netLeakFiles = [];
  const rawJsonParseFiles = [];
  for (const f of walkJsFiles(path.join(ROOT, "js"))) {
    const rel = path.relative(ROOT, f);
    const src = fs.readFileSync(f, "utf8");
    if (/\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource)\s*\(/.test(src)) {
      netLeakFiles.push(rel);
    }
    if (rel !== "js/core/uiRuntime.js" && rel !== "js/core/urlState.js" && /\bJSON\.parse\s*\(/.test(src)) {
      rawJsonParseFiles.push(rel);
    }
  }
  assert.equal(netLeakFiles.length, 0, `Chamadas de rede externas proibidas em js/: ${netLeakFiles.join(", ")}`);
  assert.equal(rawJsonParseFiles.length, 0, `JSON.parse() direto sem safeJsonParse em: ${rawJsonParseFiles.join(", ")}`);

  const { safeJsonParse: sjpCheck, sanitizeCsvCell } = await import(`file://${path.join(ROOT, "js/core/uiRuntime.js")}`);
  assert.deepEqual(sjpCheck('{"a":1}', /** @type {any} */ (null)), { a: 1 }, "safeJsonParse deve tolerar options=null");
  assert.equal(sanitizeCsvCell('=CMD|" /C calc"!A0').startsWith('"\'='), true, "sanitizeCsvCell deve neutralizar fórmula com aspas");
  assert.equal(sanitizeCsvCell("+1+1").startsWith("'+"), true, "sanitizeCsvCell deve neutralizar fórmula iniciada com +");

  const { parseMicrotonalMusicXml } = await import(`file://${path.join(ROOT, "js/core/musicXmlImporter.js")}`);
  const xxeRes = parseMicrotonalMusicXml(`<?xml version="1.0"?><!DOCTYPE foo [ <!ENTITY xxe SYSTEM "file:///etc/passwd"> ]><score-partwise><work><work-title>&xxe;<script>alert(1)</script>Maqam Rast</work-title></work><part id="P1"><measure number="1"><note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration></note></measure></part></score-partwise>`);
  assert.equal(xxeRes.ok, true);
  assert.equal(xxeRes.title.includes("<script"), false, "MusicXML title não pode preservar tags <script>");
  assert.equal(xxeRes.title.includes("&xxe;"), false, "MusicXML title não pode preservar entidades externas");

  const { parseScalaScl: parseSclSec } = await import(`file://${path.join(ROOT, "js/core/scalaTuning.js")}`);
  const sclXss = parseSclSec("! test\n<script>alert(1)</script>Rast\n2\n600.0\n1200.0\n");
  assert.ok(sclXss && !sclXss.description.includes("<script"), "parseScalaScl não pode preservar tags HTML na descrição");

  const { formatMelographCsv } = await import(`file://${path.join(ROOT, "js/ui/melographView.js")}`);
  const safeCsv = formatMelographCsv([{ ts: 0, pcq: 0, label: '=CMD|" /C calc"!A0', cents: 0, status: "@evil", freqHz: 220 }]);
  assert.equal(/(?:^|,|\n)"?[=+\-@]CMD/m.test(safeCsv), false, "formatMelographCsv vulnerável a CSV Formula Injection");
  ok("Segurança de dados & privacidade OK (0 telemetria em js/, 0 JSON.parse inseguro, anti-XXE/XSS & anti-CSV Injection)");

  // 8.5 Arquitetura Unificada de Modais (modalManager.js — 0 criações manuais de sa-modal-backdrop)
  const legacyBackdropFiles = [];
  for (const f of walkJsFiles(path.join(ROOT, "js/ui"))) {
    const rel = path.relative(ROOT, f);
    if (rel === "js/ui/modalManager.js") continue;
    const src = fs.readFileSync(f, "utf8");
    if (/className\s*=\s*["'][^"']*sa-modal-backdrop/.test(src)) {
      legacyBackdropFiles.push(rel);
    }
  }
  assert.equal(legacyBackdropFiles.length, 0, `Modais fora do modalManager.js: ${legacyBackdropFiles.join(", ")}`);
  const mm = await import(`file://${path.join(ROOT, "js/ui/modalManager.js")}`);
  mm._resetModalManagerForTests();
  let openedTag = "";
  mm.registerModal("unit_test_modal", (arg) => { openedTag = String(arg); return true; });
  assert.equal(mm.openRegisteredModal("unit_test_modal", "ok"), true);
  assert.equal(openedTag, "ok");
  assert.equal(mm.listRegisteredModals().includes("unit_test_modal"), true);
  mm._resetModalManagerForTests();
  // Verifica zero modais inline no stringAtlasBridge e zero modal.remove() solto em views gerenciadas
  const bridgeSrcCheck = fs.readFileSync(path.join(ROOT, "js/ui/stringAtlasBridge.js"), "utf8");
  assert.equal(/\bmountModal\s*\(/.test(bridgeSrcCheck), false, "stringAtlasBridge.js não deve montar modais inline (usar studioModalsView.js)");
  const studioModalsMod = await import(`file://${path.join(ROOT, "js/ui/studioModalsView.js")}`);
  assert.equal(typeof studioModalsMod.openTeacherAssignmentModal, "function", "studioModalsView deve exportar openTeacherAssignmentModal");
  assert.equal(typeof studioModalsMod.openStudioDiagnosticsModal, "function", "studioModalsView deve exportar openStudioDiagnosticsModal");
  assert.equal(typeof studioModalsMod.openExportAndSnapshotsModal, "function", "studioModalsView deve exportar openExportAndSnapshotsModal");
  assert.equal(typeof studioModalsMod.openCustomTuningsDrawer, "function", "studioModalsView deve exportar openCustomTuningsDrawer");

  const { safeStorageGet, safeStorageSet, safeStorageRemove, sanitizeFilename } = await import(`file://${path.join(ROOT, "js/core/uiRuntime.js")}`);
  assert.equal(safeStorageGet("__nonexistent__", "fb"), "fb", "safeStorageGet deve retornar fallback seguro em Node");
  assert.equal(safeStorageSet("__noop__", "1"), false, "safeStorageSet deve retornar false sem crash em Node");
  assert.equal(safeStorageRemove("__noop__"), false, "safeStorageRemove deve retornar false sem crash em Node");
  assert.equal(sanitizeFilename("../../etc/passwd"), "etc-passwd", "sanitizeFilename deve neutralizar path traversal");
  assert.equal(sanitizeFilename("CON.txt", "safe-file"), "safe-file", "sanitizeFilename deve bloquear nomes reservados Windows");
  assert.equal(sanitizeFilename("maqam rast 24-tet.json"), "maqam-rast-24-tet.json", "sanitizeFilename deve normalizar espaços");

  const diagMod = await import(`file://${path.join(ROOT, "js/core/diagnostics.js")}`);
  diagMod.clearRuntimeStabilityLog();
  for (let i = 0; i < 30; i++) diagMod.recordRuntimeIncident("test", `err-${i}`, "/a/b/c.js");
  const stabSnap = diagMod.getRuntimeStabilitySnapshot();
  assert.equal(stabSnap.incidentCount, 25, "Ring buffer de estabilidade deve limitar a 25 incidentes");
  assert.equal(stabSnap.recentIncidents[stabSnap.recentIncidents.length - 1].source, "c.js", "Fonte de erro deve omitir caminho completo");
  diagMod.clearRuntimeStabilityLog();

  ok("modalManager.js, studioModalsView.js (lazy), safeStorage*, sanitizeFilename & Stability Guard OK");

  // 8.6 Blindagem Permanente: Zero JSON.parse direto, Escape Scala/Guide, Hub Idempotente, Storage & Paridade CI
  {
  const rawJsonParseFiles = [];
  for (const f of walkJsFiles(path.join(ROOT, "js"))) {
    const rel = path.relative(ROOT, f);
    if (rel === "js/core/uiRuntime.js") continue;
    const src = fs.readFileSync(f, "utf8");
    if (/\bJSON\.parse\s*\(/.test(src)) {
      rawJsonParseFiles.push(rel);
    }
  }
  assert.equal(
    rawJsonParseFiles.length,
    0,
    `JSON.parse() direto fora de uiRuntime.js (use safeJsonParse): ${rawJsonParseFiles.join(", ")}`
  );

  const mlSrc86 = fs.readFileSync(path.join(ROOT, "js/ui/modalLabView.js"), "utf8");
  assert.equal(
    mlSrc86.includes('escapeLabHtml(savedScl && activeTemp === "custom_scl" ? savedScl.description : activeTemp)'),
    true,
    "modalLabView.js deve escapar savedScl.description via escapeLabHtml()"
  );
  assert.equal(
    mlSrc86.includes("escapeLabHtml(savedScl?.rawText || SAMPLE_SCALA_TEXT)"),
    true,
    "modalLabView.js deve escapar sclTextVal via escapeLabHtml()"
  );

  const sgSrc86 = fs.readFileSync(path.join(ROOT, "js/ui/studyGuideView.js"), "utf8");
  assert.equal(
    sgSrc86.includes("sanitizeExternalUrl(ref.searchUrl)"),
    true,
    "studyGuideView.js deve validar ref.searchUrl via sanitizeExternalUrl()"
  );
  assert.equal(
    sgSrc86.includes("escapeHtml(ref.artist)"),
    true,
    "studyGuideView.js deve escapar ref.artist via escapeHtml()"
  );

  assert.equal(
    bridgeSrcCheck.includes("hubPop.dataset.saHubActionsBound"),
    true,
    "stringAtlasBridge.js deve proteger os listeners do Studio Hub com saHubActionsBound"
  );

  const uiRtSrc86 = fs.readFileSync(path.join(ROOT, "js/core/uiRuntime.js"), "utf8");
  assert.equal(
    uiRtSrc86.includes("memoryStorage.delete("),
    true,
    "safeStorageRemove deve limpar também o fallback memoryStorage"
  );
  safeStorageSet("__oud_probe_86__", "ok");
  safeStorageRemove("__oud_probe_86__");
  assert.equal(
    safeStorageGet("__oud_probe_86__", null),
    null,
    "safeStorageRemove deve eliminar a chave também no fallback em memória"
  );

  const ciSrc86 = fs.readFileSync(path.join(ROOT, ".github/workflows/ci.yml"), "utf8");
  assert.equal(
    ciSrc86.includes("scripts/dev-audit.mjs --all") &&
      ciSrc86.includes("scripts/check.mjs") &&
      ciSrc86.includes("scripts/smoke-browser.mjs"),
    true,
    ".github/workflows/ci.yml deve manter paridade total com npm run test:all (dev-audit + check + smoke-browser)"
  );

  const procDocPath = path.join(ROOT, "docs/PROCEDIMENTO_SEGURANCA_ESTABILIDADE.md");
  assert.equal(
    fs.existsSync(procDocPath) && fs.readFileSync(procDocPath, "utf8").length > 800,
    true,
    "docs/PROCEDIMENTO_SEGURANCA_ESTABILIDADE.md deve existir e documentar o procedimento"
  );

  ok("Blindagem 8.6 (0 JSON.parse direto, escape Scala/Guide, Hub idempotente, memoryStorage, paridade CI & docs) OK");
  }
  } catch (e) {
    fail(`eventBus.js / scalaTuning.js guard falhou: ${e.message}`);
  }
}

await runEngineeringAndMobileGuards();

// 9. Estética, Ícones SVG Autorais, Gestos Mobile & Contraste WCAG AA das 7 Paletas (v4.8)
async function runAestheticsAndContrastGuards() {
  const { default: assert } = await import("node:assert/strict");
  console.log("\n=== 9. Estética, Ícones SVG, Gestos Mobile & Contraste WCAG AA (v4.8) ===");

  // 9.1 Valida biblioteca de ícones SVG autorais e gestos de Bottom Sheet
  try {
    const ic = await import(new URL("../js/ui/icons.js", import.meta.url).href);
    assert.ok(ic.UI_ICON_NAMES.length >= 18);
    for (const name of ic.UI_ICON_NAMES) {
      const svg = ic.uiIcon(name, { size: 16 });
      assert.ok(svg.startsWith("<svg ") && svg.endsWith("</svg>"), `Ícone inválido: ${name}`);
      assert.ok(!/on[a-z]+=/i.test(svg), `Handler inline indevido em ícone: ${name}`);
    }
    const mg = await import(new URL("../js/ui/mobileSheetGestures.js", import.meta.url).href);
    assert.strictEqual(mg.shouldDismissSheetDrag(90, 300), true);
    assert.strictEqual(mg.shouldDismissSheetDrag(40, 60), true);
    assert.strictEqual(mg.shouldDismissSheetDrag(20, 200), false);
    ok(`icons.js (${ic.UI_ICON_NAMES.length} ícones SVG autorais) & mobileSheetGestures.js OK`);
  } catch (e) {
    fail(`icons.js / mobileSheetGestures.js falhou: ${e.message}`);
  }

  // 9.2 Auditoria Matemática de Contraste WCAG 2.1 AA nas 7 paletas de styles/main.css
  try {
    const cssSrc = fs.readFileSync(path.join(ROOT, "styles/main.css"), "utf8");
    const parseHex = (hex) => {
      const m = String(hex || "").trim().match(/^#([0-9a-f]{6})$/i);
      if (!m) return null;
      const n = parseInt(m[1], 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };
    const relLum = ([r, g, b]) => {
      const lin = [r, g, b].map((c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
    };
    const contrast = (h1, h2) => {
      const c1 = parseHex(h1);
      const c2 = parseHex(h2);
      if (!c1 || !c2) return 0;
      const l1 = relLum(c1);
      const l2 = relLum(c2);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };
    const extractBlock = (selectorRe) => {
      const m = cssSrc.match(selectorRe);
      if (!m) return {};
      const vars = {};
      for (const vm of m[1].matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
        vars[vm[1]] = vm[2].trim();
      }
      return vars;
    };

    const palettes = [
      { id: "layl", vars: extractBlock(/:root,\s*\nhtml\[data-theme="dark"\],\s*\nbody\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "nahar", vars: extractBlock(/html\[data-theme="light"\],\s*\nbody\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "bosphorus", vars: extractBlock(/body\[data-palette="bosphorus"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "baghdad", vars: extractBlock(/body\[data-palette="baghdad"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "oled", vars: extractBlock(/body\[data-palette="oled"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "timbuktu", vars: extractBlock(/body\[data-palette="timbuktu"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "andalus", vars: extractBlock(/body\[data-palette="andalus"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "brasilia", vars: extractBlock(/body\[data-palette="brasilia"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "ukiyoe", vars: extractBlock(/body\[data-palette="ukiyoe"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "manuscript", vars: extractBlock(/body\[data-palette="manuscript"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "isfahan", vars: extractBlock(/body\[data-palette="isfahan"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "aleppo", vars: extractBlock(/body\[data-palette="aleppo"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "chiaroscuro", vars: extractBlock(/body\[data-palette="chiaroscuro"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "fez", vars: extractBlock(/body\[data-palette="fez"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "tezhip", vars: extractBlock(/body\[data-palette="tezhip"\]\s*\{([\s\S]*?)\n\}/) },
      { id: "kufic", vars: extractBlock(/body\[data-palette="kufic"\]\s*\{([\s\S]*?)\n\}/) },
    ];

    const contrastErrors = [];
    for (const pal of palettes) {
      const v = pal.vars;
      const checks = [
        ["text-main/bg-surface", v["--text-main"], v["--bg-surface"], 7.0],
        ["text-secondary/bg-surface", v["--text-secondary"], v["--bg-surface"], 4.5],
        ["text-muted/bg-surface", v["--text-muted"], v["--bg-surface"], 4.5],
        ["accent-text/accent", v["--accent-text"], v["--accent"], 4.5],
      ];
      for (const [label, fg, bg, minRatio] of checks) {
        const ratio = contrast(fg, bg);
        if (ratio < minRatio) {
          contrastErrors.push(`${pal.id} ${label}=${ratio.toFixed(2)} (<${minRatio})`);
        }
      }
    }
    if (contrastErrors.length > 0) {
      fail(`Contraste WCAG insuficiente: ${contrastErrors.join(", ")}`);
    } else {
      ok("Auditoria WCAG 2.1 AA/AAA aprovada nas 16 paletas (text-main >= 7:1, secondary/muted/accent >= 4.5:1)");
    }
  } catch (e) {
    fail(`Auditoria de contraste WCAG falhou: ${e.message}`);
  }
}

await runSecurityAndArchitectureGuards();

// 10. Auditoria Zero-Emoji na Interface do Usuário (v4.8.1)
async function runZeroEmojiUiAudit() {
  
  // Auditoria de chaves data-i18n (HTML vs i18n.js PT/EN) e cobertura 100% de ícones SVG
  {
    const htmlStr = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const i18nMod = await import(pathToFileURL(path.join(ROOT, "js/core/i18n.js")).href);
    const htmlI18nKeys = [...new Set([...htmlStr.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]))];
    const { UI_STRINGS: allUiStrings, SUPPORTED_LANGS } = await import(`file://${path.join(ROOT, "js/core/i18n.js")}`);
  const ptAllKeys = Object.keys(allUiStrings.pt || {});
  for (const lg of SUPPORTED_LANGS) {
    const missingHtml = htmlI18nKeys.filter((k) => !allUiStrings[lg]?.[k]);
    const missingFull = ptAllKeys.filter((k) => !allUiStrings[lg]?.[k]);
      if (missingHtml.length || missingFull.length) {
        fail(`Chaves i18n ausentes em [${lg}] — HTML: [${missingHtml.join(", ")}] | Total: ${missingFull.length}`);
      }
    }
    ok(`Auditoria multilíngue aprovada (${htmlI18nKeys.length} chaves HTML / ${ptAllKeys.length} chaves UI em ${SUPPORTED_LANGS.length} idiomas: ${SUPPORTED_LANGS.join(", ").toUpperCase()})`);

  // Auditoria estendida dos 5 módulos multilíngues (Ondas A.2, B, C, D.1, D.2)
  const { CATALOG_LOCALES, GLOSSARY_LOCALES } = await import(`file://${path.join(ROOT, "js/core/i18nCatalogLocales.js")}`);
  const { TOOLS_UI_LOCALES } = await import(`file://${path.join(ROOT, "js/core/i18nToolsLocales.js")}`);
  const { MANUAL_CHAPTER_LOCALES, MANUAL_UI_LOCALES } = await import(`file://${path.join(ROOT, "js/core/i18nManualLocales.js")}`);
  const { STUDY_UI_LOCALES } = await import(`file://${path.join(ROOT, "js/core/i18nStudyLocales.js")}`);
  const { STUDY_LEVEL_LABELS, STUDY_CONTENT_LOCALES } = await import(`file://${path.join(ROOT, "js/core/i18nStudyContentLocales.js")}`);

  const extraLangs = ["es", "fr", "ar", "tr"];
  const toolsRefCount = Object.keys(TOOLS_UI_LOCALES.pt).length;
  const manualUiRefCount = Object.keys(MANUAL_UI_LOCALES.pt).length;
  const studyUiRefCount = Object.keys(STUDY_UI_LOCALES.pt).length;
  let extI18nFails = 0;

  for (const lg of SUPPORTED_LANGS) {
    if (Object.keys(TOOLS_UI_LOCALES[lg] || {}).length !== toolsRefCount) { fail(`i18nToolsLocales divergente em [${lg}]`); extI18nFails++; }
    if (Object.keys(MANUAL_UI_LOCALES[lg] || {}).length !== manualUiRefCount) { fail(`i18nManualLocales UI divergente em [${lg}]`); extI18nFails++; }
    if (Object.keys(STUDY_UI_LOCALES[lg] || {}).length !== studyUiRefCount) { fail(`i18nStudyLocales divergente em [${lg}]`); extI18nFails++; }
    if (Object.keys(STUDY_LEVEL_LABELS[lg] || {}).length !== 5) { fail(`STUDY_LEVEL_LABELS incompleto em [${lg}]`); extI18nFails++; }
  }
  const { STUDY_MODULES: studyModsRef, getAllStudyLessons: getLessonsRef } = await import(`file://${path.join(ROOT, "js/core/studyGuide.js")}`);
  const expectedModsCount = studyModsRef.length;
  const expectedLessonsCount = getLessonsRef().length;
  for (const lg of extraLangs) {
    if (Object.keys(CATALOG_LOCALES[lg] || {}).length < 120) { fail(`CATALOG_LOCALES incompleto em [${lg}]`); extI18nFails++; }
    if (Object.keys(GLOSSARY_LOCALES[lg] || {}).length !== 24) { fail(`GLOSSARY_LOCALES incompleto em [${lg}]`); extI18nFails++; }
    if (Object.keys(MANUAL_CHAPTER_LOCALES[lg] || {}).length !== 8) { fail(`MANUAL_CHAPTER_LOCALES incompleto em [${lg}]`); extI18nFails++; }
    if (Object.keys(STUDY_CONTENT_LOCALES[lg]?.modules || {}).length !== expectedModsCount) { fail(`STUDY_CONTENT_LOCALES.modules incompleto em [${lg}]`); extI18nFails++; }
    if (Object.keys(STUDY_CONTENT_LOCALES[lg]?.lessons || {}).length !== expectedLessonsCount) { fail(`STUDY_CONTENT_LOCALES.lessons incompleto em [${lg}]`); extI18nFails++; }
    if (Object.keys(STUDY_CONTENT_LOCALES[lg]?.dossiers || {}).length !== expectedLessonsCount) { fail(`STUDY_CONTENT_LOCALES.dossiers incompleto em [${lg}]`); extI18nFails++; }
  }
  if (extI18nFails === 0) {
    ok(`Cobertura 6-idiomas 100%: Tools (${toolsRefCount}), Manual (8 cap. + ${manualUiRefCount}), Estudo (${studyUiRefCount} UI + ${expectedModsCount} cap. + ${expectedLessonsCount} lições + ${expectedLessonsCount} dossiês), Catálogo e Glossário`);
  }
    const iconsSrc = fs.readFileSync(path.join(ROOT, "js/ui/icons.js"), "utf8");
    const definedIcons = new Set([...iconsSrc.matchAll(/^\s{2}([a-zA-Z0-9_]+)\s*:/gm)].map((m) => m[1]));
    const usedIcons = new Set([...htmlStr.matchAll(/data-ui-icon="([^"]+)"/g)].map((m) => m[1]));
    for (const rel of jsFiles) {
      const s = fs.readFileSync(path.isAbsolute(rel) ? rel : path.join(ROOT, rel), "utf8");
      for (const m of s.matchAll(/uiIcon\(\s*["']([^"']+)["']/g)) usedIcons.add(m[1]);
    }
    const missingIcons = [...usedIcons].filter((k) => !definedIcons.has(k));
    if (missingIcons.length) {
      fail(`Ícones SVG referenciados sem definição em icons.js (${missingIcons.length}): ${missingIcons.join(", ")}`);
    } else {
      ok(`Cobertura de ícones SVG 100% (${usedIcons.size} usados / ${definedIcons.size} definidos)`);
    }
  }

  // Trava anti-vazamento de inglês na prosa nativa das 63 lições & 63 dossiês (ES/FR/AR/TR)
  const { STUDY_CONTENT_LOCALES: sclAudit } = await import("../js/core/i18nStudyContentLocales.js");
  const enLeakRe = /\b(the|with|your|from|without|before|while|using|avoid|keep|play|listen|squeezing|corresponds|mapped|stacked|fretless|between|instead|allowing|during|notice|creates|moving|shifting|alternating|choosing|combining|practice|sustaining|connects|whereas)\b/i;
  let studyProseLeaks = 0;
  for (const lg of ["es", "fr", "ar", "tr"]) {
    const pack = sclAudit[lg] || {};
    for (const [lid, l] of Object.entries(pack.lessons || {})) {
      const d = pack.dossiers?.[lid] || {};
      const chunks = [l.title, l.summary, l.task, l.earTip, d.structure, d.temperament, d.pitfall, ...(d.tags || []), ...(d.repertoireListenFor || [])];
      for (const c of chunks) {
        if (typeof c === "string" && enLeakRe.test(c)) studyProseLeaks++;
      }
    }
  }
  if (studyProseLeaks === 0) {
    ok(`Auditoria prosa nativa 6-idiomas: 0 vazamentos de inglês nas ${Object.keys(sclAudit.es?.lessons || {}).length} lições e ${Object.keys(sclAudit.es?.dossiers || {}).length} dossiês (ES/FR/AR/TR)`);
  } else {
    fail(`Auditoria prosa nativa falhou: ${studyProseLeaks} vazamento(s) de inglês em i18nStudyContentLocales.js`);
  }

console.log("\n=== 10. Auditoria Zero-Emoji na Interface do Usuário (v4.8.1) ===");
  const emojiRe = /[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2190}-\u{21FF}\u{06DE}]\uFE0F?/gu;
  const notationAllow = new Set(["↑", "↓", "←", "→", "↔", "⇄", "▾", "▸", "▴", "◂", "●", "○", "♭", "♯", "♮", "✓", "✕", "▶"]);

  const targets = [
    path.join(ROOT, "index.html"),
    path.join(ROOT, "js/main.js"),
    path.join(ROOT, "js/core/i18n.js"),
    path.join(ROOT, "js/core/themes.js"),
    ...walkJsFiles(path.join(ROOT, "js/ui")),
  ];

  const leftovers = [];
  for (const filePath of targets) {
    if (!fs.existsSync(filePath)) continue;
    const rel = path.relative(ROOT, filePath);
    const lines = fs.readFileSync(filePath, "utf8").split("\n");
    lines.forEach((line, idx) => {
      const tr = line.trim();
      if (tr.startsWith("//") || tr.startsWith("*") || tr.startsWith("<!--")) return;
      const matches = line.match(emojiRe) || [];
      const bad = matches.filter((m) => !notationAllow.has(m));
      if (bad.length > 0) {
        leftovers.push(`${rel}:L${idx + 1} [${bad.join("")}]`);
      }
    });
  }

  if (leftovers.length > 0) {
    fail(`Emojis pictográficos residuais na UI (${leftovers.length}): ${leftovers.slice(0, 12).join("; ")}`);
  } else {
    ok("Auditoria Zero-Emoji aprovada: 0 emojis pictográficos residuais na interface");
  }
}

await runAestheticsAndContrastGuards();

// 10b. Testes Unitários v5.2.0 — Mãos Livres & Áudio (Replay Melógrafo + Pedal MIDI/BT + Ordens Duplas)
async function runHandsFreeAudioV520Tests() {
  console.log("\n=== 11. Mãos Livres & Áudio (v5.2.0): Replay Melógrafo + Pedal MIDI/BT + Ordens Duplas ===");
  const { pickSupportedAudioMimeType, computeMelographPlayhead } = await import(`file://${path.join(ROOT, "js/ui/melographView.js")}`);
  const picked = pickSupportedAudioMimeType((m) => m === "audio/mp4");
  const ph = computeMelographPlayhead(3.0, 6.0, [
    { ts: 0, label: "C", cents: 0 },
    { ts: 3000, label: "E-", cents: 9.5 },
    { ts: 6000, label: "G", cents: -2 }
  ]);
  if (picked.ext !== "m4a" || Math.abs(ph.ratio - 0.5) > 0.001 || ph.activeSample?.label !== "E-") {
    fail(`Replay do Melógrafo falhou: picked=${JSON.stringify(picked)}, ph=${JSON.stringify(ph)}`);
  } else {
    ok("melographView.js (Replay MIME fallback + playhead sincronizado) OK");
  }

  const { parseMidiMessage, normalizeHidKeyTrigger, buildDefaultPedalConfig, matchTriggerToAction } = await import(`file://${path.join(ROOT, "js/core/handsFreePedal.js")}`);
  const ccPress = parseMidiMessage([0xb0, 64, 127]);
  const ccRelease = parseMidiMessage([0xb0, 64, 0]);
  const pcMsg = parseMidiMessage([0xc1, 2]);
  const hidMsg = normalizeHidKeyTrigger("PageDown");
  const defCfg = buildDefaultPedalConfig();
  const matchedMidi = ccPress ? matchTriggerToAction(defCfg, ccPress.triggerKey, ccPress.anyChannelKey) : null;
  const matchedHid = hidMsg ? matchTriggerToAction(defCfg, hidMsg.triggerKey) : null;
  if (!ccPress || ccRelease !== null || pcMsg?.kind !== "PC" || matchedMidi !== "toggle_iqa" || matchedHid !== "toggle_iqa") {
    fail(`handsFreePedal.js falhou: cc=${JSON.stringify(ccPress)}, rel=${ccRelease}, midi=${matchedMidi}, hid=${matchedHid}`);
  } else {
    ok("handsFreePedal.js (Web MIDI CC/PC/Note + filtro release + Bluetooth HID) OK");
  }

  const { getDoubleCourseProfileSpec, setDoubleCourseMode, getDoubleCourseMode } = await import(`file://${path.join(ROOT, "js/audio/synthEngine.js")}`);
  const specSingle = getDoubleCourseProfileSpec("single", 220, "DOWN");
  const specDown = getDoubleCourseProfileSpec("luthier", 220, "DOWN");
  const specUp = getDoubleCourseProfileSpec("luthier", 220, "UP");
  setDoubleCourseMode("subtle");
  const modeAfter = getDoubleCourseMode();
  setDoubleCourseMode("luthier");
  if (specSingle.pairCount !== 1 || specDown.pairCount !== 2 || specDown.leadString !== "UPPER" || specUp.leadString !== "LOWER" || modeAfter !== "subtle") {
    fail(`Ordens Duplas (synthEngine.js) falhou: single=${JSON.stringify(specSingle)}, down=${JSON.stringify(specDown)}, up=${JSON.stringify(specUp)}`);
  } else {
    ok("synthEngine.js (Ordens Duplas físicas single/subtle/luthier + ataque Risha ↓/↑) OK");
  }
}

await runZeroEmojiUiAudit();

// 12. Testes Unitários v5.3.0 — Repertório & Leitura (Khana 1–4 + Oud-Tab 24-TET + Import MusicXML)
async function runRepertoireReadingV530Tests() {
  console.log("\n=== 12. Repertório & Leitura (v5.3.0): Khana 1–4 + Oud-Tab 24-TET + Import MusicXML ===");
  const { CLASSICAL_REPERTOIRE_PIECES, buildClassicalPieceSectionDulab } =
    await import(`file://${path.join(ROOT, "js/core/dulabRepertoire.js")}`);
  const { resolveOudTabFingering } =
    await import(`file://${path.join(ROOT, "js/ui/staffRenderer.js")}`);
  const { DB, PITCH_CLASSES_24 } =
    await import(`file://${path.join(ROOT, "js/core/database.js")}`);
  const { buildMicrotonalMusicXml } =
    await import(`file://${path.join(ROOT, "js/core/musicXmlExporter.js")}`);
  const { parseMicrotonalMusicXml, musicXmlPitchToAbsQ } =
    await import(`file://${path.join(ROOT, "js/core/musicXmlImporter.js")}`);

  const requiredSecIds = ["khana1", "taslim", "khana2", "khana3", "khana4"];
  const allPiecesHaveKhana4 = CLASSICAL_REPERTOIRE_PIECES.length >= 4 && CLASSICAL_REPERTOIRE_PIECES.every((pc) => {
    const ids = (pc.sections || []).map((s) => s.id);
    return requiredSecIds.every((req) => ids.includes(req));
  });
  const rastFull = buildClassicalPieceSectionDulab(CLASSICAL_REPERTOIRE_PIECES.find((p) => p.id === "piece_samai_rast"), "ALL");
  const rastK4 = buildClassicalPieceSectionDulab(CLASSICAL_REPERTOIRE_PIECES.find((p) => p.id === "piece_samai_rast"), "khana4");
  if (!allPiecesHaveKhana4 || rastFull.steps.length < 40 || rastK4.iqaId !== "iqa_chaabi_68") {
    fail(`Peças completas Khana 1–4 falharam: count=${CLASSICAL_REPERTOIRE_PIECES.length}, rastFull=${rastFull.steps.length}, k4Iqa=${rastK4.iqaId}`);
  } else {
    ok(`dulabRepertoire.js (${CLASSICAL_REPERTOIRE_PIECES.length} peças completas Khana 1–4 + Taslim + troca 6/8 na Khana 4) OK`);
  }

  const syrian = DB.tunings[0];
  const tabOpenD = resolveOudTabFingering(28, syrian);
  const tabMicroEHalfFlat = resolveOudTabFingering(31, syrian);
  if (tabOpenD.course !== 3 || tabOpenD.fretLabel !== "0" || tabMicroEHalfFlat.course !== 3 || tabMicroEHalfFlat.fretLabel !== "1.5") {
    fail(`Oud-Tab 24-TET falhou: openD=${JSON.stringify(tabOpenD)}, E-=${JSON.stringify(tabMicroEHalfFlat)}`);
  } else {
    ok("staffRenderer.js (Oud-Tab 24-TET adaptada à afinação ativa: cordas soltas + quartos de tom .5) OK");
  }

  const sampleNotes = [
    { absQ: 24, beats: 1 },
    { absQ: 28, beats: 0.5 },
    { absQ: 31, beats: 0.5 },
    { absQ: 34, beats: 1.5 },
    { absQ: 38, beats: 2 }
  ];
  const exportedXml = buildMicrotonalMusicXml(sampleNotes, { title: "RoundTrip Rast 24-TET", bpm: 108 });
  const imported = parseMicrotonalMusicXml(exportedXml, PITCH_CLASSES_24);
  const roundTripExact = imported.ok
    && imported.title.includes("RoundTrip Rast")
    && imported.bpm === 108
    && imported.notes.length === sampleNotes.length
    && imported.notes.every((n, i) => n.absQ === sampleNotes[i].absQ);
  const qCheck = musicXmlPitchToAbsQ("E", -0.5, 3);
  const hugeReject = parseMicrotonalMusicXml("x".repeat(600 * 1024));
  if (!roundTripExact || qCheck.absQ !== 31 || hugeReject.ok || hugeReject.error !== "FILE_TOO_LARGE") {
    fail(`musicXmlImporter.js falhou: imported=${JSON.stringify(imported)}, qCheck=${JSON.stringify(qCheck)}`);
  } else {
    ok("musicXmlImporter.js (Round-trip MusicXML 24-TET <alter> ±0.5 + guarda anti-payload) OK");
  }
}

await runHandsFreeAudioV520Tests();

async function runClassicalRepertoireV550Tests() {
  console.log("\n=== 13. Expansão Clássica v5.5.0 (10 Dulabs · 9 Peças · Filtros · 6 Idiomas) ===");
  const { DB } = await import(`file://${path.join(ROOT, "js/core/database.js")}`);
  const {
    DULAB_CATALOG,
    CLASSICAL_REPERTOIRE_PIECES,
    sortRepertoireByDifficulty,
    filterRepertoireItems,
    getUniqueRepertoireIqaIds,
    buildClassicalPieceSectionDulab
  } = await import(`file://${path.join(ROOT, "js/core/dulabRepertoire.js")}`);
  const { locRepertoireText, locRepertoireSummary } = await import(`file://${path.join(ROOT, "js/core/i18nToolsLocales.js")}`);
  const { locDifficultyLabel, locFormLabel, locRepertoireIqaShort } = await import(`file://${path.join(ROOT, "js/core/i18nRepertoireLocales.js")}`);

  const validIqaIds = new Set(DB.iqaat.map((q) => q.id));
  const validMaqamIds = new Set(DB.maqamat.map((m) => m.id));
  const langs = ["pt", "en", "es", "fr", "ar", "tr"];

  if (DULAB_CATALOG.length < 10) {
    fail(`DULAB_CATALOG esperado >= 10, encontrado ${DULAB_CATALOG.length}`);
  }
  if (CLASSICAL_REPERTOIRE_PIECES.length < 9) {
    fail(`CLASSICAL_REPERTOIRE_PIECES esperado >= 9, encontrado ${CLASSICAL_REPERTOIRE_PIECES.length}`);
  }

  let metaErrors = 0;
  for (const item of [...DULAB_CATALOG, ...CLASSICAL_REPERTOIRE_PIECES]) {
    if (![1, 2, 3, 4].includes(Number(item.difficulty))) { fail(`difficulty inválida em ${item.id}`); metaErrors++; }
    if (!validIqaIds.has(item.iqaId)) { fail(`iqaId inválido (${item.iqaId}) em ${item.id}`); metaErrors++; }
    if (!validMaqamIds.has(item.maqamId)) { fail(`maqamId inválido (${item.maqamId}) em ${item.id}`); metaErrors++; }
    for (const lg of langs) {
      const titleLoc = locRepertoireText(lg, item.titlePt, item.titleEn);
      const sumLoc = locRepertoireSummary(lg, item);
      if (!titleLoc || !sumLoc) { fail(`Tradução ausente [${lg}] em ${item.id}`); metaErrors++; }
      if (lg !== "pt" && lg !== "en" && sumLoc === item.summaryEn) {
        fail(`Resumo sem tradução nativa [${lg}] em ${item.id}`);
        metaErrors++;
      }
    }
  }

  const bashrafs = filterRepertoireItems(CLASSICAL_REPERTOIRE_PIECES, { formKey: "bashraf" });
  const longas = filterRepertoireItems(CLASSICAL_REPERTOIRE_PIECES, { formKey: "longa" });
  const samais = filterRepertoireItems(CLASSICAL_REPERTOIRE_PIECES, { formKey: "samai" });
  const sortedPieces = sortRepertoireByDifficulty(CLASSICAL_REPERTOIRE_PIECES);
  const isMonotonic = sortedPieces.every((p, i) => i === 0 || p.difficulty >= sortedPieces[i - 1].difficulty);
  const masmudiPieces = filterRepertoireItems(CLASSICAL_REPERTOIRE_PIECES, { iqaId: "iqa_masmudi_kabir" });
  const bashrafFull = buildClassicalPieceSectionDulab(bashrafs[0], "ALL");
  const allStepsHaveRisha = bashrafFull.steps.length > 0 && bashrafFull.steps.every((s) => s.risha === "↓" || s.risha === "↑");
  const iqaList = getUniqueRepertoireIqaIds(CLASSICAL_REPERTOIRE_PIECES);
  const labelsOk = langs.every((lg) => locDifficultyLabel(lg, 4) && locFormLabel(lg, "bashraf") && locRepertoireIqaShort(lg, "iqa_masmudi_kabir"));

  if (bashrafs.length < 2 || longas.length < 3 || samais.length < 4 || !isMonotonic || masmudiPieces.length < 2 || !allStepsHaveRisha || iqaList.length < 4 || !labelsOk || metaErrors > 0) {
    fail(`Validação v5.5.0 falhou (bashraf=${bashrafs.length}, longa=${longas.length}, samai=${samais.length}, monotonic=${isMonotonic}, metaErrors=${metaErrors})`);
  } else {
    ok(`Repertório Clássico v5.5.0 (${DULAB_CATALOG.length} Dulabs, ${longas.length} Longas, ${samais.length} Sama'is, ${bashrafs.length} Bashrafs · filtros · 6 idiomas) OK`);
  }
}

await runRepertoireReadingV530Tests();

async function runJazzRepertoireV550Tests() {
  console.log("\n=== 14. Repertório de Jazz Standards v5.5.0 (8 Peças · Grooves · Filtros · 6 Idiomas) ===");
  const { DB } = await import(`file://${path.join(ROOT, "js/core/database.js")}`);
  const {
    JAZZ_REPERTOIRE_PIECES,
    buildJazzPieceSectionDulab
  } = await import(`file://${path.join(ROOT, "js/core/jazzRepertoire.js")}`);
  const {
    sortRepertoireByDifficulty,
    filterRepertoireItems,
    computeDulabTimeline
  } = await import(`file://${path.join(ROOT, "js/core/dulabRepertoire.js")}`);
  const { locRepertoireText, locRepertoireSummary } = await import(`file://${path.join(ROOT, "js/core/i18nToolsLocales.js")}`);
  const { locJazzStyleLabel, locRepertoireIqaShort } = await import(`file://${path.join(ROOT, "js/core/i18nRepertoireLocales.js")}`);

  const validIqaIds = new Set(DB.iqaat.map((q) => q.id));
  const validScaleIds = new Set((DB.scales || []).map((s) => s.id));
  const langs = ["pt", "en", "es", "fr", "ar", "tr"];

  if (!validIqaIds.has("iqa_jazz_swing") || !validIqaIds.has("iqa_bossa_nova")) {
    fail("Grooves iqa_jazz_swing / iqa_bossa_nova ausentes em DB.iqaat");
  }
  if (JAZZ_REPERTOIRE_PIECES.length < 8) {
    fail(`JAZZ_REPERTOIRE_PIECES esperado >= 8, encontrado ${JAZZ_REPERTOIRE_PIECES.length}`);
  }

  let jErr = 0;
  for (const pc of JAZZ_REPERTOIRE_PIECES) {
    if (![1, 2, 3, 4].includes(Number(pc.difficulty))) { fail(`difficulty inválida em ${pc.id}`); jErr++; }
    if (!validIqaIds.has(pc.iqaId)) { fail(`iqaId inválido (${pc.iqaId}) em ${pc.id}`); jErr++; }
    if (!validScaleIds.has(pc.scaleId)) { fail(`scaleId inválido (${pc.scaleId}) em ${pc.id}`); jErr++; }
    const full = buildJazzPieceSectionDulab(pc, "ALL");
    const tl = computeDulabTimeline(full, { bpm: pc.defaultBpm, speed: 1, a4Hz: 440 });
    if (!full.steps.length || !tl.events.length || !full.steps.every((s) => s.risha === "↓" || s.risha === "↑")) {
      fail(`Timeline ou Risha inválida em ${pc.id}`);
      jErr++;
    }
    for (const lg of langs) {
      const tLoc = locRepertoireText(lg, pc.titlePt, pc.titleEn);
      const sLoc = locRepertoireSummary(lg, pc);
      if (!tLoc || !sLoc) { fail(`Tradução ausente [${lg}] em ${pc.id}`); jErr++; }
      if (lg !== "pt" && lg !== "en" && sLoc === pc.summaryEn) {
        fail(`Resumo Jazz sem tradução nativa [${lg}] em ${pc.id}`);
        jErr++;
      }
    }
  }

  const sortedJazz = sortRepertoireByDifficulty(JAZZ_REPERTOIRE_PIECES);
  const monotonic = sortedJazz.every((p, i) => i === 0 || p.difficulty >= sortedJazz[i - 1].difficulty);
  const bossaOnly = filterRepertoireItems(JAZZ_REPERTOIRE_PIECES, { formKey: "bossa" });
  const swingOnly = filterRepertoireItems(JAZZ_REPERTOIRE_PIECES, { iqaId: "iqa_jazz_swing" });
  const styleLabelsOk = langs.every((lg) => locJazzStyleLabel(lg, "bossa") && locRepertoireIqaShort(lg, "iqa_jazz_swing"));

  if (!monotonic || bossaOnly.length < 1 || swingOnly.length < 4 || !styleLabelsOk || jErr > 0) {
    fail(`Validação Jazz v5.5.0 falhou (monotonic=${monotonic}, bossa=${bossaOnly.length}, swing=${swingOnly.length}, jErr=${jErr})`);
  } else {
    ok(`Jazz Standards v5.5.0 (${JAZZ_REPERTOIRE_PIECES.length} peças c/ Risha ↓/↑, cifras, Swing/Bossa & 6 idiomas) OK`);
  const { STUDY_MODULES, getAllStudyLessons } = await import(`file://${path.join(ROOT, "js/core/studyGuide.js")}`);
  const { STUDY_DOSSIERS } = await import(`file://${path.join(ROOT, "js/core/studyDossiers.js")}`);
  const totalLessons = getAllStudyLessons().length;
  if (STUDY_MODULES.length < 24 || totalLessons < 72 || Object.keys(STUDY_DOSSIERS).length < 72) {
    fail(`Expansão curricular v5.5.0 incompleta: caps=${STUDY_MODULES.length}, lições=${totalLessons}, dossiês=${Object.keys(STUDY_DOSSIERS).length}`);
  } else {
    ok(`Expansão Curricular v5.5.0 (${STUDY_MODULES.length} capítulos · ${totalLessons} lições · ${Object.keys(STUDY_DOSSIERS).length} dossiês nos 6 idiomas) OK`);
  }
  }
}

await runClassicalRepertoireV550Tests();
await runJazzRepertoireV550Tests();

// 10d. Testes Unitários v5.4.0 — Taqsim & Setlist (Arco 4 Atos + SetlistStore + .oudpack)
async function runTaqsimSetlistV540Tests() {
  const { buildTaqsimArcBlueprint, createTaqsimSession } = await import(pathToFileURL(path.join(ROOT, "js/core/taqsimArcEngine.js")).href);
  const {
    createSetlist,
    addSetlistItem,
    moveSetlistItem,
    duplicateSetlist,
    detectTuningChangeBetween,
    captureStateToSetlistItem,
    loadSetlists
  } = await import(pathToFileURL(path.join(ROOT, "js/core/setlistStore.js")).href);
  const {
    buildOudpackPayload,
    inspectOudpackJson,
    mergeOudpackData,
    slugifyOudpackFilename
  } = await import(pathToFileURL(path.join(ROOT, "js/core/oudpackCodec.js")).href);
  const { DB } = await import(pathToFileURL(path.join(ROOT, "js/core/database.js")).href);

  // 1) Taqsim Arc Engine
  const rast = DB.maqamat.find((m) => m.id === "maqam_rast") || DB.maqamat[0];
  const bp = buildTaqsimArcBlueprint(rast, 0, DB);
  let fakeNow = 1000;
  const sess = createTaqsimSession({ blueprint: bp, durationMode: "2m", nowFn: () => fakeNow });
  sess.start();
  fakeNow += 5000;
  sess.feedNote({ absQ: 24, cents: 2, status: "IN_TUNE", source: "mic" });
  sess.feedNote({ absQ: 31, cents: -5, status: "IN_TUNE", source: "mic" });
  sess.recordModulation("maqam_hijaz", "Maqam Hijaz");
  fakeNow += 8000;
  sess.setAct(2, "manual");
  sess.feedNote({ absQ: 48, cents: 4, status: "IN_TUNE", source: "mic" });
  fakeNow += 4000;
  sess.setAct(3, "manual");
  sess.feedNote({ absQ: 24, cents: 1, status: "IN_TUNE", source: "mic" });
  const summary = sess.finish();
  if (!summary.reachedJawab || !summary.resolvedQafla || summary.modulationsUsed.length !== 1 || summary.accuracyPct < 90) {
    fail(`taqsimArcEngine.js falhou: ${JSON.stringify(summary)}`);
  } else {
    ok("taqsimArcEngine.js (Arco 4 atos Istihlal→Intiqal→Dhirwa→Qafla, modulação e diagnóstico final) OK");
  }

  // 2) Setlist Store + Alerta de Troca de Afinação
  const mem = new Map();
  const mockStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v))
  };
  const sl = createSetlist("Recital Damasco", {}, mockStorage);
  const itemA = captureStateToSetlistItem({ tuningId: "syrian_arabic_c_c", mode: "MAQAM", entityId: "maqam_rast", rootQ: 0, bpm: 96 }, { title: "Abertura Rast", stageNote: "Livre" });
  const itemB = captureStateToSetlistItem({ tuningId: "turkish_d_a", mode: "MAQAM", entityId: "maqam_hijaz", rootQ: 4, bpm: 112 }, { title: "Longa Hijaz" });
  const addedA = addSetlistItem(sl.id, itemA, mockStorage);
  const addedB = addSetlistItem(sl.id, itemB, mockStorage);
  moveSetlistItem(sl.id, addedB.id, -1, mockStorage);
  const dup = duplicateSetlist(sl.id, " (2)", mockStorage);
  const loaded = loadSetlists(mockStorage);
  const tunDiff = detectTuningChangeBetween(addedA, addedB);
  if (loaded.length !== 2 || !dup || loaded.find((x) => x.id === sl.id)?.items?.[0]?.id !== addedB.id || !tunDiff.changed) {
    fail(`setlistStore.js falhou: loaded=${loaded.length}, tunDiff=${JSON.stringify(tunDiff)}`);
  } else {
    ok("setlistStore.js (CRUD, captura de estado, reordenação, duplicação e alerta de troca de afinação) OK");
  }

  // 3) .oudpack Codec (round-trip + merge não destrutivo + guarda anti-payload)
  const pack = buildOudpackPayload({
    meta: { title: "Pacote Sírio", author: "Ustad", description: "Aula 1" },
    sources: {
      setlists: loaded.slice(0, 1),
      customTunings: [],
      customMaqamat: [],
      savedMotifs: [],
      snapshots: []
    }
  });
  const inspected = inspectOudpackJson(JSON.stringify(pack));
  const memTarget = new Map();
  const targetStorage = {
    getItem: (k) => (memTarget.has(k) ? memTarget.get(k) : null),
    setItem: (k, v) => memTarget.set(k, String(v))
  };
  createSetlist("Pessoal Existente", {}, targetStorage);
  const merged = inspected.ok
    ? mergeOudpackData(inspected.normalized, {
        loadSetlists: () => loadSetlists(targetStorage),
        persistSetlists: (list) => targetStorage.setItem("oud_setlists_v1", JSON.stringify(list)),
        loadSnapshots: () => [],
        persistSnapshots: () => {}
      })
    : null;
  const afterMerge = loadSetlists(targetStorage);
  const tooLarge = inspectOudpackJson("x".repeat(600 * 1024));
  const badSchema = inspectOudpackJson(JSON.stringify({ schema: "unknown/v0", content: {} }));
  const slugOk = slugifyOudpackFilename("Pacote Sírio #1") === "pacote-sirio-1.oudpack";
  if (!inspected.ok || !merged || merged.setlists !== 1 || afterMerge.length !== 2 || tooLarge.ok || tooLarge.error !== "FILE_TOO_LARGE" || badSchema.ok || !slugOk) {
    fail(`oudpackCodec.js falhou: inspected=${JSON.stringify(inspected?.ok)}, merged=${JSON.stringify(merged)}, afterMerge=${afterMerge.length}`);
  } else {
    ok("oudpackCodec.js (Round-trip oudpack/v1, merge não destrutivo por ID e guarda anti-payload 512KB) OK");
  }
}

await runTaqsimSetlistV540Tests();

// 10e. Testes Unitários v5.6.0 — Motor de Áudio & Expressividade do Oud (Fase 6)
async function runAudioExpressivityV560Tests() {
  console.log("\n=== 15. Motor de Áudio & Expressividade do Oud v5.6.0 (Fase 6) ===");
  const synth = await import(pathToFileURL(path.join(ROOT, "js/audio/synthEngine.js")).href);

  // 1) 4 Escolas Acústicas (Damasco / Cairo / Istambul / Bagdá) + mapeamento
  const profiles = synth.OUD_TIMBRE_PROFILES;
  const specSy = synth.getOudTimbreProfileSpec("syrian");
  const specEg = synth.getOudTimbreProfileSpec("egyptian");
  const specTr = synth.getOudTimbreProfileSpec("turkish");
  const specIr = synth.getOudTimbreProfileSpec("iraqi");
  const mappedOk =
    synth.mapTraditionToTimbreProfile("damascus") === "syrian" &&
    synth.mapTraditionToTimbreProfile("cairo") === "egyptian" &&
    synth.mapTraditionToTimbreProfile("istanbul") === "turkish" &&
    synth.mapTraditionToTimbreProfile("baghdad") === "iraqi" &&
    synth.mapTraditionToTimbreProfile("obsidian") === null;

  synth.setOudTimbreProfile("iraqi");
  const appliedIr = synth.getOudTimbreProfile();
  synth.setOudTimbreProfile("turkish");
  const appliedTr = synth.getOudTimbreProfile();
  synth.setOudTimbreProfile("syrian");

  const acousticContrastOk =
    profiles.length === 4 &&
    specTr.irDurationSec < specSy.irDurationSec &&
    specSy.irDurationSec < specEg.irDurationSec &&
    specEg.irDurationSec < specIr.irDurationSec &&
    specIr.sympatheticGain > specEg.sympatheticGain &&
    specEg.lowWarmthGain > specSy.lowWarmthGain &&
    specSy.lowWarmthGain > specTr.lowWarmthGain &&
    specTr.harshTrimHz > specSy.harshTrimHz &&
    specSy.harshTrimHz > specEg.harshTrimHz &&
    appliedIr === "iraqi" &&
    appliedTr === "turkish" &&
    mappedOk;

  if (!acousticContrastOk) {
    fail(`Perfis acústicos das 4 escolas falharam: sy=${JSON.stringify(specSy)} eg=${JSON.stringify(specEg)} tr=${JSON.stringify(specTr)} ir=${JSON.stringify(specIr)}`);
  } else {
    ok("Motor de Áudio v5.10.0 (4 escolas acústicas reais: Damasco, Cairo, Istambul e Bagdá) OK");
  }

  // 2) Ressonância Simpática de Cordas Soltas
  const arabCourses = [65.40639, 82.40689, 110.0, 146.83238, 195.99772, 261.62557];
  synth.setSympatheticOpenCourses(arabCourses);
  const sympEg = synth.computeSympatheticCouplings(220.0, arabCourses, "egyptian", true);
  const sympTr = synth.computeSympatheticCouplings(220.0, arabCourses, "turkish", true);
  const sympOff = synth.computeSympatheticCouplings(220.0, arabCourses, "egyptian", false);
  const sympDissonant = synth.computeSympatheticCouplings(241.5, arabCourses, "egyptian", true);
  const sympOk =
    sympEg.length >= 1 &&
    sympEg[0].harmonicKind === "octave_above" &&
    sympEg[0].gain > sympTr[0].gain &&
    sympOff.length === 0 &&
    sympDissonant.length === 0;

  if (!sympOk) {
    fail(`Ressonância simpática falhou: eg=${JSON.stringify(sympEg)} tr=${JSON.stringify(sympTr)} dis=${JSON.stringify(sympDissonant)}`);
  } else {
    ok("Ressonância Simpática de Cordas Soltas (acoplamento harmônico, contraste por escola e toggle) OK");
  }

  // 3) Ataque Orgânico de Risha em 2 Camadas + Round-Robin
  const rDownBass = synth.computeRishaAttackSpec(82.41, "DOWN", "syrian", 0, false);
  const rUpBass = synth.computeRishaAttackSpec(82.41, "UP", "syrian", 0, false);
  const rDownHigh = synth.computeRishaAttackSpec(329.63, "DOWN", "turkish", 1, false);
  const rRR0 = synth.computeRishaAttackSpec(220, "DOWN", "syrian", 0, false);
  const rRR1 = synth.computeRishaAttackSpec(220, "DOWN", "syrian", 1, false);
  const rishaOk =
    rDownBass.isWoundBass === true &&
    rDownBass.bridgeGain > rUpBass.bridgeGain &&
    rDownBass.pitchOvershoot > rUpBass.pitchOvershoot &&
    rUpBass.scrapeFreqHz > rDownBass.scrapeFreqHz &&
    rDownHigh.isTreble === true &&
    rRR0.playbackRate !== rRR1.playbackRate;

  if (!rishaOk) {
    fail(`Modelo orgânico de Risha falhou: down=${JSON.stringify(rDownBass)} up=${JSON.stringify(rUpBass)}`);
  } else {
    ok("Ataque Orgânico de Risha (2 camadas raspe+cavalete, ↓ Sadda vs ↑ Radda, bordões vs agudas e round-robin) OK");
  }

  // 4) Articulação de Trêmolo (Rash)
  const rashEg = synth.buildRashSchedule(1.4, { profile: "egyptian", contour: "swell" });
  const rashTr = synth.buildRashSchedule(1.4, { profile: "turkish", contour: "swell" });
  const altOk = rashTr.every((st, i) => st.dir === (i % 2 === 0 ? "DOWN" : "UP") && (i === 0 || st.timeSec > rashTr[i - 1].timeSec));
  const diag = synth.getAudioEngineDiagnostics();
  const rashOk =
    rashEg.length >= 10 &&
    rashTr.length > rashEg.length &&
    altOk &&
    typeof diag.sympatheticResonance === "boolean" &&
    diag.sympatheticCoursesCount === 6;

  if (!rashOk) {
    fail(`Articulação Rash / Diagnóstico falhou: egLen=${rashEg.length} trLen=${rashTr.length} alt=${altOk} diag=${JSON.stringify(diag)}`);
  } else {
    ok(`Articulação de Trêmolo Rash (Cairo ${rashEg.length} golpes vs Istambul ${rashTr.length} golpes, alternância ↓/↑ e telemetria) OK`);
  }
}

await runAudioExpressivityV560Tests();

// =========================================================================
// 16. Ciclo de Vida Áudio/Captura, Estabilidade & Anti-Redundância (v5.9.0)
// =========================================================================
async function runAudioLifecycleAndRedundancyV590Tests() {
  console.log("\n=== 16. Ciclo de Vida Áudio/Captura, Estabilidade & Anti-Redundância (v5.9.0) ===");

  const synth = await import(pathToFileURL(path.join(ROOT, "js/audio/synthEngine.js")).href);
  const pitch = await import(pathToFileURL(path.join(ROOT, "js/audio/pitchEngine.js")).href);
  const uiRt = await import(pathToFileURL(path.join(ROOT, "js/core/uiRuntime.js")).href);

  const walkJsLocal = (dir) => {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walkJsLocal(full));
      else if (entry.name.endsWith(".js")) out.push(full);
    }
    return out.sort();
  };

  // 16.1 Utilitários canônicos consolidados em uiRuntime.js
  const rtOk =
    uiRt.clampFinite(Number.NaN, 0, 10, 5) === 5 &&
    uiRt.clampFinite(Number.POSITIVE_INFINITY, 0, 10, 5) === 5 &&
    uiRt.clampFinite(25, 0, 10, 5) === 10 &&
    uiRt.clampFinite(-4, 0, 10, 5) === 0 &&
    uiRt.escapeXml('<a title="x&y">') === "&lt;a title=&quot;x&amp;y&quot;&gt;" &&
    uiRt.formatMmSs(65) === "1:05" &&
    uiRt.formatMmSs(65, { padMinutes: true }) === "01:05" &&
    uiRt.formatMmSs(-10) === "0:00" &&
    Math.abs(uiRt.computeRootFreqHz(0, 440) - 130.81278265) < 1e-4 &&
    Math.abs(uiRt.computeRootFreqHz(24, 440) - 130.81278265) < 1e-4 &&
    uiRt.computeRootFreqHz(0, 432) < uiRt.computeRootFreqHz(0, 440) &&
    uiRt.parseCourseLabel("6ª C").ord === "6ª" &&
    uiRt.parseCourseLabel("6ª C").note === "C";

  if (!rtOk) {
    fail("Utilitários canônicos consolidados em uiRuntime.js falharam");
  } else {
    ok("uiRuntime.js (clampFinite, escapeXml, formatMmSs, computeRootFreqHz, parseCourseLabel) OK");
  }

  // 16.2 synthEngine.js: tokens de geração, idempotência, anti-NaN e telemetria expandida
  const d0 = synth.getAudioEngineDiagnostics();
  const hasTelemetryFields =
    typeof d0.rebuildCount === "number" &&
    typeof d0.activeSequenceTimers === "number" &&
    typeof d0.activeIqaBeatTimers === "number" &&
    typeof d0.activeRashCount === "number" &&
    typeof d0.activeSlideCount === "number" &&
    typeof d0.clockCheckPending === "boolean" &&
    typeof d0.idleSuspendArmed === "boolean" &&
    typeof d0.sequenceGeneration === "number" &&
    typeof d0.droneGeneration === "number" &&
    typeof d0.iqaSessionToken === "number";

  synth.clearSequenceTimers();
  synth.clearSequenceTimers();
  const d1 = synth.getAudioEngineDiagnostics();

  synth.stopDroneAudio();
  synth.stopDroneAudio();
  const d2 = synth.getAudioEngineDiagnostics();

  synth.stopIqaEngine();
  synth.stopIqaEngine();
  const d3 = synth.getAudioEngineDiagnostics();

  let noThrowOnBadInputs = true;
  try {
    synth.playPluckedNote(Number.NaN, Number.POSITIVE_INFINITY, Number.NaN);
    synth.playPluckedNote(-50, 1, 0.5);
    const badSlide = synth.startStringSlide(Number.NaN, Number.POSITIVE_INFINITY);
    badSlide.updateFreq(Number.NaN);
    badSlide.stop();
    synth.playScaleSequence(0, []);
    synth.playTaqsimPhrase(0, []);
    synth.scheduleCadenceSequence(-3, () => {});
  } catch {
    noThrowOnBadInputs = false;
  }

  const prevMix = synth.getStudioMixerLevels();
  const afterBadMix = synth.setStudioMixerLevels({ oud: Number.NaN, drone: Number.POSITIVE_INFINITY, iqa: -5, room: 99 });
  const mixClampedOk =
    afterBadMix.oud === prevMix.oud &&
    afterBadMix.drone === prevMix.drone &&
    afterBadMix.iqa === 0 &&
    afterBadMix.room === 1.5;
  synth.setStudioMixerLevels(prevMix);

  const prevA4 = synth.getReferenceA4Hz();
  const a4NaN = synth.setReferenceA4Hz(Number.NaN);
  const a4ClampedHigh = synth.setReferenceA4Hz(999);
  const a4ClampedLow = synth.setReferenceA4Hz(100);
  synth.setReferenceA4Hz(prevA4);

  const synthHardenedOk =
    hasTelemetryFields &&
    d1.sequenceGeneration === d0.sequenceGeneration + 2 &&
    d2.droneGeneration === d1.droneGeneration + 2 &&
    d3.iqaSessionToken === d2.iqaSessionToken + 2 &&
    d3.activeSequenceTimers === 0 &&
    d3.activeIqaBeatTimers === 0 &&
    noThrowOnBadInputs &&
    mixClampedOk &&
    a4NaN === 440 &&
    a4ClampedHigh === 446 &&
    a4ClampedLow === 415;

  if (!synthHardenedOk) {
    fail("synthEngine.js ciclo de vida / tokens / anti-NaN falhou: " + JSON.stringify({ d0, d3 }));
  } else {
    ok("synthEngine.js (tokens de sessão, idempotência stop*, guards anti-NaN e telemetria expandida) OK");
  }

  // 16.3 pitchEngine.js: diagnóstico, idempotência, anti-NaN e boot seguro sem browser
  const p0 = pitch.getPitchEngineDiagnostics();
  pitch.stopPitchListening();
  pitch.stopPitchListening();
  const p1 = pitch.getPitchEngineDiagnostics();

  const prevGate = pitch.getPitchNoiseGate();
  pitch.setPitchNoiseGate(Number.NaN);
  const gateAfterNaN = pitch.getPitchNoiseGate();
  pitch.setPitchNoiseGate(0.99);
  const gateClamped = pitch.getPitchNoiseGate();
  pitch.setPitchNoiseGate(prevGate);

  const prevPitchA4 = pitch.getPitchReferenceA4Hz();
  const nextPitchA4 = pitch.setPitchReferenceA4Hz(432);
  pitch.setPitchReferenceA4Hz(prevPitchA4);

  let errCode = null;
  const startRes = await pitch.startPitchListening({
    getState: () => ({}),
    onDetection: () => {},
    onError: (c) => { errCode = c; }
  });
  const p2 = pitch.getPitchEngineDiagnostics();

  const pitchHardenedOk =
    typeof p0.captureSessionToken === "number" &&
    p1.captureSessionToken === p0.captureSessionToken + 2 &&
    gateAfterNaN === prevGate &&
    gateClamped === 0.08 &&
    nextPitchA4 === 432 &&
    startRes === false &&
    errCode === "UNSUPPORTED" &&
    p2.listening === false &&
    p2.starting === false &&
    p2.hasActiveStream === false;

  if (!pitchHardenedOk) {
    fail("pitchEngine.js ciclo de vida / anti-NaN falhou: " + JSON.stringify({ p0, p2, errCode }));
  } else {
    ok("pitchEngine.js (captureSessionToken, stop idempotente, guards anti-NaN e diagnóstico) OK");
  }

  // 16.4 Auditoria estática anti-redundância e invariantes de ciclo de vida
  const jsFiles = walkJsLocal(path.join(ROOT, "js"));
  const canonicalNames = ["escapeXml", "formatMmSs", "gateRmsToVuPct", "parseCourseLabel", "getRootFreqHz"];
  const redeclared = [];
  for (const full of jsFiles) {
    const rel = path.relative(ROOT, full);
    if (rel === "js/core/uiRuntime.js" || rel === "js/ui/tunerController.js") continue;
    const src = fs.readFileSync(full, "utf8");
    for (const fnName of canonicalNames) {
      if (new RegExp("^\\s*(?:export\\s+)?(?:async\\s+)?function\\s+" + fnName + "\\s*\\(", "m").test(src)) {
        redeclared.push(fnName + " em " + rel);
      }
    }
  }

  const mainSrcCheck = fs.readFileSync(path.join(ROOT, "js/main.js"), "utf8");
  const mainVisCount = (mainSrcCheck.match(/addEventListener\s*\(\s*["']visibilitychange["']/g) || []).length;
  const mainWrapperCount = (mainSrcCheck.match(/\(\s*\.\.\.args\s*\)\s*=>\s*[A-Za-z_$][\w$]*\s*\(\s*\.\.\.args\s*\)/g) || []).length;
  const mainHasSafePanic = mainSrcCheck.includes("stopDroneAudio(") && mainSrcCheck.includes("cancelPendingLivePitchFrame()");
  const mainHasAtomicBpm = !mainSrcCheck.includes("state.iqaPlaying");

  const redundancyOk =
    redeclared.length === 0 &&
    mainVisCount === 1 &&
    mainWrapperCount <= 8 &&
    mainHasSafePanic &&
    mainHasAtomicBpm;

  if (!redundancyOk) {
    fail("Auditoria anti-redundância falhou: " + JSON.stringify({ redeclared, mainVisCount, mainWrapperCount, mainHasSafePanic, mainHasAtomicBpm }));
  } else {
    ok("Auditoria anti-redundância & ciclo de vida OK (0 funções canônicas duplicadas, 1 visibilitychange em main.js, " + mainWrapperCount + " wrappers residuais, Panic & BPM atômicos)");
  }
}

await runAudioLifecycleAndRedundancyV590Tests();

// ============================================================================
// 17. Escuta Ativa, Sub-Oitava, Ataque Risha & Mapeamento no Braço (v5.11.0)
// ============================================================================
async function runLivePitchAndNeckMappingV511Tests() {
  console.log("\n=== 17. Escuta Ativa, Sub-Oitava, Ataque Risha & Mapeamento no Braço (v5.11.0) ===");
  const {
    detectPitchYIN,
    evaluateRishaAttackFilter,
    setBassSubHarmonicBias,
    getBassSubHarmonicBias
  } = await import(`file://${path.join(ROOT, "js/audio/pitchEngine.js")}`);
  const {
    rankLivePitchCandidates,
    pushLiveNeckTrailNode,
    setLivePitchOverlayPrefs,
    getLivePitchOverlayPrefs
  } = await import(`file://${path.join(ROOT, "js/ui/neckLivePitchOverlay.js")}`);

  const SR = 48000;
  const N = 4096;
  const synth = (f0, harmonics) => {
    const buf = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const t = i / SR;
      let s = 0;
      for (const [m, a, ph = 0] of harmonics) {
        s += a * Math.sin(2 * Math.PI * f0 * m * t + ph);
      }
      buf[i] = s * 0.12;
    }
    return buf;
  };

  // 17.1 Discriminador anti-oitava nos bordões (G2 5ª ordem vs G3 2ª ordem + bordão C2)
  setBassSubHarmonicBias("BALANCED");
  const g2Strong2nd = detectPitchYIN(synth(98, [[1, 0.25], [2, 1.0, 0.4], [3, 0.42, 1.1], [4, 0.35], [5, 0.22]]), SR, 0.005);
  const g3Real = detectPitchYIN(synth(196, [[1, 0.85], [2, 0.65, 0.3], [3, 0.35, 1.2], [4, 0.2]]), SR, 0.005);
  const c2Strong3rd = detectPitchYIN(synth(65.41, [[1, 0.18], [2, 0.52, 0.5], [3, 1.0, 1.0], [4, 0.42], [5, 0.25]]), SR, 0.005);
  const subOctaveOk =
    Boolean(g2Strong2nd) && Math.abs(1200 * Math.log2(g2Strong2nd.freqHz / 98)) <= 15 &&
    Boolean(g3Real) && Math.abs(1200 * Math.log2(g3Real.freqHz / 196)) <= 15 &&
    Boolean(c2Strong3rd) && Math.abs(1200 * Math.log2(c2Strong3rd.freqHz / 65.41)) <= 18;
  if (!subOctaveOk) {
    fail("Sub-oitava YIN falhou: " + JSON.stringify({ g2Strong2nd, g3Real, c2Strong3rd }));
  } else {
    ok("pitchEngine.js sub-oitava Goertzel (G2 5ª ordem vs G3 2ª ordem e bordão C2) OK");
  }

  // 17.2 Filtro de transiente de ataque da Risha + perfis Bass Bias
  const atkTurvo = evaluateRishaAttackFilter({ rms: 0.09, clarity: 0.76 }, 0.002, 1000, 0, 0.008);
  const atkLimpo = evaluateRishaAttackFilter({ rms: 0.09, clarity: 0.95 }, 0.002, 1000, 0, 0.008);
  const atkDepois = evaluateRishaAttackFilter({ rms: 0.08, clarity: 0.86 }, atkTurvo.nextPrevRms, 1044, atkTurvo.nextBlankUntilTs, 0.008);
  setBassSubHarmonicBias("BASS_BOOST");
  const boostG2 = detectPitchYIN(synth(98, [[1, 0.06], [2, 1.0], [3, 0.21], [4, 0.35], [5, 0.08]]), SR, 0.005);
  const boostG3 = detectPitchYIN(synth(196, [[1, 0.9], [2, 0.6], [3, 0.3]]), SR, 0.005);
  const biasSaved = getBassSubHarmonicBias() === "BASS_BOOST";
  setBassSubHarmonicBias("BALANCED");
  const rishaAndBiasOk =
    atkTurvo.isOnset === true &&
    atkTurvo.suppressFrame === true &&
    atkLimpo.suppressFrame === false &&
    atkDepois.suppressFrame === false &&
    biasSaved &&
    Boolean(boostG2) && Math.abs(boostG2.freqHz - 98) < 2 &&
    Boolean(boostG3) && Math.abs(boostG3.freqHz - 196) < 2;
  if (!rishaAndBiasOk) {
    fail("Filtro de ataque Risha / Bass Bias falhou");
  } else {
    ok("pitchEngine.js (filtro de transiente Risha + Bass Bias BALANCED/BASS_BOOST/STRICT_TREBLE) OK");
  }

  // 17.3 Ranking de uníssonos (Auto vs Presas + continuidade) e Trilha Melódica Viva (4 nós + TTL)
  const unisons = [
    { course: 2, qFromNut: 0, inBox: true },
    { course: 3, qFromNut: 10, inBox: true }
  ];
  const rAuto = rankLivePitchCandidates(unisons, { centerQ: 4, targetAbsQ: 38, preferStopped: false, lastAnchor: null });
  const rStopped = rankLivePitchCandidates(unisons, { centerQ: 4, targetAbsQ: 38, preferStopped: true, lastAnchor: null });
  const rCont = rankLivePitchCandidates(unisons, { centerQ: 4, targetAbsQ: 38, preferStopped: false, lastAnchor: { course: 3, qFromNut: 8, absQ: 36 } });
  let trail = [];
  for (const [i, absQ] of [14, 14, 18, 21, 28, 32].entries()) {
    trail = pushLiveNeckTrailNode(trail, { x: 100 + i * 20, y: 90, course: 4, qFromNut: i, absQ, noteName: "N" + absQ, ts: 1000 + i * 300 }, 1000 + i * 300);
  }
  const pruned = pushLiveNeckTrailNode(trail, { x: 300, y: 90, course: 2, qFromNut: 0, absQ: 38, noteName: "G", ts: 9500 }, 9500);
  setLivePitchOverlayPrefs({ preferStopped: false, showUnisonRings: true, showLiveTrail: true });
  const prefs = getLivePitchOverlayPrefs();
  const mappingOk =
    rAuto[0].course === 2 &&
    rStopped[0].course === 3 &&
    rCont[0].course === 3 &&
    trail.length === 4 &&
    trail[0].absQ === 18 &&
    pruned.length === 1 &&
    prefs.showLiveTrail === true &&
    prefs.showUnisonRings === true;
  if (!mappingOk) {
    fail("neckLivePitchOverlay.js ranking/trilha falhou");
  } else {
    ok("neckLivePitchOverlay.js (uníssonos Auto/Presas, continuidade de mão e trilha viva 4 nós/TTL) OK");
  }
}

await runLivePitchAndNeckMappingV511Tests();


console.log("");
if (failures > 0) {
  console.error(`❌ Validação falhou com ${failures} erro(s).`);
  process.exit(1);
} else {
  console.log("✅ Todos os testes de integridade do App Oud Visualizer passaram!");
}
