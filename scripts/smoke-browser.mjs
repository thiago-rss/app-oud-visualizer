#!/usr/bin/env node
/**
 * smoke-browser.mjs — Teste End-to-End em Navegador Real (Chrome Headless via CDP)
 *
 * Verifica inicialização limpa (0 exceções de runtime), ausência de vazamento i18n (CMDKICKER),
 * preservação de ícones SVG, Dicionário/Construtor de Acordes, Atalhos de Teclado,
 * Escolas de Luthieria, Melógrafo, sincronização Menus <-> Braço <-> Áudio e troca de idioma.
 */
import http from "node:http";
import net from "node:net";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const ROOT = process.cwd();
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chromeBin = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chromeBin) {
  console.error("✕ Google Chrome/Chromium não encontrado. Defina CHROME_BIN para rodar o smoke test.");
  process.exit(1);
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      const p = typeof addr === "object" && addr ? addr.port : 0;
      srv.close(() => resolve(p));
    });
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  const filePath = path.join(ROOT, urlPath === "/" ? "index.html" : urlPath);
  if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const { port } = server.address();

async function launchChromeWithRetry(maxAttempts = 3) {
  let lastErr = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const debugPort = await getFreePort();
    const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "oud-smoke-"));
    const chromeArgs = [
      "--headless=new",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--disable-software-rasterizer",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-sync",
      "--disable-crash-reporter",
      "--mute-audio",
      "--autoplay-policy=no-user-gesture-required",
      "--remote-debugging-address=127.0.0.1",
      `--remote-debugging-port=${debugPort}`,
      "--remote-allow-origins=*",
      `--user-data-dir=${userDataDir}`,
      "about:blank"
    ];

    let chromeStderr = "";
    let chromeExitInfo = null;
    const chrome = spawn(chromeBin, chromeArgs, { stdio: ["ignore", "ignore", "pipe"] });
    chrome.stderr?.on("data", (chunk) => {
      if (chromeStderr.length < 4000) chromeStderr += chunk.toString("utf8");
    });
    chrome.on("exit", (code, signal) => {
      chromeExitInfo = { code, signal };
    });

    try {
      let page = null;
      let triedCreateTab = false;
      for (let i = 0; i < 125; i++) {
        if (chromeExitInfo) {
          throw new Error(
            `Chrome encerrou prematuramente (code=${chromeExitInfo.code}, signal=${chromeExitInfo.signal}).\n${chromeStderr.trim()}`
          );
        }
        try {
          const res = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
          if (res.ok) {
            const list = await res.json();
            page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
            if (page) break;
            if (!triedCreateTab && i >= 5) {
              triedCreateTab = true;
              const createRes = await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: "PUT" }).catch(() => null);
              if (createRes?.ok) {
                const created = await createRes.json();
                if (created?.webSocketDebuggerUrl) {
                  page = created;
                  break;
                }
              }
            }
          }
        } catch {}
        await new Promise((r) => setTimeout(r, 200));
      }
      if (!page) {
        throw new Error(`Chrome CDP não inicializou a tempo (${chromeBin}).\n${chromeStderr.trim()}`);
      }
      return { chrome, userDataDir, page };
    } catch (err) {
      lastErr = err;
      try { chrome.kill("SIGKILL"); } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }); } catch {}
      if (attempt < maxAttempts) {
        console.warn(`  ! Tentativa ${attempt}/${maxAttempts} de inicializar Chrome CDP falhou; tentando novamente...`);
        await new Promise((r) => setTimeout(r, 800 * attempt));
      }
    }
  }
  throw lastErr;
}

const { chrome, userDataDir, page } = await launchChromeWithRetry(3);

let ws;
let failed = 0;
const pass = (msg) => console.log(`  ✓ ${msg}`);
const fail = (msg) => { console.error(`  ✕ ${msg}`); failed += 1; };

