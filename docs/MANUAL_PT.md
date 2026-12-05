# App Oud Visualizer — Manual Completo do Usuário (v5.1.0)

## 1. Primeiros Passos (Desktop, iPhone & PWA)

_Visão geral da interface, Barra de Comando, Tab Bar mobile e instalação 100% offline._

### Estrutura da Tela Principal

O Oud Visualizer abre por padrão no Modo Livre (espelho cromático 24-TET clicável) para que você possa tocar notas imediatamente sem sobrecarga visual. Assim que você escolhe um Maqam, Jins, Escala, Acorde ou Lição do Guia, o aplicativo sai automaticamente do Modo Livre para a visualização por Posição.

Acima do braço fica a Barra Única de Comando dividida em quatro painéis: Afinação & Nota Base (Qarar), Modalidade (Maqamat, Ajnas, Modos, Acordes e Cadências), Espelho & Guias e Ritmo & Som.

- Desktop: use a Barra de Comando no topo, a Barra de Clareza acima do braço e o Deck inferior (Sobre a Escala, Radar de Modulação e Guia de Estudos).
- Celular (iPhone / Android): use a Tab Bar fixa inferior de 5 ações (Tocar, Drone, Afinar, Ferramentas e Estudo) e arraste os Bottom Sheets para baixo para fechá-los.
- Instalação Offline (PWA): no Safari (iOS) toque em Compartilhar -> Adicionar à Tela de Início; no Chrome/Edge clique no ícone de instalação na barra de endereço.

## 2. Lendo o Braço do Oud 24-TET

_Hierarquia visual em 3 camadas, quartos de tom, posições I/II/III, pivôs e acessibilidade para daltonismo._

### Hierarquia Visual e Quartos de Tom

Cada nota (joia) no braço segue uma hierarquia em três camadas: Tier 1 destaca a Nota Base (Qarar) com raio maior; Tier 2 realça o grau dominante (Ghammaz) e os quartos de tom característicos (como E- ou B-); Tier 3 mostra os demais graus estruturais com contorno nítido.

Os quatro modos de Clareza acima do braço permitem alternar entre Livre (24-TET cromático), Posição (região anatômica ativa com notas-fantasma de referência), 1ª Oitava (0 a 12 quartos de tom) e Espelho Todo.

- Duplo clique (ou Shift + clique) em qualquer joia define aquela altura como nova Nota Base (Qarar) e traça o caminho de 1 oitava.
- Posições I (1ª Posição), II (2ª Posição) e III (Tampo/Jawab) podem ser isoladas ou ouvidas clicando diretamente nas cápsulas acima do espelho.
- Modo Daltonismo (Menu -> Formas & Daltonismo): diferencia Nota Base (quadrado), Apoio/Ghammaz (losango), Quarto de Tom (estrela) e demais graus (círculo).
- 16 Temas Estéticos WCAG AA/AAA (8 Escuros + 8 Claros) × 16 Formas Artísticas: cada tema aplica sua própria silhueta escultórica no modo Automático ou permite combinação livre no painel Braço & Guias.
- Expressividade Fretless (Zahfa & Hazza) e Oud-Tab 24-TET: deslize sobre qualquer corda para glissando magnético (Zahfa), oscile perpendicularmente para vibrato físico LFO (Hazza) e acompanhe a tablatura Oud-Tab 24-TET sincronizada na pauta.

## 3. Afinação, Afinador 6 Ordens & Modo Linha (DI)

_As 5 afinações clássicas, afinações customizadas, Diapasão A4, Estrobo ±4¢ e interface de áudio USB._

### Afinando no Braço e no Cabeçote (Banjak)

Você pode clicar diretamente em qualquer uma das 6 cravelhas no cabeçote do Oud para ouvir a corda solta correspondente na síntese física, já calibrada pelo Diapasão Global A4 (415 a 446 Hz, com presets rápidos em 415, 432, 440 e 442 Hz).

Além das 5 afinações tradicionais (Árabe C-C, Síria/Egípcia, Turca/Bolahenk, Iraquiana/Mounir Bashir e Fá-Fá), você pode salvar quantas afinações customizadas desejar em Ferramentas -> Afinações Customizadas.

