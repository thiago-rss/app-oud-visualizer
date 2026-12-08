# Procedimento de Segurança, Estabilidade e Verificação — App Oud Visualizer

> **Versão de referência:** `v5.11.0`  
> **Escopo:** Ciclo de vida de áudio/captura, segurança de dados e DOM, gestão unificada de modais, pipeline de verificação automatizada e rito operacional de alteração.

---

## 1. Pipeline Obrigatória de Verificação (`npm run test:all`)

Toda alteração de código deve passar integralmente pelas três suítes abaixo (executadas localmente via `npm run test:all` e espelhadas no GitHub Actions em `.github/workflows/ci.yml` em Node 22 e 24):

| Camada | Comando | Escopo Verificado |
| :--- | :--- | :--- |
| **1. Áudio, Sintaxe & Guards** | `node scripts/dev-audit.mjs --all` | Sintaxe ESM (`node --check`) de todos os módulos JS/MJS, monotonicidade de tokens de geração (`sequence` / `drone` / `iqa`), clamping anti-`NaN`/`Infinity` e janela *anti-burst* do `mobileAudioGuard.js`. |
| **2. Integridade, Segurança & Unitários** | `node scripts/check.mjs` | Testes unitários de motores musicais, codecs (`.oudpack`, MusicXML, Scala `.scl`, MIDI, URL state), CSP estrita, zero `eval`/handlers inline, zero `JSON.parse()` direto fora de `uiRuntime.js`, arquitetura unificada de modais (`modalManager.js`), cobertura 100% bidirecional de `CORE_ASSETS` no `sw.js`, 6 idiomas (PT/EN/ES/FR/AR/TR), WCAG AA/AAA, DOM/CSS e invariantes anti-redundância. |
| **3. Smoke Test E2E (Chrome Headless)** | `node scripts/smoke-browser.mjs` | Fluxos reais em Desktop, Tablet (`768×1024`, `1024×768`), Mobile (`390×844`, `360×800`) e RTL Árabe (`dir="rtl"`): 0 exceções de runtime, 16 temas × 16 formas artísticas, ciclo de vida de áudio/visibilidade/BFCache/Panic Stop, 16 modais (LIFO + restauração de foco + pentest XSS + 0 vazamento de DOM) e exportações *lazy*. |

---

## 2. Arquitetura de Estabilidade (Áudio, Captura e UI)

### 2.1 Motor de Síntese (`js/audio/synthEngine.js`) e Guardião Mobile (`js/core/mobileAudioGuard.js`)
- **Reconstrução reentrância-zero:** travada por `isRebuildingContext`, com cancelamento prévio do *watchdog* (`clearClockWatchdog()`), desconexão segura dos nós de barramento (`safeDisconnectNode()`) e incremento de `droneGeneration`.
- **Guarda de relógio e inatividade:** `verifyAudioClockProgress` (220 ms) detecta travamento de `AudioContext.currentTime` (ex.: rotas Bluetooth/AirPods no iOS); `scheduleIdleSuspend` (5 s) nunca suspende enquanto houver *Drone*, *Iqa'*, microfone ativo (`isMicSessionActive`), sequências agendadas, *glissando* ou estudos ativos.
- **Proteção acústica e de polifonia:** teto `MAX_ACTIVE_OUD_VOICES = 14` com redução adaptativa de cordas duplas e barramento mestre (`masterGain = 0.92`) protegido por `DynamicsCompressorNode` (`threshold -8 dB`, `ratio 5.5`).
- **Blindagem numérica Web Audio:** frequências finitas `> 0`, ganhos `>= 0.0001` em rampas exponenciais, BPM em `[40, 200]`, `A4` em `[415, 446]`, *Noise Gate* em `[0.003, 0.08]` e mixer em `[0, 1.5]`.
- **Sessão mobile:** *Screen Wake Lock* com travas `wakeLockPending` / `desiredKeepAwake`, janela *anti-burst* pós-retorno (260 ms) e *debounce* em `devicechange`.

