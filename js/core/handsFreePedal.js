// @ts-check
import { safeJsonParse } from "./uiRuntime.js";
/**
 * handsFreePedal.js — Controle Hands-Free por Pedal MIDI (USB / BLE-MIDI) e Bluetooth HID (Page-Turner).
 * Permite operar o Oud Visualizer sem tirar as mãos do instrumento (palco, estúdio e iOS/Safari).
 */

const STORAGE_KEY = "oud_handsfree_pedal_v1";

/**
 * Catálogo de ações mapeáveis para pedais.
 */
export const HANDS_FREE_ACTIONS = Object.freeze([
  { id: "toggle_iqa", labelKey: "hfActIqa", defaultMidi: "midi:cc:0:64", defaultHid: "hid:PageDown" },
  { id: "toggle_drone", labelKey: "hfActDrone", defaultMidi: "midi:cc:0:65", defaultHid: "hid:PageUp" },
  { id: "play_active", labelKey: "hfActPlay", defaultMidi: "midi:cc:0:66", defaultHid: "hid:Enter" },
  { id: "melo_rec", labelKey: "hfActMeloRec", defaultMidi: "midi:cc:0:67", defaultHid: "" },
  { id: "melo_replay", labelKey: "hfActMeloReplay", defaultMidi: "midi:cc:0:68", defaultHid: "" },
  { id: "next_sayr", labelKey: "hfActNextSayr", defaultMidi: "midi:pc:0:1", defaultHid: "hid:ArrowRight" },
  { id: "prev_sayr", labelKey: "hfActPrevSayr", defaultMidi: "midi:pc:0:0", defaultHid: "hid:ArrowLeft" },
  { id: "cycle_clarity", labelKey: "hfActClarity", defaultMidi: "", defaultHid: "" },
  { id: "toggle_zen", labelKey: "hfActZen", defaultMidi: "", defaultHid: "" },
  { id: "panic_stop", labelKey: "hfActPanic", defaultMidi: "midi:cc:0:123", defaultHid: "" }
]);

const ALLOWED_HID_KEYS = new Set([
  "PageDown", "PageUp", "ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown",
  "Enter", " ", "Space", "F13", "F14", "F15", "F16", "F17", "F18", "F19", "MediaPlayPause"
]);

/**
 * Constrói a configuração padrão de mapeamento de pedais.
 */
export function buildDefaultPedalConfig() {
  /** @type {Record<string, string>} */
  const bindings = {};
  for (const act of HANDS_FREE_ACTIONS) {
    if (act.defaultMidi) bindings[act.id] = act.defaultMidi;
  }
  return {
    version: 1,
    midiEnabled: false,
    hidEnabled: false,
    debounceMs: 200,
    bindings,
    hidBindings: {
      toggle_iqa: "hid:PageDown",
      toggle_drone: "hid:PageUp",
      next_sayr: "hid:ArrowRight",
      prev_sayr: "hid:ArrowLeft",
      play_active: "hid:Enter"
    }
  };
}

/**
 * Carrega configuração persistida com fallback seguro.
 */
export function loadPedalConfig() {
  const base = buildDefaultPedalConfig();
  try {
    if (typeof window === "undefined" || !window.localStorage) return base;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = safeJsonParse(raw, { maxBytes: 64 * 1024, fallback: null });
    return {
      version: 1,
      midiEnabled: Boolean(parsed?.midiEnabled),
      hidEnabled: Boolean(parsed?.hidEnabled),
      debounceMs: Math.max(80, Math.min(800, Number(parsed?.debounceMs) || 200)),
      bindings: { ...base.bindings, ...(parsed?.bindings && typeof parsed.bindings === "object" ? parsed.bindings : {}) },
      hidBindings: { ...base.hidBindings, ...(parsed?.hidBindings && typeof parsed.hidBindings === "object" ? parsed.hidBindings : {}) }
    };
  } catch {
    return base;
  }
}

/**
 * Persiste configuração do pedal.
 * @param {ReturnType<typeof buildDefaultPedalConfig>} cfg
 */
export function savePedalConfig(cfg) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    }
  } catch {
    // Ignora
  }
  return cfg;
}

/**
 * Restaura mapeamento padrão e limpa customizações.
 */
export function resetPedalConfig() {
  return savePedalConfig(buildDefaultPedalConfig());
}

/**
 * Decodifica uma mensagem MIDI bruta (Uint8Array / number[]) em gatilho normalizado.
 * Ignora Note Off, Note On com velocity 0 e CC < 64 (soltura de pedal momentâneo).
 *
 * @param {Uint8Array | number[]} rawData
 * @returns {{ kind: "CC" | "PC" | "NOTE", channel: number, number: number, value: number, triggerKey: string, anyChannelKey: string, label: string } | null}
 */