- 3 modos de escuta ao vivo (YIN 24-TET): Maqam 24-TET (valida os desvios tradicionais cents_dev), 24-TET Puro (50¢ exatos) e Afinador 6 Ordens.
- Estrobo ±4¢ e Estabilizador de Graves: filtra oscilações nos bordões graves (< 115 Hz) mantendo resposta rápida em saltos.
- Calibragem Rápida (10s): mede o ruído de fundo da sala e ajusta o Noise Gate automaticamente.
- Modo Linha (DI / USB): alterne de Mic para Linha (DI) ao usar captador piezo ou interface USB — desativa filtros de voz do navegador e permite escolher o canal (Auto, Ch 1 ou Ch 2) com medidor VU e alerta CLIP.

## 4. Maqamat, Ajnas, Sayr & Laboratório Modal

_Subida/descida, frases tradicionais de Sayr, Radar de Modulação, Comparador Diff, Construtor Jins+Jins e 53-TET._

### Explorando Famílias Modais e Intiqal

O catálogo inclui 18 Maqamat clássicos, 9 Ajnas fundamentais, 15 escalas universais, 26 acordes 24-TET e cadências Qaflat. No modo Maqam, alterne entre Subida e Descida para observar alterações clássicas (como o B- que vira Bb na descida do Rast).

A aba Radar de Modulação no Deck inferior mostra rotas tradicionais de modulação (Intiqal) a partir do Ghammaz ou de graus-pivô, permitindo ouvir uma prévia antes de modular o braço inteiro.

- Frases Sayr: ouça e visualize na pauta o desenvolvimento melódico autêntico de cada Maqam em até 3 frases progressivas.
- Comparador Visual (Diff): em Ferramentas -> Lab Modal, sobreponha dois Maqamat na mesma tônica (ex.: Rast vs. Bayati ou Kurd vs. Hijaz) para ver exatamente quais 1 ou 2 notas mudam.
- Construtor Jins + Jins: combine qualquer Jins inferior + pivô + Jins superior e salve seu Maqam customizado localmente ou na URL.
- Entonação 53-TET & Scala (.scl): selecione 24-TET Árabe, 53-TET Otomano (komas Arel-Ezgi-Uzdilek), Entonação Justa ou importe arquivos .scl personalizados.

## 5. Ritmos (Iqa'at), Drone, Mixer 4 Canais & Risha

_17 ciclos rítmicos humanizados, 4 escolas acústicas (Damasco, Cairo, Istambul e Bagdá), Ordens Duplas, Ressonância Simpática e Rash._

### Motor Rítmico Humanizado e Mixagem Acústica