### 2.2 Captura de Áudio (`js/audio/pitchEngine.js`)
- **Boot/stop race-safe:** token incremental `captureSessionToken` aborta inicializações pendentes e libera `track.stop()` + `micAudioCtx` caso ocorra cancelamento durante `getUserMedia()` ou `resume()`.
- **Encerramento determinístico:** desconexão completa do grafo de captura, parada das faixas, reset do estabilizador, sinalização `setMicSessionActive(false)` e liberação automática em `visibilitychange` (`hidden`), `pagehide` e evento `ended` da faixa de áudio (desconexão física de USB/Bluetooth).
- **Coalescência de UI:** detecções ao vivo limitadas a 1 quadro por `requestAnimationFrame` (`flushLivePitchFrame`), com cancelamento limpo no *Panic Stop*.

### 2.3 Gestão de Modais, Listeners e Armazenamento
- **Modais unificados (`js/ui/modalManager.js`):** pilha LIFO, bloqueio de scroll sincronizado, fechamento via `Escape` com restauração de foco e zero criações manuais de `.sa-modal-backdrop` fora do gerenciador.
- **Listeners idempotentes:** exatamente 1 listener `visibilitychange` em `js/main.js`; bindings de UI protegidos por flags (`dataset.*Bound` / guardas globais) para evitar duplicação em re-renderizações.
- **Storage resiliente (`js/core/uiRuntime.js`):** `safeStorageGet`, `safeStorageSet` e `safeStorageRemove` mantêm sincronização entre `localStorage` e o fallback `memoryStorage` em Modo Privado estrito ou erro de cota.

---

## 3. Controles de Segurança de Dados e DOM

- **CSP Estrita (`index.html`):** `default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'none'`, `Referrer-Policy` restritiva, zero `eval`, zero `new Function` e zero handlers inline (`on*=`).
- **Sanitização Centralizada (`js/core/uiRuntime.js`):**
  - `escapeHtml()` / `escapeXml()` obrigatórios em toda interpolação dinâmica de entrada do usuário, hardware MIDI/HID, `.scl`, `.oudpack`, MusicXML, `localStorage` ou hash de URL;
  - `safeJsonParse()` obrigatório em todo o projeto (0 `JSON.parse()` diretos fora de `uiRuntime.js`), com limite de bytes e remoção recursiva de `__proto__`, `constructor` e `prototype`;
  - `sanitizeExternalUrl()` exigindo estritamente protocolo `https:`;
  - `sanitizeFilename()` e `triggerSafeBlobDownload()` contra *path traversal* e nomes reservados;
  - Proteção contra **XXE** no importador MusicXML e contra **CSV Formula Injection** nos exportadores.
- **Privacidade:** arquitetura 100% client-side / offline-first com **zero telemetria** e nenhum envio de áudio ou dados pessoais a servidores externos.

---

## 4. Rito Operacional para Novas Alterações

1. **Inspeção somente leitura:** mapear linhas exatas, listeners, pontos de interpolação HTML e impactos em `CORE_ASSETS` antes de editar.
2. **Alteração atômica e sem redundância:** reutilizar os helpers canônicos de `js/core/uiRuntime.js` e `js/ui/modalManager.js`; nunca redeclarar funções utilitárias ou estados espelhados.
3. **Trava de regressão:** para cada vulnerabilidade ou falha de estabilidade corrigida, adicionar a verificação correspondente em `scripts/check.mjs` (Seção 8) e/ou `scripts/smoke-browser.mjs`.
4. **Validação completa obrigatória:** rodar `npm run test:all` e exigir aprovação 100% nas três camadas antes de qualquer commit.
5. **Sincronia de release (quando houver bump de versão):** manter `package.json`, `index.html`, `sw.js` (`CACHE_NAME` + `CORE_ASSETS`) e `README.md` alinhados.
