// @ts-check
/**
 * studioProfiles.js — Planos declarativos dos 4 Perfis de Estúdio (v3.26.0)
 *
 * Extraído de js/main.js para desacoplar configuração de workflow da camada DOM
 * e permitir validação unitária determinística em scripts/check.mjs.
 */

export const STUDIO_WORKFLOW_PROFILES = Object.freeze({
  TUNING: Object.freeze({
    id: "TUNING",
    zen: false,
    statePatch: Object.freeze({ showStaff: false, showSayr: false }),
    liveTunerMode: "TUNER_6",
    autoStartMic: true,
    deckTab: null
  }),
  TAQSIM: Object.freeze({
    id: "TAQSIM",
    zen: false,
    statePatch: Object.freeze({ showStaff: true, staffMode: "SAYR", showSayr: true, showPositionsMap: true }),
    liveTunerMode: null,
    autoStartMic: false,
    deckTab: "theory"
  }),
  RHYTHM_EAR: Object.freeze({
    id: "RHYTHM_EAR",
    zen: false,
    statePatch: Object.freeze({ showStaff: true, staffMode: "SCALE", showPositionsMap: true }),
    liveTunerMode: null,
    autoStartMic: false,
    deckTab: "study"
  }),
  ZEN: Object.freeze({
    id: "ZEN",
    zen: true,
    statePatch: Object.freeze({ showPositionsMap: true }),
    liveTunerMode: null,
    autoStartMic: false,
    deckTab: null
  })
});

/**
 * Resolve o plano declarativo de um Perfil de Estúdio pelo ID.
 * @param {string} profileId
 */
export function resolveStudioProfilePlan(profileId) {
  const key = String(profileId || "").toUpperCase();
  return STUDIO_WORKFLOW_PROFILES[key] || null;
}

/**
 * Executa um Perfil de Estúdio invocando os controladores injetados.
 * @param {string} profileId
 * @param {{
 *   toggleZenMode?: (on: boolean) => void,
 *   commitStatePatch?: (patch: Record<string, any>, opts?: any) => void,
 *   openLiveTunerBar?: (mode: string, autoStart?: boolean) => void,
 *   setActiveDeckTab?: (tab: string) => void
 * }} handlers
 * @returns {boolean}
 */
export function executeStudioWorkflowPreset(profileId, handlers) {
  const plan = resolveStudioProfilePlan(profileId);
  if (!plan || !handlers) return false;

  if (!plan.zen) {
    handlers.toggleZenMode?.(false);
  }
  if (plan.statePatch) {
    handlers.commitStatePatch?.({ ...plan.statePatch }, { syncControls: true, refresh: true });
  }
  if (plan.liveTunerMode) {
    handlers.openLiveTunerBar?.(plan.liveTunerMode, plan.autoStartMic);
  }
  if (plan.deckTab) {
    handlers.setActiveDeckTab?.(plan.deckTab);
  }
  if (plan.zen) {
    handlers.toggleZenMode?.(true);
  }
  return true;
}