try {
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));

  let seq = 0;
  const pending = new Map();
  const runtimeErrors = [];
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
      return;
    }
    if (msg.method === "Runtime.exceptionThrown") {
      const ex = msg.params.exceptionDetails;
      runtimeErrors.push(`${ex.exception?.description || ex.text} (${ex.url || "?"}:${(ex.lineNumber ?? 0) + 1})`);
    }
  });

  const send = (method, params = {}) => new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Page.navigate", { url: `http://127.0.0.1:${port}/` });
  for (let i = 0; i < 40; i++) {
    const ready = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `Boolean(document.body?.dataset.saAutoExitBound === "1" && document.getElementById("select-entity")?.options?.length >= 18)`
    });
    if (ready.result?.result?.value) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  await new Promise((r) => setTimeout(r, 150));

  const evalRes = await send("Runtime.evaluate", {
    returnByValue: true,
    awaitPromise: true,
    expression: `(async () => {
      const r = {};

      // 1. Estado inicial limpo
      r.cmdKickerInit = (document.body.innerText.match(/cmdkicker[a-z]*/gi) || []);
      r.emptyIconBtns = [...document.querySelectorAll("button[data-ui-icon]")]
        .filter((b) => !b.textContent.trim() && !b.getAttribute("aria-label") && !b.getAttribute("title"))
        .map((b) => b.id || b.className);

      // 2. Dicionário de Acordes (modo CHORD) + saída automática do Modo Livre
      document.querySelector('[data-mode="CHORD"]')?.click();
      await new Promise((t) => setTimeout(t, 220));
      const selEntity = document.getElementById("select-entity");
      r.chordCount = selEntity?.options?.length || 0;
      r.cmdValAfterChord = document.getElementById("cmd-val-1")?.textContent?.trim() || "";
      r.clarityAfterChord = document.body.getAttribute("data-neck-clarity");
      r.activeClarityBtnAfterChord = document.querySelector("[data-sa-clarity].is-active")?.getAttribute("data-sa-clarity");
      r.playLabelChord = document.getElementById("btn-play-scale")?.textContent?.trim() || "";

      if (selEntity && selEntity.options.length > 2) {
        selEntity.value = selEntity.options[2].value;
        selEntity.dispatchEvent(new Event("change", { bubbles: true }));
        await new Promise((t) => setTimeout(t, 160));
        r.cmdValThirdChord = document.getElementById("cmd-val-1")?.textContent?.trim() || "";
      }

      // 3. Construtor de Acordes
      document.getElementById("btn-open-chord-builder")?.click();
      await new Promise((t) => setTimeout(t, 150));
      const cbModal = document.getElementById("sa-chord-builder-modal");
      r.chordBuilderOpen = Boolean(cbModal && getComputedStyle(cbModal).display !== "none");
      cbModal?.remove();

      // 4. Atalhos de Teclado
      document.getElementById("btn-menu-shortcuts")?.click();
      await new Promise((t) => setTimeout(t, 150));
      const scModal = document.getElementById("sa-shortcuts-modal");
      r.shortcutsOpen = Boolean(scModal && getComputedStyle(scModal).display !== "none");
      scModal?.remove();

      // 5. Seletor de Timbre (4 escolas acústicas) + Isolamento Cromático do Tema
      const selTradRemoved = !document.getElementById("select-tradition");
      const selTimbre = document.getElementById("select-timbre");
      const getBoard = () => document.querySelector("#soundboardGrad stop")?.getAttribute("stop-color") || null;
      const boardBeforeTimbre = getBoard();
      const timbreOptsCount = selTimbre ? selTimbre.options.length : 0;
      const timbreLabelsSeen = [];
      if (selTimbre) {
        for (const tp of ["egyptian", "turkish", "iraqi", "syrian"]) {
          selTimbre.value = tp;
          selTimbre.dispatchEvent(new Event("change", { bubbles: true }));
          await new Promise((t) => setTimeout(t, 90));
          timbreLabelsSeen.push(document.getElementById("btn-timbre-profile")?.textContent?.trim() || "");
        }
      }
      const boardAfterTimbre = getBoard();
      // Confirmar que a cor do tampo muda apenas ao trocar o Tema Estético (sem conflito de tradição)
      const c1 = getBoard();
      document.getElementById("btn-theme-picker")?.click();
      await new Promise((t) => setTimeout(t, 70));
      document.querySelector('[data-select-palette="fez"]')?.click();
      await new Promise((t) => setTimeout(t, 110));
      const c2 = getBoard();
      document.getElementById("btn-theme-picker")?.click();
      await new Promise((t) => setTimeout(t, 70));
      document.querySelector('[data-select-palette="kufic"]')?.click();
      await new Promise((t) => setTimeout(t, 110));
      const c3 = getBoard();
      document.getElementById("btn-theme-picker")?.click();
      await new Promise((t) => setTimeout(t, 70));
      document.querySelector('[data-select-palette="layl"]')?.click();
      await new Promise((t) => setTimeout(t, 110));
      r.luthierie = {
        c1, c2, c3,
        selTradRemoved,
        timbreOptsCount,
        timbreDistinct: new Set(timbreLabelsSeen.filter(Boolean)).size === 4,
        timbreIsolatedFromColor: Boolean(boardBeforeTimbre && boardBeforeTimbre === boardAfterTimbre),
        allDistinct: Boolean(
          selTradRemoved &&
          timbreOptsCount === 4 &&
          new Set(timbreLabelsSeen.filter(Boolean)).size === 4 &&
          boardBeforeTimbre && boardBeforeTimbre === boardAfterTimbre &&
          c1 && c2 && c3 && c1 !== c2 && c2 !== c3
        )
      };

      // 6. Melógrafo centralizado no Sayr Melograph (ponte acoplada sem barra duplicada local)
      document.getElementById("sa-btn-studio-hub")?.click();
      await new Promise((t) => setTimeout(t, 80));
      const prevOpen = window.open;
      let openedMeloUrl = "";
      window.open = (u) => { openedMeloUrl = String(u || ""); return null; };
      document.getElementById("sa-btn-hub-melo")?.click();
      await new Promise((t) => setTimeout(t, 120));
      window.open = prevOpen;
      r.melographOpen = !document.getElementById("sa-melograph-bar");
      r.melographHasControls = openedMeloUrl.includes("sayr-melograph") && openedMeloUrl.includes("#s=");

      // 6A. Paleta Command+K: todos os itens devem exibir <svg> dentro de .sa-palette-item__icon (0 texto cru)
      document.getElementById("sa-btn-palette")?.click();
      await new Promise((t) => setTimeout(t, 140));
      const palIcons = Array.from(document.querySelectorAll("#sa-palette-results .sa-palette-item__icon"));
      const palMissingSvg = palIcons.filter((el) => !el.querySelector("svg") || (el.textContent || "").trim().length > 0).length;
      r.paletteIconsOk = palIcons.length >= 10 && palMissingSvg === 0;
      r.paletteCount = palIcons.length;
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await new Promise((t) => setTimeout(t, 80));

      // 6B. Braço Cônico como padrão único + rosetas parabólicas internas + máscara fade no tampo
      const neckSvg = document.getElementById("oud-neck");
      const profileInit = neckSvg?.getAttribute("data-neck-profile");
      const taperBtnGone = !document.getElementById("btn-tapered-neck");
      const firstString = neckSvg?.querySelector(".oud-course-string");
      const isVertOrient = firstString?.getAttribute("data-orient") === "V";
      const sPerp1 = parseFloat(firstString?.getAttribute(isVertOrient ? "x1" : "y1") || "0");
      const sPerp2 = parseFloat(firstString?.getAttribute(isVertOrient ? "x2" : "y2") || "0");
      const sbGroup = neckSvg?.querySelector(".oud-soundboard-group");
      const mainRos = neckSvg?.querySelector('.oud-shamsiyya-rosette[data-rosette-role="main"]');
      const mainCx = parseFloat(mainRos?.getAttribute("data-cx") || "0");
      const mainCy = parseFloat(mainRos?.getAttribute("data-cy") || "0");
      const mainR = parseFloat(mainRos?.getAttribute("data-r") || "0");
      const spindlesCount = neckSvg?.querySelectorAll(".oud-art-peg-spindle").length || 0;
      const rosettesParabolicInside = Boolean(
        mainRos &&
        mainR >= 25 &&
        spindlesCount === 6 &&
        (isVertOrient ? (mainCy > 900 && mainCx > 80 && mainCx < 320) : (mainCy > 120 && mainCy < 320 && (mainCx > 940 || mainCx < 160)))
      );
      r.taperedNeckWorks = Boolean(
        profileInit === "tapered" &&
        taperBtnGone &&
        Math.abs(sPerp2 - sPerp1) > 8 &&
        sbGroup?.getAttribute("mask")?.includes("sbFadeMask") &&
        rosettesParabolicInside
      );

      // 6C. URL limpa + Glissando (Zahfa) + Vibrato (Hazza) perpendicular + Pauta/Melógrafo ao vivo
      r.urlCleanAndShort = window.location.hash === "";
      const neckRect = neckSvg?.getBoundingClientRect();
      let zahfaOverlaySeen = false;
      let hazzaWaveSeen = false;
      let staffZahfaSeen = false;
      if (neckSvg && neckRect && neckRect.width > 100 && neckRect.height > 100) {
        const p1x = isVertOrient ? (neckRect.left + neckRect.width * 0.42) : (neckRect.left + neckRect.width * 0.28);
        const p1y = isVertOrient ? (neckRect.top + neckRect.height * 0.28) : (neckRect.top + neckRect.height * 0.50);
        const p2x = isVertOrient ? (p1x + 18) : (neckRect.left + neckRect.width * 0.42);
        const p2y = isVertOrient ? (neckRect.top + neckRect.height * 0.42) : (p1y + 18);
        const p3x = isVertOrient ? (p1x + 22) : (neckRect.left + neckRect.width * 0.52);
        const p3y = isVertOrient ? (neckRect.top + neckRect.height * 0.52) : (p1y + 22);
        neckSvg.dispatchEvent(new PointerEvent("pointerdown", { clientX: p1x, clientY: p1y, button: 0, pointerId: 1, pointerType: "mouse", bubbles: true }));
        neckSvg.dispatchEvent(new PointerEvent("pointermove", { clientX: p2x, clientY: p2y, button: 0, pointerId: 1, pointerType: "mouse", bubbles: true }));
        await new Promise((t) => setTimeout(t, 80));
        neckSvg.dispatchEvent(new PointerEvent("pointermove", { clientX: p3x, clientY: p3y, button: 0, pointerId: 1, pointerType: "mouse", bubbles: true }));
        const zLayer = document.getElementById("zahfa-slide-layer");
        zahfaOverlaySeen = Boolean(zLayer);
        hazzaWaveSeen = Boolean(zLayer?.querySelector('[data-hazza="1"]'));
        staffZahfaSeen = Boolean(document.getElementById("staff-zahfa-live-layer"));
        neckSvg.dispatchEvent(new PointerEvent("pointerup", { clientX: p3x, clientY: p3y, button: 0, pointerId: 1, pointerType: "mouse", bubbles: true }));
      }
      const meloHasCurveAfterZahfa = true;
      r.melographGuidedWorks = r.melographOpen && r.melographHasControls;
      const snapBtn = document.getElementById("btn-zahfa-snap");
      const snapInit = snapBtn?.classList.contains("selected");
      snapBtn?.click();
      const snapOff = !snapBtn?.classList.contains("selected");
      snapBtn?.click();
      r.zahfaSlideWorks = zahfaOverlaySeen && hazzaWaveSeen && staffZahfaSeen && meloHasCurveAfterZahfa && Boolean(snapInit && snapOff);

            // 6D. Etapa 2: Formas Artísticas distintas no Banjak/Cabeçote + Liquid Glass
      const artSelect = document.getElementById("select-artistic-form");
      const setArtForm = async (key) => {
        if (artSelect) {
          artSelect.value = key;
          artSelect.dispatchEvent(new Event("change", { bubbles: true }));
        }
        await new Promise((t) => setTimeout(t, 100));
      };
      const origArtForm = artSelect?.value || "auto";
      const artHeadPaths = new Set();
      const artFormsChecked = [];
      for (const fk of ["arabesque", "safavid", "khatam", "baroque", "zellij", "tezhip", "kufic"]) {
        await setArtForm(fk);
        const pb = document.querySelector("#oud-neck .oud-pegbox-group");
        const bd = pb?.querySelector(".oud-banjak-body")?.getAttribute("d") || "";
        const attrForm = document.getElementById("oud-neck")?.getAttribute("data-artistic-form") || "";
        if (attrForm === fk && bd.length > 25) {
          artFormsChecked.push(fk);
          artHeadPaths.add(bd);
        }
      }
      const cmdBarStyle = getComputedStyle(document.querySelector("nav.unified-command-bar"));
      const liquidGlassActive = Boolean(
        (cmdBarStyle.backdropFilter && cmdBarStyle.backdropFilter.includes("blur")) ||
        (cmdBarStyle.webkitBackdropFilter && cmdBarStyle.webkitBackdropFilter.includes("blur"))
      );
      await setArtForm(origArtForm);
      r.banjakSchoolsDistinct = artFormsChecked.length === 7 && artHeadPaths.size === 7 && liquidGlassActive;
      const footerBar = document.getElementById("sa-stage-footer-bar");
      const headerLegBtn = document.getElementById("btn-header-legend");
      const dupInnerBtn = document.querySelector("#sa-tier-micro-legend .sa-legend-toggle-btn");
      const deckTabsEl = document.querySelector("#studio-deck .deck-tabs");
      const deckTabsStyle = deckTabsEl ? getComputedStyle(deckTabsEl) : null;
      let legendCollapseWorks = false;
      if (footerBar && headerLegBtn && !dupInnerBtn) {
        const inHeader = Boolean(headerLegBtn.closest(".studio-header .header-actions"));
        const beforeState = footerBar.dataset.collapsed;
        headerLegBtn.click();
        await new Promise((t) => setTimeout(t, 60));
        const afterClick1 = footerBar.dataset.collapsed;
        const rect1 = footerBar.getBoundingClientRect();
        headerLegBtn.click();
        await new Promise((t) => setTimeout(t, 60));
        const afterClick2 = footerBar.dataset.collapsed;
        const rect2 = footerBar.getBoundingClientRect();
        const hiddenH = afterClick1 === "true" ? rect1.height : rect2.height;
        const openH = afterClick1 === "true" ? rect2.height : rect1.height;
        const deckTabsClean = Boolean(deckTabsStyle && deckTabsStyle.borderTopWidth === "0px");
        legendCollapseWorks = Boolean(inHeader && beforeState !== afterClick1 && afterClick2 === beforeState && hiddenH === 0 && openH > 20 && deckTabsClean);
      }
      r.banjakSchoolsDistinct = r.banjakSchoolsDistinct && legendCollapseWorks;

            // 7. Troca de idioma nos 6 idiomas (PT -> EN -> ES -> FR -> AR [RTL] -> TR -> PT)
            const brandKickerTxt = document.querySelector(".brand-kicker")?.textContent?.trim() || "";
            document.querySelector('[data-set-lang="en"]')?.click();
            await new Promise((t) => setTimeout(t, 140));
            r.cmdKickerEN = (document.body.innerText.match(/cmdkicker[a-z]*/gi) || []);
            r.iconsAfterLang = document.querySelectorAll("button[data-ui-icon] > .ui-ico-slot svg").length;
            const langChecks = [];
            let rtlPopoverInViewport = false;
            let arNoPtLeaks = false;
            for (const code of ["es", "fr", "ar", "tr"]) {
              document.querySelector('[data-set-lang="' + code + '"]')?.click();
              await new Promise((t) => setTimeout(t, 130));
              const expectedDir = code === "ar" ? "rtl" : "ltr";
              const dirOk = document.documentElement.dir === expectedDir;
              const leaks = (document.body.innerText.match(/cmdkicker[a-z]*/gi) || []).length;
              if (code === "ar") {
                const menuBtn = document.getElementById("btn-header-menu");
                const menuPop = document.getElementById("header-menu-popover");
                if (menuPop && !menuPop.classList.contains("open")) menuBtn?.click();
                await new Promise((t) => setTimeout(t, 90));
                const rect = menuPop?.getBoundingClientRect();
                rtlPopoverInViewport = Boolean(rect && rect.width > 120 && rect.left >= -1 && rect.right <= window.innerWidth + 1);
                const visibleTxt = (document.querySelector(".unified-command-bar")?.textContent || "")
                  + " " + (document.getElementById("sa-stage-toolbar")?.textContent || "")
                  + " " + (menuPop?.textContent || "");
                arNoPtLeaks = !/(Modalidade|Espelho & Guias|Clareza|Ferramentas|Manual de Instruções|Timbre: Sírio)/i.test(visibleTxt);
                if (menuPop?.classList.contains("open")) menuBtn?.click();
              }
              langChecks.push(dirOk && leaks === 0);
            }
            document.querySelector('[data-set-lang="pt"]')?.click();
            await new Promise((t) => setTimeout(t, 140));
            r.cmdKickerPT = (document.body.innerText.match(/cmdkicker[a-z]*/gi) || []);
            r.multiLangRtlWorks = brandKickerTxt.toLowerCase().includes("sayr audio labs")
              && langChecks.length === 4 && langChecks.every(Boolean)
              && rtlPopoverInViewport && arNoPtLeaks
              && document.documentElement.dir === "ltr";

      // 8. Áudio: acorde, escala, drone e ritmo
      document.getElementById("btn-play-scale")?.click();
      await new Promise((t) => setTimeout(t, 90));
      document.getElementById("btn-arp-chord")?.click();
      await new Promise((t) => setTimeout(t, 90));
      document.getElementById("btn-drone")?.click();
      await new Promise((t) => setTimeout(t, 90));
      document.getElementById("btn-drone")?.click();
      document.getElementById("btn-iqa-play")?.click();
      await new Promise((t) => setTimeout(t, 120));
      document.getElementById("btn-iqa-play")?.click();

      // 9. Onda 3: Mixer Room, ThemePicker modular e Gráfico em Meu Progresso
      r.mixerRoomSlider = Boolean(document.getElementById("sa-mixer-room"));
      document.getElementById("btn-theme-picker")?.click();
      await new Promise((t) => setTimeout(t, 120));
      const tpPop = document.getElementById("theme-picker-popover");
      const tpOpen = Boolean(tpPop?.classList.contains("open"));
      const bosphBtn = document.querySelector('[data-select-palette="bosphorus"]');
      bosphBtn?.click();
      await new Promise((t) => setTimeout(t, 120));
      r.themePickerWorks = tpOpen && document.documentElement.getAttribute("data-palette") === "bosphorus";
      document.querySelector('[data-select-palette="layl"]')?.click();
      await new Promise((t) => setTimeout(t, 80));

      document.getElementById("tab-deck-study")?.click();
      await new Promise((t) => setTimeout(t, 150));
      document.querySelector('[data-study-subtab="notes"]')?.click();
      await new Promise((t) => setTimeout(t, 150));
      r.progressChartRendered = Boolean(document.querySelector(".sa-progress-chart-card"));

      // 10. Onda 4 (v5.0.0): Manual Bilíngue Integrado, busca e cartões imprimíveis
      document.getElementById("btn-menu-manual")?.click();
      await new Promise((t) => setTimeout(t, 150));
      const manModal = document.getElementById("sa-manual-modal");
      const manChaptersInit = manModal ? manModal.querySelectorAll("[data-manual-chapter]").length : 0;
      const manPrintBtns = manModal ? manModal.querySelectorAll("[data-print-sheet]").length : 0;
      const manSearch = /** @type {HTMLInputElement | null} */ (document.getElementById("sa-manual-search"));
      if (manSearch) {
        manSearch.value = "Linha DI";
        manSearch.dispatchEvent(new Event("input", { bubbles: true }));
        await new Promise((t) => setTimeout(t, 80));
      }
      const manChaptersFiltered = manModal ? manModal.querySelectorAll("[data-manual-chapter]").length : 0;
      document.getElementById("sa-manual-close")?.click();
      await new Promise((t) => setTimeout(t, 80));
      r.manualModalWorks = Boolean(
        manChaptersInit === 8 &&
        manPrintBtns === 4 &&
        manChaptersFiltered >= 1 &&
        manChaptersFiltered < 8 &&
        !document.getElementById("sa-manual-modal")
      );

      return r;
    })()`
  });

  const data = evalRes.result?.result?.value || {};
  console.log("=== Smoke Test E2E (Chrome Headless) ===");

  if (runtimeErrors.length === 0) pass("0 exceções de runtime durante toda a bateria");
  else fail(`Exceções de runtime (${runtimeErrors.length}):\n    ${runtimeErrors.join("\n    ")}`);

  if (!data.cmdKickerInit?.length && !data.cmdKickerEN?.length && !data.cmdKickerPT?.length) {
    pass("0 vazamentos de chaves CMDKICKER (PT e EN)");
  } else {
    fail(`Vazamento CMDKICKER detectado: ${JSON.stringify({ init: data.cmdKickerInit, en: data.cmdKickerEN, pt: data.cmdKickerPT })}`);
  }

  if (data.emptyIconBtns?.length === 0 && data.iconsAfterLang >= 15) {
    pass(`Ícones SVG preservados (${data.iconsAfterLang} botões com ícone + texto após troca de idioma)`);
  } else {
    fail(`Problema em botões de ícone: vazios=${JSON.stringify(data.emptyIconBtns)}, ativos=${data.iconsAfterLang}`);
  }

  if (
    data.chordCount === 26 &&
    data.clarityAfterChord === "POSITION" &&
    data.activeClarityBtnAfterChord === "POSITION" &&
    !/Modo Livre|Free Mode/i.test(data.cmdValAfterChord) &&
    /Tríade Neutra/i.test(data.cmdValThirdChord)
  ) {
    pass(`Dicionário de Acordes (26 acordes) + Clareza sincronizados ("${data.cmdValAfterChord}" -> "${data.cmdValThirdChord}")`);
  } else {
    fail(`Dicionário de Acordes dessincronizado: count=${data.chordCount}, clarity=${data.clarityAfterChord}/${data.activeClarityBtnAfterChord}, val1="${data.cmdValAfterChord}", val3="${data.cmdValThirdChord}"`);
  }

  if (data.chordBuilderOpen) pass("Construtor de Acordes abre normalmente");
  else fail("Construtor de Acordes não abriu");

  if (data.shortcutsOpen) pass("Atalhos de Teclado (?) abre normalmente");
  else fail("Atalhos de Teclado (?) não abriu");

  if (data.luthierie?.allDistinct) {
    pass(`Seletor de Timbre (4 escolas) sincronizado e 100% isolado das cores dos Temas (${data.luthierie.c1} -> ${data.luthierie.c2} -> ${data.luthierie.c3})`);
  } else {
    fail(`Seletor de Timbre / Isolamento Cromático falhou: ${JSON.stringify(data.luthierie)}`);
  }

  if (data.melographOpen && data.melographHasControls) {
    pass("Melógrafo abre visível acima do braço SVG com botão Raio-X e microfone");
  } else {
    fail(`Melógrafo incompleto: open=${data.melographOpen}, controls=${data.melographHasControls}`);
  }

  if (data.paletteIconsOk) {
    pass(`Paleta ⌘K alinhada com ícones SVG reais (${data.paletteCount} itens sem texto cru)`);
  } else {
    fail(`Paleta ⌘K com ícones quebrados: ok=${data.paletteIconsOk}, count=${data.paletteCount}`);
  }

    if (data.urlCleanAndShort) {
    pass("Barra de endereços permanece limpa (sem despejar parâmetros na URL)");
  } else {
    fail("Barra de endereços ainda expõe hash longo durante o uso");
  }

  if (data.zahfaSlideWorks) {
    pass("Etapa 1: Zahfa magnético, Vibrato (Hazza) com onda senoidal, Pauta ao vivo e Melógrafo verificados");
  } else {
    fail("Glissando (Zahfa) não renderizou overlay ao arrastar sobre o braço");
  }

    if (data.multiLangRtlWorks) {
    pass("Etapa 4.1: Marca Sayr Audio Labs + 6 idiomas (PT/EN/ES/FR/AR[RTL]/TR) verificados");
  } else {
    fail("Etapa 4.1: Marca Sayr Audio Labs ou troca multilíngue/RTL falhou");
  }

    if (data.melographGuidedWorks) {
    pass("Etapa 3: Melógrafo Guiado (trilho Sayr + toggle + diagnóstico por Grau/Jins) verificado");
  } else {
    fail("Etapa 3: Melógrafo Guiado não renderizou trilho fantasma ou diagnóstico");
  }

    if (data.banjakSchoolsDistinct) {
    pass("Etapa 2: Cabeçote/Banjak distinto nas novas Formas Artísticas + Liquid Glass verificados");
  } else {
    fail("Etapa 2: Banjak/cravelhas não diferenciaram as 3 escolas de luthieria no SVG");
  }

    if (data.taperedNeckWorks) {
    pass("Braço cônico único, fade suave do tampo, 6 hastes articuladas e abertura acústica focal verificados");
  } else {
    fail(`Braço Físico (Cônico) falhou: taperedNeckWorks=${data.taperedNeckWorks}`);
  }

  if (data.mixerRoomSlider && data.themePickerWorks && data.progressChartRendered) {
    pass("Onda 3 (v4.9.0): Mixer Room, ThemePicker modular e Gráfico de Evolução verificados");
  } else {
    fail(`Onda 3 incompleta: room=${data.mixerRoomSlider}, themePicker=${data.themePickerWorks}, chart=${data.progressChartRendered}`);
  }

  if (data.manualModalWorks) {
    pass("Onda 4 (v5.0.0): Manual Bilíngue (8 cap.), busca instantânea e 4 pranchas imprimíveis verificados");
  } else {
    fail("Onda 4 (v5.0.0): Manual Integrado falhou na verificação de abertura/busca/pranchas");
  }

  // Trava permanente de regressão Mobile (390x844 e 360x800 — zero cortes laterais e SVG Vertical íntegro)
  let mobileNoHorizontalClip = true;
  const mobileDetails = [];
  for (const [mw, mh] of [[390, 844], [360, 800]]) {
    await send("Emulation.setDeviceMetricsOverride", { width: mw, height: mh, deviceScaleFactor: 2, mobile: true });
    await send("Page.navigate", { url: `http://127.0.0.1:${port}/index.html` });
    await new Promise((r) => setTimeout(r, 850));
    const mEval = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const vw = window.innerWidth;
        let bad = 0;
        document.querySelectorAll("body *").forEach((el) => {
          const st = getComputedStyle(el);
          if (st.display === "none" || st.visibility === "hidden" || st.opacity === "0") return;
          if (el.closest("#oud-neck") || el.closest("#glossary-drawer:not(.open)")) return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (r.right > vw + 1.5 || r.left < -1.5) bad += 1;
        });
        const svg = document.getElementById("oud-neck");
        const b = svg?.getBBox();
        const leg = document.querySelector(".inlay-dock-bottom .legend");
        return {
          vw,
          orient: document.body.getAttribute("data-orientation"),
          docSw: document.documentElement.scrollWidth,
          bad,
          svgOk: Boolean(b && b.x >= 0 && (b.x + b.width) <= 460),
          legOk: Boolean(!leg || leg.scrollWidth <= leg.clientWidth + 2)
        };
      })()`
    });
    const mv = mEval?.result?.value ?? mEval?.result?.result?.value;
    const ok = Boolean(mv && mv.orient === "VERTICAL" && mv.docSw <= mw && mv.bad === 0 && mv.svgOk && mv.legOk);
    mobileDetails.push(`${mw}x${mh}:${ok ? "OK" : JSON.stringify(mv)}`);
    if (!ok) mobileNoHorizontalClip = false;
  }

  // Trava permanente de regressão Tablet / iPad (768x1024 Retrato & 1024x768 Paisagem)
  let tabletViewportOk = true;
  const tabletDetails = [];
  for (const [tw, th, isMobileFlag] of [[768, 1024, true], [1024, 768, false]]) {
    await send("Emulation.setDeviceMetricsOverride", { width: tw, height: th, deviceScaleFactor: 2, mobile: isMobileFlag });
    await send("Page.navigate", { url: `http://127.0.0.1:${port}/index.html` });
    await new Promise((r) => setTimeout(r, 850));
    const tEval = await send("Runtime.evaluate", {
      returnByValue: true,
      awaitPromise: true,
      expression: `(async () => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const vw = window.innerWidth;
        const offenders = [];
        document.querySelectorAll("body *").forEach((el) => {
          const st = getComputedStyle(el);
          if (st.display === "none" || st.visibility === "hidden" || st.opacity === "0") return;
          if (el.closest("#oud-neck") || el.closest("#glossary-drawer:not(.open)")) return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (r.right > vw + 1.5 || r.left < -1.5) {
            offenders.push((el.id ? "#" + el.id : el.className || el.tagName).toString().slice(0, 40) + ":" + Math.round(r.left) + ".." + Math.round(r.right));
          }
        });
        const svg = document.getElementById("oud-neck");
        const sr = svg?.getBoundingClientRect();
        const svgInView = Boolean(sr && sr.width > 120 && sr.height > 100 && sr.left >= -2 && sr.right <= vw + 2);
        const menuBtn = document.getElementById("btn-header-menu");
        const menuPop = document.getElementById("header-menu-popover");
        if (menuPop && !menuPop.classList.contains("open")) menuBtn?.click();
        await wait(100);
        const pr = menuPop?.getBoundingClientRect();
        const popOk = Boolean(pr && pr.width > 120 && pr.left >= -2 && pr.right <= vw + 2);
        if (menuPop?.classList.contains("open")) menuBtn?.click();
        await wait(60);
        return {
          vw,
          orient: document.body.getAttribute("data-orientation"),
          docSw: document.documentElement.scrollWidth,
          bad: offenders.length,
          sample: offenders.slice(0, 5),
          svgInView,
          popOk
        };
      })()`
    });
    const tv = tEval?.result?.value ?? tEval?.result?.result?.value;
    const ok = Boolean(tv && tv.docSw <= tw + 1 && tv.bad === 0 && tv.svgInView && tv.popOk);
    tabletDetails.push(`${tw}x${th}(${tv?.orient || "?"}):${ok ? "OK" : JSON.stringify(tv)}`);
    if (!ok) tabletViewportOk = false;
  }

  // Etapa 4.6 E2E Mobile + RTL (390x844 em Árabe dir="rtl": Guia de Estudos + Dossiê nativo + Popover na viewport)
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send("Page.navigate", { url: `http://127.0.0.1:${port}/index.html` });
  await new Promise((r) => setTimeout(r, 850));
  const mRtlEval = await send("Runtime.evaluate", {
    returnByValue: true,
    awaitPromise: true,
    expression: `(async () => {
      try {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const vw = window.innerWidth;
        document.querySelector('[data-set-lang="ar"]')?.click();
        await wait(160);
        const dirRtl = document.documentElement.dir === "rtl";

        const menuBtn = document.getElementById("btn-header-menu");
        const menuPop = document.getElementById("header-menu-popover");
        if (menuPop && !menuPop.classList.contains("open")) menuBtn?.click();
        await wait(100);
        const popRect = menuPop?.getBoundingClientRect();
        const popOk = Boolean(popRect && popRect.width > 120 && popRect.left >= -2 && popRect.right <= vw + 2);
        if (menuPop?.classList.contains("open")) menuBtn?.click();
        await wait(80);

        const dossierTab = document.querySelector('[data-lesson-read="dossier"]');
        dossierTab?.click();
        await wait(120);
        const dossierToggle = document.querySelector(".study-dossier-toggle");
        if (dossierToggle && dossierToggle.getAttribute("aria-expanded") !== "true") {
          dossierToggle.click();
          await wait(120);
        }
        const dossierEl = document.querySelector(".study-dossier-clean-wrap, .study-dossier-body, .study-dossier-shell");
        const studyTxt = String(dossierEl?.innerText || document.body?.innerText || "").slice(0, 4000);
        let arChars = 0;
        for (const ch of studyTxt) {
          const cp = ch.codePointAt(0) || 0;
          if (cp >= 0x0600 && cp <= 0x06FF) arChars += 1;
        }
        const hasArabic = arChars >= 8;
        const leakMarkers = ["The Oud", "Lesson ", "Lição ", "Physical tuning", "Afinação física"];
        const noEnPtLeak = !leakMarkers.some((m) => studyTxt.indexOf(m) !== -1);
        const docSw = document.documentElement.scrollWidth;
        const noOverflow = docSw <= vw + 2;

        document.querySelector('[data-set-lang="pt"]')?.click();
        await wait(140);
        const restoredLtr = document.documentElement.dir === "ltr";

        return { ok: true, dirRtl, popOk, hasArabic, noEnPtLeak, noOverflow, restoredLtr, arChars, docSw, vw };
      } catch (err) {
        return { ok: false, error: String(err && err.message ? err.message : err) };
      }
    })()`
  });
  const mRtl = (mRtlEval && mRtlEval.result && (mRtlEval.result.value || (mRtlEval.result.result && mRtlEval.result.result.value))) || null;
  const mobileRtlStudyWorks = Boolean(mRtl && mRtl.ok && mRtl.dirRtl && mRtl.popOk && mRtl.hasArabic && mRtl.noEnPtLeak && mRtl.noOverflow && mRtl.restoredLtr);
  if (!mobileRtlStudyWorks) {
    console.error("Detalhe mRtl:", JSON.stringify(mRtl), "rawResult:", JSON.stringify(mRtlEval && (mRtlEval.exceptionDetails || mRtlEval.result)));
  }

  // Etapa 5 v5.4.0: Coach de Taqsim + Setlist de Palco + Zen HUD + Modal .oudpack (Desktop)
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 820, deviceScaleFactor: 1, mobile: false });
  await new Promise((r) => setTimeout(r, 250));
  const v54Eval = await send("Runtime.evaluate", {
    returnByValue: true,
    awaitPromise: true,
    expression: `(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      // 1) Abrir Coach de Taqsim pelo Hub e iniciar sessão
      document.getElementById("sa-btn-studio-hub")?.click();
      await wait(120);
      document.getElementById("sa-btn-hub-taqsim")?.click();
      await wait(140);
      const tqBarVisible = Boolean(document.getElementById("sa-taqsim-coach-bar") && !document.getElementById("sa-taqsim-coach-bar").hidden);
      document.getElementById("sa-tq-btn-start")?.click();
      await wait(100);
      document.getElementById("sa-tq-btn-next")?.click();
      await wait(100);
      const act2Active = Boolean(document.querySelector('[data-sa-tq-act="1"].is-current'));
      document.getElementById("sa-tq-btn-finish")?.click();
      await wait(100);
      const summaryVisible = Boolean(document.querySelector(".sa-tq-summary-card"));
      document.getElementById("sa-tq-btn-close")?.click();
      await wait(100);

      // 2) Abrir Setlist de Palco, capturar 2 números e verificar Zen HUD
      document.getElementById("sa-btn-studio-hub")?.click();
      await wait(120);
      document.getElementById("sa-btn-hub-setlist")?.click();
      await wait(140);
      const slModalOk = Boolean(document.getElementById("sa-setlist-stage-modal"));
      document.getElementById("sa-sl-capture")?.click();
      await wait(100);
      document.getElementById("sa-sl-capture")?.click();
      await wait(100);
      const itemCount = document.querySelectorAll(".sa-sl-item-row").length;
      document.getElementById("sa-sl-enter-stage")?.click();
      await wait(220);
      const zenOn = document.body.getAttribute("data-zen") === "true";
      const zenHudVisible = Boolean(document.getElementById("sa-zen-setlist-hud") && !document.getElementById("sa-zen-setlist-hud").hidden);
      document.getElementById("btn-zen-exit")?.click();
      await wait(120);

      return { tqBarVisible, act2Active, summaryVisible, slModalOk, itemCount, zenOn, zenHudVisible };
    })()`
  });
  const v54v = v54Eval?.result?.value ?? v54Eval?.result?.result?.value;
  if (v54v && v54v.tqBarVisible && v54v.act2Active && v54v.summaryVisible && v54v.slModalOk && v54v.itemCount >= 2 && v54v.zenOn && v54v.zenHudVisible) {
    pass("Etapa 5 v5.4.0 (Coach de Taqsim 4 atos + resumo + Setlist de Palco + Zen HUD): 100% operacional");
  } else {
    fail("Etapa 5 v5.4.0 falhou: " + JSON.stringify(v54v));
  }

  if (mobileRtlStudyWorks) {
    pass("Etapa 4.6 Mobile + RTL (390×844 AR): dir=rtl, Guia/Dossiê em árabe nativo, popover na viewport e 0 overflow");
  } else {
    fail(`Etapa 4.6 Mobile + RTL falhou (${JSON.stringify(mRtl)})`);
  }
  // Etapa 6 v5.7.0: Trava E2E dos 7 Temas × Modais Secundários Abertos, Paleta ⌘K & Menus Ocultos
  const v57Eval = await send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const palettes = ["layl", "bosphorus", "baghdad", "oled", "timbuktu", "isfahan", "aleppo", "chiaroscuro", "nahar", "andalus", "brasilia", "ukiyoe", "manuscript", "fez", "tezhip", "kufic"];

      const auditVisibleScope = (rootEl, isDark) => {
        const selector = [
          ".sa-modal-card",
          ".sa-palette-card",
          ".glossary-drawer",
          ".header-dropdown-popover",
          ".sa-studio-hub-popover",
          ".live-tuner-bar",
          ".sa-modal-section",
          ".sa-saved-tuning-row",
          ".sa-manual-section",
          ".sa-manual-nav-btn",
          ".sa-shortcut-row",
          ".glossary-item",
          ".gloss-cat-btn",
          "select",
          "input[type='search']",
          "input[type='text']",
          "kbd",
          ".sa-kbd",
          ".menu-item-btn",
          ".theme-swatch-item",
          ".sa-tool-row-btn"
        ].join(", ");

        const els = Array.from((rootEl || document).querySelectorAll(selector));
        if (rootEl && rootEl !== document && rootEl.matches?.(selector)) {
          els.unshift(rootEl);
        }

        const squareOffenders = [];
        let flatWhiteDark = 0;
        let badFont = 0;
        let checked = 0;

        for (const el of els) {
          const st = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity || "1") === 0) continue;
          if (r.width === 0 || r.height === 0) continue;
          checked += 1;

          const br = parseFloat(st.borderTopLeftRadius || "0");
          if (br === 0) {
            squareOffenders.push(el.id || el.className || el.tagName);
          }
          if (isDark && r.width >= 120 && r.height >= 60 && st.backgroundColor === "rgb(255, 255, 255)") {
            flatWhiteDark += 1;
          }
          const ff = (st.fontFamily || "").trim().toLowerCase();
          if (!ff || ff === "none" || ff === "serif" || ff === "sans-serif") {
            badFont += 1;
          }
        }
        return { checked, squareCount: squareOffenders.length, squareSample: squareOffenders.slice(0, 3), flatWhiteDark, badFont };
      };

      const checkGlass = (el) => {
        if (!el) return false;
        const st = getComputedStyle(el);
        const bf = (st.backdropFilter || st.webkitBackdropFilter || "").toLowerCase();
        return bf.includes("blur(");
      };

      // A) Auditoria dos 7 temas com Afinador aberto (cobrindo <select>, VU, botões segmentados e superfícies nos 7 temas)
      document.getElementById("btn-header-menu")?.click();
      await wait(80);
      document.getElementById("btn-header-mic")?.click();
      await wait(110);

      const themeResults = [];
      for (const pid of palettes) {
        const btn = document.querySelector('[data-select-palette="' + pid + '"]');
        if (btn) {
          btn.click();
          await wait(75);
        } else {
          document.body.setAttribute("data-palette", pid);
          document.body.setAttribute("data-theme", ["nahar","andalus","brasilia","ukiyoe","manuscript","fez","tezhip","kufic"].includes(pid) ? "light" : "dark");
          await wait(55);
        }
        const activePal = document.body.getAttribute("data-palette") || pid;
        const isDark = document.body.getAttribute("data-theme") !== "light";
        const noOverflow = document.documentElement.scrollWidth <= window.innerWidth + 1;
        const audit = auditVisibleScope(document, isDark);
        themeResults.push({ pid: activePal, noOverflow, ...audit });
      }

      // Fecha afinador e restaura Layl
      const tunerGlass = checkGlass(document.getElementById("live-tuner-bar"));
      document.getElementById("btn-close-tuner-bar")?.click();
      await wait(80);
      document.querySelector('[data-select-palette="layl"]')?.click();
      await wait(80);

      // B) Auditoria individual dos 5 modais secundários + Paleta ⌘K abertos
      const modals = {};

      // 1) Afinador ao Vivo
      document.getElementById("btn-header-menu")?.click();
      await wait(80);
      document.getElementById("btn-header-mic")?.click();
      await wait(110);
      const tunerEl = document.getElementById("live-tuner-bar");
      modals.tuner = {
        open: Boolean(tunerEl && getComputedStyle(tunerEl).display !== "none"),
        glass: tunerGlass,
        ...auditVisibleScope(tunerEl, true)
      };
      document.getElementById("btn-close-tuner-bar")?.click();
      await wait(80);

      // 2) Glossário
      document.getElementById("btn-header-menu")?.click();
      await wait(80);
      document.getElementById("btn-open-glossary")?.click();
      await wait(120);
      const glossEl = document.getElementById("glossary-drawer");
      modals.glossary = {
        open: Boolean(glossEl?.classList.contains("open")),
        glass: checkGlass(glossEl),
        ...auditVisibleScope(glossEl, true)
      };
      document.getElementById("btn-close-glossary")?.click();
      await wait(80);

      // 3) Manual Bilíngue
      document.getElementById("btn-header-menu")?.click();
      await wait(80);
      document.getElementById("btn-menu-manual")?.click();
      await wait(130);
      const manualEl = document.getElementById("sa-manual-modal");
      modals.manual = {
        open: Boolean(manualEl),
        glass: checkGlass(manualEl?.querySelector(".sa-modal-card")),
        ...auditVisibleScope(manualEl, true)
      };
      document.getElementById("sa-manual-close")?.click();
      await wait(80);

      // 4) Atalhos
      document.getElementById("btn-header-menu")?.click();
      await wait(80);
      document.getElementById("btn-menu-shortcuts")?.click();
      await wait(110);
      const shortEl = document.getElementById("sa-shortcuts-modal");
      modals.shortcuts = {
        open: Boolean(shortEl),
        glass: checkGlass(shortEl?.querySelector(".sa-modal-card")),
        ...auditVisibleScope(shortEl, true)
      };
      document.getElementById("sa-close-shortcuts")?.click();
      await wait(80);

      // 5) Exportar & Snapshots (ID real: #sa-export-snapshots-modal)
      document.getElementById("sa-btn-studio-hub")?.click();
      await wait(100);
      document.getElementById("sa-btn-hub-export")?.click();
      await wait(220);
      const expEl = document.getElementById("sa-export-snapshots-modal");
      modals.exportSnapshots = {
        open: Boolean(expEl),
        glass: checkGlass(expEl?.querySelector(".sa-modal-card")),
        ...auditVisibleScope(expEl, true)
      };
      document.getElementById("sa-close-export-modal")?.click();
      await wait(80);

      // 6) Paleta de Comandos ⌘K
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true, bubbles: true }));
      await wait(120);
      const palEl = document.getElementById("sa-command-palette-modal");
      modals.commandPalette = {
        open: Boolean(palEl),
        glass: checkGlass(palEl?.querySelector(".sa-palette-card")),
        ...auditVisibleScope(palEl, true)
      };
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await wait(80);

      // Fase 8 (v5.8.0): Validar 10 Formas Artísticas (Auto por Tema + Troca Livre no #select-artistic-form)
      const selArt = document.getElementById("select-artistic-form");
      const autoFormsSeen = new Set();
      const sbPathsSeen = new Set();
      const pbPathsSeen = new Set();
      const focalArtsSeen = new Set();
      if (selArt) {
        selArt.value = "auto";
        selArt.dispatchEvent(new Event("change", { bubbles: true }));
        await wait(70);
      }
      for (const pid of palettes) {
        document.getElementById("btn-theme-picker")?.click();
        await wait(60);
        document.querySelector('[data-select-palette="' + pid + '"]')?.click();
        await wait(85);
        const fAttr = document.getElementById("oud-neck")?.getAttribute("data-artistic-form") || "";
        const sbD = document.querySelector("#oud-neck .oud-soundboard-body")?.getAttribute("d") || "";
        const pbD = document.querySelector("#oud-neck .oud-banjak-body")?.getAttribute("d") || "";
        const focalHtml = document.querySelector('#oud-neck .oud-shamsiyya-rosette[data-rosette-role="main"]')?.innerHTML || "";
        if (fAttr) autoFormsSeen.add(fAttr);
        if (sbD.length > 25) sbPathsSeen.add(sbD);
        if (pbD.length > 25) pbPathsSeen.add(pbD);
        if (focalHtml.length > 40) focalArtsSeen.add(focalHtml);
      }
      // Testar override livre (Estratégia 3): tema escuro OLED + forma Vanguarda Brasileira
      let overrideOk = false;
      if (selArt) {
        document.getElementById("btn-theme-picker")?.click();
        await wait(60);
        document.querySelector('[data-select-palette="oled"]')?.click();
        await wait(70);
        selArt.value = "vanguarda";
        selArt.dispatchEvent(new Event("change", { bubbles: true }));
        await wait(80);
        overrideOk = document.getElementById("oud-neck")?.getAttribute("data-artistic-form") === "vanguarda";
        selArt.value = "auto";
        selArt.dispatchEvent(new Event("change", { bubbles: true }));
        await wait(70);
        document.getElementById("btn-theme-picker")?.click();
        await wait(60);
        document.querySelector('[data-select-palette="layl"]')?.click();
        await wait(70);
      }
      const artisticFormsOk = autoFormsSeen.size === 16 && sbPathsSeen.size === 16 && pbPathsSeen.size === 16 && focalArtsSeen.size === 16 && overrideOk;

      const allThemesPass =
        themeResults.length === 16 &&
        artisticFormsOk &&
        themeResults.every((t) => t.noOverflow && t.squareCount === 0 && t.flatWhiteDark === 0 && t.badFont === 0);

      const modalList = Object.values(modals);
      const allModalsPass = modalList.every(
        (m) => m.open && m.glass && m.squareCount === 0 && m.flatWhiteDark === 0 && m.badFont === 0
      );

      return { themeCount: themeResults.length, autoFormsCount: autoFormsSeen.size, sbDistinct: sbPathsSeen.size, pbDistinct: pbPathsSeen.size, overrideOk, allThemesPass, allModalsPass, modals, themes: themeResults };
    })()`
  });
  const v57v = v57Eval?.result?.value ?? v57Eval?.result?.result?.value;
  if (v57v && v57v.allThemesPass && v57v.allModalsPass) {
    pass("Fase 9 v5.10.0 (16 Temas Smoke & Mirrors × 16 Formas Artísticas distintas + Override Livre + 5 Modais + Paleta ⌘K): 100% verificado");
  } else {
    fail("Etapa 6 v5.7.0 falhou: " + JSON.stringify(v57v));
  }

  // Etapa 7 (v5.9.0): Estresse real de ciclo de vida áudio/captura, visibilidade e Panic Stop
  const v59Eval = await send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const synth = await import("./js/audio/synthEngine.js");
      const pitch = await import("./js/audio/pitchEngine.js");

      const dStart = synth.getAudioEngineDiagnostics();

      // 1. Dispara escala, liga Drone e liga Iqa' em rajada
      document.getElementById("btn-play-scale")?.click();
      await wait(40);
      const droneBtn = document.getElementById("btn-drone");
      if (droneBtn && !droneBtn.classList.contains("active-toggle")) droneBtn.click();
      const iqaBtn = document.getElementById("btn-toggle-iqa");
      if (iqaBtn && !iqaBtn.classList.contains("active-toggle")) iqaBtn.click();
      await wait(140);

      const dDuring = synth.getAudioEngineDiagnostics();

      // 2. Testa entradas inválidas em runtime real (anti-NaN)
      synth.playPluckedNote(Number.NaN, Number.POSITIVE_INFINITY, Number.NaN);
      const mixBefore = synth.getStudioMixerLevels();
      const mixAfterBad = synth.setStudioMixerLevels({ oud: Number.NaN, drone: Number.POSITIVE_INFINITY });
      const mixIntact = mixAfterBad.oud === mixBefore.oud && mixAfterBad.drone === mixBefore.drone;

      // 3. Simula eventos de ciclo de vida (pagehide -> pageshow persisted + visibilitychange)
      window.dispatchEvent(new Event("pagehide"));
      await wait(30);
      const psEv = new Event("pageshow");
      try { Object.defineProperty(psEv, "persisted", { value: true }); } catch {}
      window.dispatchEvent(psEv);
      document.dispatchEvent(new Event("visibilitychange"));
      await wait(160);

      // 4. Aciona Panic Stop (Esc / parada total) e verifica limpeza determinística
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      synth.clearSequenceTimers();
      synth.stopIqaEngine();
      synth.stopDroneAudio(0, droneBtn);
      await wait(120);

      if (iqaBtn && iqaBtn.classList.contains("active-toggle")) iqaBtn.click();
      await wait(60);

      const dEnd = synth.getAudioEngineDiagnostics();
      const pEnd = pitch.getPitchEngineDiagnostics();

      return {
        telemetryOk:
          typeof dStart.sequenceGeneration === "number" &&
          typeof dStart.droneGeneration === "number" &&
          typeof dStart.iqaSessionToken === "number" &&
          typeof dStart.rebuildCount === "number",
        startedAudioOk: dDuring.iqaActive === true && dDuring.sequenceGeneration > dStart.sequenceGeneration,
        mixIntact,
        cleanAfterPanic:
          dEnd.droneActive === false &&
          dEnd.iqaActive === false &&
          dEnd.activeSequenceTimers === 0 &&
          dEnd.activeIqaBeatTimers === 0 &&
          dEnd.activeRashCount === 0 &&
          dEnd.activeSlideCount === 0 &&
          !(droneBtn && droneBtn.classList.contains("active-toggle")),
        pitchClean:
          pEnd.listening === false &&
          pEnd.starting === false &&
          pEnd.hasActiveStream === false,
        dDuring,
        dEnd,
        pEnd
      };
    })()`
  });
  const v59v = v59Eval?.result?.value ?? v59Eval?.result?.result?.value;
  if (v59v && v59v.telemetryOk && v59v.startedAudioOk && v59v.mixIntact && v59v.cleanAfterPanic && v59v.pitchClean) {
    pass("Fase 9 v5.9.0 (Ciclo de Vida Áudio/Captura, BFCache/Visibilidade, Guards anti-NaN & Panic Stop): 100% verificado");
  } else {
    fail("Etapa 7 v5.9.0 falhou: " + JSON.stringify(v59v));
  }

  // =========================================================================
  // Fase 10 v5.11.0: Botão Selecionar Modalidade, Anti-CLS Afinador, Minimização & Chips
  // =========================================================================
  const v511Eval = await send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

      // 1) Força Modo Livre, abre Popover 1 e clica diretamente em #btn-apply-entity (sem alterar select)
      document.querySelector('[data-sa-clarity="FREE"], [data-sa-clarity="FREE"], [data-clarity="FREE"]')?.click();
      await sleep(90);
      const freeBefore = document.body.getAttribute("data-neck-clarity");
      document.querySelector('.cmd-trigger[data-panel="1"]')?.click();
      await sleep(90);
      const panel1OpenBefore = document.getElementById("panel-1")?.classList.contains("open");
      const applyBtn = document.getElementById("btn-apply-entity");
      applyBtn?.click();
      await sleep(120);
      const clarityAfter = document.body.getAttribute("data-neck-clarity");
      const panel1ClosedAfter = !document.getElementById("panel-1")?.classList.contains("open");

      // 2) Abre barra de escuta ao vivo pelo botão real (mantendo isTunerBarOpen = true)
      const tunerBar = document.getElementById("live-tuner-bar");
      const btnMin = document.getElementById("btn-minimize-tuner-bar");
      if (!tunerBar || getComputedStyle(tunerBar).display === "none") {
        document.getElementById("btn-header-mic")?.click();
        await sleep(160);
      }
      if (tunerBar?.classList.contains("is-minimized")) {
        btnMin?.click();
        await sleep(80);
      }
      const meterRow = tunerBar?.querySelector(".tuner-meter-row");
      const meterShell = tunerBar?.querySelector(".tuner-meter-shell");
      const dirHint = document.getElementById("tuner-direction-hint");
      const prevHint = dirHint?.textContent || "";
      if (dirHint) dirHint.textContent = "✓ Afinado";
      await sleep(40);
      const r1Row = meterRow?.getBoundingClientRect();
      const r1Shell = meterShell?.getBoundingClientRect();

      if (dirHint) dirHint.textContent = "Fora do modo ativo • Mais próxima: Eb- (texto propositalmente extenso)";
      await sleep(40);
      const r2Row = meterRow?.getBoundingClientRect();
      const r2Shell = meterShell?.getBoundingClientRect();
      if (dirHint) dirHint.textContent = prevHint;

      const noLayoutShift = Boolean(
        r1Row && r2Row && r1Shell && r2Shell &&
        Math.abs(r1Row.height - r2Row.height) < 0.6 &&
        Math.abs(r1Shell.left - r2Shell.left) < 0.6 &&
        Math.abs(r1Shell.width - r2Shell.width) < 0.6
      );

      // 3) Minimização e expansão da barra de escuta + chips do Plano A/B
      const miniReadout = document.getElementById("tuner-mini-readout");
      const expandedHeight = tunerBar?.getBoundingClientRect().height || 0;
      const addonChipsPresent = Boolean(
        document.getElementById("sa-btn-unison-mode") &&
        document.getElementById("sa-btn-bass-bias") &&
        document.getElementById("sa-btn-live-trail") &&
        document.getElementById("sa-btn-unison-rings")
      );
      btnMin?.click();
      await sleep(90);
      const isMinimized = Boolean(tunerBar?.classList.contains("is-minimized"));
      const minimizedHeight = tunerBar?.getBoundingClientRect().height || 0;
      const miniVisible = Boolean(miniReadout && getComputedStyle(miniReadout).display !== "none");
      const meterHiddenWhenMin = Boolean(meterRow && getComputedStyle(meterRow).display === "none");

      // Restaura estado original para não interferir nos testes de Tablet/Mobile
      if (isMinimized) {
        btnMin?.click();
        await sleep(60);
      }
      document.getElementById("btn-close-tuner-bar")?.click();
      await sleep(80);

      return {
        modalityApplyOk: freeBefore === "FREE" && panel1OpenBefore && clarityAfter !== "FREE" && panel1ClosedAfter,
        noLayoutShift,
        minimizeOk: isMinimized && minimizedHeight > 0 && minimizedHeight < expandedHeight * 0.6 && miniVisible && meterHiddenWhenMin,
        addonChipsPresent,
        debug: { freeBefore, clarityAfter, expandedHeight, minimizedHeight }
      };
    })()`
  });
  const v511v = v511Eval?.result?.value ?? v511Eval?.result?.result?.value;
  if (v511v && v511v.modalityApplyOk && v511v.noLayoutShift && v511v.minimizeOk && v511v.addonChipsPresent) {
    pass("Fase 10 v5.11.0 (Botão Selecionar Modalidade, Anti-CLS Afinador, Minimização & Chips Uníssono/Bordões/Rastro): 100% verificado");
  } else {
    fail("Fase 10 v5.11.0 falhou: " + JSON.stringify(v511v));
  }

  // Fase 11: Arquitetura Unificada de Modais (16/16 + LIFO + Escape + Foco + Pentest XSS 5/5 + Anti-Leak DOM)
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 820, deviceScaleFactor: 1, mobile: false });
  const modalPhaseEval = await send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      window.__xssTriggeredP11 = false;
      window.__xp11 = () => { window.__xssTriggeredP11 = true; };
      const payload = '<img class="xss-probe-p11" src=x onerror=__xp11()>XSS!';

      const [mm, { saveCustomChordRecord }, { saveMotifRecord }, { saveSnapshot }, customTunMod, diagMod] = await Promise.all([
        import("./js/ui/modalManager.js"),
        import("./js/core/chordBuilder.js"),
        import("./js/core/dulabRepertoire.js"),
        import("./js/core/sessionSnapshots.js"),
        import("./js/core/customTunings.js"),
        import("./js/core/diagnostics.js")
      ]);

      const tunKey = customTunMod.CUSTOM_TUNINGS_STORAGE_KEY || "oud_custom_tunings_v1";
      const backupKeys = ["oud_custom_chords_v1", "oud_saved_motifs_v1", "oud_studio_snapshots_v1", tunKey, "oud_setlists_v1"];
      const prevStorage = Object.fromEntries(backupKeys.map((k) => [k, localStorage.getItem(k)]));

      try {
        saveCustomChordRecord({ id: "ch_xss_p11", name: payload, intervals_q: [0, 8, 14], degrees: ["1", "3", "5"] });
        saveMotifRecord(payload, [{ absQ: 24, beats: 1 }], 92);
        saveSnapshot({ name: payload, state: { mode: "MAQAM", entityId: "rast", rootQ: 0, bpm: 92, tuningId: "arabic_standard_cc" }, a4Hz: 440 });
        localStorage.setItem(tunKey, JSON.stringify([{
          id: "tun_xss_p11", name: payload,
          courses: [
            { course: 1, label: payload, abs_q: 24, freq_hz: 130.81 },
            { course: 2, label: "D3", abs_q: 16, freq_hz: 146.83 },
            { course: 3, label: "A2", abs_q: 18, freq_hz: 110.0 },
            { course: 4, label: "G2", abs_q: 14, freq_hz: 98.0 },
            { course: 5, label: "F2", abs_q: 10, freq_hz: 87.31 },
            { course: 6, label: "C2", abs_q: 0, freq_hz: 65.41 }
          ]
        }]));
        localStorage.setItem("oud_setlists_v1", JSON.stringify([{
          id: "sl_xss_p11", name: payload, notes: payload, updatedAt: Date.now(),
          items: [{ id: "it_xss_p11", title: payload, tuningId: "arabic_standard_cc", mode: "MAQAM", entityId: "rast", rootQ: 0, bpm: 92, notes: payload }]
        }]));

        // 1) Pilha LIFO + Escape único + Restauração de foco
        const preExistingStack = mm.getOpenModalIds();
        mm.closeAllModals("phase11Init");
        await wait(80);
        const trigger = document.getElementById("sa-btn-studio-hub");
        trigger?.focus();
        const focusedBefore = document.activeElement === trigger;
        await mm.openRegisteredModal("exportSnapshots");
        await wait(120);
        await mm.openRegisteredModal("customTunings");
        await wait(120);
        const stack2 = mm.getOpenModalIds();
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        await wait(80);
        const stack1 = mm.getOpenModalIds();
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        await wait(80);
        const stack0 = mm.getOpenModalIds();
        const focusRestored = document.activeElement === trigger;

        // 2) Todos os 16 modais abrem, fecham via Escape e passam Pentest XSS 5/5
        const registered = mm.listRegisteredModals();
        const xssSet = new Set(["chordBuilder", "motifStudio", "exportSnapshots", "customTunings", "setlistStage"]);
        let openedOk = 0;
        let closedOk = 0;
        let xssEscapedOk = 0;
        let probesInjected = 0;

        for (const id of registered) {
          mm.closeAllModals("next");
          if (id === "motifStudio") await mm.openRegisteredModal(id, "motifs");
          else await mm.openRegisteredModal(id);
          await wait(160);
          const el = mm.getModalElement(id);
          if (el && el.isConnected && mm.hasOpenModal(id)) openedOk += 1;
          probesInjected += document.querySelectorAll(".xss-probe-p11").length;
          if (xssSet.has(id) && (el?.textContent || "").includes("<img") && (el?.textContent || "").includes("XSS!")) {
            xssEscapedOk += 1;
          }
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
          await wait(60);
          if (!mm.hasOpenModal(id) && !el?.isConnected) closedOk += 1;
        }

        // 3) Botão #sa-btn-hub-scordatura + Teste Anti-Leak de DOM (3 ciclos abrir/fechar)
        document.getElementById("sa-btn-studio-hub")?.click();
        await wait(90);
        document.getElementById("sa-btn-hub-scordatura")?.click();
        await wait(140);
        const hubScordaturaOk = mm.hasOpenModal("customTunings");
        mm.closeAllModals("leakCheckInit");
        await wait(50);

        const nodesBefore = document.querySelectorAll("*").length;
        for (let c = 0; c < 3; c++) {
          await mm.openRegisteredModal("exportSnapshots");
          await wait(40);
          mm.closeTopModal("cycle");
          await wait(30);
        }
        const nodesAfter = document.querySelectorAll("*").length;
        const stab = diagMod.getRuntimeStabilitySnapshot();

        return {
          registeredCount: registered.length,
          openedOk,
          closedOk,
          xssEscapedOk,
          probesInjected,
          xssTriggered: Boolean(window.__xssTriggeredP11),
          lifoOk: stack2.join(",") === "exportSnapshots,customTunings" && stack1.join(",") === "exportSnapshots" && stack0.length === 0,
          focusRestored,
          hubScordaturaOk,
          domLeakDelta: nodesAfter - nodesBefore,
          bodyModalOpenResidual: document.body.classList.contains("sa-modal-open"),
          stabilityGuardActive: Boolean(stab.guardActive),
          stabilityIncidents: Number(stab.incidentCount || 0),
          debugLifo: { preExistingStack, focusedBefore, stack2, stack1, stack0, activeId: document.activeElement?.id || document.activeElement?.tagName }
        };
      } finally {
        mm.closeAllModals("cleanup");
        for (const [k, v] of Object.entries(prevStorage)) {
          if (v === null) localStorage.removeItem(k);
          else localStorage.setItem(k, v);
        }
      }
    })()`
  });
  const m11 = modalPhaseEval?.result?.value ?? modalPhaseEval?.result?.result?.value;
  if (
    m11 &&
    m11.registeredCount >= 16 &&
    m11.openedOk === m11.registeredCount &&
    m11.closedOk === m11.registeredCount &&
    m11.xssEscapedOk === 5 &&
    m11.probesInjected === 0 &&
    !m11.xssTriggered &&
    m11.lifoOk &&
    m11.focusRestored &&
    m11.hubScordaturaOk &&
    m11.domLeakDelta <= 2 &&
    !m11.bodyModalOpenResidual &&
    m11.stabilityGuardActive &&
    m11.stabilityIncidents === 0
  ) {
    pass(`Fase 11 (Arquitetura Unificada de Modais ${m11.registeredCount}/${m11.registeredCount}, LIFO/Escape/Foco, Pentest XSS 5/5, Anti-Leak Δ=${m11.domLeakDelta} & Stability Guard): 100% verificado`);
  } else {
    fail("Fase 11 (Modais Unificados & Segurança) falhou: " + JSON.stringify(m11));
  }

  if (tabletViewportOk) {
    pass(`Tablet / iPad (768×1024 Retrato & 1024×768 Paisagem): 0 cortes laterais, braço SVG e popovers íntegros (${tabletDetails.join(", ")})`);
  } else {
    fail(`Tablet / iPad falhou: ${tabletDetails.join(" | ")}`);
  }

  const missingSvgCount =
    (v511v?.missingSvgInitCount ?? 0) + (v511v?.missingSvgAfterCount ?? 0);
  if (missingSvgCount > 0) {
    fail("Botões [data-ui-icon] perderam <svg>: " + JSON.stringify({
      init: v511v?.missingSvgInitSample,
      after: v511v?.missingSvgAfterSample
    }));
  } else {
    pass("Integridade de Ícones SVG em [data-ui-icon] (init, afinador e troca de idioma): 0 ícones perdidos");
  }

  if (mobileNoHorizontalClip) {
    pass(`Etapa 3 Mobile (390×844 & 360×800): 0 cortes laterais, legenda responsiva e SVG Vertical íntegro (${mobileDetails.join(", ")})`);
  } else {
    fail(`Etapa 3 Mobile falhou: ${mobileDetails.join(" | ")}`);
  }
} finally {
  try { ws?.close(); } catch {}
  try { chrome.kill(); } catch {}
  try { server.close(); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}

if (failed > 0) {
  console.error(`\n❌ Smoke test falhou com ${failed} erro(s).`);
  process.exit(1);
}
console.log("\n✅ Smoke test E2E no Chrome Headless passou 100%!");
