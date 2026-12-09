import { getLocalizedManualChapter, manualT } from "./i18nManualLocales.js";
// @ts-check
/**
 * manualContent.js — Manual Completo Multilíngue (6 Idiomas) do App Oud Visualizer (v5.10.0)
 *
 * Fonte única de verdade para:
 * - Leitor integrado com busca instantânea no aplicativo (js/ui/manualModalView.js)
 * - Geração determinística de docs/MANUAL_PT.md e docs/MANUAL_EN.md
 * - Versão imprimível (Print-to-PDF)
 */

/**
 * @typedef {{
 *   headingPt: string,
 *   headingEn: string,
 *   paragraphsPt: string[],
 *   paragraphsEn: string[],
 *   bulletsPt?: string[],
 *   bulletsEn?: string[]
 * }} ManualSection
 *
 * @typedef {{
 *   id: string,
 *   number: number,
 *   icon: string,
 *   titlePt: string,
 *   titleEn: string,
 *   summaryPt: string,
 *   summaryEn: string,
 *   keywords: string,
 *   sections: ManualSection[]
 * }} ManualChapter
 */

/** @type {ManualChapter[]} */
export const MANUAL_CHAPTERS = [
  {
    id: "getting-started",
    number: 1,
    icon: "compass",
    titlePt: "Primeiros Passos (Desktop, iPhone & PWA)",
    titleEn: "Getting Started (Desktop, iPhone & PWA)",
    summaryPt: "Visão geral da interface, Barra de Comando, Tab Bar mobile e instalação 100% offline.",
    summaryEn: "Interface tour, Command Bar, mobile Tab Bar, and 100% offline PWA installation.",
    keywords: "inicio desktop mobile iphone pwa offline instalacao barra comando tab bar bottom sheet",
    sections: [
      {
        headingPt: "Estrutura da Tela Principal",
        headingEn: "Main Workspace Layout",
        paragraphsPt: [
          "O Oud Visualizer abre por padrão no Modo Livre (espelho cromático 24-TET clicável) para que você possa tocar notas imediatamente sem sobrecarga visual. Assim que você escolhe um Maqam, Jins, Escala, Acorde ou Lição do Guia, o aplicativo sai automaticamente do Modo Livre para a visualização por Posição.",
          "Acima do braço fica a Barra Única de Comando dividida em quatro painéis: Afinação & Nota Base (Qarar), Modalidade (Maqamat, Ajnas, Modos, Acordes e Cadências), Espelho & Guias e Ritmo & Som."
        ],
        paragraphsEn: [
          "Oud Visualizer opens by default in Free Mode (clickable 24-TET chromatic fingerboard) so you can audition notes immediately without clutter. As soon as you select a Maqam, Jins, Scale, Chord, or Study Lesson, the app automatically switches from Free Mode to Position clarity.",
          "Above the fingerboard sits the Unified Command Bar organized into four panels: Tuning & Root (Qarar), Mode (Maqamat, Ajnas, Scales, Chords, and Cadences), Fingerboard & Guides, and Rhythm & Audio."
        ],
        bulletsPt: [
          "Desktop: use a Barra de Comando no topo, a Barra de Clareza acima do braço e o Deck inferior (Sobre a Escala, Radar de Modulação e Guia de Estudos).",
          "Celular (iPhone / Android): use a Tab Bar fixa inferior de 5 ações (Tocar, Drone, Afinar, Ferramentas e Estudo) e arraste os Bottom Sheets para baixo para fechá-los.",
          "Instalação Offline (PWA): no Safari (iOS) toque em Compartilhar -> Adicionar à Tela de Início; no Chrome/Edge clique no ícone de instalação na barra de endereço."
        ],
        bulletsEn: [
          "Desktop: use the top Command Bar, the Clarity Toolbar above the neck, and the bottom Deck (Scale Guide, Modulation Radar, and Study Guide).",
          "Mobile (iPhone / Android): use the bottom 5-action Tab Bar (Play, Drone, Tuner, Tools, and Study) and swipe Bottom Sheets down to dismiss.",
          "Offline PWA Install: on iOS Safari tap Share -> Add to Home Screen; on Chrome/Edge click the install icon in the address bar."
        ]
      }
    ]
  },
  {
    id: "reading-neck-24tet",
    number: 2,
    icon: "fingerboard",
    titlePt: "Lendo o Braço do Oud 24-TET",
    titleEn: "Reading the 24-TET Oud Fingerboard",
    summaryPt: "Hierarquia visual em 3 camadas, quartos de tom, posições I/II/III, pivôs e acessibilidade para daltonismo.",
    summaryEn: "3-tier visual hierarchy, quarter-tones, positions I/II/III, pivot markers, and colorblind shapes.",
    keywords: "braco espelho 24-tet quarto de tom microtom posicoes pivo clareza daltonismo formas 16 temas zahfa hazza glissando vibrato oud-tab",
    sections: [
      {
        headingPt: "Hierarquia Visual e Quartos de Tom",
        headingEn: "Visual Hierarchy and Quarter-Tones",
        paragraphsPt: [
          "Cada nota (joia) no braço segue uma hierarquia em três camadas: Tier 1 destaca a Nota Base (Qarar) com raio maior; Tier 2 realça o grau dominante (Ghammaz) e os quartos de tom característicos (como E- ou B-); Tier 3 mostra os demais graus estruturais com contorno nítido.",
          "Os quatro modos de Clareza acima do braço permitem alternar entre Livre (24-TET cromático), Posição (região anatômica ativa com notas-fantasma de referência), 1ª Oitava (0 a 12 quartos de tom) e Espelho Todo."
        ],
        paragraphsEn: [
          "Every note marker on the fingerboard uses a 3-tier hierarchy: Tier 1 highlights the Root (Qarar) with a larger radius; Tier 2 emphasizes the dominant pivot (Ghammaz) and characteristic quarter-tones (such as E- or B-); Tier 3 renders supporting scale degrees with clean rings.",
          "The four Clarity modes above the neck switch between Free (chromatic 24-TET), Position (active anatomical region with ghost reference notes), 1st Octave (0 to 12 quarter-tones), and Full Neck."
        ],
        bulletsPt: [
          "Duplo clique (ou Shift + clique) em qualquer joia define aquela altura como nova Nota Base (Qarar) e traça o caminho de 1 oitava.",
          "Posições I (1ª Posição), II (2ª Posição) e III (Tampo/Jawab) podem ser isoladas ou ouvidas clicando diretamente nas cápsulas acima do espelho.",
          "Modo Daltonismo (Menu -> Formas & Daltonismo): diferencia Nota Base (quadrado), Apoio/Ghammaz (losango), Quarto de Tom (estrela) e demais graus (círculo).",
          "16 Temas Estéticos WCAG AA/AAA (8 Escuros + 8 Claros) × 16 Formas Artísticas: cada tema aplica sua própria silhueta escultórica no modo Automático ou permite combinação livre no painel Braço & Guias."
          ,
          "Expressividade Fretless (Zahfa & Hazza) e Oud-Tab 24-TET: deslize sobre qualquer corda para glissando magnético (Zahfa), oscile perpendicularmente para vibrato físico LFO (Hazza) e acompanhe a tablatura Oud-Tab 24-TET sincronizada na pauta."
        ],
        bulletsEn: [
          "Double-click (or Shift + click) any note marker to set it as the new Root (Qarar) and trace the anchored 1-octave path.",
          "Positions I (1st), II (2nd), and III (Body/Jawab) can be isolated or auditioned directly from the capsules above the neck.",
          "Colorblind Mode (Menu -> Colorblind Shapes): distinguishes Root (square), Pivot/Ghammaz (diamond), Quarter-Tone (star), and regular degrees (circle).",
          "16 WCAG AA/AAA Aesthetic Themes (8 Dark + 8 Light) × 16 Artistic Forms: each theme pairs with its own sculptural silhouette in Auto mode or allows free override in Fingerboard & Guides.",
          "Fretless Expressiveness (Zahfa & Hazza) & 24-TET Oud-Tab: drag along any string for magnetic glissando (Zahfa), oscillate across the string for LFO physical vibrato (Hazza), and read synchronized 24-TET Oud-Tab below the staff."
        ]
      }
    ]
  },
  {
    id: "tuning-and-di",
    number: 3,
    icon: "tuning",
    titlePt: "Afinação, Afinador 6 Ordens & Modo Linha (DI)",
    titleEn: "Tuning, 6-Course Tuner & Line-In (DI) Mode",
    summaryPt: "As 5 afinações clássicas, afinações customizadas, Diapasão A4, Estrobo ±4¢ e interface de áudio USB.",
    summaryEn: "5 classic tunings, custom tunings, global A4 pitch, ±4¢ strobe, and USB audio interface setup.",
    keywords: "afinacao afinador cravelhas banjak estrobo a4 microfone linha di cabo captador noise gate",
    sections: [
      {
        headingPt: "Afinando no Braço e no Cabeçote (Banjak)",
        headingEn: "Tuning with the Interactive Pegbox (Banjak)",
        paragraphsPt: [
          "Você pode clicar diretamente em qualquer uma das 6 cravelhas no cabeçote do Oud para ouvir a corda solta correspondente na síntese física, já calibrada pelo Diapasão Global A4 (415 a 446 Hz, com presets rápidos em 415, 432, 440 e 442 Hz).",
          "Além das 5 afinações tradicionais (Árabe C-C, Síria/Egípcia, Turca/Bolahenk, Iraquiana/Mounir Bashir e Fá-Fá), você pode salvar quantas afinações customizadas desejar em Ferramentas -> Afinações Customizadas."
        ],
        paragraphsEn: [
          "Click any of the 6 pegs on the Oud pegbox to hear the open course via physical modeling synthesis, calibrated to the Global A4 reference (415 to 446 Hz, with presets at 415, 432, 440, and 442 Hz).",
          "Beyond the 5 standard tunings (Arabic C-C, Syrian/Egyptian, Turkish/Bolahenk, Iraqi/Mounir Bashir, and F-F), you can save unlimited custom 6-course tunings in Tools -> Custom Tunings."
        ],
        bulletsPt: [
          "3 modos de escuta ao vivo (YIN 24-TET): Maqam 24-TET (valida os desvios tradicionais cents_dev), 24-TET Puro (50¢ exatos) e Afinador 6 Ordens.",
          "Estrobo ±4¢ e Estabilizador de Graves: filtra oscilações nos bordões graves (< 115 Hz) mantendo resposta rápida em saltos.",
          "Calibragem Rápida (10s): mede o ruído de fundo da sala e ajusta o Noise Gate automaticamente.",
          "Modo Linha (DI / USB): alterne de Mic para Linha (DI) ao usar captador piezo ou interface USB — desativa filtros de voz do navegador e permite escolher o canal (Auto, Ch 1 ou Ch 2) com medidor VU e alerta CLIP."
        ],
        bulletsEn: [
          "3 live listening modes (24-TET YIN): Maqam 24-TET (checks traditional cents_dev), Pure 24-TET (exact 50¢ steps), and 6-Course Tuner.",
          "±4¢ Strobe and Bass Stabilizer: smooths low bass courses (< 115 Hz) while snapping instantly on melodic leaps.",
          "10-Second Room Calibration: samples ambient noise and sets the Noise Gate automatically.",
          "Line-In (DI / USB) Mode: open the collapsible Input menu to switch from Mic to Line (DI) when using a piezo pickup or audio interface, isolate channels (Auto, Ch 1, Ch 2), and monitor dBFS VU / CLIP."
        ]
      },
      {
        headingPt: "Precisão Fina (±4¢) & Estrobo Contínuo",
        headingEn: "Fine Tuning (±4¢) & Always-On Strobe",
        paragraphsPt: [
          "A faixa de Precisão Fina (±4¢) permanece sempre ativa na base do detector de afinação e funciona como um afinador estroboscópico óptico de alta sensibilidade. Enquanto a agulha tradicional mostra o desvio amplo (-50¢ a +50¢), o estrobo reage a microdesvios quase imperceptíveis a olho nu.",
          "Quando as barras deslizam para a esquerda (♭ −), a nota está ligeiramente baixa; quando deslizam para a direita (♯ +), está alta. Quanto mais lento o movimento, mais perto você está do centro exato — ao entrar na janela de ±4 cents, a faixa trava em verde confirmando a intonação cravada."
        ],
        paragraphsEn: [
          "The Fine Tuning (±4¢) strip stays always active at the bottom of the pitch bar and acts as a high-sensitivity optical strobe tuner. While the standard needle displays broad pitch offset (-50¢ to +50¢), the strobe reacts smoothly to subtle micro-deviations.",
          "When the bands drift left (♭ −), the pitch is slightly flat; when they drift right (♯ +), it is slightly sharp. Slower drift means you are approaching the center — once inside the ±4 cent window, the track locks green to confirm spot-on intonation."
        ],
        bulletsPt: [
          "Afinador Cromático + Guia das 6 Ordens: no modo Afinador, qualquer nota tocada é lida cromaticamente em 24-TET enquanto a faixa das 6 ordens destaca automaticamente a corda correspondente e oferece tom de referência.",
          "Estabilizador de Bordões (< 115 Hz): aplica mediana adaptativa para eliminar tremores nas cordas graves (como C2 e F2) sem atrasar saltos melódicos.",
          "Uso em Quartos de Tom: no modo Escala Ativa, a trava ±4¢ valida tanto notas naturais quanto os desvios microtonais tradicionais (cents_dev) de cada Maqam."
        ],
        bulletsEn: [
          "Chromatic Tuner + 6-Course Guide: in Tuner mode, any note is tracked chromatically in 24-TET while the 6-course strip highlights matching open courses and provides reference tones.",
          "Bass Stabilizer (< 115 Hz): applies adaptive median smoothing to calm low bass courses (such as C2 and F2) without lagging on melodic leaps.",
          "Quarter-Tone Intonation: in Active Scale mode, the ±4¢ lock validates both diatonic degrees and the traditional microtonal cents_dev of each Maqam."
        ]
      }
    ]
  },
  {
    id: "maqamat-modallab",
    number: 4,
    icon: "maqam",
    titlePt: "Maqamat, Ajnas, Sayr & Laboratório Modal",
    titleEn: "Maqamat, Ajnas, Sayr & Modal Lab",
    summaryPt: "Subida/descida, frases tradicionais de Sayr, Radar de Modulação, Comparador Diff, Construtor Jins+Jins e 53-TET.",
    summaryEn: "Ascending/descending forms, Sayr phrases, Modulation Radar, Diff comparator, Jins+Jins builder, and 53-TET.",
    keywords: "maqam jins ajnas sayr modulacao intiqal diff construtor 53-tet scala scl microtonalidade",
    sections: [
      {
        headingPt: "Explorando Famílias Modais e Intiqal",
        headingEn: "Exploring Modal Families and Intiqal",
        paragraphsPt: [
          "O catálogo inclui 18 Maqamat clássicos, 9 Ajnas fundamentais, 15 escalas universais, 26 acordes 24-TET e cadências Qaflat. No modo Maqam, alterne entre Subida e Descida para observar alterações clássicas (como o B- que vira Bb na descida do Rast).",
          "A aba Radar de Modulação no Deck inferior mostra rotas tradicionais de modulação (Intiqal) a partir do Ghammaz ou de graus-pivô, permitindo ouvir uma prévia antes de modular o braço inteiro."
        ],
        paragraphsEn: [
          "The catalog ships with 18 classic Maqamat, 9 foundational Ajnas, 15 global scales, 26 chords in 24-TET, and Qaflat cadences. In Maqam mode, toggle Ascending and Descending to inspect classical alterations (such as B- flattening to Bb in descending Rast).",
          "The Modulation Radar tab in the bottom Deck maps traditional modulation routes (Intiqal) from the Ghammaz or pivot degrees, with audio previews before applying the modulation."
        ],
        bulletsPt: [
          "Frases Sayr: ouça e visualize na pauta o desenvolvimento melódico autêntico de cada Maqam em até 3 frases progressivas.",
          "Comparador Visual (Diff): em Ferramentas -> Lab Modal, sobreponha dois Maqamat na mesma tônica (ex.: Rast vs. Bayati ou Kurd vs. Hijaz) para ver exatamente quais 1 ou 2 notas mudam.",
          "Construtor Jins + Jins: combine qualquer Jins inferior + pivô + Jins superior e salve seu Maqam customizado localmente ou na URL.",
          "Entonação 53-TET & Scala (.scl): selecione 24-TET Árabe, 53-TET Otomano (komas Arel-Ezgi-Uzdilek), Entonação Justa ou importe arquivos .scl personalizados."
        ],
        bulletsEn: [
          "Sayr Phrases: audition and read authentic melodic phrasing on the 24-TET staff across progressive phrase stages.",
          "Visual Comparator (Diff): inside Tools -> Modal Lab, overlay two Maqamat on the same root (e.g., Rast vs. Bayati or Kurd vs. Hijaz) to highlight exact note differences.",
          "Jins + Jins Builder: combine any lower Jins + pivot + upper Jins and save your custom Maqam locally or in a shareable URL.",
          "53-TET & Scala (.scl) Tuning: switch between 24-TET Arabic, 53-TET Ottoman (Arel-Ezgi-Uzdilek commas), Just Intonation, or import custom .scl files."
        ]
      }
    ]
  },
  {
    id: "rhythm-mixer-risha",
    number: 5,
    icon: "rhythm",
    titlePt: "Ritmos (Iqa'at), Drone, Mixer 4 Canais & Risha",
    titleEn: "Rhythms (Iqa'at), Drone, 4-Channel Mixer & Risha",
    summaryPt: "17 ciclos rítmicos humanizados, 4 escolas acústicas (Damasco, Cairo, Istambul e Bagdá), Ordens Duplas, Ressonância Simpática e Rash.",
    summaryEn: "17 humanized rhythmic cycles, 4 acoustic schools (Damascus, Cairo, Istanbul, and Baghdad), Double Courses, Sympathetic Resonance, and Rash.",
    keywords: "ritmo iqa iqaat 17 swing bossa dum tak drone mixer sala reverb tap tempo speed trainer risha rash bagda sirio egipcio turco ordens duplas simpatica",
    sections: [
      {
        headingPt: "Motor Rítmico Humanizado e Mixagem Acústica",
        headingEn: "Humanized Rhythm Engine and Acoustic Mixing",
        paragraphsPt: [
          "Os 17 ciclos rítmicos (Maqsum, Baladi, Saidi, Malfuf, Ayyub, Sama'i Thaqil 10/8, Jurjina 10/8, Aqsaq 9/8, Chiftetelli, Wahda, Baião, Swing 4/4, Bossa Nova 4/4 e outros) usam agendamento lookahead ancorado no relógio de áudio com humanização sutil de tempo e dinâmica para soar orgânicos sem perder precisão.",
          "O painel Ritmo & Som abriga o Mixer de 4 canais independentes — Oud, Drone, Ritmo e Sala — além do Tap Tempo e Diapasão A4. No painel Braço & Guias, o Seletor de Timbre Acústico alterna entre 4 escolas reais: Damasco (Sírio), Cairo (Egípcio), Istambul (Turco) e Bagdá (Iraquiano · Ponte Flutuante), com Ordens Duplas físicas, Ressonância Simpática de cordas soltas e trêmolo Rash."
        ],
        paragraphsEn: [
          "All 17 rhythmic cycles (Maqsum, Baladi, Saidi, Malfuf, Ayyub, Sama'i Thaqil 10/8, Jurjina 10/8, Aqsaq 9/8, Chiftetelli, Wahda, Baiao, Swing 4/4, Bossa Nova 4/4, and more) run on an audio-clock lookahead scheduler with subtle micro-timing and velocity humanization so grooves breathe without drifting.",
          "The Rhythm & Audio panel houses the independent 4-channel Mixer — Oud, Drone, Rhythm, and Room — alongside Tap Tempo and Global A4. Inside Fingerboard & Guides, the Acoustic Timbre selector switches across 4 real schools: Damascus (Syrian), Cairo (Egyptian), Istanbul (Turkish), and Baghdad (Iraqi · Floating Bridge), complete with physical Double Courses, Sympathetic Open-String Resonance, and Rash tremolo."
        ],
        bulletsPt: [
          "Dinâmica de Risha: a síntese física diferencia golpes para baixo (Sadda ↓, mais encorpados) de golpes para cima (Radda ↑, mais brilhantes e leves).",
          "Count-in & Speed Trainer: ative contagem prévia antes de loops de Dulab, Motivos ou Treino de Risha, e configure aceleração progressiva automática (+BPM a cada ciclo).",
          "Tecla Esc (Panic): interrompe instantaneamente qualquer escala, acorde, ritmo, drone ou exercício em andamento."
        ],
        bulletsEn: [
          "Risha Dynamics: physical modeling distinguishes downstrokes (Sadda ↓, fuller body) from upstrokes (Radda ↑, brighter and lighter).",
          "Count-in & Speed Trainer: enable pre-roll count-in on Dulab loops, Motifs, or Risha drills, and turn on automatic progressive BPM acceleration.",
          "Esc Key (Panic): immediately stops any active scale, chord, rhythm, drone, or practice exercise."
        ]
      }
    ]
  },
  {
    id: "studio-tools-export",
    number: 6,
    icon: "studio",
    titlePt: "Ferramentas do Estúdio & Exportações",
    titleEn: "Studio Tools & Exports",
    summaryPt: "Repertório Clássico & Jazz, Coach de Taqsim, Setlists/.oudpack, Melógrafo com Replay, Pedal Hands-Free e exportação/importação MusicXML.",
    summaryEn: "Classical & Jazz Repertoire, Taqsim Coach, Setlists/.oudpack, Melograph Replay, Hands-Free Pedal, and MusicXML import/export.",
    keywords: "ferramentas dulab samai longa bashraf jazz standards oud-tab taqsim coach setlist oudpack pedal midi bluetooth replay motivos acordes ear trainer melografo musicxml png svg backup",
    sections: [
      {
        headingPt: "Repertório, Criação e Análise Acústica",
        headingEn: "Repertoire, Creation, and Acoustic Analysis",
        paragraphsPt: [
          "Todas as ferramentas avançadas ficam reunidas em Ferramentas (na barra do palco ou na Tab Bar mobile), mantendo o espaço principal limpo enquanto oferecem recursos completos de estúdio.",
          "No Melógrafo (Gráfico de Afinação), clicar em Gravar Raio-X já aciona automaticamente o microfone/DI caso esteja desligado, registrando a curva contínua de cents e o mapa de calor do seu Taqsim."
        ],
        paragraphsEn: [
          "All advanced modules live inside Tools (on the stage toolbar or mobile Tab Bar), keeping the main stage uncluttered while providing full studio capabilities.",
          "In the Melograph (Pitch Graph), clicking Record X-Ray automatically activates the microphone/DI if off, plotting your continuous cent curve and Taqsim heatmap."
        ],
        bulletsPt: [
          "Repertório Clássico & Jazz Standards: estude 10 Dulabs, 9 peças clássicas integrais (Longa, Sama'i e Bashraf com Khana 1–4 + Taslim) e 8 Jazz Standards com cifras, palhetada Risha ↓/↑ e filtros por dificuldade ou Iqa', ou grave seus próprios motivos no braço.",
          "Dicionário & Construtor de Acordes: explore 26 acordes 24-TET (incluindo tríades neutras e quartais), monte voicings customizados e descubra Maqamat compatíveis.",
          "Treinador Auditivo (Ear Trainer): reconheça terças (b3 / 3- / 3), microtons e Ajnas clicando nos botões ou respondendo diretamente no Oud físico via YIN.",
          "Coach de Taqsim, Setlist de Palco & Pacotes .oudpack: improvise com o Coach de Arco em 4 atos (Istihlal → Intiqal → Dhirwa → Qafla), organize shows no Setlist com HUD no Modo Zen e compartilhe coleções em pacotes .oudpack.",
          "Exportação & Importação Profissional: Pranchas PNG 2x/SVG, MIDI 24-TET (.mid), importação e exportação MusicXML 24-TET (.musicxml com <alter> ±0.5), Replay de áudio no Melógrafo (CSV/JSON), Pedal Hands-Free (Web MIDI / Bluetooth) e Backup (.json)."
        ],
        bulletsEn: [
          "Classical & Jazz Repertoire: practice 10 Dulabs, 9 full classical pieces (Longa, Sama'i, and Bashraf with Khana 1–4 + Taslim), and 8 Jazz Standards with chord symbols, Risha ↓/↑ markings, and filters, or record your own motifs directly on the neck.",
          "Chord Dictionary & Builder: inspect 26 24-TET chords (including neutral triads and quartal voicings), build custom shapes, and match compatible Maqamat.",
          "Ear Trainer: identify thirds (b3 / 3- / 3), microtones, and Ajnas by clicking or by playing back on your real Oud via YIN.",
          "Taqsim Coach, Stage Setlists & .oudpack Bundles: improvise with the 4-act Arc Coach (Istihlal → Intiqal → Dhirwa → Qafla), manage gigs in Stage Setlists with Zen HUD, and share collections via .oudpack files.",
          "Professional Import & Export: 2x Retina PNG/SVG plates, 24-TET MIDI (.mid), 24-TET MusicXML import & export (.musicxml with ±0.5 <alter>), Melograph audio Replay (CSV/JSON), Hands-Free Pedal (Web MIDI / Bluetooth), and JSON Backup."
        ]
      }
    ]
  },
  {
    id: "teachers-classroom",
    number: 7,
    icon: "study",
    titlePt: "Guia de Estudos, Professores & Sala de Aula",
    titleEn: "Study Guide, Teachers & Classroom Workflow",
    summaryPt: "72 lições em 24 capítulos nos 6 idiomas, Tutor Ativo, Trava de Afinação, Links de Tarefa e Relatório PDF do aluno.",
    summaryEn: "72 lessons across 24 chapters in 6 languages, Active Coach, Tuning Lock, Teacher Assignment links, and Student PDF Report.",
    keywords: "guia estudos 72 licoes 24 capitulos dossies professor tarefa aluno relatorio pdf progresso grafico revisao espacada trava afinacao",
    sections: [
      {
        headingPt: "Trilha Pedagógica e Fluxo Professor <-> Aluno",
        headingEn: "Curriculum Track and Teacher <-> Student Flow",
        paragraphsPt: [
          "O Guia de Estudos organiza 72 lições e 72 dossiês teóricos nos 6 idiomas (PT, EN, ES, FR, AR e TR) em 24 capítulos (da Base até Mestre e Mundo & Fusão). Cada lição possui 3 sub-abas: Lição (dossiê teórico e aplicação direta), Praticar (Treino de Risha, Call & Response em 3 velocidades e Checkpoints YIN) e Meu Progresso (estágio de domínio, gráfico de evolução em cents, anotações e backup).",
          "Ative a Trava de Afinação Física no cabeçalho da lição sempre que quiser aplicar escalas e ritmos de qualquer capítulo sem alterar a afinação real em que seu Oud físico está afinado hoje."
        ],
        paragraphsEn: [
          "The Study Guide organizes 72 lessons and 72 theoretical dossiers in 6 languages (PT, EN, ES, FR, AR, and TR) across 24 chapters (Foundation through Master and World & Fusion). Each lesson features 3 sub-tabs: Lesson (dossier and one-click preset), Practice (Risha drills, 3-speed Call & Response, and live YIN Checkpoints), and My Progress (mastery stage, cent-accuracy evolution chart, notes, and backup).",
          "Enable Physical Tuning Lock in the lesson header whenever you want to apply scales and rhythms from any chapter without overriding your real Oud's current tuning."
        ],
        bulletsPt: [
          "Criar Tarefa (Professor): no Menu (⋯), monte um link contendo lição, escala, ritmo, BPM alvo e recado da semana; ao abrir, o aluno recebe tudo configurado e um banner com as orientações.",
          "Relatório de Estudo (PDF): na aba Meu Progresso, o aluno gera um relatório imprimível com lições concluídas, estágios de domínio, precisão média em cents e anotações pessoais para enviar antes da aula.",
          "Revisão Espaçada: o app sugere automaticamente lições que merecem revisão com base no intervalo desde a última prática e na precisão registrada."
        ],
        bulletsEn: [
          "Create Assignment (Teacher): in the Menu (⋯), bundle a lesson, scale, rhythm, target BPM, and weekly note into a single shareable link that configures the student's workspace automatically.",
          "Study Report (PDF): in My Progress, students export a clean printable report showing completed lessons, mastery stages, cent accuracy, and notes for lesson review.",
          "Spaced Review: the app surfaces lessons due for review based on elapsed time and recorded accuracy."
        ]
      }
    ]
  },
  {
    id: "shortcuts-troubleshooting",
    number: 8,
    icon: "keyboard",
    titlePt: "Atalhos de Teclado & Solução de Problemas",
    titleEn: "Keyboard Shortcuts & Troubleshooting",
    summaryPt: "Comandos rápidos, áudio no iOS/Bluetooth, permissões de microfone, atualização PWA e restauração de backup.",
    summaryEn: "Quick shortcuts, iOS/Bluetooth audio tips, mic permissions, PWA updates, and backup recovery.",
    keywords: "atalhos teclado pedal hands-free midi problemas audio iphone bluetooth microfone permissao cache pwa backup restaurar",
    sections: [
      {
        headingPt: "Atalhos Essenciais e Diagnóstico Rápido",
        headingEn: "Essential Shortcuts and Quick Troubleshooting",
        paragraphsPt: [
          "A Paleta de Comandos (⌘K / Ctrl+K ou /) permite buscar instantaneamente qualquer Maqam, Jins, Acorde, Lição, Termo do Glossário ou Ação do Estúdio sem tirar as mãos do teclado."
        ],
        paragraphsEn: [
          "The Command Palette (⌘K / Ctrl+K or /) lets you jump directly to any Maqam, Jins, Chord, Lesson, Glossary term, or Studio action without leaving the keyboard."
        ],
        bulletsPt: [
          "Atalhos principais: ⌘K ou / (Busca Rápida), ? (Guia de Atalhos), F (Modo Imersivo / Zen), Esc (Panic — parar todo áudio e fechar modais) e Pedal Hands-Free (PageDown/PageUp Bluetooth ou Web MIDI).",
          "Sem som no iPhone / iPad: verifique a chave física de modo silencioso na lateral, toque em Menu -> Reativar Áudio e evite alternar fones Bluetooth durante a reprodução (o watchdog interno tenta recuperar automaticamente).",
          "Microfone não capta o Oud: confirme a permissão do navegador para o site, execute a Calibragem de 10s e, se estiver usando cabo/interface, mude o seletor de Mic para Linha (DI).",
          "Nova versão ou cache preso: ao surgir o aviso de atualização do PWA, toque em Atualizar agora; se necessário, use Menu -> Diagnóstico do Estúdio para inspecionar o Service Worker e o armazenamento local.",
          "Proteção do progresso: salve periodicamente um Backup (.json) em Guia de Estudos -> Meu Progresso antes de limpar dados do navegador ou trocar de dispositivo."
        ],
        bulletsEn: [
          "Key shortcuts: ⌘K or / (Command Palette), ? (Shortcuts Guide), F (Immersive / Zen Stage), Esc (Panic — silence all audio and close modals), plus Hands-Free Pedal (Bluetooth PageDown/PageUp or Web MIDI).",
          "No sound on iPhone / iPad: check the hardware silent switch, tap Menu -> Re-arm Audio, and avoid switching Bluetooth routes mid-playback (the built-in watchdog auto-recovers when foregrounded).",
          "Microphone not picking up the Oud: verify browser mic permissions, run the 10s Room Calibration, and switch from Mic to Line (DI) when plugged into an audio interface.",
          "Stuck PWA cache: click Reload now when the update toast appears, or inspect Service Worker & local storage in Menu -> Studio Diagnostics.",
          "Protecting progress: download a Backup (.json) from Study Guide -> My Progress before clearing browser storage or switching devices."
        ]
      }
    ]
  }
];

