import { toolT } from "../core/i18nToolsLocales.js";
// @ts-check
import { uiIcon, setIconButtonContent } from "./icons.js";

import { setSafeHtml } from '../core/safeDom.js';
/**
 * Converte nível RMS de gate em porcentagem visual do medidor VU.
 * @param {number} gateRms
 * @returns {number}
 */
export function gateRmsToVuPct(gateRms) {
  const db = 20 * Math.log10(Math.max(1e-5, gateRms));
  return Math.max(0, Math.min(100, ((db + 60) / 60) * 100));
}

/**
 * Cria controlador de interface e leitura do afinador ao vivo.
 * @param {any} deps
 */
export function createTunerController(deps) {
  let clipHoldTimer = 0;
  let micCalActive = false;
  /** @type {number[]} */
  let micCalSamples = [];
  let micCalTimer = 0;
  let micCalTickTimer = 0;
  let tunerMinimized = false;
  let inputDrawerOpen = false;
  try {
    tunerMinimized = window.localStorage?.getItem("oud_tuner_minimized_v1") === "1";
  } catch {
    tunerMinimized = false;
  }

  /**
   * Alterna ou define o estado recolhido da barra de escuta sem interromper o detector YIN.
   * @param {boolean} next
   */
  function setTunerMinimized(next) {
    tunerMinimized = Boolean(next);
    try {
      window.localStorage?.setItem("oud_tuner_minimized_v1", tunerMinimized ? "1" : "0");
    } catch {
      // modo privado
    }
    syncLiveTunerUI();
  }

  function toggleTunerMinimized() {
    setTunerMinimized(!tunerMinimized);
  }

  /**
   * Alterna a visibilidade do menu expansível de entrada/interface dentro da caixa do microfone.
   * @param {boolean} [nextState]
   */
  function toggleInputDrawer(nextState) {
    inputDrawerOpen = typeof nextState === "boolean" ? nextState : !inputDrawerOpen;
    syncLiveTunerUI();
  }

  function isTunerMinimized() {
    return tunerMinimized;
  }
  let micCalNoticeTimer = 0;
  let micCalEndsAt = 0;
  let micCalNotice = "";

  /**
   * @param {string} code
   * @returns {string}
   */
  function getTunerErrorText(code) {
    const lg = deps.getState().lang || "pt";
    const errDetail = deps.getTunerErrorDetail ? deps.getTunerErrorDetail() : "";
    if (code === "PERMISSION_DENIED") return toolT(lg, "tunErrPerm");
    if (code === "NO_MICROPHONE") return toolT(lg, "tunErrNoMic");
    if (code === "INSECURE_CONTEXT") return toolT(lg, "tunErrHttps");
    if (code === "UNSUPPORTED") return toolT(lg, "tunErrUnsupported");
    const suffix = errDetail ? ` (${errDetail})` : "";
    return toolT(lg, "tunErrGeneric") + suffix;
  }

  function renderAudioInputDeviceOptions() {
    const sel = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-tuner-device"));
    if (!sel) return;

    const lg = deps.getState().lang || "pt";
    const currentId = deps.getPitchInputDeviceId();
    const devices = deps.getAvailableInputDevices() || [];
    sel.replaceChildren();

    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.textContent = toolT(lg, "tunDefaultInput");
    sel.appendChild(defaultOpt);

    let foundSaved = currentId === "";
    devices.forEach((/** @type {any} */ dev, /** @type {number} */ idx) => {
      if (!dev.deviceId) return;
      const opt = document.createElement("option");
      opt.value = dev.deviceId;
      opt.textContent = dev.label || toolT(lg, "tunAudioInputN", { n: idx + 1 });
      sel.appendChild(opt);
      if (dev.deviceId === currentId) {
        foundSaved = true;
      }
    });

    sel.value = foundSaved ? currentId : "";
  }

  function refreshAudioInputDevices() {
    deps
      .listAudioInputDevices()
      .then((/** @type {any[]} */ devs) => {
        deps.setAvailableInputDevices(devs);
        renderAudioInputDeviceOptions();
      })
      .catch(() => {
        // Ignora em navegadores restritos
      });
  }

  /**
   * @param {any} level
   */
  function renderLiveInputLevel(level) {
    const fillEl = document.getElementById("tuner-vu-fill");
    const gateMarkEl = document.getElementById("tuner-vu-gate-mark");
    const dbEl = document.getElementById("tuner-vu-db");
    const clipEl = document.getElementById("tuner-clip-badge");
    if (!fillEl || !dbEl || !clipEl) return;

    if (gateMarkEl) {
      const pct = level ? level.gatePct : gateRmsToVuPct(deps.getPitchNoiseGate());
      gateMarkEl.style.left = `${pct.toFixed(1)}%`;
    }

    if (!level || !deps.isPitchListening()) {
      fillEl.style.width = "0%";
      dbEl.textContent = "-∞ dB";
      window.clearTimeout(clipHoldTimer);
      clipEl.classList.remove("is-clipping");
      clipEl.setAttribute("aria-hidden", "true");
      return;
    }

    if (micCalActive && Number.isFinite(level.rms)) {
      micCalSamples.push(level.rms);
    }
    fillEl.style.width = `${level.pct.toFixed(1)}%`;
    dbEl.textContent = level.db <= -58 ? "-∞ dB" : `${Math.round(level.db)} dB`;

    if (level.clipping) {
      clipEl.classList.add("is-clipping");
      clipEl.setAttribute("aria-hidden", "false");
      window.clearTimeout(clipHoldTimer);
      clipHoldTimer = window.setTimeout(() => {
        clipEl.classList.remove("is-clipping");
        clipEl.setAttribute("aria-hidden", "true");
      }, 650);
    }
  }

  function syncMobileMicButton() {
    const btnMobMic = document.getElementById("btn-mob-mic");
    if (!btnMobMic) return;
    const listeningNow = deps.isPitchListening();
    const isBarOpen = deps.isTunerBarOpen ? deps.isTunerBarOpen() : false;
    const isLine = deps.getPitchInputProfile() === "LINE";

    btnMobMic.classList.toggle("active-toggle", listeningNow || isBarOpen);
    btnMobMic.setAttribute("aria-pressed", (listeningNow || isBarOpen) ? "true" : "false");

    const icoEl = btnMobMic.querySelector(".mob-tab-ico");
    const lblEl = btnMobMic.querySelector(".mob-tab-lbl");
    const iconName = isLine ? "lineIn" : "mic";
    const lbl = isLine
      ? toolT(deps.getState().lang, "tunLine")
      : toolT(deps.getState().lang, "tunMobMic");
    if (icoEl && lblEl) {
      setSafeHtml(icoEl, uiIcon(iconName, { size: 18 }));
      lblEl.textContent = lbl;
    } else {
      btnMobMic.textContent = lbl;
    }
  }

  function renderTunerCoursesList() {
    const container = document.getElementById("tuner-courses-list");
    if (!container) return;
    container.replaceChildren();

    const st = deps.getState();
    const tunings = deps.getTunings();
    const tuning = tunings.find((/** @type {any} */ x) => x.id === st.tuningId) || tunings[0];
    if (!tuning) return;

    const lockedCourse = deps.getLockedTunerCourse();
    const latestDet = deps.getLatestPitchDetection ? deps.getLatestPitchDetection() : null;

    const orderedCourses = [...tuning.courses].sort((a, b) => b.course - a.course);
    orderedCourses.forEach((cObj) => {
      const isLocked = lockedCourse === cObj.course;
      const isTunerGuide = latestDet?.mode === "CHROMATIC_24TET" || latestDet?.mode === "TUNER";
      const isDetected = isTunerGuide && latestDet?.courseNumber === cObj.course;
      const isInTune = isDetected && latestDet?.status === "IN_TUNE";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = ["tuner-course-btn", isLocked ? "is-locked" : "", isDetected ? "is-detected" : "", isInTune ? "is-in-tune" : ""]
        .filter(Boolean)
        .join(" ");
      btn.dataset.courseLock = String(cObj.course);
      btn.textContent = cObj.label;
      btn.title = toolT(st.lang, "tunCourseLockTitle", {
        label: cObj.label,
        hz: cObj.freq_hz.toFixed(1),
      });
      container.appendChild(btn);
    });
  }

  /**
   * @param {any} det
   */
  function renderLiveTunerReadout(det) {
    const bar = document.getElementById("live-tuner-bar");
    const noteMain = document.getElementById("tuner-note-main");
    const noteSub = document.getElementById("tuner-note-sub");
    const dirHint = document.getElementById("tuner-direction-hint");
    const centsEl = document.getElementById("tuner-cents-readout");
    const hzEl = document.getElementById("tuner-hz-readout");
    const needle = document.getElementById("tuner-meter-needle");
    const miniReadout = document.getElementById("tuner-mini-readout");
    if (!bar || !noteMain || !noteSub || !dirHint || !centsEl || !hzEl || !needle) return;

    const st = deps.getState();
    const listeningNow = deps.isPitchListening();
    const mode = deps.getPitchDetectionMode();
    const isLine = deps.getPitchInputProfile() === "LINE";

    if (!det || !det.active) {
      bar.removeAttribute("data-tuner-status");
      noteMain.textContent = "—";
      centsEl.textContent = "0¢";
      hzEl.textContent = "— Hz";
      if (miniReadout) miniReadout.textContent = "— · 0¢";
      needle.style.left = "50%";
      needle.classList.remove("is-active", "is-holding");

      if (!listeningNow) {
        noteSub.textContent = isLine
          ? toolT(st.lang, "tunLinePaused")
          : toolT(st.lang, "tunMicPaused");
        dirHint.textContent = isLine
          ? toolT(st.lang, "tunClickStartLine")
          : toolT(st.lang, "tunClickStartMic");
      } else if (mode === "CHROMATIC_24TET" || mode === "TUNER") {
        const locked = deps.getLockedTunerCourse();
        const tunings = deps.getTunings();
        const tuning = tunings.find((/** @type {any} */ x) => x.id === st.tuningId) || tunings[0];
        const lockedObj = locked !== null && tuning ? tuning.courses.find((/** @type {any} */ c) => c.course === locked) : null;
        noteSub.textContent = lockedObj
          ? toolT(st.lang, "tunTargetLabel", { label: lockedObj.label, hz: lockedObj.freq_hz.toFixed(1) })
          : toolT(st.lang, "tunPluckOpen");
        dirHint.textContent = toolT(st.lang, "tunListening");
      } else {
        noteSub.textContent = toolT(st.lang, "tunPlayNote");
        dirHint.textContent = isLine
          ? toolT(st.lang, "tunListeningLine")
          : toolT(st.lang, "tunListeningMic");
      }

      if (mode === "CHROMATIC_24TET" || mode === "TUNER") {
        document.querySelectorAll(".tuner-course-btn").forEach((el) => {
          el.classList.remove("is-detected", "is-in-tune");
        });
      }
      return;
    }

    let statusAttr = "off";
    if (det.status === "IN_TUNE") statusAttr = "in-tune";
    else if (det.status === "CLOSE") statusAttr = "close";
    else if (det.status === "OUT_OF_SCALE") statusAttr = "out-of-scale";
    bar.setAttribute("data-tuner-status", statusAttr);

    const roundedCents = Math.round(det.centsOff);
    const signedCents = `${roundedCents > 0 ? "+" : ""}${roundedCents}¢`;
    const needlePct = 50 + Math.max(-50, Math.min(50, det.meterCents));

    noteMain.textContent = `${det.noteName}`;
    centsEl.textContent = signedCents;
    hzEl.textContent = `${det.freqHz.toFixed(1)} Hz`;
    if (miniReadout) miniReadout.textContent = `${det.noteName} · ${signedCents}`;
    needle.style.left = `${needlePct.toFixed(1)}%`;
    needle.classList.add("is-active");
    needle.classList.toggle("is-holding", det.isHolding);

    if (det.mode === "TUNER") {
      noteSub.textContent = `${det.courseLabel} • ${det.arabicName} (${det.targetFreqHz.toFixed(1)} Hz)`;
    } else if (det.mode === "CHROMATIC_24TET") {
      const coursePart = det.courseLabel ? ` • ${det.courseLabel}` : "";
      noteSub.textContent = `${det.noteName}${det.octave} • ${det.arabicName}${coursePart}`;
    } else {
      const degPart = det.degree ? ` • ${toolT(st.lang, "ovlDegShort")} ${det.degree}` : "";
      const tradPart = det.traditionalCentsDev !== 0
        ? ` (${det.traditionalCentsDev > 0 ? "+" : ""}${det.traditionalCentsDev}¢ ${toolT(st.lang, "tunTradShort")})`
        : "";
      noteSub.textContent = `${det.noteName}${det.octave} • ${det.arabicName}${degPart}${tradPart}`;
    }

    const isVert = st.orientation === "VERTICAL";
    if (det.mode === "TUNER" || (det.mode === "CHROMATIC_24TET" && det.courseNumber !== null)) {
      if (det.direction === "OK") {
        dirHint.textContent = toolT(st.lang, "tunCourseInTune");
      } else if (det.direction === "FLAT") {
        dirHint.textContent = toolT(st.lang, "tunTuneUp");
      } else {
        dirHint.textContent = toolT(st.lang, "tunTuneDown");
      }
    } else if (!det.inScale) {
      dirHint.textContent = toolT(st.lang, "tunOutsideModeNearest", {
        note: det.noteName,
      });
    } else if (det.direction === "OK") {
      dirHint.textContent = toolT(st.lang, "tunInTune");
    } else if (det.direction === "FLAT") {
      if (isVert) {
        dirHint.textContent = toolT(st.lang, "tunFingerDown");
      } else {
        dirHint.textContent = st.leftHanded
          ? toolT(st.lang, "tunFingerBodyLeft")
          : toolT(st.lang, "tunFingerFwd");
      }
    } else {
      if (isVert) {
        dirHint.textContent = toolT(st.lang, "tunFingerUp");
      } else {
        dirHint.textContent = st.leftHanded
          ? toolT(st.lang, "tunFingerNutRight")
          : toolT(st.lang, "tunFingerBack");
      }
    }

    noteSub.title = noteSub.textContent || "";
    dirHint.title = dirHint.textContent || "";

    if (det.mode === "CHROMATIC_24TET" || det.mode === "TUNER") {
      document.querySelectorAll(".tuner-course-btn").forEach((el) => {
        const btn = /** @type {HTMLElement} */ (el);
        const isMatch = det.courseNumber !== null && btn.dataset.courseLock === String(det.courseNumber);
        btn.classList.toggle("is-detected", isMatch);
        btn.classList.toggle("is-in-tune", isMatch && det.status === "IN_TUNE");
      });
    }
  }

  function syncLiveTunerUI() {
    const st = deps.getState();
    const listeningNow = deps.isPitchListening();
    const mode = deps.getPitchDetectionMode();
    const profile = deps.getPitchInputProfile();
    const channel = deps.getPitchInputChannel();
    const isLine = profile === "LINE";
    const errCode = deps.getTunerErrorCode ? deps.getTunerErrorCode() : null;
    const isBarOpen = deps.isTunerBarOpen ? deps.isTunerBarOpen() : false;
    const isIqaPlaying = deps.isIqaPlaying ? deps.isIqaPlaying() : false;
    const latestDet = deps.getLatestPitchDetection ? deps.getLatestPitchDetection() : null;

    const bar = document.getElementById("live-tuner-bar");
    if (bar) {
      bar.style.display = isBarOpen ? "flex" : "none";
      bar.classList.toggle("is-minimized", tunerMinimized);
      bar.setAttribute("data-tuner-minimized", tunerMinimized ? "true" : "false");
    }

    const btnMin = document.getElementById("btn-minimize-tuner-bar");
    if (btnMin) {
      const label = tunerMinimized
        ? toolT(st.lang, "tunExpand")
        : toolT(st.lang, "tunMinimize");
      btnMin.textContent = `${tunerMinimized ? "▾" : "▴"} ${label}`;
      btnMin.setAttribute("aria-expanded", tunerMinimized ? "false" : "true");
      btnMin.setAttribute("aria-label", label);
      btnMin.title = label;
    }


    const headerMicBtn = document.getElementById("btn-header-mic");
    if (headerMicBtn) {
      headerMicBtn.classList.toggle("active-toggle", listeningNow || isBarOpen);
      headerMicBtn.classList.toggle("is-listening", listeningNow);
      headerMicBtn.setAttribute("aria-pressed", (listeningNow || isBarOpen) ? "true" : "false");
      const micTip = toolT(st.lang, "tunBtnLiveIdle").trim();
      headerMicBtn.title = micTip;
      headerMicBtn.setAttribute("aria-label", micTip);
      const icoSlot = headerMicBtn.querySelector(".ui-ico-slot");
      if (icoSlot) {
        setSafeHtml(icoSlot, uiIcon(isLine ? "lineIn" : "mic", { size: 17 }));
      }
    }
    const headerMicDot = document.getElementById("header-mic-dot");
    if (headerMicDot) {
      headerMicDot.style.display = listeningNow ? "block" : "none";
    }

    const inputRow = document.getElementById("tuner-input-row");
    if (inputRow) {
      inputRow.hidden = !inputDrawerOpen;
      inputRow.style.display = inputDrawerOpen ? "flex" : "none";
    }
    const btnSettings = document.getElementById("btn-tuner-settings-toggle");
    if (btnSettings) {
      btnSettings.classList.toggle("is-active", inputDrawerOpen);
      btnSettings.setAttribute("aria-expanded", inputDrawerOpen ? "true" : "false");
      const setIco = btnSettings.querySelector(".ui-ico-slot");
      if (setIco && !setIco.childNodes.length) {
        setSafeHtml(setIco, uiIcon("sliders", { size: 13 }));
      }
      const lblSpan = btnSettings.querySelector(".tuner-settings-label");
      if (lblSpan) {
        lblSpan.textContent = `${toolT(st.lang, "tunInputMenu")} ${inputDrawerOpen ? "▴" : "▾"}`;
      }
    }

    syncMobileMicButton();


    const btnPopoverTuner = document.getElementById("btn-popover-open-tuner");
    if (btnPopoverTuner) {
      const popTunerLbl = listeningNow && mode === "TUNER"
        ? toolT(st.lang, "tunBtn6Active")
        : toolT(st.lang, "tunBtn6Idle");
      setIconButtonContent(btnPopoverTuner, "mic", popTunerLbl, 14);
    }

    const lblPopoverTuner = document.querySelector('[data-i18n="lblPopoverTuner"]');
    if (lblPopoverTuner) {
      lblPopoverTuner.textContent = toolT(st.lang, "tunPopoverTitle");
    }

    const statusPill = document.getElementById("tuner-status-pill");
    if (statusPill) {
      statusPill.classList.toggle("is-listening", listeningNow);
      statusPill.classList.toggle("is-error", Boolean(errCode));
      if (errCode) {
        statusPill.textContent = toolT(st.lang, "tunStatUnavail");
      } else if (listeningNow) {
        statusPill.textContent = isLine
          ? toolT(st.lang, "tunStatLine", { ch: channel })
          : toolT(st.lang, "tunStatMic");
      } else {
        statusPill.textContent = isLine
          ? toolT(st.lang, "tunStatLinePaused")
          : toolT(st.lang, "tunStatMicPaused");
      }
    }

    const btnMicToggle = document.getElementById("btn-tuner-mic-toggle");
    if (btnMicToggle) {
      btnMicToggle.className = listeningNow ? "danger-ghost compact-btn" : "primary compact-btn";
      const micToggleLbl = listeningNow
        ? (isLine ? toolT(st.lang, "tunStopLine") : toolT(st.lang, "tunStopMic"))
        : (isLine ? toolT(st.lang, "tunStartLine") : toolT(st.lang, "tunStartMic"));
      setIconButtonContent(btnMicToggle, "mic", micToggleLbl, 14);
    }

    const effectiveUiMode = mode === "TUNER" ? "CHROMATIC_24TET" : mode;
    document.querySelectorAll(".tuner-mode-btn").forEach((el) => {
      const btn = /** @type {HTMLElement} */ (el);
      const btnMode = btn.dataset.tunerMode;
      btn.classList.toggle("selected", btnMode === effectiveUiMode);
      if (btnMode === "MAQAM_24TET") {
        setIconButtonContent(btn, "target", toolT(st.lang, "tunModeScale"), 14);
      } else if (btnMode === "CHROMATIC_24TET") {
        setIconButtonContent(btn, "tuning", toolT(st.lang, "tunModeTuner"), 14);
      }
    });

    document.querySelectorAll(".tuner-profile-btn").forEach((el) => {
      const btn = /** @type {HTMLElement} */ (el);
      const p = btn.dataset.inputProfile;
      btn.classList.toggle("selected", p === profile);
      if (p === "MIC") {
        setIconButtonContent(btn, "mic", " Mic", 14);
      } else if (p === "LINE") {
        setIconButtonContent(btn, "lineIn", toolT(st.lang, "tunSourceLine"), 14);
      }
    });

    document.querySelectorAll(".tuner-channel-btn").forEach((el) => {
      const btn = /** @type {HTMLElement} */ (el);
      btn.classList.toggle("selected", btn.dataset.inputChannel === channel);
    });

    const gateSel = /** @type {HTMLSelectElement | null} */ (document.getElementById("select-tuner-gate"));
    if (gateSel) {
      const curGate = deps.getPitchNoiseGate();
      const opts = gateSel.options;
      if (opts.length >= 3) {
        opts[0].textContent = toolT(st.lang, "tunGateHigh");
        opts[1].textContent = toolT(st.lang, "tunGateMed");
        opts[2].textContent = toolT(st.lang, "tunGateLow");
      }
      const stdVals = [0.004, 0.008, 0.018];
      const matchedStd = stdVals.find((v) => Math.abs(v - curGate) < 0.0006);
      let autoOpt = /** @type {HTMLOptionElement | null} */ (gateSel.querySelector('option[data-auto-gate="1"]'));
      if (matchedStd !== undefined) {
        if (autoOpt) autoOpt.remove();
        gateSel.value = String(matchedStd);
      } else {
        if (!autoOpt) {
          autoOpt = document.createElement("option");
          autoOpt.dataset.autoGate = "1";
          gateSel.appendChild(autoOpt);
        }
        const gateDb = Math.round(20 * Math.log10(Math.max(1e-5, curGate)));
        autoOpt.value = curGate.toFixed(4);
        autoOpt.textContent = toolT(st.lang, "tunGateCal", { db: gateDb });
        gateSel.value = autoOpt.value;
      }
    }

    const gateMarkEl = document.getElementById("tuner-vu-gate-mark");
    if (gateMarkEl) {
      gateMarkEl.style.left = `${gateRmsToVuPct(deps.getPitchNoiseGate()).toFixed(1)}%`;
    }

    renderAudioInputDeviceOptions();

    const isTunerMode = mode === "CHROMATIC_24TET" || mode === "TUNER";
    const coursesStrip = document.getElementById("tuner-courses-strip");
    if (coursesStrip) {
      coursesStrip.style.display = isTunerMode ? "flex" : "none";
    }
    const guideLbl = document.getElementById("tuner-courses-guide-lbl");
    if (guideLbl) {
      guideLbl.textContent = toolT(st.lang, "tunCoursesGuide");
    }
    if (isTunerMode) {
      renderTunerCoursesList();
    }

    const btnCal = document.getElementById("btn-tuner-calibrate");
    if (btnCal) {
      btnCal.classList.toggle("is-calibrating", micCalActive);
      if (micCalActive) {
        const secsLeft = Math.max(1, Math.ceil((micCalEndsAt - Date.now()) / 1000));
 btnCal.textContent = toolT(st.lang, "tunCalibrating", { secs: secsLeft });
      } else {
 btnCal.textContent = toolT(st.lang, "tunCalibrateMic");
      }
    }

    const btnRefTone = document.getElementById("btn-tuner-ref-tone");
    if (btnRefTone) {
      setIconButtonContent(btnRefTone, "volume", toolT(st.lang, "tunRefTone"), 14);
    }

    const feedbackEl = document.getElementById("tuner-feedback-msg");
    if (feedbackEl) {
      feedbackEl.classList.toggle("is-error", Boolean(errCode));
      if (errCode) {
 feedbackEl.textContent = ` ${getTunerErrorText(errCode)}`;
      } else if (micCalActive) {
        const secsLeft = Math.max(1, Math.ceil((micCalEndsAt - Date.now()) / 1000));
        feedbackEl.textContent = toolT(st.lang, "tunMeasuring", { secs: secsLeft });
      } else if (micCalNotice) {
        feedbackEl.textContent = micCalNotice;
      } else if (listeningNow && isLine) {
        feedbackEl.textContent = toolT(st.lang, "tunLineTip");
      } else if (listeningNow && (st.droneActive || isIqaPlaying)) {
        feedbackEl.textContent = toolT(st.lang, "tunHeadphoneTip");
      } else if (listeningNow && mode === "MAQAM_24TET") {
        feedbackEl.textContent = toolT(st.lang, "tunMaqamTip");
      } else {
        feedbackEl.textContent = "";
      }
    }

    if (!listeningNow) {
      renderLiveInputLevel(null);
    }
    renderLiveTunerReadout(latestDet);
  }


  function cancelMicCalibration() {
    micCalActive = false;
    micCalSamples = [];
    window.clearTimeout(micCalTimer);
    window.clearInterval(micCalTickTimer);
    window.clearTimeout(micCalNoticeTimer);
    micCalTimer = 0;
    micCalTickTimer = 0;
    micCalNoticeTimer = 0;
    syncLiveTunerUI();
  }

  async function startMicCalibration() {
    if (micCalActive) {
      cancelMicCalibration();
      return;
    }

    window.clearTimeout(micCalNoticeTimer);
    micCalNoticeTimer = 0;
    micCalNotice = "";
    if (!deps.isPitchListening()) {
      if (typeof deps.startLiveMicCapture === "function") {
        await deps.startLiveMicCapture();
      }
      if (!deps.isPitchListening()) {
        syncLiveTunerUI();
        return;
      }
    }

    micCalActive = true;
    micCalSamples = [];
    const durationMs = 2800;
    micCalEndsAt = Date.now() + durationMs;
    syncLiveTunerUI();

    window.clearInterval(micCalTickTimer);
    micCalTickTimer = window.setInterval(() => {
      if (!micCalActive) return;
      syncLiveTunerUI();
    }, 350);

    window.clearTimeout(micCalTimer);
    micCalTimer = window.setTimeout(() => {
      window.clearInterval(micCalTickTimer);
      micCalActive = false;

        const valid = micCalSamples.filter((x) => Number.isFinite(x) && x >= 0).sort((a, b) => a - b);
      if (valid.length < 4) {
        micCalNotice = toolT(deps.getState().lang, "tunCalFail");
        syncLiveTunerUI();
        return;
      }

      // Usa percentil 85 do ruído ambiente + margem de segurança para evitar falsos disparos
      const p85 = valid[Math.min(valid.length - 1, Math.floor(valid.length * 0.85))];
      const recommended = Number(Math.max(0.004, Math.min(0.045, p85 * 2.15 + 0.0025)).toFixed(4));
      if (typeof deps.setPitchNoiseGate === "function") {
        deps.setPitchNoiseGate(recommended);
      }
      try {
        window.localStorage?.setItem("oud_input_gate_pref", String(recommended));
      } catch {
        // modo privado
      }

      const noiseDb = Math.round(20 * Math.log10(Math.max(1e-5, p85)));
      const gateDb = Math.round(20 * Math.log10(Math.max(1e-5, recommended)));
      micCalNotice = toolT(deps.getState().lang, "tunCalSuccess", { noiseDb, gateDb });
      syncLiveTunerUI();

      window.clearTimeout(micCalNoticeTimer);
      micCalNoticeTimer = window.setTimeout(() => {
        micCalNoticeTimer = 0;
        if (!micCalActive) {
          micCalNotice = "";
          syncLiveTunerUI();
        }
      }, 6500);
    }, durationMs);
  }

  return {
    getTunerErrorText,
    renderAudioInputDeviceOptions,
    refreshAudioInputDevices,
    renderLiveInputLevel,
    syncMobileMicButton,
    renderTunerCoursesList,
    renderLiveTunerReadout,
    syncLiveTunerUI,
    startMicCalibration,
    cancelMicCalibration,
    setTunerMinimized,
    toggleTunerMinimized,
    toggleInputDrawer,
    isTunerMinimized,
  };
}
