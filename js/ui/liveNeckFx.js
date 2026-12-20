import { t } from "../core/i18n.js";
// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";
/**
 * Braço Vivo (Ripple luminoso, ressonância de oitavas no hover e vibração tátil)
 * + Faixa Inspetora Viva no Rodapé do Braço (modelo String Atlas v7.8 / v8.9).
 *
 * Usa captura (capture: true) para ler os data-attrs ANTES de ev.stopPropagation()
 * e ANTES de refreshAll() reconstruir o SVG, desenhando o ripple no próximo frame.
 */

import { scaleFreqToA4, loadSavedA4Hz } from "../core/pitchStabilizer.js";

import { setSafeHtml } from '../core/safeDom.js';
const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * @param {any} deps
 */
export function createLiveNeckFxController(deps) {
  /** @type {{ absQ: number, pitchClassQ: number, qFromNut: number, course: number, freq: number, label: string } | null} */
  let inspectedNote = null;
  let boundSvg = false;

  const isEn = () => deps.getState?.()?.lang !== "pt";

  function ensureFxLayer(svg) {
    let layer = svg.querySelector("#sa-live-fx-layer");
    if (!layer) {
      layer = document.createElementNS(SVG_NS, "g");
      layer.setAttribute("id", "sa-live-fx-layer");
      layer.setAttribute("pointer-events", "none");
      svg.appendChild(layer);
    }
    return layer;
  }

  function spawnPluckRipple(cx, cy, isMicro = false) {
    const svg = /** @type {SVGElement | null} */ (/** @type {unknown} */ (document.getElementById("oud-neck")));
    if (!svg || !Number.isFinite(cx) || !Number.isFinite(cy)) return;
    const layer = ensureFxLayer(svg);

    const color = isMicro ? "#c49be0" : "#e2b963";
    const ring = document.createElementNS(SVG_NS, "circle");
    ring.setAttribute("class", "sa-pluck-ripple");
    ring.setAttribute("cx", String(cx));
    ring.setAttribute("cy", String(cy));
    ring.setAttribute("r", "10");
    ring.setAttribute("fill", "none");
    ring.setAttribute("stroke", color);
    ring.setAttribute("stroke-width", "3");
    layer.appendChild(ring);

    const halo = document.createElementNS(SVG_NS, "circle");
    halo.setAttribute("class", "sa-pluck-flash");
    halo.setAttribute("cx", String(cx));
    halo.setAttribute("cy", String(cy));
    halo.setAttribute("r", "13");
    halo.setAttribute("fill", isMicro ? "rgba(196, 155, 224, 0.36)" : "rgba(226, 185, 99, 0.36)");
    layer.appendChild(halo);

    window.setTimeout(() => {
      ring.remove();
      halo.remove();
    }, 560);
  }


  /** @type {WeakMap<Element, number>} */
  const vibClearTimers = new WeakMap();

  function triggerStringVibration(courseNumber, isMicro = false) {
    const svg = /** @type {SVGElement | null} */ (/** @type {unknown} */ (document.getElementById("oud-neck")));
    if (!svg || !Number.isFinite(courseNumber)) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      return;
    }
    const strings = svg.querySelectorAll(`.oud-course-string[data-course="${courseNumber}"]`);
    if (!strings.length) return;
    const layer = ensureFxLayer(svg);
    const glowColor = isMicro ? "#c49be0" : "#e2b963";

    strings.forEach((lineEl) => {
      const orient = lineEl.getAttribute("data-orient") || "H";
      const cls = orient === "V" ? "is-string-vib-v" : "is-string-vib-h";
      const prevTimer = vibClearTimers.get(lineEl);
      if (prevTimer) window.clearTimeout(prevTimer);
      lineEl.classList.remove("is-string-vib-h", "is-string-vib-v");
      window.requestAnimationFrame(() => {
        if (lineEl.isConnected) lineEl.classList.add(cls);
      });

      const x1 = lineEl.getAttribute("x1");
      const y1 = lineEl.getAttribute("y1");
      const x2 = lineEl.getAttribute("x2");
      const y2 = lineEl.getAttribute("y2");
      if (x1 && y1 && x2 && y2) {
        const pulse = document.createElementNS(SVG_NS, "line");
        pulse.setAttribute("class", `sa-string-glow ${cls}`);
        pulse.setAttribute("x1", x1);
        pulse.setAttribute("y1", y1);
        pulse.setAttribute("x2", x2);
        pulse.setAttribute("y2", y2);
        pulse.setAttribute("stroke", glowColor);
        pulse.setAttribute("stroke-width", "2.6");
        pulse.setAttribute("stroke-linecap", "round");
        layer.appendChild(pulse);
        window.setTimeout(() => {
          pulse.remove();
        }, 430);
      }

      const clearId = window.setTimeout(() => {
        vibClearTimers.delete(lineEl);
        lineEl.classList.remove("is-string-vib-h", "is-string-vib-v");
      }, 445);
      vibClearTimers.set(lineEl, clearId);
    });
  }

  function setHoverOctaveResonance(pcq) {
    const svg = document.getElementById("oud-neck");
    if (!svg) return;
    svg.querySelectorAll(".note-node.is-octave-hover").forEach((el) => {
      el.classList.remove("is-octave-hover");
    });
    if (pcq === null || pcq === "") return;
    svg.querySelectorAll(`.note-node[data-pcq="${pcq}"]`).forEach((el) => {
      el.classList.add("is-octave-hover");
    });
  }

  function renderInspectorStrip() {
    if (typeof document === "undefined") return;
    const host =
      document.querySelector(".neck-showcase") ||
      document.querySelector(".fretboard-panel") ||
      document.querySelector("main");
    if (!host) return;

    const lang = deps.getState?.()?.lang || "pt";
    const labelsMap = {
      pt: { show: "Mostrar guia e inspetor do braço", hide: "Ocultar guia e inspetor do braço" },
      en: { show: "Show fingerboard guide & inspector", hide: "Hide fingerboard guide & inspector" },
      es: { show: "Mostrar guía e inspector del mástil", hide: "Ocultar guía e inspector del mástil" },
      fr: { show: "Afficher le guide et l'inspecteur", hide: "Masquer le guide et l'inspecteur" },
      ar: { show: "إظهار دليل الزند والمفتش", hide: "إخفاء دليل الزند والمفتش" },
      tr: { show: "Sap göstergesini ve inceleyiciyi göster", hide: "Sap göstergesini ve inceleyiciyi gizle" }
    };
    const lbls = labelsMap[lang] || labelsMap.en;

    let footerBar = document.getElementById("sa-stage-footer-bar");
    if (!footerBar) {
      footerBar = document.createElement("div");
      footerBar.id = "sa-stage-footer-bar";
      footerBar.className = "sa-stage-footer-bar";
      footerBar.dataset.userPinned = "";
      footerBar.dataset.autoCollapsed = "0";
      footerBar.dataset.collapsed = "false";

      footerBar.addEventListener("mouseenter", () => {
        if (footerBar.dataset.userPinned === "" && footerBar.dataset.autoTimerId) {
          window.clearTimeout(Number(footerBar.dataset.autoTimerId));
          footerBar.dataset.autoTimerId = "";
        }
      });
      footerBar.addEventListener("mouseleave", () => {
        if (footerBar.dataset.userPinned === "" && footerBar.dataset.autoCollapsed !== "1" && footerBar.dataset.collapsed !== "true" && !inspectedNote) {
          const tid = window.setTimeout(() => {
            footerBar.dataset.autoTimerId = "";
            if (footerBar.dataset.userPinned === "" && !inspectedNote) {
              footerBar.dataset.autoCollapsed = "1";
              syncFooterVisibility(true);
            }
          }, 2200);
          footerBar.dataset.autoTimerId = String(tid);
        }
      });

      host.appendChild(footerBar);
    }

    // Botão circular único no cabeçalho superior, ao lado de Tema e Opções
    let headerBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("btn-header-legend"));
    const headerActions = document.querySelector(".studio-header .header-actions");
    if (!headerBtn && headerActions) {
      headerBtn = document.createElement("button");
      headerBtn.type = "button";
      headerBtn.id = "btn-header-legend";
      headerBtn.className = "header-menu-btn sa-header-legend-btn";
      setSafeHtml(headerBtn, uiIcon("eye", { size: 16 }));
      const insertRef =
        headerActions.querySelector(".theme-picker-shell") ||
        headerActions.querySelector("#btn-theme-picker") ||
        headerActions.querySelector(".header-menu-wrap") ||
        headerActions.querySelector("#btn-header-menu");
      if (insertRef && insertRef.parentElement === headerActions) {
        headerActions.insertBefore(headerBtn, insertRef);
      } else {
        headerActions.appendChild(headerBtn);
      }

      headerBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const fb = document.getElementById("sa-stage-footer-bar");
        if (!fb) return;
        if (fb.dataset.autoTimerId) {
          window.clearTimeout(Number(fb.dataset.autoTimerId));
          fb.dataset.autoTimerId = "";
        }
        const willCollapse = fb.dataset.collapsed !== "true";
        fb.dataset.userPinned = willCollapse ? "0" : "1";
        fb.dataset.autoCollapsed = "1";
        syncFooterVisibility(willCollapse);
      });
    }

    const syncFooterVisibility = (collapsed) => {
      footerBar.dataset.collapsed = collapsed ? "true" : "false";
      const btn = document.getElementById("btn-header-legend");
      if (btn) {
        const isOpen = !collapsed;
        btn.classList.toggle("active-menu-btn", isOpen);
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        btn.setAttribute("aria-pressed", isOpen ? "true" : "false");
        btn.setAttribute("aria-label", isOpen ? lbls.hide : lbls.show);
        btn.setAttribute("title", isOpen ? lbls.hide : lbls.show);
      }
    };

    const microLeg = document.getElementById("sa-tier-micro-legend");
    if (microLeg && microLeg.parentElement !== footerBar) {
      footerBar.appendChild(microLeg);
    }

    let strip = document.getElementById("sa-inspector-strip");
    if (!strip) {
      strip = document.createElement("div");
      strip.id = "sa-inspector-strip";
      strip.className = "sa-inspector-strip";
      footerBar.prepend(strip);
    }

    const isFreeMode = document.body?.dataset?.saClarity === "FREE";
    if (inspectedNote && footerBar.dataset.userPinned !== "0") {
      if (footerBar.dataset.autoTimerId) {
        window.clearTimeout(Number(footerBar.dataset.autoTimerId));
        footerBar.dataset.autoTimerId = "";
      }
      syncFooterVisibility(false);
    } else if (footerBar.dataset.userPinned === "1") {
      syncFooterVisibility(false);
    } else if (footerBar.dataset.userPinned === "0") {
      syncFooterVisibility(true);
    } else if (isFreeMode && footerBar.dataset.autoCollapsed !== "1") {
      syncFooterVisibility(false);
      if (!footerBar.dataset.autoTimerId) {
        const tid = window.setTimeout(() => {
          footerBar.dataset.autoTimerId = "";
          if (footerBar.dataset.userPinned === "" && !inspectedNote) {
            footerBar.dataset.autoCollapsed = "1";
            syncFooterVisibility(true);
          }
        }, 5000);
        footerBar.dataset.autoTimerId = String(tid);
      }
    } else {
      syncFooterVisibility(footerBar.dataset.collapsed !== "false");
    }

    if (!inspectedNote) {
      setSafeHtml(strip, `<span class="sa-inspector-hint">${t(lang, "liveFooterHint")}</span>`);
      return;
    }

    const pcs = deps.getPitchClasses24?.() || [];
    const pcObj = pcs[inspectedNote.pitchClassQ] || {};
    const noteLatin = pcObj.flat || inspectedNote.label || "—";
    const noteArabic = pcObj.arabic || "";
    const a4 = deps.getA4Hz?.() || loadSavedA4Hz();
    const calibratedHz = scaleFreqToA4(inspectedNote.freq, a4);
    const microTag = pcObj.micro
      ? `<span class="sa-insp-badge sa-insp-badge--micro">${t(lang, "liveQuarterTone")}</span>`
      : "";
    const posTag = inspectedNote.qFromNut === 0
      ? t(lang, "staffOpenWord")
      : `q=${inspectedNote.qFromNut}`;

    setSafeHtml(strip, `
      <div class="sa-insp-main">
        <strong class="sa-insp-note">${noteLatin}</strong>
        ${noteArabic ? `<span class="sa-insp-arabic">${noteArabic}</span>` : ""}
        ${microTag}
        <span class="sa-insp-meta">${t(lang, `courseOrd${inspectedNote.course}`)} ${t(lang, "courseWord")} · ${posTag} · ${calibratedHz.toFixed(1)} Hz <small>(A4=${a4})</small></span>
      </div>
      <div class="sa-insp-actions">
        <button type="button" id="sa-insp-play" class="sa-mini-chip">${uiIcon("volume", { size: 14 })} ${t(lang, "livePlayBtn")}</button>
        <button type="button" id="sa-insp-root" class="sa-mini-chip">${uiIcon("target", { size: 14 })} ${t(lang, "liveSetRootBtn")}</button>
        <button type="button" id="sa-insp-clear" class="sa-mini-chip" title="${t(lang, "liveClearBtn")}">✕</button>
      </div>
    `);

    strip.querySelector("#sa-insp-play")?.addEventListener("click", () => {
      if (!inspectedNote) return;
      deps.onPlayFreq?.(inspectedNote.freq);
    });
    strip.querySelector("#sa-insp-root")?.addEventListener("click", () => {
      if (!inspectedNote) return;
      deps.onMakeRoot?.(inspectedNote);
    });
    strip.querySelector("#sa-insp-clear")?.addEventListener("click", () => {
      inspectedNote = null;
      renderInspectorStrip();
      deps.onClearSelection?.();
    });
  }

  function bindDeckDelegation() {
    if (boundSvg || typeof document === "undefined") return;
    boundSvg = true;

    // CAPTURE = true: dispara ANTES de ev.stopPropagation() e ANTES de refreshAll() limpar o SVG!
    document.addEventListener(
      "click",
      (ev) => {
        const target = /** @type {Element | null} */ (ev.target);
        const node = target?.closest?.("#oud-neck .note-node");
        if (!node) return;

        const nx = Number(node.getAttribute("data-nx"));
        const ny = Number(node.getAttribute("data-ny"));
        const absQ = Number(node.getAttribute("data-absq"));
        const pcq = Number(node.getAttribute("data-pcq"));
        const course = Number(node.getAttribute("data-course"));
        const qFromNut = Number(node.getAttribute("data-q"));
        const freq = Number(node.getAttribute("data-freq"));
        const isMicro =
          node.getAttribute("data-micro") === "1" ||
          node.getAttribute("data-free-micro") === "1";

        if (Number.isFinite(absQ) && Number.isFinite(pcq) && Number.isFinite(freq)) {
          inspectedNote = {
            absQ,
            pitchClassQ: pcq,
            qFromNut: Number.isFinite(qFromNut) ? qFromNut : 0,
            course: Number.isFinite(course) ? course : 1,
            freq,
            label: node.querySelector("text")?.textContent || ""
          };
          renderInspectorStrip();
        }

        // Desenha o ripple no próximo frame para sobreviver ao re-render do SVG disparado pelo clique
        if (Number.isFinite(nx) && Number.isFinite(ny)) {
          window.requestAnimationFrame(() => {
            spawnPluckRipple(nx, ny, isMicro);
            if (Number.isFinite(course)) triggerStringVibration(course, isMicro);
          });
        }
      },
      true
    );

    document.addEventListener("pointerover", (ev) => {
      const target = /** @type {Element | null} */ (ev.target);
      const node = target?.closest?.("#oud-neck .note-node");
      if (!node) return;
      const pcq = node.getAttribute("data-pcq");
      if (pcq !== null) setHoverOctaveResonance(pcq);
    });

    document.addEventListener("pointerout", (ev) => {
      const target = /** @type {Element | null} */ (ev.target);
      const node = target?.closest?.("#oud-neck .note-node");
      if (!node) return;
      const related = /** @type {Element | null} */ (ev.relatedTarget);
      if (related && node.contains(related)) return;
      setHoverOctaveResonance(null);
    });
  }

  bindDeckDelegation();
  renderInspectorStrip();

  return {
    spawnPluckRipple,
    triggerStringVibration,
    renderInspectorStrip,
    clearInspection: () => {
      inspectedNote = null;
      renderInspectorStrip();
    }
  };
}
