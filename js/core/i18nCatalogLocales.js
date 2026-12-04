// @ts-check
/**
 * i18nCatalogLocales.js — Traduções do catálogo (123 entidades) e glossário (24 verbetes)
 * para Espanhol (es), Francês (fr), Árabe (ar) e Turco (tr) na Onda A.2.
 */

export const CATALOG_LOCALES = {
  "es": {
    "syrian_arabic_c_c": {
      "name": "Standard Arabic / Siria (C - F - A - d - g - c)",
      "description": "[Afinación] Four upper courses tuned in Perfect Fourths (A-d-g-c), a Mayor Third shift between F and A, and a low C bass course."
    },
    "arabic_classic_f_f": {
      "name": "Classical Arabic (F - A - d - g - c - f)",
      "description": "[Afinación] Traditional tuning featuring a high F4 first course and a low F2 sixth course."
    },
    "arabic_d_c": {
      "name": "Egipcia Arabic (D - G - A - d - g - c)",
      "description": "[Afinación] Low D2 and G2 bass courses providing sympathetic resonance for D-rooted Maqamat (Bayati, Saba, Hijaz, Kurd)."
    },
    "turkish_d_a": {
      "name": "Turca / Greek Standard (D - E - A - B - e - a)",
      "description": "[Afinación] Tuned one whole tone above classical Arabic pitch, featuring Mayor Second intervals between B-A and E-D."
    },
    "iraqi_bashir": {
      "name": "Iraquí / Mounir Bashir (C - D - G - c - f - f')",
      "description": "[Afinación] Built on Perfect Fourths from the 5th to 2nd courses with a resonant high F4 octave course."
    },
    "jins_rast": {
      "name": "Jins Rast (Tetracordio)",
      "description": "[Jins] Foundational tetrachord of the Rast family, defined by its neutral third (Sikah ~335 cents)."
    },
    "jins_bayati": {
      "name": "Jins Bayati (Tetracordio)",
      "description": "[Jins] Lyrical and central tetrachord in Arabic music, opening with a 3/4-tone interval."
    },
    "jins_sikah": {
      "name": "Jins Sikah (Trichord)",
      "description": "[Jins] Three-note cell whose tonic itself rests on a quarter-tone pitch (Eb-)."
    },
    "jins_hijaz": {
      "name": "Jins Hijaz (Tetracordio)",
      "description": "[Jins] Tetracordio featuring an expressive augmented second leap (6 quarter tones) between degrees 2 and 3."
    },
    "jins_saba": {
      "name": "Jins Saba (Disminuida Tetracordio)",
      "description": "[Jins] Compressed tetrachord with a diminished fourth on the 4th degree and its Ghammaz on the 3rd degree."
    },
    "jins_kurd": {
      "name": "Jins Kurd (Tetracordio)",
      "description": "[Jins] 12-TET tetrachord without quarter tones (Semitone - Whole Tone - Whole Tone), identical to the Phrygian tetrachord."
    },
    "jins_nahawand": {
      "name": "Jins Nahawand (Tetracordio)",
      "description": "[Jins] Standard minor tetrachord (Whole Tone - Semitone - Whole Tone)."
    },
    "jins_ajam": {
      "name": "Jins Ajam (Tetracordio)",
      "description": "[Jins] Standard major tetrachord (Whole Tone - Whole Tone - Semitone)."
    },
    "jins_nikriz": {
      "name": "Jins Nikriz (Pentacordio)",
      "description": "[Jins] Menor pentachord featuring an augmented second leap between b3 and #4."
    },
    "jins_athar_kurd": {
      "name": "Jins Athar Kurd (Pentacordio)",
      "description": "[Jins] Hybrid pentachord combining a Jins Kurd base with the raised #4 leap of Nikriz."
    },
    "maqam_rast": {
      "name": "Maqam Rast",
      "description": "[Maqam] The central pillar of the Maqam system. Uses a neutral 7th (Awj) ascending and a minor 7th (Ajam) descending.",
      "lower_jins": "Jins Rast (on 1st degree)",
      "upper_jins_asc": "Jins Rast (on 5th degree)",
      "upper_jins_desc": "Jins Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Affirming the Qarar & Neutro 3rd (Sikah)",
          "summary": "Opens on the Qarar (1), ascends to the 5th degree (Ghammaz) through Sikah (3-), and resolves back to the tonic."
        },
        {
          "title": "2. Ghammaz — Development on the 5th Degree (Nawa) & Awj (7-)",
          "summary": "Explores the upper Jins Rast reaching the neutral 7th (7-) and octave before resting on the Ghammaz (5)."
        },
        {
          "title": "3. Qafla (Cadencia) — Descending Cadencia with b7 (Ajam)",
          "summary": "Replaces the neutral 7th with the minor 7th (b7 / Jins Nahawand) descending and seals the resolution via 3- → 2 → 1."
        }
      ]
    },
    "maqam_bayati": {
      "name": "Maqam Bayati",
      "description": "[Maqam] Deeply expressive Maqam rooted on D (Dukah), featuring a microtonal 2nd degree (Eb-) and Ghammaz on the 4th degree (G).",
      "lower_jins": "Jins Bayati (on 1st degree)",
      "upper_jins_asc": "Jins Nahawand (on 4th degree)",
      "upper_jins_desc": "Jins Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Signature of the Neutro 2nd (2-)",
          "summary": "Weaves around the tonic (1), neutral 2nd (2-), and minor 3rd (b3), establishing the intimate character of Jins Bayati."
        },
        {
          "title": "2. Ghammaz — Pivote on the 4th Degree (Jins Nahawand)",
          "summary": "Steps into the Ghammaz (4), develops the upper minor tetrachord up to b7, and returns to the 4th degree."
        },
        {
          "title": "3. Qafla (Cadencia) — Traditional Bayati Resolution",
          "summary": "Descends from the 5th degree through the Ghammaz (4), caresses b3 and 2- with rubato, and rests on the Qarar."
        }
      ]
    },
    "maqam_saba": {
      "name": "Maqam Saba",
      "description": "[Maqam] Renowned for its poignant, spiritual atmosphere; features a diminished fourth (b4) and an overlapping Jins Hijaz on the 3rd degree.",
      "lower_jins": "Jins Saba (on 1st degree)",
      "upper_jins_asc": "Jins Hijaz (on 3rd degree)",
      "upper_jins_desc": "Jins Hijaz (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Tension of the Disminuida 4th (b4)",
          "summary": "Exposes the compressed 1 – 2- – b3 – b4 core, highlighting the downward pull of b4 toward the Ghammaz (b3)."
        },
        {
          "title": "2. Ghammaz — Jins Hijaz on the 3rd Degree (b3)",
          "summary": "From the Ghammaz (b3), ascends through the characteristic Hijaz leap b4 → 5 → b6."
        },
        {
          "title": "3. Qafla (Cadencia) — Dramatic Rest on the Qarar",
          "summary": "Circles the Ghammaz (b3) and glides down through the neutral 2nd (2-) into the tonic."
        }
      ]
    },
    "maqam_hijaz": {
      "name": "Maqam Hijaz",
      "description": "[Maqam] Combines a lower Jins Hijaz with Jins Rast ascending (neutral 6th) and Jins Nahawand descending (Phrygian Dominant).",
      "lower_jins": "Jins Hijaz (on 1st degree)",
      "upper_jins_asc": "Jins Rast (on 4th degree)",
      "upper_jins_desc": "Jins Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — The Aumentada 2nd Leap (b2 ↔ 3)",
          "summary": "Highlights the magnetic tension between b2 and the major 3rd, resolving into the Ghammaz (4) and back to the Qarar."
        },
        {
          "title": "2. Ghammaz — Ascent with Jins Rast (Neutro 6th)",
          "summary": "From the Ghammaz (4), rises to the 5th degree and touches the neutral 6th (6-) toward b7."
        },
        {
          "title": "3. Qafla (Cadencia) — Descent with b6 (Nahawand) → b2 → 1",
          "summary": "Uses b6 on the descent, crosses the signature 3 → b2 interval, and closes on the tonic."
        }
      ]
    },
    "maqam_nahawand": {
      "name": "Maqam Nahawand",
      "description": "[Maqam] Free of quarter tones; alternates between Harmonic Menor ascending and Natural Menor (Aeolian) descending.",
      "lower_jins": "Jins Nahawand (on 1st degree)",
      "upper_jins_asc": "Jins Hijaz (on 5th degree)",
      "upper_jins_desc": "Jins Kurd (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Clarity of the Menor Tetracordio",
          "summary": "Outlines the lyrical 1 – b3 – 5 arpeggio and settles on the minor 3rd and tonic."
        },
        {
          "title": "2. Ghammaz — Jins Hijaz on the 5th Degree (Leading Tone 7)",
          "summary": "From the 5th degree, highlights the b6 → 7 leap resolving brightly into the octave."
        },
        {
          "title": "3. Qafla (Cadencia) — Natural Descent with b7",
          "summary": "Relaxes the leading tone to b7 on the descent and concludes on the Qarar."
        }
      ]
    },
    "maqam_kurd": {
      "name": "Maqam Kurd",
      "description": "[Maqam] Structurally equivalent to the Phrygian Modo, articulated through the interplay between Jins Kurd (D) and Jins Nahawand (G).",
      "lower_jins": "Jins Kurd (on 1st degree)",
      "upper_jins_asc": "Jins Nahawand (on 4th degree)",
      "upper_jins_desc": "Jins Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Phrygian Appoggiatura (b2 → 1)",
          "summary": "Opens by affirming the 4th degree (Ghammaz) and descends through b3 and b2 (Kurdi) to the tonic."
        },
        {
          "title": "2. Ghammaz — Expansion on the 4th Degree",
          "summary": "Melodically develops the upper Jins Nahawand up to b7."
        },
        {
          "title": "3. Qafla (Cadencia) — Characteristic Kurdi Cadencia",
          "summary": "Lingers on the b2 degree before resolving definitively to the tonic."
        }
      ]
    },
    "maqam_sikah": {
      "name": "Maqam Sikah",
      "description": "[Maqam] Tonic positioned on the quarter-tone Sikah (Eb-), with its Ghammaz on the 3rd degree (natural G).",
      "lower_jins": "Jins Sikah (on 1st degree)",
      "upper_jins_asc": "Jins Rast (on 3rd degree)",
      "upper_jins_desc": "Jins Rast (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Affirming the Microtonal Tonic",
          "summary": "Circles the quarter-tone tonic (1) and leans on the Ghammaz (3)."
        },
        {
          "title": "2. Ghammaz — Jins Rast on the 3rd Degree",
          "summary": "From the 3rd degree, ascends through the 4th and microtonal 5th degrees."
        },
        {
          "title": "3. Qafla (Cadencia) — Return to Sikah",
          "summary": "Smoothly resolves 3 → 2 → 1 onto the microtonal tonic."
        }
      ]
    },
    "maqam_huzam": {
      "name": "Maqam Huzam",
      "description": "[Maqam] Most beloved member of the Sikah family; pairs the microtonal Eb- tonic with Jins Hijaz on G.",
      "lower_jins": "Jins Sikah (on 1st degree)",
      "upper_jins_asc": "Jins Hijaz (on 3rd degree)",
      "upper_jins_desc": "Jins Rast (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Luminous Sikah Trichord",
          "summary": "Establishes the microtonal tonic and the pivot on the 3rd degree (G)."
        },
        {
          "title": "2. Ghammaz — Hijaz Leap on the 3rd Degree",
          "summary": "Explores the signature b4 → 5 → 6 Hijaz leap starting from the Ghammaz."
        },
        {
          "title": "3. Qafla (Cadencia) — Classical Huzam Cadencia",
          "summary": "Descends from the 5th degree through the Ghammaz (3) to final rest."
        }
      ]
    },
    "maqam_nikriz": {
      "name": "Maqam Nikriz",
      "description": "[Maqam] Equivalent to Dorian #4 (4th mode of Harmonic Menor), built on a lower Nikriz pentachord.",
      "lower_jins": "Jins Nikriz (on 1st degree)",
      "upper_jins_asc": "Jins Nahawand (on 5th degree)",
      "upper_jins_desc": "Jins Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Nikriz Pentacordio (b3 ↔ #4)",
          "summary": "Highlights the augmented 2nd leap between b3 and #4 resolving into the Ghammaz (5)."
        },
        {
          "title": "2. Ghammaz — Jins Nahawand on the 5th Degree",
          "summary": "From the 5th degree, rises through the major 6th and b7 to the octave."
        },
        {
          "title": "3. Qafla (Cadencia) — Resolution via #4 and b3",
          "summary": "Returns from the Ghammaz (5) articulating the #4 → b3 → 2 → 1 path."
        }
      ]
    },
    "maqam_nawa_athar": {
      "name": "Maqam Nawa Athar",
      "description": "[Maqam] Features two augmented 2nd leaps within a single octave (Nikriz + Hijaz). Identical to the Hungarian Menor scale.",
      "lower_jins": "Jins Nikriz (on 1st degree)",
      "upper_jins_asc": "Jins Hijaz (on 5th degree)",
      "upper_jins_desc": "Jins Hijaz (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Double Chromatic Tension",
          "summary": "Ascends through the Nikriz pentachord (1 – 2 – b3 – #4 – 5), creating strong pull toward the Ghammaz."
        },
        {
          "title": "2. Ghammaz — Second Aumentada Leap (b6 ↔ 7)",
          "summary": "On the 5th degree, articulates the second augmented interval (b6 → 7) closing on the octave."
        },
        {
          "title": "3. Qafla (Cadencia) — Dramatic Symmetric Descent",
          "summary": "Chains both augmented leaps downward into the final tonic resolution."
        }
      ]
    },
    "maqam_ajam": {
      "name": "Maqam Ajam",
      "description": "[Maqam] Equivalent to the Mayor Escala (Ionian) ascending, often flexing the minor 7th (Mixolydian) in descending cadences.",
      "lower_jins": "Jins Ajam (on 1st degree)",
      "upper_jins_asc": "Jins Ajam (on 5th degree)",
      "upper_jins_desc": "Jins Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Brilliance of the Ajam Tríada (1 - 3 - 5)",
          "summary": "Establishes the bright character of Jins Ajam resting on the major 3rd and 5th degree (Ghammaz)."
        },
        {
          "title": "2. Ghammaz — Ascent with Mayor 7th (7)",
          "summary": "Reaches the octave energetically through the leading tone (7) above the 5th degree."
        },
        {
          "title": "3. Qafla (Cadencia) — Descending Inflection with b7",
          "summary": "Softens the descent by introducing the minor 7th (b7) before closing on the Qarar."
        }
      ]
    },
    "mode_ionian": {
      "name": "[Greek Modo] Ionian (Natural Mayor)",
      "description": "[Modo] Standard Mayor mode. Characteristic note: Perfect 4th.",
      "bridge_text": "Maqam Ajam (Ascending)"
    },
    "mode_dorian": {
      "name": "[Greek Modo] Dorian",
      "description": "[Modo] Menor mode featuring a characteristic Mayor 6th (18q).",
      "bridge_text": "Maqam Nahawand (Mayor 6th Variant)"
    },
    "mode_phrygian": {
      "name": "[Greek Modo] Phrygian",
      "description": "[Modo] Menor mode with a characteristic minor 2nd (b2). Exact mirror of Maqam Kurd.",
      "bridge_text": "Maqam Kurd (Identical)"
    },
    "mode_lydian": {
      "name": "[Greek Modo] Lydian",
      "description": "[Modo] Mayor mode featuring a characteristic augmented 4th (#4).",
      "bridge_text": "Maqam Nikriz (shares #4)"
    },
    "mode_mixolydian": {
      "name": "[Greek Modo] Mixolydian",
      "description": "[Modo] Mayor mode with a minor 7th (b7). Matches the descending path of Maqam Ajam.",
      "bridge_text": "Maqam Ajam (Descending)"
    },
    "mode_aeolian": {
      "name": "[Greek Modo] Aeolian (Natural Menor)",
      "description": "[Modo] Natural minor scale with a characteristic b6.",
      "bridge_text": "Maqam Nahawand (Descending)"
    },
    "mode_locrian": {
      "name": "[Greek Modo] Locrian",
      "description": "[Modo] Half-diminished mode with b2 and b5.",
      "bridge_text": "Maqam Saba (related via dim 4th / b5)"
    },
    "scale_harmonic_minor": {
      "name": "[Altered Menor] Harmonic Menor",
      "description": "[Escala] Identical to ascending Maqam Nahawand (Jins Nahawand + Jins Hijaz).",
      "bridge_text": "Maqam Nahawand (Ascending)"
    },
    "scale_phrygian_dom": {
      "name": "[Altered Menor] Phrygian Dominant",
      "description": "[Escala] 5th mode of Harmonic Menor. Exact structure of 12-TET Maqam Hijaz.",
      "bridge_text": "Maqam Hijaz (Descending)"
    },
    "scale_double_harmonic": {
      "name": "[Altered Menor] Double Harmonic (Byzantine)",
      "description": "[Escala] Two symmetric Hijaz tetrachords (1 - b2 - 3 - 4 - 5 - b6 - 7).",
      "bridge_text": "Maqam Hijaz Kar (Hijaz + Hijaz)"
    },
    "scale_hungarian_minor": {
      "name": "[Altered Menor] Hungarian Menor",
      "description": "[Escala] Harmonic minor with #4. Exact equivalent of Maqam Nawa Athar.",
      "bridge_text": "Maqam Nawa Athar (Identical)"
    },
    "sym_whole_tone": {
      "name": "[Symmetric] Whole Tone (Hexatonic)",
      "description": "[Simétrica] Continuous symmetry every whole tone (4 quarter tones). Generates uniform diagonal shapes across 4th-tuned courses."
    },
    "sym_dim_wh": {
      "name": "[Symmetric] Disminuida (Whole - Half)",
      "description": "[Simétrica] Octatonic scale symmetric every minor 3rd (6 quarter tones). Symmetry axes highlighted in gold."
    },
    "sym_dim_hw": {
      "name": "[Symmetric] Dominant Disminuida (Half - Whole)",
      "description": "[Simétrica] Dominant octatonic. Its first 4 degrees form Jins Saba Zamzama.",
      "bridge_text": "Jins Saba Zamzama (first 4 degrees)"
    },
    "sym_augmented": {
      "name": "[Symmetric] Aumentada (Hexatonic)",
      "description": "[Simétrica] Symmetric every Mayor 3rd (8 quarter tones). Ideal for exploring the F-A shift between the 5th and 4th courses."
    },
    "sym_chromatic_12": {
      "name": "[Symmetric] Western Chromatic (12-TET)",
      "description": "[Simétrica] All 12 tempered semitones for 4-finger-per-course mechanical workouts."
    },
    "sym_arab_24": {
      "name": "[Symmetric] Full Microtonal Grid (24-TET)",
      "description": "[Simétrica] Complete map of all 24 quarter tones per octave."
    },
    "chord_oud_power": {
      "name": "[Oud Modal] Open Fifth / Drone (1 - 5 - 8)",
      "description": "[Acorde] Traditional Oud accompaniment voicing (no 3rd), preserving the microtonal purity of the melody.",
      "bridge_text": "Universal (All Maqamat)"
    },
    "chord_rast_triad": {
      "name": "[Microtonal] Rast Neutro Tríada (1 - 3- - 5)",
      "description": "[Acorde] Tríada with a Neutro Third (Sikah at 7q / ~335 cents). Neither major nor minor — authentic Rast sonority.",
      "bridge_text": "Maqam Rast / Jins Rast"
    },
    "chord_rast_7": {
      "name": "[Microtonal] Rast Neutro 7th (1 - 3- - 5 - 7-)",
      "description": "[Acorde] Microtonal tetrad combining the neutral 3rd (Sikah) and neutral 7th (Awj).",
      "bridge_text": "Maqam Rast (Ascending with Awj)"
    },
    "chord_bayati_modal": {
      "name": "[Microtonal] Bayati Modal Cluster (1 - 2- - 4 - 5)",
      "description": "[Acorde] Suspendida voicing with a neutral 2nd (3q) and perfect 4th (Ghammaz), ideal for Bayati cadences.",
      "bridge_text": "Maqam Bayati"
    },
    "chord_hijaz_modal": {
      "name": "[Oud Modal] Hijaz Acorde (1 - b2 - 3 - 5)",
      "description": "[Acorde] Mayor triad with an added minor 2nd (b2), spotlighting the signature augmented 2nd of Hijaz.",
      "bridge_text": "Maqam Hijaz"
    },
    "chord_saba_modal": {
      "name": "[Microtonal] Saba Disminuida (1 - 2- - b3 - b4)",
      "description": "[Acorde] Dramatic voicing containing the neutral 2nd (3q), minor 3rd (6q), and diminished 4th (8q = Ghammaz).",
      "bridge_text": "Maqam Saba"
    },
    "chord_sikah_modal": {
      "name": "[Microtonal] Sikah / Huzam Acorde (1 - 3- - 5-)",
      "description": "[Acorde] Built on the microtonal Sikah tonic (Eb-) with natural G (7q) and natural Bb (14q).",
      "bridge_text": "Maqam Sikah / Huzam"
    },
    "chord_sus4": {
      "name": "[Oud Modal] Suspendida Sus4 (1 - 4 - 5)",
      "description": "[Acorde] Replaces the 3rd with a perfect 4th, avoiding clashes with quarter tones in the melody.",
      "bridge_text": "Neutro accompaniment for Bayati, Kurd & Rast"
    },
    "chord_sus2": {
      "name": "[Oud Modal] Suspendida Sus2 (1 - 2 - 5)",
      "description": "[Acorde] Open fifth-and-second sonority, highly idiomatic across open Oud courses.",
      "bridge_text": "Open accompaniment for Nahawand & Rast"
    },
    "chord_quartal": {
      "name": "[Oud Modal] Quartal Voicing (1 - 4 - b7)",
      "description": "[Acorde] Stacked perfect fourths exploiting the natural symmetry of the Oud's tuning."
    },
    "chord_maj": {
      "name": "[Tríada] Mayor (1 - 3 - 5)",
      "description": "[Acorde] Fundamental major triad (Tónica, Mayor 3rd at 8q, Perfect 5th at 14q).",
      "bridge_text": "Maqam Ajam / Jins Ajam"
    },
    "chord_min": {
      "name": "[Tríada] Menor (1 - b3 - 5)",
      "description": "[Acorde] Fundamental minor triad (Tónica, Menor 3rd at 6q, Perfect 5th at 14q).",
      "bridge_text": "Maqam Nahawand / Kurd"
    },
    "chord_dim": {
      "name": "[Tríada] Disminuida (1 - b3 - b5)",
      "description": "[Acorde] Symmetric triad of stacked minor thirds (0q, 6q, 12q).",
      "bridge_text": "Jins Saba Zamzama / Locrian"
    },
    "chord_aug": {
      "name": "[Tríada] Aumentada (1 - 3 - #5)",
      "description": "[Acorde] Symmetric triad of stacked major thirds (0q, 8q, 16q)."
    },
    "chord_dom7": {
      "name": "[Tetrad] Dominant 7th — 7 (1 - 3 - 5 - b7)",
      "description": "[Acorde] Mayor-minor 7th dominant tetrad. Direct harmonic foundation for Jins Hijaz.",
      "bridge_text": "Maqam Hijaz (Tonic Harmony)"
    },
    "chord_maj7": {
      "name": "[Tetrad] Mayor 7th — Maj7 (1 - 3 - 5 - 7)",
      "description": "[Acorde] Mayor tetrad with a major 7th (22q).",
      "bridge_text": "Maqam Ajam"
    },
    "chord_min7": {
      "name": "[Tetrad] Menor 7th — m7 (1 - b3 - 5 - b7)",
      "description": "[Acorde] Menor tetrad with a minor 7th.",
      "bridge_text": "Maqam Nahawand (Descending) / Kurd"
    },
    "chord_m7b5": {
      "name": "[Tetrad] Half-Disminuida — m7b5 (1 - b3 - b5 - b7)",
      "description": "[Acorde] Half-diminished chord, ideal for harmonizing cadences in Saba and Lami.",
      "bridge_text": "Maqam Lami / Saba"
    },
    "cad_rast": {
      "name": "Qafla (Cadencia) Maqam Rast (I - IV - V - bVII - I)",
      "description": "[Cadencia] Classical modal cadence for Maqam Rast: departs from the neutral tonic triad (Rast), moves to IV (Jaharkah), touches the Ghammaz on V (Nawa), and uses the descending bVII major chord (Ajam) to resolve to the Qarar.",
      "roles": [
        "Tonic w/ Neutro 3rd",
        "Subdominant (Jaharkah)",
        "Modal Pivote (Nawa)",
        "Subtonic (Ajam)",
        "Final Resolution"
      ]
    },
    "cad_bayati": {
      "name": "Qafla (Cadencia) Maqam Bayati (I - iv - bVII - v - I)",
      "description": "[Cadencia] Traditional Bayati cadence: affirms the microtonal tonic cluster (Dukah), rises to Jins Nahawand on the 4th degree (Ghammaz on G), leans on the major subtonic (C), and resolves with a modal suspension.",
      "roles": [
        "Bayati Tonic",
        "2nd Jins (Nahawand)",
        "Subtonic Support",
        "Dominant Suspension",
        "Final Rest (Dukah)"
      ]
    },
    "cad_hijaz": {
      "name": "Qafla (Cadencia) Maqam Hijaz / Andalusian (I - iv - bIII - bII - I)",
      "description": "[Cadencia] Iconic descending progression of the Hijaz family and Mediterranean/Andalusian repertoire: descends stepwise from the Ghammaz (iv) through the Neapolitan bII to rest on the Mayor/Hijaz tonic.",
      "roles": [
        "Hijaz Center",
        "4th-Degree Pivote",
        "Modal Descent",
        "Phrygian b2 Tension",
        "Mayor/Hijaz Resolution"
      ]
    },
    "cad_saba": {
      "name": "Qafla (Cadencia) Maqam Saba (i° - bIII - bVII - bII - i°)",
      "description": "[Cadencia] Reflects the unique tension of Maqam Saba: starts on the compressed tetrachord (diminished 4th), illuminates the Ghammaz on bIII (Jins Hijaz on F), and returns via bII to the Saba tonic.",
      "roles": [
        "Saba Tonic",
        "Jins Hijaz on 3rd Degree",
        "Low Passing Acorde",
        "Semitone Approach",
        "Saba Resolution"
      ]
    },
    "cad_nahawand": {
      "name": "Qafla (Cadencia) Maqam Nahawand (i - iv - bVI - V7 - i)",
      "description": "[Cadencia] Dramatic Nahawand cadence: explores the minor subdominant, the lyrical bVI degree, and uses Jins Hijaz on the 5th degree (V7 with leading tone) to seal the minor tonic resolution.",
      "roles": [
        "Nahawand Tonic",
        "Menor Subdominant",
        "Lyrical Expansion",
        "Dominant Jins Hijaz",
        "Menor Resolution"
      ]
    },
    "cad_kurd": {
      "name": "Qafla (Cadencia) Maqam Kurd / Phrygian (i - iv - bVII - bII - i)",
      "description": "[Cadencia] Smooth 12-TET Phrygian cadence defined by the bII Mayor chord (one semitone above the root) resolving into the minor/sus4 Qarar.",
      "roles": [
        "Kurd Tonic",
        "4th-Degree Pivote",
        "Modal Support",
        "b2 → 1 Cadencia",
        "Kurd Rest"
      ]
    },
    "cad_sikah": {
      "name": "Qafla (Cadencia) Maqam Sikah / Huzam (I- - III - II - bVII- - I-)",
      "description": "[Cadencia] Cadencia rooted on a quarter tone (Eb-): articulates the Ghammaz on the 3rd degree (G with Jins Hijaz/Rast), passes through F major, and resolves to the microtonal Sikah tonic.",
      "roles": [
        "Quarter-Tone Tonic",
        "Pivote on G (Nawa)",
        "F Mayor Support",
        "Low Subtonic",
        "Sikah Resolution"
      ]
    },
    "cad_nikriz": {
      "name": "Qafla (Cadencia) Maqam Nikriz (i - II7 - v - bVII - i)",
      "description": "[Cadencia] Spotlights the characteristic raised 4th (#4) of the Nikriz pentachord via the Mayor/Dominant II7 chord paired with the minor Ghammaz on v.",
      "roles": [
        "Nikriz Tonic",
        "#4 Highlight",
        "Jins Nahawand on 5th",
        "Descending Cadencia",
        "Final Rest"
      ]
    },
    "cad_nawa_athar": {
      "name": "Qafla (Cadencia) Maqam Nawa Athar (i - #iv° - V - bVI - i)",
      "description": "[Cadencia] Explores the double augmented second (Nikriz + Hijaz): creates strong chromatic pull between #iv° and V (Jins Hijaz) before resolving to the minor tonic.",
      "roles": [
        "Nawa Athar Tonic",
        "Leading Tone to Ghammaz",
        "Jins Hijaz on 5th Degree",
        "Modal Deception (Hisar)",
        "Dramatic Resolution"
      ]
    },
    "cad_ajam": {
      "name": "Qafla (Cadencia) Maqam Ajam (I - IV - bVII - V7 - I)",
      "description": "[Cadencia] Blends bright major tonality with the signature descending minor 7th inflection (bVII chord) before final dominant preparation.",
      "roles": [
        "Ajam Tonic",
        "Subdominant",
        "Descending Inflection",
        "Dominant (5th Degree)",
        "Mayor Resolution"
      ]
    },
    "iqa_maqsum": {
      "name": "Maqsum (4/4) — Pillar of Arabic Music",
      "description": "[Ritmo Iqa'] The most fundamental rhythmic cycle in classical and folk Arabic music (DUM TAK - TAK DUM - TAK -)."
    },
    "iqa_baladi": {
      "name": "Baladi / Masmoudi Saghir (4/4)",
      "description": "[Ritmo Iqa'] Characterized by two consecutive low DUM strokes at the opening (DUM DUM - TAK DUM - TAK -)."
    },
    "iqa_samai_thaqil": {
      "name": "Samai Thaqil (10/8 — 3 + 2 + 2 + 3)",
      "description": "[Ritmo Iqa'] Noble asymmetric cycle in 10/8 (grouped 3+2+2+3), foundation of instrumental Samai compositions."
    },
    "iqa_aqsaq": {
      "name": "Aqsaq / Aksak (9/8) — Turca",
      "description": "[Ritmo Iqa'] Limping 9/8 (2+2+2+3) Ottoman rhythmic cycle for Semai and Anatolian melodies."
    },
    "iqa_saidi": {
      "name": "Saidi (4/4) — Upper Egypt",
      "description": "[Ritmo Iqa'] Energetic cousin of Maqsum featuring two DUM strokes in the middle of the bar (DUM TAK - DUM DUM - TAK -)."
    },
    "iqa_jurjina": {
      "name": "Jurjina (10/8) — Iraq / Baghdad",
      "description": "[Ritmo Iqa'] Signature Iraquí 10/8 asymmetric groove with spacious trailing rests."
    },
    "iqa_malfuf": {
      "name": "Malfuf / Laff (2/4)",
      "description": "[Ritmo Iqa'] Circular binary cycle used in lively introductions and Taqsim transitions."
    },
    "scale_pentatonic_minor": {
      "name": "Menor Pentatonic (1 – b3 – 4 – 5 – b7)",
      "description": "[Escala] Universal 5-note semitone-free scale; foundation of Blues, Folk, Rock, and open Oud improvisation.",
      "bridge_text": "Maqam Nahawand"
    },
    "scale_pentatonic_major": {
      "name": "Mayor Pentatonic (1 – 2 – 3 – 5 – 6)",
      "description": "[Escala] Bright 5-note scale heard across global folk, Celtic, East Asian, and Brazilian melodies.",
      "bridge_text": "Maqam Ajam"
    },
    "scale_blues": {
      "name": "Blues Escala (1 – b3 – 4 – b5 – 5 – b7)",
      "description": "[Escala] Menor pentatonic plus the b5 blue note (tritone), ideal for expressive glides on a fretless Oud.",
      "bridge_text": "Maqam Nahawand"
    },
    "scale_blues_micro": {
      "name": "Microtonal Blues 24-TET (Neutro 3- & 7-)",
      "description": "[Escala] Harnesses the fretless Oud neck to play authentic neutral 3rd and 7th blue notes of Delta & Sahel Blues.",
      "bridge_text": "Maqam Rast"
    },
    "scale_lydian_b7": {
      "name": "Lydian b7 (Northeastern Brazilian / Acoustic)",
      "description": "[Escala] Escala with #4 and b7 (4th mode of Melodic Menor), signature of Brazilian Baião, rabeca, and modern Jazz.",
      "bridge_text": "Maqam Ajam"
    },
    "scale_melodic_minor": {
      "name": "Melodic Menor (Jazz Menor)",
      "description": "[Escala] Menor mode with natural 6th and major 7th, cornerstone of contemporary Jazz harmony.",
      "bridge_text": "Maqam Nahawand"
    },
    "scale_phrygian_dominant": {
      "name": "Phrygian Dominant (Flamenco / 12-TET Hijaz)",
      "description": "[Escala] 5th mode of Harmonic Menor (1 – b2 – 3 – 4 – 5 – b6 – b7), direct bridge across Hijaz, Flamenco, and Rebetiko.",
      "bridge_text": "Maqam Hijaz"
    },
    "iqa_chiftetelli": {
      "name": "Chiftetelli / Tsifteteli (8/4 — Aegean & Levant)",
      "description": "[Ritmo Iqa'] Slow, swaying 8/4 cycle shared by Greek Rebetiko, Anatolian, and Levantine traditions."
    },
    "iqa_rumba_flamenca": {
      "name": "Tangos / Rumba Flamenca (4/4 — Andalusia)",
      "description": "[Ritmo Iqa'] Driving 4/4 Andalusian compás suited to Flamenco phrasing and Oud-guitar fusion."
    },
    "iqa_baiao": {
      "name": "Baião / Zabumba (2/4 — Northeastern Brazil)",
      "description": "[Ritmo Iqa'] Syncopated 2/4 zabumba pulse from Northeastern Brazil, pairing naturally with Lydian b7."
    },
    "iqa_waltz_34": {
      "name": "Triple Pulse / Waltz (3/4 — Universal)",
      "description": "[Ritmo Iqa'] Balanced 3/4 cycle for European folk, Renaissance dance forms, and contemporary Jazz waltzes."
    },
    "maqam_hijaz_kar": {
      "name": "Maqam Hijaz Kar",
      "description": "[Maqam] Symmetrical dramatic Maqam mirroring Jins Hijaz on both Qarar (C) and Ghammaz (G) with twin augmented-second leaps.",
      "lower_jins": "Jins Hijaz (1 – b2 – 3 – 4)",
      "upper_jins_asc": "Upper Jins Hijaz (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Upper Jins Hijaz (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Double Hijaz Symmetry",
          "summary": "Establishes lower Jins Hijaz and illuminates the upper Hijaz on Ghammaz G."
        }
      ]
    },
    "maqam_bayati_shuri": {
      "name": "Maqam Bayati Shuri",
      "description": "[Maqam] Passionate Bayati cousin pairing lower Jins Bayati (D) with upper Jins Hijaz starting on the 4th degree (G).",
      "lower_jins": "Jins Bayati (1 – 2- – b3 – 4)",
      "upper_jins_asc": "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
      "upper_jins_desc": "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
      "sayr_phrases": [
        {
          "title": "1. Bayati → Hijaz on Ghammaz",
          "summary": "Opens on the neutral 2nd (2-) and contrasts sharply with the Hijaz leap above the 4th."
        }
      ]
    },
    "maqam_suznak": {
      "name": "Maqam Suznak",
      "description": "[Maqam] Celebrated Rast family member combining the noble lower Rast pentachord (C) with dramatic upper Jins Hijaz on the 5th (G).",
      "lower_jins": "Jins Rast (1 – 2 – 3- – 4 – 5)",
      "upper_jins_asc": "Jins Hijaz on 5th (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Jins Hijaz on 5th (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Rast → Hijaz on 5th",
          "summary": "Establishes the neutral 3rd (3-) and opens the Hijaz color above Ghammaz G."
        }
      ]
    },
    "maqam_jiharkah": {
      "name": "Maqam Jiharkah",
      "description": "[Maqam] Bright, serene Maqam centered on F (Jaharkah), uniting a major lower pentachord with a neutral 7th (7-) ascending.",
      "lower_jins": "Jins Jiharkah (1 – 2 – 3 – 4 – 5)",
      "upper_jins_asc": "Upper Jins Rast (5 – 6 – 7- – 8)",
      "upper_jins_desc": "Jins Nahawand (5 – 6 – b7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Solar Opening on Jaharkah",
          "summary": "Presents the major pentachord shaded by a microtonal neutral 7th ascending."
        }
      ]
    },
    "maqam_athar_kurd": {
      "name": "Maqam Athar Kurd",
      "description": "[Maqam] Modern cinematic Maqam combining a Kurd opening with a raised 4th (#4) and upper Jins Hijaz.",
      "lower_jins": "Jins Athar Kurd (1 – b2 – b3 – #4 – 5)",
      "upper_jins_asc": "Upper Jins Hijaz (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Upper Jins Hijaz (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. b3 – #4 – 5 Leap",
          "summary": "Highlights the dramatic chromaticism across b2, b3, and #4 before settling on the 5th."
        }
      ]
    },
    "maqam_nahawand_murassah": {
      "name": "Maqam Nahawand Murassah",
      "description": "[Maqam] Jewel-inlaid Nahawand with a diminished 5th (Gb): classic minor lower tetrachord plus Jins Hijaz on the 4th.",
      "lower_jins": "Jins Nahawand (1 – 2 – b3 – 4)",
      "upper_jins_asc": "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
      "upper_jins_desc": "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
      "sayr_phrases": [
        {
          "title": "1. Nahawand Murassah (b5)",
          "summary": "Rises through minor and illuminates the b5–6 Hijaz leap over the 4th degree."
        }
      ]
    },
    "maqam_saba_zamzam": {
      "name": "Maqam Saba Zamzam",
      "description": "[Maqam] 12-TET sibling of Maqam Saba replacing the neutral 2nd with b2 while preserving the poignant diminished 4th (b4).",
      "lower_jins": "Jins Saba Zamzam (1 – b2 – b3 – b4)",
      "upper_jins_asc": "Jins Hijaz on b3 (b3 – b4 – 5 – b6)",
      "upper_jins_desc": "Jins Hijaz on b3 (b3 – b4 – 5 – b6)",
      "sayr_phrases": [
        {
          "title": "1. Saba Zamzam Lament",
          "summary": "Alternates between b3 and the diminished 4th (b4) before resolving b2 → 1."
        }
      ]
    },
    "iqa_wahda": {
      "name": "Wahda (4/4) — Classic Lyrical",
      "description": "[Ritmo Iqa'] Spacious 4/4 cycle anchored by a single deep opening Dum for vocal improvisation and Tarab."
    },
    "iqa_masmudi_kabir": {
      "name": "Masmudi Kabir (8/4) — Majestic",
      "description": "[Ritmo Iqa'] Grand 16-subdivision cycle opening with twin Dums for stately Muwashahat and classical Egipcia repertoire."
    },
    "scale_persian_shur": {
      "name": "Dastgah Shur / Raga Kafi (Persian Microtonal)",
      "description": "[Escala] Foundational Persian mode featuring a koron neutral 2nd (2-) and meditative b6–b7 upper color, closely linked to Maqam Bayati.",
      "bridge_text": "Maqam Bayati"
    },
    "scale_raga_bhairav_chahargah": {
      "name": "Raga Bhairav / Dastgah Chahargah (India / Persia)",
      "description": "[Escala] Devotional double-harmonic mode (1 – b2 – 3 – 4 – 5 – b6 – 7) bridging Hindustani Raga Bhairav, Persian Chahargah, and Maqam Hijaz Kar.",
      "bridge_text": "Maqam Hijaz Kar"
    },
    "iqa_chaabi_68": {
      "name": "Chaabi / Gnawa (6/8 — Maghreb)",
      "description": "[Ritmo Iqa'] Hypnotic North African 6/8 ternary groove bridging Andalusian Oud, Chaabi, and Gnawa bass ostinatos."
    },
    "iqa_jazz_swing": {
      "name": "Jazz Swing (4/4 — Ride / Contratiempo)",
      "description": "[Ritmo] Pulso de swing 4/4 con énfasis en los tiempos 2 y 4 para standards de jazz, blues menor e improvisación en trío de Oud."
    },
    "iqa_bossa_nova": {
      "name": "Bossa Nova (4/4 — Clave Brasileña)",
      "description": "[Ritmo] Groove sincopado 4/4 de Bossa Nova brasileña que equilibra un pulso grave cálido y acentos sutiles de clave."
    },
    "scale_ionian": {
      "name": "Ionian Modo (Mayor)",
      "description": "[Escala] Diatonic major scale (12-TET), structural counterpart to Maqam Ajam.",
      "bridge_text": "Maqam Ajam"
    },
    "scale_dorian": {
      "name": "Dorian Modo",
      "description": "[Escala] Menor mode with a raised natural 6th (1 – 2 – b3 – 4 – 5 – 6 – b7), essential for modal Jazz and folk fusion.",
      "bridge_text": "Maqam Nahawand / Bayati"
    },
    "scale_phrygian": {
      "name": "Phrygian Modo",
      "description": "[Escala] Menor mode with a flat 2nd (1 – b2 – b3 – 4 – 5 – b6 – b7), sharing the exact lower tetrachord of Maqam Kurd.",
      "bridge_text": "Maqam Kurd"
    },
    "scale_aeolian": {
      "name": "Aeolian Modo (Natural Menor)",
      "description": "[Escala] Natural minor scale (1 – 2 – b3 – 4 – 5 – b6 – b7), corresponding to descending Maqam Nahawand.",
      "bridge_text": "Maqam Nahawand"
    },
    "chord_neutral": {
      "name": "Neutro Tríada (Rast: 1 – 3- – 5)",
      "description": "[Acorde] Signature microtonal triad featuring the neutral 3rd (3-), ideal for arpeggiated Rast cadences.",
      "bridge_text": "Maqam Rast"
    },
    "chord_power5": {
      "name": "Power Voicing / Open Fifth (1 – 5)",
      "description": "[Acorde] Open fifth dyad without a 3rd, providing a neutral modal anchor over any Maqam or global groove.",
      "bridge_text": "Modal Drone"
    },
    "iqa_ayyub": {
      "name": "Ayyub / Zar (2/4) — Trance",
      "description": "[Ritmo Iqa'] Hypnotic 2/4 syncopated groove (D · · K D · T ·) used in Sufi dhikr, folk dances, and energetic Longa passages."
    },
    "chord_dim7": {
      "name": "Disminuida 7th (dim7)",
      "description": "[Acorde] Symmetrical stack of minor 3rds (1 – b3 – b5 – bb7) for modulations and Choro.",
      "bridge_text": "Maqam Hijaz / Nawa Athar"
    },
    "chord_mmaj7": {
      "name": "Menor Mayor 7th (mMaj7)",
      "description": "[Acorde] Dramatic minor-major tetrad (1 – b3 – 5 – 7), signature of ascending Nahawand.",
      "bridge_text": "Maqam Nahawand"
    },
    "chord_6": {
      "name": "Mayor 6th (6)",
      "description": "[Acorde] Warm major sixth chord (1 – 3 – 5 – 6) for Bossa Nova, Choro, and Ajam cadences.",
      "bridge_text": "Maqam Ajam"
    },
    "chord_min6": {
      "name": "Menor 6th (m6)",
      "description": "[Acorde] Dorian/melodic minor chord (1 – b3 – 5 – 6), expressive in Oud Trio & Brazilian music.",
      "bridge_text": "Dorian Modo"
    },
    "chord_7sus4": {
      "name": "Dominant 7sus4",
      "description": "[Acorde] Open modal dominant (1 – 4 – 5 – b7) offering smooth transition without 3rd clash.",
      "bridge_text": "Maqam Rast (Ghammaz)"
    },
    "chord_add9": {
      "name": "Mayor add9",
      "description": "[Acorde] Mayor triad colored by the 2nd/9th (1 – 2 – 3 – 5), spacious for arpeggios.",
      "bridge_text": "Maqam Ajam"
    },
    "chord_madd9": {
      "name": "Menor add9 (madd9)",
      "description": "[Acorde] Lyrical minor triad with 9th (1 – 2 – b3 – 5), modern Nahawand color.",
      "bridge_text": "Maqam Nahawand"
    },
    "chord_7b9": {
      "name": "Dominant 7(b9) — Hijaz / Flamenco",
      "description": "[Acorde] Dominant chord with flat 9th (1 – b2 – 3 – 5 – b7), harmonic core of Hijaz & Flamenco.",
      "bridge_text": "Maqam Hijaz"
    },
    "chord_maj7_sharp11": {
      "name": "Lydian Maj7(#11) — Brazilian / Jazz",
      "description": "[Acorde] Bright Lydian chord (1 – 3 – #4 – 5 – 7) bridging Modal Jazz and Northeastern Baião.",
      "bridge_text": "Lydian Modo"
    },
    "chord_rast7": {
      "name": "Rast Neutro 7th 24-TET (1–3-–5–7-)",
      "description": "[Acorde] Full microtonal Rast tetrad with neutral 3rd and 7th (1 – 3- – 5 – 7-).",
      "bridge_text": "Maqam Rast"
    },
    "chord_sikah": {
      "name": "Sikah Microtonal Tríada 24-TET (1–3-–5-)",
      "description": "[Acorde] Signature microtonal resting triad of Maqam Sikah / Huzam (1 – 3- – 5-).",
      "bridge_text": "Maqam Sikah / Huzam"
    },
    "chord_bayati": {
      "name": "Bayati Modal Acorde 24-TET (1–2-–4–5)",
      "description": "[Acorde] Suspendida modal voicing highlighting Bayati's neutral 2nd (1 – 2- – 4 – 5).",
      "bridge_text": "Maqam Bayati"
    },
    "chord_hijaz": {
      "name": "Hijaz Modal Acorde (1–b2–3–5)",
      "description": "[Acorde] Modal voicing spotlighting the iconic b2–3 span of Jins Hijaz (1 – b2 – 3 – 5).",
      "bridge_text": "Maqam Hijaz"
    }
  },
  "fr": {
    "syrian_arabic_c_c": {
      "name": "Standard Arabic / Syrien (C - F - A - d - g - c)",
      "description": "[Accordage] Four upper courses tuned in Perfect Fourths (A-d-g-c), a Majeur Third shift between F and A, and a low C bass course."
    },
    "arabic_classic_f_f": {
      "name": "Classical Arabic (F - A - d - g - c - f)",
      "description": "[Accordage] Traditional tuning featuring a high F4 first course and a low F2 sixth course."
    },
    "arabic_d_c": {
      "name": "Égyptien Arabic (D - G - A - d - g - c)",
      "description": "[Accordage] Low D2 and G2 bass courses providing sympathetic resonance for D-rooted Maqamat (Bayati, Saba, Hijaz, Kurd)."
    },
    "turkish_d_a": {
      "name": "Turc / Greek Standard (D - E - A - B - e - a)",
      "description": "[Accordage] Tuned one whole tone above classical Arabic pitch, featuring Majeur Second intervals between B-A and E-D."
    },
    "iraqi_bashir": {
      "name": "Irakien / Mounir Bashir (C - D - G - c - f - f')",
      "description": "[Accordage] Built on Perfect Fourths from the 5th to 2nd courses with a resonant high F4 octave course."
    },
    "jins_rast": {
      "name": "Jins Rast (Tétracorde)",
      "description": "[Jins] Foundational tetrachord of the Rast family, defined by its neutral third (Sikah ~335 cents)."
    },
    "jins_bayati": {
      "name": "Jins Bayati (Tétracorde)",
      "description": "[Jins] Lyrical and central tetrachord in Arabic music, opening with a 3/4-tone interval."
    },
    "jins_sikah": {
      "name": "Jins Sikah (Trichord)",
      "description": "[Jins] Three-note cell whose tonic itself rests on a quarter-tone pitch (Eb-)."
    },
    "jins_hijaz": {
      "name": "Jins Hijaz (Tétracorde)",
      "description": "[Jins] Tétracorde featuring an expressive augmented second leap (6 quarter tones) between degrees 2 and 3."
    },
    "jins_saba": {
      "name": "Jins Saba (Diminué Tétracorde)",
      "description": "[Jins] Compressed tetrachord with a diminished fourth on the 4th degree and its Ghammaz on the 3rd degree."
    },
    "jins_kurd": {
      "name": "Jins Kurd (Tétracorde)",
      "description": "[Jins] 12-TET tetrachord without quarter tones (Semitone - Whole Tone - Whole Tone), identical to the Phrygian tetrachord."
    },
    "jins_nahawand": {
      "name": "Jins Nahawand (Tétracorde)",
      "description": "[Jins] Standard minor tetrachord (Whole Tone - Semitone - Whole Tone)."
    },
    "jins_ajam": {
      "name": "Jins Ajam (Tétracorde)",
      "description": "[Jins] Standard major tetrachord (Whole Tone - Whole Tone - Semitone)."
    },
    "jins_nikriz": {
      "name": "Jins Nikriz (Pentacorde)",
      "description": "[Jins] Mineur pentachord featuring an augmented second leap between b3 and #4."
    },
    "jins_athar_kurd": {
      "name": "Jins Athar Kurd (Pentacorde)",
      "description": "[Jins] Hybrid pentachord combining a Jins Kurd base with the raised #4 leap of Nikriz."
    },
    "maqam_rast": {
      "name": "Maqam Rast",
      "description": "[Maqam] The central pillar of the Maqam system. Uses a neutral 7th (Awj) ascending and a minor 7th (Ajam) descending.",
      "lower_jins": "Jins Rast (on 1st degree)",
      "upper_jins_asc": "Jins Rast (on 5th degree)",
      "upper_jins_desc": "Jins Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Affirming the Qarar & Neutre 3rd (Sikah)",
          "summary": "Opens on the Qarar (1), ascends to the 5th degree (Ghammaz) through Sikah (3-), and resolves back to the tonic."
        },
        {
          "title": "2. Ghammaz — Development on the 5th Degree (Nawa) & Awj (7-)",
          "summary": "Explores the upper Jins Rast reaching the neutral 7th (7-) and octave before resting on the Ghammaz (5)."
        },
        {
          "title": "3. Qafla (Cadence) — Descending Cadence with b7 (Ajam)",
          "summary": "Replaces the neutral 7th with the minor 7th (b7 / Jins Nahawand) descending and seals the resolution via 3- → 2 → 1."
        }
      ]
    },
    "maqam_bayati": {
      "name": "Maqam Bayati",
      "description": "[Maqam] Deeply expressive Maqam rooted on D (Dukah), featuring a microtonal 2nd degree (Eb-) and Ghammaz on the 4th degree (G).",
      "lower_jins": "Jins Bayati (on 1st degree)",
      "upper_jins_asc": "Jins Nahawand (on 4th degree)",
      "upper_jins_desc": "Jins Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Signature of the Neutre 2nd (2-)",
          "summary": "Weaves around the tonic (1), neutral 2nd (2-), and minor 3rd (b3), establishing the intimate character of Jins Bayati."
        },
        {
          "title": "2. Ghammaz — Pivot on the 4th Degree (Jins Nahawand)",
          "summary": "Steps into the Ghammaz (4), develops the upper minor tetrachord up to b7, and returns to the 4th degree."
        },
        {
          "title": "3. Qafla (Cadence) — Traditional Bayati Resolution",
          "summary": "Descends from the 5th degree through the Ghammaz (4), caresses b3 and 2- with rubato, and rests on the Qarar."
        }
      ]
    },
    "maqam_saba": {
      "name": "Maqam Saba",
      "description": "[Maqam] Renowned for its poignant, spiritual atmosphere; features a diminished fourth (b4) and an overlapping Jins Hijaz on the 3rd degree.",
      "lower_jins": "Jins Saba (on 1st degree)",
      "upper_jins_asc": "Jins Hijaz (on 3rd degree)",
      "upper_jins_desc": "Jins Hijaz (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Tension of the Diminué 4th (b4)",
          "summary": "Exposes the compressed 1 – 2- – b3 – b4 core, highlighting the downward pull of b4 toward the Ghammaz (b3)."
        },
        {
          "title": "2. Ghammaz — Jins Hijaz on the 3rd Degree (b3)",
          "summary": "From the Ghammaz (b3), ascends through the characteristic Hijaz leap b4 → 5 → b6."
        },
        {
          "title": "3. Qafla (Cadence) — Dramatic Rest on the Qarar",
          "summary": "Circles the Ghammaz (b3) and glides down through the neutral 2nd (2-) into the tonic."
        }
      ]
    },
    "maqam_hijaz": {
      "name": "Maqam Hijaz",
      "description": "[Maqam] Combines a lower Jins Hijaz with Jins Rast ascending (neutral 6th) and Jins Nahawand descending (Phrygian Dominant).",
      "lower_jins": "Jins Hijaz (on 1st degree)",
      "upper_jins_asc": "Jins Rast (on 4th degree)",
      "upper_jins_desc": "Jins Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — The Augmenté 2nd Leap (b2 ↔ 3)",
          "summary": "Highlights the magnetic tension between b2 and the major 3rd, resolving into the Ghammaz (4) and back to the Qarar."
        },
        {
          "title": "2. Ghammaz — Ascent with Jins Rast (Neutre 6th)",
          "summary": "From the Ghammaz (4), rises to the 5th degree and touches the neutral 6th (6-) toward b7."
        },
        {
          "title": "3. Qafla (Cadence) — Descent with b6 (Nahawand) → b2 → 1",
          "summary": "Uses b6 on the descent, crosses the signature 3 → b2 interval, and closes on the tonic."
        }
      ]
    },
    "maqam_nahawand": {
      "name": "Maqam Nahawand",
      "description": "[Maqam] Free of quarter tones; alternates between Harmonic Mineur ascending and Natural Mineur (Aeolian) descending.",
      "lower_jins": "Jins Nahawand (on 1st degree)",
      "upper_jins_asc": "Jins Hijaz (on 5th degree)",
      "upper_jins_desc": "Jins Kurd (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Clarity of the Mineur Tétracorde",
          "summary": "Outlines the lyrical 1 – b3 – 5 arpeggio and settles on the minor 3rd and tonic."
        },
        {
          "title": "2. Ghammaz — Jins Hijaz on the 5th Degree (Leading Tone 7)",
          "summary": "From the 5th degree, highlights the b6 → 7 leap resolving brightly into the octave."
        },
        {
          "title": "3. Qafla (Cadence) — Natural Descent with b7",
          "summary": "Relaxes the leading tone to b7 on the descent and concludes on the Qarar."
        }
      ]
    },
    "maqam_kurd": {
      "name": "Maqam Kurd",
      "description": "[Maqam] Structurally equivalent to the Phrygian Mode, articulated through the interplay between Jins Kurd (D) and Jins Nahawand (G).",
      "lower_jins": "Jins Kurd (on 1st degree)",
      "upper_jins_asc": "Jins Nahawand (on 4th degree)",
      "upper_jins_desc": "Jins Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Phrygian Appoggiatura (b2 → 1)",
          "summary": "Opens by affirming the 4th degree (Ghammaz) and descends through b3 and b2 (Kurdi) to the tonic."
        },
        {
          "title": "2. Ghammaz — Expansion on the 4th Degree",
          "summary": "Melodically develops the upper Jins Nahawand up to b7."
        },
        {
          "title": "3. Qafla (Cadence) — Characteristic Kurdi Cadence",
          "summary": "Lingers on the b2 degree before resolving definitively to the tonic."
        }
      ]
    },
    "maqam_sikah": {
      "name": "Maqam Sikah",
      "description": "[Maqam] Tonic positioned on the quarter-tone Sikah (Eb-), with its Ghammaz on the 3rd degree (natural G).",
      "lower_jins": "Jins Sikah (on 1st degree)",
      "upper_jins_asc": "Jins Rast (on 3rd degree)",
      "upper_jins_desc": "Jins Rast (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Affirming the Microtonal Tonic",
          "summary": "Circles the quarter-tone tonic (1) and leans on the Ghammaz (3)."
        },
        {
          "title": "2. Ghammaz — Jins Rast on the 3rd Degree",
          "summary": "From the 3rd degree, ascends through the 4th and microtonal 5th degrees."
        },
        {
          "title": "3. Qafla (Cadence) — Return to Sikah",
          "summary": "Smoothly resolves 3 → 2 → 1 onto the microtonal tonic."
        }
      ]
    },
    "maqam_huzam": {
      "name": "Maqam Huzam",
      "description": "[Maqam] Most beloved member of the Sikah family; pairs the microtonal Eb- tonic with Jins Hijaz on G.",
      "lower_jins": "Jins Sikah (on 1st degree)",
      "upper_jins_asc": "Jins Hijaz (on 3rd degree)",
      "upper_jins_desc": "Jins Rast (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Luminous Sikah Trichord",
          "summary": "Establishes the microtonal tonic and the pivot on the 3rd degree (G)."
        },
        {
          "title": "2. Ghammaz — Hijaz Leap on the 3rd Degree",
          "summary": "Explores the signature b4 → 5 → 6 Hijaz leap starting from the Ghammaz."
        },
        {
          "title": "3. Qafla (Cadence) — Classical Huzam Cadence",
          "summary": "Descends from the 5th degree through the Ghammaz (3) to final rest."
        }
      ]
    },
    "maqam_nikriz": {
      "name": "Maqam Nikriz",
      "description": "[Maqam] Equivalent to Dorian #4 (4th mode of Harmonic Mineur), built on a lower Nikriz pentachord.",
      "lower_jins": "Jins Nikriz (on 1st degree)",
      "upper_jins_asc": "Jins Nahawand (on 5th degree)",
      "upper_jins_desc": "Jins Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Nikriz Pentacorde (b3 ↔ #4)",
          "summary": "Highlights the augmented 2nd leap between b3 and #4 resolving into the Ghammaz (5)."
        },
        {
          "title": "2. Ghammaz — Jins Nahawand on the 5th Degree",
          "summary": "From the 5th degree, rises through the major 6th and b7 to the octave."
        },
        {
          "title": "3. Qafla (Cadence) — Resolution via #4 and b3",
          "summary": "Returns from the Ghammaz (5) articulating the #4 → b3 → 2 → 1 path."
        }
      ]
    },
    "maqam_nawa_athar": {
      "name": "Maqam Nawa Athar",
      "description": "[Maqam] Features two augmented 2nd leaps within a single octave (Nikriz + Hijaz). Identical to the Hungarian Mineur scale.",
      "lower_jins": "Jins Nikriz (on 1st degree)",
      "upper_jins_asc": "Jins Hijaz (on 5th degree)",
      "upper_jins_desc": "Jins Hijaz (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Double Chromatic Tension",
          "summary": "Ascends through the Nikriz pentachord (1 – 2 – b3 – #4 – 5), creating strong pull toward the Ghammaz."
        },
        {
          "title": "2. Ghammaz — Second Augmenté Leap (b6 ↔ 7)",
          "summary": "On the 5th degree, articulates the second augmented interval (b6 → 7) closing on the octave."
        },
        {
          "title": "3. Qafla (Cadence) — Dramatic Symmetric Descent",
          "summary": "Chains both augmented leaps downward into the final tonic resolution."
        }
      ]
    },
    "maqam_ajam": {
      "name": "Maqam Ajam",
      "description": "[Maqam] Equivalent to the Majeur Gamme (Ionian) ascending, often flexing the minor 7th (Mixolydian) in descending cadences.",
      "lower_jins": "Jins Ajam (on 1st degree)",
      "upper_jins_asc": "Jins Ajam (on 5th degree)",
      "upper_jins_desc": "Jins Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Brilliance of the Ajam Triade (1 - 3 - 5)",
          "summary": "Establishes the bright character of Jins Ajam resting on the major 3rd and 5th degree (Ghammaz)."
        },
        {
          "title": "2. Ghammaz — Ascent with Majeur 7th (7)",
          "summary": "Reaches the octave energetically through the leading tone (7) above the 5th degree."
        },
        {
          "title": "3. Qafla (Cadence) — Descending Inflection with b7",
          "summary": "Softens the descent by introducing the minor 7th (b7) before closing on the Qarar."
        }
      ]
    },
    "mode_ionian": {
      "name": "[Greek Mode] Ionian (Natural Majeur)",
      "description": "[Mode] Standard Majeur mode. Characteristic note: Perfect 4th.",
      "bridge_text": "Maqam Ajam (Ascending)"
    },
    "mode_dorian": {
      "name": "[Greek Mode] Dorian",
      "description": "[Mode] Mineur mode featuring a characteristic Majeur 6th (18q).",
      "bridge_text": "Maqam Nahawand (Majeur 6th Variant)"
    },
    "mode_phrygian": {
      "name": "[Greek Mode] Phrygian",
      "description": "[Mode] Mineur mode with a characteristic minor 2nd (b2). Exact mirror of Maqam Kurd.",
      "bridge_text": "Maqam Kurd (Identical)"
    },
    "mode_lydian": {
      "name": "[Greek Mode] Lydian",
      "description": "[Mode] Majeur mode featuring a characteristic augmented 4th (#4).",
      "bridge_text": "Maqam Nikriz (shares #4)"
    },
    "mode_mixolydian": {
      "name": "[Greek Mode] Mixolydian",
      "description": "[Mode] Majeur mode with a minor 7th (b7). Matches the descending path of Maqam Ajam.",
      "bridge_text": "Maqam Ajam (Descending)"
    },
    "mode_aeolian": {
      "name": "[Greek Mode] Aeolian (Natural Mineur)",
      "description": "[Mode] Natural minor scale with a characteristic b6.",
      "bridge_text": "Maqam Nahawand (Descending)"
    },
    "mode_locrian": {
      "name": "[Greek Mode] Locrian",
      "description": "[Mode] Half-diminished mode with b2 and b5.",
      "bridge_text": "Maqam Saba (related via dim 4th / b5)"
    },
    "scale_harmonic_minor": {
      "name": "[Altered Mineur] Harmonic Mineur",
      "description": "[Gamme] Identical to ascending Maqam Nahawand (Jins Nahawand + Jins Hijaz).",
      "bridge_text": "Maqam Nahawand (Ascending)"
    },
    "scale_phrygian_dom": {
      "name": "[Altered Mineur] Phrygian Dominant",
      "description": "[Gamme] 5th mode of Harmonic Mineur. Exact structure of 12-TET Maqam Hijaz.",
      "bridge_text": "Maqam Hijaz (Descending)"
    },
    "scale_double_harmonic": {
      "name": "[Altered Mineur] Double Harmonic (Byzantine)",
      "description": "[Gamme] Two symmetric Hijaz tetrachords (1 - b2 - 3 - 4 - 5 - b6 - 7).",
      "bridge_text": "Maqam Hijaz Kar (Hijaz + Hijaz)"
    },
    "scale_hungarian_minor": {
      "name": "[Altered Mineur] Hungarian Mineur",
      "description": "[Gamme] Harmonic minor with #4. Exact equivalent of Maqam Nawa Athar.",
      "bridge_text": "Maqam Nawa Athar (Identical)"
    },
    "sym_whole_tone": {
      "name": "[Symmetric] Whole Tone (Hexatonic)",
      "description": "[Symétrique] Continuous symmetry every whole tone (4 quarter tones). Generates uniform diagonal shapes across 4th-tuned courses."
    },
    "sym_dim_wh": {
      "name": "[Symmetric] Diminué (Whole - Half)",
      "description": "[Symétrique] Octatonic scale symmetric every minor 3rd (6 quarter tones). Symmetry axes highlighted in gold."
    },
    "sym_dim_hw": {
      "name": "[Symmetric] Dominant Diminué (Half - Whole)",
      "description": "[Symétrique] Dominant octatonic. Its first 4 degrees form Jins Saba Zamzama.",
      "bridge_text": "Jins Saba Zamzama (first 4 degrees)"
    },
    "sym_augmented": {
      "name": "[Symmetric] Augmenté (Hexatonic)",
      "description": "[Symétrique] Symmetric every Majeur 3rd (8 quarter tones). Ideal for exploring the F-A shift between the 5th and 4th courses."
    },
    "sym_chromatic_12": {
      "name": "[Symmetric] Western Chromatic (12-TET)",
      "description": "[Symétrique] All 12 tempered semitones for 4-finger-per-course mechanical workouts."
    },
    "sym_arab_24": {
      "name": "[Symmetric] Full Microtonal Grid (24-TET)",
      "description": "[Symétrique] Complete map of all 24 quarter tones per octave."
    },
    "chord_oud_power": {
      "name": "[Oud Modal] Open Fifth / Drone (1 - 5 - 8)",
      "description": "[Accord] Traditional Oud accompaniment voicing (no 3rd), preserving the microtonal purity of the melody.",
      "bridge_text": "Universal (All Maqamat)"
    },
    "chord_rast_triad": {
      "name": "[Microtonal] Rast Neutre Triade (1 - 3- - 5)",
      "description": "[Accord] Triade with a Neutre Third (Sikah at 7q / ~335 cents). Neither major nor minor — authentic Rast sonority.",
      "bridge_text": "Maqam Rast / Jins Rast"
    },
    "chord_rast_7": {
      "name": "[Microtonal] Rast Neutre 7th (1 - 3- - 5 - 7-)",
      "description": "[Accord] Microtonal tetrad combining the neutral 3rd (Sikah) and neutral 7th (Awj).",
      "bridge_text": "Maqam Rast (Ascending with Awj)"
    },
    "chord_bayati_modal": {
      "name": "[Microtonal] Bayati Modal Cluster (1 - 2- - 4 - 5)",
      "description": "[Accord] Suspendu voicing with a neutral 2nd (3q) and perfect 4th (Ghammaz), ideal for Bayati cadences.",
      "bridge_text": "Maqam Bayati"
    },
    "chord_hijaz_modal": {
      "name": "[Oud Modal] Hijaz Accord (1 - b2 - 3 - 5)",
      "description": "[Accord] Majeur triad with an added minor 2nd (b2), spotlighting the signature augmented 2nd of Hijaz.",
      "bridge_text": "Maqam Hijaz"
    },
    "chord_saba_modal": {
      "name": "[Microtonal] Saba Diminué (1 - 2- - b3 - b4)",
      "description": "[Accord] Dramatic voicing containing the neutral 2nd (3q), minor 3rd (6q), and diminished 4th (8q = Ghammaz).",
      "bridge_text": "Maqam Saba"
    },
    "chord_sikah_modal": {
      "name": "[Microtonal] Sikah / Huzam Accord (1 - 3- - 5-)",
      "description": "[Accord] Built on the microtonal Sikah tonic (Eb-) with natural G (7q) and natural Bb (14q).",
      "bridge_text": "Maqam Sikah / Huzam"
    },
    "chord_sus4": {
      "name": "[Oud Modal] Suspendu Sus4 (1 - 4 - 5)",
      "description": "[Accord] Replaces the 3rd with a perfect 4th, avoiding clashes with quarter tones in the melody.",
      "bridge_text": "Neutre accompaniment for Bayati, Kurd & Rast"
    },
    "chord_sus2": {
      "name": "[Oud Modal] Suspendu Sus2 (1 - 2 - 5)",
      "description": "[Accord] Open fifth-and-second sonority, highly idiomatic across open Oud courses.",
      "bridge_text": "Open accompaniment for Nahawand & Rast"
    },
    "chord_quartal": {
      "name": "[Oud Modal] Quartal Voicing (1 - 4 - b7)",
      "description": "[Accord] Stacked perfect fourths exploiting the natural symmetry of the Oud's tuning."
    },
    "chord_maj": {
      "name": "[Triade] Majeur (1 - 3 - 5)",
      "description": "[Accord] Fundamental major triad (Tonique, Majeur 3rd at 8q, Perfect 5th at 14q).",
      "bridge_text": "Maqam Ajam / Jins Ajam"
    },
    "chord_min": {
      "name": "[Triade] Mineur (1 - b3 - 5)",
      "description": "[Accord] Fundamental minor triad (Tonique, Mineur 3rd at 6q, Perfect 5th at 14q).",
      "bridge_text": "Maqam Nahawand / Kurd"
    },
    "chord_dim": {
      "name": "[Triade] Diminué (1 - b3 - b5)",
      "description": "[Accord] Symmetric triad of stacked minor thirds (0q, 6q, 12q).",
      "bridge_text": "Jins Saba Zamzama / Locrian"
    },
    "chord_aug": {
      "name": "[Triade] Augmenté (1 - 3 - #5)",
      "description": "[Accord] Symmetric triad of stacked major thirds (0q, 8q, 16q)."
    },
    "chord_dom7": {
      "name": "[Tetrad] Dominant 7th — 7 (1 - 3 - 5 - b7)",
      "description": "[Accord] Majeur-minor 7th dominant tetrad. Direct harmonic foundation for Jins Hijaz.",
      "bridge_text": "Maqam Hijaz (Tonic Harmony)"
    },
    "chord_maj7": {
      "name": "[Tetrad] Majeur 7th — Maj7 (1 - 3 - 5 - 7)",
      "description": "[Accord] Majeur tetrad with a major 7th (22q).",
      "bridge_text": "Maqam Ajam"
    },
    "chord_min7": {
      "name": "[Tetrad] Mineur 7th — m7 (1 - b3 - 5 - b7)",
      "description": "[Accord] Mineur tetrad with a minor 7th.",
      "bridge_text": "Maqam Nahawand (Descending) / Kurd"
    },
    "chord_m7b5": {
      "name": "[Tetrad] Half-Diminué — m7b5 (1 - b3 - b5 - b7)",
      "description": "[Accord] Half-diminished chord, ideal for harmonizing cadences in Saba and Lami.",
      "bridge_text": "Maqam Lami / Saba"
    },
    "cad_rast": {
      "name": "Qafla (Cadence) Maqam Rast (I - IV - V - bVII - I)",
      "description": "[Cadence] Classical modal cadence for Maqam Rast: departs from the neutral tonic triad (Rast), moves to IV (Jaharkah), touches the Ghammaz on V (Nawa), and uses the descending bVII major chord (Ajam) to resolve to the Qarar.",
      "roles": [
        "Tonic w/ Neutre 3rd",
        "Subdominant (Jaharkah)",
        "Modal Pivot (Nawa)",
        "Subtonic (Ajam)",
        "Final Resolution"
      ]
    },
    "cad_bayati": {
      "name": "Qafla (Cadence) Maqam Bayati (I - iv - bVII - v - I)",
      "description": "[Cadence] Traditional Bayati cadence: affirms the microtonal tonic cluster (Dukah), rises to Jins Nahawand on the 4th degree (Ghammaz on G), leans on the major subtonic (C), and resolves with a modal suspension.",
      "roles": [
        "Bayati Tonic",
        "2nd Jins (Nahawand)",
        "Subtonic Support",
        "Dominant Suspension",
        "Final Rest (Dukah)"
      ]
    },
    "cad_hijaz": {
      "name": "Qafla (Cadence) Maqam Hijaz / Andalusian (I - iv - bIII - bII - I)",
      "description": "[Cadence] Iconic descending progression of the Hijaz family and Mediterranean/Andalusian repertoire: descends stepwise from the Ghammaz (iv) through the Neapolitan bII to rest on the Majeur/Hijaz tonic.",
      "roles": [
        "Hijaz Center",
        "4th-Degree Pivot",
        "Modal Descent",
        "Phrygian b2 Tension",
        "Majeur/Hijaz Resolution"
      ]
    },
    "cad_saba": {
      "name": "Qafla (Cadence) Maqam Saba (i° - bIII - bVII - bII - i°)",
      "description": "[Cadence] Reflects the unique tension of Maqam Saba: starts on the compressed tetrachord (diminished 4th), illuminates the Ghammaz on bIII (Jins Hijaz on F), and returns via bII to the Saba tonic.",
      "roles": [
        "Saba Tonic",
        "Jins Hijaz on 3rd Degree",
        "Low Passing Accord",
        "Semitone Approach",
        "Saba Resolution"
      ]
    },
    "cad_nahawand": {
      "name": "Qafla (Cadence) Maqam Nahawand (i - iv - bVI - V7 - i)",
      "description": "[Cadence] Dramatic Nahawand cadence: explores the minor subdominant, the lyrical bVI degree, and uses Jins Hijaz on the 5th degree (V7 with leading tone) to seal the minor tonic resolution.",
      "roles": [
        "Nahawand Tonic",
        "Mineur Subdominant",
        "Lyrical Expansion",
        "Dominant Jins Hijaz",
        "Mineur Resolution"
      ]
    },
    "cad_kurd": {
      "name": "Qafla (Cadence) Maqam Kurd / Phrygian (i - iv - bVII - bII - i)",
      "description": "[Cadence] Smooth 12-TET Phrygian cadence defined by the bII Majeur chord (one semitone above the root) resolving into the minor/sus4 Qarar.",
      "roles": [
        "Kurd Tonic",
        "4th-Degree Pivot",
        "Modal Support",
        "b2 → 1 Cadence",
        "Kurd Rest"
      ]
    },
    "cad_sikah": {
      "name": "Qafla (Cadence) Maqam Sikah / Huzam (I- - III - II - bVII- - I-)",
      "description": "[Cadence] Cadence rooted on a quarter tone (Eb-): articulates the Ghammaz on the 3rd degree (G with Jins Hijaz/Rast), passes through F major, and resolves to the microtonal Sikah tonic.",
      "roles": [
        "Quarter-Tone Tonic",
        "Pivot on G (Nawa)",
        "F Majeur Support",
        "Low Subtonic",
        "Sikah Resolution"
      ]
    },
    "cad_nikriz": {
      "name": "Qafla (Cadence) Maqam Nikriz (i - II7 - v - bVII - i)",
      "description": "[Cadence] Spotlights the characteristic raised 4th (#4) of the Nikriz pentachord via the Majeur/Dominant II7 chord paired with the minor Ghammaz on v.",
      "roles": [
        "Nikriz Tonic",
        "#4 Highlight",
        "Jins Nahawand on 5th",
        "Descending Cadence",
        "Final Rest"
      ]
    },
    "cad_nawa_athar": {
      "name": "Qafla (Cadence) Maqam Nawa Athar (i - #iv° - V - bVI - i)",
      "description": "[Cadence] Explores the double augmented second (Nikriz + Hijaz): creates strong chromatic pull between #iv° and V (Jins Hijaz) before resolving to the minor tonic.",
      "roles": [
        "Nawa Athar Tonic",
        "Leading Tone to Ghammaz",
        "Jins Hijaz on 5th Degree",
        "Modal Deception (Hisar)",
        "Dramatic Resolution"
      ]
    },
    "cad_ajam": {
      "name": "Qafla (Cadence) Maqam Ajam (I - IV - bVII - V7 - I)",
      "description": "[Cadence] Blends bright major tonality with the signature descending minor 7th inflection (bVII chord) before final dominant preparation.",
      "roles": [
        "Ajam Tonic",
        "Subdominant",
        "Descending Inflection",
        "Dominant (5th Degree)",
        "Majeur Resolution"
      ]
    },
    "iqa_maqsum": {
      "name": "Maqsum (4/4) — Pillar of Arabic Music",
      "description": "[Rythme Iqa'] The most fundamental rhythmic cycle in classical and folk Arabic music (DUM TAK - TAK DUM - TAK -)."
    },
    "iqa_baladi": {
      "name": "Baladi / Masmoudi Saghir (4/4)",
      "description": "[Rythme Iqa'] Characterized by two consecutive low DUM strokes at the opening (DUM DUM - TAK DUM - TAK -)."
    },
    "iqa_samai_thaqil": {
      "name": "Samai Thaqil (10/8 — 3 + 2 + 2 + 3)",
      "description": "[Rythme Iqa'] Noble asymmetric cycle in 10/8 (grouped 3+2+2+3), foundation of instrumental Samai compositions."
    },
    "iqa_aqsaq": {
      "name": "Aqsaq / Aksak (9/8) — Turc",
      "description": "[Rythme Iqa'] Limping 9/8 (2+2+2+3) Ottoman rhythmic cycle for Semai and Anatolian melodies."
    },
    "iqa_saidi": {
      "name": "Saidi (4/4) — Upper Egypt",
      "description": "[Rythme Iqa'] Energetic cousin of Maqsum featuring two DUM strokes in the middle of the bar (DUM TAK - DUM DUM - TAK -)."
    },
    "iqa_jurjina": {
      "name": "Jurjina (10/8) — Iraq / Baghdad",
      "description": "[Rythme Iqa'] Signature Irakien 10/8 asymmetric groove with spacious trailing rests."
    },
    "iqa_malfuf": {
      "name": "Malfuf / Laff (2/4)",
      "description": "[Rythme Iqa'] Circular binary cycle used in lively introductions and Taqsim transitions."
    },
    "scale_pentatonic_minor": {
      "name": "Mineur Pentatonic (1 – b3 – 4 – 5 – b7)",
      "description": "[Gamme] Universal 5-note semitone-free scale; foundation of Blues, Folk, Rock, and open Oud improvisation.",
      "bridge_text": "Maqam Nahawand"
    },
    "scale_pentatonic_major": {
      "name": "Majeur Pentatonic (1 – 2 – 3 – 5 – 6)",
      "description": "[Gamme] Bright 5-note scale heard across global folk, Celtic, East Asian, and Brazilian melodies.",
      "bridge_text": "Maqam Ajam"
    },
    "scale_blues": {
      "name": "Blues Gamme (1 – b3 – 4 – b5 – 5 – b7)",
      "description": "[Gamme] Mineur pentatonic plus the b5 blue note (tritone), ideal for expressive glides on a fretless Oud.",
      "bridge_text": "Maqam Nahawand"
    },
    "scale_blues_micro": {
      "name": "Microtonal Blues 24-TET (Neutre 3- & 7-)",
      "description": "[Gamme] Harnesses the fretless Oud neck to play authentic neutral 3rd and 7th blue notes of Delta & Sahel Blues.",
      "bridge_text": "Maqam Rast"
    },
    "scale_lydian_b7": {
      "name": "Lydian b7 (Northeastern Brazilian / Acoustic)",
      "description": "[Gamme] Gamme with #4 and b7 (4th mode of Melodic Mineur), signature of Brazilian Baião, rabeca, and modern Jazz.",
      "bridge_text": "Maqam Ajam"
    },
    "scale_melodic_minor": {
      "name": "Melodic Mineur (Jazz Mineur)",
      "description": "[Gamme] Mineur mode with natural 6th and major 7th, cornerstone of contemporary Jazz harmony.",
      "bridge_text": "Maqam Nahawand"
    },
    "scale_phrygian_dominant": {
      "name": "Phrygian Dominant (Flamenco / 12-TET Hijaz)",
      "description": "[Gamme] 5th mode of Harmonic Mineur (1 – b2 – 3 – 4 – 5 – b6 – b7), direct bridge across Hijaz, Flamenco, and Rebetiko.",
      "bridge_text": "Maqam Hijaz"
    },
    "iqa_chiftetelli": {
      "name": "Chiftetelli / Tsifteteli (8/4 — Aegean & Levant)",
      "description": "[Rythme Iqa'] Slow, swaying 8/4 cycle shared by Greek Rebetiko, Anatolian, and Levantine traditions."
    },
    "iqa_rumba_flamenca": {
      "name": "Tangos / Rumba Flamenca (4/4 — Andalusia)",
      "description": "[Rythme Iqa'] Driving 4/4 Andalusian compás suited to Flamenco phrasing and Oud-guitar fusion."
    },
    "iqa_baiao": {
      "name": "Baião / Zabumba (2/4 — Northeastern Brazil)",
      "description": "[Rythme Iqa'] Syncopated 2/4 zabumba pulse from Northeastern Brazil, pairing naturally with Lydian b7."
    },
    "iqa_waltz_34": {
      "name": "Triple Pulse / Waltz (3/4 — Universal)",
      "description": "[Rythme Iqa'] Balanced 3/4 cycle for European folk, Renaissance dance forms, and contemporary Jazz waltzes."
    },
    "maqam_hijaz_kar": {
      "name": "Maqam Hijaz Kar",
      "description": "[Maqam] Symmetrical dramatic Maqam mirroring Jins Hijaz on both Qarar (C) and Ghammaz (G) with twin augmented-second leaps.",
      "lower_jins": "Jins Hijaz (1 – b2 – 3 – 4)",
      "upper_jins_asc": "Upper Jins Hijaz (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Upper Jins Hijaz (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Double Hijaz Symmetry",
          "summary": "Establishes lower Jins Hijaz and illuminates the upper Hijaz on Ghammaz G."
        }
      ]
    },
    "maqam_bayati_shuri": {
      "name": "Maqam Bayati Shuri",
      "description": "[Maqam] Passionate Bayati cousin pairing lower Jins Bayati (D) with upper Jins Hijaz starting on the 4th degree (G).",
      "lower_jins": "Jins Bayati (1 – 2- – b3 – 4)",
      "upper_jins_asc": "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
      "upper_jins_desc": "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
      "sayr_phrases": [
        {
          "title": "1. Bayati → Hijaz on Ghammaz",
          "summary": "Opens on the neutral 2nd (2-) and contrasts sharply with the Hijaz leap above the 4th."
        }
      ]
    },
    "maqam_suznak": {
      "name": "Maqam Suznak",
      "description": "[Maqam] Celebrated Rast family member combining the noble lower Rast pentachord (C) with dramatic upper Jins Hijaz on the 5th (G).",
      "lower_jins": "Jins Rast (1 – 2 – 3- – 4 – 5)",
      "upper_jins_asc": "Jins Hijaz on 5th (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Jins Hijaz on 5th (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Rast → Hijaz on 5th",
          "summary": "Establishes the neutral 3rd (3-) and opens the Hijaz color above Ghammaz G."
        }
      ]
    },
    "maqam_jiharkah": {
      "name": "Maqam Jiharkah",
      "description": "[Maqam] Bright, serene Maqam centered on F (Jaharkah), uniting a major lower pentachord with a neutral 7th (7-) ascending.",
      "lower_jins": "Jins Jiharkah (1 – 2 – 3 – 4 – 5)",
      "upper_jins_asc": "Upper Jins Rast (5 – 6 – 7- – 8)",
      "upper_jins_desc": "Jins Nahawand (5 – 6 – b7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Solar Opening on Jaharkah",
          "summary": "Presents the major pentachord shaded by a microtonal neutral 7th ascending."
        }
      ]
    },
    "maqam_athar_kurd": {
      "name": "Maqam Athar Kurd",
      "description": "[Maqam] Modern cinematic Maqam combining a Kurd opening with a raised 4th (#4) and upper Jins Hijaz.",
      "lower_jins": "Jins Athar Kurd (1 – b2 – b3 – #4 – 5)",
      "upper_jins_asc": "Upper Jins Hijaz (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Upper Jins Hijaz (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. b3 – #4 – 5 Leap",
          "summary": "Highlights the dramatic chromaticism across b2, b3, and #4 before settling on the 5th."
        }
      ]
    },
    "maqam_nahawand_murassah": {
      "name": "Maqam Nahawand Murassah",
      "description": "[Maqam] Jewel-inlaid Nahawand with a diminished 5th (Gb): classic minor lower tetrachord plus Jins Hijaz on the 4th.",
      "lower_jins": "Jins Nahawand (1 – 2 – b3 – 4)",
      "upper_jins_asc": "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
      "upper_jins_desc": "Jins Hijaz on 4th (4 – b5 – 6 – b7)",
      "sayr_phrases": [
        {
          "title": "1. Nahawand Murassah (b5)",
          "summary": "Rises through minor and illuminates the b5–6 Hijaz leap over the 4th degree."
        }
      ]
    },
    "maqam_saba_zamzam": {
      "name": "Maqam Saba Zamzam",
      "description": "[Maqam] 12-TET sibling of Maqam Saba replacing the neutral 2nd with b2 while preserving the poignant diminished 4th (b4).",
      "lower_jins": "Jins Saba Zamzam (1 – b2 – b3 – b4)",
      "upper_jins_asc": "Jins Hijaz on b3 (b3 – b4 – 5 – b6)",
      "upper_jins_desc": "Jins Hijaz on b3 (b3 – b4 – 5 – b6)",
      "sayr_phrases": [
        {
          "title": "1. Saba Zamzam Lament",
          "summary": "Alternates between b3 and the diminished 4th (b4) before resolving b2 → 1."
        }
      ]
    },
    "iqa_wahda": {
      "name": "Wahda (4/4) — Classic Lyrical",
      "description": "[Rythme Iqa'] Spacious 4/4 cycle anchored by a single deep opening Dum for vocal improvisation and Tarab."
    },
    "iqa_masmudi_kabir": {
      "name": "Masmudi Kabir (8/4) — Majestic",
      "description": "[Rythme Iqa'] Grand 16-subdivision cycle opening with twin Dums for stately Muwashahat and classical Égyptien repertoire."
    },
    "scale_persian_shur": {
      "name": "Dastgah Shur / Raga Kafi (Persian Microtonal)",
      "description": "[Gamme] Foundational Persian mode featuring a koron neutral 2nd (2-) and meditative b6–b7 upper color, closely linked to Maqam Bayati.",
      "bridge_text": "Maqam Bayati"
    },
    "scale_raga_bhairav_chahargah": {
      "name": "Raga Bhairav / Dastgah Chahargah (India / Persia)",
      "description": "[Gamme] Devotional double-harmonic mode (1 – b2 – 3 – 4 – 5 – b6 – 7) bridging Hindustani Raga Bhairav, Persian Chahargah, and Maqam Hijaz Kar.",
      "bridge_text": "Maqam Hijaz Kar"
    },
    "iqa_chaabi_68": {
      "name": "Chaabi / Gnawa (6/8 — Maghreb)",
      "description": "[Rythme Iqa'] Hypnotic North African 6/8 ternary groove bridging Andalusian Oud, Chaabi, and Gnawa bass ostinatos."
    },
    "iqa_jazz_swing": {
      "name": "Jazz Swing (4/4 — Ride / Contretemps)",
      "description": "[Rythme] Balancement swing 4/4 marquant les temps 2 et 4 pour les standards de jazz, le blues mineur et le trio d'Oud."
    },
    "iqa_bossa_nova": {
      "name": "Bossa Nova (4/4 — Clave Brésilienne)",
      "description": "[Rythme] Groove syncopé 4/4 de Bossa Nova brésilienne alliant pulsation grave chaleureuse et clave discrète."
    },
    "scale_ionian": {
      "name": "Ionian Mode (Majeur)",
      "description": "[Gamme] Diatonic major scale (12-TET), structural counterpart to Maqam Ajam.",
      "bridge_text": "Maqam Ajam"
    },
    "scale_dorian": {
      "name": "Dorian Mode",
      "description": "[Gamme] Mineur mode with a raised natural 6th (1 – 2 – b3 – 4 – 5 – 6 – b7), essential for modal Jazz and folk fusion.",
      "bridge_text": "Maqam Nahawand / Bayati"
    },
    "scale_phrygian": {
      "name": "Phrygian Mode",
      "description": "[Gamme] Mineur mode with a flat 2nd (1 – b2 – b3 – 4 – 5 – b6 – b7), sharing the exact lower tetrachord of Maqam Kurd.",
      "bridge_text": "Maqam Kurd"
    },
    "scale_aeolian": {
      "name": "Aeolian Mode (Natural Mineur)",
      "description": "[Gamme] Natural minor scale (1 – 2 – b3 – 4 – 5 – b6 – b7), corresponding to descending Maqam Nahawand.",
      "bridge_text": "Maqam Nahawand"
    },
    "chord_neutral": {
      "name": "Neutre Triade (Rast: 1 – 3- – 5)",
      "description": "[Accord] Signature microtonal triad featuring the neutral 3rd (3-), ideal for arpeggiated Rast cadences.",
      "bridge_text": "Maqam Rast"
    },
    "chord_power5": {
      "name": "Power Voicing / Open Fifth (1 – 5)",
      "description": "[Accord] Open fifth dyad without a 3rd, providing a neutral modal anchor over any Maqam or global groove.",
      "bridge_text": "Modal Drone"
    },
    "iqa_ayyub": {
      "name": "Ayyub / Zar (2/4) — Trance",
      "description": "[Rythme Iqa'] Hypnotic 2/4 syncopated groove (D · · K D · T ·) used in Sufi dhikr, folk dances, and energetic Longa passages."
    },
    "chord_dim7": {
      "name": "Diminué 7th (dim7)",
      "description": "[Accord] Symmetrical stack of minor 3rds (1 – b3 – b5 – bb7) for modulations and Choro.",
      "bridge_text": "Maqam Hijaz / Nawa Athar"
    },
    "chord_mmaj7": {
      "name": "Mineur Majeur 7th (mMaj7)",
      "description": "[Accord] Dramatic minor-major tetrad (1 – b3 – 5 – 7), signature of ascending Nahawand.",
      "bridge_text": "Maqam Nahawand"
    },
    "chord_6": {
      "name": "Majeur 6th (6)",
      "description": "[Accord] Warm major sixth chord (1 – 3 – 5 – 6) for Bossa Nova, Choro, and Ajam cadences.",
      "bridge_text": "Maqam Ajam"
    },
    "chord_min6": {
      "name": "Mineur 6th (m6)",
      "description": "[Accord] Dorian/melodic minor chord (1 – b3 – 5 – 6), expressive in Oud Trio & Brazilian music.",
      "bridge_text": "Dorian Mode"
    },
    "chord_7sus4": {
      "name": "Dominant 7sus4",
      "description": "[Accord] Open modal dominant (1 – 4 – 5 – b7) offering smooth transition without 3rd clash.",
      "bridge_text": "Maqam Rast (Ghammaz)"
    },
    "chord_add9": {
      "name": "Majeur add9",
      "description": "[Accord] Majeur triad colored by the 2nd/9th (1 – 2 – 3 – 5), spacious for arpeggios.",
      "bridge_text": "Maqam Ajam"
    },
    "chord_madd9": {
      "name": "Mineur add9 (madd9)",
      "description": "[Accord] Lyrical minor triad with 9th (1 – 2 – b3 – 5), modern Nahawand color.",
      "bridge_text": "Maqam Nahawand"
    },
    "chord_7b9": {
      "name": "Dominant 7(b9) — Hijaz / Flamenco",
      "description": "[Accord] Dominant chord with flat 9th (1 – b2 – 3 – 5 – b7), harmonic core of Hijaz & Flamenco.",
      "bridge_text": "Maqam Hijaz"
    },
    "chord_maj7_sharp11": {
      "name": "Lydian Maj7(#11) — Brazilian / Jazz",
      "description": "[Accord] Bright Lydian chord (1 – 3 – #4 – 5 – 7) bridging Modal Jazz and Northeastern Baião.",
      "bridge_text": "Lydian Mode"
    },
    "chord_rast7": {
      "name": "Rast Neutre 7th 24-TET (1–3-–5–7-)",
      "description": "[Accord] Full microtonal Rast tetrad with neutral 3rd and 7th (1 – 3- – 5 – 7-).",
      "bridge_text": "Maqam Rast"
    },
    "chord_sikah": {
      "name": "Sikah Microtonal Triade 24-TET (1–3-–5-)",
      "description": "[Accord] Signature microtonal resting triad of Maqam Sikah / Huzam (1 – 3- – 5-).",
      "bridge_text": "Maqam Sikah / Huzam"
    },
    "chord_bayati": {
      "name": "Bayati Modal Accord 24-TET (1–2-–4–5)",
      "description": "[Accord] Suspendu modal voicing highlighting Bayati's neutral 2nd (1 – 2- – 4 – 5).",
      "bridge_text": "Maqam Bayati"
    },
    "chord_hijaz": {
      "name": "Hijaz Modal Accord (1–b2–3–5)",
      "description": "[Accord] Modal voicing spotlighting the iconic b2–3 span of Jins Hijaz (1 – b2 – 3 – 5).",
      "bridge_text": "Maqam Hijaz"
    }
  },
  "ar": {
    "syrian_arabic_c_c": {
      "name": "Standard Arabic / سوري (C - F - A - d - g - c)",
      "description": "[دوزان] Four upper courses tuned in Perfect Fourths (A-d-g-c), a كبير Third shift between F and A, and a low C bass course."
    },
    "arabic_classic_f_f": {
      "name": "Classical Arabic (F - A - d - g - c - f)",
      "description": "[دوزان] Traditional tuning featuring a high F4 first course and a low F2 sixth course."
    },
    "arabic_d_c": {
      "name": "مصري Arabic (D - G - A - d - g - c)",
      "description": "[دوزان] Low D2 and G2 bass courses providing sympathetic resonance for D-rooted Maqamat (Bayati, Saba, Hijaz, Kurd)."
    },
    "turkish_d_a": {
      "name": "تركي / Greek Standard (D - E - A - B - e - a)",
      "description": "[دوزان] Tuned one whole tone above classical Arabic pitch, featuring كبير Second intervals between B-A and E-D."
    },
    "iraqi_bashir": {
      "name": "عراقي / Mounir Bashir (C - D - G - c - f - f')",
      "description": "[دوزان] Built on Perfect Fourths from the 5th to 2nd courses with a resonant high F4 octave course."
    },
    "jins_rast": {
      "name": "جنس Rast (جنس رباعي)",
      "description": "[جنس] Foundational tetrachord of the Rast family, defined by its neutral third (Sikah ~335 cents)."
    },
    "jins_bayati": {
      "name": "جنس Bayati (جنس رباعي)",
      "description": "[جنس] Lyrical and central tetrachord in Arabic music, opening with a 3/4-tone interval."
    },
    "jins_sikah": {
      "name": "جنس Sikah (Trichord)",
      "description": "[جنس] Three-note cell whose tonic itself rests on a quarter-tone pitch (Eb-)."
    },
    "jins_hijaz": {
      "name": "جنس Hijaz (جنس رباعي)",
      "description": "[جنس] جنس رباعي featuring an expressive augmented second leap (6 quarter tones) between degrees 2 and 3."
    },
    "jins_saba": {
      "name": "جنس Saba (ناقص جنس رباعي)",
      "description": "[جنس] Compressed tetrachord with a diminished fourth on the 4th degree and its Ghammaz on the 3rd degree."
    },
    "jins_kurd": {
      "name": "جنس Kurd (جنس رباعي)",
      "description": "[جنس] 12-TET tetrachord without quarter tones (Semitone - Whole Tone - Whole Tone), identical to the Phrygian tetrachord."
    },
    "jins_nahawand": {
      "name": "جنس Nahawand (جنس رباعي)",
      "description": "[جنس] Standard minor tetrachord (Whole Tone - Semitone - Whole Tone)."
    },
    "jins_ajam": {
      "name": "جنس Ajam (جنس رباعي)",
      "description": "[جنس] Standard major tetrachord (Whole Tone - Whole Tone - Semitone)."
    },
    "jins_nikriz": {
      "name": "جنس Nikriz (جنس خماسي)",
      "description": "[جنس] صغير pentachord featuring an augmented second leap between b3 and #4."
    },
    "jins_athar_kurd": {
      "name": "جنس Athar Kurd (جنس خماسي)",
      "description": "[جنس] Hybrid pentachord combining a جنس Kurd base with the raised #4 leap of Nikriz."
    },
    "maqam_rast": {
      "name": "مقام Rast",
      "description": "[مقام] The central pillar of the مقام system. Uses a neutral 7th (Awj) ascending and a minor 7th (Ajam) descending.",
      "lower_jins": "جنس Rast (on 1st degree)",
      "upper_jins_asc": "جنس Rast (on 5th degree)",
      "upper_jins_desc": "جنس Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Affirming the Qarar & محايد 3rd (Sikah)",
          "summary": "Opens on the Qarar (1), ascends to the 5th degree (Ghammaz) through Sikah (3-), and resolves back to the tonic."
        },
        {
          "title": "2. Ghammaz — Development on the 5th Degree (Nawa) & Awj (7-)",
          "summary": "Explores the upper جنس Rast reaching the neutral 7th (7-) and octave before resting on the Ghammaz (5)."
        },
        {
          "title": "3. قفلة — Descending قفلة توافقية with b7 (Ajam)",
          "summary": "Replaces the neutral 7th with the minor 7th (b7 / جنس Nahawand) descending and seals the resolution via 3- → 2 → 1."
        }
      ]
    },
    "maqam_bayati": {
      "name": "مقام Bayati",
      "description": "[مقام] Deeply expressive مقام rooted on D (Dukah), featuring a microtonal 2nd degree (Eb-) and Ghammaz on the 4th degree (G).",
      "lower_jins": "جنس Bayati (on 1st degree)",
      "upper_jins_asc": "جنس Nahawand (on 4th degree)",
      "upper_jins_desc": "جنس Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Signature of the محايد 2nd (2-)",
          "summary": "Weaves around the tonic (1), neutral 2nd (2-), and minor 3rd (b3), establishing the intimate character of جنس Bayati."
        },
        {
          "title": "2. Ghammaz — محوري on the 4th Degree (جنس Nahawand)",
          "summary": "Steps into the Ghammaz (4), develops the upper minor tetrachord up to b7, and returns to the 4th degree."
        },
        {
          "title": "3. قفلة — Traditional Bayati Resolution",
          "summary": "Descends from the 5th degree through the Ghammaz (4), caresses b3 and 2- with rubato, and rests on the Qarar."
        }
      ]
    },
    "maqam_saba": {
      "name": "مقام Saba",
      "description": "[مقام] Renowned for its poignant, spiritual atmosphere; features a diminished fourth (b4) and an overlapping جنس Hijaz on the 3rd degree.",
      "lower_jins": "جنس Saba (on 1st degree)",
      "upper_jins_asc": "جنس Hijaz (on 3rd degree)",
      "upper_jins_desc": "جنس Hijaz (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Tension of the ناقص 4th (b4)",
          "summary": "Exposes the compressed 1 – 2- – b3 – b4 core, highlighting the downward pull of b4 toward the Ghammaz (b3)."
        },
        {
          "title": "2. Ghammaz — جنس Hijaz on the 3rd Degree (b3)",
          "summary": "From the Ghammaz (b3), ascends through the characteristic Hijaz leap b4 → 5 → b6."
        },
        {
          "title": "3. قفلة — Dramatic Rest on the Qarar",
          "summary": "Circles the Ghammaz (b3) and glides down through the neutral 2nd (2-) into the tonic."
        }
      ]
    },
    "maqam_hijaz": {
      "name": "مقام Hijaz",
      "description": "[مقام] Combines a lower جنس Hijaz with جنس Rast ascending (neutral 6th) and جنس Nahawand descending (Phrygian Dominant).",
      "lower_jins": "جنس Hijaz (on 1st degree)",
      "upper_jins_asc": "جنس Rast (on 4th degree)",
      "upper_jins_desc": "جنس Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — The زائد 2nd Leap (b2 ↔ 3)",
          "summary": "Highlights the magnetic tension between b2 and the major 3rd, resolving into the Ghammaz (4) and back to the Qarar."
        },
        {
          "title": "2. Ghammaz — Ascent with جنس Rast (محايد 6th)",
          "summary": "From the Ghammaz (4), rises to the 5th degree and touches the neutral 6th (6-) toward b7."
        },
        {
          "title": "3. قفلة — Descent with b6 (Nahawand) → b2 → 1",
          "summary": "Uses b6 on the descent, crosses the signature 3 → b2 interval, and closes on the tonic."
        }
      ]
    },
    "maqam_nahawand": {
      "name": "مقام Nahawand",
      "description": "[مقام] Free of quarter tones; alternates between Harmonic صغير ascending and Natural صغير (Aeolian) descending.",
      "lower_jins": "جنس Nahawand (on 1st degree)",
      "upper_jins_asc": "جنس Hijaz (on 5th degree)",
      "upper_jins_desc": "جنس Kurd (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Clarity of the صغير جنس رباعي",
          "summary": "Outlines the lyrical 1 – b3 – 5 arpeggio and settles on the minor 3rd and tonic."
        },
        {
          "title": "2. Ghammaz — جنس Hijaz on the 5th Degree (Leading Tone 7)",
          "summary": "From the 5th degree, highlights the b6 → 7 leap resolving brightly into the octave."
        },
        {
          "title": "3. قفلة — Natural Descent with b7",
          "summary": "Relaxes the leading tone to b7 on the descent and concludes on the Qarar."
        }
      ]
    },
    "maqam_kurd": {
      "name": "مقام Kurd",
      "description": "[مقام] Structurally equivalent to the Phrygian نمط, articulated through the interplay between جنس Kurd (D) and جنس Nahawand (G).",
      "lower_jins": "جنس Kurd (on 1st degree)",
      "upper_jins_asc": "جنس Nahawand (on 4th degree)",
      "upper_jins_desc": "جنس Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Phrygian Appoggiatura (b2 → 1)",
          "summary": "Opens by affirming the 4th degree (Ghammaz) and descends through b3 and b2 (Kurdi) to the tonic."
        },
        {
          "title": "2. Ghammaz — Expansion on the 4th Degree",
          "summary": "Melodically develops the upper جنس Nahawand up to b7."
        },
        {
          "title": "3. قفلة — Characteristic Kurdi قفلة توافقية",
          "summary": "Lingers on the b2 degree before resolving definitively to the tonic."
        }
      ]
    },
    "maqam_sikah": {
      "name": "مقام Sikah",
      "description": "[مقام] Tonic positioned on the quarter-tone Sikah (Eb-), with its Ghammaz on the 3rd degree (natural G).",
      "lower_jins": "جنس Sikah (on 1st degree)",
      "upper_jins_asc": "جنس Rast (on 3rd degree)",
      "upper_jins_desc": "جنس Rast (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Affirming the ميكروتونال Tonic",
          "summary": "Circles the quarter-tone tonic (1) and leans on the Ghammaz (3)."
        },
        {
          "title": "2. Ghammaz — جنس Rast on the 3rd Degree",
          "summary": "From the 3rd degree, ascends through the 4th and microtonal 5th degrees."
        },
        {
          "title": "3. قفلة — Return to Sikah",
          "summary": "Smoothly resolves 3 → 2 → 1 onto the microtonal tonic."
        }
      ]
    },
    "maqam_huzam": {
      "name": "مقام Huzam",
      "description": "[مقام] Most beloved member of the Sikah family; pairs the microtonal Eb- tonic with جنس Hijaz on G.",
      "lower_jins": "جنس Sikah (on 1st degree)",
      "upper_jins_asc": "جنس Hijaz (on 3rd degree)",
      "upper_jins_desc": "جنس Rast (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Luminous Sikah Trichord",
          "summary": "Establishes the microtonal tonic and the pivot on the 3rd degree (G)."
        },
        {
          "title": "2. Ghammaz — Hijaz Leap on the 3rd Degree",
          "summary": "Explores the signature b4 → 5 → 6 Hijaz leap starting from the Ghammaz."
        },
        {
          "title": "3. قفلة — Classical Huzam قفلة توافقية",
          "summary": "Descends from the 5th degree through the Ghammaz (3) to final rest."
        }
      ]
    },
    "maqam_nikriz": {
      "name": "مقام Nikriz",
      "description": "[مقام] Equivalent to Dorian #4 (4th mode of Harmonic صغير), built on a lower Nikriz pentachord.",
      "lower_jins": "جنس Nikriz (on 1st degree)",
      "upper_jins_asc": "جنس Nahawand (on 5th degree)",
      "upper_jins_desc": "جنس Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Nikriz جنس خماسي (b3 ↔ #4)",
          "summary": "Highlights the augmented 2nd leap between b3 and #4 resolving into the Ghammaz (5)."
        },
        {
          "title": "2. Ghammaz — جنس Nahawand on the 5th Degree",
          "summary": "From the 5th degree, rises through the major 6th and b7 to the octave."
        },
        {
          "title": "3. قفلة — Resolution via #4 and b3",
          "summary": "Returns from the Ghammaz (5) articulating the #4 → b3 → 2 → 1 path."
        }
      ]
    },
    "maqam_nawa_athar": {
      "name": "مقام Nawa Athar",
      "description": "[مقام] Features two augmented 2nd leaps within a single octave (Nikriz + Hijaz). Identical to the Hungarian صغير scale.",
      "lower_jins": "جنس Nikriz (on 1st degree)",
      "upper_jins_asc": "جنس Hijaz (on 5th degree)",
      "upper_jins_desc": "جنس Hijaz (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Double Chromatic Tension",
          "summary": "Ascends through the Nikriz pentachord (1 – 2 – b3 – #4 – 5), creating strong pull toward the Ghammaz."
        },
        {
          "title": "2. Ghammaz — Second زائد Leap (b6 ↔ 7)",
          "summary": "On the 5th degree, articulates the second augmented interval (b6 → 7) closing on the octave."
        },
        {
          "title": "3. قفلة — Dramatic Symmetric Descent",
          "summary": "Chains both augmented leaps downward into the final tonic resolution."
        }
      ]
    },
    "maqam_ajam": {
      "name": "مقام Ajam",
      "description": "[مقام] Equivalent to the كبير سلم (Ionian) ascending, often flexing the minor 7th (Mixolydian) in descending cadences.",
      "lower_jins": "جنس Ajam (on 1st degree)",
      "upper_jins_asc": "جنس Ajam (on 5th degree)",
      "upper_jins_desc": "جنس Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Brilliance of the Ajam ثلاثية (1 - 3 - 5)",
          "summary": "Establishes the bright character of جنس Ajam resting on the major 3rd and 5th degree (Ghammaz)."
        },
        {
          "title": "2. Ghammaz — Ascent with كبير 7th (7)",
          "summary": "Reaches the octave energetically through the leading tone (7) above the 5th degree."
        },
        {
          "title": "3. قفلة — Descending Inflection with b7",
          "summary": "Softens the descent by introducing the minor 7th (b7) before closing on the Qarar."
        }
      ]
    },
    "mode_ionian": {
      "name": "[Greek نمط] Ionian (Natural كبير)",
      "description": "[نمط] Standard كبير mode. Characteristic note: Perfect 4th.",
      "bridge_text": "مقام Ajam (Ascending)"
    },
    "mode_dorian": {
      "name": "[Greek نمط] Dorian",
      "description": "[نمط] صغير mode featuring a characteristic كبير 6th (18q).",
      "bridge_text": "مقام Nahawand (كبير 6th Variant)"
    },
    "mode_phrygian": {
      "name": "[Greek نمط] Phrygian",
      "description": "[نمط] صغير mode with a characteristic minor 2nd (b2). Exact mirror of مقام Kurd.",
      "bridge_text": "مقام Kurd (Identical)"
    },
    "mode_lydian": {
      "name": "[Greek نمط] Lydian",
      "description": "[نمط] كبير mode featuring a characteristic augmented 4th (#4).",
      "bridge_text": "مقام Nikriz (shares #4)"
    },
    "mode_mixolydian": {
      "name": "[Greek نمط] Mixolydian",
      "description": "[نمط] كبير mode with a minor 7th (b7). Matches the descending path of مقام Ajam.",
      "bridge_text": "مقام Ajam (Descending)"
    },
    "mode_aeolian": {
      "name": "[Greek نمط] Aeolian (Natural صغير)",
      "description": "[نمط] Natural minor scale with a characteristic b6.",
      "bridge_text": "مقام Nahawand (Descending)"
    },
    "mode_locrian": {
      "name": "[Greek نمط] Locrian",
      "description": "[نمط] Half-diminished mode with b2 and b5.",
      "bridge_text": "مقام Saba (related via dim 4th / b5)"
    },
    "scale_harmonic_minor": {
      "name": "[Altered صغير] Harmonic صغير",
      "description": "[سلم] Identical to ascending مقام Nahawand (جنس Nahawand + جنس Hijaz).",
      "bridge_text": "مقام Nahawand (Ascending)"
    },
    "scale_phrygian_dom": {
      "name": "[Altered صغير] Phrygian Dominant",
      "description": "[سلم] 5th mode of Harmonic صغير. Exact structure of 12-TET مقام Hijaz.",
      "bridge_text": "مقام Hijaz (Descending)"
    },
    "scale_double_harmonic": {
      "name": "[Altered صغير] Double Harmonic (Byzantine)",
      "description": "[سلم] Two symmetric Hijaz tetrachords (1 - b2 - 3 - 4 - 5 - b6 - 7).",
      "bridge_text": "مقام Hijaz Kar (Hijaz + Hijaz)"
    },
    "scale_hungarian_minor": {
      "name": "[Altered صغير] Hungarian صغير",
      "description": "[سلم] Harmonic minor with #4. Exact equivalent of مقام Nawa Athar.",
      "bridge_text": "مقام Nawa Athar (Identical)"
    },
    "sym_whole_tone": {
      "name": "[Symmetric] Whole Tone (Hexatonic)",
      "description": "[متناظر] Continuous symmetry every whole tone (4 quarter tones). Generates uniform diagonal shapes across 4th-tuned courses."
    },
    "sym_dim_wh": {
      "name": "[Symmetric] ناقص (Whole - Half)",
      "description": "[متناظر] Octatonic scale symmetric every minor 3rd (6 quarter tones). Symmetry axes highlighted in gold."
    },
    "sym_dim_hw": {
      "name": "[Symmetric] Dominant ناقص (Half - Whole)",
      "description": "[متناظر] Dominant octatonic. Its first 4 degrees form جنس Saba Zamzama.",
      "bridge_text": "جنس Saba Zamzama (first 4 degrees)"
    },
    "sym_augmented": {
      "name": "[Symmetric] زائد (Hexatonic)",
      "description": "[متناظر] Symmetric every كبير 3rd (8 quarter tones). Ideal for exploring the F-A shift between the 5th and 4th courses."
    },
    "sym_chromatic_12": {
      "name": "[Symmetric] Western Chromatic (12-TET)",
      "description": "[متناظر] All 12 tempered semitones for 4-finger-per-course mechanical workouts."
    },
    "sym_arab_24": {
      "name": "[Symmetric] Full ميكروتونال Grid (24-TET)",
      "description": "[متناظر] Complete map of all 24 quarter tones per octave."
    },
    "chord_oud_power": {
      "name": "[Oud Modal] Open Fifth / Drone (1 - 5 - 8)",
      "description": "[تآلف] Traditional Oud accompaniment voicing (no 3rd), preserving the microtonal purity of the melody.",
      "bridge_text": "Universal (All Maqamat)"
    },
    "chord_rast_triad": {
      "name": "[ميكروتونال] Rast محايد ثلاثية (1 - 3- - 5)",
      "description": "[تآلف] ثلاثية with a محايد Third (Sikah at 7q / ~335 cents). Neither major nor minor — authentic Rast sonority.",
      "bridge_text": "مقام Rast / جنس Rast"
    },
    "chord_rast_7": {
      "name": "[ميكروتونال] Rast محايد 7th (1 - 3- - 5 - 7-)",
      "description": "[تآلف] ميكروتونال tetrad combining the neutral 3rd (Sikah) and neutral 7th (Awj).",
      "bridge_text": "مقام Rast (Ascending with Awj)"
    },
    "chord_bayati_modal": {
      "name": "[ميكروتونال] Bayati Modal Cluster (1 - 2- - 4 - 5)",
      "description": "[تآلف] معلّق voicing with a neutral 2nd (3q) and perfect 4th (Ghammaz), ideal for Bayati cadences.",
      "bridge_text": "مقام Bayati"
    },
    "chord_hijaz_modal": {
      "name": "[Oud Modal] Hijaz تآلف (1 - b2 - 3 - 5)",
      "description": "[تآلف] كبير triad with an added minor 2nd (b2), spotlighting the signature augmented 2nd of Hijaz.",
      "bridge_text": "مقام Hijaz"
    },
    "chord_saba_modal": {
      "name": "[ميكروتونال] Saba ناقص (1 - 2- - b3 - b4)",
      "description": "[تآلف] Dramatic voicing containing the neutral 2nd (3q), minor 3rd (6q), and diminished 4th (8q = Ghammaz).",
      "bridge_text": "مقام Saba"
    },
    "chord_sikah_modal": {
      "name": "[ميكروتونال] Sikah / Huzam تآلف (1 - 3- - 5-)",
      "description": "[تآلف] Built on the microtonal Sikah tonic (Eb-) with natural G (7q) and natural Bb (14q).",
      "bridge_text": "مقام Sikah / Huzam"
    },
    "chord_sus4": {
      "name": "[Oud Modal] معلّق Sus4 (1 - 4 - 5)",
      "description": "[تآلف] Replaces the 3rd with a perfect 4th, avoiding clashes with quarter tones in the melody.",
      "bridge_text": "محايد accompaniment for Bayati, Kurd & Rast"
    },
    "chord_sus2": {
      "name": "[Oud Modal] معلّق Sus2 (1 - 2 - 5)",
      "description": "[تآلف] Open fifth-and-second sonority, highly idiomatic across open Oud courses.",
      "bridge_text": "Open accompaniment for Nahawand & Rast"
    },
    "chord_quartal": {
      "name": "[Oud Modal] Quartal Voicing (1 - 4 - b7)",
      "description": "[تآلف] Stacked perfect fourths exploiting the natural symmetry of the Oud's tuning."
    },
    "chord_maj": {
      "name": "[ثلاثية] كبير (1 - 3 - 5)",
      "description": "[تآلف] Fundamental major triad (القرار, كبير 3rd at 8q, Perfect 5th at 14q).",
      "bridge_text": "مقام Ajam / جنس Ajam"
    },
    "chord_min": {
      "name": "[ثلاثية] صغير (1 - b3 - 5)",
      "description": "[تآلف] Fundamental minor triad (القرار, صغير 3rd at 6q, Perfect 5th at 14q).",
      "bridge_text": "مقام Nahawand / Kurd"
    },
    "chord_dim": {
      "name": "[ثلاثية] ناقص (1 - b3 - b5)",
      "description": "[تآلف] Symmetric triad of stacked minor thirds (0q, 6q, 12q).",
      "bridge_text": "جنس Saba Zamzama / Locrian"
    },
    "chord_aug": {
      "name": "[ثلاثية] زائد (1 - 3 - #5)",
      "description": "[تآلف] Symmetric triad of stacked major thirds (0q, 8q, 16q)."
    },
    "chord_dom7": {
      "name": "[Tetrad] Dominant 7th — 7 (1 - 3 - 5 - b7)",
      "description": "[تآلف] كبير-minor 7th dominant tetrad. Direct harmonic foundation for جنس Hijaz.",
      "bridge_text": "مقام Hijaz (Tonic Harmony)"
    },
    "chord_maj7": {
      "name": "[Tetrad] كبير 7th — Maj7 (1 - 3 - 5 - 7)",
      "description": "[تآلف] كبير tetrad with a major 7th (22q).",
      "bridge_text": "مقام Ajam"
    },
    "chord_min7": {
      "name": "[Tetrad] صغير 7th — m7 (1 - b3 - 5 - b7)",
      "description": "[تآلف] صغير tetrad with a minor 7th.",
      "bridge_text": "مقام Nahawand (Descending) / Kurd"
    },
    "chord_m7b5": {
      "name": "[Tetrad] Half-ناقص — m7b5 (1 - b3 - b5 - b7)",
      "description": "[تآلف] Half-diminished chord, ideal for harmonizing cadences in Saba and Lami.",
      "bridge_text": "مقام Lami / Saba"
    },
    "cad_rast": {
      "name": "قفلة مقام Rast (I - IV - V - bVII - I)",
      "description": "[قفلة] Classical modal cadence for مقام Rast: departs from the neutral tonic triad (Rast), moves to IV (Jaharkah), touches the Ghammaz on V (Nawa), and uses the descending bVII major chord (Ajam) to resolve to the Qarar.",
      "roles": [
        "Tonic w/ محايد 3rd",
        "Subdominant (Jaharkah)",
        "Modal محوري (Nawa)",
        "Subtonic (Ajam)",
        "Final Resolution"
      ]
    },
    "cad_bayati": {
      "name": "قفلة مقام Bayati (I - iv - bVII - v - I)",
      "description": "[قفلة] Traditional Bayati cadence: affirms the microtonal tonic cluster (Dukah), rises to جنس Nahawand on the 4th degree (Ghammaz on G), leans on the major subtonic (C), and resolves with a modal suspension.",
      "roles": [
        "Bayati Tonic",
        "2nd جنس (Nahawand)",
        "Subtonic Support",
        "Dominant Suspension",
        "Final Rest (Dukah)"
      ]
    },
    "cad_hijaz": {
      "name": "قفلة مقام Hijaz / Andalusian (I - iv - bIII - bII - I)",
      "description": "[قفلة] Iconic descending progression of the Hijaz family and Mediterranean/Andalusian repertoire: descends stepwise from the Ghammaz (iv) through the Neapolitan bII to rest on the كبير/Hijaz tonic.",
      "roles": [
        "Hijaz Center",
        "4th-Degree محوري",
        "Modal Descent",
        "Phrygian b2 Tension",
        "كبير/Hijaz Resolution"
      ]
    },
    "cad_saba": {
      "name": "قفلة مقام Saba (i° - bIII - bVII - bII - i°)",
      "description": "[قفلة] Reflects the unique tension of مقام Saba: starts on the compressed tetrachord (diminished 4th), illuminates the Ghammaz on bIII (جنس Hijaz on F), and returns via bII to the Saba tonic.",
      "roles": [
        "Saba Tonic",
        "جنس Hijaz on 3rd Degree",
        "Low Passing تآلف",
        "Semitone Approach",
        "Saba Resolution"
      ]
    },
    "cad_nahawand": {
      "name": "قفلة مقام Nahawand (i - iv - bVI - V7 - i)",
      "description": "[قفلة] Dramatic Nahawand cadence: explores the minor subdominant, the lyrical bVI degree, and uses جنس Hijaz on the 5th degree (V7 with leading tone) to seal the minor tonic resolution.",
      "roles": [
        "Nahawand Tonic",
        "صغير Subdominant",
        "Lyrical Expansion",
        "Dominant جنس Hijaz",
        "صغير Resolution"
      ]
    },
    "cad_kurd": {
      "name": "قفلة مقام Kurd / Phrygian (i - iv - bVII - bII - i)",
      "description": "[قفلة] Smooth 12-TET Phrygian cadence defined by the bII كبير chord (one semitone above the root) resolving into the minor/sus4 Qarar.",
      "roles": [
        "Kurd Tonic",
        "4th-Degree محوري",
        "Modal Support",
        "b2 → 1 قفلة توافقية",
        "Kurd Rest"
      ]
    },
    "cad_sikah": {
      "name": "قفلة مقام Sikah / Huzam (I- - III - II - bVII- - I-)",
      "description": "[قفلة] قفلة توافقية rooted on a quarter tone (Eb-): articulates the Ghammaz on the 3rd degree (G with جنس Hijaz/Rast), passes through F major, and resolves to the microtonal Sikah tonic.",
      "roles": [
        "Quarter-Tone Tonic",
        "محوري on G (Nawa)",
        "F كبير Support",
        "Low Subtonic",
        "Sikah Resolution"
      ]
    },
    "cad_nikriz": {
      "name": "قفلة مقام Nikriz (i - II7 - v - bVII - i)",
      "description": "[قفلة] Spotlights the characteristic raised 4th (#4) of the Nikriz pentachord via the كبير/Dominant II7 chord paired with the minor Ghammaz on v.",
      "roles": [
        "Nikriz Tonic",
        "#4 Highlight",
        "جنس Nahawand on 5th",
        "Descending قفلة توافقية",
        "Final Rest"
      ]
    },
    "cad_nawa_athar": {
      "name": "قفلة مقام Nawa Athar (i - #iv° - V - bVI - i)",
      "description": "[قفلة] Explores the double augmented second (Nikriz + Hijaz): creates strong chromatic pull between #iv° and V (جنس Hijaz) before resolving to the minor tonic.",
      "roles": [
        "Nawa Athar Tonic",
        "Leading Tone to Ghammaz",
        "جنس Hijaz on 5th Degree",
        "Modal Deception (Hisar)",
        "Dramatic Resolution"
      ]
    },
    "cad_ajam": {
      "name": "قفلة مقام Ajam (I - IV - bVII - V7 - I)",
      "description": "[قفلة] Blends bright major tonality with the signature descending minor 7th inflection (bVII chord) before final dominant preparation.",
      "roles": [
        "Ajam Tonic",
        "Subdominant",
        "Descending Inflection",
        "Dominant (5th Degree)",
        "كبير Resolution"
      ]
    },
    "iqa_maqsum": {
      "name": "Maqsum (4/4) — Pillar of Arabic Music",
      "description": "[إيقاع] The most fundamental rhythmic cycle in classical and folk Arabic music (DUM TAK - TAK DUM - TAK -)."
    },
    "iqa_baladi": {
      "name": "Baladi / Masmoudi Saghir (4/4)",
      "description": "[إيقاع] Characterized by two consecutive low DUM strokes at the opening (DUM DUM - TAK DUM - TAK -)."
    },
    "iqa_samai_thaqil": {
      "name": "Samai Thaqil (10/8 — 3 + 2 + 2 + 3)",
      "description": "[إيقاع] Noble asymmetric cycle in 10/8 (grouped 3+2+2+3), foundation of instrumental Samai compositions."
    },
    "iqa_aqsaq": {
      "name": "Aqsaq / Aksak (9/8) — تركي",
      "description": "[إيقاع] Limping 9/8 (2+2+2+3) Ottoman rhythmic cycle for Semai and Anatolian melodies."
    },
    "iqa_saidi": {
      "name": "Saidi (4/4) — Upper Egypt",
      "description": "[إيقاع] Energetic cousin of Maqsum featuring two DUM strokes in the middle of the bar (DUM TAK - DUM DUM - TAK -)."
    },
    "iqa_jurjina": {
      "name": "Jurjina (10/8) — Iraq / Baghdad",
      "description": "[إيقاع] Signature عراقي 10/8 asymmetric groove with spacious trailing rests."
    },
    "iqa_malfuf": {
      "name": "Malfuf / Laff (2/4)",
      "description": "[إيقاع] Circular binary cycle used in lively introductions and Taqsim transitions."
    },
    "scale_pentatonic_minor": {
      "name": "صغير Pentatonic (1 – b3 – 4 – 5 – b7)",
      "description": "[سلم] Universal 5-note semitone-free scale; foundation of Blues, Folk, Rock, and open Oud improvisation.",
      "bridge_text": "مقام Nahawand"
    },
    "scale_pentatonic_major": {
      "name": "كبير Pentatonic (1 – 2 – 3 – 5 – 6)",
      "description": "[سلم] Bright 5-note scale heard across global folk, Celtic, East Asian, and Brazilian melodies.",
      "bridge_text": "مقام Ajam"
    },
    "scale_blues": {
      "name": "Blues سلم (1 – b3 – 4 – b5 – 5 – b7)",
      "description": "[سلم] صغير pentatonic plus the b5 blue note (tritone), ideal for expressive glides on a fretless Oud.",
      "bridge_text": "مقام Nahawand"
    },
    "scale_blues_micro": {
      "name": "ميكروتونال Blues 24-TET (محايد 3- & 7-)",
      "description": "[سلم] Harnesses the fretless Oud neck to play authentic neutral 3rd and 7th blue notes of Delta & Sahel Blues.",
      "bridge_text": "مقام Rast"
    },
    "scale_lydian_b7": {
      "name": "Lydian b7 (Northeastern Brazilian / Acoustic)",
      "description": "[سلم] سلم with #4 and b7 (4th mode of Melodic صغير), signature of Brazilian Baião, rabeca, and modern Jazz.",
      "bridge_text": "مقام Ajam"
    },
    "scale_melodic_minor": {
      "name": "Melodic صغير (Jazz صغير)",
      "description": "[سلم] صغير mode with natural 6th and major 7th, cornerstone of contemporary Jazz harmony.",
      "bridge_text": "مقام Nahawand"
    },
    "scale_phrygian_dominant": {
      "name": "Phrygian Dominant (Flamenco / 12-TET Hijaz)",
      "description": "[سلم] 5th mode of Harmonic صغير (1 – b2 – 3 – 4 – 5 – b6 – b7), direct bridge across Hijaz, Flamenco, and Rebetiko.",
      "bridge_text": "مقام Hijaz"
    },
    "iqa_chiftetelli": {
      "name": "Chiftetelli / Tsifteteli (8/4 — Aegean & Levant)",
      "description": "[إيقاع] Slow, swaying 8/4 cycle shared by Greek Rebetiko, Anatolian, and Levantine traditions."
    },
    "iqa_rumba_flamenca": {
      "name": "Tangos / Rumba Flamenca (4/4 — Andalusia)",
      "description": "[إيقاع] Driving 4/4 Andalusian compás suited to Flamenco phrasing and Oud-guitar fusion."
    },
    "iqa_baiao": {
      "name": "Baião / Zabumba (2/4 — Northeastern Brazil)",
      "description": "[إيقاع] Syncopated 2/4 zabumba pulse from Northeastern Brazil, pairing naturally with Lydian b7."
    },
    "iqa_waltz_34": {
      "name": "Triple Pulse / Waltz (3/4 — Universal)",
      "description": "[إيقاع] Balanced 3/4 cycle for European folk, Renaissance dance forms, and contemporary Jazz waltzes."
    },
    "maqam_hijaz_kar": {
      "name": "مقام Hijaz Kar",
      "description": "[مقام] Symmetrical dramatic مقام mirroring جنس Hijaz on both Qarar (C) and Ghammaz (G) with twin augmented-second leaps.",
      "lower_jins": "جنس Hijaz (1 – b2 – 3 – 4)",
      "upper_jins_asc": "Upper جنس Hijaz (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Upper جنس Hijaz (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Double Hijaz Symmetry",
          "summary": "Establishes lower جنس Hijaz and illuminates the upper Hijaz on Ghammaz G."
        }
      ]
    },
    "maqam_bayati_shuri": {
      "name": "مقام Bayati Shuri",
      "description": "[مقام] Passionate Bayati cousin pairing lower جنس Bayati (D) with upper جنس Hijaz starting on the 4th degree (G).",
      "lower_jins": "جنس Bayati (1 – 2- – b3 – 4)",
      "upper_jins_asc": "جنس Hijaz on 4th (4 – b5 – 6 – b7)",
      "upper_jins_desc": "جنس Hijaz on 4th (4 – b5 – 6 – b7)",
      "sayr_phrases": [
        {
          "title": "1. Bayati → Hijaz on Ghammaz",
          "summary": "Opens on the neutral 2nd (2-) and contrasts sharply with the Hijaz leap above the 4th."
        }
      ]
    },
    "maqam_suznak": {
      "name": "مقام Suznak",
      "description": "[مقام] Celebrated Rast family member combining the noble lower Rast pentachord (C) with dramatic upper جنس Hijaz on the 5th (G).",
      "lower_jins": "جنس Rast (1 – 2 – 3- – 4 – 5)",
      "upper_jins_asc": "جنس Hijaz on 5th (5 – b6 – 7 – 8)",
      "upper_jins_desc": "جنس Hijaz on 5th (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Rast → Hijaz on 5th",
          "summary": "Establishes the neutral 3rd (3-) and opens the Hijaz color above Ghammaz G."
        }
      ]
    },
    "maqam_jiharkah": {
      "name": "مقام Jiharkah",
      "description": "[مقام] Bright, serene مقام centered on F (Jaharkah), uniting a major lower pentachord with a neutral 7th (7-) ascending.",
      "lower_jins": "جنس Jiharkah (1 – 2 – 3 – 4 – 5)",
      "upper_jins_asc": "Upper جنس Rast (5 – 6 – 7- – 8)",
      "upper_jins_desc": "جنس Nahawand (5 – 6 – b7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Solar Opening on Jaharkah",
          "summary": "Presents the major pentachord shaded by a microtonal neutral 7th ascending."
        }
      ]
    },
    "maqam_athar_kurd": {
      "name": "مقام Athar Kurd",
      "description": "[مقام] Modern cinematic مقام combining a Kurd opening with a raised 4th (#4) and upper جنس Hijaz.",
      "lower_jins": "جنس Athar Kurd (1 – b2 – b3 – #4 – 5)",
      "upper_jins_asc": "Upper جنس Hijaz (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Upper جنس Hijaz (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. b3 – #4 – 5 Leap",
          "summary": "Highlights the dramatic chromaticism across b2, b3, and #4 before settling on the 5th."
        }
      ]
    },
    "maqam_nahawand_murassah": {
      "name": "مقام Nahawand Murassah",
      "description": "[مقام] Jewel-inlaid Nahawand with a diminished 5th (Gb): classic minor lower tetrachord plus جنس Hijaz on the 4th.",
      "lower_jins": "جنس Nahawand (1 – 2 – b3 – 4)",
      "upper_jins_asc": "جنس Hijaz on 4th (4 – b5 – 6 – b7)",
      "upper_jins_desc": "جنس Hijaz on 4th (4 – b5 – 6 – b7)",
      "sayr_phrases": [
        {
          "title": "1. Nahawand Murassah (b5)",
          "summary": "Rises through minor and illuminates the b5–6 Hijaz leap over the 4th degree."
        }
      ]
    },
    "maqam_saba_zamzam": {
      "name": "مقام Saba Zamzam",
      "description": "[مقام] 12-TET sibling of مقام Saba replacing the neutral 2nd with b2 while preserving the poignant diminished 4th (b4).",
      "lower_jins": "جنس Saba Zamzam (1 – b2 – b3 – b4)",
      "upper_jins_asc": "جنس Hijaz on b3 (b3 – b4 – 5 – b6)",
      "upper_jins_desc": "جنس Hijaz on b3 (b3 – b4 – 5 – b6)",
      "sayr_phrases": [
        {
          "title": "1. Saba Zamzam Lament",
          "summary": "Alternates between b3 and the diminished 4th (b4) before resolving b2 → 1."
        }
      ]
    },
    "iqa_wahda": {
      "name": "Wahda (4/4) — Classic Lyrical",
      "description": "[إيقاع] Spacious 4/4 cycle anchored by a single deep opening Dum for vocal improvisation and Tarab."
    },
    "iqa_masmudi_kabir": {
      "name": "Masmudi Kabir (8/4) — Majestic",
      "description": "[إيقاع] Grand 16-subdivision cycle opening with twin Dums for stately Muwashahat and classical مصري repertoire."
    },
    "scale_persian_shur": {
      "name": "Dastgah Shur / Raga Kafi (Persian ميكروتونال)",
      "description": "[سلم] Foundational Persian mode featuring a koron neutral 2nd (2-) and meditative b6–b7 upper color, closely linked to مقام Bayati.",
      "bridge_text": "مقام Bayati"
    },
    "scale_raga_bhairav_chahargah": {
      "name": "Raga Bhairav / Dastgah Chahargah (India / Persia)",
      "description": "[سلم] Devotional double-harmonic mode (1 – b2 – 3 – 4 – 5 – b6 – 7) bridging Hindustani Raga Bhairav, Persian Chahargah, and مقام Hijaz Kar.",
      "bridge_text": "مقام Hijaz Kar"
    },
    "iqa_chaabi_68": {
      "name": "Chaabi / Gnawa (6/8 — Maghreb)",
      "description": "[إيقاع] Hypnotic North African 6/8 ternary groove bridging Andalusian Oud, Chaabi, and Gnawa bass ostinatos."
    },
    "iqa_jazz_swing": {
      "name": "جاز سوينغ (4/4 — إيقاع الجاز)",
      "description": "[إيقاع] نبض سوينغ 4/4 يبرز الضربتين الثانية والرابعة لمقطوعات الجاز الكلاسيكية والبلوز الصغير وثلاثي العود."
    },
    "iqa_bossa_nova": {
      "name": "بوسا نوفا (4/4 — إيقاع برازيلي)",
      "description": "[إيقاع] إيقاع بوسا نوفا برازيلي متزامن 4/4 يجمع بين نبض الجهير الدافئ ونقرات خفيفة متزنة."
    },
    "scale_ionian": {
      "name": "Ionian نمط (كبير)",
      "description": "[سلم] Diatonic major scale (12-TET), structural counterpart to مقام Ajam.",
      "bridge_text": "مقام Ajam"
    },
    "scale_dorian": {
      "name": "Dorian نمط",
      "description": "[سلم] صغير mode with a raised natural 6th (1 – 2 – b3 – 4 – 5 – 6 – b7), essential for modal Jazz and folk fusion.",
      "bridge_text": "مقام Nahawand / Bayati"
    },
    "scale_phrygian": {
      "name": "Phrygian نمط",
      "description": "[سلم] صغير mode with a flat 2nd (1 – b2 – b3 – 4 – 5 – b6 – b7), sharing the exact lower tetrachord of مقام Kurd.",
      "bridge_text": "مقام Kurd"
    },
    "scale_aeolian": {
      "name": "Aeolian نمط (Natural صغير)",
      "description": "[سلم] Natural minor scale (1 – 2 – b3 – 4 – 5 – b6 – b7), corresponding to descending مقام Nahawand.",
      "bridge_text": "مقام Nahawand"
    },
    "chord_neutral": {
      "name": "محايد ثلاثية (Rast: 1 – 3- – 5)",
      "description": "[تآلف] Signature microtonal triad featuring the neutral 3rd (3-), ideal for arpeggiated Rast cadences.",
      "bridge_text": "مقام Rast"
    },
    "chord_power5": {
      "name": "Power Voicing / Open Fifth (1 – 5)",
      "description": "[تآلف] Open fifth dyad without a 3rd, providing a neutral modal anchor over any مقام or global groove.",
      "bridge_text": "Modal Drone"
    },
    "iqa_ayyub": {
      "name": "Ayyub / Zar (2/4) — Trance",
      "description": "[إيقاع] Hypnotic 2/4 syncopated groove (D · · K D · T ·) used in Sufi dhikr, folk dances, and energetic Longa passages."
    },
    "chord_dim7": {
      "name": "ناقص 7th (dim7)",
      "description": "[تآلف] Symmetrical stack of minor 3rds (1 – b3 – b5 – bb7) for modulations and Choro.",
      "bridge_text": "مقام Hijaz / Nawa Athar"
    },
    "chord_mmaj7": {
      "name": "صغير كبير 7th (mMaj7)",
      "description": "[تآلف] Dramatic minor-major tetrad (1 – b3 – 5 – 7), signature of ascending Nahawand.",
      "bridge_text": "مقام Nahawand"
    },
    "chord_6": {
      "name": "كبير 6th (6)",
      "description": "[تآلف] Warm major sixth chord (1 – 3 – 5 – 6) for Bossa Nova, Choro, and Ajam cadences.",
      "bridge_text": "مقام Ajam"
    },
    "chord_min6": {
      "name": "صغير 6th (m6)",
      "description": "[تآلف] Dorian/melodic minor chord (1 – b3 – 5 – 6), expressive in Oud Trio & Brazilian music.",
      "bridge_text": "Dorian نمط"
    },
    "chord_7sus4": {
      "name": "Dominant 7sus4",
      "description": "[تآلف] Open modal dominant (1 – 4 – 5 – b7) offering smooth transition without 3rd clash.",
      "bridge_text": "مقام Rast (Ghammaz)"
    },
    "chord_add9": {
      "name": "كبير add9",
      "description": "[تآلف] كبير triad colored by the 2nd/9th (1 – 2 – 3 – 5), spacious for arpeggios.",
      "bridge_text": "مقام Ajam"
    },
    "chord_madd9": {
      "name": "صغير add9 (madd9)",
      "description": "[تآلف] Lyrical minor triad with 9th (1 – 2 – b3 – 5), modern Nahawand color.",
      "bridge_text": "مقام Nahawand"
    },
    "chord_7b9": {
      "name": "Dominant 7(b9) — Hijaz / Flamenco",
      "description": "[تآلف] Dominant chord with flat 9th (1 – b2 – 3 – 5 – b7), harmonic core of Hijaz & Flamenco.",
      "bridge_text": "مقام Hijaz"
    },
    "chord_maj7_sharp11": {
      "name": "Lydian Maj7(#11) — Brazilian / Jazz",
      "description": "[تآلف] Bright Lydian chord (1 – 3 – #4 – 5 – 7) bridging Modal Jazz and Northeastern Baião.",
      "bridge_text": "Lydian نمط"
    },
    "chord_rast7": {
      "name": "Rast محايد 7th 24-TET (1–3-–5–7-)",
      "description": "[تآلف] Full microtonal Rast tetrad with neutral 3rd and 7th (1 – 3- – 5 – 7-).",
      "bridge_text": "مقام Rast"
    },
    "chord_sikah": {
      "name": "Sikah ميكروتونال ثلاثية 24-TET (1–3-–5-)",
      "description": "[تآلف] Signature microtonal resting triad of مقام Sikah / Huzam (1 – 3- – 5-).",
      "bridge_text": "مقام Sikah / Huzam"
    },
    "chord_bayati": {
      "name": "Bayati Modal تآلف 24-TET (1–2-–4–5)",
      "description": "[تآلف] معلّق modal voicing highlighting Bayati's neutral 2nd (1 – 2- – 4 – 5).",
      "bridge_text": "مقام Bayati"
    },
    "chord_hijaz": {
      "name": "Hijaz Modal تآلف (1–b2–3–5)",
      "description": "[تآلف] Modal voicing spotlighting the iconic b2–3 span of جنس Hijaz (1 – b2 – 3 – 5).",
      "bridge_text": "مقام Hijaz"
    }
  },
  "tr": {
    "syrian_arabic_c_c": {
      "name": "Standard Arabic / Suriye (C - F - A - d - g - c)",
      "description": "[Akort] Four upper courses tuned in Perfect Fourths (A-d-g-c), a Majör Third shift between F and A, and a low C bass course."
    },
    "arabic_classic_f_f": {
      "name": "Classical Arabic (F - A - d - g - c - f)",
      "description": "[Akort] Traditional tuning featuring a high F4 first course and a low F2 sixth course."
    },
    "arabic_d_c": {
      "name": "Mısır Arabic (D - G - A - d - g - c)",
      "description": "[Akort] Low D2 and G2 bass courses providing sympathetic resonance for D-rooted Maqamat (Bayati, Saba, Hijaz, Kurd)."
    },
    "turkish_d_a": {
      "name": "Türk / Greek Standard (D - E - A - B - e - a)",
      "description": "[Akort] Tuned one whole tone above classical Arabic pitch, featuring Majör Second intervals between B-A and E-D."
    },
    "iraqi_bashir": {
      "name": "Irak / Mounir Bashir (C - D - G - c - f - f')",
      "description": "[Akort] Built on Perfect Fourths from the 5th to 2nd courses with a resonant high F4 octave course."
    },
    "jins_rast": {
      "name": "Cins Rast (Dörtlü Çeşni)",
      "description": "[Cins] Foundational tetrachord of the Rast family, defined by its neutral third (Sikah ~335 cents)."
    },
    "jins_bayati": {
      "name": "Cins Bayati (Dörtlü Çeşni)",
      "description": "[Cins] Lyrical and central tetrachord in Arabic music, opening with a 3/4-tone interval."
    },
    "jins_sikah": {
      "name": "Cins Sikah (Trichord)",
      "description": "[Cins] Three-note cell whose tonic itself rests on a quarter-tone pitch (Eb-)."
    },
    "jins_hijaz": {
      "name": "Cins Hijaz (Dörtlü Çeşni)",
      "description": "[Cins] Dörtlü Çeşni featuring an expressive augmented second leap (6 quarter tones) between degrees 2 and 3."
    },
    "jins_saba": {
      "name": "Cins Saba (Eksiltilmiş Dörtlü Çeşni)",
      "description": "[Cins] Compressed tetrachord with a diminished fourth on the 4th degree and its Ghammaz on the 3rd degree."
    },
    "jins_kurd": {
      "name": "Cins Kurd (Dörtlü Çeşni)",
      "description": "[Cins] 12-TET tetrachord without quarter tones (Semitone - Whole Tone - Whole Tone), identical to the Phrygian tetrachord."
    },
    "jins_nahawand": {
      "name": "Cins Nahawand (Dörtlü Çeşni)",
      "description": "[Cins] Standard minor tetrachord (Whole Tone - Semitone - Whole Tone)."
    },
    "jins_ajam": {
      "name": "Cins Ajam (Dörtlü Çeşni)",
      "description": "[Cins] Standard major tetrachord (Whole Tone - Whole Tone - Semitone)."
    },
    "jins_nikriz": {
      "name": "Cins Nikriz (Beşli Çeşni)",
      "description": "[Cins] Minör pentachord featuring an augmented second leap between b3 and #4."
    },
    "jins_athar_kurd": {
      "name": "Cins Athar Kurd (Beşli Çeşni)",
      "description": "[Cins] Hybrid pentachord combining a Cins Kurd base with the raised #4 leap of Nikriz."
    },
    "maqam_rast": {
      "name": "Makam Rast",
      "description": "[Makam] The central pillar of the Makam system. Uses a neutral 7th (Awj) ascending and a minor 7th (Ajam) descending.",
      "lower_jins": "Cins Rast (on 1st degree)",
      "upper_jins_asc": "Cins Rast (on 5th degree)",
      "upper_jins_desc": "Cins Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Affirming the Qarar & Nötr 3rd (Sikah)",
          "summary": "Opens on the Qarar (1), ascends to the 5th degree (Ghammaz) through Sikah (3-), and resolves back to the tonic."
        },
        {
          "title": "2. Ghammaz — Development on the 5th Degree (Nawa) & Awj (7-)",
          "summary": "Explores the upper Cins Rast reaching the neutral 7th (7-) and octave before resting on the Ghammaz (5)."
        },
        {
          "title": "3. Kafla (Kadans) — Descending Kadans with b7 (Ajam)",
          "summary": "Replaces the neutral 7th with the minor 7th (b7 / Cins Nahawand) descending and seals the resolution via 3- → 2 → 1."
        }
      ]
    },
    "maqam_bayati": {
      "name": "Makam Bayati",
      "description": "[Makam] Deeply expressive Makam rooted on D (Dukah), featuring a microtonal 2nd degree (Eb-) and Ghammaz on the 4th degree (G).",
      "lower_jins": "Cins Bayati (on 1st degree)",
      "upper_jins_asc": "Cins Nahawand (on 4th degree)",
      "upper_jins_desc": "Cins Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Signature of the Nötr 2nd (2-)",
          "summary": "Weaves around the tonic (1), neutral 2nd (2-), and minor 3rd (b3), establishing the intimate character of Cins Bayati."
        },
        {
          "title": "2. Ghammaz — Pivot on the 4th Degree (Cins Nahawand)",
          "summary": "Steps into the Ghammaz (4), develops the upper minor tetrachord up to b7, and returns to the 4th degree."
        },
        {
          "title": "3. Kafla (Kadans) — Traditional Bayati Resolution",
          "summary": "Descends from the 5th degree through the Ghammaz (4), caresses b3 and 2- with rubato, and rests on the Qarar."
        }
      ]
    },
    "maqam_saba": {
      "name": "Makam Saba",
      "description": "[Makam] Renowned for its poignant, spiritual atmosphere; features a diminished fourth (b4) and an overlapping Cins Hijaz on the 3rd degree.",
      "lower_jins": "Cins Saba (on 1st degree)",
      "upper_jins_asc": "Cins Hijaz (on 3rd degree)",
      "upper_jins_desc": "Cins Hijaz (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Tension of the Eksiltilmiş 4th (b4)",
          "summary": "Exposes the compressed 1 – 2- – b3 – b4 core, highlighting the downward pull of b4 toward the Ghammaz (b3)."
        },
        {
          "title": "2. Ghammaz — Cins Hijaz on the 3rd Degree (b3)",
          "summary": "From the Ghammaz (b3), ascends through the characteristic Hijaz leap b4 → 5 → b6."
        },
        {
          "title": "3. Kafla (Kadans) — Dramatic Rest on the Qarar",
          "summary": "Circles the Ghammaz (b3) and glides down through the neutral 2nd (2-) into the tonic."
        }
      ]
    },
    "maqam_hijaz": {
      "name": "Makam Hijaz",
      "description": "[Makam] Combines a lower Cins Hijaz with Cins Rast ascending (neutral 6th) and Cins Nahawand descending (Phrygian Dominant).",
      "lower_jins": "Cins Hijaz (on 1st degree)",
      "upper_jins_asc": "Cins Rast (on 4th degree)",
      "upper_jins_desc": "Cins Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — The Artırılmış 2nd Leap (b2 ↔ 3)",
          "summary": "Highlights the magnetic tension between b2 and the major 3rd, resolving into the Ghammaz (4) and back to the Qarar."
        },
        {
          "title": "2. Ghammaz — Ascent with Cins Rast (Nötr 6th)",
          "summary": "From the Ghammaz (4), rises to the 5th degree and touches the neutral 6th (6-) toward b7."
        },
        {
          "title": "3. Kafla (Kadans) — Descent with b6 (Nahawand) → b2 → 1",
          "summary": "Uses b6 on the descent, crosses the signature 3 → b2 interval, and closes on the tonic."
        }
      ]
    },
    "maqam_nahawand": {
      "name": "Makam Nahawand",
      "description": "[Makam] Free of quarter tones; alternates between Harmonic Minör ascending and Natural Minör (Aeolian) descending.",
      "lower_jins": "Cins Nahawand (on 1st degree)",
      "upper_jins_asc": "Cins Hijaz (on 5th degree)",
      "upper_jins_desc": "Cins Kurd (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Clarity of the Minör Dörtlü Çeşni",
          "summary": "Outlines the lyrical 1 – b3 – 5 arpeggio and settles on the minor 3rd and tonic."
        },
        {
          "title": "2. Ghammaz — Cins Hijaz on the 5th Degree (Leading Tone 7)",
          "summary": "From the 5th degree, highlights the b6 → 7 leap resolving brightly into the octave."
        },
        {
          "title": "3. Kafla (Kadans) — Natural Descent with b7",
          "summary": "Relaxes the leading tone to b7 on the descent and concludes on the Qarar."
        }
      ]
    },
    "maqam_kurd": {
      "name": "Makam Kurd",
      "description": "[Makam] Structurally equivalent to the Phrygian Mod, articulated through the interplay between Cins Kurd (D) and Cins Nahawand (G).",
      "lower_jins": "Cins Kurd (on 1st degree)",
      "upper_jins_asc": "Cins Nahawand (on 4th degree)",
      "upper_jins_desc": "Cins Nahawand (on 4th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Phrygian Appoggiatura (b2 → 1)",
          "summary": "Opens by affirming the 4th degree (Ghammaz) and descends through b3 and b2 (Kurdi) to the tonic."
        },
        {
          "title": "2. Ghammaz — Expansion on the 4th Degree",
          "summary": "Melodically develops the upper Cins Nahawand up to b7."
        },
        {
          "title": "3. Kafla (Kadans) — Characteristic Kurdi Kadans",
          "summary": "Lingers on the b2 degree before resolving definitively to the tonic."
        }
      ]
    },
    "maqam_sikah": {
      "name": "Makam Sikah",
      "description": "[Makam] Tonic positioned on the quarter-tone Sikah (Eb-), with its Ghammaz on the 3rd degree (natural G).",
      "lower_jins": "Cins Sikah (on 1st degree)",
      "upper_jins_asc": "Cins Rast (on 3rd degree)",
      "upper_jins_desc": "Cins Rast (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Affirming the Mikrotonal Tonic",
          "summary": "Circles the quarter-tone tonic (1) and leans on the Ghammaz (3)."
        },
        {
          "title": "2. Ghammaz — Cins Rast on the 3rd Degree",
          "summary": "From the 3rd degree, ascends through the 4th and microtonal 5th degrees."
        },
        {
          "title": "3. Kafla (Kadans) — Return to Sikah",
          "summary": "Smoothly resolves 3 → 2 → 1 onto the microtonal tonic."
        }
      ]
    },
    "maqam_huzam": {
      "name": "Makam Huzam",
      "description": "[Makam] Most beloved member of the Sikah family; pairs the microtonal Eb- tonic with Cins Hijaz on G.",
      "lower_jins": "Cins Sikah (on 1st degree)",
      "upper_jins_asc": "Cins Hijaz (on 3rd degree)",
      "upper_jins_desc": "Cins Rast (on 3rd degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Luminous Sikah Trichord",
          "summary": "Establishes the microtonal tonic and the pivot on the 3rd degree (G)."
        },
        {
          "title": "2. Ghammaz — Hijaz Leap on the 3rd Degree",
          "summary": "Explores the signature b4 → 5 → 6 Hijaz leap starting from the Ghammaz."
        },
        {
          "title": "3. Kafla (Kadans) — Classical Huzam Kadans",
          "summary": "Descends from the 5th degree through the Ghammaz (3) to final rest."
        }
      ]
    },
    "maqam_nikriz": {
      "name": "Makam Nikriz",
      "description": "[Makam] Equivalent to Dorian #4 (4th mode of Harmonic Minör), built on a lower Nikriz pentachord.",
      "lower_jins": "Cins Nikriz (on 1st degree)",
      "upper_jins_asc": "Cins Nahawand (on 5th degree)",
      "upper_jins_desc": "Cins Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Nikriz Beşli Çeşni (b3 ↔ #4)",
          "summary": "Highlights the augmented 2nd leap between b3 and #4 resolving into the Ghammaz (5)."
        },
        {
          "title": "2. Ghammaz — Cins Nahawand on the 5th Degree",
          "summary": "From the 5th degree, rises through the major 6th and b7 to the octave."
        },
        {
          "title": "3. Kafla (Kadans) — Resolution via #4 and b3",
          "summary": "Returns from the Ghammaz (5) articulating the #4 → b3 → 2 → 1 path."
        }
      ]
    },
    "maqam_nawa_athar": {
      "name": "Makam Nawa Athar",
      "description": "[Makam] Features two augmented 2nd leaps within a single octave (Nikriz + Hijaz). Identical to the Hungarian Minör scale.",
      "lower_jins": "Cins Nikriz (on 1st degree)",
      "upper_jins_asc": "Cins Hijaz (on 5th degree)",
      "upper_jins_desc": "Cins Hijaz (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Double Chromatic Tension",
          "summary": "Ascends through the Nikriz pentachord (1 – 2 – b3 – #4 – 5), creating strong pull toward the Ghammaz."
        },
        {
          "title": "2. Ghammaz — Second Artırılmış Leap (b6 ↔ 7)",
          "summary": "On the 5th degree, articulates the second augmented interval (b6 → 7) closing on the octave."
        },
        {
          "title": "3. Kafla (Kadans) — Dramatic Symmetric Descent",
          "summary": "Chains both augmented leaps downward into the final tonic resolution."
        }
      ]
    },
    "maqam_ajam": {
      "name": "Makam Ajam",
      "description": "[Makam] Equivalent to the Majör Dizi (Ionian) ascending, often flexing the minor 7th (Mixolydian) in descending cadences.",
      "lower_jins": "Cins Ajam (on 1st degree)",
      "upper_jins_asc": "Cins Ajam (on 5th degree)",
      "upper_jins_desc": "Cins Nahawand (on 5th degree)",
      "sayr_phrases": [
        {
          "title": "1. Istihlal — Brilliance of the Ajam Üçlü Akor (1 - 3 - 5)",
          "summary": "Establishes the bright character of Cins Ajam resting on the major 3rd and 5th degree (Ghammaz)."
        },
        {
          "title": "2. Ghammaz — Ascent with Majör 7th (7)",
          "summary": "Reaches the octave energetically through the leading tone (7) above the 5th degree."
        },
        {
          "title": "3. Kafla (Kadans) — Descending Inflection with b7",
          "summary": "Softens the descent by introducing the minor 7th (b7) before closing on the Qarar."
        }
      ]
    },
    "mode_ionian": {
      "name": "[Greek Mod] Ionian (Natural Majör)",
      "description": "[Mod] Standard Majör mode. Characteristic note: Perfect 4th.",
      "bridge_text": "Makam Ajam (Ascending)"
    },
    "mode_dorian": {
      "name": "[Greek Mod] Dorian",
      "description": "[Mod] Minör mode featuring a characteristic Majör 6th (18q).",
      "bridge_text": "Makam Nahawand (Majör 6th Variant)"
    },
    "mode_phrygian": {
      "name": "[Greek Mod] Phrygian",
      "description": "[Mod] Minör mode with a characteristic minor 2nd (b2). Exact mirror of Makam Kurd.",
      "bridge_text": "Makam Kurd (Identical)"
    },
    "mode_lydian": {
      "name": "[Greek Mod] Lydian",
      "description": "[Mod] Majör mode featuring a characteristic augmented 4th (#4).",
      "bridge_text": "Makam Nikriz (shares #4)"
    },
    "mode_mixolydian": {
      "name": "[Greek Mod] Mixolydian",
      "description": "[Mod] Majör mode with a minor 7th (b7). Matches the descending path of Makam Ajam.",
      "bridge_text": "Makam Ajam (Descending)"
    },
    "mode_aeolian": {
      "name": "[Greek Mod] Aeolian (Natural Minör)",
      "description": "[Mod] Natural minor scale with a characteristic b6.",
      "bridge_text": "Makam Nahawand (Descending)"
    },
    "mode_locrian": {
      "name": "[Greek Mod] Locrian",
      "description": "[Mod] Half-diminished mode with b2 and b5.",
      "bridge_text": "Makam Saba (related via dim 4th / b5)"
    },
    "scale_harmonic_minor": {
      "name": "[Altered Minör] Harmonic Minör",
      "description": "[Dizi] Identical to ascending Makam Nahawand (Cins Nahawand + Cins Hijaz).",
      "bridge_text": "Makam Nahawand (Ascending)"
    },
    "scale_phrygian_dom": {
      "name": "[Altered Minör] Phrygian Dominant",
      "description": "[Dizi] 5th mode of Harmonic Minör. Exact structure of 12-TET Makam Hijaz.",
      "bridge_text": "Makam Hijaz (Descending)"
    },
    "scale_double_harmonic": {
      "name": "[Altered Minör] Double Harmonic (Byzantine)",
      "description": "[Dizi] Two symmetric Hijaz tetrachords (1 - b2 - 3 - 4 - 5 - b6 - 7).",
      "bridge_text": "Makam Hijaz Kar (Hijaz + Hijaz)"
    },
    "scale_hungarian_minor": {
      "name": "[Altered Minör] Hungarian Minör",
      "description": "[Dizi] Harmonic minor with #4. Exact equivalent of Makam Nawa Athar.",
      "bridge_text": "Makam Nawa Athar (Identical)"
    },
    "sym_whole_tone": {
      "name": "[Symmetric] Whole Tone (Hexatonic)",
      "description": "[Simetrik] Continuous symmetry every whole tone (4 quarter tones). Generates uniform diagonal shapes across 4th-tuned courses."
    },
    "sym_dim_wh": {
      "name": "[Symmetric] Eksiltilmiş (Whole - Half)",
      "description": "[Simetrik] Octatonic scale symmetric every minor 3rd (6 quarter tones). Symmetry axes highlighted in gold."
    },
    "sym_dim_hw": {
      "name": "[Symmetric] Dominant Eksiltilmiş (Half - Whole)",
      "description": "[Simetrik] Dominant octatonic. Its first 4 degrees form Cins Saba Zamzama.",
      "bridge_text": "Cins Saba Zamzama (first 4 degrees)"
    },
    "sym_augmented": {
      "name": "[Symmetric] Artırılmış (Hexatonic)",
      "description": "[Simetrik] Symmetric every Majör 3rd (8 quarter tones). Ideal for exploring the F-A shift between the 5th and 4th courses."
    },
    "sym_chromatic_12": {
      "name": "[Symmetric] Western Chromatic (12-TET)",
      "description": "[Simetrik] All 12 tempered semitones for 4-finger-per-course mechanical workouts."
    },
    "sym_arab_24": {
      "name": "[Symmetric] Full Mikrotonal Grid (24-TET)",
      "description": "[Simetrik] Complete map of all 24 quarter tones per octave."
    },
    "chord_oud_power": {
      "name": "[Oud Modal] Open Fifth / Drone (1 - 5 - 8)",
      "description": "[Akor] Traditional Oud accompaniment voicing (no 3rd), preserving the microtonal purity of the melody.",
      "bridge_text": "Universal (All Maqamat)"
    },
    "chord_rast_triad": {
      "name": "[Mikrotonal] Rast Nötr Üçlü Akor (1 - 3- - 5)",
      "description": "[Akor] Üçlü Akor with a Nötr Third (Sikah at 7q / ~335 cents). Neither major nor minor — authentic Rast sonority.",
      "bridge_text": "Makam Rast / Cins Rast"
    },
    "chord_rast_7": {
      "name": "[Mikrotonal] Rast Nötr 7th (1 - 3- - 5 - 7-)",
      "description": "[Akor] Mikrotonal tetrad combining the neutral 3rd (Sikah) and neutral 7th (Awj).",
      "bridge_text": "Makam Rast (Ascending with Awj)"
    },
    "chord_bayati_modal": {
      "name": "[Mikrotonal] Bayati Modal Cluster (1 - 2- - 4 - 5)",
      "description": "[Akor] Asılı voicing with a neutral 2nd (3q) and perfect 4th (Ghammaz), ideal for Bayati cadences.",
      "bridge_text": "Makam Bayati"
    },
    "chord_hijaz_modal": {
      "name": "[Oud Modal] Hijaz Akor (1 - b2 - 3 - 5)",
      "description": "[Akor] Majör triad with an added minor 2nd (b2), spotlighting the signature augmented 2nd of Hijaz.",
      "bridge_text": "Makam Hijaz"
    },
    "chord_saba_modal": {
      "name": "[Mikrotonal] Saba Eksiltilmiş (1 - 2- - b3 - b4)",
      "description": "[Akor] Dramatic voicing containing the neutral 2nd (3q), minor 3rd (6q), and diminished 4th (8q = Ghammaz).",
      "bridge_text": "Makam Saba"
    },
    "chord_sikah_modal": {
      "name": "[Mikrotonal] Sikah / Huzam Akor (1 - 3- - 5-)",
      "description": "[Akor] Built on the microtonal Sikah tonic (Eb-) with natural G (7q) and natural Bb (14q).",
      "bridge_text": "Makam Sikah / Huzam"
    },
    "chord_sus4": {
      "name": "[Oud Modal] Asılı Sus4 (1 - 4 - 5)",
      "description": "[Akor] Replaces the 3rd with a perfect 4th, avoiding clashes with quarter tones in the melody.",
      "bridge_text": "Nötr accompaniment for Bayati, Kurd & Rast"
    },
    "chord_sus2": {
      "name": "[Oud Modal] Asılı Sus2 (1 - 2 - 5)",
      "description": "[Akor] Open fifth-and-second sonority, highly idiomatic across open Oud courses.",
      "bridge_text": "Open accompaniment for Nahawand & Rast"
    },
    "chord_quartal": {
      "name": "[Oud Modal] Quartal Voicing (1 - 4 - b7)",
      "description": "[Akor] Stacked perfect fourths exploiting the natural symmetry of the Oud's tuning."
    },
    "chord_maj": {
      "name": "[Üçlü Akor] Majör (1 - 3 - 5)",
      "description": "[Akor] Fundamental major triad (Karar, Majör 3rd at 8q, Perfect 5th at 14q).",
      "bridge_text": "Makam Ajam / Cins Ajam"
    },
    "chord_min": {
      "name": "[Üçlü Akor] Minör (1 - b3 - 5)",
      "description": "[Akor] Fundamental minor triad (Karar, Minör 3rd at 6q, Perfect 5th at 14q).",
      "bridge_text": "Makam Nahawand / Kurd"
    },
    "chord_dim": {
      "name": "[Üçlü Akor] Eksiltilmiş (1 - b3 - b5)",
      "description": "[Akor] Symmetric triad of stacked minor thirds (0q, 6q, 12q).",
      "bridge_text": "Cins Saba Zamzama / Locrian"
    },
    "chord_aug": {
      "name": "[Üçlü Akor] Artırılmış (1 - 3 - #5)",
      "description": "[Akor] Symmetric triad of stacked major thirds (0q, 8q, 16q)."
    },
    "chord_dom7": {
      "name": "[Tetrad] Dominant 7th — 7 (1 - 3 - 5 - b7)",
      "description": "[Akor] Majör-minor 7th dominant tetrad. Direct harmonic foundation for Cins Hijaz.",
      "bridge_text": "Makam Hijaz (Tonic Harmony)"
    },
    "chord_maj7": {
      "name": "[Tetrad] Majör 7th — Maj7 (1 - 3 - 5 - 7)",
      "description": "[Akor] Majör tetrad with a major 7th (22q).",
      "bridge_text": "Makam Ajam"
    },
    "chord_min7": {
      "name": "[Tetrad] Minör 7th — m7 (1 - b3 - 5 - b7)",
      "description": "[Akor] Minör tetrad with a minor 7th.",
      "bridge_text": "Makam Nahawand (Descending) / Kurd"
    },
    "chord_m7b5": {
      "name": "[Tetrad] Half-Eksiltilmiş — m7b5 (1 - b3 - b5 - b7)",
      "description": "[Akor] Half-diminished chord, ideal for harmonizing cadences in Saba and Lami.",
      "bridge_text": "Makam Lami / Saba"
    },
    "cad_rast": {
      "name": "Kafla (Kadans) Makam Rast (I - IV - V - bVII - I)",
      "description": "[Kadans] Classical modal cadence for Makam Rast: departs from the neutral tonic triad (Rast), moves to IV (Jaharkah), touches the Ghammaz on V (Nawa), and uses the descending bVII major chord (Ajam) to resolve to the Qarar.",
      "roles": [
        "Tonic w/ Nötr 3rd",
        "Subdominant (Jaharkah)",
        "Modal Pivot (Nawa)",
        "Subtonic (Ajam)",
        "Final Resolution"
      ]
    },
    "cad_bayati": {
      "name": "Kafla (Kadans) Makam Bayati (I - iv - bVII - v - I)",
      "description": "[Kadans] Traditional Bayati cadence: affirms the microtonal tonic cluster (Dukah), rises to Cins Nahawand on the 4th degree (Ghammaz on G), leans on the major subtonic (C), and resolves with a modal suspension.",
      "roles": [
        "Bayati Tonic",
        "2nd Cins (Nahawand)",
        "Subtonic Support",
        "Dominant Suspension",
        "Final Rest (Dukah)"
      ]
    },
    "cad_hijaz": {
      "name": "Kafla (Kadans) Makam Hijaz / Andalusian (I - iv - bIII - bII - I)",
      "description": "[Kadans] Iconic descending progression of the Hijaz family and Mediterranean/Andalusian repertoire: descends stepwise from the Ghammaz (iv) through the Neapolitan bII to rest on the Majör/Hijaz tonic.",
      "roles": [
        "Hijaz Center",
        "4th-Degree Pivot",
        "Modal Descent",
        "Phrygian b2 Tension",
        "Majör/Hijaz Resolution"
      ]
    },
    "cad_saba": {
      "name": "Kafla (Kadans) Makam Saba (i° - bIII - bVII - bII - i°)",
      "description": "[Kadans] Reflects the unique tension of Makam Saba: starts on the compressed tetrachord (diminished 4th), illuminates the Ghammaz on bIII (Cins Hijaz on F), and returns via bII to the Saba tonic.",
      "roles": [
        "Saba Tonic",
        "Cins Hijaz on 3rd Degree",
        "Low Passing Akor",
        "Semitone Approach",
        "Saba Resolution"
      ]
    },
    "cad_nahawand": {
      "name": "Kafla (Kadans) Makam Nahawand (i - iv - bVI - V7 - i)",
      "description": "[Kadans] Dramatic Nahawand cadence: explores the minor subdominant, the lyrical bVI degree, and uses Cins Hijaz on the 5th degree (V7 with leading tone) to seal the minor tonic resolution.",
      "roles": [
        "Nahawand Tonic",
        "Minör Subdominant",
        "Lyrical Expansion",
        "Dominant Cins Hijaz",
        "Minör Resolution"
      ]
    },
    "cad_kurd": {
      "name": "Kafla (Kadans) Makam Kurd / Phrygian (i - iv - bVII - bII - i)",
      "description": "[Kadans] Smooth 12-TET Phrygian cadence defined by the bII Majör chord (one semitone above the root) resolving into the minor/sus4 Qarar.",
      "roles": [
        "Kurd Tonic",
        "4th-Degree Pivot",
        "Modal Support",
        "b2 → 1 Kadans",
        "Kurd Rest"
      ]
    },
    "cad_sikah": {
      "name": "Kafla (Kadans) Makam Sikah / Huzam (I- - III - II - bVII- - I-)",
      "description": "[Kadans] Kadans rooted on a quarter tone (Eb-): articulates the Ghammaz on the 3rd degree (G with Cins Hijaz/Rast), passes through F major, and resolves to the microtonal Sikah tonic.",
      "roles": [
        "Quarter-Tone Tonic",
        "Pivot on G (Nawa)",
        "F Majör Support",
        "Low Subtonic",
        "Sikah Resolution"
      ]
    },
    "cad_nikriz": {
      "name": "Kafla (Kadans) Makam Nikriz (i - II7 - v - bVII - i)",
      "description": "[Kadans] Spotlights the characteristic raised 4th (#4) of the Nikriz pentachord via the Majör/Dominant II7 chord paired with the minor Ghammaz on v.",
      "roles": [
        "Nikriz Tonic",
        "#4 Highlight",
        "Cins Nahawand on 5th",
        "Descending Kadans",
        "Final Rest"
      ]
    },
    "cad_nawa_athar": {
      "name": "Kafla (Kadans) Makam Nawa Athar (i - #iv° - V - bVI - i)",
      "description": "[Kadans] Explores the double augmented second (Nikriz + Hijaz): creates strong chromatic pull between #iv° and V (Cins Hijaz) before resolving to the minor tonic.",
      "roles": [
        "Nawa Athar Tonic",
        "Leading Tone to Ghammaz",
        "Cins Hijaz on 5th Degree",
        "Modal Deception (Hisar)",
        "Dramatic Resolution"
      ]
    },
    "cad_ajam": {
      "name": "Kafla (Kadans) Makam Ajam (I - IV - bVII - V7 - I)",
      "description": "[Kadans] Blends bright major tonality with the signature descending minor 7th inflection (bVII chord) before final dominant preparation.",
      "roles": [
        "Ajam Tonic",
        "Subdominant",
        "Descending Inflection",
        "Dominant (5th Degree)",
        "Majör Resolution"
      ]
    },
    "iqa_maqsum": {
      "name": "Maqsum (4/4) — Pillar of Arabic Music",
      "description": "[Usul] The most fundamental rhythmic cycle in classical and folk Arabic music (DUM TAK - TAK DUM - TAK -)."
    },
    "iqa_baladi": {
      "name": "Baladi / Masmoudi Saghir (4/4)",
      "description": "[Usul] Characterized by two consecutive low DUM strokes at the opening (DUM DUM - TAK DUM - TAK -)."
    },
    "iqa_samai_thaqil": {
      "name": "Samai Thaqil (10/8 — 3 + 2 + 2 + 3)",
      "description": "[Usul] Noble asymmetric cycle in 10/8 (grouped 3+2+2+3), foundation of instrumental Samai compositions."
    },
    "iqa_aqsaq": {
      "name": "Aqsaq / Aksak (9/8) — Türk",
      "description": "[Usul] Limping 9/8 (2+2+2+3) Ottoman rhythmic cycle for Semai and Anatolian melodies."
    },
    "iqa_saidi": {
      "name": "Saidi (4/4) — Upper Egypt",
      "description": "[Usul] Energetic cousin of Maqsum featuring two DUM strokes in the middle of the bar (DUM TAK - DUM DUM - TAK -)."
    },
    "iqa_jurjina": {
      "name": "Jurjina (10/8) — Iraq / Baghdad",
      "description": "[Usul] Signature Irak 10/8 asymmetric groove with spacious trailing rests."
    },
    "iqa_malfuf": {
      "name": "Malfuf / Laff (2/4)",
      "description": "[Usul] Circular binary cycle used in lively introductions and Taqsim transitions."
    },
    "scale_pentatonic_minor": {
      "name": "Minör Pentatonic (1 – b3 – 4 – 5 – b7)",
      "description": "[Dizi] Universal 5-note semitone-free scale; foundation of Blues, Folk, Rock, and open Oud improvisation.",
      "bridge_text": "Makam Nahawand"
    },
    "scale_pentatonic_major": {
      "name": "Majör Pentatonic (1 – 2 – 3 – 5 – 6)",
      "description": "[Dizi] Bright 5-note scale heard across global folk, Celtic, East Asian, and Brazilian melodies.",
      "bridge_text": "Makam Ajam"
    },
    "scale_blues": {
      "name": "Blues Dizi (1 – b3 – 4 – b5 – 5 – b7)",
      "description": "[Dizi] Minör pentatonic plus the b5 blue note (tritone), ideal for expressive glides on a fretless Oud.",
      "bridge_text": "Makam Nahawand"
    },
    "scale_blues_micro": {
      "name": "Mikrotonal Blues 24-TET (Nötr 3- & 7-)",
      "description": "[Dizi] Harnesses the fretless Oud neck to play authentic neutral 3rd and 7th blue notes of Delta & Sahel Blues.",
      "bridge_text": "Makam Rast"
    },
    "scale_lydian_b7": {
      "name": "Lydian b7 (Northeastern Brazilian / Acoustic)",
      "description": "[Dizi] Dizi with #4 and b7 (4th mode of Melodic Minör), signature of Brazilian Baião, rabeca, and modern Jazz.",
      "bridge_text": "Makam Ajam"
    },
    "scale_melodic_minor": {
      "name": "Melodic Minör (Jazz Minör)",
      "description": "[Dizi] Minör mode with natural 6th and major 7th, cornerstone of contemporary Jazz harmony.",
      "bridge_text": "Makam Nahawand"
    },
    "scale_phrygian_dominant": {
      "name": "Phrygian Dominant (Flamenco / 12-TET Hijaz)",
      "description": "[Dizi] 5th mode of Harmonic Minör (1 – b2 – 3 – 4 – 5 – b6 – b7), direct bridge across Hijaz, Flamenco, and Rebetiko.",
      "bridge_text": "Makam Hijaz"
    },
    "iqa_chiftetelli": {
      "name": "Chiftetelli / Tsifteteli (8/4 — Aegean & Levant)",
      "description": "[Usul] Slow, swaying 8/4 cycle shared by Greek Rebetiko, Anatolian, and Levantine traditions."
    },
    "iqa_rumba_flamenca": {
      "name": "Tangos / Rumba Flamenca (4/4 — Andalusia)",
      "description": "[Usul] Driving 4/4 Andalusian compás suited to Flamenco phrasing and Oud-guitar fusion."
    },
    "iqa_baiao": {
      "name": "Baião / Zabumba (2/4 — Northeastern Brazil)",
      "description": "[Usul] Syncopated 2/4 zabumba pulse from Northeastern Brazil, pairing naturally with Lydian b7."
    },
    "iqa_waltz_34": {
      "name": "Triple Pulse / Waltz (3/4 — Universal)",
      "description": "[Usul] Balanced 3/4 cycle for European folk, Renaissance dance forms, and contemporary Jazz waltzes."
    },
    "maqam_hijaz_kar": {
      "name": "Makam Hijaz Kar",
      "description": "[Makam] Symmetrical dramatic Makam mirroring Cins Hijaz on both Qarar (C) and Ghammaz (G) with twin augmented-second leaps.",
      "lower_jins": "Cins Hijaz (1 – b2 – 3 – 4)",
      "upper_jins_asc": "Upper Cins Hijaz (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Upper Cins Hijaz (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Double Hijaz Symmetry",
          "summary": "Establishes lower Cins Hijaz and illuminates the upper Hijaz on Ghammaz G."
        }
      ]
    },
    "maqam_bayati_shuri": {
      "name": "Makam Bayati Shuri",
      "description": "[Makam] Passionate Bayati cousin pairing lower Cins Bayati (D) with upper Cins Hijaz starting on the 4th degree (G).",
      "lower_jins": "Cins Bayati (1 – 2- – b3 – 4)",
      "upper_jins_asc": "Cins Hijaz on 4th (4 – b5 – 6 – b7)",
      "upper_jins_desc": "Cins Hijaz on 4th (4 – b5 – 6 – b7)",
      "sayr_phrases": [
        {
          "title": "1. Bayati → Hijaz on Ghammaz",
          "summary": "Opens on the neutral 2nd (2-) and contrasts sharply with the Hijaz leap above the 4th."
        }
      ]
    },
    "maqam_suznak": {
      "name": "Makam Suznak",
      "description": "[Makam] Celebrated Rast family member combining the noble lower Rast pentachord (C) with dramatic upper Cins Hijaz on the 5th (G).",
      "lower_jins": "Cins Rast (1 – 2 – 3- – 4 – 5)",
      "upper_jins_asc": "Cins Hijaz on 5th (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Cins Hijaz on 5th (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Rast → Hijaz on 5th",
          "summary": "Establishes the neutral 3rd (3-) and opens the Hijaz color above Ghammaz G."
        }
      ]
    },
    "maqam_jiharkah": {
      "name": "Makam Jiharkah",
      "description": "[Makam] Bright, serene Makam centered on F (Jaharkah), uniting a major lower pentachord with a neutral 7th (7-) ascending.",
      "lower_jins": "Cins Jiharkah (1 – 2 – 3 – 4 – 5)",
      "upper_jins_asc": "Upper Cins Rast (5 – 6 – 7- – 8)",
      "upper_jins_desc": "Cins Nahawand (5 – 6 – b7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. Solar Opening on Jaharkah",
          "summary": "Presents the major pentachord shaded by a microtonal neutral 7th ascending."
        }
      ]
    },
    "maqam_athar_kurd": {
      "name": "Makam Athar Kurd",
      "description": "[Makam] Modern cinematic Makam combining a Kurd opening with a raised 4th (#4) and upper Cins Hijaz.",
      "lower_jins": "Cins Athar Kurd (1 – b2 – b3 – #4 – 5)",
      "upper_jins_asc": "Upper Cins Hijaz (5 – b6 – 7 – 8)",
      "upper_jins_desc": "Upper Cins Hijaz (5 – b6 – 7 – 8)",
      "sayr_phrases": [
        {
          "title": "1. b3 – #4 – 5 Leap",
          "summary": "Highlights the dramatic chromaticism across b2, b3, and #4 before settling on the 5th."
        }
      ]
    },
    "maqam_nahawand_murassah": {
      "name": "Makam Nahawand Murassah",
      "description": "[Makam] Jewel-inlaid Nahawand with a diminished 5th (Gb): classic minor lower tetrachord plus Cins Hijaz on the 4th.",
      "lower_jins": "Cins Nahawand (1 – 2 – b3 – 4)",
      "upper_jins_asc": "Cins Hijaz on 4th (4 – b5 – 6 – b7)",
      "upper_jins_desc": "Cins Hijaz on 4th (4 – b5 – 6 – b7)",
      "sayr_phrases": [
        {
          "title": "1. Nahawand Murassah (b5)",
          "summary": "Rises through minor and illuminates the b5–6 Hijaz leap over the 4th degree."
        }
      ]
    },
    "maqam_saba_zamzam": {
      "name": "Makam Saba Zamzam",
      "description": "[Makam] 12-TET sibling of Makam Saba replacing the neutral 2nd with b2 while preserving the poignant diminished 4th (b4).",
      "lower_jins": "Cins Saba Zamzam (1 – b2 – b3 – b4)",
      "upper_jins_asc": "Cins Hijaz on b3 (b3 – b4 – 5 – b6)",
      "upper_jins_desc": "Cins Hijaz on b3 (b3 – b4 – 5 – b6)",
      "sayr_phrases": [
        {
          "title": "1. Saba Zamzam Lament",
          "summary": "Alternates between b3 and the diminished 4th (b4) before resolving b2 → 1."
        }
      ]
    },
    "iqa_wahda": {
      "name": "Wahda (4/4) — Classic Lyrical",
      "description": "[Usul] Spacious 4/4 cycle anchored by a single deep opening Dum for vocal improvisation and Tarab."
    },
    "iqa_masmudi_kabir": {
      "name": "Masmudi Kabir (8/4) — Majestic",
      "description": "[Usul] Grand 16-subdivision cycle opening with twin Dums for stately Muwashahat and classical Mısır repertoire."
    },
    "scale_persian_shur": {
      "name": "Dastgah Shur / Raga Kafi (Persian Mikrotonal)",
      "description": "[Dizi] Foundational Persian mode featuring a koron neutral 2nd (2-) and meditative b6–b7 upper color, closely linked to Makam Bayati.",
      "bridge_text": "Makam Bayati"
    },
    "scale_raga_bhairav_chahargah": {
      "name": "Raga Bhairav / Dastgah Chahargah (India / Persia)",
      "description": "[Dizi] Devotional double-harmonic mode (1 – b2 – 3 – 4 – 5 – b6 – 7) bridging Hindustani Raga Bhairav, Persian Chahargah, and Makam Hijaz Kar.",
      "bridge_text": "Makam Hijaz Kar"
    },
    "iqa_chaabi_68": {
      "name": "Chaabi / Gnawa (6/8 — Maghreb)",
      "description": "[Usul] Hypnotic North African 6/8 ternary groove bridging Andalusian Oud, Chaabi, and Gnawa bass ostinatos."
    },
    "iqa_jazz_swing": {
      "name": "Caz Swing (4/4 — Ride / Aksan)",
      "description": "[Ritim] Caz standartları, minör blues ve Ud üçlüsü doğaçlaması için 2. ve 4. vuruşları öne çıkaran 4/4 swing nabzı."
    },
    "iqa_bossa_nova": {
      "name": "Bossa Nova (4/4 — Brezilya Klavesi)",
      "description": "[Ritim] Sıcak bas nabzı ile zarif senkoplu klave vurgularını dengeleyen 4/4 Brezilya Bossa Nova ritmi."
    },
    "scale_ionian": {
      "name": "Ionian Mod (Majör)",
      "description": "[Dizi] Diatonic major scale (12-TET), structural counterpart to Makam Ajam.",
      "bridge_text": "Makam Ajam"
    },
    "scale_dorian": {
      "name": "Dorian Mod",
      "description": "[Dizi] Minör mode with a raised natural 6th (1 – 2 – b3 – 4 – 5 – 6 – b7), essential for modal Jazz and folk fusion.",
      "bridge_text": "Makam Nahawand / Bayati"
    },
    "scale_phrygian": {
      "name": "Phrygian Mod",
      "description": "[Dizi] Minör mode with a flat 2nd (1 – b2 – b3 – 4 – 5 – b6 – b7), sharing the exact lower tetrachord of Makam Kurd.",
      "bridge_text": "Makam Kurd"
    },
    "scale_aeolian": {
      "name": "Aeolian Mod (Natural Minör)",
      "description": "[Dizi] Natural minor scale (1 – 2 – b3 – 4 – 5 – b6 – b7), corresponding to descending Makam Nahawand.",
      "bridge_text": "Makam Nahawand"
    },
    "chord_neutral": {
      "name": "Nötr Üçlü Akor (Rast: 1 – 3- – 5)",
      "description": "[Akor] Signature microtonal triad featuring the neutral 3rd (3-), ideal for arpeggiated Rast cadences.",
      "bridge_text": "Makam Rast"
    },
    "chord_power5": {
      "name": "Power Voicing / Open Fifth (1 – 5)",
      "description": "[Akor] Open fifth dyad without a 3rd, providing a neutral modal anchor over any Makam or global groove.",
      "bridge_text": "Modal Drone"
    },
    "iqa_ayyub": {
      "name": "Ayyub / Zar (2/4) — Trance",
      "description": "[Usul] Hypnotic 2/4 syncopated groove (D · · K D · T ·) used in Sufi dhikr, folk dances, and energetic Longa passages."
    },
    "chord_dim7": {
      "name": "Eksiltilmiş 7th (dim7)",
      "description": "[Akor] Symmetrical stack of minor 3rds (1 – b3 – b5 – bb7) for modulations and Choro.",
      "bridge_text": "Makam Hijaz / Nawa Athar"
    },
    "chord_mmaj7": {
      "name": "Minör Majör 7th (mMaj7)",
      "description": "[Akor] Dramatic minor-major tetrad (1 – b3 – 5 – 7), signature of ascending Nahawand.",
      "bridge_text": "Makam Nahawand"
    },
    "chord_6": {
      "name": "Majör 6th (6)",
      "description": "[Akor] Warm major sixth chord (1 – 3 – 5 – 6) for Bossa Nova, Choro, and Ajam cadences.",
      "bridge_text": "Makam Ajam"
    },
    "chord_min6": {
      "name": "Minör 6th (m6)",
      "description": "[Akor] Dorian/melodic minor chord (1 – b3 – 5 – 6), expressive in Oud Trio & Brazilian music.",
      "bridge_text": "Dorian Mod"
    },
    "chord_7sus4": {
      "name": "Dominant 7sus4",
      "description": "[Akor] Open modal dominant (1 – 4 – 5 – b7) offering smooth transition without 3rd clash.",
      "bridge_text": "Makam Rast (Ghammaz)"
    },
    "chord_add9": {
      "name": "Majör add9",
      "description": "[Akor] Majör triad colored by the 2nd/9th (1 – 2 – 3 – 5), spacious for arpeggios.",
      "bridge_text": "Makam Ajam"
    },
    "chord_madd9": {
      "name": "Minör add9 (madd9)",
      "description": "[Akor] Lyrical minor triad with 9th (1 – 2 – b3 – 5), modern Nahawand color.",
      "bridge_text": "Makam Nahawand"
    },
    "chord_7b9": {
      "name": "Dominant 7(b9) — Hijaz / Flamenco",
      "description": "[Akor] Dominant chord with flat 9th (1 – b2 – 3 – 5 – b7), harmonic core of Hijaz & Flamenco.",
      "bridge_text": "Makam Hijaz"
    },
    "chord_maj7_sharp11": {
      "name": "Lydian Maj7(#11) — Brazilian / Jazz",
      "description": "[Akor] Bright Lydian chord (1 – 3 – #4 – 5 – 7) bridging Modal Jazz and Northeastern Baião.",
      "bridge_text": "Lydian Mod"
    },
    "chord_rast7": {
      "name": "Rast Nötr 7th 24-TET (1–3-–5–7-)",
      "description": "[Akor] Full microtonal Rast tetrad with neutral 3rd and 7th (1 – 3- – 5 – 7-).",
      "bridge_text": "Makam Rast"
    },
    "chord_sikah": {
      "name": "Sikah Mikrotonal Üçlü Akor 24-TET (1–3-–5-)",
      "description": "[Akor] Signature microtonal resting triad of Makam Sikah / Huzam (1 – 3- – 5-).",
      "bridge_text": "Makam Sikah / Huzam"
    },
    "chord_bayati": {
      "name": "Bayati Modal Akor 24-TET (1–2-–4–5)",
      "description": "[Akor] Asılı modal voicing highlighting Bayati's neutral 2nd (1 – 2- – 4 – 5).",
      "bridge_text": "Makam Bayati"
    },
    "chord_hijaz": {
      "name": "Hijaz Modal Akor (1–b2–3–5)",
      "description": "[Akor] Modal voicing spotlighting the iconic b2–3 span of Cins Hijaz (1 – b2 – 3 – 5).",
      "bridge_text": "Makam Hijaz"
    }
  }
};

