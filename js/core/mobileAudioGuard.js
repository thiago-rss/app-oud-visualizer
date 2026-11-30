// @ts-check
/**
 * Guardião de Sessão Mobile & Controle de Tela/Áudio (v4.5.0)
 * - Gerencia navigator.audioSession ("playback" vs "play-and-record") com segurança
 * - Mantém Screen Wake Lock sem condição de corrida enquanto Drone, Ritmo Iqa' ou Escuta estiverem ativos
 * - Protege contra rajadas de áudio ("anti-burst") ao retomar após bloqueio/visibilidade/BFCache
 */

export const MOBILE_WAKE_LOCK_STORAGE_KEY = "oud_mobile_wake_lock";

/**
 * Configura a sessão de áudio do navegador (quando suportada) de forma limpa.
 * @param {"playback" | "play-and-record"} sessionType
 */
export function applyAudioSessionType(sessionType) {
  try {
    if (typeof navigator === "undefined") return;
    const navAny = /** @type {any} */ (navigator);
    if (navAny.audioSession && navAny.audioSession.type !== sessionType) {
      navAny.audioSession.type = sessionType;
    }
  } catch {
    // Ignora em ambientes sem AudioSession API
  }
}

/**
 * Retorna se o ambiente atual oferece suporte à Screen Wake Lock API.
 * @param {any} [navObj]
 * @returns {boolean}
 */
export function hasWakeLockSupport(navObj = typeof navigator !== "undefined" ? navigator : null) {
  return Boolean(navObj && navObj.wakeLock && typeof navObj.wakeLock.request === "function");
}

/**
 * Cria controlador de Wake Lock de tela para sessões contínuas de estudo (Drone / Iqa' / Escuta).
 * @param {{ navigatorRef?: any, documentRef?: any, storageRef?: any }} [env]
 */
export function createMobileSessionGuard(env = {}) {
  const navRef = env.navigatorRef !== undefined ? env.navigatorRef : (typeof navigator !== "undefined" ? navigator : null);
  const docRef = env.documentRef !== undefined ? env.documentRef : (typeof document !== "undefined" ? document : null);
  const storageRef = env.storageRef !== undefined
    ? env.storageRef
    : (typeof window !== "undefined" && window.localStorage ? window.localStorage : null);

  /** @type {any} */
  let wakeLockSentinel = null;
  let wakeLockPending = false;
  let desiredKeepAwake = false;
  let lastResumeTs = 0;

  function isWakeLockEnabled() {
    try {
      if (!storageRef) return true;
      const v = storageRef.getItem(MOBILE_WAKE_LOCK_STORAGE_KEY);
      return v === null ? true : v === "1";
    } catch {
      return true;
    }
  }

  function setWakeLockEnabled(enabled) {
    try {
      if (storageRef) {
        storageRef.setItem(MOBILE_WAKE_LOCK_STORAGE_KEY, enabled ? "1" : "0");
      }
    } catch {
      // ignore
    }
    if (!enabled) {
      desiredKeepAwake = false;
      releaseWakeLock();
    }
  }

  function isWakeLockActive() {
    return Boolean(wakeLockSentinel && !wakeLockSentinel.released);
  }

  async function requestWakeLockIfNeeded(shouldKeepAwake) {
    desiredKeepAwake = Boolean(shouldKeepAwake);
    if (!desiredKeepAwake || !isWakeLockEnabled()) {
      await releaseWakeLock();
      return false;
    }
    if (docRef && docRef.visibilityState !== "visible") return false;
    if (!hasWakeLockSupport(navRef)) return false;
    if (isWakeLockActive() || wakeLockPending) return isWakeLockActive();

    wakeLockPending = true;
    try {
      const sentinel = await navRef.wakeLock.request("screen");
      // Se durante a espera o usuário pausou ou ocultou a aba, libera imediatamente para não vazar sentinel
      if (!desiredKeepAwake || !isWakeLockEnabled() || (docRef && docRef.visibilityState !== "visible")) {
        try {
          await sentinel?.release?.();
        } catch {
          // ignore
        }
        wakeLockSentinel = null;
        return false;
      }

      wakeLockSentinel = sentinel;
      wakeLockSentinel?.addEventListener?.("release", () => {
        if (wakeLockSentinel === sentinel) {
          wakeLockSentinel = null;
        }
      });
      return true;
    } catch {
      // Ignora caso o SO ou modo de economia impeça Wake Lock
      return false;
    } finally {
      wakeLockPending = false;
    }
  }

  async function releaseWakeLock() {
    const cur = wakeLockSentinel;
    wakeLockSentinel = null;
    if (!cur) return;
    try {
      if (!cur.released) {
        await cur.release();
      }
    } catch {
      // ignore
    }
  }

  /**
   * Janela anti-burst curta (~260 ms) ao voltar da tela bloqueada / aba oculta / BFCache.
   * @param {number} [nowTs]
   */
  function markResumedNow(nowTs = typeof performance !== "undefined" ? performance.now() : Date.now()) {
    lastResumeTs = nowTs;
  }

  /**
   * @param {number} [nowTs]
   * @param {number} [windowMs=260]
   */
  function isInAntiBurstWindow(
    nowTs = typeof performance !== "undefined" ? performance.now() : Date.now(),
    windowMs = 260
  ) {
    return lastResumeTs > 0 && (nowTs - lastResumeTs) >= 0 && (nowTs - lastResumeTs) < windowMs;
  }

  return {
    applyAudioSessionType,
    hasWakeLockSupport: () => hasWakeLockSupport(navRef),
    isWakeLockEnabled,
    setWakeLockEnabled,
    isWakeLockActive,
    requestWakeLockIfNeeded,
    releaseWakeLock,
    markResumedNow,
    isInAntiBurstWindow
  };
}
