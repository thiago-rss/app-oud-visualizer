// @ts-check
/**
 * Motor do Coach de Arco de Taqsim em 4 Atos (v5.4.0)
 * 1. Istihlal (Abertura no Qarar & Jins inferior)
 * 2. Tawassu' / Intiqal (Desenvolvimento no Ghammaz & Modulação)
 * 3. Dhirwa (Clímax no Jawab / oitava aguda)
 * 4. Qafla (Retorno ao Jins de origem & resolução estável no Qarar)
 */

export const TAQSIM_ACTS = Object.freeze([
  { id: "istihlal", index: 0, ratio: 0.25, nameKey: "tqAct1Name", goalKey: "tqAct1Goal" },
  { id: "intiqal", index: 1, ratio: 0.35, nameKey: "tqAct2Name", goalKey: "tqAct2Goal" },
  { id: "dhirwa", index: 2, ratio: 0.20, nameKey: "tqAct3Name", goalKey: "tqAct3Goal" },
  { id: "qafla", index: 3, ratio: 0.20, nameKey: "tqAct4Name", goalKey: "tqAct4Goal" }
]);

export const TAQSIM_DURATION_PRESETS = Object.freeze({
  "2m": 120,
  "4m": 240,
  "free": 0
});

/**
 * @param {number} n
 * @returns {number}
 */
function mod24(n) {
  return ((Math.round(Number(n) || 0) % 24) + 24) % 24;
}

/**
 * Extrai a planta modal do arco de Taqsim para o Maqam/Entidade ativa.
 * @param {any} entity
 * @param {number} rootQ
 * @param {any} db
 */
export function buildTaqsimArcBlueprint(entity, rootQ = 0, db = null) {
  const safeRootQ = mod24(rootQ);
  const rawIntervals = Array.isArray(entity?.intervals_asc) && entity.intervals_asc.length
    ? entity.intervals_asc
    : (Array.isArray(entity?.intervals) && entity.intervals.length
      ? entity.intervals
      : [0, 4, 7, 10, 14, 18, 21, 24]);

  const intervals = Array.from(new Set(rawIntervals.map((x) => Math.max(0, Math.round(Number(x) || 0))))).sort((a, b) => a - b);
  const centsDev = entity?.cents_dev && typeof entity.cents_dev === "object" ? entity.cents_dev : {};

  // Jins inferior: primeiros 4 graus (ou graus <= 10q)
  const lowerDegrees = intervals.filter((q) => q <= 10).slice(0, 4);
  if (!lowerDegrees.includes(0)) lowerDegrees.unshift(0);

  // Ghammaz: grau pivô (tipicamente 10q ou 14q; ou o 4º/5º grau da escala)
  const ghammazQ = intervals.includes(14)
    ? 14
    : (intervals.includes(10) ? 10 : (intervals[Math.min(3, intervals.length - 1)] ?? 10));

  // Graus de desenvolvimento (entre o Jins inferior e a oitava)
  const midDegrees = intervals.filter((q) => q >= Math.min(7, ghammazQ) && q <= 21);
  if (!midDegrees.includes(ghammazQ)) midDegrees.unshift(ghammazQ);

  // Graus característicos/microtonais (quartos de tom ímpares ou com cents_dev definido)
  const microDegrees = intervals.filter((q) => q > 0 && q < 24 && (q % 2 === 1 || typeof centsDev[String(q)] === "number"));

  // Rotas de modulação sugeridas
  /** @type {{ id: string, name: string, pivotQ: number, targetMode: string }[]} */
  const suggestedModulations = [];
  const allMaqamat = Array.isArray(db?.maqamat) ? db.maqamat : [];
  const findById = (id) => allMaqamat.find((m) => m.id === id);

  if (Array.isArray(entity?.modulations)) {
    for (const mod of entity.modulations) {
      const targetId = mod?.targetId || mod?.maqamId || mod?.id;
      const found = targetId ? findById(targetId) : null;
      if (found && found.id !== entity?.id) {
        suggestedModulations.push({
          id: found.id,
          name: String(found.name || found.id).replace(/^\[.*?\]\s*/, ""),
          pivotQ: Number.isFinite(mod?.pivotQ) ? Number(mod.pivotQ) : ghammazQ,
          targetMode: "MAQAM"
        });
      }
      if (suggestedModulations.length >= 3) break;
    }
  }

  // Fallback pedagógico se a entidade não listar modulations explícitas
  if (suggestedModulations.length < 2 && allMaqamat.length > 1) {
    const preferred = ["maqam_hijaz", "maqam_nahawand", "maqam_bayati", "maqam_rast", "maqam_saba", "maqam_kurd"];
    for (const pid of preferred) {
      if (pid === entity?.id) continue;
      if (suggestedModulations.some((x) => x.id === pid)) continue;
      const found = findById(pid);
      if (found) {
        suggestedModulations.push({
          id: found.id,
          name: String(found.name || found.id).replace(/^\[.*?\]\s*/, ""),
          pivotQ: ghammazQ,
          targetMode: "MAQAM"
        });
      }
      if (suggestedModulations.length >= 3) break;
    }
  }

  // Alvos por ato (em relQ a partir da tônica; dhirwa aceita oitava >= 20q ou 24q)
  const actTargets = [
    lowerDegrees.slice(0, 4),
    Array.from(new Set([ghammazQ, ...midDegrees.slice(0, 3)])).slice(0, 4),
    [24, Math.max(18, ghammazQ + 7), 21].filter((v, i, arr) => arr.indexOf(v) === i),
    [lowerDegrees[2] ?? lowerDegrees[1] ?? 4, lowerDegrees[1] ?? 4, 0].filter((v, i, arr) => arr.indexOf(v) === i)
  ];

  return {
    entityId: entity?.id || "maqam_rast",
    entityName: String(entity?.name || "Maqam Rast").replace(/^\[.*?\]\s*/, ""),
    rootQ: safeRootQ,
    intervals,
    lowerDegrees,
    ghammazQ,
    microDegrees,
    centsDev,
    actTargets,
    suggestedModulations
  };
}

