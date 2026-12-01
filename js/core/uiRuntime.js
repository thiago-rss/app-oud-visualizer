// @ts-check

const memoryStorage = new Map();

/**
 * Escapa caracteres especiais HTML para interpolação segura.
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Lê chave do localStorage com fallback seguro em memória.
 * @param {string} key
 * @param {string | null} [fallback=null]
 * @returns {string | null}
 */
export function safeStorageGet(key, fallback = null) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    }
  } catch (_) {
    // Fallback para memória quando localStorage está bloqueado ou indisponível
  }
  return memoryStorage.has(key) ? /** @type {string} */ (memoryStorage.get(key)) : fallback;
}

/**
 * Grava chave no localStorage com fallback seguro em memória.
 * @param {string} key
 * @param {string} value
 * @returns {boolean}
 */
export function safeStorageSet(key, value) {
  const strVal = String(value);
  memoryStorage.set(key, strVal);
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, strVal);
      return true;
    }
  } catch (_) {
    // Mantém valor no fallback em memória
  }
  return false;
}

/**
 * Remove chave do localStorage e do fallback em memória.
 * @param {string} key
 * @returns {void}
 */
export function safeStorageRemove(key) {
  memoryStorage.delete(key);
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch (_) {
    // Ignora falhas de acesso em modos restritos
  }
}

/**
 * Cria um registro isolado de timers de UI para evitar vazamentos.
 */
export function createUiTimerRegistry() {
  /** @type {Map<string, ReturnType<typeof setTimeout>>} */
  const timers = new Map();

  /**
   * @param {string} key
   * @returns {void}
   */
  function clear(key) {
    const existing = timers.get(key);
    if (existing !== undefined) {
      clearTimeout(existing);
      timers.delete(key);
    }
  }

  /**
   * @param {string} key
   * @param {() => void} fn
   * @param {number} delayMs
   * @returns {void}
   */
  function schedule(key, fn, delayMs) {
    clear(key);
    const id = setTimeout(() => {
      timers.delete(key);
      fn();
    }, Math.max(0, Number(delayMs) || 0));
    timers.set(key, id);
  }

  /**
   * @returns {void}
   */
  function clearAll() {
    for (const id of timers.values()) {
      clearTimeout(id);
    }
    timers.clear();
  }

  return { schedule, clear, clearAll };
}

const UNSAFE_OBJECT_KEYS = new Set(["__proto__", "constructor", "prototype"]);

/**
 * Remove recursivamente chaves perigosas (__proto__, constructor, prototype)
 * de estruturas desserializadas para prevenir Prototype Pollution.
 * @param {any} value
 * @param {number} [depth=0]
 * @returns {any}
 */
export function stripUnsafeKeys(value, depth = 0) {
  if (value === null || value === undefined || typeof value !== "object") {
    return value;
  }
  if (depth > 12) return null;
  if (Array.isArray(value)) {
    return value.map((item) => stripUnsafeKeys(item, depth + 1));
  }
  /** @type {Record<string, any>} */
  const clean = Object.create(null);
  for (const key of Object.keys(value)) {
    if (UNSAFE_OBJECT_KEYS.has(key)) continue;
    clean[key] = stripUnsafeKeys(value[key], depth + 1);
  }
  return Object.assign({}, clean);
}

/**
 * Faz JSON.parse seguro com limite de tamanho e bloqueio de Prototype Pollution.
 * @param {unknown} rawText
 * @param {{ maxBytes?: number, fallback?: any, throwOnError?: boolean }} [options]
 * @returns {any}
 */
export function safeJsonParse(rawText, options = {}) {
  const { maxBytes = 512 * 1024, fallback = null, throwOnError = false } = options;
  if (typeof rawText !== "string" || rawText.length === 0) {
    if (throwOnError) throw new Error("JSON vazio ou inválido.");
    return fallback;
  }
  if (rawText.length > maxBytes) {
    if (throwOnError) throw new Error(`Arquivo JSON excede o limite de ${Math.round(maxBytes / 1024)} KB.`);
    return fallback;
  }
  try {
    const parsed = JSON.parse(rawText, (key, val) => {
      if (UNSAFE_OBJECT_KEYS.has(key)) return undefined;
      return val;
    });
    return stripUnsafeKeys(parsed);
  } catch (err) {
    if (throwOnError) throw err;
    return fallback;
  }
}

/**
 * Sanitiza um campo de texto livre removendo caracteres de controle invisíveis.
 * @param {unknown} value
 * @param {number} [maxLength=280]
 * @param {{ allowNewlines?: boolean }} [options]
 * @returns {string}
 */
export function sanitizeTextField(value, maxLength = 280, options = {}) {
  const allowNewlines = Boolean(options.allowNewlines);
  let text = String(value ?? "");
  text = text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  if (!allowNewlines) {
    text = text.replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ");
  }
  text = text.trim();
  const limit = Math.max(1, Math.trunc(Number(maxLength) || 280));
  return text.length > limit ? text.slice(0, limit) : text;
}

/**
 * Valida uma URL externa exigindo estritamente protocolo https:.
 * @param {unknown} rawUrl
 * @returns {string | null}
 */
export function sanitizeExternalUrl(rawUrl) {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    return parsed.href;
  } catch {
    return null;
  }
}
