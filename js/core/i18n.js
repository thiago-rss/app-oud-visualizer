// @ts-check

import { SUPPORTED_LANGS, LANG_META, EXTRA_UI_STRINGS, normalizeAppLang } from "./i18nLocales.js";
export { SUPPORTED_LANGS, LANG_META, normalizeAppLang };

/**
 * Cache sob demanda de traduções extensas (ES/FR/AR/TR) para poupar ~740 KB no boot em PT/EN.
 * @type {{ catalog: Record<string, any> | null, glossary: Record<string, any> | null, studyContent: Record<string, any> | null }}
 */
export const EXT_LOCALES_STORE = {
  catalog: null,
  glossary: null,
  studyContent: null
};

/** @type {Promise<boolean> | null} */
let extLocalesLoadPromise = null;

/**
 * Carrega dinamicamente os dicionários estendidos de catálogo, glossário e estudo
 * quando o idioma ativo não for PT nem EN.
 * @param {string} lang
 * @returns {Promise<boolean>} true se houve carregamento novo (requer re-render)
 */
export async function ensureExtendedLocales(lang) {
  const norm = normalizeAppLang(lang);
  if (norm === "pt" || norm === "en") return false;
  if (EXT_LOCALES_STORE.catalog && EXT_LOCALES_STORE.studyContent) return false;
  if (!extLocalesLoadPromise) {
    extLocalesLoadPromise = Promise.all([
      import("./i18nCatalogLocales.js"),
      import("./i18nStudyContentLocales.js")
    ])
      .then(([catMod, studyMod]) => {
        EXT_LOCALES_STORE.catalog = catMod.CATALOG_LOCALES || null;
        EXT_LOCALES_STORE.glossary = catMod.GLOSSARY_LOCALES || null;
        EXT_LOCALES_STORE.studyContent = studyMod.STUDY_CONTENT_LOCALES || null;
        return true;
      })
      .catch((err) => {
        extLocalesLoadPromise = null;
        throw err;
      });
  }
  return extLocalesLoadPromise;
}
/** @typedef {import("./i18nLocales.js").AppLang} AppLang */