export function parseMidiMessage(rawData) {
  if (!rawData || rawData.length < 2) return null;
  const status = Number(rawData[0]) & 0xff;
  const d1 = Number(rawData[1]) & 0x7f;
  const d2 = rawData.length >= 3 ? (Number(rawData[2]) & 0x7f) : 0;

  const msgType = status & 0xf0;
  const channel = (status & 0x0f) + 1; // 1..16

  // Control Change (0xB0) — dispara na borda de subida (>= 64)
  if (msgType === 0xb0) {
    if (d2 < 64) return null;
    return {
      kind: "CC",
      channel,
      number: d1,
      value: d2,
      triggerKey: `midi:cc:${channel}:${d1}`,
      anyChannelKey: `midi:cc:0:${d1}`,
      label: `MIDI Ch${channel} · CC ${d1}`
    };
  }

  // Program Change (0xC0)
  if (msgType === 0xc0) {
    return {
      kind: "PC",
      channel,
      number: d1,
      value: 127,
      triggerKey: `midi:pc:${channel}:${d1}`,
      anyChannelKey: `midi:pc:0:${d1}`,
      label: `MIDI Ch${channel} · PC ${d1}`
    };
  }

  // Note On (0x90) com velocity > 0
  if (msgType === 0x90 && d2 > 0) {
    return {
      kind: "NOTE",
      channel,
      number: d1,
      value: d2,
      triggerKey: `midi:note:${channel}:${d1}`,
      anyChannelKey: `midi:note:0:${d1}`,
      label: `MIDI Ch${channel} · Note ${d1}`
    };
  }

  return null;
}

/**
 * Normaliza tecla de pedal Bluetooth HID (Page-Turner / AirTurn / Donner / iRig BlueTurn).
 * @param {string} key
 * @param {string} [code]
 * @returns {{ triggerKey: string, label: string } | null}
 */
export function normalizeHidKeyTrigger(key, code = "") {
  const k = key === " " ? "Space" : String(key || "");
  if (ALLOWED_HID_KEYS.has(k)) {
    return { triggerKey: `hid:${k}`, label: `BT/HID · ${k}` };
  }
  if (code && ALLOWED_HID_KEYS.has(code)) {
    return { triggerKey: `hid:${code}`, label: `BT/HID · ${code}` };
  }
  return null;
}

/**
 * Formata uma chave de gatilho salva para exibição legível.
 * @param {string} triggerKey
 */
export function formatTriggerLabel(triggerKey) {
  if (!triggerKey) return "—";
  if (triggerKey.startsWith("hid:")) {
    return `BT · ${triggerKey.slice(4)}`;
  }
  const parts = triggerKey.split(":");
  if (parts[0] === "midi" && parts.length === 4) {
    const kind = parts[1].toUpperCase();
    const ch = parts[2] === "0" ? "Any" : `Ch${parts[2]}`;
    return `MIDI ${ch} · ${kind} ${parts[3]}`;
  }
  return triggerKey;
}

/**
 * Resolve qual ação corresponde a um gatilho recebido (aceita canal exato ou canal 0 = qualquer canal).
 * @param {ReturnType<typeof buildDefaultPedalConfig>} cfg
 * @param {string} triggerKey
 * @param {string} [anyChannelKey]
 * @returns {string | null}
 */
export function matchTriggerToAction(cfg, triggerKey, anyChannelKey = "") {
  if (!cfg || !triggerKey) return null;
  if (triggerKey.startsWith("hid:")) {
    const map = cfg.hidBindings || {};
    for (const [actId, bound] of Object.entries(map)) {
      if (bound && bound === triggerKey) return actId;
    }
    return null;
  }
  const map = cfg.bindings || {};
  for (const [actId, bound] of Object.entries(map)) {
    if (!bound) continue;
    if (bound === triggerKey || (anyChannelKey && bound === anyChannelKey)) {
      return actId;
    }
  }
  return null;
}

/**
 * Cria o controlador de runtime Hands-Free (Web MIDI + Bluetooth HID).
 * @param {{
 *   onTriggerAction: (actionId: string, meta: { source: "MIDI" | "HID", label: string }) => void,
 *   onStateChange?: (snapshot: any) => void
 * }} deps
 */