/**
 * Cria uma sessão controlável do Coach de Arco de Taqsim.
 * @param {{ blueprint: ReturnType<typeof buildTaqsimArcBlueprint>, durationMode?: "2m" | "4m" | "free", nowFn?: () => number }} opts
 */
export function createTaqsimSession(opts) {
  const blueprint = opts.blueprint;
  const durationMode = opts.durationMode && opts.durationMode in TAQSIM_DURATION_PRESETS ? opts.durationMode : "2m";
  const nowFn = typeof opts.nowFn === "function" ? opts.nowFn : () => Date.now();
  const totalBudgetMs = TAQSIM_DURATION_PRESETS[durationMode] * 1000;

  let status = /** @type {"idle" | "running" | "paused" | "finished"} */ ("idle");
  let activeActIndex = 0;
  let lastTickMs = 0;
  let elapsedMs = 0;
  const actTimesMs = [0, 0, 0, 0];
  /** @type {Set<number>[]} */
  const actHitTargets = [new Set(), new Set(), new Set(), new Set()];
  /** @type {{ atMs: number, fromAct: number, toAct: number, reason: string }[]} */
  const transitions = [];
  /** @type {{ id: string, name: string, atMs: number }[]} */
  const modulationsUsed = [];

  let totalSamples = 0;
  let inTuneSamples = 0;
  let absCentsSum = 0;
  let maxAbsQ = -Infinity;
  let minAbsQ = Infinity;
  let reachedJawab = false;
  let qaflaRootRestHits = 0;
  let lastSource = /** @type {"mic" | "virtual"} */ ("virtual");
  let lastDetectedLabel = "";

  /** @type {Map<number, { hits: number, absCentsSum: number, signedCentsSum: number }>} */
  const degreeStats = new Map();

  function accumulateTime() {
    if (status !== "running") return;
    const now = nowFn();
    const delta = Math.max(0, Math.min(5000, now - lastTickMs));
    elapsedMs += delta;
    actTimesMs[activeActIndex] += delta;
    lastTickMs = now;
  }

  function start() {
    if (status === "finished") return getSnapshot();
    status = "running";
    lastTickMs = nowFn();
    return getSnapshot();
  }

  function pause() {
    accumulateTime();
    if (status === "running") status = "paused";
    return getSnapshot();
  }

  function resume() {
    if (status === "paused") {
      status = "running";
      lastTickMs = nowFn();
    }
    return getSnapshot();
  }

  /**
   * @param {number} idx
   * @param {string} [reason]
   */
  function setAct(idx, reason = "manual") {
    accumulateTime();
    const clamped = Math.max(0, Math.min(3, Math.trunc(idx)));
    if (clamped !== activeActIndex) {
      transitions.push({ atMs: elapsedMs, fromAct: activeActIndex, toAct: clamped, reason });
      activeActIndex = clamped;
    }
    return getSnapshot();
  }

  function nextAct(reason = "manual") {
    if (activeActIndex < 3) {
      return setAct(activeActIndex + 1, reason);
    }
    return finish();
  }

  /**
   * @param {string} id
   * @param {string} name
   */
  function recordModulation(id, name) {
    accumulateTime();
    modulationsUsed.push({ id, name, atMs: elapsedMs });
    // Se estava no Istihlal, modulação natural avança para Intiqal
    if (activeActIndex === 0) {
      setAct(1, "modulation");
    }
    return getSnapshot();
  }

  /**
   * Alimenta uma nota tocada (YIN mic/DI ou clique/deslize virtual no braço).
   * @param {{ absQ?: number | null, relQ?: number | null, cents?: number, status?: string, label?: string, source?: "mic" | "virtual" }} sample
   */
  function feedNote(sample) {
    if (status !== "running" || !sample) return getSnapshot();
    accumulateTime();

    const absQ = Number.isFinite(sample.absQ) ? Number(sample.absQ) : null;
    const relQ = Number.isFinite(sample.relQ)
      ? mod24(Number(sample.relQ))
      : (absQ !== null ? mod24(absQ - blueprint.rootQ) : null);

    if (relQ === null) return getSnapshot();

    lastSource = sample.source === "mic" ? "mic" : "virtual";
    if (sample.label) lastDetectedLabel = String(sample.label);

    const centsVal = Number.isFinite(sample.cents) ? Number(sample.cents) : 0;
    const absCents = Math.abs(centsVal);
    totalSamples += 1;
    absCentsSum += absCents;
    const isGood = sample.status === "IN_TUNE" || sample.status === "OK" || absCents <= 18;
    if (isGood) inTuneSamples += 1;

    const prevStat = degreeStats.get(relQ) || { hits: 0, absCentsSum: 0, signedCentsSum: 0 };
    prevStat.hits += 1;
    prevStat.absCentsSum += absCents;
    prevStat.signedCentsSum += centsVal;
    degreeStats.set(relQ, prevStat);

    if (absQ !== null) {
      if (absQ > maxAbsQ) maxAbsQ = absQ;
      if (absQ < minAbsQ) minAbsQ = absQ;
      // Clímax no Jawab: span >= 20q (~sexta/oitava acima do grave tocado) ou registro agudo >= 44q
      if ((maxAbsQ - minAbsQ) >= 20 || absQ >= 44) {
        reachedJawab = true;
      }
    }

    // Verifica acertos contra alvos do ato atual
    const targets = blueprint.actTargets[activeActIndex] || [];
    for (const tq of targets) {
      const tMod = mod24(tq);
      if (relQ === tMod) {
        // No ato Dhirwa (index 2), exigir registro agudo ou qualquer acerto se virtual sem absQ
        if (activeActIndex === 2 && tq === 24) {
          if (reachedJawab || absQ === null || absQ >= 42) {
            actHitTargets[2].add(tq);
          }
        } else {
          actHitTargets[activeActIndex].add(tq);
        }
      }
    }
    if (activeActIndex === 2 && reachedJawab) {
      actHitTargets[2].add(24);
    }

    // Qafla: repouso estável na tônica (relQ === 0)
    if (activeActIndex === 3 && relQ === 0 && isGood) {
      qaflaRootRestHits += 1;
    }

    return getSnapshot();
  }

  function getActProgress(idx) {
    const targets = blueprint.actTargets[idx] || [];
    if (!targets.length) return 0;
    const hitCount = actHitTargets[idx].size;
    return Math.min(100, Math.round((hitCount / targets.length) * 100));
  }

  function getSnapshot() {
    accumulateTime();
    const actProgress = [0, 1, 2, 3].map((i) => getActProgress(i));
    const accuracyPct = totalSamples > 0 ? Math.round((inTuneSamples / totalSamples) * 100) : 100;
    const meanAbsCents = totalSamples > 0 ? Math.round((absCentsSum / totalSamples) * 10) / 10 : 0;
    const budgetProgressPct = totalBudgetMs > 0
      ? Math.min(100, Math.round((elapsedMs / totalBudgetMs) * 100))
      : 0;

    return {
      status,
      durationMode,
      totalBudgetMs,
      elapsedMs,
      budgetProgressPct,
      activeActIndex,
      activeAct: TAQSIM_ACTS[activeActIndex],
      actTimesMs: [...actTimesMs],
      actProgress,
      actHitTargets: actHitTargets.map((s) => Array.from(s)),
      totalSamples,
      accuracyPct,
      meanAbsCents,
      reachedJawab,
      resolvedQafla: qaflaRootRestHits >= 1,
      modulationsUsed: [...modulationsUsed],
      transitions: [...transitions],
      lastSource,
      lastDetectedLabel
    };
  }

  function finish() {
    accumulateTime();
    status = "finished";
    const snap = getSnapshot();

    // Grau mais estável e grau que precisa atenção
    /** @type {{ relQ: number, hits: number, avgAbsCents: number }[]} */
    const ranked = Array.from(degreeStats.entries())
      .filter(([, st]) => st.hits >= 1)
      .map(([relQ, st]) => ({
        relQ,
        hits: st.hits,
        avgAbsCents: Math.round((st.absCentsSum / st.hits) * 10) / 10
      }));

    ranked.sort((a, b) => a.avgAbsCents - b.avgAbsCents || b.hits - a.hits);
    const mostStable = ranked[0] || null;
    const needsAttention = ranked.length > 1 ? ranked[ranked.length - 1] : null;

    let focusTipKey = "tqTipStable";
    if (!snap.resolvedQafla) {
      focusTipKey = "tqTipQafla";
    } else if (!snap.reachedJawab) {
      focusTipKey = "tqTipJawab";
    } else if (snap.meanAbsCents > 16) {
      focusTipKey = "tqTipMicro";
    }

    return {
      ...snap,
      totalDurationSec: Math.round(snap.elapsedMs / 1000),
      mostStable,
      needsAttention,
      focusTipKey
    };
  }

  return {
    blueprint,
    start,
    pause,
    resume,
    setAct,
    nextAct,
    recordModulation,
    feedNote,
    getSnapshot,
    finish
  };
}