export const UI_STRINGS = {
  ...EXTRA_UI_STRINGS,
  pt: {
    cmdKickerMizan: "Afinação & Nota Base",
    cmdKickerMode: "Modalidade",
    cmdKickerNeck: "Espelho & Guias",
    cmdKickerIqa: "Ritmo & Som",
    btnMenuLiveTuner: "Afinador & Escuta ao Vivo",
    btnPopoverOpenTuner: "Afinar 6 Ordens",
    btnTogglePegbox: "Cabeçote (Banjak)",
    btnTaperedNeck: " Braço Físico (Cônico)",
    btnSlideTouch: " Glissando Touch (Zahfa)",
    btnZahfaSnap: " Imã Modal (Zahfa)",
    btnTunerRefTone: "Ouvir Referência",
    deckTabModulation: "Radar de Modulação",
    deckTabStudy: "Guia de Estudos",
    deckTabTheory: "Sobre a Escala",
    lblPopoverTuner: "Afinador & Escuta",
    lblTradition: "Escola de Luthieria",
    lblVisualLayers: "Camadas & Ergonomia",
    menuSecApp: "Aplicativo",
    menuSecPrefs: "Preferências",
    menuSecStudy: "Áudio & Estudo",
    popoverNeckTitle: "Espelho, Posições & Visualização",
    tunerModeChromatic: "Cromático (1/4 Tom)",
    tunerModeCourses: "Afinar 6 Ordens",
    tunerModeMaqam: "Escala Ativa",
    appSubtitle: "Estúdio interativo para Oud: explore escalas microtonais, partitura, ritmos e afinação",
    tradGroupClassic: "Luthieria Clássica",
    tradGroupDigital: "Estúdio Digital & Tema",
    traditionDamascus: "Damasco (Nogueira & Sadaf)",
    traditionCairo: "Cairo / Bagdá (Cedro & Raqma)",
    traditionIstanbul: "Istambul (Abeto & Ébano)",
    traditionAndalus: "Al-Andalus · Córdoba (Cipreste & Turquesa)",
    traditionThemeSync: "Sincronizar com o Tema Ativo",
    traditionObsidian: "Obsidian Glass (Grafite Fumê & Latão)",
    traditionAlabaster: "Alabaster Studio (Marfim & Ardósia)",
    traditionBlueprint: "Blueprint 24-TET (Vetorial Técnico)",
    btnPlayScale: "▶ Tocar Escala / Maqam",
    btnPlayChord: "▶ Rasguear Acorde",
    btnPlayQafla: "▶ Tocar Cadência Completa",
 btnPlayTaqsim: " Ouvir Fraseado (Taqsim)",
 btnArp: " Arpejar",
 btnOrientHoriz: " Modo: Horizontal",
 btnOrientVert: " Modo: Vertical",
    btnHandRight: "⇄ Destro",
    btnHandLeft: "⇄ Canhoto",
 btnGlossary: " Glossário",
 btnThemeLight: " Modo Claro (Pergaminho)",
 btnThemeDark: " Modo Escuro (Majlis)",
 btnZenEnter: " Modo Imersivo (F)",
    btnZenExit: "✕ Sair Imersivo (Esc)",
 btnHideSidebar: " Ocultar Teoria",
 btnShowSidebar: " Painel Teórico",
    btnCollapseCard: "Recolher painel",
    btnExpandCard: "Expandir painel",
    btnMobileDone: "✓ Concluir",
    btnApplyEntity: "✓ Selecionar",
    mobileDockPlay: "▶ Tocar",
 mobileDockTaqsim: " Taqsim",
 mobileDockDrone: " Drone",
 mobileDockIqa: " Ritmo",
 mobileDockOrient: " Braço",
 btnShare: " Compartilhar",
 btnShareCopied: " Copiado!",
    sharePrompt: "Copie o link direto deste estudo:",
    card1Title: "Afinação & Nota Base (Qarar)",
    lblCourses: "Ordens do Oud (6ª → 1ª)",
    lblQarar: "Nota Base (Qarar)",
 btnTradRoot: " Tradicional",
    quarterToneLabel: "1/4 Tom",
    card2Title: "Escalas, Frases & Cadências",
    tabMaqamat: "Maqamat",
    tabAjnas: "Blocos (Ajnas)",
    tabModes: "Modos",
    tabChords: "Acordes",
    tabCadences: "Cadências",
    btnAsc: "↑ Subida",
    btnDesc: "↓ Descida",
 btnSayr: " Frases (Sayr)",
    btnVoicing: "1 Nota/Ordem",
    btnArpeggioAll: "Arpejo Completo",
    lblTaqsimPhrase: "Frase Melódica",
    phrase1: "1. Abertura",
    phrase2: "2. Clímax",
    phrase3: "3. Fechamento",
    lblTetrachords: "Blocos da Escala (Ajnas)",
    filterAll: "Completo",
    filterLower: "1º Bloco",
    filterUpper: "2º Bloco",
    card3Title: "Ritmo, Mixer & Diapasão A4",
    lblRhythmCycle: "Ciclo Rítmico (Darbuka & Riq):",
    btnStartIqa: "▶ Tocar Ritmo",
 btnStopIqa: " Parar Ritmo",
    cadenceBarTitle: "Sequência de Acordes (Cadência)",
    cadenceBarHint: "Toque nos passos abaixo para ver cada acorde no braço",
 btnStrumStep: " Rasguear Passo Atual",
    btnPlayFullQafla: "▶ Tocar Cadência Completa",
    stepWord: "Passo",
 activeWord: " ATIVO",
    majorWord: " Maior",
 lblMechMap: " Posição da Mão:",
    shapeFull: "Braço Completo",
    shapeOpen: "I • 1ª Posição (Mais usada)",
    shapePos2: "II • 2ª Posição (Meio do braço)",
    shapePos3: "III • 3ª Posição (Agudos / Tampo)",
    shapeClosed: "Formato Móvel (Sem cordas soltas)",
 btnPosMap: " Regiões & Pivôs",
    legPivot: "⇄ Nota-Pivô / Uníssono",
    lblFinger1: "Dedo 1:",
 lblInscription: " Rótulo nas Notas",
    labelNoteName: "Cifra (C, Eb-, F#)",
    labelDegree: "Grau (1, 3-, 5, b7)",
    labelFinger: "Dedos (0, 1, 2, 3, 4)",
    labelArabic: "Nome Árabe (Rast...)",
 btnToggleStaff: " Partitura",
    btnGuide12: "Linhas de Semitom",
    btnGuide24: "Linhas de 1/4 Tom",
    btnGhost: "Notas de Apoio",
 staffHeaderTitle: " Partitura Interativa (Clave de Sol 8vb — Padrão Oud)",
    staffHint: "Clique em uma nota na partitura ou no braço para inspecionar • Duplo clique define a Nota Base",
    btnStaffScale: "Escala / Acorde",
    btnStaffSayr: "Frase Melódica",
    btnStaffTab: "Oud-Tab",
    btnClearScore: "✕ Fechar Partitura",
 btnSetRootFromNote: " Definir Nota Base",
 octaveBarTitle: " Caminho de 1 Oitava:",
 btnOctaveAll: " Todas as Oitavas",
 btnOctaveSingle: " Caminho 1 Oitava",
    btnOctaveAsc: "↑ Ascendente (+8ª)",
    btnOctaveDesc: "↓ Descendente (-8ª)",
    btnPlayOctavePath: "▶ Ouvir Caminho",
    btnCloseOctaveBar: "✕",
    btnClearStaffFilter: "✕ Limpar Filtro de Nota",
 staffInspectorTitle: " Nota Selecionada",
    staffInspectorEmpty: "Toque em uma nota do braço",
    legRoot: "Nota Base (Qarar)",
    legGhammaz: "Nota de Apoio (Ghammaz)",
    legFixed: "Nota Natural (Semitom)",
    legMicro: "Quarto de Tom",
 legSayr: " ①②③ Caminho da Frase",
 touchHintPrefix: " Toque nas notas ou na roseta (",
    touchHintSuffix: ") para ouvir • Duplo clique define a Nota Base",
 symmetryCardTitle: " Escalas Vizinhas & Modulação",
    modRadarSubtitle: "Caminhos musicais para trocar de clima a partir da escala atual:",
 modOriginPrefix: " Escala de Origem:",
 btnReturnOrigin: " Voltar à Origem",
 btnPreviewMod: " Ouvir",
 btnApplyMod: " Modular",
    rootIn: "Fundamental em",
    qararIn: "Nota base em",
    pillActiveChord: "Acorde Ativo",
    pillQaflaRole: "Papel na Cadência",
    pillNotes: "Notas",
    pillDegrees: "Graus",
    pillLowerJins: "1º Bloco (Jins)",
    pillUpperJins: "2º Bloco (Jins)",
 btnPlayPhraseInline: " Tocar Frase",
 bridgeQaflaPrefix: " <strong>Cadência de Fechamento:</strong> Pratique a sequência de resolução de",
    btnOpenQafla: "Abrir Cadência",
 bridgeMatrixPrefix: " <strong>Matriz Modal:</strong> Conectado diretamente ao repertório de",
    btnSeeMaqam: "Ver Maqam",
    intSemitones: "semitons",
    intPerfect4th: "Quarta Justa (10q / 5 semitons)",
 intMajor3rd: " Terça Maior (8q / 4 semitons — Deslocamento de Shape)",
    intMajor2nd: "Segunda Maior (4q / 1 tom)",
    intOctave: "Oitava Justa (24q)",
    glossaryKicker: "Referência Musical",
    glossaryTitle: "Glossário Musical do Oud",
    btnCloseGlossary: "✕ Fechar",
    glossarySearchPlaceholder: "Buscar termo (ex: Maqam, Nota Base, Risha, Ritmo...)",
    catAll: "Todos",
    catModal: "Teoria Modal",
    catPhrasing: "Fraseado",
    catRhythm: "Ritmos",
    catLuthierie: "Luthieria",
    catDegrees: "Notas",
    glossaryEmpty: "Nenhum termo encontrado para",
    glossaryTranslationLbl: "Tradução",
    glossaryAppLbl: "No App",
    lblTimbre: "Timbre Acústico do Oud",
    timbreOptSyrian: "Sírio · Damasco (Seco & Articulado)",
    timbreOptEgyptian: "Egípcio · Cairo (Quente & Encorpado)",
    timbreOptTurkish: "Turco · Istambul (Brilhante & Cristalino)",
    timbreOptIraqi: "Iraquiano · Bagdá (Ponte Flutuante & Íntimo)",
    btnTimbreSyrian: "Timbre: Sírio (Damasco)",
    btnTimbreEgyptian: "Timbre: Egípcio (Cairo)",
    btnTimbreTurkish: "Timbre: Turco (Istambul)",
    btnTimbreIraqi: "Timbre: Iraquiano (Bagdá)",
    btnPlayRash: "Ouvir Trêmolo (Rash)",
    btnSympatheticOn: "Ressonância Simpática: ON",
    btnSympatheticOff: "Ressonância Simpática: OFF",
    btnColorblindOff: "Formas & Daltonismo: OFF",
    btnColorblindOn: "Formas & Daltonismo: ATIVO",
    btnMenuManual: "Manual de Instruções",
    btnMenuTutorial: "Como usar o app (Tutorial)",
    btnMenuAssignment: "Criar Tarefa (Professor)",
    btnMenuShortcuts: "Atalhos de Teclado (?)",
    btnMenuDiagnostics: "Diagnóstico do Estúdio",
    btnMenuRearmAudio: "Reativar Áudio",
    btnHideStaffInline: "— Ocultar Pauta",
    btnShowStaffInline: " Exibir Pauta",
    btnDeckExpand: "▸ Expandir",
    btnDeckCollapse: "▾ Recolher",
    btnInstallApp: "Instalar App",
    stageClarityLabel: "Clareza",
    clarityFree: "Livre",
    clarityPosition: "Posição",
    clarityFirstOctave: "1ª Oitava",
    clarityFullNeck: "Espelho Todo",
    stageStaffBtn: "Pauta",
    stageToolsBtn: "Ferramentas",
    stageStudioToolsTitle: "Ferramentas do Estúdio",
    toolDulabTitle: "Dulab, Sama'i & Motivos",
    toolChordBuilderTitle: "Construtor de Acordes",
    toolModalLabTitle: "Lab Modal (Diff & 53-TET)",
    toolEarTrainerTitle: "Treino de Ouvido",
    toolMelographTitle: "Melógrafo Guiado",
    toolExportTitle: "Exportar & Sessões",
    btnSavedTunings: "Salvas",
    lblStudioMixer: "Mixer do Estúdio (Oud · Drone · Ritmo · Sala)",
    lblConcertPitch: "Diapasão Global (A4)",
    lblRhythmShort: "Ritmo",
    lblRoomShort: "Sala",
    lblDroneOff: "Drone: OFF",
    lblDronePrefix: "Drone",
    shortLabelNote: "Cifra",
    shortLabelDegree: "Grau",
    shortLabelFinger: "Dedos",
    shortLabelArabic: "Árabe",
    shortShapeFull: "Braço Todo",
    shortShapePos1: "1ª Pos.",
    shortShapePos2: "2ª Pos.",
    shortShapePos3: "3ª Pos.",
    shortShapeBox: "Móvel",
    tunerInputDefault: "Entrada Padrão do Sistema",
    tunerGateHigh: "Sens: Alta (Linha baixa)",
    tunerGateMed: "Sens: Média (Padrão)",
    tunerGateLow: "Sens: Baixa (Ambiente)",
    nutTagLabel: "PESTANA (ANF)",
    courseOrd1: "1ª",
    courseOrd2: "2ª",
    courseOrd3: "3ª",
    courseOrd4: "4ª",
    courseOrd5: "5ª",
    courseOrd6: "6ª",
    courseWord: "Ordem",
    pegClickPrefix: "Clique para ouvir a ordem solta",
    pos1Horiz: "I · 1ª Pos (Pestana)",
    pos1Vert: "I · 1ª Pos",
    pos2Horiz: "II · 2ª Pos (Média)",
    pos2Vert: "II · 2ª Pos",
    pos3Horiz: "III · 3ª Pos (Tampo)",
    pos3Vert: "III · Tampo",
    thumbWord: "Polegar",
    roleRoot: "Nota Base",
    roleGhammaz: "Nota de Apoio",
    roleMicro: "Quarto de tom",
    roleScale: "Nota da escala",
    pivotUnisonPrefix: "Clique para ver ponte de uníssono com a ordem solta",
    pivotShiftPrefix: "Clique para mover a posição da mão via",
    staffInspectorHeader: "COMPASSO INSPETOR (24-TET)",
    staffDegShort: "Grau",
    staffOpenWord: "Solta",
    staffFingerWord: "Dedo",
    staffMicroDesc: "Quarto de Tom (Microtonal 24-TET)",
    staffFixedDesc: "Altura Fixa (12-TET)",
    staffDblClickHint: "Duplo clique no braço define Tônica",
    staffEmptyLine1: "Toque uma nota na pauta",
    staffEmptyLine2: "ou no espelho do Oud",
    staffZahfaLocked: "ENCAIXADO NO MAQAM",
    staffZahfaGlide: "DESLIZE CONTÍNUO",
    liveFooterHint: "Toque em qualquer nota no espelho para ouvir e inspecionar · Passar o mouse revela oitavas",
    liveQuarterTone: "¼ tom",
    livePlayBtn: "Ouvir",
    liveSetRootBtn: "Definir Tônica",
    liveClearBtn: "Limpar",
    toolDulabSub: "Repertório clássico em seções + gravador",
    toolChordBuilderSub: "Monte, ouça, ache Maqamat compatíveis e salve",
    toolModalLabSub: "Comparar escalas, combinar blocos e afinações",
    toolEarTrainerSub: "Terças neutras, quartos de tom e blocos",
    toolMelographOnSub: "Visível acima do braço — clique para ocultar",
    toolMelographOffSub: "Exibir/ocultar curva de intonação ao vivo",
    toolExportSub: "PNG 2×, SVG, MIDI 24-TET, MusicXML & .json",
    themeSecDark: "Temas Escuros (Estúdio & Palco)",
    themeSecLight: "Temas Claros (Dia & Leitura)",
    theme_layl_name: "Layl · Damasco Clássico",
    theme_layl_sub: "Abeto âmbar, ébano profundo, latão e ameixa",
    theme_bosphorus_name: "Bosphorus · Istambul",
    theme_bosphorus_sub: "Abeto claro anatólio, espelho ardósia & prata-azul",
    theme_baghdad_name: "Baghdad · Cedro & Esmeralda",
    theme_baghdad_sub: "Tampo de cedro vermelho, jacarandá, cobre & esmeralda",
    theme_oled_name: "Stage OLED · Concerto Preto",
    theme_oled_sub: "Oud negro de concerto, ouro luminoso e alto contraste",
    theme_nahar_name: "Nahar · Cairo Dourado",
    theme_nahar_sub: "Abeto mel envelhecido, jacarandá e pergaminho claro",
    theme_andalus_name: "Al-Andalus · Córdoba",
    theme_andalus_sub: "Cipreste solar, golpeador terracota & azul azulejo",
    theme_manuscript_name: "Manuscript · Gravura",
    theme_manuscript_sub: "Tampo marfim de estúdio, espelho grafite & tinta nítida",
    theme_timbuktu_name: "Timbuktu · Savana & Ouro",
    theme_timbuktu_sub: "Índigo profundo, ébano quente, ocre solar & Ndebele",
    theme_brasilia_name: "Brasília · Vanguarda & Azulejo",
    theme_brasilia_sub: "Cal luminoso, azul Athos Bulcão & amarelo solar",
    theme_ukiyoe_name: "Kyoto · Washi & Índigo",
    theme_ukiyoe_sub: "Papel washi marfim, azul Aizome & ouro Kintsugi",
    theme_isfahan_name: "Isfahan · Miniatura & Lápis",
    theme_isfahan_sub: "Lápis-lazúli safávida, ouro 24k, turquesa Firuze & romã",
    theme_aleppo_name: "Alepo · Marchetaria & Sadaf",
    theme_aleppo_sub: "Jacarandá-violeta, nogueira defumada, madrepérola & bronze",
    theme_chiaroscuro_name: "Chiaroscuro · Alaúde Barroco",
    theme_chiaroscuro_sub: "Sombra queimada, carvalho antigo, ouro pictórico & carmim",
    theme_fez_name: "Fez · Zellij & Cedro",
    theme_fez_sub: "Estuque marfim Tadelakt, esmeralda Zellij & azul-Fez",
    theme_tezhip_name: "Tezhip · Ouro & Tulipa",
    theme_tezhip_sub: "Papel Ahar creme, sépia caligráfica, ouro fosco & tulipa Lale",
    theme_kufic_name: "Kufic · Caligrafia & Pedra",
    theme_kufic_sub: "Travertino claro, nanquim carvão, turquesa mineral & bronze",
    lblArtisticForm: "Forma Artística do Instrumento",
    artFormAuto: "Automática (acompanhar tema ativo)",
    artFormArabesque: "Astrolábio Árabe · Muqarnas",
    artFormIznik: "Lira Otomana & Iznik",
    artFormMesopotamia: "Portal de Ishtar & Safávida",
    artFormArtdeco: "Art Déco · Ziggurat & Sunburst",
    artFormAfrican: "Totem Africano · Ndebele & Kente",
    artFormEgyptian: "Templo Egípcio · Kemet & Papiro",
    artFormArtnouveau: "Art Nouveau · Vitral Assimétrico",
    artFormVanguarda: "Vanguardas Brasileiras · Neoconcreto",
    artFormUkiyoe: "Kumiko & Torii Japonês",
    artFormBauhaus: "Bauhaus & Construtivismo",
    artFormSafavid: "Arco Safávida · Barbat & Shamsa",
    artFormKhatam: "Marchetaria Girih · Sadaf de Alepo",
    artFormBaroque: "Alaúde Barroco · Chiaroscuro & Voluta",
    artFormZellij: "Mosaico Zellij · Arco Magrebino",
    artFormTezhip: "Iluminura Tezhip · Tulipa Lale",
    artFormKufic: "Caligrafia Kufic · Pórtico em Pedra",
    mobPlay: "Tocar",
    mobStudio: "Estúdio",
    mobStudy: "Estudo",
    zenExitFull: "✕ Sair Imersivo (Esc / F)",
    modInWord: "em"
  },
  en: {
    cmdKickerMizan: "Tuning & Root",
    cmdKickerMode: "Mode / Maqam",
    cmdKickerNeck: "Fingerboard & Guides",
    cmdKickerIqa: "Rhythm & Audio",
    btnMenuLiveTuner: "Live Tuner & Pitch Listener",
    btnPopoverOpenTuner: "Tune 6 Courses",
    btnTogglePegbox: "Headstock (Banjak)",
    btnTaperedNeck: " Tapered Neck (Acoustic)",
    btnSlideTouch: " Touch Glissando (Zahfa)",
    btnZahfaSnap: " Modal Snap (Zahfa)",
    btnTunerRefTone: "Play Reference Tone",
    deckTabModulation: "Modulation Radar",
    deckTabStudy: "Study Guide",
    deckTabTheory: "About Scale",
    lblPopoverTuner: "Tuner & Listening",
    lblTradition: "Luthierie Tradition",
    lblVisualLayers: "Layers & Ergonomics",
    menuSecApp: "Application",
    menuSecPrefs: "Preferences",
    menuSecStudy: "Audio & Study",
    popoverNeckTitle: "Fingerboard, Positions & View",
    tunerModeChromatic: "Chromatic (1/4 Tone)",
    tunerModeCourses: "Tune 6 Courses",
    tunerModeMaqam: "Active Scale",
    appSubtitle: "Interactive Oud studio: explore microtonal scales, sheet music, rhythms, and tuning",
    tradGroupClassic: "Classical Luthierie",
    tradGroupDigital: "Digital Studio & Theme",
    traditionDamascus: "Damascus (Walnut & Sadaf)",
    traditionCairo: "Cairo / Baghdad (Cedar & Raqma)",
    traditionIstanbul: "Istanbul (Spruce & Ebony)",
    traditionAndalus: "Al-Andalus · Córdoba (Cypress & Turquoise)",
    traditionThemeSync: "Sync with Active Theme",
    traditionObsidian: "Obsidian Glass (Smoked Graphite & Brass)",
    traditionAlabaster: "Alabaster Studio (Ivory & Slate)",
    traditionBlueprint: "Blueprint 24-TET (Technical Vector)",
    btnPlayScale: "▶ Play Scale / Maqam",
    btnPlayChord: "▶ Strum Chord",
    btnPlayQafla: "▶ Play Full Cadence",
 btnPlayTaqsim: " Hear Phrasing (Taqsim)",
 btnArp: " Arpeggiate",
 btnOrientHoriz: " Mode: Horizontal",
 btnOrientVert: " Mode: Vertical",
    btnHandRight: "⇄ Right-Handed",
    btnHandLeft: "⇄ Left-Handed",
 btnGlossary: " Glossary",
 btnThemeLight: " Light Mode (Parchment)",
 btnThemeDark: " Dark Mode (Majlis)",
 btnZenEnter: " Zen Stage (F)",
    btnZenExit: "✕ Exit Zen (Esc)",
 btnHideSidebar: " Hide Theory",
 btnShowSidebar: " Theory Panel",
    btnCollapseCard: "Collapse panel",
    btnExpandCard: "Expand panel",
    btnMobileDone: "✓ Done",
    btnApplyEntity: "✓ Select",
    mobileDockPlay: "▶ Play",
 mobileDockTaqsim: " Taqsim",
 mobileDockDrone: " Drone",
 mobileDockIqa: " Rhythm",
 mobileDockOrient: " Neck",
 btnShare: " Share Study",
 btnShareCopied: " Link Copied!",
    sharePrompt: "Copy the direct link to this study:",
    card1Title: "Tuning & Root Note (Qarar)",
    lblCourses: "Oud Courses (6th → 1st)",
    lblQarar: "Root Note (Qarar)",
 btnTradRoot: " Traditional",
    quarterToneLabel: "1/4 Tone",
    card2Title: "Scales, Phrases & Cadences",
    tabMaqamat: "Maqamat",
    tabAjnas: "Blocks (Ajnas)",
    tabModes: "Modes",
    tabChords: "Chords",
    tabCadences: "Cadences",
    btnAsc: "↑ Ascending",
    btnDesc: "↓ Descending",
 btnSayr: " Phrases (Sayr)",
    btnVoicing: "1 Note/Course",
    btnArpeggioAll: "Full Arpeggio",
    lblTaqsimPhrase: "Melodic Phrase",
    phrase1: "1. Opening",
    phrase2: "2. Climax",
    phrase3: "3. Closing",
    lblTetrachords: "Scale Blocks (Ajnas)",
    filterAll: "Full Scale",
    filterLower: "1st Block",
    filterUpper: "2nd Block",
    card3Title: "Rhythm, Mixer & A4 Pitch",
    lblRhythmCycle: "Rhythmic Cycle (Darbuka & Riq):",
    btnStartIqa: "▶ Play Rhythm",
 btnStopIqa: " Stop Rhythm",
    cadenceBarTitle: "Chord Progression (Cadence)",
    cadenceBarHint: "Click the steps below to view each chord on the neck",
 btnStrumStep: " Strum Current Step",
    btnPlayFullQafla: "▶ Play Full Cadence",
    stepWord: "Step",
 activeWord: " ACTIVE",
    majorWord: " Major",
 lblMechMap: " Hand Position:",
     shapeFull: "Full Neck",
    shapeOpen: "I • 1st Position (Most common)",
    shapePos2: "II • 2nd Position (Mid-neck)",
    shapePos3: "III • 3rd Position (High / Body)",
    shapeClosed: "Movable Pattern (No open strings)",
 btnPosMap: " Regions & Pivots",
    legPivot: "⇄ Shift / Unison Pivot",
    lblFinger1: "Finger 1:",
 lblInscription: " Note Labels",
    labelNoteName: "Note Name (C, Eb-, F#)",
    labelDegree: "Modal Degree (1, 3-, 5, b7)",
    labelFinger: "Fingering (0, 1, 2, 3, 4)",
    labelArabic: "Arabic Name (Rast...)",
 btnToggleStaff: " Sheet Music",
    btnGuide12: "Semitone Lines",
    btnGuide24: "Quarter-Tone Lines",
    btnGhost: "Helper Notes",
 staffHeaderTitle: " Interactive Sheet Music (Treble Clef 8vb — Oud Standard)",
    staffHint: "Click any note on the staff or neck to inspect • Double-click sets the Root Note",
    btnStaffScale: "Scale / Chord",
    btnStaffSayr: "Melodic Phrase",
    btnStaffTab: "Oud-Tab",
    btnClearScore: "✕ Close Score",
 btnSetRootFromNote: " Set Root Note",
 octaveBarTitle: " 1-Octave Path:",
 btnOctaveAll: " All Octaves",
 btnOctaveSingle: " 1-Octave Path",
    btnOctaveAsc: "↑ Ascending (+8ve)",
    btnOctaveDesc: "↓ Descending (-8ve)",
    btnPlayOctavePath: "▶ Play Path",
    btnCloseOctaveBar: "✕",
    btnClearStaffFilter: "✕ Clear Note Filter",
 staffInspectorTitle: " Selected Note",
    staffInspectorEmpty: "Click any note on the neck",
    legRoot: "Root Note (Qarar)",
    legGhammaz: "Pivot Note (Ghammaz)",
    legFixed: "Natural Note (Semitone)",
    legMicro: "Quarter-Tone",
 legSayr: " ①②③ Phrase Path",
 touchHintPrefix: " Click any note or the rosette (",
    touchHintSuffix: ") to hear • Double-click sets Root Note",
 symmetryCardTitle: " Related Scales & Modulation",
    modRadarSubtitle: "Musical pathways to shift mood from your current scale:",
 modOriginPrefix: " Starting Scale:",
 btnReturnOrigin: " Return to Origin",
 btnPreviewMod: " Preview",
 btnApplyMod: " Modulate",
    rootIn: "Root on",
    qararIn: "Root on",
    pillActiveChord: "Active Chord",
    pillQaflaRole: "Role in Cadence",
    pillNotes: "Notes",
    pillDegrees: "Degrees",
    pillLowerJins: "1st Block (Jins)",
    pillUpperJins: "2nd Block (Jins)",
 btnPlayPhraseInline: " Play Phrase",
 bridgeQaflaPrefix: " <strong>Closing Cadence:</strong> Practice the chord resolution sequence for",
    btnOpenQafla: "Open Cadence",
 bridgeMatrixPrefix: " <strong>Modal Matrix:</strong> Directly connected to the repertoire of",
    btnSeeMaqam: "View Maqam",
    intSemitones: "semitones",
    intPerfect4th: "Perfect Fourth (10q / 5 semitones)",
 intMajor3rd: " Major Third (8q / 4 semitones — Shape Shift)",
    intMajor2nd: "Major Second (4q / 1 whole tone)",
    intOctave: "Perfect Octave (24q)",
    glossaryKicker: "Musical Reference",
    glossaryTitle: "Oud Musical Glossary",
    btnCloseGlossary: "✕ Close",
    glossarySearchPlaceholder: "Search term (e.g., Maqam, Root Note, Risha, Rhythm...)",
    catAll: "All",
    catModal: "Modal Theory",
    catPhrasing: "Phrasing",
    catRhythm: "Rhythms",
    catLuthierie: "Luthierie",
    catDegrees: "Notes",
    glossaryEmpty: "No terms found for",
    glossaryTranslationLbl: "Literal",
    glossaryAppLbl: "In the App",
    lblTimbre: "Oud Acoustic Timbre",
    timbreOptSyrian: "Syrian · Damascus (Dry & Articulated)",
    timbreOptEgyptian: "Egyptian · Cairo (Warm & Full-Bodied)",
    timbreOptTurkish: "Turkish · Istanbul (Bright & Crystalline)",
    timbreOptIraqi: "Iraqi · Baghdad (Floating Bridge & Intimate)",
    btnTimbreSyrian: "Tone: Syrian (Damascus)",
    btnTimbreEgyptian: "Tone: Egyptian (Cairo)",
    btnTimbreTurkish: "Tone: Turkish (Istanbul)",
    btnTimbreIraqi: "Tone: Iraqi (Baghdad)",
    btnPlayRash: "Play Tremolo (Rash)",
    btnSympatheticOn: "Sympathetic Resonance: ON",
    btnSympatheticOff: "Sympathetic Resonance: OFF",
    btnColorblindOff: "Colorblind Shapes: OFF",
    btnColorblindOn: "Colorblind Shapes: ON",
    btnMenuManual: "User Manual",
    btnMenuTutorial: "How to Use (Tutorial)",
    btnMenuAssignment: "Create Assignment (Teacher)",
    btnMenuShortcuts: "Keyboard Shortcuts (?)",
    btnMenuDiagnostics: "Studio Diagnostics",
    btnMenuRearmAudio: "Re-arm Audio",
    btnHideStaffInline: "— Hide Staff",
    btnShowStaffInline: " Show Staff",
    btnDeckExpand: "▸ Expand",
    btnDeckCollapse: "▾ Collapse",
    btnInstallApp: "Install App",
    stageClarityLabel: "Clarity",
    clarityFree: "Clean",
    clarityPosition: "Position",
    clarityFirstOctave: "1st Octave",
    clarityFullNeck: "Full Neck",
    stageStaffBtn: "Staff",
    stageToolsBtn: "Tools",
    stageStudioToolsTitle: "Studio Tools",
    toolDulabTitle: "Dulab, Sama'i & Motifs",
    toolChordBuilderTitle: "Chord Builder",
    toolModalLabTitle: "Modal Lab (Diff & 53-TET)",
    toolEarTrainerTitle: "Ear Trainer",
    toolMelographTitle: "Guided Melograph",
    toolExportTitle: "Export & Sessions",
    btnSavedTunings: "Saved",
    lblStudioMixer: "Studio Mixer (Oud · Drone · Rhythm · Room)",
    lblConcertPitch: "Concert Pitch (A4)",
    lblRhythmShort: "Rhythm",
    lblRoomShort: "Room",
    lblDroneOff: "Drone: OFF",
    lblDronePrefix: "Drone",
    shortLabelNote: "Note",
    shortLabelDegree: "Deg",
    shortLabelFinger: "Fingers",
    shortLabelArabic: "Arabic",
    shortShapeFull: "Full Neck",
    shortShapePos1: "1st Pos.",
    shortShapePos2: "2nd Pos.",
    shortShapePos3: "3rd Pos.",
    shortShapeBox: "Movable",
    tunerInputDefault: "System Default Input",
    tunerGateHigh: "Sens: High (Low line)",
    tunerGateMed: "Sens: Medium (Default)",
    tunerGateLow: "Sens: Low (Room noise)",
    nutTagLabel: "NUT (ANF)",
    courseOrd1: "1st",
    courseOrd2: "2nd",
    courseOrd3: "3rd",
    courseOrd4: "4th",
    courseOrd5: "5th",
    courseOrd6: "6th",
    courseWord: "Course",
    pegClickPrefix: "Click to hear open course",
    pos1Horiz: "I · 1st Pos (Nut)",
    pos1Vert: "I · 1st Pos",
    pos2Horiz: "II · 2nd Pos (Mid)",
    pos2Vert: "II · 2nd Pos",
    pos3Horiz: "III · 3rd Pos (Body)",
    pos3Vert: "III · Body",
    thumbWord: "Thumb",
    roleRoot: "Root Note",
    roleGhammaz: "Pivot Note",
    roleMicro: "Quarter-tone",
    roleScale: "Scale note",
    pivotUnisonPrefix: "Click to preview unison bridge with open course",
    pivotShiftPrefix: "Click to shift hand position via",
    staffInspectorHeader: "NOTE INSPECTOR (24-TET)",
    staffDegShort: "Deg",
    staffOpenWord: "Open",
    staffFingerWord: "Finger",
    staffMicroDesc: "Quarter-tone (Microtonal 24-TET)",
    staffFixedDesc: "Fixed pitch (12-TET)",
    staffDblClickHint: "Double-click neck jewel to set Tonic",
    staffEmptyLine1: "Click a note on the staff",
    staffEmptyLine2: "or on the Oud fingerboard",
    staffZahfaLocked: "MAQAM LOCKED",
    staffZahfaGlide: "CONTINUOUS GLIDE",
    liveFooterHint: "Click any note on the fingerboard to hear and inspect · Hover highlights octaves",
    liveQuarterTone: "¼ tone",
    livePlayBtn: "Play",
    liveSetRootBtn: "Set Qarar",
    liveClearBtn: "Clear",
    toolDulabSub: "Classical repertoire in sections + loop recorder",
    toolChordBuilderSub: "Build, audition, match Maqamat & save chords",
    toolModalLabSub: "Compare scales side by side & build custom scales",
    toolEarTrainerSub: "Neutral 3rds, quarter-tones & scale blocks",
    toolMelographOnSub: "Visible above fingerboard — click to hide",
    toolMelographOffSub: "Show/hide live pitch curve & cents heatmap",
    toolExportSub: "PNG 2×, SVG, MIDI 24-TET, MusicXML & .json",
    themeSecDark: "Dark Studio Themes",
    themeSecLight: "Light Reading Themes",
    theme_layl_name: "Layl · Classic Damascus",
    theme_layl_sub: "Amber spruce, deep ebony, aged brass & plum",
    theme_bosphorus_name: "Bosphorus · Istanbul Night",
    theme_bosphorus_sub: "Pale Anatolian spruce, slate ebony & silver-blue",
    theme_baghdad_name: "Baghdad · Cedar & Emerald",
    theme_baghdad_sub: "Red cedar top, dark rosewood, copper & emerald",
    theme_oled_name: "Stage OLED · Concert Black",
    theme_oled_sub: "Obsidian concert Oud, radiant gold & high contrast",
    theme_nahar_name: "Nahar · Golden Cairo",
    theme_nahar_sub: "Aged honey spruce, rosewood & warm parchment",
    theme_andalus_name: "Al-Andalus · Córdoba",
    theme_andalus_sub: "Sunlit cypress, terracotta pickguard & tile cobalt",
    theme_manuscript_name: "Manuscript · Engraving",
    theme_manuscript_sub: "Studio ivory top, matte graphite neck & crisp ink",
    theme_timbuktu_name: "Timbuktu · Savanna & Gold",
    theme_timbuktu_sub: "Deep indigo, warm ebony, solar ochre & Ndebele",
    theme_brasilia_name: "Brasília · Avant-Garde & Tile",
    theme_brasilia_sub: "Luminous limewash, Athos Bulcão cobalt & solar gold",
    theme_ukiyoe_name: "Kyoto · Washi & Indigo",
    theme_ukiyoe_sub: "Ivory washi paper, Aizome indigo & Kintsugi gold",
    theme_isfahan_name: "Isfahan · Miniature & Lapis",
    theme_isfahan_sub: "Safavid lapis lazuli, 24k gold, Firuze turquoise & pomegranate",
    theme_aleppo_name: "Aleppo · Marquetry & Sadaf",
    theme_aleppo_sub: "Violet rosewood, smoked walnut, cool mother-of-pearl & bronze",
    theme_chiaroscuro_name: "Chiaroscuro · Baroque Lute",
    theme_chiaroscuro_sub: "Burnt umber, aged oak, painterly gold & Venetian carmine",
    theme_fez_name: "Fez · Zellij & Cedar",
    theme_fez_sub: "Ivory Tadelakt stucco, Zellij emerald & Fez cobalt",
    theme_tezhip_name: "Tezhip · Gold & Tulip",
    theme_tezhip_sub: "Warm Ahar paper, calligraphic sepia, matte gold & Lale tulip red",
    theme_kufic_name: "Kufic · Calligraphy & Stone",
    theme_kufic_sub: "Warm travertine, charcoal ink, mineral turquoise & brushed bronze",
    lblArtisticForm: "Instrument Artistic Form",
    artFormAuto: "Automatic (follow active theme)",
    artFormArabesque: "Arabesque Astrolabe · Muqarnas",
    artFormIznik: "Ottoman Lyre & Iznik",
    artFormMesopotamia: "Ishtar Gate & Safavid",
    artFormArtdeco: "Art Deco · Ziggurat & Sunburst",
    artFormAfrican: "African Totem · Ndebele & Kente",
    artFormEgyptian: "Egyptian Temple · Kemet & Papyrus",
    artFormArtnouveau: "Art Nouveau · Asymmetric Stained Glass",
    artFormVanguarda: "Brazilian Avant-Garde · Neo-Concrete",
    artFormUkiyoe: "Japanese Kumiko & Torii",
    artFormBauhaus: "Bauhaus & Constructivism",
    artFormSafavid: "Safavid Arch · Barbat & Shamsa",
    artFormKhatam: "Girih Marquetry · Aleppo Sadaf",
    artFormBaroque: "Baroque Lute · Chiaroscuro & Scroll",
    artFormZellij: "Zellij Mosaic · Maghrebi Arch",
    artFormTezhip: "Tezhip Illumination · Lale Tulip",
    artFormKufic: "Kufic Calligraphy · Carved Stone",
    mobPlay: "Play",
    mobStudio: "Studio",
    mobStudy: "Study",
    zenExitFull: "✕ Exit Zen (Esc / F)",
    modInWord: "in"
  }
};