/**
 * Normaliza string para busca insensível a acentos e maiúsculas.
 * @param {string} s
 */
function normSearch(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Filtra os capítulos do manual por consulta textual em PT ou EN.
 * @param {"pt"|"en"|string} lang
 * @param {string} query
 * @returns {ManualChapter[]}
 */
export function searchManualChapters(lang, query) {
  const q = normSearch(query);
  if (!q) return MANUAL_CHAPTERS;
  return MANUAL_CHAPTERS.filter((ch) => {
    const loc = getLocalizedManualChapter(lang, ch);
    const hayParts = [
      ch.keywords,
      ch.titlePt,
      ch.titleEn,
      loc.title,
      loc.summary,
      ...(loc.sections || []).flatMap((s) => [s.heading, ...(s.paragraphs || []), ...(s.bullets || [])])
    ];
    return normSearch(hayParts.join(" ")).includes(q);
  });
}

export function renderManualMarkdown(lang = "pt") {
  const title = manualT(lang, "shFullTitle");
  const lines = [`# ${title}`, ""];
  for (const ch of MANUAL_CHAPTERS) {
    const loc = getLocalizedManualChapter(lang, ch);
    lines.push(`## ${ch.number}. ${loc.title}`);
    lines.push("");
    lines.push(`_${loc.summary}_`);
    lines.push("");
    for (const sec of loc.sections || []) {
      lines.push(`### ${sec.heading}`);
      lines.push("");
      for (const p of sec.paragraphs || []) {
        lines.push(p);
        lines.push("");
      }
      for (const b of sec.bullets || []) {
        lines.push(`- ${b}`);
      }
      if ((sec.bullets || []).length) lines.push("");
    }
  }
  return lines.join("\n");
}
