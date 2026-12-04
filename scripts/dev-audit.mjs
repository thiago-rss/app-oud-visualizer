#!/usr/bin/env node
/**
 * dev-audit.mjs — Comandos rápidos de análise e confiabilidade para desenvolvimento
 *
 * Modos disponíveis:
 *   --syntax      Checa sintaxe JS de todos os módulos (js/, sw.js, scripts/)
 *   --audio       Executa bateria focada de ciclo de vida, agendamento e captura
 *   --redundancy  Audita funções duplicadas, listeners de ciclo de vida, wrappers e timers
 *   --metrics     Exibe métricas gerais de arquitetura e cobertura offline
 *   --all         Executa todos os modos acima em sequência
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const args = new Set(process.argv.slice(2));
const runAll = args.size === 0 || args.has("--all");
let failures = 0;

function ok(msg) {
  console.log("  ✓ " + msg);
}
function warn(msg) {
  console.log("  ⚠ " + msg);
}
function fail(msg) {
  console.error("  ✕ " + msg);
  failures += 1;
}

function walkJs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJs(full));
    else if (entry.name.endsWith(".js") || entry.name.endsWith(".mjs")) out.push(full);
  }
  return out.sort();
}

function runSyntaxAudit() {
  console.log("\n=== [dev-audit] Sintaxe JS/MJS (node --check) ===");
  const files = [
    ...walkJs(path.join(ROOT, "js")),
    path.join(ROOT, "sw.js"),
    ...walkJs(path.join(ROOT, "scripts"))
  ];
  for (const f of files) {
    try {
      execFileSync(process.execPath, ["--check", f], { stdio: "pipe" });
    } catch (err) {
      fail(path.relative(ROOT, f) + ": " + (err.stderr?.toString() || err.message));
    }
  }
  ok(files.length + " arquivos JS/MJS validados com sucesso");
}

async function runAudioFocusAudit() {
  console.log("\n=== [dev-audit] Bateria Focada de Áudio, Captura & Ciclo de Vida ===");
  const synth = await import(pathToFileURL(path.join(ROOT, "js/audio/synthEngine.js")).href);
  const pitch = await import(pathToFileURL(path.join(ROOT, "js/audio/pitchEngine.js")).href);
  const guard = await import(pathToFileURL(path.join(ROOT, "js/core/mobileAudioGuard.js")).href);

  const s0 = synth.getAudioEngineDiagnostics();
  synth.clearSequenceTimers();
  synth.stopDroneAudio();
  synth.stopIqaEngine();
  const s1 = synth.getAudioEngineDiagnostics();
  if (
    s1.sequenceGeneration === s0.sequenceGeneration + 1 &&
    s1.droneGeneration === s0.droneGeneration + 1 &&
    s1.iqaSessionToken === s0.iqaSessionToken + 1 &&
    s1.activeSequenceTimers === 0 &&
    s1.activeIqaBeatTimers === 0
  ) {
    ok("Tokens de geração (sequence / drone / iqa) monotônicos e timers zerados");
  } else {
    fail("Tokens de geração em synthEngine.js inconsistentes");
  }

  const prevMix = synth.getStudioMixerLevels();
  const m = synth.setStudioMixerLevels({ oud: Number.NaN, drone: Number.NEGATIVE_INFINITY, iqa: 99, room: -2 });
  synth.setStudioMixerLevels(prevMix);
  const prevGate = pitch.getPitchNoiseGate();
  pitch.setPitchNoiseGate(Number.NaN);
  const gAfter = pitch.getPitchNoiseGate();
  pitch.setPitchNoiseGate(prevGate);
  if (m.oud === prevMix.oud && m.drone === prevMix.drone && m.iqa === 1.5 && m.room === 0 && gAfter === prevGate) {
    ok("Blindagem numérica anti-NaN / clamping de mixer e noise gate OK");
  } else {
    fail("Falha na blindagem numérica de mixer/noise gate");
  }

  const mg = guard.createMobileSessionGuard();
  mg.markResumedNow(1000);
  const suppressed = mg.isInAntiBurstWindow(1100, 260);
  const allowed = !mg.isInAntiBurstWindow(1400, 260);
  if (suppressed && allowed) {
    ok("mobileAudioGuard janela anti-burst (260 ms) OK");
  } else {
    fail("mobileAudioGuard anti-burst falhou");
  }

  const p0 = pitch.getPitchEngineDiagnostics();
  pitch.stopPitchListening();
  const p1 = pitch.getPitchEngineDiagnostics();
  if (p1.captureSessionToken === p0.captureSessionToken + 1 && !p1.listening && !p1.starting) {
    ok("pitchEngine captureSessionToken e stop idempotente OK");
  } else {
    fail("pitchEngine diagnóstico inconsistente");
  }
}

function runRedundancyAudit() {
  console.log("\n=== [dev-audit] Auditoria de Redundâncias, Listeners & Wrappers ===");
  const jsFiles = walkJs(path.join(ROOT, "js"));
  const fnMap = new Map();
  let totalWrappers = 0;
  let mainVisListeners = 0;

  for (const f of jsFiles) {
    const rel = path.relative(ROOT, f);
    const lines = fs.readFileSync(f, "utf8").split("\n");
    lines.forEach((line, idx) => {
      const m = line.match(/^\s*(?:export\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/);
      if (m) {
        const list = fnMap.get(m[1]) || [];
        list.push(rel + ":" + (idx + 1));
        fnMap.set(m[1], list);
      }
      if (/\(\s*\.\.\.args\s*\)\s*=>\s*[A-Za-z_$][\w$]*\s*\(\s*\.\.\.args\s*\)/.test(line)) {
        totalWrappers += 1;
      }
      if (rel === "js/main.js" && /addEventListener\s*\(\s*["']visibilitychange["']/.test(line)) {
        mainVisListeners += 1;
      }
    });
  }

  const forbiddenDuplicates = ["escapeXml", "formatMmSs", "gateRmsToVuPct", "parseCourseLabel", "getRootFreqHz"];
  const badDups = forbiddenDuplicates.filter((n) => (fnMap.get(n)?.length || 0) > 1);
  if (badDups.length === 0) {
    ok("0 utilitários canônicos duplicados (escapeXml, formatMmSs, gateRmsToVuPct, parseCourseLabel, getRootFreqHz)");
  } else {
    fail("Utilitários canônicos duplicados encontrados: " + badDups.join(", "));
  }

  if (mainVisListeners === 1) {
    ok("js/main.js mantém listener único de visibilitychange");
  } else {
    fail("js/main.js tem " + mainVisListeners + " listeners de visibilitychange (esperado: 1)");
  }

  if (totalWrappers <= 8) {
    ok("Wrappers pass-through '(...args) => fn(...args)' sob controle (" + totalWrappers + ")");
  } else {
    warn("Wrappers pass-through elevados (" + totalWrappers + ")");
  }
}

function runMetricsReport() {
  console.log("\n=== [dev-audit] Métricas Estruturais do Projeto ===");
  const jsFiles = walkJs(path.join(ROOT, "js"));
  const totalLines = jsFiles.reduce((acc, f) => acc + fs.readFileSync(f, "utf8").split("\n").length, 0);
  const swSrc = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const cacheName = swSrc.match(/CACHE_NAME\s*=\s*["']([^"']+)["']/)?.[1] || "?";
  const coreAssetsCount = (swSrc.match(/"\.\/[^"]+"/g) || []).length;
  ok("Módulos JS em js/: " + jsFiles.length + " arquivos (" + totalLines.toLocaleString("en-US") + " linhas)");
  ok("Service Worker: " + cacheName + " (" + coreAssetsCount + " assets em CORE_ASSETS)");
}

if (runAll || args.has("--syntax")) runSyntaxAudit();
if (runAll || args.has("--audio")) await runAudioFocusAudit();
if (runAll || args.has("--redundancy")) runRedundancyAudit();
if (runAll || args.has("--metrics")) runMetricsReport();

console.log("");
if (failures > 0) {
  console.error("❌ dev-audit falhou com " + failures + " erro(s).");
  process.exit(1);
}
console.log("✅ dev-audit aprovado!");