/**
 * Traduções em Inglês para todas as entidades de `database.js`
 * @type {Record<string, any>}
 */
export const DB_EN = {
  syrian_arabic_c_c: {
    name: "Standard Arabic / Syrian (C - F - A - d - g - c)",
    description: "Four upper courses tuned in Perfect Fourths (A-d-g-c), a Major Third shift between F and A, and a low C bass course."
  },
  arabic_classic_f_f: {
    name: "Classical Arabic (F - A - d - g - c - f)",
    description: "Traditional tuning featuring a high F4 first course and a low F2 sixth course."
  },
  arabic_d_c: {
    name: "Egyptian Arabic (D - G - A - d - g - c)",
    description: "Low D2 and G2 bass courses providing sympathetic resonance for D-rooted Maqamat (Bayati, Saba, Hijaz, Kurd)."
  },
  turkish_d_a: {
    name: "Turkish / Greek Standard (D - E - A - B - e - a)",
    description: "Tuned one whole tone above classical Arabic pitch, featuring Major Second intervals between B-A and E-D."
  },
  iraqi_bashir: {
    name: "Iraqi / Mounir Bashir (C - D - G - c - f - f')",
    description: "Built on Perfect Fourths from the 5th to 2nd courses with a resonant high F4 octave course."
  },
  jins_rast: {
    name: "Jins Rast (Tetrachord)",
    description: "Foundational tetrachord of the Rast family, defined by its neutral third (Sikah ~335 cents)."
  },
  jins_bayati: {
    name: "Jins Bayati (Tetrachord)",
    description: "Lyrical and central tetrachord in Arabic music, opening with a 3/4-tone interval."
  },
  jins_sikah: {
    name: "Jins Sikah (Trichord)",
    description: "Three-note cell whose tonic itself rests on a quarter-tone pitch (Eb-)."
  },
  jins_hijaz: {
    name: "Jins Hijaz (Tetrachord)",
    description: "Tetrachord featuring an expressive augmented second leap (6 quarter tones) between degrees 2 and 3."
  },
  jins_saba: {
    name: "Jins Saba (Diminished Tetrachord)",
    description: "Compressed tetrachord with a diminished fourth on the 4th degree and its Ghammaz on the 3rd degree."
  },
  jins_kurd: {
    name: "Jins Kurd (Tetrachord)",
    description: "12-TET tetrachord without quarter tones (Semitone - Whole Tone - Whole Tone), identical to the Phrygian tetrachord."
  },
  jins_nahawand: {
    name: "Jins Nahawand (Tetrachord)",
    description: "Standard minor tetrachord (Whole Tone - Semitone - Whole Tone)."
  },
  jins_ajam: {
    name: "Jins Ajam (Tetrachord)",
    description: "Standard major tetrachord (Whole Tone - Whole Tone - Semitone)."
  },
  jins_nikriz: {
    name: "Jins Nikriz (Pentachord)",
    description: "Minor pentachord featuring an augmented second leap between b3 and #4."
  },
  jins_athar_kurd: {
    name: "Jins Athar Kurd (Pentachord)",
    description: "Hybrid pentachord combining a Jins Kurd base with the raised #4 leap of Nikriz."
  },
  maqam_rast: {
    name: "Maqam Rast",
    lower_jins: "Jins Rast (on 1st degree)",
    upper_jins_asc: "Jins Rast (on 5th degree)",
    upper_jins_desc: "Jins Nahawand (on 5th degree)",
    description: "The central pillar of the Maqam system. Uses a neutral 7th (Awj) ascending and a minor 7th (Ajam) descending.",
    sayr_phrases: [
      {
        title: "1. Istihlal — Affirming the Qarar & Neutral 3rd (Sikah)",
        summary: "Opens on the Qarar (1), ascends to the 5th degree (Ghammaz) through Sikah (3-), and resolves back to the tonic."
      },
      {
        title: "2. Ghammaz — Development on the 5th Degree (Nawa) & Awj (7-)",
        summary: "Explores the upper Jins Rast reaching the neutral 7th (7-) and octave before resting on the Ghammaz (5)."
      },
      {
        title: "3. Qafla — Descending Cadence with b7 (Ajam)",
        summary: "Replaces the neutral 7th with the minor 7th (b7 / Jins Nahawand) descending and seals the resolution via 3- → 2 → 1."
      }
    ]
  },
  maqam_bayati: {
    name: "Maqam Bayati",
    lower_jins: "Jins Bayati (on 1st degree)",
    upper_jins_asc: "Jins Nahawand (on 4th degree)",
    upper_jins_desc: "Jins Nahawand (on 4th degree)",
    description: "Deeply expressive Maqam rooted on D (Dukah), featuring a microtonal 2nd degree (Eb-) and Ghammaz on the 4th degree (G).",
    sayr_phrases: [
      {
        title: "1. Istihlal — Signature of the Neutral 2nd (2-)",
        summary: "Weaves around the tonic (1), neutral 2nd (2-), and minor 3rd (b3), establishing the intimate character of Jins Bayati."
      },
      {
        title: "2. Ghammaz — Pivot on the 4th Degree (Jins Nahawand)",
        summary: "Steps into the Ghammaz (4), develops the upper minor tetrachord up to b7, and returns to the 4th degree."
      },
      {
        title: "3. Qafla — Traditional Bayati Resolution",
        summary: "Descends from the 5th degree through the Ghammaz (4), caresses b3 and 2- with rubato, and rests on the Qarar."
      }
    ]
  },
  maqam_saba: {
    name: "Maqam Saba",
    lower_jins: "Jins Saba (on 1st degree)",
    upper_jins_asc: "Jins Hijaz (on 3rd degree)",
    upper_jins_desc: "Jins Hijaz (on 3rd degree)",
    description: "Renowned for its poignant, spiritual atmosphere; features a diminished fourth (b4) and an overlapping Jins Hijaz on the 3rd degree.",
    sayr_phrases: [
      {
        title: "1. Istihlal — Tension of the Diminished 4th (b4)",
        summary: "Exposes the compressed 1 – 2- – b3 – b4 core, highlighting the downward pull of b4 toward the Ghammaz (b3)."
      },
      {
        title: "2. Ghammaz — Jins Hijaz on the 3rd Degree (b3)",
        summary: "From the Ghammaz (b3), ascends through the characteristic Hijaz leap b4 → 5 → b6."
      },
      {
        title: "3. Qafla — Dramatic Rest on the Qarar",
        summary: "Circles the Ghammaz (b3) and glides down through the neutral 2nd (2-) into the tonic."
      }
    ]
  },
  maqam_hijaz: {
    name: "Maqam Hijaz",
    lower_jins: "Jins Hijaz (on 1st degree)",
    upper_jins_asc: "Jins Rast (on 4th degree)",
    upper_jins_desc: "Jins Nahawand (on 4th degree)",
    description: "Combines a lower Jins Hijaz with Jins Rast ascending (neutral 6th) and Jins Nahawand descending (Phrygian Dominant).",
    sayr_phrases: [
      {
        title: "1. Istihlal — The Augmented 2nd Leap (b2 ↔ 3)",
        summary: "Highlights the magnetic tension between b2 and the major 3rd, resolving into the Ghammaz (4) and back to the Qarar."
      },
      {
        title: "2. Ghammaz — Ascent with Jins Rast (Neutral 6th)",
        summary: "From the Ghammaz (4), rises to the 5th degree and touches the neutral 6th (6-) toward b7."
      },
      {
        title: "3. Qafla — Descent with b6 (Nahawand) → b2 → 1",
        summary: "Uses b6 on the descent, crosses the signature 3 → b2 interval, and closes on the tonic."
      }
    ]
  },
  maqam_nahawand: {
    name: "Maqam Nahawand",
    lower_jins: "Jins Nahawand (on 1st degree)",
    upper_jins_asc: "Jins Hijaz (on 5th degree)",
    upper_jins_desc: "Jins Kurd (on 5th degree)",
    description: "Free of quarter tones; alternates between Harmonic Minor ascending and Natural Minor (Aeolian) descending.",
    sayr_phrases: [
      {
        title: "1. Istihlal — Clarity of the Minor Tetrachord",
        summary: "Outlines the lyrical 1 – b3 – 5 arpeggio and settles on the minor 3rd and tonic."
      },
      {
        title: "2. Ghammaz — Jins Hijaz on the 5th Degree (Leading Tone 7)",
        summary: "From the 5th degree, highlights the b6 → 7 leap resolving brightly into the octave."
      },
      {
        title: "3. Qafla — Natural Descent with b7",
        summary: "Relaxes the leading tone to b7 on the descent and concludes on the Qarar."
      }
    ]
  },
  maqam_kurd: {
    name: "Maqam Kurd",
    lower_jins: "Jins Kurd (on 1st degree)",
    upper_jins_asc: "Jins Nahawand (on 4th degree)",
    upper_jins_desc: "Jins Nahawand (on 4th degree)",
    description: "Structurally equivalent to the Phrygian Mode, articulated through the interplay between Jins Kurd (D) and Jins Nahawand (G).",
    sayr_phrases: [
      {
        title: "1. Istihlal — Phrygian Appoggiatura (b2 → 1)",
        summary: "Opens by affirming the 4th degree (Ghammaz) and descends through b3 and b2 (Kurdi) to the tonic."
      },
      {
        title: "2. Ghammaz — Expansion on the 4th Degree",
        summary: "Melodically develops the upper Jins Nahawand up to b7."
      },
      {
        title: "3. Qafla — Characteristic Kurdi Cadence",
        summary: "Lingers on the b2 degree before resolving definitively to the tonic."
      }
    ]
  },
  maqam_sikah: {
    name: "Maqam Sikah",
    lower_jins: "Jins Sikah (on 1st degree)",
    upper_jins_asc: "Jins Rast (on 3rd degree)",
    upper_jins_desc: "Jins Rast (on 3rd degree)",
    description: "Tonic positioned on the quarter-tone Sikah (Eb-), with its Ghammaz on the 3rd degree (natural G).",
    sayr_phrases: [
      {
        title: "1. Istihlal — Affirming the Microtonal Tonic",
        summary: "Circles the quarter-tone tonic (1) and leans on the Ghammaz (3)."
      },
      {
        title: "2. Ghammaz — Jins Rast on the 3rd Degree",
        summary: "From the 3rd degree, ascends through the 4th and microtonal 5th degrees."
      },
      {
        title: "3. Qafla — Return to Sikah",
        summary: "Smoothly resolves 3 → 2 → 1 onto the microtonal tonic."
      }
    ]
  },
  maqam_huzam: {
    name: "Maqam Huzam",
    lower_jins: "Jins Sikah (on 1st degree)",
    upper_jins_asc: "Jins Hijaz (on 3rd degree)",
    upper_jins_desc: "Jins Rast (on 3rd degree)",
    description: "Most beloved member of the Sikah family; pairs the microtonal Eb- tonic with Jins Hijaz on G.",
    sayr_phrases: [
      {
        title: "1. Istihlal — Luminous Sikah Trichord",
        summary: "Establishes the microtonal tonic and the pivot on the 3rd degree (G)."
      },
      {
        title: "2. Ghammaz — Hijaz Leap on the 3rd Degree",
        summary: "Explores the signature b4 → 5 → 6 Hijaz leap starting from the Ghammaz."
      },
      {
        title: "3. Qafla — Classical Huzam Cadence",
        summary: "Descends from the 5th degree through the Ghammaz (3) to final rest."
      }
    ]
  },
  maqam_nikriz: {
    name: "Maqam Nikriz",
    lower_jins: "Jins Nikriz (on 1st degree)",
    upper_jins_asc: "Jins Nahawand (on 5th degree)",
    upper_jins_desc: "Jins Nahawand (on 5th degree)",
    description: "Equivalent to Dorian #4 (4th mode of Harmonic Minor), built on a lower Nikriz pentachord.",
    sayr_phrases: [
      {
        title: "1. Istihlal — Nikriz Pentachord (b3 ↔ #4)",
        summary: "Highlights the augmented 2nd leap between b3 and #4 resolving into the Ghammaz (5)."
      },
      {
        title: "2. Ghammaz — Jins Nahawand on the 5th Degree",
        summary: "From the 5th degree, rises through the major 6th and b7 to the octave."
      },
      {
        title: "3. Qafla — Resolution via #4 and b3",
        summary: "Returns from the Ghammaz (5) articulating the #4 → b3 → 2 → 1 path."
      }
    ]
  },
  maqam_nawa_athar: {
    name: "Maqam Nawa Athar",
    lower_jins: "Jins Nikriz (on 1st degree)",
    upper_jins_asc: "Jins Hijaz (on 5th degree)",
    upper_jins_desc: "Jins Hijaz (on 5th degree)",
    description: "Features two augmented 2nd leaps within a single octave (Nikriz + Hijaz). Identical to the Hungarian Minor scale.",
    sayr_phrases: [
      {
        title: "1. Istihlal — Double Chromatic Tension",
        summary: "Ascends through the Nikriz pentachord (1 – 2 – b3 – #4 – 5), creating strong pull toward the Ghammaz."
      },
      {
        title: "2. Ghammaz — Second Augmented Leap (b6 ↔ 7)",
        summary: "On the 5th degree, articulates the second augmented interval (b6 → 7) closing on the octave."
      },
      {
        title: "3. Qafla — Dramatic Symmetric Descent",
        summary: "Chains both augmented leaps downward into the final tonic resolution."
      }
    ]
  },
  maqam_ajam: {
    name: "Maqam Ajam",
    lower_jins: "Jins Ajam (on 1st degree)",
    upper_jins_asc: "Jins Ajam (on 5th degree)",
    upper_jins_desc: "Jins Nahawand (on 5th degree)",
    description: "Equivalent to the Major Scale (Ionian) ascending, often flexing the minor 7th (Mixolydian) in descending cadences.",
    sayr_phrases: [
      {
        title: "1. Istihlal — Brilliance of the Ajam Triad (1 - 3 - 5)",
        summary: "Establishes the bright character of Jins Ajam resting on the major 3rd and 5th degree (Ghammaz)."
      },
      {
        title: "2. Ghammaz — Ascent with Major 7th (7)",
        summary: "Reaches the octave energetically through the leading tone (7) above the 5th degree."
      },
      {
        title: "3. Qafla — Descending Inflection with b7",
        summary: "Softens the descent by introducing the minor 7th (b7) before closing on the Qarar."
      }
    ]
  },
  mode_ionian: { name: "[Greek Mode] Ionian (Natural Major)", bridge_text: "Maqam Ajam (Ascending)", description: "Standard Major mode. Characteristic note: Perfect 4th." },
  mode_dorian: { name: "[Greek Mode] Dorian", bridge_text: "Maqam Nahawand (Major 6th Variant)", description: "Minor mode featuring a characteristic Major 6th (18q)." },
  mode_phrygian: { name: "[Greek Mode] Phrygian", bridge_text: "Maqam Kurd (Identical)", description: "Minor mode with a characteristic minor 2nd (b2). Exact mirror of Maqam Kurd." },
  mode_lydian: { name: "[Greek Mode] Lydian", bridge_text: "Maqam Nikriz (shares #4)", description: "Major mode featuring a characteristic augmented 4th (#4)." },
  mode_mixolydian: { name: "[Greek Mode] Mixolydian", bridge_text: "Maqam Ajam (Descending)", description: "Major mode with a minor 7th (b7). Matches the descending path of Maqam Ajam." },
  mode_aeolian: { name: "[Greek Mode] Aeolian (Natural Minor)", bridge_text: "Maqam Nahawand (Descending)", description: "Natural minor scale with a characteristic b6." },
  mode_locrian: { name: "[Greek Mode] Locrian", bridge_text: "Maqam Saba (related via dim 4th / b5)", description: "Half-diminished mode with b2 and b5." },
  scale_harmonic_minor: { name: "[Altered Minor] Harmonic Minor", bridge_text: "Maqam Nahawand (Ascending)", description: "Identical to ascending Maqam Nahawand (Jins Nahawand + Jins Hijaz)." },
  scale_phrygian_dom: { name: "[Altered Minor] Phrygian Dominant", bridge_text: "Maqam Hijaz (Descending)", description: "5th mode of Harmonic Minor. Exact structure of 12-TET Maqam Hijaz." },
  scale_double_harmonic: { name: "[Altered Minor] Double Harmonic (Byzantine)", bridge_text: "Maqam Hijaz Kar (Hijaz + Hijaz)", description: "Two symmetric Hijaz tetrachords (1 - b2 - 3 - 4 - 5 - b6 - 7)." },
  scale_hungarian_minor: { name: "[Altered Minor] Hungarian Minor", bridge_text: "Maqam Nawa Athar (Identical)", description: "Harmonic minor with #4. Exact equivalent of Maqam Nawa Athar." },
  sym_whole_tone: { name: "[Symmetric] Whole Tone (Hexatonic)", description: "Continuous symmetry every whole tone (4 quarter tones). Generates uniform diagonal shapes across 4th-tuned courses." },
  sym_dim_wh: { name: "[Symmetric] Diminished (Whole - Half)", description: "Octatonic scale symmetric every minor 3rd (6 quarter tones). Symmetry axes highlighted in gold." },
  sym_dim_hw: { name: "[Symmetric] Dominant Diminished (Half - Whole)", bridge_text: "Jins Saba Zamzama (first 4 degrees)", description: "Dominant octatonic. Its first 4 degrees form Jins Saba Zamzama." },
  sym_augmented: { name: "[Symmetric] Augmented (Hexatonic)", description: "Symmetric every Major 3rd (8 quarter tones). Ideal for exploring the F-A shift between the 5th and 4th courses." },
  sym_chromatic_12: { name: "[Symmetric] Western Chromatic (12-TET)", description: "All 12 tempered semitones for 4-finger-per-course mechanical workouts." },
  sym_arab_24: { name: "[Symmetric] Full Microtonal Grid (24-TET)", description: "Complete map of all 24 quarter tones per octave." },
  chord_oud_power: { name: "[Oud Modal] Open Fifth / Drone (1 - 5 - 8)", bridge_text: "Universal (All Maqamat)", description: "Traditional Oud accompaniment voicing (no 3rd), preserving the microtonal purity of the melody." },
  chord_rast_triad: { name: "[Microtonal] Rast Neutral Triad (1 - 3- - 5)", bridge_text: "Maqam Rast / Jins Rast", description: "Triad with a Neutral Third (Sikah at 7q / ~335 cents). Neither major nor minor — authentic Rast sonority." },
  chord_rast_7: { name: "[Microtonal] Rast Neutral 7th (1 - 3- - 5 - 7-)", bridge_text: "Maqam Rast (Ascending with Awj)", description: "Microtonal tetrad combining the neutral 3rd (Sikah) and neutral 7th (Awj)." },
  chord_bayati_modal: { name: "[Microtonal] Bayati Modal Cluster (1 - 2- - 4 - 5)", bridge_text: "Maqam Bayati", description: "Suspended voicing with a neutral 2nd (3q) and perfect 4th (Ghammaz), ideal for Bayati cadences." },
  chord_hijaz_modal: { name: "[Oud Modal] Hijaz Chord (1 - b2 - 3 - 5)", bridge_text: "Maqam Hijaz", description: "Major triad with an added minor 2nd (b2), spotlighting the signature augmented 2nd of Hijaz." },
  chord_saba_modal: { name: "[Microtonal] Saba Diminished (1 - 2- - b3 - b4)", bridge_text: "Maqam Saba", description: "Dramatic voicing containing the neutral 2nd (3q), minor 3rd (6q), and diminished 4th (8q = Ghammaz)." },
  chord_sikah_modal: { name: "[Microtonal] Sikah / Huzam Chord (1 - 3- - 5-)", bridge_text: "Maqam Sikah / Huzam", description: "Built on the microtonal Sikah tonic (Eb-) with natural G (7q) and natural Bb (14q)." },
  chord_sus4: { name: "[Oud Modal] Suspended Sus4 (1 - 4 - 5)", bridge_text: "Neutral accompaniment for Bayati, Kurd & Rast", description: "Replaces the 3rd with a perfect 4th, avoiding clashes with quarter tones in the melody." },
  chord_sus2: { name: "[Oud Modal] Suspended Sus2 (1 - 2 - 5)", bridge_text: "Open accompaniment for Nahawand & Rast", description: "Open fifth-and-second sonority, highly idiomatic across open Oud courses." },
  chord_quartal: { name: "[Oud Modal] Quartal Voicing (1 - 4 - b7)", description: "Stacked perfect fourths exploiting the natural symmetry of the Oud's tuning." },
  chord_maj: { name: "[Triad] Major (1 - 3 - 5)", bridge_text: "Maqam Ajam / Jins Ajam", description: "Fundamental major triad (Root, Major 3rd at 8q, Perfect 5th at 14q)." },
  chord_min: { name: "[Triad] Minor (1 - b3 - 5)", bridge_text: "Maqam Nahawand / Kurd", description: "Fundamental minor triad (Root, Minor 3rd at 6q, Perfect 5th at 14q)." },
  chord_dim: { name: "[Triad] Diminished (1 - b3 - b5)", bridge_text: "Jins Saba Zamzama / Locrian", description: "Symmetric triad of stacked minor thirds (0q, 6q, 12q)." },
  chord_aug: { name: "[Triad] Augmented (1 - 3 - #5)", description: "Symmetric triad of stacked major thirds (0q, 8q, 16q)." },
  chord_dom7: { name: "[Tetrad] Dominant 7th — 7 (1 - 3 - 5 - b7)", bridge_text: "Maqam Hijaz (Tonic Harmony)", description: "Major-minor 7th dominant tetrad. Direct harmonic foundation for Jins Hijaz." },
  chord_maj7: { name: "[Tetrad] Major 7th — Maj7 (1 - 3 - 5 - 7)", bridge_text: "Maqam Ajam", description: "Major tetrad with a major 7th (22q)." },
  chord_min7: { name: "[Tetrad] Minor 7th — m7 (1 - b3 - 5 - b7)", bridge_text: "Maqam Nahawand (Descending) / Kurd", description: "Minor tetrad with a minor 7th." },
  chord_m7b5: { name: "[Tetrad] Half-Diminished — m7b5 (1 - b3 - b5 - b7)", bridge_text: "Maqam Lami / Saba", description: "Half-diminished chord, ideal for harmonizing cadences in Saba and Lami." },
  cad_rast: {
    name: "Qafla Maqam Rast (I - IV - V - bVII - I)",
    description: "Classical modal cadence for Maqam Rast: departs from the neutral tonic triad (Rast), moves to IV (Jaharkah), touches the Ghammaz on V (Nawa), and uses the descending bVII major chord (Ajam) to resolve to the Qarar.",
    roles: ["Tonic w/ Neutral 3rd", "Subdominant (Jaharkah)", "Modal Pivot (Nawa)", "Subtonic (Ajam)", "Final Resolution"]
  },
  cad_bayati: {
    name: "Qafla Maqam Bayati (I - iv - bVII - v - I)",
    description: "Traditional Bayati cadence: affirms the microtonal tonic cluster (Dukah), rises to Jins Nahawand on the 4th degree (Ghammaz on G), leans on the major subtonic (C), and resolves with a modal suspension.",
    roles: ["Bayati Tonic", "2nd Jins (Nahawand)", "Subtonic Support", "Dominant Suspension", "Final Rest (Dukah)"]
  },
  cad_hijaz: {
    name: "Qafla Maqam Hijaz / Andalusian (I - iv - bIII - bII - I)",
    description: "Iconic descending progression of the Hijaz family and Mediterranean/Andalusian repertoire: descends stepwise from the Ghammaz (iv) through the Neapolitan bII to rest on the Major/Hijaz tonic.",
    roles: ["Hijaz Center", "4th-Degree Pivot", "Modal Descent", "Phrygian b2 Tension", "Major/Hijaz Resolution"]
  },
  cad_saba: {
    name: "Qafla Maqam Saba (i° - bIII - bVII - bII - i°)",
    description: "Reflects the unique tension of Maqam Saba: starts on the compressed tetrachord (diminished 4th), illuminates the Ghammaz on bIII (Jins Hijaz on F), and returns via bII to the Saba tonic.",
    roles: ["Saba Tonic", "Jins Hijaz on 3rd Degree", "Low Passing Chord", "Semitone Approach", "Saba Resolution"]
  },
  cad_nahawand: {
    name: "Qafla Maqam Nahawand (i - iv - bVI - V7 - i)",
    description: "Dramatic Nahawand cadence: explores the minor subdominant, the lyrical bVI degree, and uses Jins Hijaz on the 5th degree (V7 with leading tone) to seal the minor tonic resolution.",
    roles: ["Nahawand Tonic", "Minor Subdominant", "Lyrical Expansion", "Dominant Jins Hijaz", "Minor Resolution"]
  },
  cad_kurd: {
    name: "Qafla Maqam Kurd / Phrygian (i - iv - bVII - bII - i)",
    description: "Smooth 12-TET Phrygian cadence defined by the bII Major chord (one semitone above the root) resolving into the minor/sus4 Qarar.",
    roles: ["Kurd Tonic", "4th-Degree Pivot", "Modal Support", "b2 → 1 Cadence", "Kurd Rest"]
  },
  cad_sikah: {
    name: "Qafla Maqam Sikah / Huzam (I- - III - II - bVII- - I-)",
    description: "Cadence rooted on a quarter tone (Eb-): articulates the Ghammaz on the 3rd degree (G with Jins Hijaz/Rast), passes through F major, and resolves to the microtonal Sikah tonic.",
    roles: ["Quarter-Tone Tonic", "Pivot on G (Nawa)", "F Major Support", "Low Subtonic", "Sikah Resolution"]
  },
  cad_nikriz: {
    name: "Qafla Maqam Nikriz (i - II7 - v - bVII - i)",
    description: "Spotlights the characteristic raised 4th (#4) of the Nikriz pentachord via the Major/Dominant II7 chord paired with the minor Ghammaz on v.",
    roles: ["Nikriz Tonic", "#4 Highlight", "Jins Nahawand on 5th", "Descending Cadence", "Final Rest"]
  },
  cad_nawa_athar: {
    name: "Qafla Maqam Nawa Athar (i - #iv° - V - bVI - i)",
    description: "Explores the double augmented second (Nikriz + Hijaz): creates strong chromatic pull between #iv° and V (Jins Hijaz) before resolving to the minor tonic.",
    roles: ["Nawa Athar Tonic", "Leading Tone to Ghammaz", "Jins Hijaz on 5th Degree", "Modal Deception (Hisar)", "Dramatic Resolution"]
  },
  cad_ajam: {
    name: "Qafla Maqam Ajam (I - IV - bVII - V7 - I)",
    description: "Blends bright major tonality with the signature descending minor 7th inflection (bVII chord) before final dominant preparation.",
    roles: ["Ajam Tonic", "Subdominant", "Descending Inflection", "Dominant (5th Degree)", "Major Resolution"]
  },
  iqa_maqsum: {
    name: "Maqsum (4/4) — Pillar of Arabic Music",
    description: "The most fundamental rhythmic cycle in classical and folk Arabic music (DUM TAK - TAK DUM - TAK -)."
  },
  iqa_baladi: {
    name: "Baladi / Masmoudi Saghir (4/4)",
    description: "Characterized by two consecutive low DUM strokes at the opening (DUM DUM - TAK DUM - TAK -)."
  },
  iqa_samai_thaqil: {
    name: "Samai Thaqil (10/8 — 3 + 2 + 2 + 3)",
    description: "Noble asymmetric cycle in 10/8 (grouped 3+2+2+3), foundation of instrumental Samai compositions."
  },
  iqa_aqsaq: {
    name: "Aqsaq (9/8 — 2 + 2 + 2 + 3)",
    description: "Asymmetric 9/8 cycle with an elongated final group of 3 eighth notes (DUM - TAK - DUM - TAK TAK -)."
  },
  iqa_saidi: {
    name: "Saidi (4/4) — Upper Egypt",
    description: "Energetic cousin of Maqsum featuring two DUM strokes in the middle of the bar (DUM TAK - DUM DUM - TAK -)."
  },
  iqa_jurjina: {
    name: "Jurjina (10/16 — 3 + 2 + 2 + 3)",
    description: "Driving 10-pulse cycle traditional to the Iraqi and Levantine schools."
  },
  iqa_malfuf: {
    name: "Malfuf / Laff (2/4)",
    description: "Circular binary cycle used in lively introductions and Taqsim transitions."
  },
  scale_pentatonic_minor: { name: "Minor Pentatonic (1 – b3 – 4 – 5 – b7)", bridge_text: "Maqam Nahawand", description: "Universal 5-note semitone-free scale; foundation of Blues, Folk, Rock, and open Oud improvisation." },
  scale_pentatonic_major: { name: "Major Pentatonic (1 – 2 – 3 – 5 – 6)", bridge_text: "Maqam Ajam", description: "Bright 5-note scale heard across global folk, Celtic, East Asian, and Brazilian melodies." },
  scale_blues: { name: "Blues Scale (1 – b3 – 4 – b5 – 5 – b7)", bridge_text: "Maqam Nahawand", description: "Minor pentatonic plus the b5 blue note (tritone), ideal for expressive glides on a fretless Oud." },
  scale_blues_micro: { name: "Microtonal Blues 24-TET (Neutral 3- & 7-)", bridge_text: "Maqam Rast", description: "Harnesses the fretless Oud neck to play authentic neutral 3rd and 7th blue notes of Delta & Sahel Blues." },
  scale_lydian_b7: { name: "Lydian b7 (Northeastern Brazilian / Acoustic)", bridge_text: "Maqam Ajam", description: "Scale with #4 and b7 (4th mode of Melodic Minor), signature of Brazilian Baião, rabeca, and modern Jazz." },
  scale_melodic_minor: { name: "Melodic Minor (Jazz Minor)", bridge_text: "Maqam Nahawand", description: "Minor mode with natural 6th and major 7th, cornerstone of contemporary Jazz harmony." },
  scale_phrygian_dominant: { name: "Phrygian Dominant (Flamenco / 12-TET Hijaz)", bridge_text: "Maqam Hijaz", description: "5th mode of Harmonic Minor (1 – b2 – 3 – 4 – 5 – b6 – b7), direct bridge across Hijaz, Flamenco, and Rebetiko." },
  iqa_chiftetelli: { name: "Chiftetelli / Tsifteteli (8/4 — Aegean & Levant)", description: "Slow, swaying 8/4 cycle shared by Greek Rebetiko, Anatolian, and Levantine traditions." },
  iqa_rumba_flamenca: { name: "Tangos / Rumba Flamenca (4/4 — Andalusia)", description: "Driving 4/4 Andalusian compás suited to Flamenco phrasing and Oud-guitar fusion." },
  iqa_baiao: { name: "Baião / Zabumba (2/4 — Northeastern Brazil)", description: "Syncopated 2/4 zabumba pulse from Northeastern Brazil, pairing naturally with Lydian b7." },
  iqa_waltz_34: { name: "Triple Pulse / Waltz (3/4 — Universal)", description: "Balanced 3/4 cycle for European folk, Renaissance dance forms, and contemporary Jazz waltzes." },

  // v3.25.0–v3.27.0 — 7 Compound Maqamat & 4 Classic Iqa'at
  maqam_hijaz_kar: {
    name: "Maqam Hijaz Kar",
    lower_jins: "Jins Hijaz (1 – b2 – 3 – 4)",
    upper_jins_asc: "Upper Jins Hijaz (5 – b6 – 7 – 8)",
    upper_jins_desc: "Upper Jins Hijaz (5 – b6 – 7 – 8)",
    description: "Symmetrical dramatic Maqam mirroring Jins Hijaz on both Qarar (C) and Ghammaz (G) with twin augmented-second leaps.",
    sayr_phrases: [
      { title: "1. Double Hijaz Symmetry", summary: "Establishes lower Jins Hijaz and illuminates the upper Hijaz on Ghammaz G." }
    ]
  },
  maqam_bayati_shuri: {
    name: "Maqam Bayati Shuri",
    lower_jins: "Jins Bayati (1 – 2- – b3 – 4)",
    upper_jins_asc: "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
    upper_jins_desc: "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
    description: "Passionate Bayati cousin pairing lower Jins Bayati (D) with upper Jins Hijaz starting on the 4th degree (G).",
    sayr_phrases: [
      { title: "1. Bayati → Hijaz on Ghammaz", summary: "Opens on the neutral 2nd (2-) and contrasts sharply with the Hijaz leap above the 4th." }
    ]
  },
  maqam_suznak: {
    name: "Maqam Suznak",
    lower_jins: "Jins Rast (1 – 2 – 3- – 4 – 5)",
    upper_jins_asc: "Jins Hijaz on 5th (5 – b6 – 7 – 8)",
    upper_jins_desc: "Jins Hijaz on 5th (5 – b6 – 7 – 8)",
    description: "Celebrated Rast family member combining the noble lower Rast pentachord (C) with dramatic upper Jins Hijaz on the 5th (G).",
    sayr_phrases: [
      { title: "1. Rast → Hijaz on 5th", summary: "Establishes the neutral 3rd (3-) and opens the Hijaz color above Ghammaz G." }
    ]
  },
  maqam_jiharkah: {
    name: "Maqam Jiharkah",
    lower_jins: "Jins Jiharkah (1 – 2 – 3 – 4 – 5)",
    upper_jins_asc: "Upper Jins Rast (5 – 6 – 7- – 8)",
    upper_jins_desc: "Jins Nahawand (5 – 6 – b7 – 8)",
    description: "Bright, serene Maqam centered on F (Jaharkah), uniting a major lower pentachord with a neutral 7th (7-) ascending.",
    sayr_phrases: [
      { title: "1. Solar Opening on Jaharkah", summary: "Presents the major pentachord shaded by a microtonal neutral 7th ascending." }
    ]
  },
  maqam_athar_kurd: {
    name: "Maqam Athar Kurd",
    lower_jins: "Jins Athar Kurd (1 – b2 – b3 – #4 – 5)",
    upper_jins_asc: "Upper Jins Hijaz (5 – b6 – 7 – 8)",
    upper_jins_desc: "Upper Jins Hijaz (5 – b6 – 7 – 8)",
    description: "Modern cinematic Maqam combining a Kurd opening with a raised 4th (#4) and upper Jins Hijaz.",
    sayr_phrases: [
      { title: "1. b3 – #4 – 5 Leap", summary: "Highlights the dramatic chromaticism across b2, b3, and #4 before settling on the 5th." }
    ]
  },
  maqam_nahawand_murassah: {
    name: "Maqam Nahawand Murassah",
    lower_jins: "Jins Nahawand (1 – 2 – b3 – 4)",
    upper_jins_asc: "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
    upper_jins_desc: "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
    description: "Jewel-inlaid Nahawand with a diminished 5th (Gb): classic minor lower tetrachord plus Jins Hijaz on the 4th.",
    sayr_phrases: [
      { title: "1. Nahawand Murassah (b5)", summary: "Rises through minor and illuminates the b5–6 Hijaz leap over the 4th degree." }
    ]
  },
  maqam_saba_zamzam: {
    name: "Maqam Saba Zamzam",
    lower_jins: "Jins Saba Zamzam (1 – b2 – b3 – b4)",
    upper_jins_asc: "Jins Hijaz on b3 (b3 – b4 – 5 – b6)",
    upper_jins_desc: "Jins Hijaz on b3 (b3 – b4 – 5 – b6)",
    description: "12-TET sibling of Maqam Saba replacing the neutral 2nd with b2 while preserving the poignant diminished 4th (b4).",
    sayr_phrases: [
      { title: "1. Saba Zamzam Lament", summary: "Alternates between b3 and the diminished 4th (b4) before resolving b2 → 1." }
    ]
  },
  iqa_wahda: { name: "Wahda (4/4) — Classic Lyrical", description: "Spacious 4/4 cycle anchored by a single deep opening Dum for vocal improvisation and Tarab." },
  iqa_masmudi_kabir: { name: "Masmudi Kabir (8/4) — Majestic", description: "Grand 16-subdivision cycle opening with twin Dums for stately Muwashahat and classical Egyptian repertoire." },
  iqa_jurjina: { name: "Jurjina (10/8) — Iraq / Baghdad", description: "Signature Iraqi 10/8 asymmetric groove with spacious trailing rests." },
  iqa_aqsaq: { name: "Aqsaq / Aksak (9/8) — Turkish", description: "Limping 9/8 (2+2+2+3) Ottoman rhythmic cycle for Semai and Anatolian melodies." },
  scale_persian_shur: { name: "Dastgah Shur / Raga Kafi (Persian Microtonal)", bridge_text: "Maqam Bayati", description: "Foundational Persian mode featuring a koron neutral 2nd (2-) and meditative b6–b7 upper color, closely linked to Maqam Bayati." },
  scale_raga_bhairav_chahargah: { name: "Raga Bhairav / Dastgah Chahargah (India / Persia)", bridge_text: "Maqam Hijaz Kar", description: "Devotional double-harmonic mode (1 – b2 – 3 – 4 – 5 – b6 – 7) bridging Hindustani Raga Bhairav, Persian Chahargah, and Maqam Hijaz Kar." },
  iqa_chaabi_68: { name: "Chaabi / Gnawa (6/8 — Maghreb)", description: "Hypnotic North African 6/8 ternary groove bridging Andalusian Oud, Chaabi, and Gnawa bass ostinatos." },
  iqa_jazz_swing: { name: "Jazz Swing (4/4 — Ride / Backbeat)", description: "Buoyant 4/4 swing feel emphasizing beats 2 and 4 for Jazz standards, minor blues, and Oud Trio improvisation." },
  iqa_bossa_nova: { name: "Bossa Nova (4/4 — Brazilian Clave)", description: "Syncopated 4/4 Brazilian Bossa Nova groove balancing warm bass pulse and understated clave accents." }  ,
  // v4.0.0 — 100% DB_EN coverage
  scale_ionian: { name: "Ionian Mode (Major)", bridge_text: "Maqam Ajam", description: "Diatonic major scale (12-TET), structural counterpart to Maqam Ajam." },
  scale_dorian: { name: "Dorian Mode", bridge_text: "Maqam Nahawand / Bayati", description: "Minor mode with a raised natural 6th (1 – 2 – b3 – 4 – 5 – 6 – b7), essential for modal Jazz and folk fusion." },
  scale_phrygian: { name: "Phrygian Mode", bridge_text: "Maqam Kurd", description: "Minor mode with a flat 2nd (1 – b2 – b3 – 4 – 5 – b6 – b7), sharing the exact lower tetrachord of Maqam Kurd." },
  scale_aeolian: { name: "Aeolian Mode (Natural Minor)", bridge_text: "Maqam Nahawand", description: "Natural minor scale (1 – 2 – b3 – 4 – 5 – b6 – b7), corresponding to descending Maqam Nahawand." },
  chord_neutral: { name: "Neutral Triad (Rast: 1 – 3- – 5)", bridge_text: "Maqam Rast", description: "Signature microtonal triad featuring the neutral 3rd (3-), ideal for arpeggiated Rast cadences." },
  chord_power5: { name: "Power Voicing / Open Fifth (1 – 5)", bridge_text: "Modal Drone", description: "Open fifth dyad without a 3rd, providing a neutral modal anchor over any Maqam or global groove." },
  iqa_ayyub: { name: "Ayyub / Zar (2/4) — Trance", description: "Hypnotic 2/4 syncopated groove (D · · K D · T ·) used in Sufi dhikr, folk dances, and energetic Longa passages." },
  // v4.0.0 — Remaining 12-TET & 24-TET Chord Translations
  chord_dim7: { name: "Diminished 7th (dim7)", bridge_text: "Maqam Hijaz / Nawa Athar", description: "Symmetrical stack of minor 3rds (1 – b3 – b5 – bb7) for modulations and Choro." },
  chord_mmaj7: { name: "Minor Major 7th (mMaj7)", bridge_text: "Maqam Nahawand", description: "Dramatic minor-major tetrad (1 – b3 – 5 – 7), signature of ascending Nahawand." },
  chord_6: { name: "Major 6th (6)", bridge_text: "Maqam Ajam", description: "Warm major sixth chord (1 – 3 – 5 – 6) for Bossa Nova, Choro, and Ajam cadences." },
  chord_min6: { name: "Minor 6th (m6)", bridge_text: "Dorian Mode", description: "Dorian/melodic minor chord (1 – b3 – 5 – 6), expressive in Oud Trio & Brazilian music." },
  chord_7sus4: { name: "Dominant 7sus4", bridge_text: "Maqam Rast (Ghammaz)", description: "Open modal dominant (1 – 4 – 5 – b7) offering smooth transition without 3rd clash." },
  chord_add9: { name: "Major add9", bridge_text: "Maqam Ajam", description: "Major triad colored by the 2nd/9th (1 – 2 – 3 – 5), spacious for arpeggios." },
  chord_madd9: { name: "Minor add9 (madd9)", bridge_text: "Maqam Nahawand", description: "Lyrical minor triad with 9th (1 – 2 – b3 – 5), modern Nahawand color." },
  chord_7b9: { name: "Dominant 7(b9) — Hijaz / Flamenco", bridge_text: "Maqam Hijaz", description: "Dominant chord with flat 9th (1 – b2 – 3 – 5 – b7), harmonic core of Hijaz & Flamenco." },
  chord_maj7_sharp11: { name: "Lydian Maj7(#11) — Brazilian / Jazz", bridge_text: "Lydian Mode", description: "Bright Lydian chord (1 – 3 – #4 – 5 – 7) bridging Modal Jazz and Northeastern Baião." },
  chord_rast7: { name: "Rast Neutral 7th 24-TET (1–3-–5–7-)", bridge_text: "Maqam Rast", description: "Full microtonal Rast tetrad with neutral 3rd and 7th (1 – 3- – 5 – 7-)." },
  chord_sikah: { name: "Sikah Microtonal Triad 24-TET (1–3-–5-)", bridge_text: "Maqam Sikah / Huzam", description: "Signature microtonal resting triad of Maqam Sikah / Huzam (1 – 3- – 5-)." },
  chord_bayati: { name: "Bayati Modal Chord 24-TET (1–2-–4–5)", bridge_text: "Maqam Bayati", description: "Suspended modal voicing highlighting Bayati's neutral 2nd (1 – 2- – 4 – 5)." },
  chord_hijaz: { name: "Hijaz Modal Chord (1–b2–3–5)", bridge_text: "Maqam Hijaz", description: "Modal voicing spotlighting the iconic b2–3 span of Jins Hijaz (1 – b2 – 3 – 5)." },
};