export function createHandsFreePedalController(deps) {
  let config = loadPedalConfig();
  /** @type {any} */
  let midiAccess = null;
  let midiSupported = typeof navigator !== "undefined" && typeof /** @type {any} */ (navigator).requestMIDIAccess === "function";
  let midiStatus = midiSupported ? "IDLE" : "UNSUPPORTED";
  /** @type {Array<{ id: string, name: string, manufacturer: string, state: string }>} */
  let connectedInputs = [];
  /** @type {string | null} */
  let learningActionId = null;
  let lastSignalLabel = "";
  let lastSignalTs = 0;
  /** @type {Map<string, number>} */
  const lastFiredMap = new Map();

  function emitChange() {
    deps.onStateChange?.(getSnapshot());
  }

  function getSnapshot() {
    return {
      config: {
        ...config,
        bindings: { ...config.bindings },
        hidBindings: { ...config.hidBindings }
      },
      midiSupported,
      midiStatus,
      connectedInputs: connectedInputs.slice(),
      learningActionId,
      lastSignalLabel,
      lastSignalTs
    };
  }

  /**
   * @param {string} triggerKey
   * @param {string} anyChannelKey
   * @param {"MIDI" | "HID"} source
   * @param {string} label
   */
  function handleIncomingTrigger(triggerKey, anyChannelKey, source, label) {
    const now = Date.now();
    lastSignalLabel = label;
    lastSignalTs = now;

    if (learningActionId) {
      const targetAct = learningActionId;
      learningActionId = null;
      if (source === "HID") {
        config.hidBindings[targetAct] = triggerKey;
        config.hidEnabled = true;
      } else {
        config.bindings[targetAct] = triggerKey;
        config.midiEnabled = true;
      }
      savePedalConfig(config);
      emitChange();
      return { learned: true, actionId: targetAct, label };
    }

    const prevTs = lastFiredMap.get(triggerKey) || 0;
    if (now - prevTs < (config.debounceMs || 200)) {
      return { learned: false, actionId: null, label };
    }

    const actionId = matchTriggerToAction(config, triggerKey, anyChannelKey);
    if (actionId) {
      lastFiredMap.set(triggerKey, now);
      deps.onTriggerAction?.(actionId, { source, label });
    }
    emitChange();
    return { learned: false, actionId, label };
  }

  function bindMidiInputs() {
    if (!midiAccess) return;
    connectedInputs = [];
    const inputs = midiAccess.inputs ? Array.from(midiAccess.inputs.values()) : [];
    for (const input of inputs) {
      connectedInputs.push({
        id: String(input.id || ""),
        name: String(input.name || "MIDI Pedal"),
        manufacturer: String(input.manufacturer || ""),
        state: String(input.state || "connected")
      });
      input.onmidimessage = (ev) => {
        if (!config.midiEnabled && !learningActionId) return;
        const parsed = parseMidiMessage(ev?.data);
        if (!parsed) return;
        handleIncomingTrigger(parsed.triggerKey, parsed.anyChannelKey, "MIDI", parsed.label);
      };
    }
    emitChange();
  }

  async function connectMidi() {
    midiSupported = typeof navigator !== "undefined" && typeof /** @type {any} */ (navigator).requestMIDIAccess === "function";
    if (!midiSupported) {
      midiStatus = "UNSUPPORTED";
      emitChange();
      return false;
    }
    try {
      midiStatus = "CONNECTING";
      emitChange();
      midiAccess = await /** @type {any} */ (navigator).requestMIDIAccess({ sysex: false });
      config.midiEnabled = true;
      savePedalConfig(config);
      midiStatus = "CONNECTED";
      midiAccess.onstatechange = () => bindMidiInputs();
      bindMidiInputs();
      return true;
    } catch {
      midiStatus = "DENIED";
      emitChange();
      return false;
    }
  }

  function setMidiEnabled(enabled) {
    config.midiEnabled = Boolean(enabled);
    savePedalConfig(config);
    if (config.midiEnabled && !midiAccess && midiSupported) {
      connectMidi();
      return;
    }
    emitChange();
  }

  function setHidEnabled(enabled) {
    config.hidEnabled = Boolean(enabled);
    savePedalConfig(config);
    emitChange();
  }

  function startLearn(actionId) {
    learningActionId = learningActionId === actionId ? null : actionId;
    emitChange();
  }

  function cancelLearn() {
    if (!learningActionId) return;
    learningActionId = null;
    emitChange();
  }

  function clearBinding(actionId) {
    if (!actionId) return;
    delete config.bindings[actionId];
    delete config.hidBindings[actionId];
    savePedalConfig(config);
    emitChange();
  }

  function resetAll() {
    learningActionId = null;
    const keepMidi = config.midiEnabled;
    const keepHid = config.hidEnabled;
    config = resetPedalConfig();
    config.midiEnabled = keepMidi;
    config.hidEnabled = keepHid;
    savePedalConfig(config);
    emitChange();
  }

  // Listener global para pedais Bluetooth HID (Page-Turner)
  if (typeof window !== "undefined") {
    window.addEventListener("keydown", (ev) => {
      if (!config.hidEnabled && !learningActionId) return;
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      const target = /** @type {HTMLElement | null} */ (ev.target);
      const tag = target?.tagName || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) {
        return;
      }
      const norm = normalizeHidKeyTrigger(ev.key, ev.code);
      if (!norm) return;

      // Em Learn Mode ou quando houver ação vinculada no modo HID, evita rolagem indesejada da página
      const matched = learningActionId ? true : Boolean(matchTriggerToAction(config, norm.triggerKey));
      if (matched) {
        ev.preventDefault();
        ev.stopPropagation();
        handleIncomingTrigger(norm.triggerKey, "", "HID", norm.label);
      }
    }, true);
  }

  // Se o usuário já havia habilitado MIDI anteriormente, reconecta de forma silenciosa
  if (config.midiEnabled && midiSupported) {
    connectMidi().catch(() => {});
  }

  return {
    getSnapshot,
    connectMidi,
    setMidiEnabled,
    setHidEnabled,
    startLearn,
    cancelLearn,
    clearBinding,
    resetAll,
    triggerActionDirect: (actionId) => deps.onTriggerAction?.(actionId, { source: "HID", label: "Test" })
  };
}