export const GLOSSARY_LOCALES = {
  "es": {
    "maqam": {
      "term": "Maqam (pl. Maqamat)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The modal system of traditional Arabic, Turca, and Middle Eastern music. More than a scale, it defines pitch classes (including quarter tones), resting hierarchy, modulation pivots, and melodic behavior (Sayr).",
      "appNote": ""
    },
    "jins": {
      "term": "Jins (pl. Ajnas)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Fundamental 3-note (trichord), 4-note (tetrachord), or 5-note (pentachord) modal building block. Full Maqamat are formed by chaining two or more Ajnas.",
      "appNote": ""
    },
    "qarar": {
      "term": "Qarar",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The tonic note or gravitational center of final resolution in a Maqam or Jins. Also refers to the lower register/octave.",
      "appNote": ""
    },
    "ghammaz": {
      "term": "Ghammaz",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The secondary dominant and primary structural pivot note where the lower Jins ends and the upper Jins begins (typically the 4th or 5th degree).",
      "appNote": ""
    },
    "sikah_interval": {
      "term": "Quarter Tone (Rub' al-Ton)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Characteristic microtonal interval situated between a semitone and a whole tone (~50 cents, often inflected by -15 to +15 cents depending on regional tradition).",
      "appNote": ""
    },
    "sayr": {
      "term": "Sayr",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The idiomatic melodic roadmap of a Maqam: where phrases begin, which degrees receive emphasis, how microtones are approached, and how phrases resolve.",
      "appNote": ""
    },
    "taqsim": {
      "term": "Taqsim (pl. Taqasim)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Solo instrumental improvisation, usually in free rhythm (rubato), in which the player explores the essence of a Maqam, modulates across Ajnas, and returns to the Qarar.",
      "appNote": ""
    },
    "istihlal": {
      "term": "Istihlal",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The opening phrase of a Taqsim or composition, immediately establishing the sonic identity and lower Jins of the Maqam.",
      "appNote": ""
    },
    "qafla": {
      "term": "Qafla",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "A melodic or harmonic cadential formula that concludes a phrase or Taqsim, bringing a definitive sense of rest on the Qarar.",
      "appNote": ""
    },
    "iqa": {
      "term": "Iqa' (pl. Iqa'at)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The system of rhythmic cycles in Arabic music, articulated through an interplay of low strokes (Dum), crisp edge strokes (Tak), and rests (Es).",
      "appNote": ""
    },
    "dum_tak": {
      "term": "Dum, Tak & Es",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Dum is the resonant center skin stroke; Tak is the bright rim stroke; Es is the rest that shapes the groove and swing of the rhythmic cycle.",
      "appNote": ""
    },
    "samai_aqsaq": {
      "term": "Samai Thaqil & Aqsaq",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Classic asymmetric rhythmic cycles of the Levantine and Ottoman instrumental repertoire. Samai divides 10 beats into (3+2+2+3) and Aqsaq divides 9 beats into (2+2+2+3).",
      "appNote": ""
    },
    "risha": {
      "term": "Risha",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The long flexible plectrum used to pluck the Oud's double courses, enabling expressive articulation, tremolos (fard), and micro-dynamics.",
      "appNote": ""
    },
    "shamsiyya": {
      "term": "Shamsiyya",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The carved geometric soundhole rosette on the Oud's soundboard, designed for both acoustic projection and visual ornament.",
      "appNote": ""
    },
    "raqma": {
      "term": "Raqma",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Hardwood, tortoiseshell, or mother-of-pearl inlay positioned between the fingerboard and main rosette to protect the soundboard from Risha strikes.",
      "appNote": ""
    },
    "sadaf_khatem": {
      "term": "Sadaf & Khatem",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Sadaf is iridescent mother-of-pearl inlay; Khatem refers to the geometric wood-and-bone purfling strips bordering the bowl and neck.",
      "appNote": ""
    },
    "anf_bajak": {
      "term": "Anf & Bajak",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Anf is the bone/ebony nut defining the vibrating string length (0q); Bajak is the backward-angled pegbox holding the friction pegs.",
      "appNote": ""
    },
    "arabic_degrees": {
      "term": "Persian-Arabic Note Names",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Traditional nomenclature for each degree of the fundamental scale: Rast (C), Dukah (D), Sikah (Eb-), Jaharkah (F), Nawa (G), Husayni (A), Awj (Bb-), and Mahur (B).",
      "appNote": ""
    },
    "quarter_tone": {
      "term": "Quarter Tone (Rub' al-Ton)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Characteristic microtonal interval of Arabic music (24-TET), situated between Western semitones. In live Oud performance it subtly shifts by regional school (Cairo, Damascus, Baghdad, Istanbul) between ~135¢ and ~165¢.",
      "appNote": ""
    },
    "heterophony": {
      "term": "Heterophony",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Traditional Middle Eastern ensemble texture where multiple instruments perform the same core melody simultaneously with individualized ornaments, phrasing, and rhythmic nuance.",
      "appNote": ""
    },
    "drone_pedal": {
      "term": "Drone / Pedal Point (Qarar)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "A continuous tonic (and optionally 5th) reference tone against which modal intervals and microtonal inflections are felt and tuned.",
      "appNote": ""
    },
    "open_voicing": {
      "term": "Open Voicing",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Acorde voicing that spaces notes across wider intervals (5ths, 9ths, 10ths) to preserve clarity and acoustic resonance on resonant fretless instruments.",
      "appNote": ""
    },
    "two_voice_counterpoint": {
      "term": "Two-Voice Counterpoint",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Interweaving two independent melodic lines (bass and treble) moving in contrary or oblique motion, central to Renaissance lute and contemporary solo Oud.",
      "appNote": ""
    },
    "taswir_adaptation": {
      "term": "Taswir (Modal Transposition)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Transposing a Maqam away from its traditional Qarar to accommodate a singer's range, another instrument's key, or an ensemble arrangement.",
      "appNote": ""
    }
  },
  "fr": {
    "maqam": {
      "term": "Maqam (pl. Maqamat)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The modal system of traditional Arabic, Turc, and Middle Eastern music. More than a scale, it defines pitch classes (including quarter tones), resting hierarchy, modulation pivots, and melodic behavior (Sayr).",
      "appNote": ""
    },
    "jins": {
      "term": "Jins (pl. Ajnas)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Fundamental 3-note (trichord), 4-note (tetrachord), or 5-note (pentachord) modal building block. Full Maqamat are formed by chaining two or more Ajnas.",
      "appNote": ""
    },
    "qarar": {
      "term": "Qarar",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The tonic note or gravitational center of final resolution in a Maqam or Jins. Also refers to the lower register/octave.",
      "appNote": ""
    },
    "ghammaz": {
      "term": "Ghammaz",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The secondary dominant and primary structural pivot note where the lower Jins ends and the upper Jins begins (typically the 4th or 5th degree).",
      "appNote": ""
    },
    "sikah_interval": {
      "term": "Quarter Tone (Rub' al-Ton)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Characteristic microtonal interval situated between a semitone and a whole tone (~50 cents, often inflected by -15 to +15 cents depending on regional tradition).",
      "appNote": ""
    },
    "sayr": {
      "term": "Sayr",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The idiomatic melodic roadmap of a Maqam: where phrases begin, which degrees receive emphasis, how microtones are approached, and how phrases resolve.",
      "appNote": ""
    },
    "taqsim": {
      "term": "Taqsim (pl. Taqasim)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Solo instrumental improvisation, usually in free rhythm (rubato), in which the player explores the essence of a Maqam, modulates across Ajnas, and returns to the Qarar.",
      "appNote": ""
    },
    "istihlal": {
      "term": "Istihlal",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The opening phrase of a Taqsim or composition, immediately establishing the sonic identity and lower Jins of the Maqam.",
      "appNote": ""
    },
    "qafla": {
      "term": "Qafla",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "A melodic or harmonic cadential formula that concludes a phrase or Taqsim, bringing a definitive sense of rest on the Qarar.",
      "appNote": ""
    },
    "iqa": {
      "term": "Iqa' (pl. Iqa'at)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The system of rhythmic cycles in Arabic music, articulated through an interplay of low strokes (Dum), crisp edge strokes (Tak), and rests (Es).",
      "appNote": ""
    },
    "dum_tak": {
      "term": "Dum, Tak & Es",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Dum is the resonant center skin stroke; Tak is the bright rim stroke; Es is the rest that shapes the groove and swing of the rhythmic cycle.",
      "appNote": ""
    },
    "samai_aqsaq": {
      "term": "Samai Thaqil & Aqsaq",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Classic asymmetric rhythmic cycles of the Levantine and Ottoman instrumental repertoire. Samai divides 10 beats into (3+2+2+3) and Aqsaq divides 9 beats into (2+2+2+3).",
      "appNote": ""
    },
    "risha": {
      "term": "Risha",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The long flexible plectrum used to pluck the Oud's double courses, enabling expressive articulation, tremolos (fard), and micro-dynamics.",
      "appNote": ""
    },
    "shamsiyya": {
      "term": "Shamsiyya",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The carved geometric soundhole rosette on the Oud's soundboard, designed for both acoustic projection and visual ornament.",
      "appNote": ""
    },
    "raqma": {
      "term": "Raqma",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Hardwood, tortoiseshell, or mother-of-pearl inlay positioned between the fingerboard and main rosette to protect the soundboard from Risha strikes.",
      "appNote": ""
    },
    "sadaf_khatem": {
      "term": "Sadaf & Khatem",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Sadaf is iridescent mother-of-pearl inlay; Khatem refers to the geometric wood-and-bone purfling strips bordering the bowl and neck.",
      "appNote": ""
    },
    "anf_bajak": {
      "term": "Anf & Bajak",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Anf is the bone/ebony nut defining the vibrating string length (0q); Bajak is the backward-angled pegbox holding the friction pegs.",
      "appNote": ""
    },
    "arabic_degrees": {
      "term": "Persian-Arabic Note Names",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Traditional nomenclature for each degree of the fundamental scale: Rast (C), Dukah (D), Sikah (Eb-), Jaharkah (F), Nawa (G), Husayni (A), Awj (Bb-), and Mahur (B).",
      "appNote": ""
    },
    "quarter_tone": {
      "term": "Quarter Tone (Rub' al-Ton)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Characteristic microtonal interval of Arabic music (24-TET), situated between Western semitones. In live Oud performance it subtly shifts by regional school (Cairo, Damascus, Baghdad, Istanbul) between ~135¢ and ~165¢.",
      "appNote": ""
    },
    "heterophony": {
      "term": "Heterophony",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Traditional Middle Eastern ensemble texture where multiple instruments perform the same core melody simultaneously with individualized ornaments, phrasing, and rhythmic nuance.",
      "appNote": ""
    },
    "drone_pedal": {
      "term": "Drone / Pedal Point (Qarar)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "A continuous tonic (and optionally 5th) reference tone against which modal intervals and microtonal inflections are felt and tuned.",
      "appNote": ""
    },
    "open_voicing": {
      "term": "Open Voicing",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Accord voicing that spaces notes across wider intervals (5ths, 9ths, 10ths) to preserve clarity and acoustic resonance on resonant fretless instruments.",
      "appNote": ""
    },
    "two_voice_counterpoint": {
      "term": "Two-Voice Counterpoint",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Interweaving two independent melodic lines (bass and treble) moving in contrary or oblique motion, central to Renaissance lute and contemporary solo Oud.",
      "appNote": ""
    },
    "taswir_adaptation": {
      "term": "Taswir (Modal Transposition)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Transposing a Maqam away from its traditional Qarar to accommodate a singer's range, another instrument's key, or an ensemble arrangement.",
      "appNote": ""
    }
  },
  "ar": {
    "maqam": {
      "term": "Maqam (pl. Maqamat)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The modal system of traditional Arabic, تركي, and Middle Eastern music. More than a scale, it defines pitch classes (including quarter tones), resting hierarchy, modulation pivots, and melodic behavior (Sayr).",
      "appNote": ""
    },
    "jins": {
      "term": "Jins (pl. Ajnas)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Fundamental 3-note (trichord), 4-note (tetrachord), or 5-note (pentachord) modal building block. Full Maqamat are formed by chaining two or more Ajnas.",
      "appNote": ""
    },
    "qarar": {
      "term": "Qarar",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The tonic note or gravitational center of final resolution in a مقام or جنس. Also refers to the lower register/octave.",
      "appNote": ""
    },
    "ghammaz": {
      "term": "Ghammaz",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The secondary dominant and primary structural pivot note where the lower جنس ends and the upper جنس begins (typically the 4th or 5th degree).",
      "appNote": ""
    },
    "sikah_interval": {
      "term": "Quarter Tone (Rub' al-Ton)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Characteristic microtonal interval situated between a semitone and a whole tone (~50 cents, often inflected by -15 to +15 cents depending on regional tradition).",
      "appNote": ""
    },
    "sayr": {
      "term": "Sayr",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The idiomatic melodic roadmap of a مقام: where phrases begin, which degrees receive emphasis, how microtones are approached, and how phrases resolve.",
      "appNote": ""
    },
    "taqsim": {
      "term": "Taqsim (pl. Taqasim)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Solo instrumental improvisation, usually in free rhythm (rubato), in which the player explores the essence of a مقام, modulates across Ajnas, and returns to the Qarar.",
      "appNote": ""
    },
    "istihlal": {
      "term": "Istihlal",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The opening phrase of a Taqsim or composition, immediately establishing the sonic identity and lower جنس of the مقام.",
      "appNote": ""
    },
    "qafla": {
      "term": "Qafla",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "A melodic or harmonic cadential formula that concludes a phrase or Taqsim, bringing a definitive sense of rest on the Qarar.",
      "appNote": ""
    },
    "iqa": {
      "term": "Iqa' (pl. Iqa'at)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The system of rhythmic cycles in Arabic music, articulated through an interplay of low strokes (Dum), crisp edge strokes (Tak), and rests (Es).",
      "appNote": ""
    },
    "dum_tak": {
      "term": "Dum, Tak & Es",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Dum is the resonant center skin stroke; Tak is the bright rim stroke; Es is the rest that shapes the groove and swing of the rhythmic cycle.",
      "appNote": ""
    },
    "samai_aqsaq": {
      "term": "Samai Thaqil & Aqsaq",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Classic asymmetric rhythmic cycles of the Levantine and Ottoman instrumental repertoire. Samai divides 10 beats into (3+2+2+3) and Aqsaq divides 9 beats into (2+2+2+3).",
      "appNote": ""
    },
    "risha": {
      "term": "Risha",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The long flexible plectrum used to pluck the Oud's double courses, enabling expressive articulation, tremolos (fard), and micro-dynamics.",
      "appNote": ""
    },
    "shamsiyya": {
      "term": "Shamsiyya",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The carved geometric soundhole rosette on the Oud's soundboard, designed for both acoustic projection and visual ornament.",
      "appNote": ""
    },
    "raqma": {
      "term": "Raqma",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Hardwood, tortoiseshell, or mother-of-pearl inlay positioned between the fingerboard and main rosette to protect the soundboard from Risha strikes.",
      "appNote": ""
    },
    "sadaf_khatem": {
      "term": "Sadaf & Khatem",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Sadaf is iridescent mother-of-pearl inlay; Khatem refers to the geometric wood-and-bone purfling strips bordering the bowl and neck.",
      "appNote": ""
    },
    "anf_bajak": {
      "term": "Anf & Bajak",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Anf is the bone/ebony nut defining the vibrating string length (0q); Bajak is the backward-angled pegbox holding the friction pegs.",
      "appNote": ""
    },
    "arabic_degrees": {
      "term": "Persian-Arabic Note Names",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Traditional nomenclature for each degree of the fundamental scale: Rast (C), Dukah (D), Sikah (Eb-), Jaharkah (F), Nawa (G), Husayni (A), Awj (Bb-), and Mahur (B).",
      "appNote": ""
    },
    "quarter_tone": {
      "term": "Quarter Tone (Rub' al-Ton)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Characteristic microtonal interval of Arabic music (24-TET), situated between Western semitones. In live Oud performance it subtly shifts by regional school (Cairo, Damascus, Baghdad, Istanbul) between ~135¢ and ~165¢.",
      "appNote": ""
    },
    "heterophony": {
      "term": "Heterophony",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Traditional Middle Eastern ensemble texture where multiple instruments perform the same core melody simultaneously with individualized ornaments, phrasing, and rhythmic nuance.",
      "appNote": ""
    },
    "drone_pedal": {
      "term": "Drone / Pedal Point (Qarar)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "A continuous tonic (and optionally 5th) reference tone against which modal intervals and microtonal inflections are felt and tuned.",
      "appNote": ""
    },
    "open_voicing": {
      "term": "Open Voicing",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "تآلف voicing that spaces notes across wider intervals (5ths, 9ths, 10ths) to preserve clarity and acoustic resonance on resonant fretless instruments.",
      "appNote": ""
    },
    "two_voice_counterpoint": {
      "term": "Two-Voice Counterpoint",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Interweaving two independent melodic lines (bass and treble) moving in contrary or oblique motion, central to Renaissance lute and contemporary solo Oud.",
      "appNote": ""
    },
    "taswir_adaptation": {
      "term": "Taswir (Modal Transposition)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Transposing a مقام away from its traditional Qarar to accommodate a singer's range, another instrument's key, or an ensemble arrangement.",
      "appNote": ""
    }
  },
  "tr": {
    "maqam": {
      "term": "Maqam (pl. Maqamat)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The modal system of traditional Arabic, Türk, and Middle Eastern music. More than a scale, it defines pitch classes (including quarter tones), resting hierarchy, modulation pivots, and melodic behavior (Sayr).",
      "appNote": ""
    },
    "jins": {
      "term": "Jins (pl. Ajnas)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Fundamental 3-note (trichord), 4-note (tetrachord), or 5-note (pentachord) modal building block. Full Maqamat are formed by chaining two or more Ajnas.",
      "appNote": ""
    },
    "qarar": {
      "term": "Qarar",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The tonic note or gravitational center of final resolution in a Makam or Cins. Also refers to the lower register/octave.",
      "appNote": ""
    },
    "ghammaz": {
      "term": "Ghammaz",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The secondary dominant and primary structural pivot note where the lower Cins ends and the upper Cins begins (typically the 4th or 5th degree).",
      "appNote": ""
    },
    "sikah_interval": {
      "term": "Quarter Tone (Rub' al-Ton)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Characteristic microtonal interval situated between a semitone and a whole tone (~50 cents, often inflected by -15 to +15 cents depending on regional tradition).",
      "appNote": ""
    },
    "sayr": {
      "term": "Sayr",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The idiomatic melodic roadmap of a Makam: where phrases begin, which degrees receive emphasis, how microtones are approached, and how phrases resolve.",
      "appNote": ""
    },
    "taqsim": {
      "term": "Taqsim (pl. Taqasim)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Solo instrumental improvisation, usually in free rhythm (rubato), in which the player explores the essence of a Makam, modulates across Ajnas, and returns to the Qarar.",
      "appNote": ""
    },
    "istihlal": {
      "term": "Istihlal",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The opening phrase of a Taqsim or composition, immediately establishing the sonic identity and lower Cins of the Makam.",
      "appNote": ""
    },
    "qafla": {
      "term": "Qafla",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "A melodic or harmonic cadential formula that concludes a phrase or Taqsim, bringing a definitive sense of rest on the Qarar.",
      "appNote": ""
    },
    "iqa": {
      "term": "Iqa' (pl. Iqa'at)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The system of rhythmic cycles in Arabic music, articulated through an interplay of low strokes (Dum), crisp edge strokes (Tak), and rests (Es).",
      "appNote": ""
    },
    "dum_tak": {
      "term": "Dum, Tak & Es",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Dum is the resonant center skin stroke; Tak is the bright rim stroke; Es is the rest that shapes the groove and swing of the rhythmic cycle.",
      "appNote": ""
    },
    "samai_aqsaq": {
      "term": "Samai Thaqil & Aqsaq",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Classic asymmetric rhythmic cycles of the Levantine and Ottoman instrumental repertoire. Samai divides 10 beats into (3+2+2+3) and Aqsaq divides 9 beats into (2+2+2+3).",
      "appNote": ""
    },
    "risha": {
      "term": "Risha",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The long flexible plectrum used to pluck the Oud's double courses, enabling expressive articulation, tremolos (fard), and micro-dynamics.",
      "appNote": ""
    },
    "shamsiyya": {
      "term": "Shamsiyya",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "The carved geometric soundhole rosette on the Oud's soundboard, designed for both acoustic projection and visual ornament.",
      "appNote": ""
    },
    "raqma": {
      "term": "Raqma",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Hardwood, tortoiseshell, or mother-of-pearl inlay positioned between the fingerboard and main rosette to protect the soundboard from Risha strikes.",
      "appNote": ""
    },
    "sadaf_khatem": {
      "term": "Sadaf & Khatem",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Sadaf is iridescent mother-of-pearl inlay; Khatem refers to the geometric wood-and-bone purfling strips bordering the bowl and neck.",
      "appNote": ""
    },
    "anf_bajak": {
      "term": "Anf & Bajak",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Anf is the bone/ebony nut defining the vibrating string length (0q); Bajak is the backward-angled pegbox holding the friction pegs.",
      "appNote": ""
    },
    "arabic_degrees": {
      "term": "Persian-Arabic Note Names",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Traditional nomenclature for each degree of the fundamental scale: Rast (C), Dukah (D), Sikah (Eb-), Jaharkah (F), Nawa (G), Husayni (A), Awj (Bb-), and Mahur (B).",
      "appNote": ""
    },
    "quarter_tone": {
      "term": "Quarter Tone (Rub' al-Ton)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Characteristic microtonal interval of Arabic music (24-TET), situated between Western semitones. In live Oud performance it subtly shifts by regional school (Cairo, Damascus, Baghdad, Istanbul) between ~135¢ and ~165¢.",
      "appNote": ""
    },
    "heterophony": {
      "term": "Heterophony",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Traditional Middle Eastern ensemble texture where multiple instruments perform the same core melody simultaneously with individualized ornaments, phrasing, and rhythmic nuance.",
      "appNote": ""
    },
    "drone_pedal": {
      "term": "Drone / Pedal Point (Qarar)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "A continuous tonic (and optionally 5th) reference tone against which modal intervals and microtonal inflections are felt and tuned.",
      "appNote": ""
    },
    "open_voicing": {
      "term": "Open Voicing",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Akor voicing that spaces notes across wider intervals (5ths, 9ths, 10ths) to preserve clarity and acoustic resonance on resonant fretless instruments.",
      "appNote": ""
    },
    "two_voice_counterpoint": {
      "term": "Two-Voice Counterpoint",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Interweaving two independent melodic lines (bass and treble) moving in contrary or oblique motion, central to Renaissance lute and contemporary solo Oud.",
      "appNote": ""
    },
    "taswir_adaptation": {
      "term": "Taswir (Modal Transposition)",
      "transliteration": "",
      "categoryLabel": "",
      "definition": "Transposing a Makam away from its traditional Qarar to accommodate a singer's range, another instrument's key, or an ensemble arrangement.",
      "appNote": ""
    }
  }
};