/**
 * Traduções em Inglês para os 18 verbetes do Glossário (`glossary.js`)
 * @type {Record<string, { term?: string, literal: string, categoryLabel: string, definition: string, oudApplication: string }>}
 */
export const GLOSSARY_EN = {
  maqam: {
    term: "Maqam (pl. Maqamat)",
    literal: "Place, rank, or station",
    categoryLabel: "Modal Theory",
    definition: "The modal system of traditional Arabic, Turkish, and Middle Eastern music. More than a scale, it defines pitch classes (including quarter tones), resting hierarchy, modulation pivots, and melodic behavior (Sayr).",
    oudApplication: "Mapped in the app with distinct ascending and descending paths, honoring traditional microtonal cents deviations."
  },
  jins: {
    term: "Jins (pl. Ajnas)",
    literal: "Genus, kind, or root",
    categoryLabel: "Modal Theory",
    definition: "Fundamental 3-note (trichord), 4-note (tetrachord), or 5-note (pentachord) modal building block. Full Maqamat are formed by chaining two or more Ajnas.",
    oudApplication: "Use the 'Tetrachords (Ajnas)' filter in the modal panel to isolate the 1st Jins (lower) or 2nd Jins (upper) and practice modulations."
  },
  qarar: {
    term: "Qarar",
    literal: "Rest, stability, bottom",
    categoryLabel: "Modal Theory",
    definition: "The tonic note or gravitational center of final resolution in a Maqam or Jins. Also refers to the lower register/octave.",
    oudApplication: "Represented by ruby medallions on the fingerboard and sustained continuously when you enable the 'Drone' button."
  },
  ghammaz: {
    term: "Ghammaz",
    literal: "Wink, indicator, pivot",
    categoryLabel: "Modal Theory",
    definition: "The secondary dominant and primary structural pivot note where the lower Jins ends and the upper Jins begins (typically the 4th or 5th degree).",
    oudApplication: "Highlighted in amber/gold on the fingerboard; acts as the primary launchpad for modulations during a Taqsim."
  },
  sikah_interval: {
    term: "Quarter Tone (Rub' al-Ton)",
    literal: "Quarter tone / Neutral pitch",
    categoryLabel: "Modal Theory",
    definition: "Characteristic microtonal interval situated between a semitone and a whole tone (~50 cents, often inflected by -15 to +15 cents depending on regional tradition).",
    oudApplication: "Rendered as amethyst and mother-of-pearl (Sadaf) octagram stars on odd steps of the 24-TET grid."
  },
  sayr: {
    term: "Sayr",
    literal: "Path, journey, course",
    categoryLabel: "Phrasing & Form",
    definition: "The idiomatic melodic roadmap of a Maqam: where phrases begin, which degrees receive emphasis, how microtones are approached, and how phrases resolve.",
    oudApplication: "Visualized by the curved golden vector trails (① → ② → ③) connecting playable notes directly on the Oud neck."
  },
  taqsim: {
    term: "Taqsim (pl. Taqasim)",
    literal: "Division, distribution",
    categoryLabel: "Phrasing & Form",
    definition: "Solo instrumental improvisation, usually in free rhythm (rubato), in which the player explores the essence of a Maqam, modulates across Ajnas, and returns to the Qarar.",
    oudApplication: "Click 'Hear Taqsim' to hear idiomatic rubato phrases synchronized with real-time note illumination on the neck."
  },
  istihlal: {
    term: "Istihlal",
    literal: "Opening, appearance of the new moon",
    categoryLabel: "Phrasing & Form",
    definition: "The opening phrase of a Taqsim or composition, immediately establishing the sonic identity and lower Jins of the Maqam.",
    oudApplication: "Corresponds to '1. Istihlal' in the Taqsim Phrase selector."
  },
  qafla: {
    term: "Qafla",
    literal: "Lock, closure, cadence",
    categoryLabel: "Phrasing & Form",
    definition: "A melodic or harmonic cadential formula that concludes a phrase or Taqsim, bringing a definitive sense of rest on the Qarar.",
    oudApplication: "Powers the 'Cadences (Qafla)' tab, where you can inspect and strum step-by-step modal resolutions."
  },
  iqa: {
    term: "Iqa' (pl. Iqa'at)",
    literal: "Rhythmic cycle, meter",
    categoryLabel: "Rhythm (Iqa'at)",
    definition: "The system of rhythmic cycles in Arabic music, articulated through an interplay of low strokes (Dum), crisp edge strokes (Tak), and rests (Es).",
    oudApplication: "Controlled in the 'Mizan al-Iqa' panel with synthesized Darbuka and Riq percussion."
  },
  dum_tak: {
    term: "Dum, Tak & Es",
    literal: "Low • High • Silence",
    categoryLabel: "Rhythm (Iqa'at)",
    definition: "Dum is the resonant center skin stroke; Tak is the bright rim stroke; Es is the rest that shapes the groove and swing of the rhythmic cycle.",
    oudApplication: "Displayed in the live beat grid: ruby for Dum, cyan for Tak/Kah, and dots for Es."
  },
  samai_aqsaq: {
    term: "Samai Thaqil & Aqsaq",
    literal: "Heavy Samai (10/8) • Limping (9/8)",
    categoryLabel: "Rhythm (Iqa'at)",
    definition: "Classic asymmetric rhythmic cycles of the Levantine and Ottoman instrumental repertoire. Samai divides 10 beats into (3+2+2+3) and Aqsaq divides 9 beats into (2+2+2+3).",
    oudApplication: "Available in the Iqa'at selector for practicing odd-meter phrasing on the Oud."
  },
  risha: {
    term: "Risha",
    literal: "Feather / Quill",
    categoryLabel: "Anatomy & Luthierie",
    definition: "The long flexible plectrum used to pluck the Oud's double courses, enabling expressive articulation, tremolos (fard), and micro-dynamics.",
    oudApplication: "Simulated in the audio engine during chord strums and double-string pluck synthesis."
  },
  shamsiyya: {
    term: "Shamsiyya",
    literal: "Little sun / Solar rosette",
    categoryLabel: "Anatomy & Luthierie",
    definition: "The carved geometric soundhole rosette on the Oud's soundboard, designed for both acoustic projection and visual ornament.",
    oudApplication: "Rendered on the soundboard; clicking it triggers the active scale, chord, or Qafla."
  },
  raqma: {
    term: "Raqma",
    literal: "Pickguard plate",
    categoryLabel: "Anatomy & Luthierie",
    definition: "Hardwood, tortoiseshell, or mother-of-pearl inlay positioned between the fingerboard and main rosette to protect the soundboard from Risha strikes.",
    oudApplication: "Rendered beneath the strings on the soundboard, shifting colors across the Damascus, Cairo, and Istanbul traditions."
  },
  sadaf_khatem: {
    term: "Sadaf & Khatem",
    literal: "Mother-of-pearl • Ring / Marquetry",
    categoryLabel: "Anatomy & Luthierie",
    definition: "Sadaf is iridescent mother-of-pearl inlay; Khatem refers to the geometric wood-and-bone purfling strips bordering the bowl and neck.",
    oudApplication: "Inspires the dashed marquetry borders and the 24-TET octagram stars on the fingerboard."
  },
  anf_bajak: {
    term: "Anf & Bajak",
    literal: "Nose (Nut) • Pegbox",
    categoryLabel: "Anatomy & Luthierie",
    definition: "Anf is the bone/ebony nut defining the vibrating string length (0q); Bajak is the backward-angled pegbox holding the friction pegs.",
    oudApplication: "Rendered at the 0q threshold, displaying course labels and red '✕' mute indicators."
  },
  arabic_degrees: {
    term: "Persian-Arabic Note Names",
    literal: "Rast (C), Dukah (D), Sikah (Eb-), Nawa (G)",
    categoryLabel: "Historical Degrees",
    definition: "Traditional nomenclature for each degree of the fundamental scale: Rast (C), Dukah (D), Sikah (Eb-), Jaharkah (F), Nawa (G), Husayni (A), Awj (Bb-), and Mahur (B).",
    oudApplication: "Select 'Arabic Name' in the 'Labels' menu on the instrument dock to display these names inside the jewels."
  }  ,
  quarter_tone: {
    term: "Quarter Tone (Rub' al-Ton)",
    literal: "Half of a semitone (50 cents)",
    categoryLabel: "Modal Theory",
    definition: "Characteristic microtonal interval of Arabic music (24-TET), situated between Western semitones. In live Oud performance it subtly shifts by regional school (Cairo, Damascus, Baghdad, Istanbul) between ~135¢ and ~165¢.",
    oudApplication: "Practice by gently pulling the finger back from the natural pitch (or using the 24-TET YIN Detector with Drone active) to lock in 2- in Bayati and 3-/7- in Rast."
  },
  heterophony: {
    term: "Heterophony",
    literal: "Different voices on one melody",
    categoryLabel: "Ensemble & Texture",
    definition: "Traditional Middle Eastern ensemble texture where multiple instruments perform the same core melody simultaneously with individualized ornaments, phrasing, and rhythmic nuance.",
    oudApplication: "In a Takht or cross-cultural ensemble, let the Oud supply subtle bass anchors and rhythmic fills around the main melodic line without cluttering the vocal or lead voice."
  },
  drone_pedal: {
    term: "Drone / Pedal Point (Qarar)",
    literal: "Sustained tonal anchor",
    categoryLabel: "Acoustic Practice",
    definition: "A continuous tonic (and optionally 5th) reference tone against which modal intervals and microtonal inflections are felt and tuned.",
    oudApplication: "Use open bass courses (C, F, or D) as natural acoustic pedals while improvising Taqsim or practicing Raga/Maqam intonation."
  },
  open_voicing: {
    term: "Open Voicing",
    literal: "Spread harmonic spacing",
    categoryLabel: "Harmony & Fusion",
    definition: "Chord voicing that spaces notes across wider intervals (5ths, 9ths, 10ths) to preserve clarity and acoustic resonance on resonant fretless instruments.",
    oudApplication: "Favor 2- to 3-note open voicings using open strings to keep the Oud's cedar/spruce top breathing cleanly in Jazz, Bossa Nova, or Mediterranean fusion."
  },
  two_voice_counterpoint: {
    term: "Two-Voice Counterpoint",
    literal: "Independent dual melodic lines",
    categoryLabel: "Early Music & Technique",
    definition: "Interweaving two independent melodic lines (bass and treble) moving in contrary or oblique motion, central to Renaissance lute and contemporary solo Oud.",
    oudApplication: "Strike bass notes with a firm downstroke (Sadda ↓) while answering on upper courses with agile alternating Risha strokes."
  },
  taswir_adaptation: {
    term: "Taswir (Modal Transposition)",
    literal: "Depicting a Maqam on another degree",
    categoryLabel: "Modal Theory",
    definition: "Transposing a Maqam away from its traditional Qarar to accommodate a singer's range, another instrument's key, or an ensemble arrangement.",
    oudApplication: "Use the app's Qarar selector and physical tuning lock to rehearse classic Maqamat (like Rast on D or Hijaz on C) while keeping authentic fingerings."
  }

};

