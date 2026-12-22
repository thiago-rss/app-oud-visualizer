# Sayr Audio Labs · Oud Visualizer — v5.14.0

- **Expansão Curricular & Repertório Clássico/Jazz (v5.8.0):** **24 capítulos, 72 lições e 72 dossiês teóricos** nos 6 idiomas; **10 Dulabs**, **9 peças clássicas integrais** (*Longa, Sama'i e Bashraf* com *Khana 1–4 + Taslim* e *Risha* `↓`/`↑`) e **8 Jazz Standards / Estudos** com cifras, *grooves* (*Swing 4/4* e *Bossa Nova 4/4*) e filtros por dificuldade, *Iqa'* e forma.
- **Taqsim & Setlist (v5.8.0):** Coach de Arco de Taqsim ao vivo em 4 atos (*Istihlal → Intiqal → Dhirwa → Qafla*) com leitura híbrida (Mic/DI 24-TET + braço virtual), Setlist de Palco com HUD no *Zen Stage*, alerta de troca física de afinação, suporte a pedal Bluetooth (`PageDown`/`PageUp`) e pacotes portáteis `.oudpack` (`oudpack/v1`) com pré-visualização e merge seguro.

**Estúdio interativo microtonal (24-TET / 53-TET) para Oud** desenvolvido pela **Sayr Audio Labs** — combinando luthieria autêntica em SVG, modelagem física Karplus-Strong, *Zahfa* (glissando) e *Hazza* (vibrato) contínuos, Melógrafo Guiado com trilho do *Sayr*, detector de afinação YIN em tempo real, pauta musical 24-TET, 17 ritmos *Iqa'at*, 4 escolas acústicas reais, 16 Temas × 16 Formas Artísticas e um currículo progressivo de **27 capítulos e 82 lições** em **6 idiomas**.

**Acesso online (GitHub Pages):** https://thiago-rss.github.io/app-oud-visualizer/

> **Nota de marca:** Originalmente publicado como `App-Oud-Visualizer`, o aplicativo agora integra o ecossistema **Sayr Audio Labs** sob o nome de produto **Oud Visualizer**, preservando total compatibilidade de links e histórico do repositório.

---

## Destaques da Versão v5.14.0

### 1. Motor Expressivo Fretless: *Zahfa* Magnético & *Hazza* Físico
- **Glissando contínuo (*Zahfa*) com atração modal suave (`applyZahfaMagneticSnap`):** deslize diretamente sobre qualquer corda no braço SVG com curva *smoothstep* opcional (`±21¢`) que puxa delicadamente para os graus do *Maqam* ativo — alternável no menu *Braço & Guias* ou na paleta `⌘K`.
- **Vibrato físico (*Hazza*) via LFO:** oscilar perpendicularmente à corda modula `stringSrc.detune` em tempo real (`0` a `±28¢`, `5.0–6.6 Hz`) e renderiza uma onda senoidal vibrante sobre a corda ativa.
- **Sincronia ao vivo com Pauta e Melógrafo:** o Compasso Inspetor da partitura (`#oud-staff`) e o Melógrafo acompanham nota, oitava, nome árabe, desvio em cents, encaixe modal e profundidade do *Hazza* em tempo real.

### 2. 4 Escolas Acústicas Reais & 16 Temas × 16 Formas Artísticas
- **Cabeçote (*Banjak*) e Cravelhas (*Mafatih*) exclusivos por escola (`js/ui/pegboxRenderer.js`):**
  - **Damasco:** *Banjak* em lira levantina com filetes pontilhados de madrepérola (*Sadaf*), medalhão octagrama e cravelhas em tulipa trilobada.
  - **Cairo:** *Banjak* imperial em cálice amplo com duplo filete dourado, roseta solar e cravelhas barrocas em pétala.
  - **Istambul:** *Banjak* otomano esguio com filete contínuo em marfim, medalhão losangular e cravelhas afiladas em ébano.
- **Braço Físico (Cônico) opcional** (estreito na pestana, abrindo em leque até o tampo) e modularização dedicada em `js/ui/pegboxRenderer.js` e `js/ui/zahfaController.js`.

### 3. Melógrafo Guiado: Trilho do *Sayr* & Diagnóstico por Grau / *Jins*
- **Trilho fantasma (*Ghost Track*):** projeta a silhueta do *Sayr* ou da escala/Jins ativo sobre o Melógrafo (`js/ui/melographView.js`) com faixa de tolerância `±8¢`, servindo de referência visual tanto para microfone (YIN) quanto para *Zahfa*.
- **Diagnóstico automático:** calcula a precisão média em `|¢|` separando **Microtons**, **Jins Base** e **Jins Superior**, aponta tendência (*alta*, *baixa* ou *cravada*) por grau e exporta o relatório completo em **`.csv`** e **`.json`**.

### 4. Experiência Global em 6 Idiomas (com Suporte RTL Seguro)
- Interface completa com **100% de paridade nas 166 chaves UI** em **Português (`pt`)**, **Inglês (`en`)**, **Espanhol (`es`)**, **Francês (`fr`)**, **Árabe (`ar`)** e **Turco (`tr`)** (`js/core/i18n.js` + `js/core/i18nLocales.js`).
- **Blindagem RTL para Árabe:** textos, painéis e menus fluem da direita para a esquerda (`dir="rtl"`), mantendo eixos musicais, braço SVG, pauta, melógrafo e sinais de cents (`+`/`-`) orientados com precisão técnica (`direction: ltr`).
- **Links compartilháveis curtos e limpos:** a barra de endereços permanece limpa durante o estudo e links de compartilhamento usam estado compacto opaco (`#s=...`).

---

## Pilares do Estúdio

| Área | Recursos Principais |
| :--- | :--- |
| **Guia de Estudos & Tutor Ativo** | **27 capítulos**, **82 lições**, **82 dossiês teóricos** (incluindo Cap. 27 integrado às trilhas `.sayrpack/v3`), estudos técnicos com palhetada *Risha* (`↓`/`↑`), revisão espaçada e checkpoints acústicos ao vivo via YIN (`studyGuide.js`, `studyDossiers.js`, `studyCoachView.js`). |
| **Afinação, Microtons & Detecção YIN** | Detector em tempo real (microfone e Modo Linha DI com filtro anti-piezo e VU), afinador 6 ordens, `PitchStabilizer` com estrobo (`±4¢`), diapasão **A4 415–446 Hz**, **24-TET**, **53-TET Otomano**, **Justo/Zalzal (11/9)** e importador **Scala `.scl`**. |
| **Síntese Física, Ritmos & Mixer** | Motor Karplus-Strong com atraso fracionário e **4 escolas acústicas reais** (*Damasco, Cairo, Istambul* e *Bagdá · Ponte Flutuante*), Ordens Duplas, Ressonância Simpática, trêmolo *Rash*, **17 *Iqa'at*** com humanização sutil (`<= ±10 ms`), *Tap Tempo*, *Speed Trainer*, Drone contínuo e Mixer independente (`Oud`, `Drone`, `Iqa'`, `Room`). |
| **Teoria, Repertório & Exportação** | **18 *Maqamat***, *Ajnas*, **26 acordes 24-TET** + Construtor de Acordes, Laboratório Modal (*Diff* e *Jins + Jins*), *Dulabs*, *Sama'i* & *Longa*, exportação **MIDI 24-TET (`.mid`)**, **MusicXML (`.musicxml`)**, pranchas **PNG/SVG** e 4 pranchas imprimíveis. |
| **Ergonomia, Temas & Offline PWA** | **16 paletas WCAG AA/AAA** (8 escuras + 8 claras) × **16 Formas Artísticas** escultóricas, **76 ícones SVG autorais**, paleta de comandos `⌘K`, Manual integrado em 8 capítulos, Guardião Mobile (Wake Lock) e **PWA 100% offline** via Service Worker (`sw.js`). |

---

## Arquitetura Modular

```text
├── index.html                   # Entrada principal, CSP estrita e cabeçalho Sayr Audio Labs
├── manifest.json                # Manifesto PWA (Oud Visualizer — Sayr Audio Labs)
├── sw.js                        # Service Worker com pré-cache 100% dos assets (oud-visualizer-v5.14.0)
├── js/
│   ├── main.js                  # Orquestração de estado, áudio, controles e ciclos de renderização
│   ├── audio/                   # synthEngine.js (Karplus-Strong + Hazza LFO) & pitchEngine.js (YIN)
│   ├── core/                    # modalEngine, database, i18n, i18nLocales (6 idiomas), scalaTuning,
│   │                            # rhythmTransport, studyGuide, studyDossiers, midi/musicXml/plate exporters
│   └── ui/                      # neckRenderer, neckOverlaysRenderer, neckLivePitchOverlay, artisticFormRenderer,
│                                # staffRenderer, melographView, studyCoachView, commandPaletteView...
├── styles/                      # main.css, string-atlas-addons.css & atelier-organic.css (@layer + 16 temas + RTL)
├── docs/                        # MANUAL_PT.md & MANUAL_EN.md
└── scripts/
    ├── check.mjs                # Auditoria estática, unitária, CSP, WCAG AA, i18n (6 idiomas) e PWA
    └── smoke-browser.mjs        # Suíte E2E automatizada no Chrome Headless
```

---

## Execução Local e Validação

O projeto não depende de bundler nem de pacotes externos em runtime (HTML/CSS/ES Modules puros).

```bash
# 1. Validação estática, unitária, segurança CSP, WCAG AA, 6 idiomas e cobertura PWA
node scripts/check.mjs

# 2. Smoke Test E2E no Chrome Headless (requer Google Chrome/Chromium instalado)
node scripts/smoke-browser.mjs

# 3. Servidor local para desenvolvimento
python3 -m http.server 8000
# Acesse http://localhost:8000
```

---

## Comandos de Teste & Desenvolvimento

```bash
npm run test:quick       # Sintaxe JS + bateria focada de áudio/ciclo de vida + auditoria anti-redundância + métricas
npm run test:audio       # Testes rápidos de synthEngine.js, pitchEngine.js e mobileAudioGuard.js
npm run test:redundancy  # Varredura de funções duplicadas, listeners e wrappers
npm run test:integrity   # Suíte completa de integridade (16 seções em scripts/check.mjs)
npm run test:smoke       # Teste E2E real no Chrome Headless (Desktop, Tablet/iPad, Mobile, RTL, 16 Temas e Ciclo de Vida Áudio)
npm run test:all         # Bateria completa pré-commit (dev-audit + check.mjs + smoke-browser.mjs)
```

---

## Histórico Recente de Versões
- **`v5.14.0` (Sayr Audio Labs · Ciclo 4 ADR-003):** Expansão curricular para **27 capítulos, 82 lições e 82 dossiês teóricos** nos 6 idiomas, inaugurando o **Capítulo 27** com 4 lições práticas conectadas às trilhas `.sayrpack/v3` do ecossistema (*Posições Fechadas nas 6 Ordens*, *Dulab*, *Taqsim em 4 Atos* e *Transições em Compassos Ímpares*) e Service Worker `oud-visualizer-v5.14.0` com 121 assets pré-cacheados offline.
- **`v5.13.0` (Sayr Audio Labs):** Botão explícito **`Selecionar`** na caixa de Modalidade com saída síncrona do Modo Livre (estendida a `Qarar` e `Tradicional`); barra de escuta ao vivo travada contra *layout shift* (Anti-CLS) com **modo minimizado** mantendo o detector ativo no braço; discriminador espectral **Goertzel anti-sub-oitava** (corrige bordões como G2 5ª ordem → G3 2ª solta), filtro de transiente de ataque da *Risha*, seletor de **Bordões** e **Uníssonos (Auto/Presas)**; trava estroboscópica `±4¢` *in-situ* no braço, **rastro melódico vivo** (últimas 4 notas) e toggle dos anéis secundários nos 6 idiomas.
- **`v5.10.0` (Sayr Audio Labs):** Desacoplamento cromático definitivo (remoção de *Escola de Luthieria* como override de cor); novo **Seletor de Timbre Acústico** em `Braço & Guias` expandido para **4 escolas reais** (*Damasco/Sírio, Cairo/Egípcio, Istambul/Turco* e *Bagdá/Iraquiano · Ponte Flutuante*); e galeria expandida para **16 Temas Estéticos WCAG AA/AAA (8 Escuros + 8 Claros) × 16 Formas Artísticas** (*+Isfahan, Alepo, Chiaroscuro, Fez, Tezhip, Kufic*) nos 6 idiomas.
- **`v5.9.0` (Sayr Audio Labs):** Endurecimento integral de ciclo de vida, agendamento e estabilidade de áudio/captura (`synthEngine.js`, `pitchEngine.js`, `main.js`, `stringAtlasBridge.js`, `motifStudioView.js`), correção do *Panic Stop* do Drone e reinício atômico de BPM no *Iqa'*, consolidação de utilitários canônicos (`uiRuntime.js`) e expansão das suítes (`scripts/check.mjs` Seção 16, `scripts/smoke-browser.mjs` Etapa 7, `scripts/dev-audit.mjs` e comandos `npm run test:*`).

- **`v5.8.0` (Sayr Audio Labs):** Expansão curricular para **24 capítulos / 72 lições / 72 dossiês** nos 6 idiomas; **10 Dulabs**, **9 peças clássicas** (*Longa, Sama'i, Bashraf*) e nova aba **Jazz Standards** (8 peças c/ cifras, *Risha* `↓`/`↑`, *Swing 4/4* e *Bossa Nova 4/4*) ordenados e filtráveis por dificuldade, *Iqa'* e estilo.
- **`v5.8.0` (Sayr Audio Labs):** *Zahfa* magnético + *Hazza* via LFO com sincronia ao vivo na Pauta e Melógrafo; *Banjak* e cravelhas distintos para Damasco, Cairo e Istambul; modularização (`pegboxRenderer.js`, `zahfaController.js`); Melógrafo Guiado com trilho fantasma do *Sayr* e diagnóstico por grau/Jins; marca **Sayr Audio Labs** e suporte a **6 idiomas (`PT/EN/ES/FR/AR-RTL/TR`)**.
- **`v5.8.0`:** Manual Bilíngue integrado (8 capítulos), busca instantânea, `docs/MANUAL_PT/EN.md` e 4 pranchas imprimíveis CSP-safe.
- **`v4.9.0`:** Humanização rítmica nos *Iqa'at*, canal *Room* no Mixer, `themePickerController.js` modular e gráfico de evolução no painel de progresso.
- **`v4.0.0 – v4.8.x`:** Transporte/Mixer, Checkpoints YIN nas 63 lições, MusicXML 24-TET, 7 temas WCAG AA/AAA, 74 ícones SVG autorais, blindagem CSP/mobile e auditoria zero-emoji.
