// @ts-check
/**
 * jazzRepertoire.js — Repertório de Standards de Jazz & Estudos Idiomáticos no Oud (v5.5.0)
 * Ordenável por nível de dificuldade (1..4), Groove/Iqa' e estilo, com Risha (↓/↑),
 * cifras harmônicas por seção e compatibilidade direta com computeDulabTimeline / Pauta + Oud-Tab.
 */

export const JAZZ_REPERTOIRE_PIECES = Object.freeze([
  Object.freeze({
    id: "jazz_st_james_infirmary",
    difficulty: 1,
    difficultyKey: "foundation",
    formKey: "blues",
    mode: "SCALE",
    scaleId: "scale_aeolian",
    entityId: "scale_aeolian",
    maqamId: "maqam_nahawand",
    rootQ: 4,
    defaultRootQ: 4,
    defaultBpm: 96,
    bpm: 96,
    iqaId: "iqa_jazz_swing",
    form: "Minor Blues (4/4)",
    chordsOverview: "Dm7 | A7 | Dm7 | Gm7 | Dm7 – Bb7 – A7 | Dm7",
    titlePt: "St. James Infirmary (Minor Blues)",
    titleEn: "St. James Infirmary (Minor Blues)",
    summaryPt: "Standard tradicional em domínio público (Minor Blues em Ré menor). Ideal para iniciar o fraseado de swing no Oud com Risha relaxada e notas-guia (b3 e b7).",
    summaryEn: "Public-domain Minor Blues standard in D minor. Ideal entry point for Jazz swing phrasing on Oud with relaxed Risha and clear guide tones (b3 and b7).",
    sections: Object.freeze([
      Object.freeze({
        id: "secA",
        labelPt: "Seção A (Tema Menor)",
        labelEn: "Section A (Minor Theme)",
        chords: "Dm7 | A7 | Dm7 | Gm7",
        modulationPt: "D Menor (Dm7 – A7 – Gm7)",
        modulationEn: "D Minor (Dm7 – A7 – Gm7)",
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 1.0, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 1.5, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 1.0, risha: "↓" },
          { relQ: 6, beats: 1.0, risha: "↓", accent: true },
          { relQ: 0, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secB",
        labelPt: "Seção B (Turnaround V7)",
        labelEn: "Section B (V7 Turnaround)",
        chords: "Dm7 – Bb7 | A7(b9) | Dm7",
        modulationPt: "Resolução Bb7 → A7 → Dm7",
        modulationEn: "Resolution Bb7 → A7 → Dm7",
        steps: [
          { relQ: 20, beats: 1.0, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 1.0, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 2, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secC",
        labelPt: "Seção C (Variação Blues)",
        labelEn: "Section C (Blues Variation)",
        chords: "Dm7 | Gm7 | Bb7 – A7 | Dm7",
        modulationPt: "Cor Blues (b5 de passagem)",
        modulationEn: "Blues Color (passing b5)",
        steps: [
          { relQ: 0, beats: 0.5, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 12, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 12, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 1.0, risha: "↓", accent: true },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),

  Object.freeze({
    id: "jazz_dorian_so_what_study",
    difficulty: 1,
    difficultyKey: "foundation",
    formKey: "modal",
    mode: "SCALE",
    scaleId: "scale_dorian",
    entityId: "scale_dorian",
    maqamId: "maqam_nahawand",
    rootQ: 4,
    defaultRootQ: 4,
    defaultBpm: 116,
    bpm: 116,
    iqaId: "iqa_jazz_swing",
    form: "Modal AABA (4/4)",
    chordsOverview: "A: Dm7 (D Dórico) | B: Ebm7 (Eb Dórico) | A: Dm7",
    titlePt: "Estudo Modal Dórico (Forma So What)",
    titleEn: "Dorian Modal Study (So What Form)",
    summaryPt: "Estudo idiomático sobre a forma modal AABA (Dm7 → Ebm7 → Dm7), destacando a 6ª maior natural (B) e o deslocamento paralelo de meio-tom na ponte B.",
    summaryEn: "Idiomatic study over the classic AABA modal form (Dm7 → Ebm7 → Dm7), highlighting the natural 6th (B) and half-step parallel shift on the B bridge.",
    sections: Object.freeze([
      Object.freeze({
        id: "secA",
        labelPt: "Seção A (D Dórico)",
        labelEn: "Section A (D Dorian)",
        chords: "Dm7 (8 comp.)",
        modulationPt: "D Dórico · 6ª natural (B)",
        modulationEn: "D Dorian · natural 6th (B)",
        steps: [
          { relQ: 0, beats: 0.5, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 18, beats: 1.0, risha: "↓", accent: true },
          { relQ: 20, beats: 0.5, risha: "↑" },
          { relQ: 18, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secB",
        labelPt: "Ponte B (+1 Semitom · Eb Dórico)",
        labelEn: "Bridge B (+1 Semitone · Eb Dorian)",
        chords: "Ebm7 (8 comp.)",
        modulationPt: "Deslocamento paralelo para Eb Dórico",
        modulationEn: "Parallel half-step shift to Eb Dorian",
        steps: [
          { relQ: 2, beats: 0.5, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 8, beats: 0.5, risha: "↓" },
          { relQ: 12, beats: 0.5, risha: "↑" },
          { relQ: 16, beats: 1.0, risha: "↓", accent: true },
          { relQ: 20, beats: 1.0, risha: "↓", accent: true },
          { relQ: 22, beats: 0.5, risha: "↑" },
          { relQ: 20, beats: 0.5, risha: "↓" },
          { relQ: 16, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secA2",
        labelPt: "Retorno A (Cadência Dórica)",
        labelEn: "Return A (Dorian Cadence)",
        chords: "Dm7 | Em7/D | Dm7",
        modulationPt: "Retorno ao centro D Dórico",
        modulationEn: "Return to D Dorian center",
        steps: [
          { relQ: 20, beats: 0.5, risha: "↓", accent: true },
          { relQ: 18, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 4, beats: 0.5, risha: "↓" },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),

  Object.freeze({
    id: "jazz_greensleeves_waltz",
    difficulty: 2,
    difficultyKey: "intermediate",
    formKey: "waltz",
    mode: "SCALE",
    scaleId: "scale_dorian",
    entityId: "scale_dorian",
    maqamId: "maqam_nahawand",
    rootQ: 4,
    defaultRootQ: 4,
    defaultBpm: 108,
    bpm: 108,
    iqaId: "iqa_waltz_34",
    form: "Jazz Waltz (3/4)",
    chordsOverview: "Dm7 | Cmaj7 | Dm7 – Am7 | Cmaj7 – A7 | Dm7",
    titlePt: "Greensleeves (Jazz Waltz 3/4)",
    titleEn: "Greensleeves (3/4 Jazz Waltz)",
    summaryPt: "Melodia renascentista em domínio público relida como Jazz Waltz 3/4 modal (D Dórico), explorando a condução lírica em compasso ternário e Risha leve.",
    summaryEn: "Public-domain Renaissance melody reimagined as a 3/4 modal Jazz Waltz (D Dorian), emphasizing lyrical ternary phrasing and light Risha articulation.",
    sections: Object.freeze([
      Object.freeze({
        id: "secA",
        labelPt: "Seção A (Tema em 3/4)",
        labelEn: "Section A (3/4 Theme)",
        chords: "Dm7 | Cmaj7 | Dm7 | A7",
        modulationPt: "D Dórico · Valsa 3/4",
        modulationEn: "D Dorian · 3/4 Waltz",
        steps: [
          { relQ: 0, beats: 1.0, risha: "↓", accent: true },
          { relQ: 6, beats: 1.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.5, risha: "↓", accent: true },
          { relQ: 18, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.0, risha: "↓" },
          { relQ: 10, beats: 1.5, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 1.0, risha: "↓" },
          { relQ: 6, beats: 1.5, risha: "↓", accent: true },
          { relQ: 4, beats: 1.5, risha: "↓" }
        ]
      }),
      Object.freeze({
        id: "secB",
        labelPt: "Seção B (Refrão Agudo)",
        labelEn: "Section B (Upper Refrain)",
        chords: "Fmaj7 | Cmaj7 | Dm7 | A7 | Dm7",
        modulationPt: "Iluminação no relativo F Maior",
        modulationEn: "Illumination on relative F Major",
        steps: [
          { relQ: 20, beats: 1.5, risha: "↓", accent: true },
          { relQ: 18, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.0, risha: "↓" },
          { relQ: 10, beats: 1.5, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 1.0, risha: "↓" },
          { relQ: 6, beats: 1.0, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 0.5, risha: "↓" },
          { relQ: -2, beats: 1.0, risha: "↓" },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),

  Object.freeze({
    id: "jazz_autumn_cadence",
    difficulty: 2,
    difficultyKey: "intermediate",
    formKey: "swing",
    mode: "SCALE",
    scaleId: "scale_aeolian",
    entityId: "scale_aeolian",
    maqamId: "maqam_nahawand",
    rootQ: 4,
    defaultRootQ: 4,
    defaultBpm: 122,
    bpm: 122,
    iqaId: "iqa_jazz_swing",
    form: "Standard AABC (4/4)",
    chordsOverview: "Gm7 – C7 – Fmaj7 – Bbmaj7 | Em7b5 – A7(b9) – Dm7",
    titlePt: "Cadência de Outono (ii–V–I Menor)",
    titleEn: "Autumn Cadence (Minor ii–V–I)",
    summaryPt: "Estudo idiomático sobre o ciclo diatônico de quintas (ii–V–I Maior seguido de ii–V–i Menor), treinando notas-guia (3ª → 7ª) com Risha alternada em swing.",
    summaryEn: "Idiomatic study over the classic cycle of fifths (Major ii–V–I into Minor ii–V–i), training 3rd-to-7th guide-tone voice leading with alternating swing Risha.",
    sections: Object.freeze([
      Object.freeze({
        id: "secA",
        labelPt: "Seção A (Ciclo Maior · Gm7–C7–Fmaj7)",
        labelEn: "Section A (Major Cycle · Gm7–C7–Fmaj7)",
        chords: "Gm7 | C7 | Fmaj7 | Bbmaj7",
        modulationPt: "Notas-guia Bb → A → G → F",
        modulationEn: "Guide tones Bb → A → G → F",
        steps: [
          { relQ: 6, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 16, beats: 1.5, risha: "↓", accent: true },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 1.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secB",
        labelPt: "Seção B (ii–V–i Menor · Em7b5–A7–Dm7)",
        labelEn: "Section B (Minor ii–V–i · Em7b5–A7–Dm7)",
        chords: "Em7b5 | A7(b9) | Dm7",
        modulationPt: "Sensível C# (7) resolvendo em D",
        modulationEn: "Leading tone C# (7) resolving to D",
        steps: [
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: -2, beats: 1.0, risha: "↓", accent: true },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secC",
        labelPt: "Seção C (Ponte Cromática)",
        labelEn: "Section C (Chromatic Bridge)",
        chords: "Em7b5 – A7 | Dm7 – Db7 | Cm7 – B7 | Bbmaj7 – A7 | Dm7",
        modulationPt: "Descida cromática para o Qarar D",
        modulationEn: "Chromatic descent to Qarar D",
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 12, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 8, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 1.0, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↓" },
          { relQ: -2, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),

  Object.freeze({
    id: "jazz_blue_bossa_study",
    difficulty: 2,
    difficultyKey: "intermediate",
    formKey: "bossa",
    mode: "SCALE",
    scaleId: "scale_aeolian",
    entityId: "scale_aeolian",
    maqamId: "maqam_nahawand",
    rootQ: 0,
    defaultRootQ: 0,
    defaultBpm: 118,
    bpm: 118,
    iqaId: "iqa_bossa_nova",
    form: "Bossa Standard (4/4)",
    chordsOverview: "Cm7 | Fm7 | Dm7b5 – G7(b9) | Ebm7 – Ab7 – Dbmaj7 | Dm7b5 – G7 – Cm7",
    titlePt: "Estudo Blue Bossa (Cm ↔ Db Maior)",
    titleEn: "Blue Bossa Study (Cm ↔ Db Major)",
    summaryPt: "Estudo de 16 compassos em Bossa Nova (Cm7 → Fm7 → modulação para Db Maior → retorno G7b9), perfeito para fraseado sincopado e toque quente perto da roseta.",
    summaryEn: "16-bar Bossa Nova study (Cm7 → Fm7 → Db Major modulation → G7b9 return), ideal for syncopated phrasing and warm plucking near the Oud rosette.",
    sections: Object.freeze([
      Object.freeze({
        id: "secA",
        labelPt: "Seção A (Tema Bossa em Cm7)",
        labelEn: "Section A (Bossa Theme in Cm7)",
        chords: "Cm7 | Fm7 | Dm7b5 | G7(b9) | Cm7",
        modulationPt: "C Menor · Clave Bossa 4/4",
        modulationEn: "C Minor · 4/4 Bossa Clave",
        steps: [
          { relQ: 14, beats: 1.0, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 1.0, risha: "↓", accent: true },
          { relQ: 0, beats: 1.0, risha: "↓" },
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 16, beats: 1.0, risha: "↓", accent: true },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secB",
        labelPt: "Seção B (Modulação Db Maior)",
        labelEn: "Section B (Db Major Modulation)",
        chords: "Ebm7 | Ab7 | Dbmaj7",
        modulationPt: "ii–V–I em Db Maior (cor brilhante)",
        modulationEn: "ii–V–I in Db Major (bright color)",
        steps: [
          { relQ: 16, beats: 0.5, risha: "↓", accent: true },
          { relQ: 20, beats: 0.5, risha: "↑" },
          { relQ: 18, beats: 0.5, risha: "↓" },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 12, beats: 1.0, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 2, beats: 2.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secC",
        labelPt: "Seção C (Retorno G7b9 → Cm7)",
        labelEn: "Section C (G7b9 → Cm7 Return)",
        chords: "Dm7b5 | G7(b9) | Cm7",
        modulationPt: "G7(b9) (cor Hijaz) resolvendo em C",
        modulationEn: "G7(b9) (Hijaz color) resolving to C",
        steps: [
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 16, beats: 0.5, risha: "↓" },
          { relQ: 22, beats: 0.5, risha: "↑", accent: true },
          { relQ: 16, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),

  Object.freeze({
    id: "jazz_dark_eyes_gypsy",
    difficulty: 3,
    difficultyKey: "advanced",
    formKey: "swing",
    mode: "SCALE",
    scaleId: "scale_harmonic_minor",
    entityId: "scale_harmonic_minor",
    maqamId: "maqam_nahawand",
    rootQ: 4,
    defaultRootQ: 4,
    defaultBpm: 132,
    bpm: 132,
    iqaId: "iqa_jazz_swing",
    form: "Gypsy Swing (4/4)",
    chordsOverview: "A7 | Dm6 | A7 | Dm6 | Gm6 | Dm6 | A7(b9) | Dm6",
    titlePt: "Dark Eyes / Ochi Chernye (Gypsy Jazz)",
    titleEn: "Dark Eyes / Ochi Chernye (Gypsy Jazz)",
    summaryPt: "Standard em domínio público célebre no Gypsy Jazz (Menor Harmônica em Ré). Ponte direta entre a sensível A7(b9), arpejos diminutos e a palhetada virtuosística da Risha.",
    summaryEn: "Public-domain Gypsy Jazz staple (D Harmonic Minor). Directly bridges A7(b9) leading-tone tension, diminished arpeggios, and agile Risha picking.",
    sections: Object.freeze([
      Object.freeze({
        id: "secA",
        labelPt: "Seção A (Tema A7 → Dm6)",
        labelEn: "Section A (A7 → Dm6 Theme)",
        chords: "A7 | Dm6 | A7 | Dm6",
        modulationPt: "D Menor Harmônica · V7 → i",
        modulationEn: "D Harmonic Minor · V7 → i",
        steps: [
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 22, beats: 1.5, risha: "↓", accent: true },
          { relQ: 24, beats: 0.5, risha: "↑" },
          { relQ: 22, beats: 0.5, risha: "↓" },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secB",
        labelPt: "Seção B (Subdominante Gm6)",
        labelEn: "Section B (Gm6 Subdominant)",
        chords: "D7(b9) | Gm6 | Dm6 | A7",
        modulationPt: "Arpejo Gm6 & salto b6–7",
        modulationEn: "Gm6 arpeggio & b6–7 leap",
        steps: [
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 20, beats: 0.5, risha: "↓" },
          { relQ: 24, beats: 1.0, risha: "↓", accent: true },
          { relQ: 22, beats: 0.5, risha: "↑" },
          { relQ: 16, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secC",
        labelPt: "Seção C (Corrida Diminuta)",
        labelEn: "Section C (Diminished Run)",
        chords: "C#dim7 | A7(b9) | Dm6",
        modulationPt: "C#dim7 (arpejo simétrico) → Dm6",
        modulationEn: "C#dim7 (symmetric arpeggio) → Dm6",
        steps: [
          { relQ: 22, beats: 0.5, risha: "↓", accent: true },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓", accent: true },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 16, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓" },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),

  Object.freeze({
    id: "jazz_footprints_68_study",
    difficulty: 3,
    difficultyKey: "advanced",
    formKey: "modal",
    mode: "SCALE",
    scaleId: "scale_blues",
    entityId: "scale_blues",
    maqamId: "maqam_nahawand",
    rootQ: 0,
    defaultRootQ: 0,
    defaultBpm: 126,
    bpm: 126,
    iqaId: "iqa_chaabi_68",
    form: "6/8 Minor Blues",
    chordsOverview: "Cm7 | Fm7 | F#m7b5 – F7(#11) – E7(alt) – A7(alt) | Cm7",
    titlePt: "Passos em 6/8 (Minor Blues Modal)",
    titleEn: "Footsteps in 6/8 (Modal Minor Blues)",
    summaryPt: "Estudo em 6/8 afro-jazz/magrebino sobre blues menor modal em Dó: funde o ostinato ternário 6/8, a escala Blues (b5) e o turnaround alterado antes da tônica.",
    summaryEn: "6/8 Afro-Jazz / Maghrebi modal minor blues study in C: blends a ternary 6/8 ostinato, Blues scale (b5), and an altered turnaround back to tonic.",
    sections: Object.freeze([
      Object.freeze({
        id: "secA",
        labelPt: "Seção A (Ostinato 6/8 em Cm7)",
        labelEn: "Section A (6/8 Ostinato in Cm7)",
        chords: "Cm7 (4 comp.) | Fm7 (2 comp.) | Cm7 (2 comp.)",
        modulationPt: "C Blues / Dórico · Pulso 6/8",
        modulationEn: "C Blues / Dorian · 6/8 Pulse",
        steps: [
          { relQ: 0, beats: 1.0, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 1.0, risha: "↓", accent: true },
          { relQ: 12, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.5, risha: "↓", accent: true },
          { relQ: 20, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.0, risha: "↓" },
          { relQ: 10, beats: 1.0, risha: "↓" },
          { relQ: 6, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secB",
        labelPt: "Seção B (Turnaround Alterado)",
        labelEn: "Section B (Altered Turnaround)",
        chords: "F#m7b5 – F7(#11) | E7(alt) – A7(alt) | Cm7",
        modulationPt: "Cromatismo de trítono → Cm7",
        modulationEn: "Tritone chromaticism → Cm7",
        steps: [
          { relQ: 12, beats: 1.0, risha: "↓", accent: true },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 1.0, risha: "↓", accent: true },
          { relQ: 8, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 1.0, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  }),

  Object.freeze({
    id: "jazz_oud_bebop_changes",
    difficulty: 4,
    difficultyKey: "mastery",
    formKey: "swing",
    mode: "SCALE",
    scaleId: "scale_melodic_minor",
    entityId: "scale_melodic_minor",
    maqamId: "maqam_nahawand",
    rootQ: 0,
    defaultRootQ: 0,
    defaultBpm: 138,
    bpm: 138,
    iqaId: "iqa_jazz_swing",
    form: "Bebop / Rhythm Changes (4/4)",
    chordsOverview: "CmMaj7 – Am7b5 – Dm7 – G7(alt) | E7 – A7 – D7 – G7 | CmMaj7",
    titlePt: "Oud Trio Bebop Changes (Menor Melódica)",
    titleEn: "Oud Trio Bebop Changes (Melodic Minor)",
    summaryPt: "Estudo de nível mestre na estética de Oud Trio contemporâneo: linhas bebop em colcheias com Risha alternada ↓/↑, Menor Melódica e ponte em ciclo de dominantes.",
    summaryEn: "Mastery-level contemporary Oud Trio study: crisp eighth-note bebop lines with alternating ↓/↑ Risha, Melodic Minor color, and a dominant-cycle bridge.",
    sections: Object.freeze([
      Object.freeze({
        id: "secA",
        labelPt: "Seção A (Turnaround I–vi–ii–V)",
        labelEn: "Section A (I–vi–ii–V Turnaround)",
        chords: "CmMaj7 – Am7b5 | Dm7 – G7(alt) | CmMaj7",
        modulationPt: "C Menor Melódica (6ª e 7ª maiores)",
        modulationEn: "C Melodic Minor (natural 6th & 7th)",
        steps: [
          { relQ: 0, beats: 0.5, risha: "↓", accent: true },
          { relQ: 4, beats: 0.5, risha: "↑" },
          { relQ: 6, beats: 0.5, risha: "↓" },
          { relQ: 10, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 18, beats: 0.5, risha: "↑" },
          { relQ: 22, beats: 0.5, risha: "↓" },
          { relQ: 24, beats: 0.5, risha: "↑", accent: true },
          { relQ: 22, beats: 0.5, risha: "↓" },
          { relQ: 18, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 1.0, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secB",
        labelPt: "Ponte B (Ciclo de Dominantes)",
        labelEn: "Bridge B (Dominant Cycle)",
        chords: "E7 | A7 | D7 | G7(alt)",
        modulationPt: "E7 → A7 → D7 → G7 (Rhythm Bridge)",
        modulationEn: "E7 → A7 → D7 → G7 (Rhythm Bridge)",
        steps: [
          { relQ: 8, beats: 0.5, risha: "↓", accent: true },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 18, beats: 0.5, risha: "↓" },
          { relQ: 22, beats: 0.5, risha: "↑", accent: true },
          { relQ: 20, beats: 0.5, risha: "↓" },
          { relQ: 18, beats: 0.5, risha: "↑" },
          { relQ: 14, beats: 0.5, risha: "↓", accent: true },
          { relQ: 12, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 1.5, risha: "↓", accent: true }
        ]
      }),
      Object.freeze({
        id: "secC",
        labelPt: "Seção C (Coda Oud Trio)",
        labelEn: "Section C (Oud Trio Coda)",
        chords: "Dm7b5 – G7(alt) | CmMaj7(9)",
        modulationPt: "Fechamento com 9ª e 7ª maior",
        modulationEn: "Closing on 9th & major 7th",
        steps: [
          { relQ: 24, beats: 0.5, risha: "↓", accent: true },
          { relQ: 22, beats: 0.5, risha: "↑" },
          { relQ: 18, beats: 0.5, risha: "↓" },
          { relQ: 14, beats: 0.5, risha: "↑" },
          { relQ: 10, beats: 0.5, risha: "↓", accent: true },
          { relQ: 6, beats: 0.5, risha: "↑" },
          { relQ: 4, beats: 0.5, risha: "↓" },
          { relQ: 22, beats: 0.5, risha: "↑" },
          { relQ: 0, beats: 2.0, risha: "↓", accent: true }
        ]
      })
    ]),
    steps: []
  })
]);

export function getJazzPieceList() {
  return JAZZ_REPERTOIRE_PIECES;
}

export function getJazzPieceById(id) {
  return JAZZ_REPERTOIRE_PIECES.find((p) => p.id === id) || JAZZ_REPERTOIRE_PIECES[0];
}

function normalizeJazzSteps(steps, sectionMeta = null) {
  if (!Array.isArray(steps)) return [];
  return steps.map((s) => {
    const rawQ = Number(s?.relQ ?? s?.interval_q ?? s?.q ?? 0);
    const q = Number.isFinite(rawQ) ? rawQ : 0;
    return {
      ...s,
      relQ: q,
      interval_q: q,
      beats: Number.isFinite(Number(s?.beats)) ? Number(s.beats) : 1,
      risha: s?.risha === "↑" ? "↑" : "↓",
      accent: Boolean(s?.accent),
      sectionId: sectionMeta?.id || "",
      sectionLabelPt: sectionMeta?.labelPt || "",
      sectionLabelEn: sectionMeta?.labelEn || ""
    };
  });
}

/**
 * Monta todas as seções do standard de jazz em sequência integral.
 * @param {any} piece
 */
export function buildFullJazzPieceSteps(piece) {
  const base = piece || JAZZ_REPERTOIRE_PIECES[0];
  const sections = Array.isArray(base.sections) ? base.sections : [];
  if (!sections.length) return normalizeJazzSteps(base.steps || []);
  const out = [];
  for (const sec of sections) {
    out.push(...normalizeJazzSteps(sec.steps, sec));
  }
  return out;
}

/**
 * Converte um standard de jazz e seção ("ALL" | "secA" | "secB" | ...) em objeto compatível
 * com computeDulabTimeline, onApplyDulabContext, Pauta + Oud-Tab, .mid e .musicxml.
 * @param {any} piece
 * @param {string} [sectionId="ALL"]
 */
export function buildJazzPieceSectionDulab(piece, sectionId = "ALL") {
  const base = piece || JAZZ_REPERTOIRE_PIECES[0];
  const sec = sectionId && sectionId !== "ALL"
    ? (base.sections || []).find((s) => s.id === sectionId)
    : null;
  const resolvedSteps = sec
    ? normalizeJazzSteps(sec.steps, sec)
    : buildFullJazzPieceSteps(base);
  return {
    id: sec ? `${base.id}_${sec.id}` : base.id,
    mode: "SCALE",
    entityId: base.scaleId,
    scaleId: base.scaleId,
    maqamId: base.maqamId,
    difficulty: base.difficulty ?? 2,
    formKey: base.formKey || "swing",
    rootQ: base.rootQ ?? base.defaultRootQ ?? 0,
    defaultBpm: base.defaultBpm ?? base.bpm ?? 116,
    iqaId: sec?.iqaId || base.iqaId || "iqa_jazz_swing",
    chords: sec?.chords || base.chordsOverview || "",
    titlePt: sec ? `${base.titlePt} — ${sec.labelPt}` : `${base.titlePt} (${base.form})`,
    titleEn: sec ? `${base.titleEn} — ${sec.labelEn}` : `${base.titleEn} (${base.form})`,
    modulationPt: sec?.modulationPt || base.chordsOverview || base.form,
    modulationEn: sec?.modulationEn || base.chordsOverview || base.form,
    summaryPt: base.summaryPt,
    summaryEn: base.summaryEn,
    steps: resolvedSteps
  };
}