/**
 * Obtém uma string de UI traduzida.
 * @param {AppLang} lang
 * @param {keyof typeof UI_STRINGS["pt"]} key
 * @returns {string}
 */
export function t(lang, key) {
  const dict = UI_STRINGS[lang] || UI_STRINGS.pt;
  return dict[key] || UI_STRINGS.pt[key] || String(key);
}

/**
 * Retorna os campos textuais de qualquer entidade do banco de dados no idioma ativo.
 * @param {AppLang} lang
 * @param {any} entity
 */
export function localizeEntity(lang, entity) {
  if (!entity) return entity;
  if (lang === "pt") return entity;
  const baseTr = DB_EN[entity.id];
  const extTr = (lang !== "en" && EXT_LOCALES_STORE.catalog?.[lang]?.[entity.id]) || null;
  const tr = extTr ? { ...(baseTr || {}), ...extTr } : baseTr;
  if (!tr) return entity;

  const localized = {
    ...entity,
    name: tr.name || entity.name,
    description: tr.description || entity.description,
    bridge_text: tr.bridge_text || entity.bridge_text,
    lower_jins: tr.lower_jins || entity.lower_jins,
    upper_jins_asc: tr.upper_jins_asc || entity.upper_jins_asc,
    upper_jins_desc: tr.upper_jins_desc || entity.upper_jins_desc
  };

  if (entity.sayr_phrases && tr.sayr_phrases) {
    localized.sayr_phrases = entity.sayr_phrases.map((/** @type {any} */ ph, /** @type {number} */ idx) => ({
      ...ph,
      title: tr.sayr_phrases[idx]?.title || ph.title,
      summary: tr.sayr_phrases[idx]?.summary || ph.summary
    }));
  }

  if (entity.steps && tr.roles) {
    localized.steps = entity.steps.map((/** @type {any} */ st, /** @type {number} */ idx) => ({
      ...st,
      role: tr.roles[idx] || st.role
    }));
  }

  return localized;
}