Os 17 ciclos rítmicos (Maqsum, Baladi, Saidi, Malfuf, Ayyub, Sama'i Thaqil 10/8, Jurjina 10/8, Aqsaq 9/8, Chiftetelli, Wahda, Baião, Swing 4/4, Bossa Nova 4/4 e outros) usam agendamento lookahead ancorado no relógio de áudio com humanização sutil de tempo e dinâmica para soar orgânicos sem perder precisão.

O painel Ritmo & Som abriga o Mixer de 4 canais independentes — Oud, Drone, Ritmo e Sala — além do Tap Tempo e Diapasão A4. No painel Braço & Guias, o Seletor de Timbre Acústico alterna entre 4 escolas reais: Damasco (Sírio), Cairo (Egípcio), Istambul (Turco) e Bagdá (Iraquiano · Ponte Flutuante), com Ordens Duplas físicas, Ressonância Simpática de cordas soltas e trêmolo Rash.

- Dinâmica de Risha: a síntese física diferencia golpes para baixo (Sadda ↓, mais encorpados) de golpes para cima (Radda ↑, mais brilhantes e leves).
- Count-in & Speed Trainer: ative contagem prévia antes de loops de Dulab, Motivos ou Treino de Risha, e configure aceleração progressiva automática (+BPM a cada ciclo).
- Tecla Esc (Panic): interrompe instantaneamente qualquer escala, acorde, ritmo, drone ou exercício em andamento.

## 6. Ferramentas do Estúdio & Exportações

_Repertório Clássico & Jazz, Coach de Taqsim, Setlists/.oudpack, Melógrafo com Replay, Pedal Hands-Free e exportação/importação MusicXML._

### Repertório, Criação e Análise Acústica

Todas as ferramentas avançadas ficam reunidas em Ferramentas (na barra do palco ou na Tab Bar mobile), mantendo o espaço principal limpo enquanto oferecem recursos completos de estúdio.

No Melógrafo (Gráfico de Afinação), clicar em Gravar Raio-X já aciona automaticamente o microfone/DI caso esteja desligado, registrando a curva contínua de cents e o mapa de calor do seu Taqsim.

- Repertório Clássico & Jazz Standards: estude 10 Dulabs, 9 peças clássicas integrais (Longa, Sama'i e Bashraf com Khana 1–4 + Taslim) e 8 Jazz Standards com cifras, palhetada Risha ↓/↑ e filtros por dificuldade ou Iqa', ou grave seus próprios motivos no braço.
- Dicionário & Construtor de Acordes: explore 26 acordes 24-TET (incluindo tríades neutras e quartais), monte voicings customizados e descubra Maqamat compatíveis.
- Treinador Auditivo (Ear Trainer): reconheça terças (b3 / 3- / 3), microtons e Ajnas clicando nos botões ou respondendo diretamente no Oud físico via YIN.
- Coach de Taqsim, Setlist de Palco & Pacotes .oudpack: improvise com o Coach de Arco em 4 atos (Istihlal → Intiqal → Dhirwa → Qafla), organize shows no Setlist com HUD no Modo Zen e compartilhe coleções em pacotes .oudpack.
- Exportação & Importação Profissional: Pranchas PNG 2x/SVG, MIDI 24-TET (.mid), importação e exportação MusicXML 24-TET (.musicxml com <alter> ±0.5), Replay de áudio no Melógrafo (CSV/JSON), Pedal Hands-Free (Web MIDI / Bluetooth) e Backup (.json).

## 7. Guia de Estudos, Professores & Sala de Aula

_72 lições em 24 capítulos nos 6 idiomas, Tutor Ativo, Trava de Afinação, Links de Tarefa e Relatório PDF do aluno._

### Trilha Pedagógica e Fluxo Professor <-> Aluno

O Guia de Estudos organiza 72 lições e 72 dossiês teóricos nos 6 idiomas (PT, EN, ES, FR, AR e TR) em 24 capítulos (da Base até Mestre e Mundo & Fusão). Cada lição possui 3 sub-abas: Lição (dossiê teórico e aplicação direta), Praticar (Treino de Risha, Call & Response em 3 velocidades e Checkpoints YIN) e Meu Progresso (estágio de domínio, gráfico de evolução em cents, anotações e backup).

Ative a Trava de Afinação Física no cabeçalho da lição sempre que quiser aplicar escalas e ritmos de qualquer capítulo sem alterar a afinação real em que seu Oud físico está afinado hoje.

- Criar Tarefa (Professor): no Menu (⋯), monte um link contendo lição, escala, ritmo, BPM alvo e recado da semana; ao abrir, o aluno recebe tudo configurado e um banner com as orientações.
- Relatório de Estudo (PDF): na aba Meu Progresso, o aluno gera um relatório imprimível com lições concluídas, estágios de domínio, precisão média em cents e anotações pessoais para enviar antes da aula.
- Revisão Espaçada: o app sugere automaticamente lições que merecem revisão com base no intervalo desde a última prática e na precisão registrada.

## 8. Atalhos de Teclado & Solução de Problemas

_Comandos rápidos, áudio no iOS/Bluetooth, permissões de microfone, atualização PWA e restauração de backup._

### Atalhos Essenciais e Diagnóstico Rápido

A Paleta de Comandos (⌘K / Ctrl+K ou /) permite buscar instantaneamente qualquer Maqam, Jins, Acorde, Lição, Termo do Glossário ou Ação do Estúdio sem tirar as mãos do teclado.

- Atalhos principais: ⌘K ou / (Busca Rápida), ? (Guia de Atalhos), F (Modo Imersivo / Zen), Esc (Panic — parar todo áudio e fechar modais) e Pedal Hands-Free (PageDown/PageUp Bluetooth ou Web MIDI).
- Sem som no iPhone / iPad: verifique a chave física de modo silencioso na lateral, toque em Menu -> Reativar Áudio e evite alternar fones Bluetooth durante a reprodução (o watchdog interno tenta recuperar automaticamente).
- Microfone não capta o Oud: confirme a permissão do navegador para o site, execute a Calibragem de 10s e, se estiver usando cabo/interface, mude o seletor de Mic para Linha (DI).
- Nova versão ou cache preso: ao surgir o aviso de atualização do PWA, toque em Atualizar agora; se necessário, use Menu -> Diagnóstico do Estúdio para inspecionar o Service Worker e o armazenamento local.
- Proteção do progresso: salve periodicamente um Backup (.json) em Guia de Estudos -> Meu Progresso antes de limpar dados do navegador ou trocar de dispositivo.
