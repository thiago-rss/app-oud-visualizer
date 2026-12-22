// @ts-nocheck
const CACHE_NAME = "oud-visualizer-v5.14.0";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icon-oud.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png",
  "./styles/main.css",
  "./js/main.js",
  "./js/ui/sayrTrailBanner.js",
  "./js/core/database.js",
  "./js/core/modalEngine.js",
  "./js/core/urlState.js",
  "./js/core/vampEngine.js",
  "./js/core/spacedReview.js",
  "./js/core/diagnostics.js",
  "./js/core/glossary.js",
  "./js/core/i18n.js",
  "./js/core/i18nLocales.js",
  "./js/core/i18nCatalogLocales.js",
  "./js/core/i18nToolsLocales.js",
  "./js/core/i18nRepertoireLocales.js",
  "./js/core/i18nManualLocales.js",
  "./js/core/i18nStudyLocales.js",
  "./js/core/i18nStudyContentLocales.js",
  "./js/core/i18nStudyCh5Locales.js",
  "./js/core/i18nStudyCh6Locales.js",
  "./js/core/manualContent.js",
  "./js/core/studyGuide.js",
  "./js/ui/setlistStageView.js",
  "./js/ui/taqsimCoachView.js",
  "./js/core/oudpackCodec.js",
  "./js/core/setlistStore.js",
  "./js/core/taqsimArcEngine.js",
  "./js/core/studyDossiers.js",
  "./js/core/stateTransitions.js",
  "./js/core/uiRuntime.js",
  "./js/core/eventBus.js",
  "./js/core/studyResolver.js",
  "./js/ui/tunerController.js",
  "./js/ui/overlaysAndModals.js",
  "./js/ui/studyGuideView.js",
  "./js/ui/deckPanelsView.js",
  "./js/core/technicalEtudes.js",
  "./js/audio/synthEngine.js",
  "./js/audio/pitchEngine.js",
  "./js/audio/instrumentAudioRegistry.js",
  "./js/audio/audioSignalChain.js",
  "./js/ui/neckRenderer.js",
  "./js/ui/neckOverlaysRenderer.js",
  "./js/ui/neckLivePitchOverlay.js",
  "./js/ui/pegboxRenderer.js",
  "./js/ui/artisticFormRenderer.js",
  "./js/ui/zahfaController.js",
  "./js/ui/vampEdoStudioView.js",
  "./js/ui/staffRenderer.js",
  "./styles/string-atlas-addons.css",
  "./styles/atelier-organic.css",
  "./styles/sayrInstrumentarium.css",
  "./js/core/pitchStabilizer.js",
  "./js/core/neckClarity.js",
  "./js/core/customTunings.js",
  "./js/ui/themePickerController.js",
  "./js/ui/toastView.js",
  "./js/ui/stringAtlasBridge.js",
  "./js/ui/commandPaletteView.js",
  "./js/ui/liveNeckFx.js",
  "./js/core/plateExporter.js",
  "./js/core/sessionSnapshots.js",
  "./js/ui/earTrainerView.js",
  "./js/core/mobileAudioGuard.js",
  "./js/ui/studyCoachView.js",
  "./js/ui/manualModalView.js",
  "./js/core/handsFreePedal.js",
  "./js/ui/handsFreeModalView.js",
  "./js/ui/onboardingView.js",
  "./js/core/dulabRepertoire.js",
  "./js/core/jazzRepertoire.js",
  "./js/ui/motifStudioView.js",
  "./js/core/modalLab.js",
  "./js/ui/modalLabView.js",
  "./js/core/midiExporter.js",
  "./js/core/scalaTuning.js",
  "./js/core/studioProfiles.js",
  "./js/core/rhythmTransport.js",
  "./js/core/musicXmlExporter.js",
  "./js/core/musicXmlImporter.js",
  "./js/core/themes.js",
  "./js/core/safeDom.js",
  "./js/core/securityGuard.js",
  "./js/core/sayrSyncBridge.js",
  "./js/core/soundPhysicsEngine.js",
  "./js/core/chordBuilder.js",
  "./js/ui/chordBuilderView.js",
  "./js/ui/mobileSheetGestures.js",
  "./js/ui/icons.js",
  "./js/ui/modalManager.js",
  "./js/ui/studioModalsView.js",
  "./js/ui/audioCalibrationPanel.js",
  "./js/audio/workletPitchBridge.js",
  "./js/audio/worklets/yinPitchWorklet.js",
  "./js/audio/midiMpeBridge.js",
  "./js/core/sayrpackCodec.js",
  "./js/core/bibliographyRegistry.js",
  "./js/audio/fieldReportEngine.js",
  "./js/core/sayrUrlCodec.js",
  "./js/ui/physicsLabView.js",
  './js/audio/worklets/onsetDetectorWorklet.js',
  './js/audio/workletOnsetBridge.js',
  './js/audio/audioCaptureBus.js',
  './js/audio/worklets/masterClockWorklet.js',
  './js/audio/workletClockBridge.js',
  './js/audio/workletSynthBridge.js',
  './js/audio/sayrWasmWorkletBridge.js',
  './js/audio/worklets/sayrSynthWorklet.js',
  './js/audio/sayrDspEngine.js',
  './js/audio/takeLabEngine.js',
  './js/audio/polyCqtEngine.js',
  './js/audio/microtonalTranscriber.js',
  './js/ui/workbookExporter.js',
  './js/ui/termPopover.js',
  './js/ui/runtimeProfile.js'
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

const IS_LOCAL_DEV =
  self.location.hostname === "localhost" ||
  self.location.hostname === "127.0.0.1";

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