/**
 * Retorna um verbete do glossário traduzido para o idioma ativo.
 * @param {AppLang} lang
 * @param {import("./glossary.js").GlossaryEntry} entry
 */
export function localizeGlossaryEntry(lang, entry) {
  if (!entry) return entry;
  if (lang === "pt") {
    return { ...entry, categoryLabel: entry.category };
  }
  const ext = (lang !== "en" && EXT_LOCALES_STORE.glossary?.[lang]?.[entry.id]) || null;
  if (ext) {
    return {
      ...entry,
      term: ext.term || entry.term,
      transliteration: ext.transliteration || entry.transliteration,
      categoryLabel: ext.categoryLabel || entry.category,
      definition: ext.definition || entry.definition,
      appNote: ext.appNote || entry.appNote
    };
  }
  const en = GLOSSARY_EN[entry.id];
  if (!en) {
    return { ...entry, categoryLabel: entry.category };
  }
  return {
    ...entry,
    term: en.term || entry.term,
    transliteration: en.transliteration || entry.transliteration,
    categoryLabel: en.category || entry.category,
    definition: en.definition || entry.definition,
    appNote: en.appNote || entry.appNote
  };
}

/**
 * Atualiza todos os elementos estáticos do DOM marcados com `data-i18n`.
 * @param {AppLang} lang
 */
