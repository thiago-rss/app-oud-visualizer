// @ts-check
/**
 * eventBus.js — Barramento de eventos desacoplado para comunicação entre módulos (v4.7.0)
 * Isola falhas por listener para evitar que um erro em um painel bloqueie outros assinantes.
 */

/**
 * Cria uma instância isolada de barramento de eventos.
 */
export function createEventBus() {
  /** @type {Map<string, Set<(payload: any) => void>>} */
  const listeners = new Map();

  /**
   * Inscreve um callback em um tópico e retorna a função de cancelamento.
   * @param {string} eventName
   * @param {(payload: any) => void} handler
   * @returns {() => void}
   */
  function on(eventName, handler) {
    if (!eventName || typeof handler !== "function") return () => {};
    let bucket = listeners.get(eventName);
    if (!bucket) {
      bucket = new Set();
      listeners.set(eventName, bucket);
    }
    bucket.add(handler);
    return () => off(eventName, handler);
  }

  /**
   * Inscreve um callback para disparo único.
   * @param {string} eventName
   * @param {(payload: any) => void} handler
   * @returns {() => void}
   */
  function once(eventName, handler) {
    if (!eventName || typeof handler !== "function") return () => {};
    /** @param {any} payload */
    const wrapper = (payload) => {
      off(eventName, wrapper);
      handler(payload);
    };
    return on(eventName, wrapper);
  }

  /**
   * Remove um callback de um tópico.
   * @param {string} eventName
   * @param {(payload: any) => void} handler
   * @returns {void}
   */
  function off(eventName, handler) {
    const bucket = listeners.get(eventName);
    if (!bucket) return;
    bucket.delete(handler);
    if (bucket.size === 0) listeners.delete(eventName);
  }

  /**
   * Emite um evento para todos os assinantes com isolamento de exceções.
   * @param {string} eventName
   * @param {any} [payload]
   * @returns {number} Quantidade de handlers executados com sucesso
   */
  function emit(eventName, payload) {
    const bucket = listeners.get(eventName);
    if (!bucket || bucket.size === 0) return 0;
    let okCount = 0;
    for (const handler of Array.from(bucket)) {
      try {
        handler(payload);
        okCount += 1;
      } catch (err) {
        if (typeof console !== "undefined" && typeof console.warn === "function") {
          console.warn(`[OudEventBus] Falha no listener de "${eventName}":`, err);
        }
      }
    }
    return okCount;
  }

  /**
   * Remove todos os listeners de um evento específico ou de todo o barramento.
   * @param {string} [eventName]
   * @returns {void}
   */
  function clear(eventName) {
    if (eventName) {
      listeners.delete(eventName);
    } else {
      listeners.clear();
    }
  }

  /**
   * @param {string} [eventName]
   * @returns {number}
   */
  function listenerCount(eventName) {
    if (eventName) return listeners.get(eventName)?.size || 0;
    let total = 0;
    for (const bucket of listeners.values()) total += bucket.size;
    return total;
  }

  return { on, once, off, emit, clear, listenerCount };
}

export const studioEvents = createEventBus();