export function applyStaticTranslations(lang) {
  const safeLang = normalizeAppLang(lang);
  const meta = LANG_META[safeLang] || LANG_META.pt;
  document.documentElement.lang = meta.htmlLang;
  document.documentElement.dir = meta.dir;
  if (document.body) {
    document.body.dataset.lang = safeLang;
    document.body.dataset.dir = meta.dir;
  }


function setElementTextPreservingIcon(el, text) {
  if (!el) return;
  const slot = el.querySelector?.(":scope > .ui-ico-slot");
  if (!slot) {
    el.textContent = text;
    return;
  }
  let textSpan = el.querySelector(":scope > .ui-i18n-text");
  if (!textSpan) {
    // Remove nós de texto soltos preservando apenas o slot de ícone e filhos não-texto
    [...el.childNodes].forEach((node) => {
      if (node.nodeType === 3) node.remove();
    });
    textSpan = document.createElement("span");
    textSpan.className = "ui-i18n-text";
    slot.insertAdjacentElement("afterend", textSpan);
  }
  textSpan.textContent = " " + text;
}

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = /** @type {any} */ (el.getAttribute("data-i18n"));
    if (key) setElementTextPreservingIcon(el, t(lang, key));
  });

  const searchInput = /** @type {HTMLInputElement | null} */ (document.getElementById("glossary-search-input"));
  if (searchInput) {
    searchInput.placeholder = t(lang, "glossarySearchPlaceholder");
  }
}
