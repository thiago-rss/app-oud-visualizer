import { STUDY_CONTENT_CH5_LOCALES } from "./i18nStudyCh5Locales.js";
import { STUDY_CONTENT_CH6_LOCALES } from "./i18nStudyCh6Locales.js";
// @ts-check
/**
 * i18nStudyContentLocales.js — Conteúdo curricular (5 níveis, 21 capítulos, 63 lições e 63 dossiês)
 * em Espanhol (es), Francês (fr), Árabe (ar) e Turco (tr).
 */

export const STUDY_LEVEL_LABELS = {
  "pt": {
    "foundation": "Base",
    "intermediate": "Intermediário",
    "advanced": "Avançado",
    "mastery": "Mestre",
    "world": "Mundo & Estúdio"
  },
  "en": {
    "foundation": "Foundation",
    "intermediate": "Intermediate",
    "advanced": "Advanced",
    "mastery": "Mastery",
    "world": "World & Studio"
  },
  "es": {
    "foundation": "Base",
    "intermediate": "Intermedio",
    "advanced": "Avanzado",
    "mastery": "Maestro",
    "world": "Mundo y Estudio"
  },
  "fr": {
    "foundation": "Bases",
    "intermediate": "Intermédiaire",
    "advanced": "Avancé",
    "mastery": "Maîtrise",
    "world": "Monde & Studio"
  },
  "ar": {
    "foundation": "الأساس",
    "intermediate": "متوسط",
    "advanced": "متقدم",
    "mastery": "احتراف",
    "world": "عالم واستوديو"
  },
  "tr": {
    "foundation": "Temel",
    "intermediate": "Orta",
    "advanced": "İleri",
    "mastery": "Ustalık",
    "world": "Dünya ve Stüdyo"
  }
};

export const STUDY_CONTENT_LOCALES = {
  "es": {
    "modules": {
      "mod_foundation": {
        "title": "1. Fundamentos y 12-TET",
        "subtitle": "Domina las órdenes al aire, la 1ª Posición y los modos 12-TET antes de entrar en los cuartos de tono."
      },
      "mod_ajnas": {
        "title": "2. El Mundo de los Ajnas",
        "subtitle": "Deja de memorizar escalas largas: piensa en bloques de 3 a 5 notas y afina tus primeros cuartos de tono."
      },
      "mod_sayr_rhythm": {
        "title": "3. Fraseo (Sayr) y Ritmo",
        "subtitle": "Convierte escalas en música: conecta Ajnas inferior y superior, sigue el Sayr y encaja en el pulso del Iqa'."
      },
      "mod_mobility_mod": {
        "title": "4. Movilidad y Modulación",
        "subtitle": "Sal de la 1ª Posición mediante unísonos y pivotes de traslado, y modula colores a través del Ghammaz."
      },
      "mod_technique_textures": {
        "title": "5. Técnica, Ornamentos y Textura",
        "subtitle": "Desarrolla bariolage, deslizamientos microtonales (zahfa) y conciencia tímbrica entre escuelas del Oud."
      },
      "mod_expressive_maqamat": {
        "title": "6. Maqamat Expresivos y Ritmos Compuestos",
        "subtitle": "Explora modos de alta carga emocional como Saba y Huzam junto a ciclos rítmicos compuestos."
      },
      "mod_harmony_voicings": {
        "title": "7. Armonía Modal y Voicings",
        "subtitle": "Explora voicings abiertos, tríadas neutras y cadencias modales conservando la claridad acústica del Oud."
      },
      "mod_upper_register_transposition": {
        "title": "8. Registro Agudo (Jawab) y Transposición",
        "subtitle": "Gana seguridad sobre la tapa (3ª Posición), explora Nikriz y transpone (taswir) con limpieza."
      },
      "mod_regional_schools": {
        "title": "9. Escuelas Regionales y Afinaciones",
        "subtitle": "Explora afinación, timbre y estética entre las tradiciones de El Cairo, Estambul y Bagdad."
      },
      "mod_taqsim_mastery": {
        "title": "10. Arquitectura del Taqsim y Maestría",
        "subtitle": "Construye improvisaciones completas con arco dramático, modulaciones encadenadas y escucha profunda."
      },
      "mod_world_western_modes": {
        "title": "11. Modos Occidentales, Folk y Rock Modal",
        "subtitle": "Toca el Oud en modos diatónicos, bordones abiertos y voicings limpios sin perder su identidad."
      },
      "mod_world_blues_pentatonics": {
        "title": "12. Blues, Pentatónicas y Blue Notes",
        "subtitle": "Conecta el Oud con escalas pentatónicas, blue notes neutras y grooves de llamada y respuesta."
      },
      "mod_world_mediterranean_flamenco": {
        "title": "13. Mediterráneo, Andalucía y Flamenco",
        "subtitle": "Explora cadencias descendentes, articulación ágil y ritmos del Mediterráneo oriental."
      },
      "mod_world_modal_jazz": {
        "title": "14. Jazz Modal y Trío Contemporáneo de Oud",
        "subtitle": "Interacción modal, arpegios de séptima y escucha en conjunto en contextos contemporáneos."
      },
      "mod_world_brazilian_music": {
        "title": "15. Música Brasileña en el Oud: Nordeste, Choro y Bossa",
        "subtitle": "Lleva el Oud a ritmos, modos y líneas armónicas brasileñas con naturalidad idiomática."
      },
      "mod_world_lute_synthesis": {
        "title": "16. Música Antigua (Laúd) y Síntesis Global",
        "subtitle": "Conecta el Oud con el contrapunto, preludios arpegiados y síntesis creativa entre tradiciones."
      },
      "mod_world_stylistic_integration": {
        "title": "17. Integración Estilística y Sonido Multi-Estilo",
        "subtitle": "Adapta timbre, microtonalidad, bordones y rol textural para que el Oud brille en cualquier estilo."
      },
      "mod_mastery_compound_maqamat": {
        "title": "Cap. 18 · Maqamat Compuestos y Familias Cruzadas",
        "subtitle": "Cruza Ajnas de familias distintas (Rast + Hijaz, Bayati + Hijaz, Nahawand + b5) con el Comparador y Constructor."
      },
      "mod_mastery_odd_meters_tuning": {
        "title": "Cap. 19 · Compases Irregulares y Escuelas Históricas (53-TET)",
        "subtitle": "Domina ciclos asimétricos de Bagdad, Estambul y El Cairo (Jurjina 10/8, Aqsaq 9/8, Masmudi 8/4) con 53-TET y Zalzal."
      },
      "mod_world_silk_road_maghreb": {
        "title": "Cap. 20 · Ruta de la Seda, Magreb e India",
        "subtitle": "Conecta el Oud con tradiciones hermanas: Barbat persa (Dastgah Shur), Chaabi/Gnawa 6/8 y Raga Bhairav."
      },
      "mod_world_studio_repertoire": {
        "title": "Cap. 21 · Estudio: Dulab, Melógrafo y Flujo DAW",
        "subtitle": "Convierte la app en un laboratorio completo: bucles Dulab con Risha (↓/↑), Grabador, Rayos-X y MIDI 24-TET."
      }
    },
    "lessons": {
      "les_01_open_first_pos": {
        "title": "Órdenes al Aire y 1ª Posición",
        "summary": "El mástil del Oud no tiene trastes, pero sus 6 órdenes siguen una lógica clara de cuartas justas (C–F–A–d–g–c) con una sola tercera mayor entre F y A.",
        "task": "Aplica el escenario y toca únicamente las notas marcadas con dedo 0 (al aire) junto a la cejuela (ANF). Luego asciende nota por nota con los dedos 1, 2 y 3 dentro de la 1ª Posición.",
        "earTip": "Mantén el pulgar detrás del mástil alineado con la marca ▲ Pulgar (3q) y usa la resonancia de las órdenes al aire como referencia de afinación."
      },
      "les_02_ajam_major": {
        "title": "Maqam Ajam (El Modo Mayor Árabe)",
        "summary": "El Maqam Ajam equivale a la escala mayor occidental (12-TET). Permite calibrar distancias de tonos y semitonos antes de abordar los cuartos de tono.",
        "task": "Toca la escala completa en 1ª Posición observando las joyas en Rubí (Qarar / Tónica C) y Ámbar (Ghammaz / Dominante G). Haz clic en el pentagrama para confirmar cada altura en el mástil.",
        "earTip": "Pulsa ▶ en la cápsula «I · 1ª Pos» para escuchar todo el registro disponible sin desplazar la mano izquierda."
      },
      "les_03_nahawand_kurd": {
        "title": "Maqam Nahawand y Universo Menor",
        "summary": "Nahawand (menor armónico/natural) y Kurd (frigio) son los dos pilares menores en 12-TET. En Nahawand, el 7º grado asciende con sensible mayor (7) y desciende natural (b7).",
        "task": "Practica los grados 1 – 2 – b3 – 4 – 5 en C en 1ª Posición. Luego abre «Modalidad» en la barra principal y alterna entre ↑ Subida y ↓ Bajada para escuchar el cambio de B a Bb.",
        "earTip": "Consejo extra: tras dominar Nahawand en C, prueba Maqam Kurd en D; ambos emplean únicamente guías de semitono (12-TET)."
      },
      "les_04_what_is_jins": {
        "title": "¿Qué es un Jins? (Pensar en Bloques)",
        "summary": "En la música árabe, todo Maqam surge al unir dos o más bloques llamados Ajnas (plural de Jins). Dominar un Jins de 4 o 5 notas abre el acceso a decenas de Maqamat.",
        "task": "Observa el Jins Nahawand (1 – 2 – b3 – 4 – 5) aislado en el diapasón. En lugar de recorrer toda la octava, improvisa frases breves con esas 5 notas reposando en el 1 (Rubí) o el 5 (Ámbar).",
        "earTip": "Canta cada grado mientras tocas: sentir la gravedad interna del bloque elimina dudas al improvisar."
      },
      "les_05_jins_rast": {
        "title": "Jins Rast — La Tercera Neutra (3-)",
        "summary": "Bienvenido al sistema 24-TET. La estrella ciruela (۞) señala el grado 3- (E-, Sikah): una altura situada exactamente entre Eb (menor) y E natural (mayor).",
        "task": "Activa el bordón (Drone) en C y alterna despacio entre D (3ª orden al aire), E- (estrella en la 3ª orden, guía 3q) y F. Observa el signo de medio bemol en el pentagrama.",
        "earTip": "Si suena triste como menor, adelanta el dedo 1 unos milímetros; si suena demasiado brillante como mayor, retrocede suavemente."
      },
      "les_06_jins_bayati": {
        "title": "Jins Bayati — La Segunda Neutra (2-)",
        "summary": "El Jins más popular de la música árabe utiliza la misma nota microtonal E-, pero ahora como 2º grado neutro (2-) sobre la tónica D (Dukah), creando un lirismo íntimo.",
        "task": "Toma la 3ª orden al aire (D) como tónica y ejecuta la célula 1 – 2- – b3 – 4 (D – E- – F – G) con digitación 0 – 1 – 2 – 0 (2ª orden al aire).",
        "earTip": "Con el Drone en D activo, descansa sobre F (b3) y desciende hacia D pasando sin prisa por el E- (2-)."
      },
      "les_07_maqam_rast": {
        "title": "Maqam Rast — Subida, Bajada y Sayr",
        "summary": "Un Maqam no es solo una escala, sino un recorrido melódico (Sayr). Rast asciende con 7º grado neutro (B-) y desciende sustituyéndolo por 7º grado menor (Bb).",
        "task": "Sigue las flechas numeradas ①→②→③ sobre el mástil (frase 1. Istihlal). Pulsa «▶ Escuchar ejemplo» para seguir la frase nota a nota en el pentagrama y el diapasón.",
        "earTip": "Recorre las 3 etapas del Sayr: 1. Istihlal (apertura), 2. Ghammaz (clímax en el 5º grado) y 3. Qafla (cadencia descendente)."
      },
      "les_08_maqam_hijaz": {
        "title": "Maqam Hijaz — El Salto b2–3",
        "summary": "Maqam Hijaz en D destaca por la segunda aumentada entre Eb (b2) y F# (3). En la práctica clásica, Eb suena algo más alto y F# ligeramente más bajo que en el piano.",
        "task": "Con la digitación visible, entrena la apertura entre el dedo 1 (Eb en 2q) y el dedo 3 (F# en 8q) sobre la 3ª orden (d), apoyándote siempre en el 4º grado G (Ghammaz).",
        "earTip": "No fuerces la muñeca: relaja el pulgar y usa el dedo 3 en lugar del 2 para alcanzar F# con firmeza."
      },
      "les_09_sayr_maqsum": {
        "title": "Qafla sobre Iqa' Maqsum (4/4)",
        "summary": "El Iqa' Maqsum (D–T · T D · T ·) es el ciclo rítmico esencial del repertorio árabe. Practicar cadencias (Qafla) sobre el pulso afianza el reposo en el tiempo fuerte.",
        "task": "Inicia el ritmo Maqsum a 86 BPM y toca la frase 3. Qafla de Maqam Bayati haciendo caer la nota final D (Qarar) justo sobre el primer DUM.",
        "earTip": "Emplea pulsación descendente de la Risha en los golpes graves (DUM) y alternada en los pasajes ágiles."
      },
      "les_10_unison_bridges": {
        "title": "Puentes de Unísono (=1ª, =2ª, =3ª)",
        "summary": "Una misma altura puede tocarse al aire en una orden o pisada en la orden más grave vecina. Estos puntos de unísono permiten verificar la afinación y variar el timbre.",
        "task": "En el diapasón completo, haz clic en las microcápsulas «=1ª», «=2ª» o «=3ª» sobre las joyas para escuchar el unísono y ver el arco de conexión.",
        "earTip": "Tocar la nota pisada en la 2ª orden en lugar de la 1ª al aire ofrece un timbre más aterciopelado y permite vibrato."
      },
      "les_11_hand_shifts": {
        "title": "Cambios de Posición (II Media y III Tapa)",
        "summary": "Al subir más allá de la 1ª Posición (hasta la unión con la tapa en 10q), la mano se desplaza en bloque a la 2ª Posición (II) y 3ª Posición (III) manteniendo la ergonomía de los 4 dedos.",
        "task": "Haz clic en los pivotes «⇄P2» y «⇄P3» o en las cápsulas «II · 2ª Pos» y «III · Tapa» para explorar el traslado del pulgar y escuchar cada región.",
        "earTip": "Desliza el pulgar junto con el dedo 1 sin apretar el mástil durante el trayecto hasta la línea punteada de la junta (10q)."
      },
      "les_12_modulation_ghammaz": {
        "title": "Modular vía Ghammaz (Rast → Suznak)",
        "summary": "El Ghammaz (nota ámbar) actúa como bisagra entre el 1º y el 2º Jins. Cambiar el Jins superior de Rast por Hijaz sobre el 5º grado (G) da origen al célebre Maqam Suznak.",
        "task": "Aplica Maqam Rast en C, escucha la frase 2. Ghammaz y abre el Radar de Modulación para probar Jins Hijaz en G antes de regresar al Qarar.",
        "earTip": "Ese recorrido de ida y vuelta (Qarar → Ghammaz → nuevo Jins → Qarar) es la columna vertebral de cualquier Taqsim tradicional."
      },
      "les_13_bariolage_pedal": {
        "title": "Bariolage y Pedal de Orden al Aire",
        "summary": "Alternar una cuerda al aire como pedal con una línea melódica móvil crea una textura a dos voces en el Oud con gran fluidez rítmica.",
        "task": "Practica alternando notas pisadas de la melodía con una cuerda al aire de apoyo, manteniendo el pedal discreto respecto a la línea principal.",
        "earTip": "La claridad del bariolage depende del contraste dinámico entre la melodía (firme) y el pedal (ligero)."
      },
      "les_14_zahfa_microtonal": {
        "title": "Zahfa y Maqam Sikah (Tónica Neutra E-)",
        "summary": "En Maqam Sikah, la tónica reposa sobre el grado neutro E-. Deslizamientos cortos y precisos (zahfa) aportan canto y firmeza al centro microtonal.",
        "task": "Explora el tricordio Sikah y el ascenso hacia el 5º grado, observando cómo el deslizamiento breve refuerza la intención del cuarto de tono.",
        "earTip": "Fija el dedo en el centro exacto de la nota de llegada tras el deslizamiento para evitar ambigüedad de afinación."
      },
      "les_15_syrian_vs_egyptian": {
        "title": "Timbre y Articulación: Sirio vs. Egipcio",
        "summary": "Desplazar el ataque de la Risha entre el puente y la roseta transforma el brillo, la articulación y la sustentación del Oud sobre el mismo Maqam.",
        "task": "Compara el toque articulado cerca del puente con el sonido más cálido y ligado junto a la roseta.",
        "earTip": "Adapta el punto de ataque al espacio disponible en el arreglo y al carácter expresivo de la frase."
      },
      "les_16_maqam_saba": {
        "title": "Maqam Saba y la Cuarta Disminuida",
        "summary": "Maqam Saba combina la sensibilidad del 2- con la tensión de la 4ª disminuida, generando frases de profunda densidad emocional.",
        "task": "Escucha y toca las frases de Saba cuidando el intervalo estrecho hacia la resolución y el silencio entre frases.",
        "earTip": "Deja respirar cada frase; la fuerza expresiva de Saba se diluye cuando se toca con prisa."
      },
      "les_17_maqam_huzam_samai": {
        "title": "Maqam Huzam y Compás Compuesto (10/8)",
        "summary": "Unir el color de Huzam a ciclos en 10/8 (como Sama'i Thaqil) afina la escucha de acentos asimétricos y la estabilidad del fraseo.",
        "task": "Practica frases sobre el 10/8 sintiendo sus agrupaciones internas sin atropellar los tiempos de pausa.",
        "earTip": "Cuenta las subdivisiones internas de forma orgánica en lugar de forzar una sensación de 4/4."
      },
      "les_18_nawa_athar_finale": {
        "title": "Maqam Nawa Athar y Groove Malfuf",
        "summary": "Nawa Athar ofrece un fuerte contraste interválico en 12-TET y cobra impulso rítmico sobre el ciclo ágil del Malfuf.",
        "task": "Entrena la digitación en la posición móvil y encaja motivos rítmicos nítidos sobre el pulso del Malfuf.",
        "earTip": "Mantén firme la afinación de las notas alteradas incluso en los pasajes más veloces."
      },
      "les_19_modal_chords_voicing": {
        "title": "Voicings Abiertos y Claridad de Órdenes",
        "summary": "Elegir intervalos abiertos (una nota por orden o quintas y cuartas) evita que las órdenes dobles del Oud se emborronen.",
        "task": "Escucha y toca el acorde aislando primero cada orden para verificar la nitidez de cada voz antes de rasguear junto.",
        "earTip": "Menos notas bien espaciadas suenan mucho más limpias en el Oud que acordes cerrados y densos."
      },
      "les_20_neutral_rast_triad": {
        "title": "Tríada Neutra y Color de Rast",
        "summary": "Combinar tónica, tercera neutra y quinta produce un color armónico único que trasciende la oposición estricta entre mayor y menor.",
        "task": "Arpegia el acorde lentamente escuchando cómo la tercera neutra se equilibra entre la tónica y la quinta.",
        "earTip": "La precisión de la tercera neutra consolida el carácter modal en texturas abiertas."
      },
      "les_21_cadence_qafla_seq": {
        "title": "Cadencias Modales y Conducción de Voces",
        "summary": "Las secuencias cadenciales muestran cómo los grados vecinos y los centros modales guían al oído hacia el reposo.",
        "task": "Sigue los pasos de la cadencia observando qué notas permanecen comunes y cuáles se mueven por grado conjunto.",
        "earTip": "Una conducción de voces suave conserva la continuidad aunque cambie el acorde."
      },
      "les_22_pos_third_body": {
        "title": "3ª Posición sobre la Tapa (Jawab)",
        "summary": "Sobre la tapa, las distancias entre notas se acortan físicamente y el timbre gana proyección aguda para los clímax melódicos.",
        "task": "Explora las notas de la 3ª Posición manteniendo el pulgar apoyado con ligereza y la mano relajada.",
        "earTip": "Cuanto más agudo es el registro, más debe guiar el oído cada milímetro del dedo."
      },
      "les_23_maqam_nikriz": {
        "title": "Maqam Nikriz y Contrastes Modales",
        "summary": "Nikriz combina la fuerza interválica de su base con un registro superior expresivo, abriendo ricas opciones de fraseo.",
        "task": "Toca la escala de Nikriz e improvisa frases que alternen el registro grave con apoyos en el 5º grado.",
        "earTip": "Reafirma la tónica en las cadencias para mantener claro el centro modal."
      },
      "les_24_transposition_ayyub": {
        "title": "Transposición (Taswir) sobre Iqa' Ayyub",
        "summary": "Transponer un Maqam a otra tónica (taswir) sobre un pulso continuo desarrolla independencia de digitación y escucha.",
        "task": "Toca Hijaz en G sobre el pulso de Ayyub conservando el mismo dibujo interválico y un pulso firme.",
        "earTip": "Escucha los intervalos en relación con la nueva tónica en vez de depender de la posición habitual."
      },
      "les_25_egyptian_cairo_school": {
        "title": "Afinación y Estética de El Cairo (D–G–A–d–g–c)",
        "summary": "La afinación egipcia acerca los bordones graves a las tónicas y dominantes más frecuentes del repertorio de El Cairo, favoreciendo un timbre cálido y cantado.",
        "task": "Explora la afinación D–G–A–d–g–c escuchando la resonancia de los bordones graves junto a las frases en Bayati.",
        "earTip": "Emplea las cuerdas graves al aire con intención expresiva sin excederte en el volumen."
      },
      "les_26_turkish_istanbul_school": {
        "title": "Afinación y Articulación de Estambul",
        "summary": "La afinación turca eleva la tensión y la claridad del instrumento, favoreciendo una articulación precisa, ornamentos limpios y gran agilidad rítmica.",
        "task": "Escucha y toca el modo en afinación turca observando la nitidez de la articulación y del fraseo.",
        "earTip": "Mantén la Risha ligera y controlada para conservar la transparencia de cada nota."
      },
      "les_27_iraqi_baghdad_school": {
        "title": "Afinación de Bagdad y Claridad Espacial",
        "summary": "La afinación iraquí amplía el registro agudo y realza la claridad acústica, el silencio y la escucha atenta de cada sonido.",
        "task": "Toca frases cortas dejando pausas definidas entre ellas para apreciar la sustentación natural de la caja.",
        "earTip": "El silencio entre frases forma parte de la expresión tanto como las notas tocadas."
      },
      "les_28_taqsim_architecture": {
        "title": "Arco Dramático de un Taqsim",
        "summary": "Una buena improvisación dosifica tensión y reposo a lo largo del tiempo: apertura clara, desarrollo, clímax y cierre consciente.",
        "task": "Sigue el recorrido del Sayr y construye una frase que ascienda gradualmente en registro antes de reposar.",
        "earTip": "Visualiza la llegada de la frase antes de subir hacia el registro más agudo."
      },
      "les_29_chained_modulation": {
        "title": "Modulaciones Encadenadas y Retorno",
        "summary": "Transitar por distintos colores modales y regresar con claridad al centro original aporta variedad sin perder la unidad de la pieza.",
        "task": "Explora el Radar de Modulación desde el centro activo y practica el retorno al punto de partida con intención.",
        "earTip": "Cada modulación cobra pleno sentido cuando tiene entrada, desarrollo y regreso claro."
      },
      "les_30_master_recital": {
        "title": "Síntesis Clásica: Taqsim y Pulso Compuesto",
        "summary": "Reúne escucha microtonal, fraseo y pulso compuesto en una práctica integral dentro del Modo Inmersivo.",
        "task": "Aplica el escenario, activa el ritmo cuando lo desees e improvisa uniendo canto, articulación y resolución clara.",
        "earTip": "Confía en el oído y en la respiración de la frase más que en la velocidad."
      },
      "les_31_dorian_aeolian_folk": {
        "title": "Modo Dórico y Folk Modal",
        "summary": "El modo Dórico combina color menor con una 6ª mayor luminosa, ideal para bordones abiertos y melodías de raíz folk.",
        "task": "Toca motivos en modo Dórico alternando notas pisadas y cuerdas al aire de apoyo.",
        "earTip": "Subraya la 6ª mayor para fijar de inmediato el carácter Dórico de la melodía."
      },
      "les_32_lydian_mixolydian_open": {
        "title": "Lidio y Mixolidio en Espacio Abierto",
        "summary": "Lidio (#4) y Mixolidio (b7) ofrecen atmósferas amplias y luminosas para bandas sonoras, arreglos e improvisaciones modales.",
        "task": "Prueba frases largas y espaciosas explorando la nota característica del modo sobre la tónica.",
        "earTip": "Deja resonar cada nota sin prisa para lucir la calidez de la madera."
      },
      "les_33_power_voicings_box": {
        "title": "Voicings por Quintas y Groove Modal",
        "summary": "Los voicings abiertos de quinta justa ofrecen un sostén directo en grooves modales y fusiones sin choques armónicos.",
        "task": "Practica el voicing en la posición móvil combinando riffs breves con acentos rítmicos claros.",
        "earTip": "Busca máxima precisión en la quinta justa para eliminar cualquier batimiento."
      },
      "les_34_pentatonics_fretless": {
        "title": "Pentatónica Menor en Mástil sin Trastes",
        "summary": "La pentatónica menor ofrece motivos directos y expresivos para improvisación rítmica, blues y fusiones.",
        "task": "Toca células breves en pentatónica menor variando ritmo, articulación y repeticiones.",
        "earTip": "Repite motivos cortos con pequeñas variantes en lugar de recorrer la escala de corrido."
      },
      "les_35_microtonal_blue_notes": {
        "title": "Blue Notes Neutras y Deslizamientos (Zahfa)",
        "summary": "La tercera y la séptima neutras acercan la expresividad microtonal del Oud a las inflexiones vocales del blues.",
        "task": "Ensaya deslizamientos breves hacia la nota neutra con la escucha activa para afianzar el punto exacto.",
        "earTip": "El deslizamiento debe tener una dirección definida y una llegada estable."
      },
      "les_36_blues_shuffle_bass": {
        "title": "Llamada y Respuesta y Feel Shuffle",
        "summary": "Alternar frases cantadas en las órdenes agudas con respuestas graves construye un diálogo rítmico vivo en el Oud.",
        "task": "Practica preguntas melódicas en el registro agudo respondidas por notas graves marcadas en el pulso.",
        "earTip": "Mantén el pulso relajado y constante dentro del balanceo ternario."
      },
      "les_37_ziryab_andalusian": {
        "title": "Cadencia Andaluza y Puente Histórico",
        "summary": "La cadencia descendente por grado conjunto enlaza la tradición modal mediterránea con las progresiones andaluzas y flamencas.",
        "task": "Acompaña los pasos de la cadencia siguiendo el descenso del bajo hasta su resolución.",
        "earTip": "Da protagonismo y nitidez al bajo en cada cambio para sostener la tensión cadencial."
      },
      "les_38_phrygian_dom_picado": {
        "title": "Frigio Dominante y Articulación Nítida",
        "summary": "El modo Frigio Dominante aporta intensa tensión modal y pide una pulsación limpia y articulada en pasajes rápidos.",
        "task": "Practica frases breves y escalas descendentes manteniendo cada nota nítida y a tiempo.",
        "earTip": "Economiza el movimiento de la muñeca para ganar definición antes de buscar velocidad."
      },
      "les_39_rebetiko_tsifteteli": {
        "title": "Rebetiko, Smyrneika y Ciclo Tsifteteli",
        "summary": "El balanceo amplio del Tsifteteli (8/4) se presta a melodías expresivas, ornamentos breves y espacios de respiración.",
        "task": "Toca frases sobre el Tsifteteli atendiendo a los apoyos rítmicos y dejando aire entre ideas.",
        "earTip": "No rellenes todos los pulsos; el espacio realza el vaivén del 8/4."
      },
      "les_40_modal_jazz_dorian": {
        "title": "Improvisar sobre un Centro Dórico",
        "summary": "Sostener un solo centro modal exige variedad rítmica, intervalos expresivos y escucha del conjunto más que cambios rápidos de acorde.",
        "task": "Desarrolla motivos en modo Dórico variando ritmo, registro y silencios.",
        "earTip": "Emplea el silencio y el cambio de registro para renovar el discurso."
      },
      "les_41_seventh_chords_arpeggios": {
        "title": "Arpegios de Séptima y Color Armónico",
        "summary": "Arpegiar acordes con séptima destaca las notas guía y amplía el horizonte armónico en contextos de jazz y fusión.",
        "task": "Arpegia el acorde con nitidez escuchando cada grado y preservando la resonancia de las cuerdas.",
        "earTip": "La precisión en la 3ª y la 7ª define con claridad la cualidad del acorde."
      },
      "les_42_contemporary_oud_trio": {
        "title": "Dinámica y Escucha en Formato Trío",
        "summary": "En tríos o música de cámara, alternar entre protagonismo melódico, apoyo discreto y silencio equilibra la textura grupal.",
        "task": "Practica frases combinando pasajes íntimos y contenidos con otros de mayor proyección sobre el pulso.",
        "earTip": "Escucha al resto de los instrumentos para decidir cuándo ocupar espacio y cuándo cederlo."
      },
      "les_43_nordestino_lydian_b7_baiao": {
        "title": "Lidio b7 y Groove del Nordeste",
        "summary": "El modo Lidio b7 cobra vida en melodías vibrantes y ritmos nordestinos cuando se articula con balanceo y precisión.",
        "task": "Toca frases en Lidio b7 sintiendo el pulso del Baião y la acentuación característica del compás.",
        "earTip": "El balanceo rítmico depende del equilibrio entre acentos definidos y notas ligeras."
      },
      "les_44_choro_bass_counterpoint": {
        "title": "Articulación, Bajos y Contrapunto",
        "summary": "Líneas ágiles en corcheas y contrapunto grave (baixarias) enlazan registros en el Oud y dialogan con la fluidez del choro.",
        "task": "Practica pasajes conectando notas graves y agudas con continuidad rítmica y afinación impecable.",
        "earTip": "Escucha la línea grave como una melodía autónoma que conduce la armonía."
      },
      "les_45_bossa_nova_open_harmony": {
        "title": "Bossa Nova, Séptimas y Toque Sutil",
        "summary": "La ligereza rítmica y las séptimas de la bossa nova requieren toque contenido y cuidado por la resonancia natural del Oud.",
        "task": "Arpegia el acorde con suavidad manteniendo un pulso sereno y equilibrado.",
        "earTip": "Menor presión en la Risha realza el color sutil de las séptimas."
      },
      "les_46_oud_to_renaissance_lute": {
        "title": "Oud y Laúd: Contrapunto a Dos Voces",
        "summary": "El linaje compartido entre el Oud y el laúd europeo se manifiesta al conducir dos voces independientes con claridad.",
        "task": "Observa cómo dialogan el bajo y la voz superior y entrena la nitidez de ambos planos.",
        "earTip": "Sostén el apoyo grave sin apagar el dibujo de la melodía aguda."
      },
      "les_47_polyphonic_preludes": {
        "title": "Preludios Arpegiados y Resonancia",
        "summary": "Los preludios arpegiados fortalecen la precisión de la mano izquierda y aprovechan la resonancia prolongada del instrumento.",
        "task": "Ejecuta el arpegio con regularidad buscando continuidad sonora entre las cuerdas.",
        "earTip": "La uniformidad rítmica y la afinación limpia multiplican la expresividad del arpegio."
      },
      "les_48_universal_oud_synthesis": {
        "title": "Síntesis Global: Maqam, Groove y Voz",
        "summary": "Integra modos, escalas, ciclos rítmicos y dominio del mástil para improvisar con claridad y voz propia en cualquier estilo.",
        "task": "Aplica el escenario e improvisa uniendo el fraseo modal al pulso activo y a una intención tímbrica consciente.",
        "earTip": "La identidad musical nace de la escucha profunda y de la intención detrás de cada frase."
      },
      "les_49_timbre_textural_role_by_style": {
        "title": "Rol Textural y Timbre en Ensambles Multi-Estilo",
        "summary": "En la música árabe clásica el Oud suele caminar junto a la melodía (heterofonía). En formaciones con armonía cifrada, vientos, cuerdas o percusión occidental, decide cuándo sostener bordones abiertos o cantar frases ligeras sin saturar el centro.",
        "task": "Aplica el escenario y alterna entre melodía cantada en las órdenes 2ª y 1ª y apoyo rítmico con cuerdas al aire y bordones, observando cómo cambian registro y articulación al compartir espacio.",
        "earTip": "Cuando otros instrumentos ya cubren la armonía, elige motivos breves, bordones y pausas limpias en vez de acordes densos."
      },
      "les_50_microtones_vs_tempered_contexts": {
        "title": "Microtonalidad vs. Contextos Temperados",
        "summary": "Integrar el Oud en estilos diversos exige conciencia de la relación entre el 24-TET del Maqam y la afinación temperada (12-TET o sistemas de comas), sabiendo cuándo mantener el cuarto de tono (3-, 2-) y cuándo alinearse a la armonía.",
        "task": "Con la Escucha 24-TET y el Drone activos, compara la tercera neutra (3-) con las referencias de semitono (b3 / 3) y practica entrar y salir del color microtonal con intención firme.",
        "earTip": "La microtonalidad emociona cuando tiene dirección y estabilidad; la duda entre alturas suena a desafinación."
      },
      "les_51_bridging_maqam_and_world_grooves": {
        "title": "Puentes entre Maqam, Modos y Grooves Globales",
        "summary": "La fusión madura ocurre al conservar el fraseo (Sayr), el centro de gravedad y el reposo (Qafla) del Oud incluso al tocar sobre modos occidentales, pentatónicas, Lidio b7 o ciclos rítmicos de otras culturas.",
        "task": "Aplica el escenario e improvisa frases que unan el arco modal (apertura, tensión y resolución en la tónica) con el pulso activo, explorando distintas posiciones del mástil.",
        "earTip": "Incluso fuera del repertorio árabe estricto, pensar en inicio, desarrollo y llegada otorga coherencia narrativa a cualquier solo."
      },
      "les_52_suznak_hijaz_kar_mirror": {
        "title": "Suznak y Hijaz Kar: Brillo Hijaz sobre Ghammaz",
        "summary": "Maqam Suznak une la nobleza solar de Jins Rast en la base (C) con el drama de Jins Hijaz sobre la 5ª justa (G), mientras Hijaz Kar espeja Jins Hijaz en ambos pisos con doble segunda aumentada.",
        "task": "Aplica el escenario en Suznak (C), toca la frase de Sayr y abre Lab Modal → Comparador Diff para contrastar Suznak × Rast y Suznak × Hijaz Kar sobre la misma tónica.",
        "earTip": "Escucha cómo el salto b6–7 (Ab–B) sobre el Ghammaz G transforma el clima sereno de Rast sin perder el reposo en C."
      },
      "les_53_bayati_shuri_nahawand_murassah": {
        "title": "Bayati Shuri y Nahawand Murassah: Tensión b5",
        "summary": "Al encajar un Jins Hijaz sobre el 4º grado (Ghammaz en la 4ª justa), tanto Bayati Shuri como Nahawand Murassah sustituyen la 5ª justa por un b5 punzante seguido de 6ª mayor, creando magnetismo inmediato.",
        "task": "Ejecuta el Sayr de Bayati Shuri en D, siente la contracción sobre el 4º grado (G → Ab → B) y reconstruye la fórmula en Lab Modal → Constructor Jins + Jins (Bayati + Hijaz en 10q).",
        "earTip": "Trata el b5 como nota de paso expresiva que cae hacia el 4º grado: esa relajación sobre la cuarta define el alma del Shuri."
      },
      "les_54_athar_kurd_jiharkah_saba_zamzam": {
        "title": "Athar Kurd, Jiharkah y Saba Zamzam: Puentes 12/24-TET",
        "summary": "No todo Maqam clásico emplea cuartos de tono en su base: Athar Kurd y Saba Zamzam usan semitonos en 12-TET con sintaxis puramente oriental, mientras Jiharkah tiñe una base mayor (F) con 7- microtonal al subir.",
        "task": "Explora el salto cinematográfico b2–b3–#4–5 de Athar Kurd (C) y alterna en el selector a Saba Zamzam (D) y Jiharkah (F) para observar qué grados piden ajuste microtonal.",
        "earTip": "En Athar Kurd, deja resonar #4 (F#) frente a la cuerda al aire G (5ª) antes de descender por b3 y b2 hacia el Qarar C."
      },
      "les_55_baghdad_jurjina_10_8": {
        "title": "Bagdad e Irak: Iqa' Jurjina (10/8) y Fraseo Suspendido",
        "summary": "El ciclo Jurjina (10/8, 3+2+2+3 o D·TD·T·T··) es el pulso emblemático de la escuela iraquí de Oud (Munir Bashir, Naseer Shamma); sus pausas finales invitan a frases suspendidas con amplio respiro.",
        "task": "Inicia el Iqa' Jurjina (10/8) a 108 BPM, siente los dos Dums en los tiempos 1 y 4 e improvisa en Maqam Bayati (D) dejando silencio deliberado en los tiempos 9 y 10.",
        "earTip": "Cuenta mentalmente «1-2-3 · 1-2 · 1-2 · 1-2-3» sin rellenar cada subdivisión: el encanto de Jurjina vive en su balanceo asimétrico."
      },
      "les_56_istanbul_aqsaq_9_8_53tet": {
        "title": "Estambul y 53-TET: Iqa' Aqsaq (9/8) y Segâh en Komas",
        "summary": "En la escuela otomana (53 comas de 22,64¢), el grado Segâh (3-) suena más alto (~385¢, 17 comas) que el Sikah árabe (~342–350¢). Unido al ritmo cojo Aqsaq (9/8 = 2+2+2+3), define el acento de Estambul.",
        "task": "Abre Lab Modal → 53-TET / Scala.scl, activa «53-TET Otomano», inicia Aqsaq (9/8) y escucha Maqam Rast (C) alternando entre 24-TET Árabe y 53-TET Otomano mientras tocas con el afinador.",
        "earTip": "Fíjate en el 3º grado (E-): en 53-TET Otomano sube unos +35¢ respecto al 24-TET neutro, situándose a apenas una coma bajo la tercera mayor."
      },
      "les_57_cairo_masmudi_kabir_zalzal": {
        "title": "El Cairo Majestuoso: Masmudi Kabir (8/4) y Zalzal (11/9)",
        "summary": "El gran ciclo Masmudi Kabir (8/4 en 16 pulsos) sostiene los clásicos del Tarab egipcio y muwashahat solemnes. Al activar la entonación Justa / Zalzal (11/9 = 347,4¢ y quinta pura 3/2), el Oud revela su resonancia histórica.",
        "task": "Activa el perfil «Justo / Zalzal» en Lab Modal → 53-TET /.scl, inicia Masmudi Kabir (8/4) y toca frases amplias en Jiharkah (F) o Rast (C) apoyando cada arco en los dos Dums iniciales.",
        "earTip": "Compara el timbre Egipcio (cálido y percusivo) con el Sirio (brillante y abierto) sosteniendo la quinta justa pura (3/2) contra el Drone."
      },
      "les_58_persian_dastgah_shur_koron": {
        "title": "Persia y Barbat: Dastgah Shur y el Microtono Koron (2-)",
        "summary": "El Barbat persa es el ancestro directo del Oud árabe. En Dastgah Shur, el 2º grado koron (2-, levemente más bajo que el natural) actúa como nota testigo (Shahed) cargada de intimidad contemplativa.",
        "task": "Aplica el escenario en Dastgah Shur (D), escucha la escala microtonal sobre el Drone y construye frases pausadas destacando el 2- (E-) y el salto al 4º grado (G) con ornamentos sutiles.",
        "earTip": "Compara mentalmente Shur con Bayati: la 6ª menor (b6 = Bb) y las células descendentes (Gusheh) otorgan al Shur un clima aún más introspectivo."
      },
      "les_59_maghreb_gnawa_chaabi_6_8": {
        "title": "Magreb y Gnawa: Riffs Pentatónicos en Chaabi (6/8)",
        "summary": "De Marruecos a Túnez, el Oud dialoga con el Guembri Gnawa y el repertorio Chaabi en ciclos ternarios de 6/8. Tocar ostinatos pentatónicos en los bordones graves (C, F, A) genera un trance rítmico envolvente.",
        "task": "Inicia Chaabi / Gnawa (6/8) a 114 BPM y crea un riff de 2 compases en Pentatónica Menor (D) alternando bordones graves con respuestas cortas en las órdenes agudas.",
        "earTip": "Siente la polirritmia 2 contra 3 del 6/8: apóyate en los pulsos 1 y 4 para balanceo ternario o cruza acentos cada 2 corcheas para tensión africana."
      },
      "les_60_indian_raga_bhairav_drone_meend": {
        "title": "Diálogo con India: Raga Bhairav sobre Bordón y Meend/Zahfa",
        "summary": "Raga Bhairav (el gran raga del amanecer) comparte el esqueleto de Maqam Hijaz Kar y Dastgah Chahargah (1–b2–3–4–5–b6–7), pero florece mediante glissandos lentos (Meend/Zahfa) sobre un Drone continuo.",
        "task": "Activa el Drone en C (Qarar) sin percusión, pasa al Modo Zen si deseas máxima concentración y desarrolla un Alap/Taqsim lento enlazando b2 → 1 y b6 → 5 por deslizamiento en la misma cuerda.",
        "earTip": "En Raga Bhairav, b2 (Db) y b6 (Ab) llevan una oscilación lenta y grave (Andolan): deja respirar cada nota 3 o 4 segundos contra el Drone."
      },
      "les_61_dulab_loop_risha_mastery": {
        "title": "Maestría en Dulab y Risha de Mano Derecha (↓/↑ Loop)",
        "summary": "El Dulab es la obertura instrumental clásica que presenta el Maqam antes de la canción o el Taqsim. Estudiarlo en bucle progresivo (0.5× → 0.85× → 1.0×) consolida Sadda (↓) en tiempos fuertes y Radda (↑) en contratiempos.",
        "task": "Abre Dulab en la barra superior, elige «Dulab Rast» o «Dulab Bayati», empieza en 0.65× siguiendo las flechas ↓/↑ y sube poco a poco hasta 1.0× junto al Iqa' Maqsum.",
        "earTip": "Mantén relajada la muñeca derecha: cada Radda (↑) debe sonar casi tan plena como la Sadda (↓), sin acelerar en los pasajes de corcheas."
      },
      "les_62_motif_recorder_melograph_xray": {
        "title": "Grabador de Motivos, Rayos-X (Melógrafo) y Entrenador YIN",
        "summary": "El ciclo más eficaz de progreso une creación y diagnóstico objetivo: graba un motivo de 4 a 8 notas en el mástil, tócalo en vivo registrando el Melógrafo y valida tus intervalos en el Entrenador Auditivo tocando tu propio Oud.",
        "task": "Abre Dulab → Grabador de Motivos, registra una frase en Maqam Hijaz (D), activa luego el afinador + ● Grabar Rayos-X para medir tu media |¢| y exporta los datos en CSV o JSON.",
        "earTip": "Observa el mapa de calor del Melógrafo para detectar si tiendes a subir demasiado el b2 (Eb) o a bajar el 3º grado (F#) al acelerar."
      },
      "les_63_daw_midi_24tet_scala_workflow": {
        "title": "Producción Microtonal: MIDI 24-TET (.mid) y Scala (.scl)",
        "summary": "Lleva el vocabulario del Oud a tu DAW o editor de partituras sin perder cuartos de tono: exporta escalas, frases Sayr, Dulabs o motivos en .mid con Pitch Bend de 14 bits (±50¢) y comparte recetas completas por URL.",
        "task": "Con Maqam Suznak (C) activo, abre Exportar y Sesiones (o ⌘K → Exportar MIDI 24-TET), descarga el archivo .mid de la frase Sayr y prueba importar una escala en 53-TET / Scala.scl.",
        "earTip": "Al abrir el .mid en tu DAW, configura el rango de Pitch Bend del sintetizador virtual en ±2 semitonos (estándar GM/RPN 0,0) para conservar cada cuarto de tono exacto."
      }
    },
    "dossiers": {
      "les_01_open_first_pos": {
        "tags": [
          "Órdenes por 4ªs (C–F–A–d–g–c)",
          "Cejuela (Anf)",
          "Pulgar en 3q",
          "Dedos 1–2–3"
        ],
        "structure": "El mástil del Oud se organiza en cuartas justas apiladas (A→d→g→c y C→F), con un único quiebre de tercera mayor entre la 5ª orden (F) y la 4ª orden (A). Así, cualquier patrón de 4 notas aprendido en una orden repite exactamente la misma geometría en las órdenes agudas vecinas.",
        "temperament": "En un instrumento sin trastes de órdenes dobles, el dedo izquierdo debe pisar ambas cuerdas del par con presión idéntica y perpendicular al diapasón. Si el dedo se inclina lateralmente, una cuerda sube de afinación y produce batimiento metálico. En ensambles de otros estilos, alternar cuerdas al aire y notas pisadas equilibra resonancia natural con control rítmico y claridad armónica.",
        "pitfall": "Apretar demasiado el mástil con el pulgar o colapsar la muñeca hacia dentro. Solución: apoya el pulgar suavemente en 3q y usa el peso natural del brazo izquierdo sin aplastar la madera. Evita dejar vibrar cuerdas al aire sin control cuando otros instrumentos ya sostienen los graves del arreglo.",
        "repertoireListenFor": [
          "Observa la claridad del ataque en cada cuerda al aire y el equilibrio de volumen entre los bordones graves y las órdenes agudas."
        ]
      },
      "les_02_ajam_major": {
        "tags": [
          "Jins Ajam (C–D–E–F–G)",
          "Qarar C",
          "Ghammaz G",
          "12-TET"
        ],
        "structure": "Maqam Ajam combina un Jins Ajam inferior (1–2–3–4–5, pentacordio mayor) con un Jins Ajam o Nahawand en el registro superior. A diferencia del modo mayor tonal occidental, el Ajam árabe evita cadencias V7–I rígidas y suele reposar en el 3º grado (E) o descender por el 7º grado menor (b7 / Bb) antes de volver al Qarar.",
        "temperament": "Aunque Ajam pertenece al grupo 12-TET (sin cuartos de tono), muchos músicos árabes entonan la 3ª mayor (E) unos cents más baja que en el piano (cerca de la tercera justa 5:4, -14¢), logrando una resonancia más dulce frente a la cuerda al aire C. En contextos de música global, folk o acompañamiento, este modo acerca el Oud a referencias temperadas sin perder su fraseo cantado.",
        "pitfall": "Quedarse corto en F (4º grado) por juntar demasiado el dedo 3 al dedo 2. Solución: comprueba el F pisado en la 3ª orden con la octava de la 5ª orden al aire (F2) para calibrar el semitono E–F. No trates Ajam como un simple ejercicio de escala; moldea pausas, repeticiones de motivo y apoyos en la quinta justa.",
        "repertoireListenFor": [
          "Nota el carácter luminoso y cantable del pentacordio C–D–E–F–G y los reposos expresivos sobre el 5º grado (G)."
        ]
      },
      "les_03_nahawand_kurd": {
        "tags": [
          "Jins Nahawand (1–2–b3–4–5)",
          "Sensible B ↑ vs Bb ↓",
          "Jins Kurd (1–b2–b3–4)"
        ],
        "structure": "Maqam Nahawand une Jins Nahawand (C–D–Eb–F–G) con Jins Hijaz en el 5º grado (G–Ab–B–C) al subir y Jins Kurd (G–Ab–Bb–C) al bajar. Por su parte, Maqam Kurd sustituye la 2ª mayor por una 2ª menor (D–Eb–F–G), generando una atracción inmediata de b2 → 1 sin recurrir a cuartos de tono.",
        "temperament": "En Nahawand, la distancia entre Eb (b3) y F (4) es un tono entero amplio, mientras D–Eb forma un semitono estrecho. En el descenso, cambiar B natural por Bb disuelve la tensión armónica y devuelve la melancolía modal característica de Oriente Medio. Los colores menor y frigio en 12-TET dialogan de forma natural con repertorios mediterráneos, balcánicos, latinos y modales.",
        "pitfall": "Subir y bajar siempre con la misma escala menor natural (sin sensible B al ascender) o conservar el B natural al descender, volviendo mecánico el fraseo. Solución: asciende atrayendo B → C y desciende relajando C → Bb → Ab → G, dejando que el contexto melódico dicte cada elección.",
        "repertoireListenFor": [
          "Percibe cómo el tema alterna el brillo de la sensible B natural con descensos fluidos sobre Bb y Ab.",
          "Observa la nitidez del pentacordio de Nahawand (1–2–b3–4–5) y el retorno constante hacia el Ghammaz."
        ]
      },
      "les_04_what_is_jins": {
        "tags": [
          "Jins (Raíz / Género)",
          "Tetracordio y Pentacordio",
          "Ghammaz (Bisagra)",
          "Improvisación en Bloque"
        ],
        "structure": "El término árabe Jins significa «género» o «familia». En la teoría modal clásica (desde al-Kindi y al-Farabi), la octava no es la unidad principal de pensamiento: el músico improvisa dentro de un Jins (3, 4 o 5 notas) y solo cambia de color al pivotar por el Ghammaz hacia un segundo Jins.",
        "temperament": "Cada Jins posee su propio carácter emocional (Taba') definido por las micro-proporciones entre sus 4 o 5 grados. Dominar 9 Ajnas esenciales equivale a dominar el vocabulario de decenas de Maqamat compuestos. Pensar en células breves facilita improvisar sobre grooves, pedales o bases repetitivas en cualquier estilo manteniendo claro el dibujo melódico.",
        "pitfall": "Subir y bajar la escala entera de 8 notas sin construir motivos. Solución: limítate durante 2 minutos a solo 4 notas del Jins, variando ritmo, silencios y repeticiones antes de expandir el registro. Profundiza primero en el carácter del bloque corto antes de recorrer todo el mástil.",
        "repertoireListenFor": [
          "Fíjate cuánto tiempo permanece el solista explorando únicamente las 5 notas del Jins inferior antes de abrir la octava."
        ]
      },
      "les_05_jins_rast": {
        "tags": [
          "3ª Neutra (E- / Sikah)",
          "350¢ (24-TET)",
          "Matiz Regional (-10¢ a +5¢)",
          "Gravedad D–E-–F"
        ],
        "structure": "Jins Rast (C–D–E-–F–G) es la piedra angular de la música árabe: un pentacordio con intervalos [Tono (4q) · 3/4 de tono (3q) · 3/4 de tono (3q) · Tono (4q)]. La simetría de los dos pasos de 3/4 de tono (D→E- y E-→F) genera una sensación noble, serena y solar.",
        "temperament": "En 24-TET teórico, E- se ubica exactamente a 350 cents sobre C (50¢ por debajo de E natural). En la práctica viva, en El Cairo (escuela egipcia) el E- de Rast tiende a sonar ligeramente más alto (~355–360¢, más luminoso), mientras que en Siria y el Levante se mantiene cerca de 350¢. Al combinar microtonalidad y estilos temperados, el grado neutro 3- brilla especialmente frente a anclas estables de tónica y quinta.",
        "pitfall": "Acercar demasiado E- hacia Eb (sonando a Nahawand) o hacia E natural (sonando a Ajam). Solución: con el Drone en C y la escucha 24-TET activos, toca D → F y busca el punto geométrico exacto entre ambos, apuntando a la altura con firmeza auditiva en lugar de dejarla oscilar.",
        "repertoireListenFor": [
          "Escucha la estabilidad solar de la tercera neutra E- cada vez que la melodía sube de C a G y se detiene en E- antes de resolver."
        ]
      },
      "les_06_jins_bayati": {
        "tags": [
          "2ª Neutra (E- / 150¢)",
          "Qarar D (Dukah)",
          "E- más bajo que en Rast",
          "Lirismo"
        ],
        "structure": "Jins Bayati (D–E-–F–G) es un tetracordio [3/4 de tono (3q) · 3/4 de tono (3q) · Tono (4q)]. Aunque se escriba con la misma nota E- (Sikah) que Jins Rast, su función cambia por completo: aquí E- actúa como 2º grado neutro de paso con fuerte atracción descendente hacia el Qarar D.",
        "temperament": "Un secreto clave de la entonación árabe: el E- de Bayati suele tocarse entre 10 y 20 cents MÁS BAJO que el E- de Rast (alrededor de 130–140¢ sobre D, en vez de 150¢ exactos). Ese peso gravitacional hacia D explica su dulzura melancólica. La segunda neutra 2- aporta intimidad vocal tanto en solos contemplativos como en diálogos modales con cuerdas, vientos o percusión.",
        "pitfall": "Tocar el E- de Bayati demasiado alto (duro, cercano a dórico/menor) o tan bajo que se convierta en Eb (Kurd). Solución: toca D–F y desciende suavemente desde F hacia D pasando por un E- relajado y ligeramente grave, escuchando su resolución limpia contra el bordón.",
        "repertoireListenFor": [
          "Observa en la 1ª Khana cómo el motivo gira alrededor de D–E-–F–G con un E- sutilmente atraído hacia abajo al resolver."
        ]
      },
      "les_07_maqam_rast": {
        "tags": [
          "Sayr (Recorrido Melódico)",
          "B- ↑ (Awj) vs Bb ↓ (Ajam)",
          "Istihlal → Ghammaz → Qafla"
        ],
        "structure": "El Maqam Rast clásico demuestra por qué Maqam no es sinónimo de escala: al subir del Ghammaz (G) al Jawab (c) emplea Jins Rast superior (G–A–B-–c, con 7º grado neutro Awj); en el descenso cadencial hacia el Qarar cambia B- por Bb (Jins Nahawand en G: c–Bb–A–G), suavizando el cierre.",
        "temperament": "Observa el espejo microtonal de Rast: E- (3-) en el 1º Jins y B- (7-) en el 2º Jins forman una quinta justa exacta (E- → B-). Afinar B- escuchando la quinta justa desde E- asegura coherencia entre ambos registros. Diferenciar subida y bajada en el Sayr enseña a dar dirección narrativa a la frase en cualquier tempo o ritmo.",
        "pitfall": "Descender con B- o ascender con Bb al azar, borrando la firma clásica del Sayr. Solución: asocia B- al impulso ascendente hacia el c agudo y Bb al gesto relajado de retorno hacia la Qafla, evitando repetir siempre la misma secuencia mecánica de notas.",
        "repertoireListenFor": [
          "Sigue el instante exacto en que la melodía alcanza el c agudo pasando por B- e inmediatamente cambia a Bb al volver hacia G."
        ]
      },
      "les_08_maqam_hijaz": {
        "tags": [
          "Salto b2–3 (Eb–F#)",
          "Jins Hijaz (2q–6q–2q)",
          "Ghammaz G",
          "Entonación Tradicional"
        ],
        "structure": "Maqam Hijaz en D enlaza Jins Hijaz en la base (D–Eb–F#–G) con Jins Nahawand (G–A–Bb–c–d) o Jins Rast (G–A–B-–c) sobre el Ghammaz G. En la tradición clásica, el Sayr de Hijaz rara vez salta en seco de D a F# sin establecer primero el Ghammaz (G) o descender cantando G → F# → Eb → D.",
        "temperament": "Diferencia decisiva frente a la escala «española/gitana» del piano: en el Levante y Egipto el salto de 2ª aumentada (300¢ en 12-TET) se COMPRIME ligeramente — Eb sube ~10–15¢ y F# baja ~10–15¢ (~270–280¢ en total), sonando mucho más orgánico y vocal. El color Hijaz cruza tradiciones árabes, otomanas, balcánicas, klezmer e ibéricas, pidiendo ajustar timbre y articulación a cada acento.",
        "pitfall": "Exagerar la 2ª aumentada dejando Eb demasiado bajo y F# demasiado alto, produciendo un efecto caricaturesco. Solución: mantén el dedo 1 relajado en Eb y acerca ligeramente el dedo 3 a F# sin forzar la mano, dando aire para que la frase respire.",
        "repertoireListenFor": [
          "Nota cómo la segunda aumentada Eb–F# se canta y se toca de forma fluida y suavizada, nunca rígida ni mecánica."
        ]
      },
      "les_09_sayr_maqsum": {
        "tags": [
          "Iqa' Maqsum (4/4)",
          "D–T · T D · T ·",
          "Risha en el DUM (↓)",
          "Qafla en el Tiempo 1"
        ],
        "structure": "El Iqa' Maqsum (DUM–TAK · silencio · TAK–DUM · silencio · TAK · silencio) organiza un ciclo de 8 subdivisiones (4/4). Su síncopa central — el segundo DUM en el tiempo 3 precedido por un TAK anticipado — aporta el balanceo que distingue la música árabe de un 4/4 cuadrado.",
        "temperament": "En la técnica de mano derecha (Risha), la regla de oro es alinear los golpes descendentes (↓ Sadda) con los pulsos principales (en especial los DUM) y reservar los ascendentes (↑ Radda) para contratiempos y notas rápidas de paso. Practicar la llegada de la Qafla sobre Maqsum afianza el groove y la resolución rítmica en cualquier ciclo.",
        "pitfall": "Tocar toda la frase ignorando el segundo DUM de Maqsum o concluir la Qafla fuera del tiempo 1. Solución: marca primero solo el Qarar D sobre cada DUM de la darbuka durante 4 ciclos antes de añadir la melodía, sin precipitar el cierre sobre el tiempo fuerte.",
        "repertoireListenFor": [
          "Observa cómo las frases melódicas respiran en el espacio posterior al segundo DUM y aterrizan con peso sobre el primer DUM del compás siguiente."
        ]
      },
      "les_10_unison_bridges": {
        "tags": [
          "Puentes de Unísono (=1ª..3ª)",
          "Timbre Pisado vs. Al Aire",
          "Vibrato",
          "Comprobación Acústica"
        ],
        "structure": "Cada cuerda al aire de las órdenes agudas (c, g, d, A) existe también como nota pisada en 10q (cuarta justa, 5 semitonos) en la orden inmediatamente más grave — salvo entre la 5ª (F) y la 4ª (A), donde el unísono se sitúa en 8q (tercera mayor, 4 semitonos).",
        "temperament": "Aunque comparten idéntica frecuencia fundamental, la cuerda al aire suena más brillante, abierta y sostenida, mientras que la misma nota pisada en la orden vecina ofrece un timbre más oscuro y aterciopelado que admite vibrato (Hazzah) y portamento (Zahfa). Dominar los unísonos permite matizar el color y el sustain sin quebrar la línea en arreglos de cámara o fusión.",
        "pitfall": "Dejar caer una cuerda al aire en medio de una frase lírica lenta donde el resto de las notas lleva vibrato, generando un salto tímbrico brusco. Solución: sustituye la cuerda al aire por su unísono pisado en la orden grave cuando busques continuidad vocal y reserva el contraste para ecos o respuestas.",
        "repertoireListenFor": [
          "Fíjate cómo Munir Bashir alterna deliberadamente una misma altura entre cuerda al aire y pisada para crear efecto de eco y pregunta-respuesta."
        ]
      },
      "les_11_hand_shifts": {
        "tags": [
          "Posiciones I · II · III",
          "Junta de la Tapa (10q)",
          "Pivotes ⇄P2 y ⇄P3",
          "Traslado en Bloque"
        ],
        "structure": "La división del mástil en 1ª Posición (0–8q), 2ª Posición (4–12q) y 3ª Posición/Tapa (9–16q+) refleja la anatomía del Oud: la línea punteada en 10q señala la unión del mástil con la caja (Tapa), donde la mano cambia su ángulo de apoyo.",
        "temperament": "Al ascender hacia la 2ª y 3ª posiciones, la longitud vibrante de la cuerda se acorta de forma logarítmica: cada semitono y cada cuarto de tom se estrechan físicamente. El oído debe tomar el mando sobre la memoria muscular de la 1ª posición, ampliando el alcance melódico del Oud sin depender de bordones graves.",
        "pitfall": "Dejar el pulgar rezagado detrás de la 1ª posición mientras estiras los dedos hacia la 2ª posición. Solución: traslada el pulgar y el dedo 1 juntos como un solo bloque en los pivotes ⇄P2 y ⇄P3 con un movimiento sereno y continuo.",
        "repertoireListenFor": [
          "Observa la limpieza de los cambios de posición en la 2ª y 3ª Khanas cuando la melodía cruza la junta de la tapa sin perder fluidez."
        ]
      },
      "les_12_modulation_ghammaz": {
        "tags": [
          "Intiqal (Modulación)",
          "Ghammaz como Pivote",
          "Rast + Hijaz = Suznak",
          "Retorno al Qarar"
        ],
        "structure": "La modulación clásica árabe (Intiqal o Tahwil) surge al cambiar el 2º Jins conservando intacto el Ghammaz. En Maqam Rast en C, el 5º grado G es el Ghammaz: sustituir Jins Rast (G–A–B-–c) por Jins Hijaz (G–Ab–B–c) sobre ese mismo G crea al instante Maqam Suznak, uno de los modos más dramáticos del repertorio.",
        "temperament": "Observa la sutileza del regreso (Qafla): tras desplegar el drama de Ab y B natural en Suznak, restaurar A natural y Bb/E- en el descenso devuelve al oyente la sensación física de «volver a casa» en el Rast original. Modular desde el Ghammaz renueva el color de un solo extenso sin extraviar el centro modal.",
        "pitfall": "Modular al nuevo Jins y olvidar el regreso al modo principal, rompiendo la unidad del Taqsim. Solución: trata cada modulación como una visita temporal — asienta el Ghammaz, presenta el nuevo color durante 2 o 3 frases bien enlazadas y regresa con claridad al Qarar.",
        "repertoireListenFor": [
          "Identifica el instante exacto en que aparecen Ab y B natural sobre el Ghammaz G, encendiendo el dramatismo de Suznak antes de resolver en C."
        ]
      },
      "les_13_bariolage_pedal": {
        "tags": [
          "Bariolage",
          "Pedal de Cuerda al Aire",
          "Pulsación Alternada ↓↑",
          "Escuela Iraquí"
        ],
        "structure": "El Bariolage crea la ilusión de dos voces simultáneas en el Oud: una línea melódica móvil en una orden (por ejemplo, C–Bb–A–G en la 2ª orden) dialoga con una nota fija constante (el pedal de D al aire en la 3ª orden), generando una textura hipnótica y rica sin necesidad de acordes.",
        "temperament": "La dinámica de la mano derecha define la transparencia del Bariolage: la melodía debe sonar en primer plano (golpe descendente ↓ firme) mientras el pedal al aire responde en segundo plano (~50% de volumen, golpe ascendente ↑ ligero) para no saturar la caja. Este recurso brilla en ostinatos, acompañamientos modales y diálogos rítmicos.",
        "pitfall": "Tocar el pedal al aire con el mismo volumen (o más fuerte) que la melodía, o pulsar ambos siempre hacia abajo perdiendo agilidad. Solución: practica despacio ↓ (melodía) – ↑ (pedal) exagerando el contraste dinámico sin romper la regularidad de la Risha.",
        "repertoireListenFor": [
          "Escucha cómo las cuerdas al aire tienden un tapiz continuo mientras la melodía camina con libertad por encima."
        ]
      },
      "les_14_zahfa_microtonal": {
        "tags": [
          "Zahfa (Portamento)",
          "Maqam Sikah (Qarar E-)",
          "Tricordio E-–F–G",
          "Inflexión Vocal"
        ],
        "structure": "Maqam Sikah es singular porque asienta su propia tónica (Qarar) sobre una nota microtonal (E-). Su bloque base es un tricordio de 3 notas (Jins Sikah: E-–F–G) enlazado con Jins Rast superior en G (G–A–B-–c). Al no tener cuerda al aire de referencia directa en el 1º grado, el oído sostiene el centro tonal.",
        "temperament": "La Zahfa (deslizamiento breve de 1 o 2 cuartos de tom con el mismo dedo) une el Oud con la voz humana del canto árabe. En Sikah, abordar E- deslizando sutilmente desde abajo (D# → E-) reafirma la altura microtonal sin desafinar y aporta expresividad vocal a cualquier estilo lírico.",
        "pitfall": "Realizar un deslizamiento demasiado lento y blando que impide percibir dónde aterriza la nota. Solución: inicia la Zahfa justo tras el ataque de la Risha y clava el dedo con firmeza inmediata en el centro exacto de E-.",
        "repertoireListenFor": [
          "Observa cómo el solista esculpe la nota E- con microdeslizamientos veloces y vibrato estrecho para dar estabilidad a la tónica microtonal."
        ]
      },
      "les_15_syrian_vs_egyptian": {
        "tags": [
          "Punto de Ataque de la Risha",
          "Escuela Siria (Seca/Articulada)",
          "Escuela Egipcia (Roseta/Legato)",
          "2ª Posición"
        ],
        "structure": "El mismo Maqam Bayati en D cambia por completo de carácter al pasar de la 1ª Posición (abundantes cuerdas al aire y ataque directo) a la 2ª Posición (notas pisadas con vibrato y ligados) y al mover el punto de pulsación entre el puente y la roseta central.",
        "temperament": "Acústicamente, pulsar cerca del puente (estética sirio-levantina) excita armónicos medios y agudos definidos con caída seca ideal para pasajes rápidos; pulsar junto a la roseta (estética egipcia) refuerza la fundamental y los graves de la caja, ideal para frases cantadas (Tarab). Desplazar la Risha adapta el Oud al espacio de cada arreglo.",
        "pitfall": "Dejar la mano derecha inmóvil en un único punto de la tapa durante toda la pieza. Solución: abre el Istihlal cerca de la roseta (sonido cálido) y acércate gradualmente unos 3 cm hacia el puente en los clímax rítmicos.",
        "repertoireListenFor": [
          "Compara el cuerpo redondo, los ligados y el vibrato amplio de Sunbati con la nitidez rítmica y el ataque seco de la escuela siria."
        ]
      },
      "les_16_maqam_saba": {
        "tags": [
          "4ª Disminuida (Gb / b4)",
          "Tetracordio Superpuesto",
          "Jins Hijaz en F (b3)",
          "Profundidad (Huzn)"
        ],
        "structure": "Maqam Saba resulta fascinante porque NO cierra una octava tradicional de 1º + 2º Jins en 4ª o 5ª justa: su base es Jins Saba (D–E-–F–Gb), superpuesto de inmediato por Jins Hijaz en el 3º grado (F–Gb–A–Bb) y Jins Nikriz o Ajam en el 6º grado (Bb). La 4ª justa (G) prácticamente desaparece.",
        "temperament": "En Saba, E- suele entonarse aún más íntimo y bajo que en Bayati, y Gb se acerca estrechamente a F (3º grado), creando un semitono tenso y conmovedor (Gb → F). Ese roce microtonal convierte a Saba en el modo por excelencia de la nostalgia y exige control fino de afinación y espacio dinámico.",
        "pitfall": "Dejar sonar por accidente la 2ª orden al aire (G natural), rompiendo de golpe el hechizo de Saba para sonar a Bayati. Solución: concéntrate en Gb pisado en la 3ª orden (o desde A en la 2ª) y descansa ampliamente en el 3º grado F sin apresurar las resoluciones.",
        "repertoireListenFor": [
          "Observa cómo el solista acumula tensión al descender A → Gb → F y suspende el tiempo antes de caer finalmente en D."
        ]
      },
      "les_17_maqam_huzam_samai": {
        "tags": [
          "Maqam Huzam (E-)",
          "Jins Sikah + Jins Hijaz (G)",
          "Sama'i Thaqil (10/8)",
          "Agrupación 3+2+2+3"
        ],
        "structure": "Maqam Huzam es el hermano teatral de Sikah: conserva el tricordio luminoso Jins Sikah en la base (E-–F–G) pero instala Jins Hijaz sobre el 3º grado G (G–Ab–B–c). A su vez, el Iqa' Sama'i Thaqil (10/8) sostiene la gran forma instrumental otomano-árabe del Sama'i (4 Khanas y estribillo Taslim).",
        "temperament": "La respiración clásica del 10/8 se articula en 3 + 2 + 2 + 3 corcheas: DUM (1–2–3) · es–TAK (4–5) · DUM–DUM (6–7) · TAK–es–es (8–9–10). Una ligera amplitud sobre el último bloque de 3 corcheas confiere nobleza al fraseo y entrena al Oud para compases asimétricos del Mediterráneo.",
        "pitfall": "Contar el 10/8 deprisa como un 4/4 recortado, comiéndose las pausas de los tiempos 9 y 10. Solución: recita en voz alta «DUM (2-3) · es-TAK · DUM-DUM · TAK (9-10)» marcando con el pie solo los 4 bloques principales.",
        "repertoireListenFor": [
          "Siente cómo el salto Ab–B de Jins Hijaz se apoya sobre los dos DUM seguidos (tiempos 6 y 7) antes de relajarse hacia E- en el tiempo 1."
        ]
      },
      "les_18_nawa_athar_finale": {
        "tags": [
          "Doble 2ª Aumentada",
          "Jins Nikriz + Jins HijazKar",
          "Iqa' Malfuf (2/4 · 3+3+2)",
          "Posición Móvil"
        ],
        "structure": "Maqam Nawa Athar (C–D–Eb–F#–G–Ab–B–c) es uno de los modos más simétricos e intensos de la familia 12-TET: une Jins Nikriz abajo (con 2ª aumentada Eb–F#) y Jins HijazKar arriba (con 2ª aumentada Ab–B), creando dos sensibles poderosas (F#→G y B→c).",
        "temperament": "El Iqa' Malfuf (o Laff) es un ciclo veloz en 2/4 acentuado en 3 + 3 + 2 semicorcheas (DUM · · TAK · · TAK ·), muy empleado en oberturas virtuosas y danzas. Combinado con la carga dramática de Nawa Athar exige pulso firme de Risha alternada y afinación inquebrantable.",
        "pitfall": "Quedarse bajo en F# (4º grado aumentado) en la 3ª orden dentro de la posición móvil cerrada. Solución: calibra F# escuchando su atracción de semitono inmediato hacia G (Ghammaz) incluso al acelerar el tempo.",
        "repertoireListenFor": [
          "Nota el impacto dramático de las dos segundas aumentadas (Eb–F# y Ab–B) brillando sobre el empuje sincopado del ritmo."
        ]
      },
      "les_19_modal_chords_voicing": {
        "tags": [
          "Voicing (1 Nota/Orden)",
          "Heterofonía vs. Polifonía",
          "Oud Contemporáneo",
          "Rasgueo Controlado"
        ],
        "structure": "En la tradición árabe clásica, todos los instrumentos ejecutan variantes de una misma melodía (heterofonía). Desde el siglo XX, compositores y laudistas modernos incorporaron acordes abiertos de 3 a 4 órdenes — privilegiando cuartas, quintas e intervalos huecos que preservan el espíritu modal sin sonar a guitarra pop.",
        "temperament": "En un instrumento de 11 o 12 cuerdas agrupadas en pares, los acordes densos de 5 o 6 órdenes se enturbian pronto. Los mejores voicings usan 3 o 4 órdenes contiguas e incluyen al menos una cuerda al aire para mantener transparencia cristalina sin recargar la textura.",
        "pitfall": "Rasguear el acorde demasiado rápido y fuerte con una Risha rígida, tapando las notas con ruido de púa. Solución: inclina la Risha unos 30° y cruza las órdenes con calma para que cada par florezca, evitando acordes densos en el registro grave.",
        "repertoireListenFor": [
          "Observa cómo Anouar Brahem intercala acordes abiertos espaciados con líneas melódicas solas, usando el silencio para realzar la armonía."
        ]
      },
      "les_20_neutral_rast_triad": {
        "tags": [
          "Tríada Neutra (1–3-–5)",
          "C–E-–G",
          "Acústica 24-TET",
          "Armonía Microtonal"
        ],
        "structure": "La tríada neutra de Rast (1 – 3- – 5, p. ej. C – E- – G) divide la quinta justa (700¢) exactamente en dos mitades iguales de tercera neutra (350¢ + 350¢). Al no ser ni mayor ni menor, disuelve la dualidad alegre/triste de la armonía tonal occidental.",
        "temperament": "Como la tercera neutra no coincide con los primeros armónicos naturales del bajo C, esta tríada resulta mucho más transparente arpegiada o dispuesta en voicing abierto con el 3- una octava por encima del bordón grave, abriendo un terreno singular para músicas modales y fusiones.",
        "pitfall": "Desviar instintivamente E- hacia Eb o E natural al escuchar sonar junta la quinta C–G. Solución: arpegia despacio C → G → E- observando el indicador de Escucha 24-TET para educar al oído a aceptar el reposo neutro con claridad.",
        "repertoireListenFor": [
          "Presta atención a los arpegios donde la tercera neutra resuena sobre un bordón grave, pintando un color modal inconfundible."
        ]
      },
      "les_21_cadence_qafla_seq": {
        "tags": [
          "Cadencia Modal (Qafla)",
          "Movimiento bII → I / bVII → I",
          "Conducción de Voces",
          "Gravedad por Grado Conjunto"
        ],
        "structure": "Mientras la armonía tonal europea resuelve por quinta descendente (V → I), las cadencias modales árabes (Qaflat) se apoyan en acordes vecinos de semitono o tono (bII → I en Hijaz/Kurd; bVII → I en Bayati/Rast/Nahawand), manteniendo intacto el carácter del Jins principal.",
        "temperament": "En enlaces como Eb Mayor → D Mayor (bII → I en Hijaz en D), el descenso paralelo por semitono genera una poderosa atracción modal sin introducir notas ajenas al Maqam, facilitando cierres naturales tanto en repertorio modal como en diálogos con otros géneros.",
        "pitfall": "Tocar cada acorde como un bloque aislado levantando todos los dedos en cada cambio. Solución: localiza qué dedo permanece cerca o en la misma orden entre un paso y el siguiente para conducir las voces hacia el destino de la frase.",
        "repertoireListenFor": [
          "Percibe cómo el acompañamiento emplea ciclos breves de bII → I y iv → bIII → bII → I (cadencia andaluza) para sostener el canto del Oud."
        ]
      },
      "les_22_pos_third_body": {
        "tags": [
          "Registro Jawab (Octava Aguda)",
          "3ª Posición en la Tapa",
          "Espaciado Logarítmico",
          "Clímax del Taqsim"
        ],
        "structure": "En la teoría árabe, la octava grave se llama Qarar, el registro medio Wasat y la octava aguda Jawab («respuesta»). En el Oud, el Jawab habita la 3ª Posición sobre la tapa (más allá de 10q en la 1ª y 2ª órdenes), donde el discurso alcanza su cúspide expresiva.",
        "temperament": "Por encima de 10q, la distancia física de un cuarto de tono se reduce a menos de la mitad respecto a la cejuela, y la altura de las cuerdas sobre la tapa aumenta ligeramente. Esto exige pisar con la yema firme y realizar microajustes auditivos para que los agudos proyecten limpios sobre arreglos densos.",
        "pitfall": "Elevar el hombro izquierdo o inclinar el Oud para mirar la tapa, perdiendo la estabilidad del pulgar en la curva del mástil. Solución: mantén el instrumento firme sobre el regazo y apoya el costado del pulgar en la junta del mástil como ancla estable.",
        "repertoireListenFor": [
          "Nota el brillo penetrante de las notas sobre la tapa y cómo el solista emplea trémolo rápido (Risha doble) para sostener los agudos."
        ]
      },
      "les_23_maqam_nikriz": {
        "tags": [
          "Jins Nikriz (1–2–b3–#4–5)",
          "Pivote Hijaz en el 2º Grado",
          "Ghammaz G",
          "12-TET Dramático"
        ],
        "structure": "El pentacordio Jins Nikriz (C–D–Eb–F#–G) encierra una propiedad geométrica valiosa: al cantar desde su 2º grado (D–Eb–F#–G) aparece exactamente un Jins Hijaz completo. Por eso Nikriz e Hijaz son aliados naturales de modulación en el Taqsim.",
        "temperament": "En su mitad superior (sobre el Ghammaz G), Nikriz tradicional utiliza Jins Nahawand (G–A–Bb–c) o Jins Rast (G–A–B-–c), suavizando el dramatismo de la base — a diferencia de Nawa Athar, que apila un segundo Hijaz arriba. Este contraste enriquece tanto improvisaciones modales como temas dramáticos.",
        "pitfall": "Confundir el centro tonal de Nikriz en C con Hijaz en D por compartir D–Eb–F#–G. Solución: subraya siempre la caída Eb → D → C y el apoyo grave en el Qarar C para no perder la gravedad de la tónica.",
        "repertoireListenFor": [
          "Escucha la elegante transición entre el salto Eb–F# en la base y el tetracordio suave sobre G en el registro medio."
        ]
      },
      "les_24_transposition_ayyub": {
        "tags": [
          "Taswir (Transposición)",
          "Hijaz 'ala Nawa (en G)",
          "Posición Móvil Cerrada",
          "Iqa' Ayyub (2/4)"
        ],
        "structure": "En musicología árabe, ejecutar un Maqam sobre una tónica distinta de su posición histórica (como Hijaz en G — Hijaz 'ala Nawa — en lugar de D) se denomina Taswir. Además de adaptarse a voces y ensambles, descubre nuevas combinaciones de cuerdas al aire y colores en el mástil.",
        "temperament": "El Iqa' Ayyub (o Zar, en 2/4: DUM · · KAH · DUM · TAK ·) posee un balanceo hipnótico ligado a ceremonias sufíes (Zikr) y danzas tradicionales; suele empezar pausado y acelerar orgánicamente. Transponer sobre un pulso continuo prepara al Oud para acompañar cantantes y tocar en cualquier tonalidad.",
        "pitfall": "Depender exclusivamente de las digitaciones con cuerdas al aire de 1ª Posición y bloquearse al cambiar de tonalidad. Solución: practica la posición móvil cerrada sin cuerdas al aire para reconocer intervalos en cualquier tónica.",
        "repertoireListenFor": [
          "Siente el empuje sincopado del KAH antes del segundo DUM y cómo frases breves de 2 compases acumulan intensidad progresiva."
        ]
      },
      "les_25_egyptian_cairo_school": {
        "tags": [
          "Afinación Egipcia (D–G–A–d–g–c)",
          "Escuela de El Cairo",
          "Tarab y Legato",
          "Bordones en D y G"
        ],
        "structure": "La afinación egipcia (D–G–A–d–g–c) sustituye el C grave por D en la 6ª orden y F por G en la 5ª orden. El resultado es inmediato: los dos bordones graves coinciden exactamente con el Qarar (D) y el Ghammaz (G) de los Maqamat centrales en Egipto (Bayati, Hijaz, Saba y Kurd).",
        "temperament": "Los Ouds egipcios suelen tener una caja algo más grande, tapa robusta y un sonido cálido, profundo y sostenido. La escuela de El Cairo (Mohamed al-Qasabgi, Riyad al-Sunbati, Farid al-Atrash) cultiva el fraseo cantado, el vibrato amplio y la emoción intensa (Tarab) en contextos líricos.",
        "pitfall": "Olvidar que la 5ª orden es ahora G (y no F) y tocar patrones antiguos de 1ª posición sin reajustar el oído. Solución: emplea los bordones D y G al aire como puntuación grave en las pausas del Sayr sin recargar el vibrato ni perder claridad rítmica.",
        "repertoireListenFor": [
          "Observa el peso majestuoso de los bordones en D y G respondiendo a las frases líricas del registro medio."
        ]
      },
      "les_26_turkish_istanbul_school": {
        "tags": [
          "Afinación Turca (D–E–A–B–e–a)",
          "Escuela de Estambul",
          "Sistema 53-TET (Comas)",
          "Risha Ágil"
        ],
        "structure": "El Ud turco posee un mástil más corto (tiro de ~58,5 cm frente a ~60–62 cm del Oud árabe) y afinación un tono más aguda (D–E–A–B–e–a o C#–F#–B–e–a–d). Su tensión brillante y tiro compacto favorecen trinos rápidos, saltos amplios y articulación cristalina.",
        "temperament": "En la teoría clásica otomana (sistema Arel–Ezgi–Uzdilek), la octava se divide en 53 comas de Holder (~22,6¢ cada una) y no en 24 cuartos de tono. Por eso el 2º grado del Makam Uşşak (hermano de Bayati) suena más alto (~1–2 comas bajo E natural) que el 2- árabe, definiendo el acento de Estambul.",
        "pitfall": "Aplicar la misma fuerza pesada de Risha del Oud egipcio sobre el timbre agudo turco. Solución: aligera la muñeca derecha con golpes cortos y ornamentos precisos de mano izquierda sin sacrificar afinación ni pulso.",
        "repertoireListenFor": [
          "Repara en la velocidad sin esfuerzo de los trinos, el timbre brillante y la transparencia de cada nota articulada."
        ]
      },
      "les_27_iraqi_baghdad_school": {
        "tags": [
          "Afinación Iraquí (F–C–d–g–c–f)",
          "Puente Flotante",
          "Escuela de Bagdad",
          "Espacio y Silencio"
        ],
        "structure": "Consagrada por Sharif Muhiddin Haydar, Jamil Bashir y Munir Bashir, la escuela de Bagdad eleva la 1ª orden aguda a F (F–C–d–g–c–f), ampliando el registro agudo sin exigir cambios extremos sobre la tapa y ofreciendo bordones en quinta/octava (F–C) de gran proyección.",
        "temperament": "Muchos Ouds iraquíes utilizan puente flotante (con cordal en la base, como un violonchelo) y rosetas ovaladas que producen un ataque enfocado, límpido y meditativo donde cada nota decae en el silencio con precisión camerística.",
        "pitfall": "Llenar cada segundo con notas veloces sin dejar respirar la acústica. Solución: practica la disciplina de Bagdad — tras cada frase de 4 a 6 notas, cuenta 2 tiempos de silencio absoluto escuchando resonar la madera.",
        "repertoireListenFor": [
          "Observa el dominio magistral del silencio, los graves en F/C y la claridad casi camerística de la escuela de Bagdad."
        ]
      },
      "les_28_taqsim_architecture": {
        "tags": [
          "Dramaturgia en 4 Actos",
          "Istihlal (Acto 1)",
          "Ghammaz (Acto 2)",
          "Jawab (Acto 3) y Qafla (Acto 4)"
        ],
        "structure": "Un gran Taqsim no es una sucesión aleatoria de notas, sino una narración arquitectónica: (1) Istihlal presenta el 1º Jins sin prisa en el registro medio-grave; (2) Ghammaz desarrolla el 2º Jins y abre modulaciones; (3) Jawab alcanza la cumbre emocional en la octava aguda; (4) Qafla desciende con control hasta reposar en el Qarar.",
        "temperament": "En los minutos iniciales (Istihlal), la prioridad es clavar las notas características (como E- en Rast) para «afinar el oído del público» en el Maqam antes de cualquier despliegue técnico. Pensar en cuatro actos da forma clara a cualquier solo.",
        "pitfall": "Subir en los primeros 10 segundos a las notas más agudas y rápidas, agotando la curva dramática. Solución: respeta el mapa de alturas y reserva la 1ª orden aguda y la 3ª Posición para el Acto 3.",
        "repertoireListenFor": [
          "Sigue con el reloj cada una de las 4 fases: apertura serena en el 1º Jins, diálogo en el Ghammaz G, clímax agudo en el Jawab y descenso final por Bb."
        ]
      },
      "les_29_chained_modulation": {
        "tags": [
          "Cadena de Intiqal",
          "Bayati → Hijaz → Saba → Bayati",
          "Pivote Común (D y G)",
          "Cohesión Modal"
        ],
        "structure": "El encadenamiento Bayati (D) → Jins Hijaz en el Ghammaz (G) → Maqam Saba (D) → regreso a Bayati (D) es uno de los viajes emocionales más poderosos de la música árabe: parte del lirismo equilibrado, enciende el drama arriba (Bayati Shuri), desciende al dolor íntimo de la 4ª disminuida (Gb) y devuelve la calma de la 4ª justa (G).",
        "temperament": "En modulaciones encadenadas la clave reside en preparar el grado que cambia: al pasar de Bayati a Saba refuerza el 3º grado F antes de bajar G a Gb; al volver de Saba a Bayati, celebra con firmeza la reaparición de G natural.",
        "pitfall": "Cambiar de Maqam cada 3 segundos sin dejar que el oyente absorba cada color. Solución: dedica al menos 2 frases completas (pregunta y respuesta) a cada Jins visitado antes de seguir avanzando.",
        "repertoireListenFor": [
          "Percibe el estremecimiento armónico en el instante en que el Gb de Saba cede paso de nuevo al G natural de Bayati en el regreso a casa."
        ]
      },
      "les_30_master_recital": {
        "tags": [
          "Síntesis Completa",
          "Taqsim Libre + Iqa' 10/8",
          "Escenario Zen",
          "Voz Propia en el Oud"
        ],
        "structure": "En el repertorio tradicional (Wasla o recital solista), el Taqsim libre sin pulso actúa como umbral meditativo que prepara al oído para la entrada del ciclo rítmico (como Sama'i Thaqil 10/8). Unir la libertad del rubato con la precisión del compás compuesto refleja plena madurez instrumental.",
        "temperament": "En el escenario despejado del Modo Inmersivo (Zen), reduce el apoyo visual al mínimo y confía en la triangulación trabajada en los 10 capítulos: oído interno, resonancia acústica de la madera y comprobación puntual en la Escuta 24-TET.",
        "pitfall": "Creer que el dominio exige acumular todas las técnicas a la vez. Solución: la maestría en el Oud se mide por la pureza de la afinación, la belleza del timbre y la sinceridad de cada pausa.",
        "repertoireListenFor": [
          "Disfruta la transición orgánica entre la improvisación libre inicial y la entrada pulsada del Sama'i para inspirar tu propia interpretación en Modo Inmersivo."
        ]
      },
      "les_31_dorian_aeolian_folk": {
        "tags": [
          "Modo Dórico (1–2–b3–4–5–6–b7)",
          "6ª Mayor Característica",
          "Folk Celta y Modal",
          "Bordón en D"
        ],
        "structure": "El Modo Dórico comparte 6 de las 7 notas de la escala menor natural (Eólico), sustituyendo únicamente la 6ª menor (b6) por la 6ª mayor (6). En el Oud en D, esa nota es B natural en la 2ª orden (4q), generando un contraste luminoso frente a la 3ª menor (F).",
        "temperament": "En folk europeo, rock modal y bandas sonoras todo sigue un 12-TET limpio, pero la madera de órdenes dobles sin trastes permite glissandos sutiles en la 6ª mayor y la 7ª menor cercanos a la gaita y al bouzouki. Los bordones D y A tienden un suelo continuo bajo la melodía.",
        "pitfall": "Caer por reflejo en Nahawand/Kurd tocando Bb en lugar de B natural. Solución: destaca intencionadamente el giro F → B → A al comenzar para grabar el brillo Dórico y evita cadencias tonales cerradas que rompan el ambiente modal.",
        "repertoireListenFor": [
          "Observa cómo la 6ª mayor (B natural en D) ilumina la frase principal sin perder jamás el aire ancestral del modo menor."
        ]
      },
      "les_32_lydian_mixolydian_open": {
        "tags": [
          "Modo Lidio (#4)",
          "Atmósfera Cinematográfica",
          "Mixolidio (b7)",
          "Sustentación en la Roseta"
        ],
        "structure": "El Modo Lidio (C–D–E–F#–G–A–B) elimina la gravedad descendente de la 4ª justa (F → E) y la reemplaza por la 4ª aumentada ascendente (F# → G). Por su parte, Mixolidio (C–D–E–F–G–A–Bb) rebaja la 7ª a b7, reflejando el descenso clásico de Maqam Ajam.",
        "temperament": "En música cinematográfica y fusión acústica, tocar Lidio cerca de la roseta con estética egipcia despierta armónicos aterciopelados que se funden con violonchelo, piano y texturas ambientales, resaltando el contraste entre #4 y b7.",
        "pitfall": "Dejar F# (#4) colgando sin resolver en G o E hasta desdibujar la tónica C. Solución: usa el Drone en C y apoya los cierres en la tríada C–E–G antes de flotar por F#, dejando espacio si hay otros instrumentos armónicos.",
        "repertoireListenFor": [
          "Observa el uso de intervalos abiertos de 5ª, 7ª mayor y #4 dejando que la caja del Oud cante con aire camerístico."
        ]
      },
      "les_33_power_voicings_box": {
        "tags": [
          "Acorde de Quinta (1–5)",
          "Cuartas Justas (A–d–g–c)",
          "Posición Móvil Cerrada",
          "Sordina de Risha"
        ],
        "structure": "Un Power Voicing (1–5, p. ej. D–A) omite la tercera, por lo que encaja sin fricción sobre modos mayores, menores o microtonales. En las 4 órdenes agudas afinadas por cuartas (A–d–g–c), la quinta justa se encuentra siempre un tono (4q) más arriba en la orden aguda vecina.",
        "temperament": "La quinta justa pura (razón 3:2) es la consonancia más estable tras la octava. En el mástil sin trastes, cuando los dedos 1 y 3 clavan la quinta exacta desaparece el batimiento y la tapa proyecta el doble de cuerpo junto a bajo, guitarra o percusión en 12-TET.",
        "pitfall": "Dejar caer un poco el dedo 3 en la cuerda vecina produciendo una quinta apagada y desafinada. Solución: comprueba el acorde despacio nota a nota antes de rasguear juntas ambas órdenes sin golpear con dureza.",
        "repertoireListenFor": [
          "Nota la precisión rítmica de la mano derecha alternando riffs graves con acordes abiertos de quinta y cuarta."
        ]
      },
      "les_34_pentatonics_fretless": {
        "tags": [
          "Pentatónica Menor",
          "Blues del Desierto (Sahel)",
          "Grupos de 3 Notas",
          "Sin Semitonos"
        ],
        "structure": "La Pentatónica Menor (1–b3–4–5–b7) prescinde del 2º y el 6º grado eliminando todos los semitonos. En el Oud tiende un puente directo entre el blues estadounidense y la música tuareg y saheliana (Malí y Níger), pariente histórica de laúdes africanos como el ngoni y el tidinit.",
        "temperament": "Como todos los pasos son de 1 tono (4q) o 1,5 tonos (6q), la mano izquierda fluye con soltura en frases rítmicas sin tropezar en semitonos estrechos, creando células hipnóticas que dialogan con percusión y graves.",
        "pitfall": "Subir y bajar la pentatónica en orden lineal como mero calentamiento. Solución: rompe el contorno con saltos de cuarta (D→G, F→A, G→C), acentos desplazados y pausas breves entre motivos de 3 notas.",
        "repertoireListenFor": [
          "Siente el pulso hipnótico de las frases breves en pentatónica menor sostenidas sobre graves repetitivos."
        ]
      },
      "les_35_microtonal_blue_notes": {
        "tags": [
          "Blue Note Real (3- y 7-)",
          "Zahfa en Lugar de Bend",
          "Puente Delta Blues ↔ Rast",
          "Escucha 24-TET"
        ],
        "structure": "La etnomusicología ha mostrado que la «blue note» original del canto del Delta del Misisipi y del Sahel no es ni una tercera menor ni mayor fija, sino una TERCERA NEUTRA (~350¢) — la misma altura exacta que Sikah (E-) en Maqam Rast.",
        "temperament": "En lugar de estirar lateralmente la cuerda (bend) como en una guitarra de acero, el laudista desliza el dedo longitudinalmente sobre el diapasón (Zahfa), entrando en E- (3-) desde abajo (Eb → E-) sin desafinar el par de cuerdas.",
        "pitfall": "Intentar hacer bend tirando hacia arriba o abajo de las órdenes dobles del Oud, lo que desafina el par y puede mover el puente. Solución: emplea siempre Zahfa longitudinal llegando con firmeza e intención a la altura neutra.",
        "repertoireListenFor": [
          "Atiende a los deslizamientos expresivos sobre la tercera neutra y el tritono (b5), fundiendo el alma del blues con el fraseo del Oud."
        ]
      },
      "les_36_blues_shuffle_bass": {
        "tags": [
          "Llamada y Respuesta",
          "Tritono b5 (Blue Note)",
          "Bordones Graves (D y A)",
          "Swing / Shuffle"
        ],
        "structure": "El blues acústico se articula como conversación: una frase cantada en las órdenes agudas (Call) seguida de una respuesta grave y percusiva en los bordones (Response), espejo directo del diálogo de pregunta y respuesta de un Taqsim clásico.",
        "temperament": "Frente al rock recto, el blues se balancea en subdivisión ternaria (shuffle: larga–corta). En la Risha equivale a un golpe descendente (↓) algo más amplio y un golpe ascendente (↑) más relajado, sosteniendo el swing con los bordones.",
        "pitfall": "Detenerse demasiado sobre la nota b5 (Ab en D) o endurecer el pulso perdiendo el balanceo ternario. Solución: trata el b5 como especia breve de paso entre G y A para mantener vivo el groove.",
        "repertoireListenFor": [
          "Observa cómo los graves sostienen el pulso mientras la mano izquierda juega con ligados y deslizamientos en las órdenes agudas."
        ]
      },
      "les_37_ziryab_andalusian": {
        "tags": [
          "Ziryab (Córdoba, s. IX)",
          "Cadencia Andaluza (iv–bIII–bII–I)",
          "Al-Ándalus",
          "Rumba / Tangos"
        ],
        "structure": "La Cadencia Andaluza (en D: Gm – F – Eb – D) es el puente vivo entre el Oud medieval de Al-Ándalus y la guitarra flamenca moderna. Desciende grado por grado en el bajo (G → F → Eb → D) culminando en la caída magnética de semitono bII → I.",
        "temperament": "En Al-Ándalus — y en la tradición andalusí preservada en Marruecos, Argelia y Túnez (la Nuba) — el Oud acompaña melodías corales con rasgueos rítmicos firmes y arpejos que anticipan el compás español. En diálogo con guitarra, percusión o voz, la nitidez del bajo descendente sostiene toda la tensión.",
        "pitfall": "Perder el pulso de 4/4 al cambiar de acorde en el secuenciador. Solución: practica primero solo la línea de bajo (G – F – Eb – D) sobre la Rumba Flamenca antes de llenar los acordes completos, manteniendo el compás sin fracturas.",
        "repertoireListenFor": [
          "Escucha el diálogo histórico entre el compás andaluz, la cadencia descendente y el color modal Hijaz/Frigio."
        ]
      },
      "les_38_phrygian_dom_picado": {
        "tags": [
          "Frigio Dominante (Por Medio)",
          "Picado de Risha (↓↑)",
          "Timbre Sirio Seco",
          "Escalas Descendentes"
        ],
        "structure": "Mientras el Maqam Hijaz tradicional comprime suavemente la segunda aumentada (Eb algo alto, F# algo bajo) y asciende por 6º grado neutro (B-), el Frigio Dominante flamenco trabaja en 12-TET brillante con b6 (Bb) y b7 (C), privilegiando escalas veloces y remates incisivos en el tiempo fuerte.",
        "temperament": "Para lograr un picado limpio en el Oud, sujeta la Risha corta entre los dedos, ataca cerca del puente con perfil Sirio y minimiza el recorrido de la muñeca: la economía de gesto aporta definición y velocidad en alternancia ↓↑.",
        "pitfall": "Acelerar antes de sincronizar ambas manos y apagar notas por el camino. Solución: empieza a 76 BPM con claridad cristalina en cada ataque y sube gradualmente hasta 108 BPM solo cuando la alternancia ↓↑ fluya sin esfuerzo.",
        "repertoireListenFor": [
          "Observa el ataque incisivo junto al puente y las frases cortas que estallan en corridas descendentes hacia la tónica."
        ]
      },
      "les_39_rebetiko_tsifteteli": {
        "tags": [
          "Rebetiko y Smyrneika",
          "Dromoi (Hitzaz / Ousak)",
          "Tsifteteli (8/4)",
          "Afinación Turco-Griega (D–a)"
        ],
        "structure": "Los «Dromoi» (caminos) del Rebetiko griego son parientes directos de los Maqamat árabes y Makamlar otomanos: Hitzaz (Hijaz), Ousak (Bayati/Uşşak), Sabah (Saba), Rast y Houzam. En la tradición de Esmirna (Smyrneika), el Outi abre la pieza con un Taximi improvisado antes del Tsifteteli (8/4).",
        "temperament": "El ciclo Tsifteteli (en 8/4: DUM · · TAK · · TAK · DUM · DUM · TAK · · ·) tiene un balanceo amplio y sensual. Los dos DUM de la segunda mitad impulsan frases cantadas con mordentes breves y pausas expresivas.",
        "pitfall": "Saturar el 8/4 con notas ininterrumpidas sin respetar sus huecos largos. Solución: deja aire tras el primer DUM y entra respondiendo a los dos TAK sincopados para que el ritmo respire.",
        "repertoireListenFor": [
          "Disfruta el diálogo entre la afinación brillante (D–a), los trémolos breves y el vaivén inconfundible del Tsifteteli."
        ]
      },
      "les_40_modal_jazz_dorian": {
        "tags": [
          "Jazz Modal",
          "Centro Modal Dórico",
          "Cuartas y 6ª Mayor",
          "Espacio y Silencio"
        ],
        "structure": "En el Jazz modal, una única escala o modo sostiene varios compases o toda una sección (como D Dórico en «So What»). La armonía elude cadencias tonales previsibles y favorece líneas construidas con cuartas justas y sextas mayores.",
        "temperament": "En contextos de Jazz modal, el Oud aporta una identidad híbrida singular: puede entonar un 12-TET cristalino junto a piano y contrabajo, o insinuar microinflexiones de cuarto de tono cuando dialoga con el Maqam mediante motivos rítmicos y silencios.",
        "pitfall": "Recargar el solo con cromatismos automáticos que desdibujan el centro Dórico. Solución: apóyate en las 7 notas del modo y renueva el interés mediante ritmo, articulación e intervalos abiertos.",
        "repertoireListenFor": [
          "Observa cómo secciones largas sobre una misma tónica cobran vida gracias al ritmo, el timbre y la respiración."
        ]
      },
      "les_41_seventh_chords_arpeggios": {
        "tags": [
          "Tétradas (Maj7 · m7 · 7)",
          "Notas Guía (3ª y 7ª)",
          "Arpegio Legato",
          "Color Armónico"
        ],
        "structure": "Mientras las tríadas reúnen 3 notas, las tétradas suman la 7ª (mayor en Maj7, menor en m7 y en Dominante 7). La 3ª y la 7ª actúan como notas guía: basta oír su enlace para identificar al instante la función armónica.",
        "temperament": "Al arpegiar tétradas en un mástil sin trastes, tanto la 7ª mayor (11 semitonos) como la 7ª menor (10 semitonos) exigen escucha fina respecto a la tónica; el arpegio legato deja brillar ambas notas guía con nitidez.",
        "pitfall": "Arpegiar con demasiada prisa sin dejar que las notas se superpongan en resonancia. Solución: baja el tempo y mantén los dedos apoyados sobre las cuerdas mientras suenan para asegurar afinación y sostén.",
        "repertoireListenFor": [
          "Escucha cómo los arpegios encadenados generan transparencia armónica sin volver pesada la textura."
        ]
      },
      "les_42_contemporary_oud_trio": {
        "tags": [
          "Trío de Oud",
          "Menor Melódica",
          "Diálogo Camerístico",
          "Dinámica y Timbre"
        ],
        "structure": "La escala Menor Melódica (1–2–b3–4–5–6–7) enlaza una base menor con un ascenso luminoso de 6ª y 7ª mayores, tendiendo un puente natural entre el Jazz contemporáneo, la música de cámara moderna y el fraseo modal.",
        "temperament": "En formación de trío junto a bajo y percusión, el Oud puede desplegar toda su paleta dinámica — alternando un toque aterciopelado junto a la roseta, contrapuntos ligeros y silencios elocuentes cuando conversan los demás instrumentos.",
        "pitfall": "Mantener siempre el mismo volumen medio formando una pared sonora plana. Solución: contrasta deliberadamente frases susurradas con culminaciones cantadas y proyectadas.",
        "repertoireListenFor": [
          "Repara en la escucha mutua del grupo y en la elegancia con que cada frase se abre y se cierra."
        ]
      },
      "les_43_nordestino_lydian_b7_baiao": {
        "tags": [
          "Modo Nordestino (Lidio b7)",
          "Baião y Zabumba (2/4)",
          "Rabeca y Viola",
          "Swing Brasileño"
        ],
        "structure": "El modo Lidio b7 (1–2–3–#4–5–6–b7) reúne la #4 brillante de la escala acústica nordestina con la b7 mixolidia. En el Oud suena sorprendentemente orgánico tanto en el Baião y el forró como en diálogos con modos orientales.",
        "temperament": "El ritmo de Baião / Zabumba (2/4) pide elasticidad y precisión: los graves marcan el pulso mientras los acentos internos impulsan la melodía con una Risha ágil y ligera que preserva el balanceo idiomático.",
        "pitfall": "Tocar la melodía con rigidez métrica sobre un ritmo que vive del balanceo. Solución: canta primero el vaivén del Baião y subraya los encuentros con los golpes graves de la zabumba.",
        "repertoireListenFor": [
          "Siente el balanceo característico del 2/4 nordestino y el destello inconfundible de la #4 y la b7 en la melodía."
        ]
      },
      "les_44_choro_bass_counterpoint": {
        "tags": [
          "Choro Brasileño",
          "Baixarias en Bordones",
          "Articulación en Corcheas",
          "Diapasón Completo"
        ],
        "structure": "El Choro se sostiene sobre líneas melódicas ágiles, contrapunto en los graves (baixarias) y gran movilidad entre registros. En el Oud, combinar las órdenes graves con todo el diapasón permite unir bajos cantantes con respuestas agudas.",
        "temperament": "En pasajes veloces de Choro, la colocación exacta del dedo en el mástil sin trastes y la sincronía limpia entre Risha y mano izquierda mantienen las corcheas transparentes y bien afinadas.",
        "pitfall": "Perder precisión de afinación al saltar rápido de las órdenes graves a las agudas. Solución: estudia frases cortas a tempo lento verificando cada nota antes de acelerar.",
        "repertoireListenFor": [
          "Observa cómo las líneas graves caminan con voluntad melódica propia en lugar de limitarse a marcar acordes."
        ]
      },
      "les_45_bossa_nova_open_harmony": {
        "tags": [
          "Bossa Nova",
          "Acordes Maj7 y m7",
          "Dinámica Contenida",
          "Toque en la Roseta"
        ],
        "structure": "La Bossa Nova entrelaza melodías serenas con acordes ricos en séptimas y tensión sutil. En el Oud, arpejos abiertos y economía de notas realzan el timbre cálido de la madera.",
        "temperament": "Una afinación 12-TET limpia permite que las séptimas mayores y menores resuenen sin batimientos sobre la tónica; pulsar suavemente junto a la roseta protege la levedad del pulso.",
        "pitfall": "Tocar demasiado fuerte o deprisa con la Risha, destruyendo la intimidad de la Bossa Nova. Solución: modera la dinámica, suelta el pulso y deja que las cuerdas respiren.",
        "repertoireListenFor": [
          "Nota la sobriedad rítmica, el equilibrio entre bajo y armonía y la naturalidad de la pulsación."
        ]
      },
      "les_46_oud_to_renaissance_lute": {
        "tags": [
          "Oud → Laúd",
          "Contrapunto a 2 Voces",
          "Pulso Ternario (3/4)",
          "Independencia de Voces"
        ],
        "structure": "El contrapunto a dos voces combina un bajo estable con una línea superior más móvil. En el Oud, esta escritura conecta directamente con el parentesco histórico entre el Oud árabe y el laúd renacentista europeo.",
        "temperament": "Hacer audibles dos planos simultáneos en el Oud exige control de timbre y duración: diferenciar el peso sostenido del bajo frente a la agilidad de la voz aguda deja ambas líneas nítidas.",
        "pitfall": "Dejar que la voz aguda tape al bajo o apagar el bajo antes de tiempo. Solución: apoya el bajo en el tiempo 1 dejándolo vibrar mientras articulas con ligereza los pulsos siguientes.",
        "repertoireListenFor": [
          "Observa cómo dos líneas independientes se entrelazan conservando claridad melódica en ambos planos."
        ]
      },
      "les_47_polyphonic_preludes": {
        "tags": [
          "Preludios Polifónicos",
          "Arpegios Superpuestos",
          "Sustentación",
          "Precisión sin Trastes"
        ],
        "structure": "Los preludios arpegiados cultivan fluidez armónica y dominio de la mano derecha al desplegar acordes (como Sus4 y Maj7) en líneas continuas ascendentes y descendentes.",
        "temperament": "La resonancia abierta del Oud hace que varias notas del mismo arpegio convivan en el aire: dejar puestos los dedos de la mano izquierda mientras las cuerdas vibran produce el efecto polifónico típico del laúd y el Oud solista.",
        "pitfall": "Acelerar el arpegio perdiendo la igualdad rítmica o levantar demasiado pronto los dedos cortando la resonancia. Solución: sostén un pulso uniforme y conserva la mano armada sobre cada acorde.",
        "repertoireListenFor": [
          "Escucha cómo el arpegio dibuja el fondo armónico mientras las notas más agudas sugieren una línea cantada."
        ]
      },
      "les_48_universal_oud_synthesis": {
        "tags": [
          "Síntesis de las 48 Lecciones",
          "Maqam + Groove + Mundo",
          "Escenario Zen",
          "Voz Propia en el Oud"
        ],
        "structure": "La lección 48 reúne todo lo construido hasta aquí: Maqamat árabes y sus Ajnas, modulación por el Ghammaz, ciclos rítmicos diversos, armonía abierta y la libertad microtonal del mástil sin trastes.",
        "temperament": "Sea cual sea el lenguaje elegido — árabe clásico, blues, mediterráneo, jazz o brasileño — el corazón del Oud sigue siendo escuchar con atención, afinar con intención y frasear con alma.",
        "pitfall": "Suponer que existe una única receta rígida fuera de la tradición estricta o mezclar recursos sin rumbo. Solución: domina las raíces y deja que cada cambio de color, ritmo o posición responda a una intención musical clara.",
        "repertoireListenFor": [
          "Observa cómo grandes maestros transitan entre rigor técnico, escucha atenta y libertad creativa sin perder jamás su identidad."
        ]
      },
      "les_49_timbre_textural_role_by_style": {
        "tags": [
          "Heterofonía vs. Ensamble",
          "Espacio Armónico",
          "Bordones y Articulación",
          "Dinámica Multiestilo"
        ],
        "structure": "En las tradiciones de Oriente Medio, la heterofonía permite que varias voces ornamenten la misma línea con libertad microtonal. Cuando el Oud se suma a jazz, folk o música brasileña junto a piano, guitarra o bajo, definir su papel textural — melodía principal, contrapunto ligero, bordón o acorde abierto — evita solapamientos y realza la madera.",
        "temperament": "La acústica del Oud combina ataque percusivo de Risha con resonancia continua de la caja. En arreglos densos, acercar el ataque al puente mejora la definición; en espacios abiertos o íntimos, pulsar junto a la roseta amplía el cuerpo grave y el legato.",
        "pitfall": "Competir en volumen o saturar cada compás sobre un acompañamiento ya completo. Solución: escucha al grupo y emplea silencios, notas largas o bordones puntuales para dar aire.",
        "repertoireListenFor": [
          "Observa cómo el Oud alterna protagonismo melódico con escucha atenta y apoyo discreto mientras otros solistas hablan."
        ]
      },
      "les_50_microtones_vs_tempered_contexts": {
        "tags": [
          "24-TET y Matices Tradicionales",
          "Diálogo con 12-TET",
          "Intención Microtonal",
          "Resolución Clara"
        ],
        "structure": "El mástil sin trastes permite moverse entre grados neutros (2-, 3-) y alturas temperadas de 12-TET. En estilos temperados, la claridad armónica depende de distinguir cuándo la microtonalidad aporta color expresivo intencional y cuándo la afinación temperada sostiene mejor al conjunto.",
        "temperament": "En contextos de fusión, el oído es el puente entre sistemas: las notas de reposo o cadencia deben afirmarse con precisión, mientras las inflexiones microtonales cobran sentido al contrastar con puntos de apoyo estables.",
        "pitfall": "Dejar que los grados neutros oscilen sin referencia contra la tónica o la armonía. Solución: canta mentalmente la altura objetivo antes de apoyar el dedo en el diapasón.",
        "repertoireListenFor": [
          "Observa cómo la intención de afinación permanece cristalina incluso al cruzar fronteras entre tradiciones modales y armonía moderna."
        ]
      },
      "les_51_bridging_maqam_and_world_grooves": {
        "tags": [
          "Sayr y Qafla en Nuevos Estilos",
          "Ciclos Rítmicos Globales",
          "Identidad del Oud",
          "Improvisación Consciente"
        ],
        "structure": "Integrar el Oud en múltiples géneros no implica renunciar a su gramática: el desarrollo gradual de un motivo (como el Sayr), el juego de gravedades y el cierre intencional (Qafla) enriquecen desde ritmos mediterráneos y brasileños hasta grooves contemporáneos.",
        "temperament": "La voz propia del Oud nace de la suma de postura, ángulo de la Risha, elección entre cuerdas al aire y pisadas y escucha del decaimiento natural; conservar esos cimientos mantiene vivo al instrumento en cualquier estilo.",
        "pitfall": "Imitar clichés superficiales de guitarra o bajo renunciando a la respiración del Oud. Solución: absorbe el ritmo y la armonía del género, pero frasea y respira como Oud.",
        "repertoireListenFor": [
          "Nota cómo cada intérprete conserva su sello sonoro propio al transitar por distintos tempos, armonías y formaciones."
        ]
      },
      "les_52_suznak_hijaz_kar_mirror": {
        "tags": [
          "Maqam Suznak",
          "Hijaz Kar",
          "Jins Rast + Hijaz",
          "Comparador Diff"
        ],
        "structure": "Suznak combina Jins Rast (C–D–E-–F–G) en el piso inferior con Jins Hijaz (G–Ab–B–C) a partir de la 5ª (Ghammaz). Hijaz Kar espeja Jins Hijaz en ambos registros (C–Db–E–F y G–Ab–B–C).",
        "temperament": "En Suznak, el 3- (E-) mantiene la afinación microtonal de Rast (-8¢), mientras b6 (Ab) tira suavemente hacia abajo (-10¢) y la sensible 7 (B) sube (+8¢) para suavizar la segunda aumentada.",
        "pitfall": "Tocar Suznak como si fuera Hijaz Kar desde el primer compás, borrando la serenidad inicial del pentacordio Rast antes de desplegar el Hijaz superior.",
        "repertoireListenFor": [
          "La entrada serena en Rast y el súbito destello dramático al cruzar el Ghammaz G.",
          "La simetría de los dos saltos Hijaz (Db–E y Ab–B) resonando entre grave y agudo."
        ]
      },
      "les_53_bayati_shuri_nahawand_murassah": {
        "tags": [
          "Bayati Shuri",
          "Nahawand Murassah",
          "5ª Disminuida (b5)",
          "Jins + Jins"
        ],
        "structure": "Bayati Shuri enlaza Jins Bayati (D–E-–F–G) con Jins Hijaz sobre la 4ª justa (G–Ab–B–C). Nahawand Murassah aplica la misma arquitectura sobre una base menor (C–D–Eb–F + F–Gb–A–Bb).",
        "temperament": "En la 2ª neutra de Bayati (E-, -12¢) evita caer hasta Eb (Kurd); en el Jins Hijaz superior, comprime ligeramente b5 (-10¢) para intensificar su atracción hacia el 4º grado.",
        "pitfall": "Reposar demasiado sobre la 5ª disminuida (b5) como si fuera estable en vez de resolverla sobre el Ghammaz (4º grado).",
        "repertoireListenFor": [
          "El contraste emotivo entre la ternura de D–E-–F y el estallido G–Ab–B.",
          "El color «engastado en joyas» de Gb–A sobre el tetracordio menor."
        ]
      },
      "les_54_athar_kurd_jiharkah_saba_zamzam": {
        "tags": [
          "Athar Kurd",
          "Jiharkah",
          "Saba Zamzam",
          "12-TET vs 24-TET"
        ],
        "structure": "Athar Kurd (1–b2–b3–#4–5–b6–7–8) y Saba Zamzam (1–b2–b3–b4–5–b6–b7–8) operan en 12-TET con fraseo árabe; Jiharkah (F) une una base mayor con 7- (E-) ascendente.",
        "temperament": "Aun sin cuartos de tono en la base, Athar Kurd gana intensidad elevando sutilmente #4 y 7 como sensibles, mientras Jiharkah aplica el matiz de -8¢ en el 7º grado neutro.",
        "pitfall": "Tocar Saba Zamzam como un frigio común sin destacar la cuarta disminuida (b4 = Gb) ni el Ghammaz en la tercera menor (F).",
        "repertoireListenFor": [
          "El dramatismo moderno del salto b3–#4–5 típico del repertorio cinematográfico de El Cairo.",
          "La luminosidad de Fa mayor suavizada por el 7- microtonal al ascender."
        ]
      },
      "les_55_baghdad_jurjina_10_8": {
        "tags": [
          "Iqa' Jurjina",
          "10/8",
          "Escuela de Bagdad",
          "Espacio y Silencio"
        ],
        "structure": "Jurjina divide 10 corcheas en pulsos asimétricos (D·T D·T ·T··), muy habitual en canciones iraquíes, pesrevs y solos modernos de Oud.",
        "temperament": "En Maqam Bayati sobre Jurjina, respira en la 2ª neutra (2-) durante los tiempos 8–10 dejando que la madera llene las pausas finales del ciclo.",
        "pitfall": "Apresurar los dos últimos tiempos de silencio (9 y 10), recortando el ciclo a un 8/8 por inercia binaria.",
        "repertoireListenFor": [
          "La economía de notas y la precisión quirúrgica de la mano derecha sobre el vaivén del 10/8."
        ]
      },
      "les_56_istanbul_aqsaq_9_8_53tet": {
        "tags": [
          "53-TET Otomano",
          "Comas (22,64¢)",
          "Iqa' Aqsaq (9/8)",
          "Segâh"
        ],
        "structure": "La teoría otomana divide la octava en 53 comas (22,64¢ cada una): un tono equivale a 9 comas (~204¢), el semitono bakiye a 4 comas (~91¢) y Segâh (3-) a 17 comas (~385¢). Aqsaq agrupa 9/8 como 2+2+2+3.",
        "temperament": "Alternar 24-TET Árabe ↔ 53-TET Otomano en Lab Modal muestra al instante por qué el Rast de Estambul suena más brillante en la tercera que el de El Cairo o Alepo.",
        "pitfall": "Subir el dedo para el Segâh turco pero olvidar que el último grupo de Aqsaq (tiempos 7–8–9) dura 3 corcheas y no 2.",
        "repertoireListenFor": [
          "La afinación alta y cristalina del Segâh y el balanceo 2+2+2+3 del Aksak."
        ]
      },
      "les_57_cairo_masmudi_kabir_zalzal": {
        "tags": [
          "Masmudi Kabir (8/4)",
          "Wahda (4/4)",
          "Entonación Zalzal (11/9)",
          "Tarab"
        ],
        "structure": "Masmudi Kabir extiende el compás a 8/4 (16 subdivisiones) con dos Dums solemnes al abrir, ofreciendo amplio horizonte a frases vocales e instrumentales de largo aliento.",
        "temperament": "En el perfil Justo / Zalzal (Al-Farabi, s. X), la 5ª justa sube +2¢ (3/2 = 702¢), la 4ª baja -2¢ (4/3 = 498¢) y la tercera neutra se asienta en 11/9 (347,4¢), reduciendo batimientos contra el Drone.",
        "pitfall": "Perder la cuenta interna en mitad de los 16 pulsos de Masmudi Kabir y adelantar la entrada del primer Dum.",
        "repertoireListenFor": [
          "La majestuosidad de los dos Dums abiertos sosteniendo frases pausadas y ornamentadas."
        ]
      },
      "les_58_persian_dastgah_shur_koron": {
        "tags": [
          "Dastgah Shur",
          "Barbat Persa",
          "Koron (2-)",
          "Gusheh"
        ],
        "structure": "Dastgah Shur se articula sobre 1–2-–b3–4–5–b6–b7–8, compartiendo el tetracordio inferior con Maqam Bayati pero desarrollándose en células tradicionales (Radif / Gusheh) alrededor de la nota testigo (Shahed).",
        "temperament": "El koron persa sitúa el 2º grado entre 130¢ y 150¢ (cercano al 2- de Bayati); mantén pura la 4ª justa y permite leve flexibilidad descendente en b6.",
        "pitfall": "Recorrer la escala de arriba abajo en línea recta en lugar de tejer células breves de 3–4 notas que regresan siempre al Qarar.",
        "repertoireListenFor": [
          "El ataque suave de la Risha persa y los retornos meditativos sobre el 2º grado koron."
        ]
      },
      "les_59_maghreb_gnawa_chaabi_6_8": {
        "tags": [
          "Magreb",
          "Chaabi / Gnawa (6/8)",
          "Pentatónica en Bordones",
          "Polirritmia"
        ],
        "structure": "El groove Chaabi/Gnawa (6/8) sostiene ostinatos pentatónicos (1–b3–4–5–b7) en los bordones graves del Oud, evocando el Guembri norteafricano con respuestas percusivas en el registro medio.",
        "temperament": "Afinación 12-TET limpia en las pentatónicas, con ataque firme cerca del puente para definir los graves sobre el pulso 6/8.",
        "pitfall": "Dejar que los bordones graves se mezclen unos con otros: apaga sutilmente con la mano izquierda entre los ataques del riff.",
        "repertoireListenFor": [
          "La fusión del Oud marroquí con ostinatos hipnóticos en 6/8."
        ]
      },
      "les_60_indian_raga_bhairav_drone_meend": {
        "tags": [
          "Raga Bhairav",
          "Dastgah Chahargah",
          "Drone / Alap",
          "Meend / Zahfa"
        ],
        "structure": "Raga Bhairav (Sa–re–Ga–Ma–Pa–dha–Ni–Sa = 1–b2–3–4–5–b6–7–8) contrasta la gravedad de b2/b6 con la claridad de 3/7 en un Alap libre sobre Drone.",
        "temperament": "Prueba el perfil Justo / Zalzal en Lab Modal: la quinta pura (3/2) y la cuarta pura (4/3) se funden casi sin batimiento con el Drone en C.",
        "pitfall": "Tocar con prisa y sin deslizamientos (Zahfa): en Raga Bhairav la unión fluida sobre la misma cuerda vale más que la velocidad.",
        "repertoireListenFor": [
          "La oscilación paciente (Andolan) en b2 y b6 sostenida sobre el Drone continuo."
        ]
      },
      "les_61_dulab_loop_risha_mastery": {
        "tags": [
          "Estudio de Dulab",
          "Risha (↓/↑)",
          "Bucle Progresivo",
          "Repertorio Clásico"
        ],
        "structure": "Los 6 Dulabs clásicos de la app (Rast, Bayati, Hijaz, Nahawand, Kurd y Huzam) condensan la firma de cada Maqam en 10–12 pasos con indicación exacta de Risha (↓ Sadda / ↑ Radda).",
        "temperament": "Cada Dulab hereda automáticamente el Diapasón A4 activo y las desviaciones microtonales (24-TET, 53-TET o .scl) del Maqam seleccionado.",
        "pitfall": "Subir la velocidad a 1.0× antes de interiorizar las flechas ↑ (Radda) en los contratiempos de medio pulso (½).",
        "repertoireListenFor": [
          "La precisión al unísono del conjunto abriendo el Maqam antes de la entrada del solista."
        ]
      },
      "les_62_motif_recorder_melograph_xray": {
        "tags": [
          "Grabador de Motivos",
          "Melógrafo (CSV/JSON)",
          "Entrenador Auditivo",
          "Autoevaluación"
        ],
        "structure": "Ciclo cerrado de práctica deliberada: 1) graba una frase en el mástil (#mot=...), 2) practícala en bucle sobre el Iqa', 3) registra tu ejecución en Rayos-X (Melógrafo) y 4) valida terceras y Ajnas tocando tu Oud en el Entrenador Auditivo.",
        "temperament": "Compara tu desviación media absoluta (|¢|) entre sesiones exportando el CSV del Melógrafo; bajar de 12¢ en grados microtonales indica excelente dominio de mano izquierda.",
        "pitfall": "Dejar el audio sintetizado demasiado alto en la sala durante la detección por micrófono: usa auriculares o línea DI para una lectura limpia.",
        "repertoireListenFor": [
          "La estabilidad de las notas pilar (Qarar y Ghammaz) frente a la expresividad del b2."
        ]
      },
      "les_63_daw_midi_24tet_scala_workflow": {
        "tags": [
          "MIDI 24-TET (.mid)",
          "Pitch Bend 14-bit",
          "Scala (.scl)",
          "Producción DAW"
        ],
        "structure": "El exportador SMF genera archivos .mid Tipo 0 con mensaje RPN 0,0 (±2 semitonos) y eventos de Pitch Bend antes de cada nota microtonal, permitiendo arreglar cuerdas, pianos o sintetizadores en 24-TET y 53-TET.",
        "temperament": "Cualquier archivo Scala (.scl) importado en Lab Modal se traduce en desviaciones exactas en cents válidas tanto para el sintetizador interno como para los archivos .mid exportados.",
        "pitfall": "Cargar un .mid microtonal en un instrumento virtual configurado a ±12 semitonos en vez de ±2: ajústalo a ±2 para conservar la afinación exacta.",
        "repertoireListenFor": [
          "Cómo el fraseo microtonal del Oud dialoga con naturalidad en arreglos modernos y producción de estudio."
        ]
      }
    }
  },
  "fr": {
    "modules": {
      "mod_foundation": {
        "title": "1. Fondations & 12-TET",
        "subtitle": "Maîtrisez les chœurs à vide, la 1re Position et les modes 12-TET avant d'aborder les quarts de ton."
      },
      "mod_ajnas": {
        "title": "2. L'Univers des Ajnas",
        "subtitle": "Cessez de mémoriser de longues gammes : pensez en blocs de 3 à 5 notes et accordez vos premiers quarts de ton."
      },
      "mod_sayr_rhythm": {
        "title": "3. Phrasé (Sayr) & Rythme",
        "subtitle": "Transformez les gammes en musique : reliez les Ajnas, suivez le parcours (Sayr) et calez-vous dans l'Iqa'."
      },
      "mod_mobility_mod": {
        "title": "4. Mobilité & Modulation",
        "subtitle": "Dépassez la 1re Position grâce aux unissons et pivots, et modulez les couleurs par le Ghammaz."
      },
      "mod_technique_textures": {
        "title": "5. Technique, Ornements & Texture",
        "subtitle": "Développez le bariolage, les glissandos microtonaux (zahfa) et la sensibilité de timbre selon les écoles."
      },
      "mod_expressive_maqamat": {
        "title": "6. Maqamat Expressifs & Rythmes Composés",
        "subtitle": "Explorez des modes très expressifs comme Saba et Huzam sur des cycles rythmiques composés."
      },
      "mod_harmony_voicings": {
        "title": "7. Harmonie Modale & Voicings",
        "subtitle": "Explorez les voicings ouverts, triades neutres et cadences modales tout en préservant la clarté du Oud."
      },
      "mod_upper_register_transposition": {
        "title": "8. Registre Aigu (Jawab) & Transposition",
        "subtitle": "Gagnez en assurance sur la table (3e Position), explorez Nikriz et transposez (taswir) avec netteté."
      },
      "mod_regional_schools": {
        "title": "9. Écoles Régionales & Accordages",
        "subtitle": "Explorez l'accordage, le timbre et l'esthétique des traditions du Caire, d'Istanbul et de Bagdad."
      },
      "mod_taqsim_mastery": {
        "title": "10. Architecture du Taqsim & Maîtrise",
        "subtitle": "Façonnez des improvisations complètes avec arc dramatique, modulations enchaînées et écoute active."
      },
      "mod_world_western_modes": {
        "title": "11. Modes Occidentaux, Folk & Rock Modal",
        "subtitle": "Jouez le Oud dans les modes diatoniques, bourdons ouverts et voicings clairs sans perdre sa voix."
      },
      "mod_world_blues_pentatonics": {
        "title": "12. Blues, Pentatoniques & Blue Notes",
        "subtitle": "Reliez le Oud aux gammes pentatoniques, blue notes neutres et grooves en appel-réponse."
      },
      "mod_world_mediterranean_flamenco": {
        "title": "13. Méditerranée, Andalousie & Flamenco",
        "subtitle": "Explorez les cadences descendantes, l'articulation vive et les rythmes de Méditerranée orientale."
      },
      "mod_world_modal_jazz": {
        "title": "14. Jazz Modal & Trio de Oud Contemporain",
        "subtitle": "Interaction modale, arpèges de septième et écoute d'ensemble dans un cadre contemporain."
      },
      "mod_world_brazilian_music": {
        "title": "15. Musique Brésilienne au Oud : Nordeste, Choro & Bossa",
        "subtitle": "Intégrez le Oud aux rythmes, modes et lignes harmoniques du Brésil avec aisance idiomatique."
      },
      "mod_world_lute_synthesis": {
        "title": "16. Musique Ancienne (Luth) & Synthèse Globale",
        "subtitle": "Reliez le Oud au contrepoint, aux préludes arpégés et à une synthèse créative inter-traditions."
      },
      "mod_world_stylistic_integration": {
        "title": "17. Intégration Stylistique & Son Multi-Styles",
        "subtitle": "Adaptez timbre, microtonalité, bourdons et texture pour que le Oud s'intègre sans perdre son âme."
      },
      "mod_mastery_compound_maqamat": {
        "title": "Ch. 18 · Maqamat Composés & Familles Croisées",
        "subtitle": "Croisez des Ajnas de familles distinctes (Rast + Hijaz, Bayati + Hijaz, Nahawand + b5) via le Labo Modal."
      },
      "mod_mastery_odd_meters_tuning": {
        "title": "Ch. 19 · Mesures Impaires & Intonations Historiques (53-TET)",
        "subtitle": "Maîtrisez les cycles asymétriques (Jurjina 10/8, Aqsaq 9/8, Masmudi 8/4) avec 53-TET ottoman et Zalzal (11/9)."
      },
      "mod_world_silk_road_maghreb": {
        "title": "Ch. 20 · Route de la Soie, Maghreb & Inde",
        "subtitle": "Reliez le Oud aux traditions sœurs : Barbat persan (Dastgah Shur), grooves 6/8 (Chaabi/Gnawa) et Raga Bhairav."
      },
      "mod_world_studio_repertoire": {
        "title": "Ch. 21 · Studio : Dulab, Mélographe & Flux DAW",
        "subtitle": "Transformez l'app en laboratoire complet : boucles Dulab avec Risha (↓/↑), Enregistreur, Rayons-X et MIDI 24-TET."
      }
    },
    "lessons": {
      "les_01_open_first_pos": {
        "title": "Chœurs à Vide & 1re Position",
        "summary": "Le manche du Oud est sans frettes, mais ses 6 chœurs suivent une logique simple de quartes justes (C–F–A–d–g–c) avec une unique tierce majeure entre F et A.",
        "task": "Appliquez le scénario et jouez d'abord les notes indiquées doigt 0 (à vide) près du sillet (ANF). Montez ensuite note par note avec les doigts 1, 2 et 3 en 1re Position.",
        "earTip": "Gardez le pouce derrière le manche aligné sur le repère ▲ Pouce (3q) et appuyez-vous sur la résonance des chœurs à vide pour vérifier la justesse."
      },
      "les_02_ajam_major": {
        "title": "Maqam Ajam (Le Mode Majeur Arabe)",
        "summary": "Le Maqam Ajam correspond à la gamme majeure occidentale (12-TET). Il permet de calibrer tons et demi-tons avant d'aborder les quarts de ton.",
        "task": "Jouez la gamme entière en 1re Position en repérant les gemmes Rubis (Qarar / Tonique C) et Ambre (Ghammaz / Dominante G). Cliquez sur la portée pour confirmer chaque hauteur sur le manche.",
        "earTip": "Cliquez sur ▶ dans la capsule « I · 1re Pos » pour entendre toute l'étendue jouable sans déplacer la main gauche."
      },
      "les_03_nahawand_kurd": {
        "title": "Maqam Nahawand & Univers Mineur",
        "summary": "Nahawand (mineur harmonique/naturel) et Kurd (phrygien) forment les deux piliers mineurs en 12-TET. Dans Nahawand, le 7e degré monte avec la sensible (7) et redescend naturel (b7).",
        "task": "Travaillez les degrés 1 – 2 – b3 – 4 – 5 en C en 1re Position. Ouvrez ensuite « Modalité » dans la barre principale et alternez ↑ Montée et ↓ Descente pour percevoir le passage de B à Bb.",
        "earTip": "Astuce : une fois Nahawand en C maîtrisé, essayez Maqam Kurd en D — tous deux n'utilisent que des repères de demi-tons (12-TET)."
      },
      "les_04_what_is_jins": {
        "title": "Qu'est-ce qu'un Jins ? (Penser en Blocs)",
        "summary": "Dans la musique arabe, tout Maqam naît de l'assemblage de deux blocs ou plus appelés Ajnas (pluriel de Jins). Maîtriser un Jins de 4 ou 5 notes ouvre des dizaines de Maqamat.",
        "task": "Observez le Jins Nahawand (1 – 2 – b3 – 4 – 5) isolé sur la touche. Au lieu de parcourir l'octave entière, improvisez de courtes phrases sur ces 5 notes en résolvant sur 1 (Rubis) ou 5 (Ambre).",
        "earTip": "Chantez chaque degré en jouant : ressentir la gravité du bloc rend l'improvisation immédiatement plus claire."
      },
      "les_05_jins_rast": {
        "title": "Jins Rast — La Tierce Neutre (3-)",
        "summary": "Bienvenue dans le système 24-TET. L'étoile prune (۞) repère le degré 3- (E-, Sikah) : une hauteur située exactement entre Eb (mineur) et E bécarre (majeur).",
        "task": "Activez le bourdon (Drone) en C et alternez lentement entre D (3e chœur à vide), E- (étoile sur le 3e chœur, repère 3q) et F. Observez le demi-bémol sur la portée.",
        "earTip": "Si la note sonne triste comme un mineur, avancez le doigt 1 de quelques millimètres ; si elle paraît trop majeure, reculez légèrement."
      },
      "les_06_jins_bayati": {
        "title": "Jins Bayati — La Seconde Neutre (2-)",
        "summary": "Le Jins le plus célèbre de la musique arabe emploie la même note microtonale E-, mais cette fois comme 2e degré neutre (2-) au-dessus de la tonique D (Dukah), offrant un lyrisme intime.",
        "task": "Ancrez le 3e chœur à vide (D) comme tonique et jouez la cellule 1 – 2- – b3 – 4 (D – E- – F – G) avec les doigts 0 – 1 – 2 – 0 (2e chœur à vide).",
        "earTip": "Avec le Drone en D activé, posez-vous sur F (b3) puis redescendez vers D en effleurant sans hâte le E- (2-)."
      },
      "les_07_maqam_rast": {
        "title": "Maqam Rast — Montée, Descente & Sayr",
        "summary": "Un Maqam n'est pas une simple gamme mais un parcours mélodique (Sayr). Rast monte avec le 7e degré neutre (B-) et redescend en le remplaçant par le 7e degré mineur (Bb).",
        "task": "Suivez les flèches numérotées ①→②→③ sur la touche (phrase 1. Istihlal). Cliquez sur « ▶ Écouter l'exemple » pour suivre la phrase note à note sur la portée et le manche.",
        "earTip": "Explorez les 3 étapes du Sayr : 1. Istihlal (ouverture), 2. Ghammaz (sommet sur le 5e degré) et 3. Qafla (descente conclusive)."
      },
      "les_08_maqam_hijaz": {
        "title": "Maqam Hijaz — Le Saut b2–3",
        "summary": "Le Maqam Hijaz en D se distingue par la seconde augmentée entre Eb (b2) et F# (3). Dans la tradition classique, Eb sonne un peu plus haut et F# légèrement plus bas qu'au piano.",
        "task": "Avec les doigtés affichés, travaillez l'écart entre le doigt 1 (Eb à 2q) et le doigt 3 (F# à 8q) sur le 3e chœur (d), en prenant appui sur le 4e degré G (Ghammaz).",
        "earTip": "Ne crispez pas le poignet : détendez le pouce et utilisez le doigt 3 plutôt que le 2 pour atteindre F# avec assurance."
      },
      "les_09_sayr_maqsum": {
        "title": "Qafla sur Iqa' Maqsum (4/4)",
        "summary": "L'Iqa' Maqsum (D–T · T D · T ·) est le cycle rythmique fondamental du répertoire arabe. Travailler les cadences (Qafla) sur ce cycle ancre le sens du temps fort.",
        "task": "Lancez le rythme Maqsum à 86 BPM et jouez la phrase 3. Qafla du Maqam Bayati en faisant atterrir la note finale D (Qarar) exactement sur le premier DUM.",
        "earTip": "Attaquez vers le bas à la Risha sur les temps graves (DUM) et alternez dans les traits rapides."
      },
      "les_10_unison_bridges": {
        "title": "Ponts d'Unisson (=1er, =2e, =3e)",
        "summary": "Une même hauteur peut être jouée à vide sur un chœur ou doigtée sur le chœur voisin plus grave. Ces unissons servent à vérifier l'accord et à nuancer le timbre.",
        "task": "Sur le manche complet, cliquez sur les microcapsules « =1re », « =2e » ou « =3e » au-dessus des gemmes pour entendre l'unisson et voir l'arc de liaison.",
        "earTip": "Jouer la note doigtée sur le 2e chœur plutôt qu'à vide sur le 1er offre un grain velouté et rend le vibrato possible."
      },
      "les_11_hand_shifts": {
        "title": "Démanchés (II Milieu & III Table)",
        "summary": "Au-delà de la 1re Position (jusqu'à la jonction de la table à 10q), la main glisse d'un bloc en 2e Position (II) puis en 3e Position (III) tout en gardant l'ergonomie des 4 doigts.",
        "task": "Cliquez sur les pivots « ⇄P2 » et « ⇄P3 » ou sur les capsules « II · 2e Pos » et « III · Table » pour suivre le déplacement du pouce et écouter chaque registre.",
        "earTip": "Faites glisser le pouce en même temps que le doigt 1 sans serrer le manche jusqu'à la ligne pointillée de jonction (10q)."
      },
      "les_12_modulation_ghammaz": {
        "title": "Moduler via le Ghammaz (Rast → Suznak)",
        "summary": "Le Ghammaz (gemme ambre) sert de charnière entre le 1er et le 2e Jins. Remplacer le Jins supérieur de Rast par Hijaz sur le 5e degré (G) fait aussitôt naître le célèbre Maqam Suznak.",
        "task": "Appliquez Maqam Rast en C, écoutez la phrase 2. Ghammaz puis ouvrez le Radar de Modulation pour tester Jins Hijaz sur G avant de revenir au Qarar.",
        "earTip": "Cet aller-retour (Qarar → Ghammaz → nouveau Jins → Qarar) constitue l'ossature de tout Taqsim traditionnel."
      },
      "les_13_bariolage_pedal": {
        "title": "Bariolage & Pédale de Chœur à Vide",
        "summary": "Alterner un chœur à vide en pédale avec une ligne mélodique mobile crée sur le Oud une texture à deux voix fluide et rythmique.",
        "task": "Exercez-vous à alterner les notes doigtées de la mélodie avec un chœur à vide d'appui en gardant la pédale discrète sous la voix principale.",
        "earTip": "La lisibilité du bariolage repose sur l'écart de dynamique entre mélodie (ferme) et pédale (légère)."
      },
      "les_14_zahfa_microtonal": {
        "title": "Zahfa & Maqam Sikah (Tonique Neutre E-)",
        "summary": "Dans le Maqam Sikah, la tonique repose sur le degré neutre E-. Des glissés brefs et précis (zahfa) donnent chant et assise au centre microtonal.",
        "task": "Explorez le tricorde Sikah et la montée vers le 5e degré en observant comment un court glissé affirme l'intention du quart de ton.",
        "earTip": "Verrouillez aussitôt le doigt au cœur de la note d'arrivée après le glissé pour éviter tout flou de justesse."
      },
      "les_15_syrian_vs_egyptian": {
        "title": "Timbre & Articulation : Syrien vs. Égyptien",
        "summary": "Déplacer l'attaque de la Risha entre le chevalet et la rosace modifie l'éclat, l'articulation et la résonance du Oud sur un même Maqam.",
        "task": "Comparez le jeu sec et articulé près du chevalet au timbre plus rond et legato près de la rosace.",
        "earTip": "Ajustez votre point d'attaque à l'espace de l'arrangement et au caractère expressif de la phrase."
      },
      "les_16_maqam_saba": {
        "title": "Maqam Saba & la Quarte Diminuée",
        "summary": "Le Maqam Saba réunit la finesse du 2- et la tension de la quarte diminuée, créant des phrases d'une intense charge émotionnelle.",
        "task": "Écoutez et jouez les phrases de Saba en soignant l'intervalle serré vers la résolution et les silences qui les séparent.",
        "earTip": "Laissez respirer les phrases : l'émotion du Saba perd sa force si le discours se précipite."
      },
      "les_17_maqam_huzam_samai": {
        "title": "Maqam Huzam & Mesure Composée (10/8)",
        "summary": "Associer la couleur du Huzam aux cycles en 10/8 (tel le Sama'i Thaqil) aiguise l'écoute des accents asymétriques et la stabilité du phrasé.",
        "task": "Travaillez des phrases sur le 10/8 en ressentant les regroupements internes sans écraser les temps de silence.",
        "earTip": "Sentez naturellement les groupements internes plutôt que d'imposer un cadre en 4/4."
      },
      "les_18_nawa_athar_finale": {
        "title": "Maqam Nawa Athar & Groove Malfuf",
        "summary": "Nawa Athar offre un contraste intervallique saisissant en 12-TET et prend un élan vif sur le cycle alerte du Malfuf.",
        "task": "Travaillez le doigté dans la boîte mobile et calez des motifs rythmiques nets sur la pulsation du Malfuf.",
        "earTip": "Gardez une justesse irréprochable sur les degrés altérés même lorsque le tempo s'accélère."
      },
      "les_19_modal_chords_voicing": {
        "title": "Voicings Ouverts & Clarté des Chœurs",
        "summary": "Privilégier des intervalles ouverts (une note par chœur, quintes et quartes) évite d'alourdir les cordes doubles du Oud.",
        "task": "Écoutez et jouez l'accord en isolant chaque chœur pour vérifier la clarté de chaque voix avant de les réunir.",
        "earTip": "Moins de notes bien espacées sonnent bien plus limpides sur le Oud que des accords denses et serrés."
      },
      "les_20_neutral_rast_triad": {
        "title": "Triade Neutre & Couleur de Rast",
        "summary": "Réunir tonique, tierce neutre et quinte crée une couleur harmonique singulière qui dépasse l'opposition stricte majeur/mineur.",
        "task": "Arpégez l'accord lentement en écoutant l'équilibre de la tierce neutre entre la tonique et la quinte.",
        "earTip": "Une tierce neutre bien centrée ancre immédiatement la couleur modale dans les contextes ouverts."
      },
      "les_21_cadence_qafla_seq": {
        "title": "Cadences Modales & Conduite des Voix",
        "summary": "Les enchaînements cadentiels montrent comment degrés voisins et pôles modaux conduisent l'oreille vers le repos.",
        "task": "Suivez chaque étape de la cadence en observant les notes tenues et les mouvements par degrés conjoints.",
        "earTip": "Une conduite de voix souple maintient l'unité même lorsque l'harmonie se déplace."
      },
      "les_22_pos_third_body": {
        "title": "3e Position sur la Table (Jawab)",
        "summary": "Sur la table, les écarts entre notes se resserrent physiquement et le timbre gagne une projection aiguë idéale pour les sommets mélodiques.",
        "task": "Explorez la 3e Position en gardant le pouce léger sur l'appui et la main gauche détendue.",
        "earTip": "Plus le registre s'élève, plus l'oreille doit piloter chaque millimètre du doigt."
      },
      "les_23_maqam_nikriz": {
        "title": "Maqam Nikriz & Contrastes Modaux",
        "summary": "Nikriz allie la vigueur intervallique de sa base à un développement supérieur expressif, ouvrant un vaste champ de phrasé.",
        "task": "Jouez la gamme de Nikriz et façonnez des phrases alternant registre grave et appuis sur le 5e degré.",
        "earTip": "Affirmez la tonique aux cadences afin de garder le centre modal parfaitement clair."
      },
      "les_24_transposition_ayyub": {
        "title": "Transposition (Taswir) sur Iqa' Ayyub",
        "summary": "Transposer un Maqam sur une autre tonique (taswir) au-dessus d'une pulsation continue développe l'autonomie des doigts et de l'oreille.",
        "task": "Jouez Hijaz en G sur le cycle d'Ayyub en conservant le même dessin intervallique et une pulsation régulière.",
        "earTip": "Écoutez les intervalles par rapport à la nouvelle tonique au lieu de vous fier aux repères de l'ancienne position."
      },
      "les_25_egyptian_cairo_school": {
        "title": "Accordage & Esthétique du Caire (D–G–A–d–g–c)",
        "summary": "L'accordage égyptien rapproche les bourdons graves des toniques et dominantes clés du répertoire cairote, favorisant un timbre ample et chantant.",
        "task": "Explorez l'accordage D–G–A–d–g–c en écoutant la résonance des bourdons graves face aux phrases en Bayati.",
        "earTip": "Appuyez-vous sur les basses à vide avec intention expressive sans forcer le volume."
      },
      "les_26_turkish_istanbul_school": {
        "title": "Accordage & Articulation d'Istanbul",
        "summary": "L'accordage turc accroît la tension et la clarté de l'instrument, favorisant une articulation nette, des ornements ciselés et une grande vélocité.",
        "task": "Écoutez et jouez le mode en accordage turc en observant la précision de l'articulation et du phrasé.",
        "earTip": "Gardez une Risha souple et maîtrisée pour préserver la limpidité de chaque hauteur."
      },
      "les_27_iraqi_baghdad_school": {
        "title": "Accordage de Bagdad & Clarté Spatiale",
        "summary": "L'accordage irakien étend l'aigu et met à l'honneur la pureté acoustique, le silence et l'écoute attentive de chaque note.",
        "task": "Jouez des phrases courtes séparées par des silences nets afin d'écouter la résonance naturelle de la caisse.",
        "earTip": "Le silence entre deux phrases compte autant dans l'expression que les notes jouées."
      },
      "les_28_taqsim_architecture": {
        "title": "Arc Dramatique d'un Taqsim",
        "summary": "Une improvisation réussie dose tension et détente dans la durée : ouverture lisible, développement, climax et retour maîtrisé.",
        "task": "Suivez le trajet du Sayr et façonnez une phrase qui s'élève progressivement en registre avant de se poser.",
        "earTip": "Anticipez le point d'arrivée avant de gravir le registre le plus aigu."
      },
      "les_29_chained_modulation": {
        "title": "Modulations Enchaînées & Retour",
        "summary": "Passer d'une couleur modale à l'autre puis revenir clairement au centre d'origine renouvelle le discours sans briser l'unité.",
        "task": "Explorez le Radar de Modulation depuis le centre actif et exercez un retour franc au point de départ.",
        "earTip": "Une modulation prend tout son sens lorsqu'elle s'ouvre, se déploie et revient avec clarté."
      },
      "les_30_master_recital": {
        "title": "Synthèse Classique : Taqsim & Groove Composé",
        "summary": "Réunissez écoute microtonale, phrasé et cycle composé dans une séance complète en Mode Immersif.",
        "task": "Appliquez le scénario, lancez le rythme au moment voulu et improvisez en unissant chant, articulation et conclusion claire.",
        "earTip": "Fiez-vous à l'oreille et à la respiration de la phrase plutôt qu'à la vitesse."
      },
      "les_31_dorian_aeolian_folk": {
        "title": "Mode Dorien & Folk Modal",
        "summary": "Le mode Dorien marie une teinte mineure à une 6te majeure lumineuse, idéale avec des bourdons ouverts et des mélodies folk.",
        "task": "Jouez des motifs en mode Dorien en alternant notes doigtées et chœurs à vide d'appui.",
        "earTip": "Mettez en valeur la 6te majeure pour ancrer aussitôt la couleur Dorienne."
      },
      "les_32_lydian_mixolydian_open": {
        "title": "Lydien & Mixolydien en Espace Ouvert",
        "summary": "Lydien (#4) et Mixolydien (b7) ouvrent des paysages sonores lumineux pour musiques de film, arrangements et improvisations modales.",
        "task": "Façonnez des phrases amples et aérées en mettant en relief le degré caractéristique sur la tonique.",
        "earTip": "Laissez sonner les notes sans hâte pour révéler toute la chaleur du bois."
      },
      "les_33_power_voicings_box": {
        "title": "Voicings par Quintes & Groove Modal",
        "summary": "Les voicings ouverts en quinte juste offrent un soutien franc sur les grooves modaux et fusions sans frottement harmonique.",
        "task": "Travaillez le voicing dans la boîte mobile en combinant riffs brefs et accents rythmiques précis.",
        "earTip": "Visez une justesse parfaite sur la quinte pour éliminer tout battement acoustique."
      },
      "les_34_pentatonics_fretless": {
        "title": "Pentatonique Mineure sur Manche sans Frettes",
        "summary": "La pentatonique mineure fournit des motifs directs et expressifs pour l'improvisation rythmique, le blues et les fusions.",
        "task": "Jouez de courtes cellules pentatoniques en variant rythmes, articulations et reprises.",
        "earTip": "Répétez des motifs brefs avec de subtiles variantes au lieu de parcourir la gamme mécaniquement."
      },
      "les_35_microtonal_blue_notes": {
        "title": "Blue Notes Neutres & Glissandos (Zahfa)",
        "summary": "La tierce et la septième neutres rapprochent la richesse microtonale du Oud des inflexions vocales du blues.",
        "task": "Travaillez de courts glissés vers la note neutre avec l'écoute active pour fixer le point exact.",
        "earTip": "Chaque glissé doit garder une trajectoire nette et une arrivée stable."
      },
      "les_36_blues_shuffle_bass": {
        "title": "Appel & Réponse et Feel Shuffle",
        "summary": "Alterner des phrases chantées dans les aigus et des réponses graves bâtit un dialogue rythmique vivant au Oud.",
        "task": "Exercez des appels mélodiques dans l'aigu suivis de réponses graves bien placées sur la pulsation.",
        "earTip": "Gardez une pulsation détendue et régulière dans le balancement ternaire."
      },
      "les_37_ziryab_andalusian": {
        "title": "Cadence Andalouse & Pont Historique",
        "summary": "La cadence descendante par degrés conjoints relie la tradition modale méditerranéenne aux progressions andalouses et flamencas.",
        "task": "Suivez chaque étape de la cadence en observant la ligne de basse descendante jusqu'à la résolution.",
        "earTip": "Affirmez clairement la basse à chaque changement pour entretenir la tension cadentielle."
      },
      "les_38_phrygian_dom_picado": {
        "title": "Phrygien Dominant & Articulation Vive",
        "summary": "Le mode Phrygien Dominant porte une vive tension modale et demande une attaque nette et précise dans les traits véloces.",
        "task": "Travaillez de courts motifs et des traits descendants en gardant chaque hauteur limpide et en place.",
        "earTip": "Économisez l'amplitude du poignet pour sécuriser la netteté avant d'accélérer."
      },
      "les_39_rebetiko_tsifteteli": {
        "title": "Rebetiko, Smyrneika & Cycle Tsifteteli",
        "summary": "Le balancement ample du Tsifteteli (8/4) s'accorde aux mélodies expressives, aux brefs ornements et aux respirations larges.",
        "task": "Jouez des phrases sur le Tsifteteli en respectant les appuis du cycle et en laissant de l'air entre vos idées.",
        "earTip": "Ne remplissez pas tous les temps : le silence met en valeur le balancement du 8/4."
      },
      "les_40_modal_jazz_dorian": {
        "title": "Improviser sur un Centre Dorien",
        "summary": "Tenir un unique centre modal appelle variété rythmique, intervalles choisis et écoute collective plutôt que changements d'accords rapides.",
        "task": "Développez des motifs en Dorien en faisant varier rythmes, registres et silences.",
        "earTip": "Servez-vous des pauses et des changements de registre pour relancer le discours."
      },
      "les_41_seventh_chords_arpeggios": {
        "title": "Arpèges de Septième & Couleur Harmonique",
        "summary": "Arpéger les accords de septième éclaire les notes guides et élargit le vocabulaire harmonique en jazz et fusion.",
        "task": "Arpégez l'accord avec clarté en écoutant chaque degré et en préservant la résonance des chœurs.",
        "earTip": "La justesse de la 3ce et de la 7e définit nettement la couleur de l'accord."
      },
      "les_42_contemporary_oud_trio": {
        "title": "Dynamique & Écoute en Format Trio",
        "summary": "En trio ou musique de chambre, alterner chant principal, soutien discret et silence équilibre la texture de l'ensemble.",
        "task": "Exercez des phrases alternant passages feutrés et moments plus projetés au-dessus du rythme.",
        "earTip": "Écoutez les autres musiciens pour choisir quand prendre la parole et quand laisser l'espace."
      },
      "les_43_nordestino_lydian_b7_baiao": {
        "title": "Lydien b7 & Groove du Nordeste",
        "summary": "Le mode Lydien b7 s'épanouit sur des mélodies vivantes et des rythmes du Nordeste dès qu'il est articulé avec rebond et clarté.",
        "task": "Jouez des phrases en Lydien b7 en ressentant la pulsation et les appuis caractéristiques du Baião.",
        "earTip": "Le balancement repose sur l'équilibre entre accents marqués et notes légères."
      },
      "les_44_choro_bass_counterpoint": {
        "title": "Articulation, Lignes de Basse & Contrepoint",
        "summary": "Les lignes en croches et le contrepoint de basse (baixarias) unissent les registres du Oud dans l'esprit fluide du choro.",
        "task": "Travaillez des traits reliant graves et aigus avec continuité rythmique et justesse rigoureuse.",
        "earTip": "Écoutez la basse comme une mélodie à part entière qui conduit l'harmonie."
      },
      "les_45_bossa_nova_open_harmony": {
        "title": "Bossa Nova, Septièmes & Toucher Subtil",
        "summary": "La finesse rythmique et les septièmes de la bossa nova réclament un toucher mesuré qui laisse chanter le bois du Oud.",
        "task": "Arpégez l'accord avec douceur tout en maintenant un tempo posé et régulier.",
        "earTip": "Alléger la Risha révèle toute la nuance harmonique des septièmes."
      },
      "les_46_oud_to_renaissance_lute": {
        "title": "Oud & Luth : Contrepoint à Deux Voix",
        "summary": "La parenté historique entre le Oud et le luth européen s'illustre dans l'art de mener deux voix indépendantes avec clarté.",
        "task": "Observez le dialogue entre la voix grave et la ligne supérieure et soignez la lisibilité de chacune.",
        "earTip": "Soutenez la basse sans couvrir le contour de la voix aiguë."
      },
      "les_47_polyphonic_preludes": {
        "title": "Préludes Arpégés & Résonance",
        "summary": "Les préludes arpégés affinent le contrôle de la main gauche tout en tirant parti de la résonance naturelle de la caisse.",
        "task": "Jouez l'arpège de manière régulière en veillant à la continuité sonore d'un chœur à l'autre.",
        "earTip": "Régularité rythmique et justesse irréprochable rendent l'arpège pleinement expressif."
      },
      "les_48_universal_oud_synthesis": {
        "title": "Synthèse Globale : Maqam, Groove & Voix",
        "summary": "Réunissez modes, gammes, rythmes et maîtrise du manche pour improviser avec clarté et identité propre dans tout répertoire.",
        "task": "Appliquez le scénario et improvisez en unissant phrasé modal, pulsation active et intention de timbre.",
        "earTip": "Votre signature musicale naît d'une écoute attentive et de l'intention portée à chaque phrase."
      },
      "les_49_timbre_textural_role_by_style": {
        "title": "Rôle Textural & Timbre en Ensembles Multi-Styles",
        "summary": "Dans la musique arabe classique, le Oud chemine avec la mélodie (hétérophonie). En ensemble avec harmonie chiffrée, vents, cordes ou percussions occidentales, il choisit entre bourdons ouverts et phrases aérées sans encombrer le médium.",
        "task": "Appliquez le scénario et alternez chant sur les 2e et 1er chœurs avec un soutien rythmique aux bourdons à vide, en observant l'adaptation du registre et de l'articulation.",
        "earTip": "Quand d'autres instruments assurent déjà l'harmonie, privilégiez motifs brefs, bourdons et silences nets plutôt que des accords pleins."
      },
      "les_50_microtones_vs_tempered_contexts": {
        "title": "Microtonalité vs. Contextes Tempérés",
        "summary": "Intégrer le Oud à plusieurs esthétiques demande de maîtriser le lien entre 24-TET du Maqam et tempérament égal (12-TET ou commas), en sachant quand affirmer le quart de ton (3-, 2-) et quand s'aligner sur l'harmonie.",
        "task": "Avec l'Écoute 24-TET et le Drone actifs, comparez la tierce neutre (3-) aux repères de demi-tons (b3 / 3) et entrez ou sortez de la couleur microtonale avec assurance.",
        "earTip": "La microtonalité convainc lorsqu'elle est dirigée et stable ; l'hésitation entre deux hauteurs s'entend comme une fausse note."
      },
      "les_51_bridging_maqam_and_world_grooves": {
        "title": "Ponts entre Maqam, Modes & Grooves Mondiaux",
        "summary": "Une fusion aboutie préserve le phrasé (Sayr), le centre de gravité et le repos (Qafla) du Oud même sur des modes occidentaux, pentatoniques, Lydien b7 ou cycles rythmiques venus d'autres cultures.",
        "task": "Appliquez le scénario et improvisez des phrases unissant arc modal (ouverture, tension, résolution sur la tonique) et pulsation active à travers différentes positions du manche.",
        "earTip": "Même hors du répertoire arabe strict, penser en début, milieu et conclusion donne une véritable cohérence narrative à tout solo."
      },
      "les_52_suznak_hijaz_kar_mirror": {
        "title": "Suznak & Hijaz Kar : Éclat Hijaz sur Ghammaz",
        "summary": "Le Maqam Suznak marie la noblesse solaire du Jins Rast à la base (C) au relief du Jins Hijaz sur la 5te juste (G), tandis que Hijaz Kar reflète Jins Hijaz aux deux étages par une double seconde augmentée.",
        "task": "Appliquez Suznak (C), jouez la phrase de Sayr puis ouvrez Lab Modal → Comparateur Diff pour comparer Suznak × Rast et Suznak × Hijaz Kar sur la même tonique.",
        "earTip": "Écoutez comment le saut b6–7 (Ab–B) au-dessus du Ghammaz G métamorphose la sérénité de Rast sans perdre le repos en C."
      },
      "les_53_bayati_shuri_nahawand_murassah": {
        "title": "Bayati Shuri & Nahawand Murassah : Tension b5",
        "summary": "En greffant un Jins Hijaz dès le 4e degré (Ghammaz à la quarte), Bayati Shuri et Nahawand Murassah remplacent la quinte juste par une quinte diminuée b5 suivie de la 6te majeure, créant un magnétisme immédiat.",
        "task": "Jouez le Sayr de Bayati Shuri en D, ressentez la tension sur le 4e degré (G → Ab → B) puis reconstruisez la formule dans Lab Modal → Constructeur Jins + Jins (Bayati + Hijaz à 10q).",
        "earTip": "Considérez le b5 comme une note de passage expressive attirée vers le 4e degré : c'est cette détente sur la quarte qui donne son âme au Shuri."
      },
      "les_54_athar_kurd_jiharkah_saba_zamzam": {
        "title": "Athar Kurd, Jiharkah & Saba Zamzam : Ponts 12/24-TET",
        "summary": "Tout Maqam classique ne requiert pas de quarts de ton à la base : Athar Kurd et Saba Zamzam emploient des demi-tons (12-TET) avec une syntaxe orientale, tandis que Jiharkah colore une base majeure (F) d'un 7- microtonal en montant.",
        "task": "Parcourez le saut cinématographique b2–b3–#4–5 d'Athar Kurd (C) puis basculez vers Saba Zamzam (D) et Jiharkah (F) pour repérer les degrés demandant un ajustement microtonal.",
        "earTip": "Dans Athar Kurd, laissez vibrer #4 (F#) contre le chœur à vide G (5te) avant de redescendre par b3 et b2 vers le Qarar C."
      },
      "les_55_baghdad_jurjina_10_8": {
        "title": "Bagdad & Irak : Iqa' Jurjina (10/8) & Phrasé Suspendu",
        "summary": "Le cycle Jurjina (10/8, 3+2+2+3 ou D·TD·T·T··) incarne le cœur de l'école irakienne (Munir Bashir, Naseer Shamma) ; ses silences finaux invitent à des phrases suspendues et aérées.",
        "task": "Lancez l'Iqa' Jurjina (10/8) à 108 BPM, ressentez les deux Dums sur les temps 1 et 4 et improvisez en Maqam Bayati (D) en ménageant un silence net sur les temps 9 et 10.",
        "earTip": "Comptez intérieurement « 1-2-3 · 1-2 · 1-2 · 1-2-3 » sans meubler chaque croche : tout le charme du Jurjina tient à son balancement asymétrique."
      },
      "les_56_istanbul_aqsaq_9_8_53tet": {
        "title": "Istanbul & 53-TET : Iqa' Aqsaq (9/8) & Segâh en Komas",
        "summary": "Dans l'école ottomane (53 commas de 22,64¢), le degré Segâh (3-) sonne plus haut (~385¢, 17 commas) que le Sikah arabe (~342–350¢). Associé au rythme boiteux Aqsaq (9/8 = 2+2+2+3), il signe la couleur d'Istanbul.",
        "task": "Ouvrez Lab Modal → 53-TET / Scala.scl, activez « 53-TET Ottoman », lancez Aqsaq (9/8) et comparez Maqam Rast (C) entre 24-TET Arabe et 53-TET Ottoman avec l'accordeur.",
        "earTip": "Observez le 3e degré (E-) : en 53-TET Ottoman il grimpe d'environ +35¢ par rapport au 24-TET neutre, à peine un comma sous la tierce majeure."
      },
      "les_57_cairo_masmudi_kabir_zalzal": {
        "title": "Le Caire Majestueux : Masmudi Kabir (8/4) & Zalzal (11/9)",
        "summary": "Le grand cycle Masmudi Kabir (8/4 sur 16 temps) porte les chefs-d'œuvre du Tarab égyptien et les muwashahat solennels. Avec l'intonation Juste / Zalzal (11/9 = 347,4¢ et quinte pure 3/2), le Oud révèle sa résonance historique.",
        "task": "Activez le profil « Juste / Zalzal » dans Lab Modal → 53-TET /.scl, lancez Masmudi Kabir (8/4) et déployez de longues phrases en Jiharkah (F) ou Rast (C) ancrées sur les deux Dums initiaux.",
        "earTip": "Comparez le timbre Égyptien (chaud et percussif) au Syrien (clair et ouvert) en tenant la quinte pure (3/2) contre le Drone."
      },
      "les_58_persian_dastgah_shur_koron": {
        "title": "Perse & Barbat : Dastgah Shur & Microton Koron (2-)",
        "summary": "Le Barbat persan est l'ancêtre direct du Oud arabe. Dans Dastgah Shur, le 2e degré koron (2-, légèrement abaissé) sert de note témoin (Shahed) empreinte d'intériorité.",
        "task": "Appliquez Dastgah Shur (D), écoutez l'échelle microtonale sur le Drone et façonnez des phrases lentes mettant en valeur le 2- (E-) et le saut au 4e degré (G) par de fins ornements.",
        "earTip": "Comparez Shur et Bayati : la 6te mineure (b6 = Bb) et les petites cellules descendantes (Gusheh) donnent au Shur un climat encore plus contemplatif."
      },
      "les_59_maghreb_gnawa_chaabi_6_8": {
        "title": "Maghreb & Gnawa : Riffs Pentatoniques en Chaabi (6/8)",
        "summary": "Du Maroc à la Tunisie, le Oud dialogue avec le Guembri Gnawa et le Chaabi sur des cycles ternaires en 6/8. Confier des ostinatos pentatoniques aux bourdons graves (C, F, A) installe une transe irrésistible.",
        "task": "Lancez Chaabi / Gnawa (6/8) à 114 BPM et bâtissez un riff de 2 mesures en Pentatonique Mineure (D) alternant bourdons graves et réponses brèves dans les aigus.",
        "earTip": "Sentez la polyrythmie 2 contre 3 du 6/8 : appuyez les temps 1 et 4 pour le balancement ternaire ou croisez les accents toutes les 2 croches pour la tension africaine."
      },
      "les_60_indian_raga_bhairav_drone_meend": {
        "title": "Dialogue avec l'Inde : Raga Bhairav sur Bourdon & Meend/Zahfa",
        "summary": "Raga Bhairav (grand raga de l'aube) partage la charpente de Maqam Hijaz Kar et Dastgah Chahargah (1–b2–3–4–5–b6–7), mais s'épanouit par de lents glissés (Meend/Zahfa) au-dessus d'un Drone continu.",
        "task": "Activez le Drone en C (Qarar) sans percussion, passez en Mode Zen si souhaité et développez un Alap/Taqsim lent reliant b2 → 1 et b6 → 5 en glissant sur la même corde.",
        "earTip": "Dans Raga Bhairav, b2 (Db) et b6 (Ab) reçoivent une oscillation lente (Andolan) : laissez respirer chaque hauteur 3 ou 4 secondes contre le Drone."
      },
      "les_61_dulab_loop_risha_mastery": {
        "title": "Maîtrise du Dulab & Risha Main Droite (↓/↑ Boucle)",
        "summary": "Le Dulab est l'ouverture instrumentale classique qui installe le Maqam avant le chant ou le Taqsim. Le travailler en boucle progressive (0.5× → 0.85× → 1.0×) ancre Sadda (↓) sur les temps forts et Radda (↑) sur les contretemps.",
        "task": "Cliquez sur Dulab dans la barre supérieure, choisissez « Dulab Rast » ou « Dulab Bayati », démarrez à 0.65× en suivant les flèches ↓/↑ puis montez peu à peu jusqu'à 1.0× avec Maqsum.",
        "earTip": "Gardez le poignet droit souple : chaque Radda (↑) doit sonner presque aussi pleine que la Sadda (↓), sans précipiter les croches."
      },
      "les_62_motif_recorder_melograph_xray": {
        "title": "Enregistreur de Motifs, Rayons-X (Mélographe) & YIN",
        "summary": "Le cycle de progression le plus rapide réunit création et mesure objective : enregistrez un motif de 4 à 8 notes sur le manche, jouez-le en captant le Mélographe puis validez vos intervalles dans l'Entraîneur Auditif directement au Oud.",
        "task": "Ouvrez Dulab → Enregistreur de Motifs, gravez une phrase en Maqam Hijaz (D), puis activez l'accordeur + ● Enregistrer Rayons-X pour vérifier votre moyenne |¢| et exporter en CSV ou JSON.",
        "earTip": "Servez-vous de la carte thermique du Mélographe pour repérer si vous avez tendance à monter b2 (Eb) ou baisser 3 (F#) sous vitesse."
      },
      "les_63_daw_midi_24tet_scala_workflow": {
        "title": "Production Microtonale : MIDI 24-TET (.mid) & Scala (.scl)",
        "summary": "Emmenez le vocabulaire du Oud dans votre DAW ou éditeur de partitions sans perdre les quarts de ton : exportez gammes, Sayr, Dulabs ou motifs en .mid avec Pitch Bend 14 bits (±50¢) et partagez vos configurations par URL.",
        "task": "Avec Maqam Suznak (C) actif, ouvrez Exporter & Sessions (ou ⌘K → Exporter MIDI 24-TET), téléchargez le fichier .mid du Sayr et testez l'import d'une échelle dans 53-TET / Scala.scl.",
        "earTip": "Dans votre DAW, réglez la plage de Pitch Bend de l'instrument virtuel sur ±2 demi-tons (norme GM/RPN 0,0) afin de restituer fidèlement chaque quart de ton."
      }
    },
    "dossiers": {
      "les_01_open_first_pos": {
        "tags": [
          "Chœurs en 4tes (C–F–A–d–g–c)",
          "Sillet (Anf)",
          "Pouce à 3q",
          "Doigts 1–2–3"
        ],
        "structure": "Le manche du Oud s'organise en quartes justes empilées (A→d→g→c et C→F), avec une seule rupture de tierce majeure entre le 5e chœur (F) et le 4e chœur (A). Ainsi, tout motif de 4 notes appris sur un chœur conserve la même géométrie sur les chœurs aigus voisins.",
        "temperament": "Sur un instrument sans frettes à chœurs doubles, le doigt gauche doit presser les deux cordes de la paire avec une force égale et perpendiculaire à la touche. S'il s'incline latéralement, une corde monte et provoque un battement métallique. En ensemble multi-styles, alterner chœurs à vide et notes doigtées équilibre résonance naturelle, tenue rythmique et clarté harmonique.",
        "pitfall": "Serrer le manche avec le pouce ou casser le poignet vers l'intérieur. Solution : gardez le pouce léger en point d'appui à 3q et utilisez le poids naturel du bras gauche sans écraser la touche. Évitez de laisser résonner librement les chœurs à vide lorsque d'autres instruments tiennent déjà le grave.",
        "repertoireListenFor": [
          "Observez la netteté d'attaque de chaque chœur à vide et l'équilibre sonore entre les bourdons graves et les chœurs aigus."
        ]
      },
      "les_02_ajam_major": {
        "tags": [
          "Jins Ajam (C–D–E–F–G)",
          "Qarar C",
          "Ghammaz G",
          "12-TET"
        ],
        "structure": "Le Maqam Ajam associe un Jins Ajam inférieur (1–2–3–4–5, pentacorde majeur) à un Jins Ajam ou Nahawand dans le registre supérieur. Contrairement au majeur tonal occidental, l'Ajam arabe évite les cadences V7–I rigides et s'appuie souvent sur le 3e degré (E) ou redescend par le 7e degré mineur (b7 / Bb) avant de revenir au Qarar.",
        "temperament": "Bien qu'Ajam appartienne au groupe 12-TET (sans quarts de ton), les musiciens arabes jouent souvent la 3e majeure (E) quelques cents plus bas qu'au piano (proche de la tierce pure 5:4, -14¢), ce qui adoucit sa résonance contre le chœur à vide C. En musique du monde, folk ou accompagnement, ce mode rapproche le Oud des repères tempérés sans renoncer au phrasé vocal.",
        "pitfall": "Jouer le F (4e degré) trop bas en collant le doigt 3 au doigt 2. Solution : vérifiez le F doigté sur le 3e chœur avec l'octave du 5e chœur à vide (F2) pour calibrer le demi-ton E–F. Ne traitez pas Ajam comme une gamme mécanique : soignez silences, reprises de motif et appuis sur la quinte.",
        "repertoireListenFor": [
          "Remarquez l'éclat chantant du pentacorde C–D–E–F–G et les repos expressifs sur le 5e degré (G)."
        ]
      },
      "les_03_nahawand_kurd": {
        "tags": [
          "Jins Nahawand (1–2–b3–4–5)",
          "Sensible B ↑ vs Bb ↓",
          "Jins Kurd (1–b2–b3–4)"
        ],
        "structure": "Le Maqam Nahawand relie Jins Nahawand (C–D–Eb–F–G) à Jins Hijaz sur le 5e degré (G–Ab–B–C) à la montée et à Jins Kurd (G–Ab–Bb–C) à la descente. Le Maqam Kurd remplace la 2e majeure par une 2e mineure (D–Eb–F–G), créant une attraction immédiate de b2 → 1 sans quarts de ton.",
        "temperament": "Dans Nahawand, l'écart entre Eb (b3) et F (4) forme un grand ton entier tandis que D–Eb reste un demi-ton serré. À la descente, substituer Bb à B bécarre détend la tension harmonique et ramène la mélancolie modale orientale. Les couleurs mineure et phrygienne en 12-TET dialoguent aisément avec les répertoires méditerranéens, balkaniques, latins et modaux.",
        "pitfall": "Monter et descendre toujours sur le même mineur naturel (sans sensible B à la montée) ou conserver B bécarre à la descente, ce qui raidit le phrasé. Solution : montez en tirant B → C et redescendez en détendant C → Bb → Ab → G selon le contexte mélodique.",
        "repertoireListenFor": [
          "Percevez comment le thème alterne l'éclat de la sensible B bécarre avec des descentes fluides sur Bb et Ab.",
          "Observez la clarté du pentacorde de Nahawand (1–2–b3–4–5) et le retour régulier vers le Ghammaz."
        ]
      },
      "les_04_what_is_jins": {
        "tags": [
          "Jins (Racine / Genre)",
          "Tétracorde & Pentacorde",
          "Ghammaz (Charnière)",
          "Improvisation en Bloc"
        ],
        "structure": "Le mot arabe Jins signifie « genre » ou « famille ». Dans la théorie modale classique (d'al-Kindi à al-Farabi), l'octave n'est pas l'unité de pensée première : le musicien improvise au sein d'un Jins (3, 4 ou 5 notes) et ne change de couleur qu'en pivotant sur le Ghammaz vers un second Jins.",
        "temperament": "Chaque Jins possède sa saveur émotionnelle propre (Taba') façonnée par les micro-proportions entre ses 4 ou 5 degrés. Maîtriser 9 Ajnas fondamentaux revient à posséder le vocabulaire de dizaines de Maqamat composés. Penser par cellules courtes facilite l'improvisation sur grooves, bourdons ou boucles dans tout style musical.",
        "pitfall": "Parcourir toute la gamme de 8 notes de bas en haut sans construire de motifs. Solution : limitez-vous pendant 2 minutes à 4 notes du Jins en variant rythmes, silences et répétitions avant d'élargir le registre.",
        "repertoireListenFor": [
          "Remarquez combien de temps le soliste explore les seules 5 notes du Jins inférieur avant d'ouvrir l'octave."
        ]
      },
      "les_05_jins_rast": {
        "tags": [
          "3ce Neutre (E- / Sikah)",
          "350¢ (24-TET)",
          "Nuance Régionale (-10¢ à +5¢)",
          "Gravité D–E-–F"
        ],
        "structure": "Le Jins Rast (C–D–E-–F–G) est la pierre angulaire de la musique arabe : un pentacorde bâti sur [Ton (4q) · 3/4 de ton (3q) · 3/4 de ton (3q) · Ton (4q)]. La symétrie des deux pas de 3/4 de ton (D→E- et E-→F) dégage une noblesse sereine et solaire.",
        "temperament": "En 24-TET théorique, E- se place exactement à 350 cents au-dessus de C (50¢ sous E bécarre). Dans l'usage vivant, au Caire (école égyptienne) le E- de Rast sonne souvent un peu plus haut (~355–360¢, plus lumineux), tandis qu'au Levant il reste proche de 350¢. Entre microtonalité et styles tempérés, la tierce neutre 3- rayonne d'autant plus face à des appuis stables sur la tonique et la quinte.",
        "pitfall": "Rapprocher E- trop près de Eb (sonorité Nahawand) ou de E bécarre (sonorité Ajam). Solution : avec le Drone en C et l'écoute 24-TET actifs, jouez D → F et visez le milieu géométrique exact entre les deux avec une intention auditive ferme.",
        "repertoireListenFor": [
          "Écoutez la stabilité lumineuse de la tierce neutre E- chaque fois que la mélodie monte de C vers G et se pose sur E- avant de résoudre."
        ]
      },
      "les_06_jins_bayati": {
        "tags": [
          "2de Neutre (E- / 150¢)",
          "Qarar D (Dukah)",
          "E- plus bas que dans Rast",
          "Lyrisme"
        ],
        "structure": "Le Jins Bayati (D–E-–F–G) est un tétracorde [3/4 de ton (3q) · 3/4 de ton (3q) · Ton (4q)]. Bien qu'il s'écrive avec la même note E- (Sikah) que le Jins Rast, sa fonction change radicalement : E- devient ici un 2e degré neutre de passage fortement attiré vers le Qarar D.",
        "temperament": "Un secret majeur de l'intonation arabe : le E- du Bayati est généralement joué 10 à 20 cents PLUS BAS que celui du Rast (environ 130–140¢ au-dessus de D au lieu de 150¢ exacts). Cette gravité vers D lui confère sa douceur mélancolique et une proximité vocale idéale tant en solo qu'en dialogue modal avec cordes, vents ou percussions.",
        "pitfall": "Jouer le E- du Bayati trop haut (dur, proche du dorien/mineur) ou trop bas jusqu'à basculer vers Eb (Kurd). Solution : jouez D–F puis glissez doucement de F vers D en passant par un E- détendu et légèrement grave qui résout naturellement sur le bourdon.",
        "repertoireListenFor": [
          "Observez dans la 1re Khana comment le motif tourne autour de D–E-–F–G avec un E- subtilement attiré vers le bas lors de la résolution."
        ]
      },
      "les_07_maqam_rast": {
        "tags": [
          "Sayr (Parcours Mélodique)",
          "B- ↑ (Awj) vs Bb ↓ (Ajam)",
          "Istihlal → Ghammaz → Qafla"
        ],
        "structure": "Le Maqam Rast classique montre pourquoi un Maqam dépasse la simple gamme : en montant du Ghammaz (G) au Jawab (c), il emploie le Jins Rast supérieur (G–A–B-–c, 7e degré neutre Awj) ; à la descente cadentielle vers le Qarar, il remplace B- par Bb (Jins Nahawand sur G : c–Bb–A–G), adoucissant la conclusion.",
        "temperament": "Notez le miroir microtonal de Rast : E- (3-) dans le 1er Jins et B- (7-) dans le 2e Jins forment entre eux une quinte juste exacte (E- → B-). Accorder B- à l'oreille en quinte juste depuis E- garantit une justesse cohérente sur toute l'étendue. Distinguer montée et descente dans le Sayr donne un véritable sens narratif au phrasé.",
        "pitfall": "Descendre avec B- ou monter avec Bb au hasard, effaçant la signature classique du Sayr. Solution : associez B- à l'élan ascendant vers le c aigu et Bb au geste détendu de retour vers la Qafla, tout en variant points de départ et d'arrivée.",
        "repertoireListenFor": [
          "Repérez le moment précis où la mélodie atteint le c aigu via B- puis bascule aussitôt vers Bb en revenant vers G."
        ]
      },
      "les_08_maqam_hijaz": {
        "tags": [
          "Saut b2–3 (Eb–F#)",
          "Jins Hijaz (2q–6q–2q)",
          "Ghammaz G",
          "Intonation Traditionnelle"
        ],
        "structure": "Le Maqam Hijaz en D réunit le Jins Hijaz à la base (D–Eb–F#–G) et le Jins Nahawand (G–A–Bb–c–d) ou Rast (G–A–B-–c) sur le Ghammaz G. Dans la tradition classique, le Sayr du Hijaz saute rarement à sec de D à F# sans d'abord affirmer le Ghammaz (G) ou redescendre de G → F# → Eb → D.",
        "temperament": "Différence essentielle avec la « gamme espagnole » du piano : au Levant et en Égypte, la 2de augmentée (300¢ en 12-TET) est légèrement COMPRIMÉE — Eb monte de ~10–15¢ et F# descend de ~10–15¢ (~270–280¢ au total), ce qui la rend beaucoup plus vocale et organique. Cette couleur traverse les traditions arabe, ottomane, balkanique, klezmer et ibérique.",
        "pitfall": "Exagérer la 2de augmentée en jouant Eb trop bas et F# trop haut, au risque d'un rendu caricatural. Solution : posez le doigt 1 détendu sur Eb et rapprochez légèrement le doigt 3 vers F# sans forcer l'écart, en laissant la phrase respirer.",
        "repertoireListenFor": [
          "Remarquez comment la seconde augmentée Eb–F# est chantée et jouée avec souplesse et fluidité, jamais de façon mécanique."
        ]
      },
      "les_09_sayr_maqsum": {
        "tags": [
          "Iqa' Maqsum (4/4)",
          "D–T · T D · T ·",
          "Risha sur DUM (↓)",
          "Qafla sur le Temps 1"
        ],
        "structure": "L'Iqa' Maqsum (DUM–TAK · silence · TAK–DUM · silence · TAK · silence) découpe un cycle en 8 subdivisions (4/4). Sa syncope centrale — le second DUM sur le 3e temps précédé d'un TAK anticipé — crée le balancement vivant qui distingue la musique arabe d'un 4/4 carré.",
        "temperament": "Dans la technique de main droite (Risha), la règle d'or consiste à aligner les coups descendants (↓ Sadda) sur les temps principaux (notamment les DUM) et à réserver les coups remontants (↑ Radda) aux contretemps et passages rapides. Travailler la Qafla sur Maqsum forge un sens précis du groove et de la résolution rythmique.",
        "pitfall": "Jouer toute la phrase sans écouter le second DUM du Maqsum ou conclure la Qafla hors du temps 1. Solution : marquez d'abord uniquement le Qarar D sur chaque DUM de la darbuka pendant 4 cycles avant de déployer la mélodie, sans précipiter l'arrivée sur le temps fort.",
        "repertoireListenFor": [
          "Observez comment les phrases respirent dans l'espace qui suit le second DUM avant d'atterrir avec assise sur le premier DUM de la mesure suivante."
        ]
      },
      "les_10_unison_bridges": {
        "tags": [
          "Ponts d'Unisson (=1re..3e)",
          "Timbre Doigté vs À Vide",
          "Vibrato",
          "Vérification Acoustique"
        ],
        "structure": "Chaque chœur à vide aigu (c, g, d, A) existe également en note doigtée à 10q (quarte juste, 5 demi-tons) sur le chœur immédiatement plus grave — excepté entre le 5e (F) et le 4e (A), où l'unisson se situe à 8q (tierce majeure, 4 demi-tons).",
        "temperament": "Bien que la fréquence fondamentale soit identique, le chœur à vide sonne plus clair, ouvert et prolongé, tandis que la même hauteur doigtée sur le chœur voisin offre un grain feutré et permet vibrato (Hazzah) et portamento (Zahfa). Maîtriser ces unissons permet de nuancer couleur et tenue sans briser le chant en musique de chambre ou fusion.",
        "pitfall": "Insérer une corde à vide au milieu d'une phrase lyrique lente où toutes les autres notes vibrent, créant une rupture brusque de timbre. Solution : préférez l'unisson doigté sur le chœur grave pour la continuité vocale et gardez l'alternance pour des effets d'écho voulus.",
        "repertoireListenFor": [
          "Remarquez comment Munir Bashir alterne délibérément la même hauteur entre chœur à vide et chœur doigté pour créer un effet d'écho et de question-réponse."
        ]
      },
      "les_11_hand_shifts": {
        "tags": [
          "Positions I · II · III",
          "Jonction de Table (10q)",
          "Pivots ⇄P2 et ⇄P3",
          "Déplacement en Bloc"
        ],
        "structure": "Le découpage du manche en 1re Position (0–8q), 2e Position (4–12q) et 3e Position/Table (9–16q+) épouse l'anatomie du Oud : la ligne pointillée à 10q marque la jonction entre le manche et la caisse (Table), où l'angle d'appui de la main évolue.",
        "temperament": "En montant vers les 2e et 3e positions, la longueur vibrante diminue de manière logarithmique : demi-tons et quarts de ton se rapprochent physiquement. L'oreille doit alors guider les doigts au-delà des repères fixes de 1re position, ouvrant un registre aigu plus chantant sans dépendre des bourdons graves.",
        "pitfall": "Laisser le pouce ancré en 1re position tout en étirant les doigts vers la 2e position. Solution : déplacez le pouce et le doigt 1 ensemble d'un bloc fluide lors des pivots ⇄P2 et ⇄P3, sans crispation.",
        "repertoireListenFor": [
          "Observez la propreté des démanchés dans les 2e et 3e Khanas lorsque la mélodie franchit la jonction de la table sans perte de souplesse."
        ]
      },
      "les_12_modulation_ghammaz": {
        "tags": [
          "Intiqal (Modulation)",
          "Ghammaz comme Pivot",
          "Rast + Hijaz = Suznak",
          "Retour au Qarar"
        ],
        "structure": "La modulation arabe classique (Intiqal ou Tahwil) s'opère en remplaçant le 2e Jins tout en gardant intact le Ghammaz. En Maqam Rast sur C, le 5e degré G est le Ghammaz : substituer Jins Hijaz (G–Ab–B–c) à Jins Rast (G–A–B-–c) sur ce même G engendre immédiatement le Maqam Suznak, l'un des modes les plus expressifs du répertoire.",
        "temperament": "Appréciez la finesse du retour (Qafla) : après la tension dramatique de Ab et B bécarre en Suznak, retrouver A bécarre et Bb/E- à la descente redonne à l'auditeur la sensation physique de « rentrer à la maison » dans le Rast initial. Moduler par le Ghammaz renouvelle un long solo sans jamais perdre le centre modal.",
        "pitfall": "Moduler vers le nouveau Jins et oublier de revenir au mode principal, brisant l'unité du Taqsim. Solution : concevez toute modulation comme une visite préparée — asseyez le Ghammaz, déployez la nouvelle couleur sur 2 ou 3 phrases reliées puis ramenez clairement la ligne au Qarar.",
        "repertoireListenFor": [
          "Repérez l'instant exact où Ab et B bécarre surgissent sur le Ghammaz G, allumant l'intensité du Suznak avant la résolution sur C."
        ]
      },
      "les_13_bariolage_pedal": {
        "tags": [
          "Bariolage",
          "Pédale à Vide",
          "Aller-Retour ↓↑",
          "École Irakienne"
        ],
        "structure": "Le Bariolage crée l'illusion de deux voix simultanées au Oud : une ligne mélodique mobile sur un chœur (par exemple C–Bb–A–G sur le 2e chœur) dialogue avec une note fixe constante (la pédale de D à vide sur le 3e chœur), produisant une trame hypnotique sans recourir aux accords.",
        "temperament": "La dynamique de la main droite assure la clarté du Bariolage : la mélodie s'affirme au premier plan (coup descendant ↓ ferme) tandis que la pédale à vide répond en retrait (~50 % de volume, coup remontant ↑ léger) pour ne pas saturer la caisse. Ce procédé excelle dans les ostinatos et dialogues rythmiques.",
        "pitfall": "Jouer le chœur à vide au même volume (ou plus fort) que la mélodie, ou tout attaquer vers le bas en perdant l'aisance. Solution : travaillez lentement ↓ (mélodie) – ↑ (pédale) en exagérant l'écart de nuance tout en gardant la régularité de la Risha.",
        "repertoireListenFor": [
          "Écoutez comment les chœurs à vide déroulent un tapis continu tandis que la mélodie chemine librement au-dessus."
        ]
      },
      "les_14_zahfa_microtonal": {
        "tags": [
          "Zahfa (Portamento)",
          "Maqam Sikah (Qarar E-)",
          "Tricorde E-–F–G",
          "Inflexion Vocale"
        ],
        "structure": "Le Maqam Sikah est unique en ce qu'il pose sa propre tonique (Qarar) sur une hauteur microtonale (E-). Sa cellule de base est un tricorde de 3 notes (Jins Sikah : E-–F–G) relié au Jins Rast supérieur sur G (G–A–B-–c). Sans corde à vide directe sur le 1er degré, l'oreille porte le centre modal.",
        "temperament": "La Zahfa (glissé rapide de 1 ou 2 quarts de ton avec le même doigt) rapproche le Oud de la voix chantée arabe. En Sikah, aborder E- par un glissé discret d'en dessous (D# → E-) renforce la perception du quart de ton sans fausser la justesse et vivifie les phrasés lyriques.",
        "pitfall": "Effectuer un glissé trop lent et mou qui empêche l'auditeur de repérer la hauteur cible. Solution : lancez le glissé juste après l'attaque de la Risha et fixez aussitôt le doigt au centre précis de E-.",
        "repertoireListenFor": [
          "Observez comment le soliste sculpte la note E- par de brefs micro-glissés et un vibrato serré pour stabiliser la tonique microtonale."
        ]
      },
      "les_15_syrian_vs_egyptian": {
        "tags": [
          "Point d'Attaque de la Risha",
          "École Syrienne (Sèche/Articulée)",
          "École Égyptienne (Rosace/Legato)",
          "2e Position"
        ],
        "structure": "Un même Maqam Bayati en D change radicalement de visage lorsqu'on quitte la 1re Position (cordes à vide et attaque franche) pour la 2e Position (notes doigtées avec vibrato et liés) et que l'on déplace la Risha entre le chevalet et la rosace centrale.",
        "temperament": "Sur le plan acoustique, attaquer près du chevalet (esthétique syrienne/levantine) stimule des harmoniques aigus nets avec une extinction sèche idéale pour la vélocité ; attaquer près de la rosace (esthétique égyptienne) amplifie la fondamentale et la rondeur de la caisse, propice au chant (Tarab).",
        "pitfall": "Garder la main droite figée au même point de la table du début à la fin. Solution : ouvrez l'Istihlal près de la rosace (timbre chaud) puis glissez graduellement de 3 cm vers le chevalet dans les sommets rythmiques.",
        "repertoireListenFor": [
          "Comparez la rondeur de caisse, les liés et le vibrato généreux de Sunbati à la précision rythmique et à l'attaque sèche de l'école syrienne."
        ]
      },
      "les_16_maqam_saba": {
        "tags": [
          "4te Diminuée (Gb / b4)",
          "Tétracorde Superposé",
          "Jins Hijaz sur F (b3)",
          "Mélancolie (Huzn)"
        ],
        "structure": "Le Maqam Saba fascine par son architecture qui NE boucle pas une octave classique en 4te ou 5te juste : sa base Jins Saba (D–E-–F–Gb) se superpose aussitôt à Jins Hijaz sur le 3e degré (F–Gb–A–Bb) puis à Nikriz ou Ajam sur le 6e degré (Bb). La quarte juste (G) disparaît presque totalement.",
        "temperament": "Dans Saba, E- se joue souvent encore plus intime et bas que dans Bayati, tandis que Gb se serre fortement contre F (3e degré), créant un demi-ton étroit et poignant (Gb → F). Ce frottement microtonal fait du Saba le mode suprême de la nostalgie et exige une justesse très maîtrisée.",
        "pitfall": "Effleurer par inadvertance le 2e chœur à vide (G bécarre), ce qui brise aussitôt le sortilège du Saba et ramène au Bayati. Solution : restez ancré sur Gb doigté sur le 3e chœur (ou depuis A sur le 2e) et reposez-vous longuement sur le 3e degré F.",
        "repertoireListenFor": [
          "Remarquez comment le soliste tend l'émotion en descendant A → Gb → F et suspend le temps avant de retomber enfin sur D."
        ]
      },
      "les_17_maqam_huzam_samai": {
        "tags": [
          "Maqam Huzam (E-)",
          "Jins Sikah + Jins Hijaz (G)",
          "Sama'i Thaqil (10/8)",
          "Groupement 3+2+2+3"
        ],
        "structure": "Le Maqam Huzam est le frère théâtral du Sikah : il conserve le tricorde lumineux Jins Sikah à la base (E-–F–G) tout en greffant Jins Hijaz sur le 3e degré G (G–Ab–B–c). L'Iqa' Sama'i Thaqil (10/8) encadre la grande forme instrumentale ottomano-arabe du Sama'i (4 Khanas et refrain Taslim).",
        "temperament": "La respiration classique du 10/8 s'organise en 3 + 2 + 2 + 3 croches : DUM (1–2–3) · es–TAK (4–5) · DUM–DUM (6–7) · TAK–es–es (8–9–10). Une légère détente expressive sur le dernier groupe de 3 croches donne noblesse au phrasé et ouvre l'oreille aux mesures asymétriques méditerranéennes.",
        "pitfall": "Compter le 10/8 trop vite comme un 4/4 tronqué en avalant les silences des temps 9 et 10. Solution : récitez à voix haute « DUM (2-3) · es-TAK · DUM-DUM · TAK (9-10) » en marquant du pied uniquement les 4 appuis principaux.",
        "repertoireListenFor": [
          "Ressentez comment le saut Ab–B du Jins Hijaz se pose sur les deux DUM consécutifs (temps 6 et 7) avant de se détendre vers E- sur le temps 1."
        ]
      },
      "les_18_nawa_athar_finale": {
        "tags": [
          "Double 2de Augmentée",
          "Jins Nikriz + Jins HijazKar",
          "Iqa' Malfuf (2/4 · 3+3+2)",
          "Position Mobile"
        ],
        "structure": "Le Maqam Nawa Athar (C–D–Eb–F#–G–Ab–B–c) figure parmi les modes les plus symétriques et intenses du 12-TET : il réunit Jins Nikriz à la base (2de augmentée Eb–F#) et Jins HijazKar au sommet (2de augmentée Ab–B), engendrant deux sensibles vives (F#→G et B→c).",
        "temperament": "L'Iqa' Malfuf (ou Laff) est un cycle alerte en 2/4 accentué en 3 + 3 + 2 doubles-croches (DUM · · TAK · · TAK ·), prisé dans les ouvertures virtuoses et les danses. Associé au relief dramatique de Nawa Athar, il demande une Risha alternée solide et une justesse constante.",
        "pitfall": "Jouer le F# (4e degré augmenté) trop bas sur le 3e chœur dans la boîte mobile fermée. Solution : ajustez F# en écoutant son attraction de demi-ton immédiate vers G (Ghammaz), même lorsque le tempo s'anime.",
        "repertoireListenFor": [
          "Observez l'impact théâtral des deux secondes augmentées (Eb–F# et Ab–B) qui étincellent sur l'élan syncopé du rythme."
        ]
      },
      "les_19_modal_chords_voicing": {
        "tags": [
          "Voicing (1 Note/Chœur)",
          "Hétérophonie vs Polyphonie",
          "Oud Contemporain",
          "Brossage Contrôlé"
        ],
        "structure": "Dans la tradition arabe classique, les instruments brodent ensemble autour d'une même ligne mélodique (hétérophonie). Depuis le XXe siècle, les oudistes modernes ont introduit des accords ouverts de 3 à 4 chœurs privilégiant quartes, quintes et intervalles aérés qui respectent l'esprit modal sans imiter la guitare pop.",
        "temperament": "Sur un instrument de 11 ou 12 cordes montées en chœurs doubles, les accords pleins de 5 ou 6 chœurs deviennent vite confus. Les meilleurs voicings utilisent 3 ou 4 chœurs contigus avec au moins une corde à vide pour préserver une résonance cristalline.",
        "pitfall": "Brosser l'accord trop vite et trop fort avec une Risha rigide, noyant les hauteurs sous le bruit du plectre. Solution : inclinez la Risha d'environ 30° et traversez les chœurs sans hâte pour laisser fleurir chaque paire, en évitant les accords lourds dans le grave.",
        "repertoireListenFor": [
          "Remarquez comment Anouar Brahem alterne des accords ouverts épurés et des lignes mélodiques nues, laissant le silence mettre en valeur l'harmonie."
        ]
      },
      "les_20_neutral_rast_triad": {
        "tags": [
          "Triade Neutre (1–3-–5)",
          "C–E-–G",
          "Acoustique 24-TET",
          "Harmonie Microtonale"
        ],
        "structure": "La triade neutre de Rast (1 – 3- – 5, ex. C – E- – G) partage la quinte juste (700¢) exactement en deux moitiés égales de tierce neutre (350¢ + 350¢). Ni majeure ni mineure, elle dépasse la dualité gai/triste de l'harmonie tonale occidentale.",
        "temperament": "Comme la tierce neutre ne coïncide pas avec les premiers harmoniques naturels de la basse C, cette triade sonne plus limpide arpégée ou en voicing ouvert avec le 3- une octave au-dessus du bourdon grave, ouvrant une voie singulière aux musiques modales et métissées.",
        "pitfall": "Ramener instinctivement E- vers Eb ou E bécarre en entendant résonner la quinte C–G. Solution : arpégez lentement C → G → E- en suivant le repère d'Écoute 24-TET pour habituer l'oreille à la sérénité du repos neutre.",
        "repertoireListenFor": [
          "Écoutez les passages arpégés où la tierce neutre plane au-dessus d'un bourdon grave, créant une teinte modale unique."
        ]
      },
      "les_21_cadence_qafla_seq": {
        "tags": [
          "Cadence Modale (Qafla)",
          "Mouvement bII → I / bVII → I",
          "Conduite des Voix",
          "Gravité par Degré Conjoint"
        ],
        "structure": "Tandis que l'harmonie tonale européenne résout par quinte descendante (V → I), les cadences modales arabes (Qaflat) reposent sur des accords voisins d'un demi-ton ou d'un ton (bII → I en Hijaz/Kurd ; bVII → I en Bayati/Rast/Nahawand), préservant intégralement le caractère du Jins.",
        "temperament": "Dans un enchaînement tel que Eb Majeur → D Majeur (bII → I en Hijaz sur D), la descente parallèle par demi-ton crée une forte gravité modale sans introduire de hauteur étrangère au Maqam, assurant des conclusions organiques dans tous les répertoires modaux.",
        "pitfall": "Jouer chaque accord comme un bloc isolé en soulevant tous les doigts entre deux étapes. Solution : repérez quel doigt reste proche ou sur le même chœur d'une étape à l'autre afin de guider les voix avec continuité.",
        "repertoireListenFor": [
          "Observez comment l'accompagnement emploie de courts cycles bII → I et iv → bIII → bII → I (cadence andalouse) pour porter le phrasé du Oud."
        ]
      },
      "les_22_pos_third_body": {
        "tags": [
          "Registre Jawab (Octave Aiguë)",
          "3e Position sur Table",
          "Espacement Logarithmique",
          "Climax du Taqsim"
        ],
        "structure": "Dans la théorie arabe, l'octave grave se nomme Qarar, le médium Wasat et l'octave aiguë Jawab (« réponse »). Sur le Oud, le Jawab occupe la 3e Position au-dessus de la table (au-delà de 10q sur les 1er et 2e chœurs), lieu du sommet émotionnel.",
        "temperament": "Passé 10q, l'écart physique d'un quart de ton tombe à moins de la moitié de sa largeur près du sillet, tandis que l'action des cordes sur la table augmente légèrement. Il faut donc attaquer bien sur la pulpe des doigts avec un réglage auditif microscopique pour conserver des aigus chantants.",
        "pitfall": "Hausser l'épaule gauche ou pencher le Oud pour regarder la table en perdant l'ancrage du pouce dans le talon du manche. Solution : gardez le Oud stable sur la cuisse et calez le côté du pouce contre la jonction du manche comme point fixe.",
        "repertoireListenFor": [
          "Notez l'éclat pénétrant des notes sur la table et la manière dont le soliste emploie le trémolo rapide (Risha double) pour prolonger les aigus."
        ]
      },
      "les_23_maqam_nikriz": {
        "tags": [
          "Jins Nikriz (1–2–b3–#4–5)",
          "Pivot Hijaz au 2e Degré",
          "Ghammaz G",
          "12-TET Dramatique"
        ],
        "structure": "Le pentacorde Jins Nikriz (C–D–Eb–F#–G) recèle une géométrie remarquable : chanter à partir de son 2e degré (D–Eb–F#–G) livre exactement un Jins Hijaz complet. Nikriz et Hijaz sont donc des partenaires naturels de modulation dans le Taqsim.",
        "temperament": "Dans sa moitié supérieure (à partir du Ghammaz G), le Nikriz traditionnel emploie Jins Nahawand (G–A–Bb–c) ou Jins Rast (G–A–B-–c), ce qui adoucit le relief de sa base — à l'inverse de Nawa Athar qui empile un second Hijaz au sommet.",
        "pitfall": "Confondre le centre tonal de Nikriz en C avec Hijaz en D sous prétexte qu'ils partagent D–Eb–F#–G. Solution : soulignez toujours la descente Eb → D → C et l'ancrage grave sur le Qarar C.",
        "repertoireListenFor": [
          "Écoutez la finesse de transition entre le saut Eb–F# dans le grave et le tétracorde apaisé sur G dans le médium."
        ]
      },
      "les_24_transposition_ayyub": {
        "tags": [
          "Taswir (Transposition)",
          "Hijaz 'ala Nawa (en G)",
          "Position Mobile Fermée",
          "Iqa' Ayyub (2/4)"
        ],
        "structure": "En musicologie arabe, jouer un Maqam sur une autre tonique que son degré historique (tel Hijaz en G — Hijaz 'ala Nawa — au lieu de D) s'appelle Taswir. Utile pour s'adapter aux chanteurs, le Taswir révèle aussi de nouvelles cordes à vide et couleurs sur le manche.",
        "temperament": "L'Iqa' Ayyub (ou Zar, en 2/4 : DUM · · KAH · DUM · TAK ·) possède un balancement hypnotique associé aux cérémonies soufies (Zikr) et aux danses traditionnelles ; il démarre posé et accélère organiquement. Transposer sur un cycle continu libère votre jeu sur tout le manche.",
        "pitfall": "Dépendre uniquement des doigtés avec cordes à vide de 1re Position et se bloquer dès qu'il faut changer de tonalité. Solution : entraînez la position mobile fermée sans aucune corde à vide pour transposer librement dans toutes les clés.",
        "repertoireListenFor": [
          "Ressentez le rebond syncopé du KAH avant le second DUM et la montée en intensité de courtes phrases de 2 mesures."
        ]
      },
      "les_25_egyptian_cairo_school": {
        "tags": [
          "Accordage Égyptien (D–G–A–d–g–c)",
          "École du Caire",
          "Tarab & Legato",
          "Bourdons en D et G"
        ],
        "structure": "L'accordage égyptien (D–G–A–d–g–c) remplace le C grave par D au 6e chœur et F par G au 5e chœur. Les deux bourdons graves coïncident aussitôt avec le Qarar (D) et le Ghammaz (G) des Maqamat phares du Caire (Bayati, Hijaz, Saba et Kurd).",
        "temperament": "Les Ouds égyptiens ont souvent une caisse plus ample, une table robuste et un son chaud, profond et soutenu. L'école du Caire (Mohamed al-Qasabgi, Riyad al-Sunbati, Farid al-Atrash) privilégie le chant lié, le vibrato ample et l'intensité émotionnelle (Tarab).",
        "pitfall": "Oublier que le 5e chœur est désormais G (et non F) et rejouer machinalement d'anciens doigtés de 1re position. Solution : utilisez les bourdons D et G à vide pour ponctuer les silences du Sayr sans noyer la clarté rythmique sous trop de vibrato.",
        "repertoireListenFor": [
          "Observez l'assise majestueuse des bourdons en D et G qui répondent aux phrases lyriques du registre médium."
        ]
      },
      "les_26_turkish_istanbul_school": {
        "tags": [
          "Accordage Turc (D–E–A–B–e–a)",
          "École d'Istanbul",
          "Système 53-TET (Commas)",
          "Risha Agile"
        ],
        "structure": "Le Ud turc possède un manche plus court (diapason ~58,5 cm contre ~60–62 cm pour le Oud arabe) et un accordage un ton plus haut (D–E–A–B–e–a ou C#–F#–B–e–a–d). Sa tension brillante et son manche ramassé favorisent trilles vifs, grands écarts et attaque cristalline.",
        "temperament": "Dans la théorie classique ottomane (système Arel–Ezgi–Uzdilek), l'octave se divise en 53 commas de Holder (~22,6¢ chacun) plutôt qu'en 24 quarts de ton. Le 2e degré du Makam Uşşak (cousin du Bayati) sonne donc plus haut (~1–2 commas sous E bécarre) que le 2- arabe, signant l'accent d'Istanbul.",
        "pitfall": "Appliquer la même attaque lourde du Oud égyptien sur le timbre tendu de l'accordage turc. Solution : allégez le poignet droit par des coups courts et des ornements vifs de main gauche sans sacrifier la justesse ni la pulsation.",
        "repertoireListenFor": [
          "Remarquez l'aisance fulgurante des trilles, l'éclat du timbre et la netteté de chaque attaque articulée."
        ]
      },
      "les_27_iraqi_baghdad_school": {
        "tags": [
          "Accordage Irakien (F–C–d–g–c–f)",
          "Chevalet Flottant",
          "École de Bagdad",
          "Espace & Silence"
        ],
        "structure": "Consacrée par Sharif Muhiddin Haydar, Jamil Bashir et Munir Bashir, l'école de Bagdad élève le 1er chœur aigu en F (F–C–d–g–c–f), ouvrant le registre aigu sans démanchés extrêmes tout en offrant des bourdons en quinte/octave (F–C) très projetés.",
        "temperament": "Nombre de Ouds irakiens adoptent un chevalet flottant (avec cordier en bout de caisse, comme un violoncelle) et des ouïes ovales qui produisent une attaque centrée, limpide et méditative où chaque son s'éteint dans le silence avec une précision de musique de chambre.",
        "pitfall": "Remplir chaque seconde de traits rapides sans laisser l'acoustique respirer. Solution : adoptez la discipline de Bagdad — après chaque phrase de 4 à 6 notes, comptez 2 temps de silence absolu en écoutant vibrer le bois.",
        "repertoireListenFor": [
          "Admirez la maîtrise du silence, la profondeur des basses en F/C et la clarté presque chambriste de l'école de Bagdad."
        ]
      },
      "les_28_taqsim_architecture": {
        "tags": [
          "Dramaturgie en 4 Actes",
          "Istihlal (Acte 1)",
          "Ghammaz (Acte 2)",
          "Jawab (Acte 3) & Qafla (Acte 4)"
        ],
        "structure": "Un grand Taqsim n'est jamais une suite fortuite de notes mais une narration construite : (1) Istihlal expose sans hâte le 1er Jins dans le grave-médium ; (2) Ghammaz déploie le 2e Jins et ouvre aux modulations ; (3) Jawab culmine dans l'octave aiguë ; (4) Qafla redescend en arc maîtrisé vers le Qarar.",
        "temperament": "Durant l'Istihlal, l'essentiel est d'ancrer avec précision les degrés caractéristiques (tel E- dans Rast) afin d'« accorder l'oreille du public » au Maqam avant toute virtuosité. Penser en quatre actes structure solidement tout solo.",
        "pitfall": "Grimper dès les dix premières secondes vers les notes les plus aiguës et rapides, épuisant aussitôt la courbe dramatique. Solution : respectez la carte des registres en gardant le 1er chœur aigu et la 3e Position pour l'Acte 3.",
        "repertoireListenFor": [
          "Repérez montre en main les 4 phases : ouverture calme dans le 1er Jins, dialogue au Ghammaz G, sommet aigu au Jawab et descente finale par Bb."
        ]
      },
      "les_29_chained_modulation": {
        "tags": [
          "Chaîne d'Intiqal",
          "Bayati → Hijaz → Saba → Bayati",
          "Pivot Commun (D & G)",
          "Cohésion Modale"
        ],
        "structure": "L'enchaînement Bayati (D) → Jins Hijaz au Ghammaz (G) → Maqam Saba (D) → retour au Bayati (D) trace l'un des plus puissants voyages émotionnels de la musique arabe : lyrisme initial, éclat dramatique dans l'aigu (Bayati Shuri), douleur intime de la 4te diminuée (Gb) puis paix retrouvée de la 4te juste (G).",
        "temperament": "Dans les modulations enchaînées, la clé tient à la préparation du degré qui mute : pour passer de Bayati à Saba, affirmez le 3e degré F avant d'abaisser G vers Gb ; au retour, célébrez avec franchise la réapparition du G bécarre.",
        "pitfall": "Changer de Maqam toutes les trois secondes sans laisser l'auditeur goûter chaque couleur. Solution : accordez au moins 2 phrases complètes (question et réponse) à chaque Jins visité avant de poursuivre.",
        "repertoireListenFor": [
          "Ressentez le frisson harmonique à l'instant exact où le Gb du Saba cède de nouveau la place au G bécarre du Bayati lors du retour."
        ]
      },
      "les_30_master_recital": {
        "tags": [
          "Synthèse Complète",
          "Taqsim Libre + Iqa' 10/8",
          "Scène Zen",
          "Voix Personnelle au Oud"
        ],
        "structure": "Dans le répertoire traditionnel (Wasla ou récital solo), le Taqsim libre sans pulsation ouvre un portail méditatif qui prépare l'oreille à l'entrée du cycle rythmique (tel le Sama'i Thaqil 10/8). Relier liberté rubato et rigueur du mètre composé consacre la maturité sur l'instrument.",
        "temperament": "Sur la scène épurée du Mode Immersif (Zen), réduisez les repères visuels au minimum et fiez-vous à la triangulation forgée sur 10 chapitres : oreille intérieure, résonance acoustique du bois et repère ponctuel de l'Écoute 24-TET.",
        "pitfall": "Croire que la maîtrise impose d'exhiber toutes les techniques à la fois. Solution : l'art du Oud se mesure à la pureté de la justesse, à la noblesse du timbre et à la vérité de chaque silence.",
        "repertoireListenFor": [
          "Appréciez le passage organique de l'improvisation libre à l'entrée pulsée du Sama'i pour inspirer votre propre jeu en Mode Immersif."
        ]
      },
      "les_31_dorian_aeolian_folk": {
        "tags": [
          "Mode Dorien (1–2–b3–4–5–6–b7)",
          "6te Majeure Caractéristique",
          "Folk Celtique & Modal",
          "Bourdon en D"
        ],
        "structure": "Le Mode Dorien partage 6 des 7 hauteurs du mineur naturel (Éolien), remplaçant seulement la 6te mineure (b6) par la 6te majeure (6). Sur le Oud en D, c'est le B bécarre du 2e chœur (4q), qui crée un contraste lumineux immédiat face à la 3ce mineure (F).",
        "temperament": "En folk européen, rock modal et musiques de film, l'intonation suit un 12-TET propre, mais les chœurs doubles sans frettes autorisent de fins glissés sur la 6te majeure et la 7e mineure évoquant cornemuse et bouzouki, portés par les bourdons D et A.",
        "pitfall": "Retomber par réflexe de Nahawand/Kurd sur Bb au lieu de B bécarre. Solution : soulignez dès l'entrée le contour F → B → A pour graver l'éclat Dorien et évitez les cadences tonales trop fermées.",
        "repertoireListenFor": [
          "Remarquez comment la 6te majeure (B bécarre en D) illumine la phrase sans jamais effacer la couleur ancestrale du mineur."
        ]
      },
      "les_32_lydian_mixolydian_open": {
        "tags": [
          "Mode Lydien (#4)",
          "Atmosphère Cinématographique",
          "Mixolydien (b7)",
          "Résonance à la Rosace"
        ],
        "structure": "Le Mode Lydien (C–D–E–F#–G–A–B) efface l'attraction descendante de la 4te juste (F → E) au profit d'une 4te augmentée ascendante (F# → G). Le Mixolydien (C–D–E–F–G–A–Bb) abaisse la 7e en b7, en miroir avec la descente classique du Maqam Ajam.",
        "temperament": "En musique de film et fusion acoustique, jouer Lydien près de la rosace avec le profil égyptien libère des harmoniques veloutés qui se mêlent idéalement au violoncelle, au piano et aux nappes ambiantes.",
        "pitfall": "Laisser F# (#4) suspendu sans résoudre sur G ou E au risque d'effacer la tonique C. Solution : activez le Drone en C et ancrez vos fins de phrase sur la triade C–E–G avant de planer sur F#.",
        "repertoireListenFor": [
          "Observez l'emploi d'intervalles ouverts de 5te, 7e majeure et #4 laissant la caisse du Oud chanter comme un instrument de chambre."
        ]
      },
      "les_33_power_voicings_box": {
        "tags": [
          "Power Chord (1–5)",
          "Quartes Justes (A–d–g–c)",
          "Position Mobile Fermée",
          "Étouffé à la Risha"
        ],
        "structure": "Un Power Voicing (1–5, ex. D–A) omet la tierce et s'adapte donc aussi bien aux modes majeurs, mineurs que microtonaux. Sur les 4 chœurs aigus accordés en quartes (A–d–g–c), la quinte juste se situe toujours un ton (4q) plus loin sur le chœur supérieur voisin.",
        "temperament": "La quinte juste pure (rapport 3:2) est la consonance la plus stable après l'octave. Sur le manche sans frettes, lorsque les doigts 1 et 3 trouvent la quinte exacte, tout battement s'efface et la table double sa projection auprès d'une guitare, d'une basse ou de percussions en 12-TET.",
        "pitfall": "Laisser le doigt 3 légèrement trop bas sur le chœur voisin, produisant une quinte terne et fausse. Solution : vérifiez l'accord note après note avant de brosser les deux chœurs ensemble avec mesure.",
        "repertoireListenFor": [
          "Notez la précision rythmique de la main droite alternant motifs graves et accords ouverts de quinte et de quarte."
        ]
      },
      "les_34_pentatonics_fretless": {
        "tags": [
          "Pentatonique Mineure",
          "Blues du Désert (Sahel)",
          "Groupes de 3 Notes",
          "Sans Demi-Tons"
        ],
        "structure": "La Pentatonique Mineure (1–b3–4–5–b7) supprime les 2e et 6e degrés et élimine tout demi-ton. Sur le Oud, elle tisse un pont naturel entre le blues américain et les musiques touarègue et sahélienne (Mali, Niger), parentes historiques des luths africains (ngoni, tidinit).",
        "temperament": "Tous les intervalles mesurant 1 ton (4q) ou 1,5 ton (6q), la main gauche gagne une aisance immédiate dans les phrases rapides sans serrer les doigts sur des demi-tons, créant des ostinatos hypnotiques face aux percussions.",
        "pitfall": "Parcourir la pentatonique en montant et descendant mécaniquement. Solution : brisez la ligne par des sauts de quarte (D→G, F→A, G→C), des accents déplacés et des silences courts entre cellules de 3 notes.",
        "repertoireListenFor": [
          "Ressentez la pulsation hypnotique des courtes phrases pentatoniques posées sur des basses répétitives."
        ]
      },
      "les_35_microtonal_blue_notes": {
        "tags": [
          "Vraie Blue Note (3- & 7-)",
          "Zahfa au Lieu du Bend",
          "Pont Delta Blues ↔ Rast",
          "Écoute 24-TET"
        ],
        "structure": "L'ethnomusicologie a montré depuis longtemps que la « blue note » originelle du chant du Delta du Mississippi et du Sahel n'est ni une tierce mineure ni majeure fixe, mais une TIERCE NEUTRE (~350¢) — exactement la hauteur du degré Sikah (E-) dans Maqam Rast.",
        "temperament": "Plutôt que de tirer la corde latéralement (bend) comme sur une guitare acier, l'oudiste fait glisser le doigt le long de la touche (Zahfa), entrant sur E- (3-) par en dessous (Eb → E-) sans désaccorder le chœur double.",
        "pitfall": "Tenter un bend vertical sur les cordes doubles du Oud, ce qui fausse la paire et risque de déplacer le chevalet. Solution : employez toujours la Zahfa longitudinale avec une arrivée franche et intentionnelle.",
        "repertoireListenFor": [
          "Écoutez les glissés expressifs sur la tierce neutre et le triton (b5), fondant l'âme du blues dans le phrasé du Oud."
        ]
      },
      "les_36_blues_shuffle_bass": {
        "tags": [
          "Appel & Réponse",
          "Triton b5 (Blue Note)",
          "Bourdons Graves (D & A)",
          "Swing / Shuffle"
        ],
        "structure": "Le blues acoustique fonctionne en conversation : une phrase chantée sur les chœurs aigus (Call) suivie d'une réponse grave et percussive sur les bourdons (Response), reflet exact du dialogue question-réponse du Taqsim classique.",
        "temperament": "Contrairement au rock binaire, le blues balance en division ternaire (shuffle : longue–courte). À la Risha, cela se traduit par un coup descendant (↓) légèrement allongé et un retour ascendant (↑) détendu, soutenu par les bourdons.",
        "pitfall": "S'attarder trop longtemps sur la note b5 (Ab en D) ou raidir la pulsation au détriment du balancement ternaire. Solution : utilisez le b5 comme épice fugace de passage entre G et A pour entretenir le swing.",
        "repertoireListenFor": [
          "Observez comment les basses tiennent le tempo tandis que la main gauche joue de liés et de glissés dans les aigus."
        ]
      },
      "les_37_ziryab_andalusian": {
        "tags": [
          "Ziryab (Cordoue, IXe s.)",
          "Cadence Andalouse (iv–bIII–bII–I)",
          "Al-Andalus",
          "Rumba / Tangos"
        ],
        "structure": "La Cadence Andalouse (en D : Gm – F – Eb – D) forme le trait d'union vivant entre le Oud médiéval d'Al-Andalus et la guitare flamenca moderne. Sa basse descend par degrés conjoints (G → F → Eb → D) jusqu'à la chute magnétique de demi-ton bII → I.",
        "temperament": "En Al-Andalus — et dans la Nuba préservée au Maroc, en Algérie et en Tunisie — le Oud accompagne les chœurs par des brossés rythmiques fermes et des arpèges qui annoncent le compás espagnol. La netteté de la basse descendante soutient toute la tension.",
        "pitfall": "Perdre la pulsation à 4/4 lors des changements d'accords. Solution : travaillez d'abord la seule basse descendante (G – F – Eb – D) sur la Rumba Flamenca avant d'enrichir les accords complets.",
        "repertoireListenFor": [
          "Écoutez le dialogue historique entre le compás andalou, la cadence descendante et la teinte modale Hijaz/Phrygienne."
        ]
      },
      "les_38_phrygian_dom_picado": {
        "tags": [
          "Phrygien Dominant (Por Medio)",
          "Picado à la Risha (↓↑)",
          "Timbre Syrien Sec",
          "Traits Descendants"
        ],
        "structure": "Tandis que le Maqam Hijaz traditionnel resserre légèrement la seconde augmentée (Eb un peu haut, F# un peu bas) et monte par le 6e degré neutre (B-), le Phrygien Dominant flamenco évolue en 12-TET lumineux avec b6 (Bb) et b7 (C), privilégiant traits rapides et fins tranchantes.",
        "temperament": "Pour obtenir un picado incisif au Oud, tenez la Risha courte entre les doigts, attaquez près du chevalet avec le profil syrien et réduisez au minimum l'amplitude du poignet : l'économie de geste assure netteté et vitesse en ↓↑.",
        "pitfall": "Accélérer avant de synchroniser les deux mains au risque d'étouffer des notes. Solution : démarrez à 76 BPM avec une clarté cristalline et n'atteignez 108 BPM que lorsque l'aller-retour ↓↑ devient réflexe.",
        "repertoireListenFor": [
          "Notez l'attaque incisive près du chevalet et les brèves incises qui fusent en traits descendants vers la tonique."
        ]
      },
      "les_39_rebetiko_tsifteteli": {
        "tags": [
          "Rebetiko & Smyrneika",
          "Dromoi (Hitzaz / Ousak)",
          "Tsifteteli (8/4)",
          "Accordage Turco-Grec (D–a)"
        ],
        "structure": "Les « Dromoi » (chemins) du Rebetiko grec sont cousins directs des Maqamat arabes et Makamlar ottomans : Hitzaz (Hijaz), Ousak (Bayati/Uşşak), Sabah (Saba), Rast et Houzam. Dans la tradition de Smyrne (Smyrneika), l'Outi ouvre le chant par un Taximi improvisé avant le Tsifteteli (8/4).",
        "temperament": "Le cycle Tsifteteli (en 8/4 : DUM · · TAK · · TAK · DUM · DUM · TAK · · ·) déploie un balancement ample et sensuel ; les deux DUM de la seconde moitié servent de tremplin à des phrases ornées de brefs mordants.",
        "pitfall": "Charger tous les temps du 8/4 de notes continues sans respecter ses larges respirations. Solution : laissez passer le premier DUM et entrez en réponse aux deux TAK syncopés.",
        "repertoireListenFor": [
          "Savourez l'alliance de l'accordage brillant (D–a), des brefs trémolos et du balancement unique du Tsifteteli."
        ]
      },
      "les_40_modal_jazz_dorian": {
        "tags": [
          "Jazz Modal",
          "Centre Modal Dorien",
          "Quartes & 6te Majeure",
          "Espace & Silence"
        ],
        "structure": "Dans le Jazz modal, un seul mode soutient plusieurs mesures ou toute une section (tel D Dorien dans « So What »). L'harmonie évite les cadences tonales convenues et valorise les contours bâtis sur des quartes justes et des sixtes majeures.",
        "temperament": "En Jazz modal, le Oud offre une couleur hybride unique : justesse 12-TET limpide face au piano et à la contrebasse, ou subtiles inflexions microtonales quand le soliste rapproche le discours du Maqam par motifs rythmiques et silences.",
        "pitfall": "Multiplier les chromatismes rapides automatiques qui brouillent le centre Dorien. Solution : restez fidèle aux 7 degrés du mode en renouvelant le phrasé par le rythme, l'articulation et les intervalles ouverts.",
        "repertoireListenFor": [
          "Observez comment de longues plages sur une même tonique s'animent par le rythme, le grain et le silence."
        ]
      },
      "les_41_seventh_chords_arpeggios": {
        "tags": [
          "Accords de 7e (Maj7 · m7 · 7)",
          "Notes Guides (3ce & 7e)",
          "Arpège Legato",
          "Couleur Harmonique"
        ],
        "structure": "Là où la triade réunit 3 sons, l'accord de quatre sons ajoute la 7e (majeure pour Maj7, mineure pour m7 et Dominante 7). La 3ce et la 7e jouent le rôle de notes guides : leur enchaînement suffit à révéler la fonction harmonique.",
        "temperament": "Sur une touche sans frettes, la 7e majeure (11 demi-tons) comme la 7e mineure (10 demi-tons) réclament une oreille vigilante par rapport à la fondamentale ; l'arpège legato met en lumière leur justesse.",
        "pitfall": "Arpéger trop vite sans laisser les cordes résonner ensemble. Solution : ralentissez et gardez les doigts posés pendant que les sons se fondent afin de soigner la justesse de la 7e.",
        "repertoireListenFor": [
          "Écoutez comment des arpèges enchaînés tissent une transparence harmonique sans alourdir l'ensemble."
        ]
      },
      "les_42_contemporary_oud_trio": {
        "tags": [
          "Trio de Oud",
          "Mineur Mélodique",
          "Dialogue de Chambre",
          "Dynamique & Timbre"
        ],
        "structure": "La gamme Mineure Mélodique (1–2–b3–4–5–6–7) marie une assise mineure à une montée lumineuse dotée de 6te et 7e majeures, créant un pont naturel entre Jazz contemporain, musique de chambre et jeu modal.",
        "temperament": "Dans un trio avec basse et percussions, le Oud déploie toute sa finesse dynamique — alternant toucher doux près de la rosace, contrepoint léger et silences habités à l'écoute des partenaires.",
        "pitfall": "Jouer en permanence au même volume moyen tel un mur sonore uniforme. Solution : sculptez des contrastes nets entre phrases murmurées et élans chantés.",
        "repertoireListenFor": [
          "Remarquez l'écoute mutuelle entre les musiciens et l'élégance avec laquelle chaque phrase s'ouvre et s'éteint."
        ]
      },
      "les_43_nordestino_lydian_b7_baiao": {
        "tags": [
          "Mode Nordestino (Lydien b7)",
          "Baião & Zabumba (2/4)",
          "Rabeca & Viola",
          "Swing Brésilien"
        ],
        "structure": "Le mode Lydien b7 (1–2–3–#4–5–6–b7) unit la #4 lumineuse de l'échelle acoustique du Nordeste à la b7 mixolydienne. Sur le Oud, ce mélange sonne avec un naturel étonnant aussi bien en Baião qu'en dialogue avec les modes orientaux.",
        "temperament": "Le Baião / Zabumba (2/4) demande souplesse et précision : les basses posent l'assise tandis que les appuis internes propulsent la mélodie grâce à une Risha légère et rebondissante.",
        "pitfall": "Jouer la ligne de manière raide et carrée sur un rythme vivant du balancement. Solution : chantez d'abord le swing du Baião et marquez les appuis partagés avec la zabumba.",
        "repertoireListenFor": [
          "Ressentez le rebond typique du 2/4 nordestino et l'éclat particulier de la #4 et de la b7 dans le chant."
        ]
      },
      "les_44_choro_bass_counterpoint": {
        "tags": [
          "Choro Brésilien",
          "Baixarias aux Bourdons",
          "Articulation en Croches",
          "Manche Complet"
        ],
        "structure": "Le Choro repose sur des mélodies ciselées, un contrepoint de basse mobile (baixarias) et une circulation aisée entre registres. Sur le Oud, mobiliser les bourdons et tout le manche relie basses chantantes et phrases aiguës.",
        "temperament": "Dans les traits vifs du Choro, le placement précis des doigts sur la touche sans frettes et la synchronisation Risha/main gauche gardent les croches nettes et parfaitement justes.",
        "pitfall": "Perdre la justesse en passant rapidement des chœurs graves aux aigus. Solution : travaillez de courts fragments lentement en contrôlant chaque hauteur avant d'augmenter le tempo.",
        "repertoireListenFor": [
          "Observez comment les lignes de basse avancent avec leur propre intention mélodique au lieu de simplement marquer les accords."
        ]
      },
      "les_45_bossa_nova_open_harmony": {
        "tags": [
          "Bossa Nova",
          "Accords Maj7 & m7",
          "Dynamique Retenue",
          "Jeu à la Rosace"
        ],
        "structure": "La Bossa Nova conjugue mélodies douces, accords riches en septièmes et tension retenue. Au Oud, des arpèges aérés et choisis mettent en valeur toute la chaleur boisée de la caisse.",
        "temperament": "Une justesse 12-TET soignée permet aux septièmes majeures et mineures de vibrer sans battements sur la tonique ; un jeu feutré près de la rosace préserve l'aisance du tempo.",
        "pitfall": "Forcer le volume ou précipiter la Risha, brisant la légèreté propre à la Bossa Nova. Solution : allégez l'attaque et laissez respirer chaque résonance.",
        "repertoireListenFor": [
          "Remarquez la retenue rythmique, l'équilibre basse/harmonie et le naturel de la pulsation."
        ]
      },
      "les_46_oud_to_renaissance_lute": {
        "tags": [
          "Oud → Luth",
          "Contrepoint à 2 Voix",
          "Mesure Ternaire (3/4)",
          "Indépendance des Voix"
        ],
        "structure": "Le contrepoint à deux voix associe une ligne grave posée et une voix supérieure plus mobile. Au Oud, cette écriture renvoie directement à la filiation historique entre le Oud et le luth européen.",
        "temperament": "Rendre deux voix lisibles simultanément demande maîtrise du timbre et des durées : distinguer l'assise de la basse de la souplesse de la voix aiguë clarifie les deux plans.",
        "pitfall": "Laisser la voix supérieure étouffer la basse ou couper la basse trop tôt. Solution : tenez la basse sur le temps 1 et jouez les temps suivants avec légèreté.",
        "repertoireListenFor": [
          "Observez comment deux lignes autonomes s'entrelacent tout en gardant chacune sa clarté mélodique."
        ]
      },
      "les_47_polyphonic_preludes": {
        "tags": [
          "Préludes Polyphoniques",
          "Arpèges Superposés",
          "Résonance",
          "Précision sans Frettes"
        ],
        "structure": "Les préludes arpégés développent aisance harmonique et souplesse de main droite en déployant des accords (Sus4, Maj7) en guirlandes continues montantes et descendantes.",
        "temperament": "La résonance naturelle du Oud laisse les sons d'un même arpège se mêler dans l'air : garder les doigts posés pendant la vibration crée l'écriture polyphonique caractéristique du luth et du Oud solo.",
        "pitfall": "Accélérer l'arpège au détriment de l'égalité rythmique ou lever les doigts trop tôt en coupant la résonance. Solution : maintenez une pulsation régulière et laissez les doigts en place sur l'accord.",
        "repertoireListenFor": [
          "Écoutez l'arpège tisser l'harmonie tandis que les notes culminantes esquissent une ligne chantée."
        ]
      },
      "les_48_universal_oud_synthesis": {
        "tags": [
          "Synthèse des 48 Leçons",
          "Maqam + Groove + Monde",
          "Scène Zen",
          "Voix Personnelle au Oud"
        ],
        "structure": "La leçon 48 rassemble tout votre parcours : Maqamat arabes et Ajnas, modulation par le Ghammaz, cycles rythmiques variés, harmonie ouverte et liberté microtonale du manche sans frettes.",
        "temperament": "Quel que soit le style abordé — arabe classique, blues, méditerranéen, jazz ou brésilien — l'essentiel reste d'écouter profondément, d'accorder avec intention et de phraser avec sincérité.",
        "pitfall": "Croire à une recette unique hors tradition stricte ou mêler des éléments sans fil conducteur. Solution : appuyez-vous sur des racines solides pour que chaque changement de couleur, de rythme ou de position ait un sens.",
        "repertoireListenFor": [
          "Voyez comment les grands musiciens conjuguent exigence technique, écoute fine et liberté créatrice sans jamais perdre leur signature."
        ]
      },
      "les_49_timbre_textural_role_by_style": {
        "tags": [
          "Hétérophonie vs Ensemble",
          "Espace Harmonique",
          "Bourdons & Articulation",
          "Dynamique Multi-Styles"
        ],
        "structure": "Dans les traditions moyen-orientales, l'hétérophonie permet à plusieurs voix d'orner la même ligne en liberté microtonale. En jazz, folk ou musique brésilienne aux côtés de piano, guitare ou basse, définir le rôle du Oud — mélodie, contrepoint léger, bourdon ou accord ouvert — évite tout encombrement et met le bois en valeur.",
        "temperament": "L'acoustique du Oud allie attaque percussive de la Risha et résonance chaude de la caisse. Dans un arrangement dense, rapprocher l'attaque du chevalet gagne en définition ; dans un cadre intime, jouer près de la rosace enrichit le grave et le legato.",
        "pitfall": "Rivaliser en volume ou saturer chaque mesure au-dessus d'un accompagnement déjà complet. Solution : écoutez l'ensemble et placez silences, notes tenues ou bourdons choisis.",
        "repertoireListenFor": [
          "Observez comment le Oud alterne présence mélodique, écoute active et soutien discret lorsque d'autres solistes s'expriment."
        ]
      },
      "les_50_microtones_vs_tempered_contexts": {
        "tags": [
          "24-TET & Nuances Traditionnelles",
          "Dialogue 12-TET",
          "Intention Microtonale",
          "Résolution Claire"
        ],
        "structure": "Le manche sans frettes permet d'évoluer entre degrés neutres (2-, 3-) et hauteurs tempérées 12-TET. En contexte tempéré, la lisibilité harmonique dépend du choix clair entre couleur microtonale assumée et alignement tempéré.",
        "temperament": "En fusion, l'oreille fait le pont entre systèmes : les notes de repos ou de cadence réclament une justesse ferme, tandis que les inflexions microtonales rayonnent par contraste avec des appuis stables.",
        "pitfall": "Laisser flotter les degrés neutres sans repère auditif face à la tonique ou à l'harmonie. Solution : chantez mentalement la note cible avant de poser le doigt.",
        "repertoireListenFor": [
          "Remarquez la constance de l'intention de justesse lorsque le discours franchit les frontières entre modalité et harmonie moderne."
        ]
      },
      "les_51_bridging_maqam_and_world_grooves": {
        "tags": [
          "Sayr & Qafla Hors Tradition",
          "Cycles Rythmiques Mondiaux",
          "Identité du Oud",
          "Improvisation Consciente"
        ],
        "structure": "Intégrer le Oud à d'autres esthétiques ne signifie pas renier sa grammaire : développement graduel du motif (Sayr), jeu des pôles modaux et conclusion claire (Qafla) donnent de la profondeur aux rythmes méditerranéens, brésiliens ou contemporains.",
        "temperament": "La signature du Oud tient à la posture, à l'angle de la Risha, au choix entre cordes à vide et doigtées et à l'écoute de la résonance ; préserver ces fondations garde l'instrument reconnaissable partout.",
        "pitfall": "Imiter superficiellement les tics d'une guitare au détriment du souffle propre au Oud. Solution : assimilez rythme et harmonie du style tout en phrasant en oudiste.",
        "repertoireListenFor": [
          "Notez comment chaque artiste préserve sa signature sonore à travers tempos, harmonies et formations variés."
        ]
      },
      "les_52_suznak_hijaz_kar_mirror": {
        "tags": [
          "Maqam Suznak",
          "Hijaz Kar",
          "Jins Rast + Hijaz",
          "Comparateur Diff"
        ],
        "structure": "Suznak réunit Jins Rast (C–D–E-–F–G) à l'étage inférieur et Jins Hijaz (G–Ab–B–C) sur la 5te (Ghammaz). Hijaz Kar reflète Jins Hijaz aux deux étages (C–Db–E–F et G–Ab–B–C).",
        "temperament": "Dans Suznak, le 3- (E-) conserve le recul microtonal de Rast (-8¢), tandis que b6 (Ab) descend légèrement (-10¢) et la sensible 7 (B) monte (+8¢) pour adoucir la seconde augmentée.",
        "pitfall": "Jouer Suznak comme Hijaz Kar dès le départ en gommant la sérénité initiale du pentacorde Rast avant de dévoiler le Hijaz supérieur.",
        "repertoireListenFor": [
          "L'ouverture posée en Rast puis l'éclat dramatique soudain au franchissement du Ghammaz G.",
          "La symétrie des deux sauts Hijaz (Db–E et Ab–B) en écho entre grave et aigu."
        ]
      },
      "les_53_bayati_shuri_nahawand_murassah": {
        "tags": [
          "Bayati Shuri",
          "Nahawand Murassah",
          "5te Diminuée (b5)",
          "Jins + Jins"
        ],
        "structure": "Bayati Shuri unit Jins Bayati (D–E-–F–G) et Jins Hijaz sur la 4te juste (G–Ab–B–C). Nahawand Murassah applique la même formule sur une base mineure (C–D–Eb–F + F–Gb–A–Bb).",
        "temperament": "Sur la 2de neutre de Bayati (E-, -12¢), évitez de glisser vers Eb (Kurd) ; dans le Jins Hijaz supérieur, resserrez b5 (-10¢) pour renforcer son attraction vers le 4e degré.",
        "pitfall": "S'attarder sur la quinte diminuée (b5) comme sur un appui stable au lieu de la résoudre sur le Ghammaz (4e degré).",
        "repertoireListenFor": [
          "Le contraste saisissant entre la douceur de D–E-–F et l'embrasement G–Ab–B.",
          "La teinte « sertie de joyaux » de Gb–A au-dessus du tétracorde mineur."
        ]
      },
      "les_54_athar_kurd_jiharkah_saba_zamzam": {
        "tags": [
          "Athar Kurd",
          "Jiharkah",
          "Saba Zamzam",
          "12-TET vs 24-TET"
        ],
        "structure": "Athar Kurd (1–b2–b3–#4–5–b6–7–8) et Saba Zamzam (1–b2–b3–b4–5–b6–b7–8) évoluent en 12-TET avec un phrasé arabe authentique ; Jiharkah (F) mêle base majeure et 7- (E-) ascendant.",
        "temperament": "Même sans quarts de ton à la base, Athar Kurd gagne en relief en haussant légèrement #4 et 7 comme sensibles, tandis que Jiharkah applique -8¢ sur le 7e degré neutre.",
        "pitfall": "Jouer Saba Zamzam comme un phrygien ordinaire sans souligner la quarte diminuée (b4 = Gb) ni le Ghammaz sur la tierce mineure (F).",
        "repertoireListenFor": [
          "Le souffle cinématographique du saut b3–#4–5 typique du répertoire cairote.",
          "La clarté de Fa majeur adoucie par le 7- microtonal à la montée."
        ]
      },
      "les_55_baghdad_jurjina_10_8": {
        "tags": [
          "Iqa' Jurjina",
          "10/8",
          "École de Bagdad",
          "Espace & Silence"
        ],
        "structure": "Jurjina partage 10 croches en appuis asymétriques (D·T D·T ·T··), pilier des chants irakiens, pesrevs et solos de Oud contemporains.",
        "temperament": "En Maqam Bayati sur Jurjina, respirez sur la 2de neutre (2-) aux temps 8–10 en laissant la résonance du bois habiter les silences finaux.",
        "pitfall": "Précipiter les deux derniers temps de pause (9 et 10) au point de raccourcir le cycle en 8/8 par réflexe binaire.",
        "repertoireListenFor": [
          "L'économie de notes et la précision chirurgicale de la main droite sur le balancement 10/8."
        ]
      },
      "les_56_istanbul_aqsaq_9_8_53tet": {
        "tags": [
          "53-TET Ottoman",
          "Commas (22,64¢)",
          "Iqa' Aqsaq (9/8)",
          "Segâh"
        ],
        "structure": "La théorie ottomane divise l'octave en 53 commas (22,64¢ chacun) : un ton vaut 9 commas (~204¢), le demi-ton bakiye 4 commas (~91¢) et Segâh (3-) 17 commas (~385¢). Aqsaq groupe 9/8 en 2+2+2+3.",
        "temperament": "Basculer 24-TET Arabe ↔ 53-TET Ottoman dans le Lab Modal révèle aussitôt pourquoi le Rast d'Istanbul brille davantage sur sa tierce que celui du Caire ou d'Alep.",
        "pitfall": "Monter le doigt pour le Segâh turc tout en oubliant que le dernier groupe d'Aqsaq (temps 7–8–9) compte 3 croches et non 2.",
        "repertoireListenFor": [
          "L'intonation haute et cristalline du Segâh associée au rebond 2+2+2+3 de l'Aksak."
        ]
      },
      "les_57_cairo_masmudi_kabir_zalzal": {
        "tags": [
          "Masmudi Kabir (8/4)",
          "Wahda (4/4)",
          "Intonation Zalzal (11/9)",
          "Tarab"
        ],
        "structure": "Masmudi Kabir déploie la mesure sur 8/4 (16 temps) avec deux Dums solennels en ouverture, offrant un cadre majestueux aux phrases de long souffle.",
        "temperament": "Dans le profil Juste / Zalzal (Al-Farabi, Xe s.), la quinte juste monte de +2¢ (3/2 = 702¢), la quarte descend de -2¢ (4/3 = 498¢) et la tierce neutre se cale sur 11/9 (347,4¢), limitant les battements contre le Drone.",
        "pitfall": "Perdre le compte interne au milieu des 16 pulsations de Masmudi Kabir et anticiper le retour du 1er Dum.",
        "repertoireListenFor": [
          "La noblesse des deux Dums ouverts portant des phrases lentes et ornementées."
        ]
      },
      "les_58_persian_dastgah_shur_koron": {
        "tags": [
          "Dastgah Shur",
          "Barbat Persan",
          "Koron (2-)",
          "Gusheh"
        ],
        "structure": "Dastgah Shur s'organise sur 1–2-–b3–4–5–b6–b7–8, partageant son tétracorde inférieur avec Bayati tout en se déployant par cellules traditionnelles (Radif / Gusheh) centrées sur la note témoin (Shahed).",
        "temperament": "Le koron persan situe le 2e degré entre 130¢ et 150¢ (proche du 2- de Bayati) ; gardez une quarte juste pure et une légère souplesse descendante sur b6.",
        "pitfall": "Parcourir la gamme de haut en bas au lieu de broder de petites cellules de 3–4 notes revenant régulièrement au Qarar.",
        "repertoireListenFor": [
          "L'attaque veloutée de la Risha persane et les retours méditatifs sur le 2e degré koron."
        ]
      },
      "les_59_maghreb_gnawa_chaabi_6_8": {
        "tags": [
          "Maghreb",
          "Chaabi / Gnawa (6/8)",
          "Pentatonique aux Bourdons",
          "Polyrythmie"
        ],
        "structure": "Le groove Chaabi/Gnawa (6/8) confie des ostinatos pentatoniques (1–b3–4–5–b7) aux bourdons graves du Oud, évoquant le Guembri nord-africain avec des réponses percussives dans le médium.",
        "temperament": "Justesse 12-TET nette sur les pentatoniques, avec une attaque franche près du chevalet pour détacher les graves dans le 6/8.",
        "pitfall": "Laisser les bourdons graves se superposer en brouillard sonore : étouffez légèrement de la main gauche entre les attaques du riff.",
        "repertoireListenFor": [
          "La rencontre du Oud marocain et des ostinatos hypnotiques en 6/8."
        ]
      },
      "les_60_indian_raga_bhairav_drone_meend": {
        "tags": [
          "Raga Bhairav",
          "Dastgah Chahargah",
          "Drone / Alap",
          "Meend / Zahfa"
        ],
        "structure": "Raga Bhairav (Sa–re–Ga–Ma–Pa–dha–Ni–Sa = 1–b2–3–4–5–b6–7–8) oppose la gravité de b2/b6 à l'éclat de 3/7 dans un Alap libre sur Drone.",
        "temperament": "Essayez le profil Juste / Zalzal dans le Lab Modal : la quinte pure (3/2) et la quarte pure (4/3) se fondent presque sans battement dans le Drone en C.",
        "pitfall": "Jouer trop vite et sans glissés (Zahfa) : dans Raga Bhairav, la liaison fluide sur une même corde prime sur la vélocité.",
        "repertoireListenFor": [
          "L'oscillation patiente (Andolan) sur b2 et b6 portée par le Drone continu."
        ]
      },
      "les_61_dulab_loop_risha_mastery": {
        "tags": [
          "Studio de Dulab",
          "Risha (↓/↑)",
          "Boucle Progressive",
          "Répertoire Classique"
        ],
        "structure": "Les 6 Dulabs classiques de l'application (Rast, Bayati, Hijaz, Nahawand, Kurd et Huzam) condensent l'identité de chaque Maqam en 10–12 pas avec sens exact de Risha (↓ Sadda / ↑ Radda).",
        "temperament": "Chaque Dulab hérite automatiquement du diapason A4 actif et des déviations microtonales (24-TET, 53-TET ou .scl) du Maqam sélectionné.",
        "pitfall": "Passer à 1.0× avant d'avoir intégré les coups remontants ↑ (Radda) sur les contretemps de demi-temps (½).",
        "repertoireListenFor": [
          "La cohésion à l'unisson de l'ensemble ouvrant le Maqam avant l'entrée du soliste."
        ]
      },
      "les_62_motif_recorder_melograph_xray": {
        "tags": [
          "Enregistreur de Motifs",
          "Mélographe (CSV/JSON)",
          "Entraîneur Auditif",
          "Auto-évaluation"
        ],
        "structure": "Boucle complète de pratique délibérée : 1) enregistrez un motif sur le manche (#mot=...), 2) travaillez-le en boucle sur l'Iqa', 3) mesurez votre jeu au Rayons-X (Mélographe) et 4) validez tierces et Ajnas au Oud dans l'Entraîneur Auditif.",
        "temperament": "Suivez votre écart moyen absolu (|¢|) d'une séance à l'autre via l'export CSV du Mélographe ; rester sous 12¢ sur les quarts de ton témoigne d'une excellente maîtrise.",
        "pitfall": "Laisser le synthétiseur trop fort dans la pièce pendant la détection au micro : utilisez un casque ou une ligne DI pour une lecture fiable.",
        "repertoireListenFor": [
          "La stabilité des degrés piliers (Qarar et Ghammaz) face à l'expressivité du b2."
        ]
      },
      "les_63_daw_midi_24tet_scala_workflow": {
        "tags": [
          "MIDI 24-TET (.mid)",
          "Pitch Bend 14 bits",
          "Scala (.scl)",
          "Production DAW"
        ],
        "structure": "L'exportateur SMF produit des fichiers .mid Type 0 avec message RPN 0,0 (±2 demi-tons) et événements Pitch Bend avant chaque hauteur microtonale, permettant d'arranger cordes, pianos ou synthétiseurs en 24-TET et 53-TET.",
        "temperament": "Tout fichier Scala (.scl) importé dans le Lab Modal est converti en déviations précises en cents valables tant pour le synthétiseur interne que pour les exports .mid.",
        "pitfall": "Importer un .mid microtonal dans un synthétiseur réglé sur ±12 demi-tons au lieu de ±2 : réglez-le sur ±2 pour une justesse exacte.",
        "repertoireListenFor": [
          "La manière dont le phrasé microtonal du Oud s'intègre organiquement aux arrangements modernes et au studio."
        ]
      }
    }
  },
  "ar": {
    "modules": {
      "mod_foundation": {
        "title": "1. الأساسيات ونظام 12-TET",
        "subtitle": "أتقن الأوتار المطلقة والوضعية الأولى والمقامات الثابتة قبل الدخول في أرباع التون."
      },
      "mod_ajnas": {
        "title": "2. عالم الأجناس",
        "subtitle": "توقف عن حفظ السلالم الطويلة: فكّر بكتل من 3 إلى 5 نغمات واضبط أرباع التون الأولى."
      },
      "mod_sayr_rhythm": {
        "title": "3. السير اللحني والإيقاع",
        "subtitle": "حوّل السلالم إلى موسيقى: اربط الجنس السفلي بالعلوي واتبع السير وتفاعل مع نبض الإيقاع."
      },
      "mod_mobility_mod": {
        "title": "4. الحركة على الزند والتحويل المقامي",
        "subtitle": "تجاوز الوضعية الأولى عبر التوحيد ونقاط الارتكاز، وتعلم التحويل المقامي من الغماز."
      },
      "mod_technique_textures": {
        "title": "5. التقنية والزخارف والنسيج الصوتي",
        "subtitle": "طوّر تقنية التناوب الوتري والزحفة الميكروتونية والوعي بالنبرة بين مدارس العود."
      },
      "mod_expressive_maqamat": {
        "title": "6. المقامات التعبيرية والإيقاعات المركبة",
        "subtitle": "استكشف المقامات العاطفية العميقة مثل الصبا والهزام مع الدورات الإيقاعية المركبة."
      },
      "mod_harmony_voicings": {
        "title": "7. الهارموني المقامي والتآلفات المفتوحة",
        "subtitle": "استكشف التآلفات المفتوحة والثلاثيات المحايدة والقفلات المقامية مع الحفاظ على نقاء العود."
      },
      "mod_upper_register_transposition": {
        "title": "8. منطقة الجواب والتصوير المقامي",
        "subtitle": "اكتسب الثقة فوق الصدر (الوضعية الثالثة)، واستكشف النكريز والتصوير بدقة."
      },
      "mod_regional_schools": {
        "title": "9. المدارس الإقليمية والدوزانات",
        "subtitle": "تعرّف على فروق الدوزان والنبرة والجماليات بين مدارس القاهرة وإسطنبول وبغداد."
      },
      "mod_taqsim_mastery": {
        "title": "10. معمارية التقاسيم والإتقان",
        "subtitle": "ابنِ تقاسيم كاملة ذات قوس درامي وتحويلات مترابطة وإنصات عميق."
      },
      "mod_world_western_modes": {
        "title": "11. الأنماط الغربية والفولك والروك المقامي",
        "subtitle": "اعزف العود في الأنماط الدياتونية والقرارات المفتوحة دون فقدان هويته الصوتية."
      },
      "mod_world_blues_pentatonics": {
        "title": "12. البلوز والسلالم الخماسية والنغمات المحايدة",
        "subtitle": "اربط العود بالسلالم الخماسية والـ Blue Notes المحايدة وإيقاعات السؤال والجواب."
      },
      "mod_world_mediterranean_flamenco": {
        "title": "13. المتوسط والأندلس والفلامنكو",
        "subtitle": "استكشف القفلات الأندلسية واللمسة السريعة وإيقاعات شرق المتوسط."
      },
      "mod_world_modal_jazz": {
        "title": "14. الجاز المقامي وثلاثي العود المعاصر",
        "subtitle": "التفاعل المقامي وأربيجات السابعة والإنصات الجماعي في الموسيقى المعاصرة."
      },
      "mod_world_brazilian_music": {
        "title": "15. الموسيقى البرازيلية على العود: الشمال الشرقي، الشورو والبوسا",
        "subtitle": "أدخل العود في الإيقاعات والأنماط والخطوط التوافقية البرازيلية بطبيعية."
      },
      "mod_world_lute_synthesis": {
        "title": "16. الموسيقى القديمة (اللوت) والتركيب العالمي",
        "subtitle": "اربط العود بالكونترابنط والمقدمات المتفرقة والتركيب الإبداعي بين التقاليد."
      },
      "mod_world_stylistic_integration": {
        "title": "17. التكامل الأسلوبي والصوت متعدد الأنماط",
        "subtitle": "كيّف النبرة وأرباع التون والقرارات ليتناغم العود عبر مختلف الأساليب دون فقدان هويته."
      },
      "mod_mastery_compound_maqamat": {
        "title": "فصل 18 · المقامات المركبة والعائلات المتداخلة",
        "subtitle": "ادمج أجناساً من عائلات مختلفة (راست + حجاز، بياتي + حجاز، نهاوند + b5) عبر المقارن والمنشئ."
      },
      "mod_mastery_odd_meters_tuning": {
        "title": "فصل 19 · الموازين العرجاء ومدارس الدوزان التاريخية (53-TET)",
        "subtitle": "أتقن الإيقاعات المركبة من بغداد وإسطنبول والقاهرة (جرجينة 10/8، أقصاق 9/8، مصمودي كبير 8/4) مع 53-TET وزلزل."
      },
      "mod_world_silk_road_maghreb": {
        "title": "فصل 20 · طريق الحرير، المغرب العربي والهند",
        "subtitle": "اربط العود بالتقاليد الشقيقة: البربط الفارسي (دستكاه شور)، إيقاعات 6/8 المغاربية (الشعبي/كناوة) وراغا بهايراف."
      },
      "mod_world_studio_repertoire": {
        "title": "فصل 21 · الاستوديو: الدولاب، الميلوغراف والعمل مع DAW",
        "subtitle": "حوّل التطبيق إلى مختبر متكامل: دواليب مع الريشة (↓/↑)، مسجل الجمل، مسح التقاسيم وتصدير MIDI 24-TET."
      }
    },
    "lessons": {
      "les_01_open_first_pos": {
        "title": "الأوتار المطلقة والوضعية الأولى",
        "summary": "زند العود خالٍ من الدساتين، غير أن أوتاره الستة تنتظم وفق منطق واضح من الرابعـات التامة (C–F–A–d–g–c) مع فاصل ثالثة كبيرة واحد بين F وA.",
        "task": "طبّق الإعداد واعزف أولاً النغمات الموسومة بالإصبع 0 (الوتر المطلق) عند الأنف (ANF). بعد ذلك اصعد نغمةً فنغمة باستخدام الأصابع 1 و2 و3 داخل الوضعية الأولى.",
        "earTip": "أبقِ الإبهام خلف الزند بمحاذاة علامة ▲ الإبهام (3q)، واستمع إلى رنين الأوتار المطلقة كمرجع ثابت لضبط الدوزان."
      },
      "les_02_ajam_major": {
        "title": "مقام العجم (السلم الكبير العربي)",
        "summary": "يعادل مقام العجم السلم الكبير الغربي (12-TET)، مما يتيح لك معايرة أبعاد الأتون وأنصافها بدقة قبل الانتقال إلى أرباع الأتون.",
        "task": "اعزف السلم كاملاً في الوضعية الأولى متتبعاً جوهرة الياقوت (القرار C) وجوهرة الكهرمان (الغمّاز G). انقر على النغمات في المدرّج الموسيقي لتأكيد موضع كل نغمة على الزند.",
        "earTip": "اضغط زر ▶ في شريحة «I · الوضعية 1» للاستماع إلى كامل المجال الصوتي المتاح دون تحريك اليد اليسرى."
      },
      "les_03_nahawand_kurd": {
        "title": "مقام النهاوند وعالم الصغير",
        "summary": "مقام النهاوند (الصغير الهارموني/الطبيعي) ومقام الكرد هما الركيزتان الصغيرتان في نظام 12-TET. في النهاوند تصعد الدرجة السابعة حسّاسة (7) وتهبط طبيعية (b7).",
        "task": "تدرّب على الدرجات 1 – 2 – b3 – 4 – 5 من درجة C في الوضعية الأولى، ثم افتح «المقامية» في الشريط العلوي وبدّل بين ↑ الصعود و↓ الهبوط لملاحظة تحوّل B إلى Bb.",
        "earTip": "نصيحة إضافية: بعد إتقان النهاوند من C، جرّب مقام الكرد من D؛ فكلاهما يعتمد على علامات أنصاف الأتون فقط (12-TET)."
      },
      "les_04_what_is_jins": {
        "title": "ما هو الجنس؟ (التفكير بالكتل)",
        "summary": "في الموسيقى العربية ينشأ كل مقام من تآلف وحدتين أو أكثر تُسمّى الأجناس (مفردها جنس). إتقان جنس واحد من 4 أو 5 نغمات يفتح لك أبواب عشرات المقامات.",
        "task": "تأمّل جنس النهاوند (1 – 2 – b3 – 4 – 5) منفرداً على الزند. بدلاً من عزف الديوان كاملاً، ارتجل جملاً قصيرة بهذه النغمات الخمس مع الاستقرار دائماً على 1 (الياقوت) أو 5 (الكهرمان).",
        "earTip": "غنِّ كل درجة أثناء العزف؛ فالشعور بجاذبية الجنس يزيل التردد أثناء الارتجال."
      },
      "les_05_jins_rast": {
        "title": "جنس الراست — الثالثة المحايدة (3-)",
        "summary": "أهلاً بك في نظام 24-TET. تشير النجمة الأرجوانية (۞) إلى الدرجة 3- (E- سيكاه): وهي نغمة متوسطة تقع تماماً بين Eb (الصغيرة) وE الطبيعية (الكبيرة).",
        "task": "شغّل وتر الارتكاز (Drone) على C وبدّل ببطء بين D (الوتر الثالث مطلقاً) وE- (النجمة على الوتر الثالث عند الدليل 3q) وF، وراقب علامة نصف البيمول على المدرّج.",
        "earTip": "إذا بدت النغمة حزينة كالصغيرة فقدّم الإصبع 1 بضعة مليمترات؛ وإذا بدت مشرقة كالكبيرة فتراجع قليلاً."
      },
      "les_06_jins_bayati": {
        "title": "جنس البياتي — الثانية المحايدة (2-)",
        "summary": "يستخدم الجنس الأكثر شيوعاً في الموسيقى العربية نغمة E- الربع تونية نفسها، لكنها تعمل هنا كدرجة ثانية محايدة (2-) فوق قرار D (الدوكاه)، فتمنح اللحن شجناً حميماً.",
        "task": "اجعل الوتر الثالث المطلق (D) قراراً واعزف الخلية 1 – 2- – b3 – 4 (D – E- – F – G) بالأصابع 0 – 1 – 2 – 0 (الوتر الثاني مطلقاً).",
        "earTip": "مع تشغيل الارتكاز على D، استقرّ على F (b3) ثم اهبط نحو D مارّاً بتمهّل عبر E- (2-)."
      },
      "les_07_maqam_rast": {
        "title": "مقام الراست — الصعود والهبوط والسير",
        "summary": "المقام ليس مجرد سلم بل سلوك لحني متكامل (سير). يصعد الراست بالدرجة السابعة المحايدة (B- أوج) ويهبط مستبدلاً إياها بالسابعة الصغيرة (Bb عجم).",
        "task": "تتبّع الأسهم المرقّمة ①→②→③ المرسومة على الزند (الجملة 1. الاستهلال)، واضغط «▶ استمع للمثال» لمتابعة الجملة نغمةً نغمة على المدرّج والزند.",
        "earTip": "تدرّب على مراحل السير الثلاث: 1. الاستهلال (الافتتاح)، 2. الغمّاز (الذروة على الدرجة الخامسة)، و3. القفلة (الهبوط الختامي)."
      },
      "les_08_maqam_hijaz": {
        "title": "مقام الحجاز — قفزة b2–3",
        "summary": "يمتاز مقام الحجاز على D ببعد الثانية الزائدة بين Eb (b2) وF# (3). في الأداء الكلاسيكي ترتفع Eb قليلاً وتنخفض F# قليلاً مقارنة بالبيانو.",
        "task": "مع إظهار أرقام الأصابع، درّب الامتداد بين الإصبع 1 (Eb عند 2q) والإصبع 3 (F# عند 8q) على الوتر الثالث (d)، مع الارتكاز الدائم على الدرجة الرابعة G (الغمّاز).",
        "earTip": "لا تشدّ المعصم؛ أرخِ الإبهام واستخدم الإصبع 3 بدلاً من 2 للوصول إلى F# بثبات."
      },
      "les_09_sayr_maqsum": {
        "title": "القفلة على إيقاع المقسوم (4/4)",
        "summary": "إيقاع المقسوم (دم–تك · تك دم · تك ·) هو العمود الفقري للإيقاع العربي. التمرّن على القفلات فوق الدورة الإيقاعية يرسّخ الإحساس بالهبوط على النبرة الأولى.",
        "task": "شغّل إيقاع المقسوم بسرعة 86 BPM واعزف الجملة 3. القفلة لمقام البياتي بحيث تحطّ النغمة الختامية D (القرار) تماماً على أول «دم».",
        "earTip": "استخدم ضربة الريشة الهابطة (صدّ) مع ضربات «الدم» الغليظة، والريشة المتبادلة في المقاطع السريعة."
      },
      "les_10_unison_bridges": {
        "title": "جسور التوحيد (=1، =2، =3)",
        "summary": "يمكن عزف النغمة نفسها مطلقةً على وتر أو مغموزةً على الوتر الأغلظ المجاور له. تتيح جسور التوحيد هذه مراجعة الدوزان وتنويع اللون الصوتي.",
        "task": "على كامل الزند، انقر على الشرائح المصغّرة «=1ª» أو «=2ª» أو «=3ª» فوق الجواهر للاستماع إلى التوحيد ومشاهدة قوس الوصل.",
        "earTip": "عزف النغمة مغموزةً على الوتر الثاني بدلاً من الوتر الأول المطلق يمنح صوتاً مخملياً أدفأ ويسمح بالاهتزاز (الفيبراتو)."
      },
      "les_11_hand_shifts": {
        "title": "نقل الوضعية (الثانية الوسطى والثالثة الصدر)",
        "summary": "عند الصعود بعد الوضعية الأولى (حتى التقاء الزند بالوجه عند 10q)، تنزلق اليد ككتلة واحدة إلى الوضعية الثانية (II) والثالثة (III) محافظةً على توازن الأصابع الأربعة.",
        "task": "انقر على محاور الانتقال «⇄P2» و«⇄P3» أو على شرائح «II · الوضعية 2» و«III · الوجه» لاستكشاف حركة الإبهام والاستماع إلى كل منطقة.",
        "earTip": "أزلق الإبهام مع الإصبع الأول دون شدّ الزند أثناء الانتقال نحو الخط المتقطع لمفصل الوجه (10q)."
      },
      "les_12_modulation_ghammaz": {
        "title": "التحويل عبر الغماز (راست ← سوزناك)",
        "summary": "الغمّاز (الجوهرة الكهرمانية) هو المفصل الذي يلتقي عنده الجنس الأول بالثاني. تبديل الجنس العلوي من الراست إلى الحجاز على الدرجة الخامسة (G) يولّد فوراً مقام السوزناك الشهير.",
        "task": "طبّق مقام الراست على C واستمع إلى الجملة 2. الغمّاز، ثم افتح رادار الانتقال المقامي لاختبار جنس الحجاز على G قبل العودة إلى القرار.",
        "earTip": "هذه الرحلة ذهاباً وإياباً (القرار ← الغمّاز ← جنس جديد ← القرار) هي العمود الفقري لكل تقسيم تقليدي."
      },
      "les_13_bariolage_pedal": {
        "title": "البريولاج والقرار على الوتر المطلق",
        "summary": "التناوب بين وتر مطلق مستمر كارتكاز وخط لحني متحرك يصنع نسيجاً من صوتين على العود بانسيابية إيقاعية لافتة.",
        "task": "تدرّب على التناوب بين نغمات اللحن المغموزة والوتر المطلق المساند، مع إبقاء صوت الارتكاز أخفض من الخط الرئيسي.",
        "earTip": "وضوح الباريولاج يقوم على الفارق الديناميكي بين اللحن (واضح وثابت) ووتر الارتكاز (خفيف وهادئ)."
      },
      "les_14_zahfa_microtonal": {
        "title": "الزحفة ومقام السيكاه (القرار المحايد E-)",
        "summary": "في مقام السيكاه يستقر القرار على الدرجة المحايدة E-. وتمنح الزحفة القصيرة الدقيقة طابعاً غنائياً وثباتاً للمركز الربع توني.",
        "task": "استكشف ثلاثي السيكاه والصعود نحو الدرجة الخامسة، ولاحظ كيف تعزّز الزحفة الوجيزة وضوح ربع التون.",
        "earTip": "ثبّت الإصبع في مركز نغمة الوصول مباشرةً بعد الزحفة حتى لا تضيع دقة الطبقة."
      },
      "les_15_syrian_vs_egyptian": {
        "title": "النبرة والنطق: السوري ضد المصري",
        "summary": "تغيير موضع ضرب الريشة بين الفرس والشمسية يبدّل بريق العود وحدة النبر وطول الرنين فوق المقام نفسه.",
        "task": "قارن بين العزف الواضح الجاف قرب الفرس والعزف الدافئ المتصل قرب الشمسية.",
        "earTip": "اضبط موضع الريشة بما يناسب فراغ التوزيع الموسيقي وطبيعة الجملة اللحنية."
      },
      "les_16_maqam_saba": {
        "title": "مقام الصبا والرابعة الناقصة",
        "summary": "يجمع مقام الصبا بين رهافة الثانية المحايدة (2-) وتوتر الرابعة الناقصة، ليصوغ جملاً مشحونة بكثافة عاطفية عميقة.",
        "task": "استمع إلى جمل الصبا واعزفها مع العناية بالبعد الضيق عند الاستقرار وبالفراغات بين الجمل.",
        "earTip": "دع الجمل تتنفّس؛ فتعبيرية الصبا تفقد عمقها إذا عُزفت على عجل."
      },
      "les_17_maqam_huzam_samai": {
        "title": "مقام الهزام والميزان المركب (10/8)",
        "summary": "دمج لون مقام الهزام مع دورات 10/8 (مثل السماعي الثقيل) يدرّب الأذن على النبرات غير المتماثلة واستقرار الصياغة اللحنية.",
        "task": "تدرّب على الجمل فوق ميزان 10/8 مستشعراً تقسيماته الداخلية دون اختصار أزمنة السكتات.",
        "earTip": "احسب التقسيمات الداخلية بانسياب طبيعي بدلاً من إقحام إحساس 4/4."
      },
      "les_18_nawa_athar_finale": {
        "title": "مقام نوى أثر وإيقاع الملفوف",
        "summary": "يقدّم مقام النوى أثر تبايناً بعدياً قوياً في نظام 12-TET ويكتسب اندفاعاً إيقاعياً حياً فوق إيقاع الملفوف الرشيق.",
        "task": "درّب الأصابع داخل القالب المتحرك واربط موتيفات إيقاعية واضحة بنبض الملفوف.",
        "earTip": "حافظ على دقة ضبط النغمات المحوّلة حتى في المقاطع الأسرع."
      },
      "les_19_modal_chords_voicing": {
        "title": "التآلفات المفتوحة ونقاء الأوتار",
        "summary": "اختيار تآلفات مفتوحة (نغمة واحدة لكل وتر أو خامسات ورابعات) يمنع تداخل الأوتار المزدوجة في العود ويحفظ صفاء الصوت.",
        "task": "استمع إلى التآلف واعزفه بفصل كل وتر أولاً للتأكد من نقاء كل صوت قبل العزف المتزامن.",
        "earTip": "نغمات أقل بتوزيع متسع تبدو على العود أنقى بكثير من التآلفات المغلقة الكثيفة."
      },
      "les_20_neutral_rast_triad": {
        "title": "الثلاثية المحايدة ولون الراست",
        "summary": "الجمع بين القرار والثالثة المحايدة والخامسة يبتكر لوناً هارمونياً فريداً يتجاوز الثنائية الصارمة بين الكبير والصغير.",
        "task": "اعزف التآلف مفككاً ببطء (أربيج) منصتاً إلى تموضع الثالثة المحايدة بين القرار والخامسة.",
        "earTip": "صفاء الثالثة المحايدة يرسّخ الهوية المقامية بوضوح في السياقات المفتوحة."
      },
      "les_21_cadence_qafla_seq": {
        "title": "القفلات المقامية وحركة الأصوات",
        "summary": "تُظهر التتابعات القفلية كيف تقود الدرجات المتجاورة والمراكز المقامية أذن المستمع بسلاسة نحو الاستقرار.",
        "task": "تابع خطوات القفلة ملاحظاً النغمات المشتركة التي تبقى ثابتة وتلك التي تتحرك بالدرجة المتصلة.",
        "earTip": "تسيير الأصوات بنعومة يحفظ ترابط اللحن حتى مع تغيّر التآلفات."
      },
      "les_22_pos_third_body": {
        "title": "الوضعية الثالثة فوق الصدر (الجواب)",
        "summary": "في منطقة الوجه تتقارب المسافات بين النغمات فعلياً ويكتسب الصوت إشراقاً حاداً يلائم ذروات اللحن.",
        "task": "استكشف نغمات الوضعية الثالثة مع إبقاء الإبهام مرتكزاً بخفة واليد مسترخية.",
        "earTip": "كلما ارتفعت الطبقة ازداد اعتماد كل مليمتر من حركة الإصبع على قيادة الأذن."
      },
      "les_23_maqam_nikriz": {
        "title": "مقام النكريز والتباينات المقامية",
        "summary": "يجمع النكريز بين قوة أبعاد جنسه السفلي واتساع التعبير في طبقته العليا، فاتحاً آفاقاً رحبة للصياغة اللحنية.",
        "task": "اعزف سلم النكريز وجرّب جملاً تناوب بين القرار الغليظ والارتكاز على الدرجة الخامسة.",
        "earTip": "أكّد القرار في القفلات حتى يظل المركز المقامي واضحاً."
      },
      "les_24_transposition_ayyub": {
        "title": "التصوير المقامي على إيقاع الأيوب",
        "summary": "تصوير المقام على درجة قرار أخرى فوق إيقاع مستمر ينمّي استقلالية الأصابع ومرونة الأذن.",
        "task": "اعزف الحجاز على درجة G فوق نبض الأيوب محافظاً على الرسم البعدي نفسه وثبات النبض.",
        "earTip": "اصغِ إلى الأبعاد نسبةً إلى القرار الجديد بدلاً من الاعتماد على مواضع الأصابع القديمة."
      },
      "les_25_egyptian_cairo_school": {
        "title": "دوزان وجماليات مدرسة القاهرة (D–G–A–d–g–c)",
        "summary": "يقرّب الدوزان المصري أوتار القرار الغليظة من أهم القرارات والغمّازات في التراث القاهري، مما يمنح العود صوتاً ممتلئاً وغنائياً.",
        "task": "استكشف دوزان D–G–A–d–g–c منصتاً إلى رنين الأوتار الغليظة بالتكامل مع جمل مقام البياتي.",
        "earTip": "وظّف أوتار القرار المطلقة بقصد تعبيري متزن دون المبالغة في الجهارة."
      },
      "les_26_turkish_istanbul_school": {
        "title": "دوزان ونطق مدرسة إسطنبول",
        "summary": "يرفع الدوزان التركي شدّ الأوتار ووضوح الجرس، مما يخدم دقة النطق والزخارف السريعة والرشاقة الإيقاعية.",
        "task": "استمع إلى المقام واعزفه بالدوزان التركي متأملاً نقاء التقطيع وانسياب الصياغة اللحنية.",
        "earTip": "أبقِ الريشة خفيفة ومنضبطة للحفاظ على صفاء كل نغمة."
      },
      "les_27_iraqi_baghdad_school": {
        "title": "دوزان بغداد والنقاء المكاني",
        "summary": "يوسّع الدوزان العراقي المدى الحاد ويبرز الصفاء الصوتي وقيمة الصمت والإنصات المتأني لكل نغمة.",
        "task": "اعزف جملاً قصيرة تاركاً بينها سكتات واضحة لتتذوّق الرنين الطبيعي لصندوق العود.",
        "earTip": "الصمت بين الجمل شريك أساسي في التعبير تماماً كالنغمات المعزوفة."
      },
      "les_28_taqsim_architecture": {
        "title": "القوس الدرامي للتقاسيم",
        "summary": "يبني التقسيم الناجح التوتر والاستقرار تدريجياً عبر الزمن: استهلال واضح، وتطوير، وذروة، وقفلة واعية.",
        "task": "اتبع مسار السير وجرّب بناء جملة تتدرّج صعوداً في الطبقة قبل أن تهبط للاستقرار.",
        "earTip": "خطّط لمحطة وصول الجملة قبل الانطلاق نحو الطبقة الأكثر حدة."
      },
      "les_29_chained_modulation": {
        "title": "التحويلات المتسلسلة والعودة للقرار",
        "summary": "التنقل بين ألوان مقامية متتابعة والرجوع الواضح إلى المركز الأصلي يمنح المقطوعة تنوّعاً دون فقدان وحدتها.",
        "task": "استكشف رادار الانتقال المقامي انطلاقاً من المركز النشط وتدرّب على العودة المحكمة إلى نقطة البداية.",
        "earTip": "يكتسب كل انتقال معناه الكامل حين يكون له مدخل واضح وتطوير وعودة مقنعة."
      },
      "les_30_master_recital": {
        "title": "الخلاصة الكلاسيكية: التقاسيم والإيقاع المركب",
        "summary": "اجمع بين الإصغاء الربع توني والصياغة اللحنية والإيقاع المركّب في جلسة شاملة داخل الوضع الغامر.",
        "task": "طبّق الإعداد وشغّل الإيقاع متى شئت، ثم ارتجل جامعاً بين الغنائية ودقة التقطيع والقفلة الواضحة.",
        "earTip": "ثق بأذنك وتنفّس الجملة أكثر من اعتمادك على السرعة."
      },
      "les_31_dorian_aeolian_folk": {
        "title": "النمط الدوري والفولك المقامي",
        "summary": "يجمع مقام الدوريان بين الشجن الصغير والدرجة السادسة الكبيرة المشرقة، مما ينسجم مع أوتار الارتكاز المفتوحة والألحان الفولكلورية.",
        "task": "اعزف موتيفات في الدوريان بالتناوب بين النغمات المغموزة والأوتار المطلقة المساندة.",
        "earTip": "أبرز السادسة الكبيرة لترسيخ هوية الدوريان في اللحن فوراً."
      },
      "les_32_lydian_mixolydian_open": {
        "title": "الليدي والميكسوليدي في الفضاء المفتوح",
        "summary": "يمنح الليديان (#4) والميكسوليديان (b7) أجواءً مفتوحة ومضيئة تلائم الموسيقى التصويرية والتوزيعات والارتجال المقامي.",
        "task": "جرّب جملاً طويلة ومتسعة تستكشف النغمة المميّزة لكل نمط فوق القرار.",
        "earTip": "اترك النغمات ترنّ بتمهّل لإبراز دفء خشب العود."
      },
      "les_33_power_voicings_box": {
        "title": "تآلفات الخامسة والإيقاع المقامي",
        "summary": "توفر تآلفات الخامسة التامة المفتوحة دعماً مباشراً في الإيقاعات المقامية والموسيقى المعاصرة دون تضارب هارموني.",
        "task": "تدرّب على التوزيع داخل القالب المتحرك دامجاً عبارات قصيرة مع نبرات إيقاعية واضحة.",
        "earTip": "احرص على دقة ضبط الخامسة التامة لتجنب أي اهتزاز صوتي غير مرغوب."
      },
      "les_34_pentatonics_fretless": {
        "title": "السلم الخماسي الصغير على الزند الحر",
        "summary": "تمنح الخماسية الصغيرة موتيفات مباشرة ومعبّرة للارتجال الإيقاعي والبلوز والأنماط الهجينة.",
        "task": "اعزف خلايا قصيرة بالخماسية الصغيرة مع تنويع الإيقاع والتقطيع والتكرار.",
        "earTip": "كرّر موتيفات وجيزة بتنويعات دقيقة بدلاً من الركض صعوداً وهبوطاً على السلم."
      },
      "les_35_microtonal_blue_notes": {
        "title": "الـ Blue Notes المحايدة والزحفة",
        "summary": "تقرّب الثالثة والسابعة المحايدتان التعبير الربع توني للعود من الانعطافات الغنائية في موسيقى البلوز.",
        "task": "جرّب زحفات قصيرة نحو النغمة المحايدة مع تشغيل أداة الاستماع لتثبيت الموضع الدقيق.",
        "earTip": "ينبغي أن تكون للزحفة وجهة واضحة وهبوط مستقر على النغمة الهدف."
      },
      "les_36_blues_shuffle_bass": {
        "title": "السؤال والجواب وإحساس الـ Shuffle",
        "summary": "التناوب بين جمل غنائية على الأوتار الحادة وإجابات غليظة على القرارات يبني حواراً إيقاعياً حياً على العود.",
        "task": "تدرّب على جمل سؤال في المنطقة الحادة تُجيبها نغمات غليظة منضبطة على النبض.",
        "earTip": "حافظ على نبض مسترخٍ ومتماسك داخل التأرجح الثلاثي."
      },
      "les_37_ziryab_andalusian": {
        "title": "القفلة الأندلسية والجسر التاريخي",
        "summary": "تصل القفلة الهابطة بالدرجة المتصلة التراث المقامي المتوسطي بالتتابعات الأندلسية والفلامنكو.",
        "task": "تابع خطوات القفلة مراقباً الهبوط المتدرّج في خط القرار حتى الاستقرار الختامي.",
        "earTip": "أوضح نغمة القرار عند كل انتقال لإسناد التوتر التعبيري للقفلة."
      },
      "les_38_phrygian_dom_picado": {
        "title": "الفريجي السائد والنطق الحاد",
        "summary": "يمنح النمط الفريجي السائد توتراً مقامياً قوياً ويتطلب ريشة نظيفة واضحة النطق في المقاطع السريعة.",
        "task": "تدرّب على جمل قصيرة وسلالم هابطة مع إبقاء كل نغمة صافية ومنضبطة مع الزمن.",
        "earTip": "اقتصد في حركة المعصم لتحقيق النقاء قبل السعي نحو السرعة."
      },
      "les_39_rebetiko_tsifteteli": {
        "title": "الريبيتيكو وإيقاع الشفتتلي",
        "summary": "ينسجم التأرجح الرحب لإيقاع الجفتتلي (8/4) مع الألحان التعبيرية والزخارف القصيرة ومساحات التنفس.",
        "task": "اعزف جملاً فوق الجفتتلي مستشعراً مرتكزات الإيقاع مع ترك فراغ واضح بين الأفكار اللحنية.",
        "earTip": "لا تملأ جميع الأزمنة؛ فالفراغ يُبرز جاذبية التأرجح في ميزان 8/4."
      },
      "les_40_modal_jazz_dorian": {
        "title": "الارتجال فوق مركز دوري",
        "summary": "البقاء على مركز مقامي واحد يتطلب تنوّعاً إيقاعياً وأبعاداً معبّرة وإنصاتاً للفرقة بدلاً من تبدّل التآلفات السريع.",
        "task": "طوّر موتيفات فوق الدوريان مع تنويع الإيقاع والطبقة والسكتات.",
        "earTip": "استثمر الصمت وتغيير الطبقة لتجديد الجملة اللحنية."
      },
      "les_41_seventh_chords_arpeggios": {
        "title": "أربيجات السابعة والتلوين الهارموني",
        "summary": "تفكيك التآلفات الرباعية ذات السابعة يُبرز النغمات الدليلية ويفتح آفاقاً هارمونية في الجاز والأنماط المعاصرة.",
        "task": "اعزف التآلف مفككاً بوضوح مع الإصغاء لكل درجة والحفاظ على استمرار رنين الأوتار.",
        "earTip": "دقة ضبط الثالثة والسابعة تحدّد لون التآلف بوضوح تام."
      },
      "les_42_contemporary_oud_trio": {
        "title": "الديناميكية والإنصات في ثلاثي العود",
        "summary": "في الثلاثيات وموسيقى الحجرة يخلق التناوب بين اللحن والإسناد الهادئ والصمت توازناً راقياً في نسيج الفرقة.",
        "task": "تدرّب على جمل تناوب بين لحظات خافتة حميمة وأخرى أكثر حضوراً فوق النبض.",
        "earTip": "أصغِ للآلات الأخرى لتختار بوعي متى تشغل المساحة ومتى تفسح المجال."
      },
      "les_43_nordestino_lydian_b7_baiao": {
        "title": "الليدي b7 وإيقاع الباياو البرازيلي",
        "summary": "يتألق نمط الليديان b7 في الألحان النابضة وإيقاعات شمال شرق البرازيل حين يُعزف بمرونة ونطق واضح.",
        "task": "اعزف جملاً في الليديان b7 مستشعراً نبض الباياو ونبراته الإيقاعية المميّزة.",
        "earTip": "رشاقة الإيقاع تعتمد على التوازن بين النبرات القوية والنغمات الخفيفة."
      },
      "les_44_choro_bass_counterpoint": {
        "title": "النطق وخطوط الباص والكونترابنط",
        "summary": "تصل خطوط الكروش والكونترابوينت في القرار (البايشارياس) بين طبقات العود وتتحاور مع انسيابية الشورو البرازيلي.",
        "task": "تدرّب على مقاطع تربط النغمات الغليظة بالحادة باستمرارية إيقاعية وضبط نقي.",
        "earTip": "اسمع خط القرار كلحن مستقل يقود الحركة الهارمونية."
      },
      "les_45_bossa_nova_open_harmony": {
        "title": "البوسا نوفا والسابعات واللمسة الهادئة",
        "summary": "تتطلب رقة البوسا نوفا وتآلفاتها ذات السابعة لمسةً هادئةً وعنايةً بالرنين الطبيعي لصندوق العود.",
        "task": "فكّك التآلف بنعومة وحافظ على سرعة هادئة ونبض متزن.",
        "earTip": "تخفيف قوة الريشة يُبرز اللون الدافئ والشفاف للسابعة."
      },
      "les_46_oud_to_renaissance_lute": {
        "title": "العود واللوت: كونترابنط بصوتين",
        "summary": "يتجلى التاريخ المشترك بين العود العربي واللوت الأوروبي في قيادة صوتين مستقلين بوضوح على آلة واحدة.",
        "task": "راقب الحوار بين صوت القرار والخط العلوي وتدرّب على إبراز صفاء كل منهما.",
        "earTip": "أبقِ دعم القرار ممتداً دون أن يطغى على رسم الصوت العلوي."
      },
      "les_47_polyphonic_preludes": {
        "title": "المقدمات المتفرقة والرنين",
        "summary": "تطوّر المقدمات المفككة (الأربيج) انضباط اليد اليسرى وتستثمر الرنين الطبيعي المتواصل للآلة.",
        "task": "اعزف الأربيج بانتظام باحثاً عن اتصال صوتي سلس بين الأوتار.",
        "earTip": "الانتظام الإيقاعي ونقاء الضبط يمنحان الأربيج تعبيراً أعمق."
      },
      "les_48_universal_oud_synthesis": {
        "title": "التركيب العالمي: المقام والإيقاع والصوت",
        "summary": "اجمع المقامات والسلالم والإيقاعات والإنصات للزند لترتجل بوضوح وهوية خاصة في أي أسلوب موسيقي.",
        "task": "طبّق الإعداد وارتجل جامعاً بين صياغة المقام والنبض الإيقاعي ووعي الجرس.",
        "earTip": "تولد الهوية الموسيقية من الإصغاء العميق والقصد الواضح في كل جملة."
      },
      "les_49_timbre_textural_role_by_style": {
        "title": "الدور النسيجي والنبرة في الفرق متعددة الأنماط",
        "summary": "في الموسيقى العربية الكلاسيكية يساير العود الخط اللحني (هيتيروفونيا). أما في الفرق التي تضم هارموني وتوزيعاً غربياً فيختار بين إسناد أوتار الارتكاز والتآلفات المفتوحة أو غناء جمل رشيقة دون مزاحمة الوسط.",
        "task": "طبّق الإعداد وجرّب التناوب بين الغناء اللحني على الوترين الثاني والأول والدعم الإيقاعي بالأوتار المطلقة، متأملاً تغيّر الطبقة والنطق عند مشاركة المساحة.",
        "earTip": "حين تملأ آلات أخرى الهارموني، آثر الموتيفات القصيرة والارتكازات والسكتات النظيفة على التآلفات الكثيفة."
      },
      "les_50_microtones_vs_tempered_contexts": {
        "title": "الميكروتون مقابل السياقات المعدّلة",
        "summary": "دمج العود في أساليب متعددة يتطلب وعياً بالعلاقة بين 24-TET في المقام والتعديل المتساوي (12-TET أو الكوما)، ومعرفة متى نُبقي ربع التون (3-، 2-) ومتى ننسجم مع الهارموني المعدّل.",
        "task": "مع تشغيل أداة الاستماع 24-TET والارتكاز، قارن الثالثة المحايدة (3-) بمرجعي نصف التون (b3 / 3) وتدرّب على الدخول إلى اللون الربع توني والخروج منه بقصد حازم.",
        "earTip": "يبدو ربع التون معبّراً حين يكون موجّهاً وثابتاً، أما التردد بين الدرجات فيُسمع نشازاً."
      },
      "les_51_bridging_maqam_and_world_grooves": {
        "title": "جسور بين المقام والأنماط والإيقاعات العالمية",
        "summary": "ينضج الاندماج بين العود والأنماط العالمية حين تحفظ صياغة السير ومركز الجاذبية وروح القفلة حتى أثناء العزف على سلالم غربية أو خماسية أو ليديان b7 وإيقاعات ثقافات أخرى.",
        "task": "طبّق الإعداد وارتجل جملاً تجمع بين القوس المقامي (استهلال وتوتر وقرار واضح) والنبض الإيقاعي النشط عبر وضعيات مختلفة على الزند.",
        "earTip": "حتى خارج التراث العربي الصرف، يمنح التفكير في بداية ووسط وخاتمة الجملة تماسكاً سردياً لأي ارتجال."
      },
      "les_52_suznak_hijaz_kar_mirror": {
        "title": "سوزناك وحجاز كار: إشراقة الحجاز على الغماز",
        "summary": "يجمع مقام السوزناك بين نبل جنس الراست في الأسفل (C) ودرامية جنس الحجاز على الخامسة التامة (G)، بينما يعكس الحجاز كار جنس الحجاز في الطبقتين بتماثل مزدوج للثانية الزائدة.",
        "task": "طبّق السوزناك على C واعزف جملة السير، ثم افتح المختبر المقامي ← المقارن Diff لمقارنة سوزناك × راست وسوزناك × حجاز كار على القرار نفسه.",
        "earTip": "اصغِ كيف تحوّل قفزة b6–7 (Ab–B) فوق الغمّاز G هدوء الراست السفلي إلى وهج درامي دون فقدان الاستقرار على C."
      },
      "les_53_bayati_shuri_nahawand_murassah": {
        "title": "بياتي شوري ونهاوند مرصع: توتر الخامسة الناقصة",
        "summary": "عند تركيب جنس الحجاز على الدرجة الرابعة (الغمّاز)، يستبدل كل من البياتي شوري والنهاوند المرصّع الخامسة التامة بخامسة ناقصة مؤثرة (b5) تليها سادسة كبيرة، مما يولّد جاذبية فورية.",
        "task": "اعزف سير البياتي شوري على D واستشعر التقلّص فوق الرابعة (G → Ab → B)، ثم أعد بناء الوصفة في المختبر المقامي ← منشئ جنس + جنس (بياتي + حجاز عند 10q).",
        "earTip": "عامل b5 كنغمة عابرة معبّرة تنجذب هبوطاً إلى الرابعة؛ فهذا الارتخاء على الرابعة هو روح الشوري."
      },
      "les_54_athar_kurd_jiharkah_saba_zamzam": {
        "title": "أثر كرد وجهاركاه وصبا زمزم: جسور 12/24-TET",
        "summary": "لا يعتمد كل مقام كلاسيكي على أرباع الأتون في قاعدته: فأثر كرد وصبا زمزم يعملان في 12-TET بصياغة شرقية أصيلة، بينما يلوّن الجهـاركاه قاعدة كبيرة (F) بسابعة محايدة (7-) في الصعود.",
        "task": "استكشف القفزة السينمائية b2–b3–#4–5 في أثر كرد (C) ثم بدّل إلى صبا زمزم (D) وجهاركاه (F) لتمييز النغمات التي تحتاج ضبطاً ربع تونياً.",
        "earTip": "في أثر كرد، اترك #4 (F#) ترنّ مقابل الوتر المطلق G (الخامسة) قبل الهبوط عبر b3 وb2 نحو قرار C."
      },
      "les_55_baghdad_jurjina_10_8": {
        "title": "بغداد والعراق: إيقاع الجرجينة (10/8) والصياغة المعلّقة",
        "summary": "يشكّل إيقاع الجورجينا (10/8 بتقسيم 3+2+2+3 أو D·TD·T·T··) قلب المدرسة العراقية في العود (منير بشير ونصير شمّة)، وتدعو سكتاته الختامية إلى جمل معلّقة رحبة النفس.",
        "task": "شغّل إيقاع الجورجينا (10/8) بسرعة 108 BPM واستشعر ضربتَي الدم في الزمنين 1 و4، ثم ارتجل في مقام البياتي (D) مع ترك صمت واعٍ في الزمنين 9 و10.",
        "earTip": "عدّ ذهنياً «1-2-3 · 1-2 · 1-2 · 1-2-3» دون حشو كل تقسيم؛ فسحر الجورجينا يكمن في تأرجحه غير المتماثل."
      },
      "les_56_istanbul_aqsaq_9_8_53tet": {
        "title": "إسطنبول و 53-TET: إيقاع الأقصاق (9/8) والسيكاه بالكوما",
        "summary": "في المدرسة العثمانية (53 كوما بـ 22.64¢) ترتفع درجة السيكاه (3-) إلى نحو 385¢ (17 كوما) مقارنة بالسيكاه العربية (~342–350¢)، وتشكّل مع إيقاع الأقصاق (9/8 = 2+2+2+3) لون إسطنبول.",
        "task": "افتح المختبر المقامي ← 53-TET / Scala.scl وفعّل «53-TET العثماني»، وشغّل الأقصاق (9/8) واستمع لمقام الراست (C) بالتبديل بين 24-TET العربي و53-TET العثماني مع الموالف.",
        "earTip": "انتبه للدرجة الثالثة (E-): في 53-TET العثماني ترتفع بنحو +35¢ عن 24-TET المحايد لتقترب بنحو كوما واحدة من الثالثة الكبيرة."
      },
      "les_57_cairo_masmudi_kabir_zalzal": {
        "title": "القاهرة المهيبة: المصمودي الكبير (8/4) ودوزان زلزل (11/9)",
        "summary": "يحمل إيقاع المصمودي الكبير (8/4 في 16 نبضة) روائع الطرب المصري والموشحات الجليلة، ومع تفعيل تضبيط زلزل الخالص (11/9 = 347.4¢ وخامسة خالصة 3/2) يُسمع العود برنينه التاريخي الأصيل.",
        "task": "فعّل ملف «خالص / زلزل» في المختبر المقامي ← 53-TET /.scl، وشغّل المصمودي الكبير (8/4) واعزف جملاً ممتدة في الجهـاركاه (F) أو الراست (C) مستنداً إلى ضربتَي الدم في الافتتاح.",
        "earTip": "قارن بين الجرس المصري (الدافئ الإيقاعي) والشامي (المشرق المفتوح) أثناء إطالة الخامسة الخالصة (3/2) فوق الارتكاز."
      },
      "les_58_persian_dastgah_shur_koron": {
        "title": "فارس والبربط: دستكاه شور وربع التون الكورون (2-)",
        "summary": "البربط الفارسي هو السلف المباشر للعود العربي. وفي دستكاه شور تعمل الدرجة الثانية كورون (2- الأخفض قليلاً من الطبيعية) كنغمة شاهد مفعمة بالحميمية والتأمل.",
        "task": "طبّق الإعداد على دستكاه شور (D)، واستمع إلى السلم الربع توني فوق الارتكاز، وصُغ جملاً متأنية تُبرز 2- (E-) والقفزة إلى الرابعة (G) بزخارف رقيقة.",
        "earTip": "قارن ذهنياً بين شور والبياتي: فالسادسة الصغيرة (b6 = Bb) والخلايا الهابطة (كوشه) تمنح شور طابعاً أعمق تأملاً."
      },
      "les_59_maghreb_gnawa_chaabi_6_8": {
        "title": "المغرب العربي وكناوة: جمل خماسية في الشعبي (6/8)",
        "summary": "من المغرب إلى تونس يتحاور العود مع الكمبري الكناوي والريبرتوار الشعبي في دورات ثلاثية 6/8؛ ويصنع عزف أوستيناتو خماسي على أوتار القرار (C، F، A) نشوة إيقاعية آسرة.",
        "task": "شغّل إيقاع الشعبي/كناوة (6/8) بسرعة 114 BPM وابتكر جملة متكررة من مازورتين في الخماسية الصغيرة (D) بالمناوبة بين القرارات الغليظة وإجابات وجيزة على الأوتار الحادة.",
        "earTip": "استشعر تعدد الإيقاع 2 مقابل 3 في 6/8: ارتكز على 1 و4 للتأرجح الثلاثي أو قاطع النبرات كل كروشتين لتوتر إفريقي حي."
      },
      "les_60_indian_raga_bhairav_drone_meend": {
        "title": "حوار مع الهند: راغا بهايراف فوق القرار والزحفة/Meend",
        "summary": "يشترك راغا بايراف (راغا الفجر العظيم) في الهيكل نفسه مع مقام الحجاز كار ودستكاه جهاركاه (1–b2–3–4–5–b6–7)، لكنه يزدهر عبر الانزلاقات البطيئة (ميند/زحفة) فوق ارتكاز مستمر.",
        "task": "شغّل الارتكاز على C دون إيقاع وفعّل وضع زِن للتركيز الكامل، ثم طوّر تقسيماً/ألاب بطيئاً يصل b2 → 1 وb6 → 5 بانزلاق الإصبع على الوتر نفسه.",
        "earTip": "في راغا بايراف تتلقى b2 (Db) وb6 (Ab) تذبذباً بطيئاً وقوراً (أندولان) — اترك كل نغمة تتنفّس 3 أو 4 ثوانٍ فوق الارتكاز."
      },
      "les_61_dulab_loop_risha_mastery": {
        "title": "إتقان الدولاب وريشة اليد اليمنى (تكرار ↓/↑)",
        "summary": "الدولاب هو المقدمة الآلية الكلاسيكية التي تعلن المقام قبل الأغنية أو التقسيم؛ ودراسته في تكرار متدرّج (0.5× ← 0.85× ← 1.0×) ترسّخ الصدّ (↓) على النبرات القوية والردّ (↑) على الضعيفة.",
        "task": "افتح الدولاب من الشريط العلوي واختر «دولاب راست» أو «دولاب بياتي»، وابدأ بسرعة 0.65× متابعاً أسهم ↓/↑ ثم تدرّج حتى 1.0× مع إيقاع المقسوم.",
        "earTip": "أرخِ معصم اليد اليمنى بحيث يرنّ كل ردّ (↑) بامتلاء يقارب الصدّ (↓) دون تسريع في مقاطع الكروش."
      },
      "les_62_motif_recorder_melograph_xray": {
        "title": "مسجل الجمل، مسح التقاسيم (الميلوغراف) ومدرب الأذن YIN",
        "summary": "أسرع دورة تطور على العود تجمع بين الإبداع والقياس الموضوعي: سجّل موتيفاً من 4 إلى 8 نغمات على الزند، واعزفه مباشرةً مع تسجيل الميلوغراف ثم اختبر أبعادك في مدرب الأذن بالعود نفسه.",
        "task": "افتح الدولاب ← مسجّل الموتيفات وسجّل جملة في حجاز (D)، ثم فعّل الموالف + ● تسجيل الأشعة السينية لمراجعة متوسط |¢| وتصدير البيانات بصيغة CSV أو JSON.",
        "earTip": "استخدم خريطة الحرارة في الميلوغراف لاكتشاف ما إذا كنت تميل لرفع b2 (Eb) أو خفض الثالثة (F#) عند التسريع."
      },
      "les_63_daw_midi_24tet_scala_workflow": {
        "title": "الإنتاج الميكروتوني: تصدير MIDI 24-TET وملفات Scala (.scl)",
        "summary": "انقل معجم العود إلى برنامج التوزيع (DAW) دون فقدان أرباع الأتون: صدّر السلالم وجمل السير والدواليب أو الموتيفات بصيغة .mid مع انحناء طبقة 14 بت (±50¢) وشارك وصفاتك الكاملة عبر الرابط.",
        "task": "مع تفعيل مقام السوزناك (C)، افتح التصدير والجلسات (أو ⌘K ← تصدير MIDI 24-TET)، ونزّل ملف .mid لجملة السير وجرّب استيراد سلم مخصص في تبويب 53-TET / Scala.scl.",
        "earTip": "عند فتح ملف .mid في الـ DAW اضبط مدى Pitch Bend في الآلة الافتراضية على ±2 نصف تون (معيار GM/RPN 0,0) لحفظ دقة كل ربع تون."
      }
    },
    "dossiers": {
      "les_01_open_first_pos": {
        "tags": [
          "أوتار بالرابعة التامة (C–F–A–d–g–c)",
          "الأنف (Anf)",
          "الإبهام عند 3q",
          "الأصابع 1–2–3"
        ],
        "structure": "يُبنى زند العود على تتابع من الرابعـات التامة المتراكبة (A→d→g→c وC→F) مع فاصل ثالثة كبيرة وحيد بين الوتر الخامس (F) والوتر الرابع (A). يعني ذلك أن أي نموذج من أربع نغمات تتعلمه على وتر واحد يحتفظ بالهندسة نفسها على الأوتار الحادة المجاورة.",
        "temperament": "في آلة مزدوجة الأوتار بلا دساتين، يجب أن يضغط الإصبع الأيسر على وترَي الزوج بقوة متساوية وبزاوية عمودية على الزند؛ فإذا مال الإصبع جانبياً ارتفعت طبقة أحد الوترين وظهر اهتزاز معدني. وفي الفرق متعددة الأساليب، يوازن التناوب بين الأوتار المطلقة والمغموزة بين الرنين الطبيعي والضبط الإيقاعي والوضوح الهارموني.",
        "pitfall": "شدّ الزند بقوة مفرطة بالإبهام أو ثني المعصم إلى الداخل. الحل: اجعل الإبهام مرتكزاً خفيفاً عند 3q واعتمد على الوزن الطبيعي للذراع اليسرى دون سحق الخشب، وتجنّب ترك الأوتار المطلقة ترنّ دون ضبط حين تتكفّل آلات أخرى بدعم القرار.",
        "repertoireListenFor": [
          "لاحظ نقاء ضربة الريشة على كل وتر مطلق وتوازن الجهارة بين الأوتار الغليظة والأوتار الحادة."
        ]
      },
      "les_02_ajam_major": {
        "tags": [
          "جنس العجم (C–D–E–F–G)",
          "قرار C",
          "غمّاز G",
          "12-TET"
        ],
        "structure": "يتألف مقام العجم من جنس عجم سفلي (1–2–3–4–5، خماسي كبير) وجنس عجم أو نهاوند في الجواب. وخلافاً للسلم الكبير الغربي، يتجنب العجم العربي قفلات V7–I الجامدة، وكثيراً ما يستريح على الدرجة الثالثة (E) أو يهبط عبر السابعة الصغيرة (b7 / Bb) قبل الرجوع إلى القرار.",
        "temperament": "رغم انتماء العجم إلى مجموعة 12-TET (بلا أرباع أتون)، كثيراً ما يخفض العازف العربي الثالثة الكبيرة (E) بضعة سنتات عن البيانو (قريباً من الثالثة الخالصة 5:4 بـ -14¢) ليزداد رنينها عذوبةً مع الوتر المطلق C. وفي السياقات العالمية أو المرافقة الهارمونية يقرّب هذا المقام العود من المراجع المعدّلة دون فقدان الطابع الغنائي.",
        "pitfall": "خفض نغمة F (الدرجة الرابعة) أكثر من اللازم بسبب تقريب الإصبع 3 من الإصبع 2. الحل: راجع نغمة F المغموزة على الوتر الثالث بمقارنتها مع جواب الوتر الخامس المطلق (F2) لضبط نصف البعد E–F، ولا تعامل العجم كتمرين سلم آلي بل اهتم بالوقفات وتكرار الموتيف والارتكاز على الخامسة.",
        "repertoireListenFor": [
          "انتبه للطابع المشرق الغنائي في خماسي C–D–E–F–G وللوقفات التعبيرية الدافئة على الدرجة الخامسة (G)."
        ]
      },
      "les_03_nahawand_kurd": {
        "tags": [
          "جنس النهاوند (1–2–b3–4–5)",
          "الحسّاسة B ↑ مقابل Bb ↓",
          "جنس الكرد (1–b2–b3–4)"
        ],
        "structure": "يجمع مقام النهاوند بين جنس النهاوند (C–D–Eb–F–G) وجنس الحجاز على الدرجة الخامسة (G–Ab–B–C) في الصعود، وجنس الكرد (G–Ab–Bb–C) في الهبوط. أما مقام الكرد فيستبدل الثانية الكبيرة بثانية صغيرة (D–Eb–F–G)، مما يخلق جاذبية فورية من b2 نحو 1 دون أرباع أتون.",
        "temperament": "في النهاوند يكون البعد بين Eb (b3) وF (4) توناً كاملاً واسعاً، بينما يشكل D–Eb نصف تون ضيق. وعند الهبوط يؤدي إبدال B الطبيعية بـ Bb إلى إذابة التوتر الهارموني واستعادة الشجن المقامي الشرقي، مما يسهل الجسر مع الموسيقى المتوسطية والبلقانية واللاتينية.",
        "pitfall": "الصعود والهبوط دوماً بالسلم الصغير الطبيعي نفسه دون الحسّاسة B في الصعود، أو الإبقاء على B الطبيعية في الهبوط مما يجعل الجملة آلية. الحل: اصعد بجذب B نحو C واهبط بإرخاء C → Bb → Ab → G حسب السياق اللحني.",
        "repertoireListenFor": [
          "لاحظ كيف يتناوب اللحن بين بريق الحسّاسة B الطبيعية والهبوط السلس عبر Bb وAb.",
          "تأمل وضوح خماسي النهاوند (1–2–b3–4–5) والعودة المستمرة إلى الغمّاز."
        ]
      },
      "les_04_what_is_jins": {
        "tags": [
          "الجنس (الأصل / العائلة)",
          "رباعي وخماسي النغم",
          "الغمّاز (المفصل)",
          "الارتجال بالوحدات"
        ],
        "structure": "يعني مصطلح «جنس» في النظرية الموسيقية العربية الكلاسيكية (من الكندي والفارابي) العائلة أو النوع اللحني. فالديوان ليس وحدة التفكير الأولى، بل يرتجل الموسيقي داخل جنس من 3 أو 4 أو 5 نغمات ولا يغيّر اللون إلا بالارتكاز على الغمّاز للانتقال إلى جنس ثانٍ.",
        "temperament": "يحمل كل جنس مذاقه الشعوري الخاص (الطبع) النابع من النسب الدقيقة بين درجاته الأربع أو الخمس. إتقان تسعة أجناس أساسية يكافئ امتلاك معجم عشرات المقامات المركّبة، كما يسهّل التفكير بالوحدات القصيرة الارتجال فوق الإيقاعات والارتكازات المستمرة في أي أسلوب موسيقي.",
        "pitfall": "صعود السلم الكامل ذي النغمات الثماني وهبوطه دون بناء جمل وموتيفات. الحل: اقتصر لمدة دقيقتين على أربع نغمات فقط من الجنس، منوّعاً الإيقاع والسكتات والتكرار قبل التوسّع عبر الزند.",
        "repertoireListenFor": [
          "راقب كم يمكث العازف المنفرد مستكشفاً النغمات الخمس للجنس الأسفل فقط قبل أن يفتح الديوان."
        ]
      },
      "les_05_jins_rast": {
        "tags": [
          "الثالثة المحايدة (E- / سيكاه)",
          "350¢ (24-TET)",
          "فروق إقليمية (-10¢ إلى +5¢)",
          "جاذبية D–E-–F"
        ],
        "structure": "جنس الراست (C–D–E-–F–G) هو حجر الأساس في الموسيقى العربية: خماسي أبعاده [تون (4q) · ثلاثة أرباع تون (3q) · ثلاثة أرباع تون (3q) · تون (4q)]. ويمنح تماثل الخطوتين الوسطيين (D→E- وE-→F) طابعاً رصيناً نبيلاً ومشرقاً.",
        "temperament": "في نظام 24-TET النظري تقع E- عند 350 سنتاً فوق C تماماً (أخفض بـ 50¢ من E الطبيعية). وفي الأداء الحي تميل المدرسة المصرية في القاهرة إلى رفع E- الراست قليلاً (~355–360¢ لإشراق أكبر)، بينما تبقيها المدرسة الشامية قريبة من 350¢. وتبرز قوة هذه الثالثة المحايدة بوضوح حين تُؤطَّر بين قرار وخامسة ثابتين.",
        "pitfall": "تقريب E- أكثر من اللازم من Eb (فتبدو نهاونداً) أو من E الطبيعية (فتبدو عجماً). الحل: مع تشغيل الارتكاز على C والاستماع 24-TET، اعزف D → F وابحث عن المنتصف الدقيق بينهما بثبات سمعي دون تذبذب.",
        "repertoireListenFor": [
          "استمع إلى الاستقرار المشرق للثالثة المحايدة E- كلما صعد اللحن من C إلى G واستراح عليها قبل القفل."
        ]
      },
      "les_06_jins_bayati": {
        "tags": [
          "الثانية المحايدة (E- / 150¢)",
          "قرار D (دوكاه)",
          "E- أخفض من الراست",
          "الشجن الغنائي"
        ],
        "structure": "جنس البياتي (D–E-–F–G) رباعي أبعاده [ثلاثة أرباع تون (3q) · ثلاثة أرباع تون (3q) · تون (4q)]. ورغم كتابته بنغمة E- (سيكاه) نفسها الموجودة في الراست، فإن وظيفته تتبدل كلياً لتصبح ثانيةً محايدة عابرة تنجذب هبوطاً نحو قرار D.",
        "temperament": "من أسرار التضبيط العربي الأصيل أن E- في البياتي تُعزف غالباً أخفض بـ 10 إلى 20 سنتاً من E- في الراست (نحو 130–140¢ فوق D بدلاً من 150¢). هذا الثقل الجاذب نحو القرار هو سرّ حلاوة البياتي الشجية وقربه من الصوت البشري في العزف المنفرد والحوارات المقامية.",
        "pitfall": "عزف E- البياتي مرتفعةً جداً (فتقسو وتقترب من الصغير أو الدوريان) أو منخفضةً حتى تنقلب إلى Eb (كرد). الحل: اعزف D–F وانحدر بسلاسة من F إلى D مارّاً بـ E- مسترخية ومائلة قليلاً للانخفاض لتستقر بلطف نحو القرار.",
        "repertoireListenFor": [
          "تأمّل في الخانة الأولى كيف يدور الموتيف حول D–E-–F–G مع انجذاب خفيّ لنغمة E- نحو الأسفل عند الاستقرار."
        ]
      },
      "les_07_maqam_rast": {
        "tags": [
          "السير اللحني (Sayr)",
          "B- ↑ (أوج) مقابل Bb ↓ (عجم)",
          "استهلال → غمّاز → قفلة"
        ],
        "structure": "يجسّد مقام الراست الكلاسيكي الفرق بين المقام والسلم: فعند الصعود من الغمّاز (G) إلى الجواب (c) يستعمل جنس الراست العلوي (G–A–B-–c بالسابعة المحايدة أوج)، أما في الهبوط الختامي نحو القرار فيستبدل B- بـ Bb (جنس نهاوند على G: c–Bb–A–G) لتنعيم القفلة.",
        "temperament": "تأمّل التناظر الدقيق في الراست: تشكّل E- (3-) في الجنس الأول وB- (7-) في الجنس الثاني خامسةً تامة خالصة (E- → B-). ضبط B- سمعياً كخامسة تامة من E- يضمن اتساق الطبقتين، كما يعلّم تباين الصعود والهبوط بناء اتجاه سردي واضح للجملة في أي إيقاع.",
        "pitfall": "الهبوط بـ B- أو الصعود بـ Bb عشوائياً مما يطمس هوية السير الكلاسيكي. الحل: اربط B- بطاقة الصعود نحو جواب c، وBb بحركة الارتخاء والرجوع نحو القفلة، مع تنويع نقاط البداية والوصول في كل جملة.",
        "repertoireListenFor": [
          "تتبّع اللحظة الدقيقة التي يبلغ فيها اللحن جواب c عبر B- ثم ينتقل فوراً إلى Bb في طريق العودة إلى G."
        ]
      },
      "les_08_maqam_hijaz": {
        "tags": [
          "قفزة b2–3 (Eb–F#)",
          "جنس الحجاز (2q–6q–2q)",
          "غمّاز G",
          "التضبيط التقليدي"
        ],
        "structure": "يصل مقام الحجاز على D بين جنس الحجاز في الأسفل (D–Eb–F#–G) وجنس النهاوند (G–A–Bb–c–d) أو الراست (G–A–B-–c) على الغمّاز G. وفي التقاليد الكلاسيكية نادراً ما يقفز السير مباشرة من D إلى F# قبل تثبيت الغمّاز (G) أو الهبوط المتدرج G → F# → Eb → D.",
        "temperament": "فرق جوهري بين الحجاز العربي و«السلم الإسباني» على البيانو: في الشام ومصر يُضغَط بعد الثانية الزائدة (300¢ في 12-TET) قليلاً؛ فترتفع Eb بنحو 10–15¢ وتنخفض F# بنحو 10–15¢ (قرابة 270–280¢ إجمالاً)، مما يمنحها طابعاً غنائياً عضوياً يتقاطع بمرونة مع التقاليد العثمانية والبلقانية والأندلسية.",
        "pitfall": "المبالغة في توسيع الثانية الزائدة بخفض Eb ورفع F# أكثر من اللازم مما يجعل العزف مصطنعاً. الحل: أرخِ الإصبع 1 على Eb وقرّب الإصبع 3 برفق نحو F# دون توتر، وامنح الجملة متسعاً للتنفس.",
        "repertoireListenFor": [
          "انتبه كيف تُغنّى وتُعزف الثانية الزائدة Eb–F# بانسيابية ونعومة بعيداً عن الجمود الآلي."
        ]
      },
      "les_09_sayr_maqsum": {
        "tags": [
          "إيقاع المقسوم (4/4)",
          "D–T · T D · T ·",
          "الريشة على الدم (↓)",
          "القفلة على النبرة 1"
        ],
        "structure": "ينتظم إيقاع المقسوم (دم–تك · سكتة · تك–دم · سكتة · تك · سكتة) في دورة من 8 تقسيمات (4/4). وتشكّل النبرة المتأخرة في الوسط — «الدم» الثاني في الزمن الثالث المسبوق بـ «تك» — المحرّك الحي الذي يميّز الإيقاع العربي عن ميزان 4/4 جامد.",
        "temperament": "في تقنية اليد اليمنى (الريشة)، القاعدة الذهبية هي موافقة الضربات الهابطة (↓ الصدّ) للنبضات الرئيسية وخصوصاً ضربات «الدم»، وتخصيص الضربات الصاعدة (↑ الردّ) للنبر العكسي والنغمات السريعة. التدرب على هبوط القفلة فوق المقسوم يرسّخ الإحساس بالنبض والحلول الإيقاعي.",
        "pitfall": "عزف الجملة كلها دون الإصغاء إلى «الدم» الثاني أو إنهاء القفلة خارج الزمن الأول. الحل: ابدأ بضرب القرار D وحده مع كل «دم» على الدربكة لأربع دورات قبل ملء اللحن، دون استعجال نهاية الجملة قبل النبرة القوية.",
        "repertoireListenFor": [
          "لاحظ كيف تتنفّس الجمل اللحنية في الفراغ الذي يلي «الدم» الثاني ثم تحطّ بثقل واضح على أول «دم» في المازورة التالية."
        ]
      },
      "les_10_unison_bridges": {
        "tags": [
          "جسور التوحيد (=1ª..3ª)",
          "المغموز مقابل المطلق",
          "الهزّة (Vibrato)",
          "فحص سمعي"
        ],
        "structure": "كل وتر مطلق في الأوتار الحادة (c، g، d، A) يوجد أيضاً كنغمة مغموزة عند 10q (رابعة تامة، 5 أنصاف أتون) على الوتر الأغلظ المجاور له مباشرة — باستثناء الوترين الخامس (F) والرابع (A) حيث يقع التوحيد عند 8q (ثالثة كبيرة، 4 أنصاف أتون).",
        "temperament": "رغم تساوي التردد الأساسي، يرنّ الوتر المطلق بإشراق واتساع أطول، بينما تمنح النغمة نفسها مغموزةً على الوتر المجاور جرساً مخملياً أدفأ يقبل الهزّة (Hazzah) والزحفة (Zahfa). إتقان جسور التوحيد يتيح تلوين الجرس والتحكم في الامتداد دون كسر تواصل الخط اللحني.",
        "pitfall": "استخدام وتر مطلق وسط جملة غنائية بطيئة مشبعة بالهزّة مما يحدث قفزة مفاجئة في اللون الصوتي. الحل: استبدل الوتر المطلق بنظيره المغموز على الوتر الأغلظ طلباً للاستمرارية الغنائية، واجعل التباين مقصوداً لإبراز الصدى أو الجواب.",
        "repertoireListenFor": [
          "لاحظ كيف يبدّل منير بشير عمداً بين النغمة نفسها على الوتر المطلق والمغموز ليصنع أثر الصدى والسؤال والجواب."
        ]
      },
      "les_11_hand_shifts": {
        "tags": [
          "الوضعيات I · II · III",
          "مفصل الوجه (10q)",
          "محاور ⇄P2 و⇄P3",
          "انتقال ككتلة واحدة"
        ],
        "structure": "يتبع تقسيم الزند إلى الوضعية الأولى (0–8q) والثانية (4–12q) والثالثة على الوجه (9–16q+) تشريح الآلة: فالخط المتقطع عند 10q يشير إلى التقاء الزند بالصندوق الصوتي (الوجه)، حيث تتبدّل زاوية ارتكاز اليد اليسرى.",
        "temperament": "كلما صعدت نحو الوضعيتين الثانية والثالثة يتقلّص الطول المهتز للوتر لوغاريتمياً، فتتقارب المسافات الفعلية لأنصاف الأتون وأرباعها. عندها تتولى الذاكرة السمعية القيادة بدلاً من المسافة الثابتة للوضعية الأولى، مما يوسّع المدى اللحني للعود في الجوابات.",
        "pitfall": "ترك الإبهام عالقاً خلف الوضعية الأولى أثناء مدّ الأصابع لبلوغ الوضعية الثانية. الحل: حرّك الإبهام والإصبع الأول معاً كوحدة متماسكة عبر محاور ⇄P2 و⇄P3 بحركة هادئة ومستقرة.",
        "repertoireListenFor": [
          "تأمل سلاسة انتقالات اليد في الخانتين الثانية والثالثة حين يعبر اللحن مفصل الوجه دون فقدان الانسيابية."
        ]
      },
      "les_12_modulation_ghammaz": {
        "tags": [
          "الانتقال المقامي (Intiqal)",
          "الغمّاز كمحور",
          "راست + حجاز = سوزناك",
          "العودة للقرار"
        ],
        "structure": "ينبع الانتقال المقامي الكلاسيكي (Intiqal / Tahwil) من تبديل الجنس الثاني مع الإبقاء على الغمّاز ثابتاً. في مقام الراست على C يكون G هو الغمّاز: وعندما نبدّل جنس الراست العلوي (G–A–B-–c) بجنس الحجاز (G–Ab–B–c) على G نفسها يولد فوراً مقام السوزناك، أحد أكثر المقامات درامية في التراث.",
        "temperament": "تذوّق دقة العودة (القفلة): بعد إبراز التوتر الدرامي لنغمتَي Ab وB الطبيعية في السوزناك، يعيد استرجاع A الطبيعية وBb/E- في الهبوط شعوراً جسدياً بالعودة إلى البيت في الراست الأصلي، مما يجدّد لون التقسيم دون ضياع المركز المقامي.",
        "pitfall": "الانتقال إلى الجنس الجديد ونسيان الرجوع إلى المقام الأصلي فتتشتت وحدة التقسيم. الحل: تعامل مع كل انتقال كزيارة مؤقتة — ثبّت الغمّاز، واعرض اللون الجديد في جملتين أو ثلاث مترابطة ثم ارجع بوضوح إلى القرار.",
        "repertoireListenFor": [
          "التقط اللحظة الدقيقة التي تبرز فيها Ab وB الطبيعية فوق الغمّاز G، فتشتعل درامية السوزناك قبل الاستقرار على C."
        ]
      },
      "les_13_bariolage_pedal": {
        "tags": [
          "الباريولاج (Bariolage)",
          "وتر ارتكاز مطلق",
          "ريشة متبادلة ↓↑",
          "المدرسة العراقية"
        ],
        "structure": "يخلق الباريولاج انطباعاً بصوتين متزامنين على العود: خط لحني متحرك على أحد الأوتار (مثل C–Bb–A–G على الوتر الثاني) يتحاور مع نغمة ثابتة متكررة (وتر D المطلق على الوتر الثالث)، مما ينسج ثراءً هارمونياً آسراً دون الحاجة إلى تآلفات.",
        "temperament": "تتحكم ديناميكية اليد اليمنى في صفاء الباريولاج: يبرز اللحن في المقدمة بضربة هابطة (↓) ثابتة، بينما يجيب الوتر المطلق في الخلفية بنحو نصف الجهارة بضربة صاعدة (↑) خفيفة حتى لا يزدحم رنين الصندوق الصوتي.",
        "pitfall": "عزف وتر الارتكاز المطلق بجهارة مساوية للحن أو أعلى منه، أو ضربهما معاً بريشة هابطة فقط مما يُفقد العزف مرونته. الحل: تدرّب ببطء على نمط ↓ (اللحن) – ↑ (الارتكاز) مع إبراز الفارق الديناميكي وانتظام حركة الريشة.",
        "repertoireListenFor": [
          "اصغِ إلى الأوتار المطلقة وهي تنسج بساطاً مستمراً بينما يتحرك اللحن بحرية واضحة فوقها."
        ]
      },
      "les_14_zahfa_microtonal": {
        "tags": [
          "الزحفة (Zahfa)",
          "مقام السيكاه (قرار E-)",
          "ثلاثي E-–F–G",
          "تعبير غنائي"
        ],
        "structure": "ينفرد مقام السيكاه باستناد قراره نفسه إلى نغمة ربع تونية (E-). وتتكون وحدته الأساسية من ثلاثي نغمات (جنس السيكاه: E-–F–G) يتصل بجنس الراست العلوي على G (G–A–B-–c). ولغياب وتر مطلق مباشر للدرجة الأولى تتولى الأذن حفظ المركز المقامي.",
        "temperament": "الزحفة (انزلاق سريع بمقدار ربع أو نصف تون بالإصبع نفسه) هي الجسر الذي يقرّب العود من الغناء العربي. في السيكاه، يرسّخ الوصول إلى E- بزحفة لطيفة من الأسفل (D# → E-) إحساس ربع التون دون نشاز ويمنح الجملة حيوية صوتية.",
        "pitfall": "إطالة الزحفة وإبطاؤها أكثر من اللازم حتى يلتبس على المستمع موضع استقرار النغمة. الحل: ابدأ الزحفة فور ضربة الريشة وثبّت الإصبع بحزم فوري في قلب درجة E-.",
        "repertoireListenFor": [
          "لاحظ كيف ينحت العازف نغمة E- بزحفات دقيقة سريعة وهزّة ضيقة لمنح القرار الربع توني ثباتاً راسخاً."
        ]
      },
      "les_15_syrian_vs_egyptian": {
        "tags": [
          "موضع ضرب الريشة",
          "المدرسة الشامية (جافة وواضحة)",
          "المدرسة المصرية (الشمسية والليغاتو)",
          "الوضعية الثانية"
        ],
        "structure": "تتبدل شخصية مقام البياتي على D كلياً عند الانتقال من الوضعية الأولى (أوتار مطلقة وضربة مباشرة) إلى الوضعية الثانية (أوتار مغموزة بالهزّة والربط) وعند تحريك موضع الريشة بين الفرس والشمسية الوسطى.",
        "temperament": "صوتياً، يثير الضرب قرب الفرس (الجمالية الشامية) توافقيات حادة ومتوسطة واضحة مع خمود أسرع يناسب الجمل السريعة؛ بينما يعزّز الضرب قرب الشمسية (الجمالية المصرية) التردد الأساسي ودفء الصندوق لخدمة الجمل الغنائية الطويلة (الطرب).",
        "pitfall": "تثبيت اليد اليمنى في نقطة واحدة من الوجه طوال المعزوفة. الحل: افتتح الاستهلال قرب الشمسية بجرس دافئ، ثم اقترب تدريجياً نحو 3 سم باتجاه الفرس عند الذروات الإيقاعية.",
        "repertoireListenFor": [
          "قارن بين امتلاء الصوت والربط والهزّة الواسعة لدى السنباطي وبين الدقة الإيقاعية والضربة الجافة للمدرسة الشامية."
        ]
      },
      "les_16_maqam_saba": {
        "tags": [
          "الرابعة الناقصة (Gb / b4)",
          "تداخل الأجناس",
          "جنس الحجاز على F (b3)",
          "شجن الصبا (الحزن)"
        ],
        "structure": "يمتاز مقام الصبا ببنية فريدة لا تغلق ديواناً تقليدياً بالرابعة أو الخامسة التامة: يبدأ بجنس الصبا (D–E-–F–Gb) متداخلاً فوراً مع جنس الحجاز على الدرجة الثالثة (F–Gb–A–Bb) ثم جنس النكريز أو العجم على السادسة (Bb)، لتختفي الرابعة التامة (G) تقريباً.",
        "temperament": "في الصبا تميل E- للانخفاض أكثر من البياتي، وتنجذب Gb بقوة نحو F (الدرجة الثالثة) مكوّنة نصف بعد ضيقاً ومؤثراً (Gb → F). هذا الاحتكاك الدقيق هو سر الشجن العميق في الصبا ويتطلب ضبطاً دقيقاً واتساعاً في النفس.",
        "pitfall": "ضرب الوتر الثاني مطلقاً (G طبيعية) سهواً مما يبدّد فوراً سحر الصبا ويحوّله إلى بياتي. الحل: التزم بنغمة Gb المغموزة على الوتر الثالث واسترح مطولاً على الدرجة الثالثة F دون استعجال الاستقرار.",
        "repertoireListenFor": [
          "راقب كيف يبني العازف التوتر هبوطاً عبر A → Gb → F ويعلّق الزمن قبل أن يهبط أخيراً إلى قرار D."
        ]
      },
      "les_17_maqam_huzam_samai": {
        "tags": [
          "مقام الهزام (E-)",
          "جنس سيكاه + جنس حجاز (G)",
          "السماعي الثقيل (10/8)",
          "تقسيم 3+2+2+3"
        ],
        "structure": "الهزام هو الشقيق الدرامي للسيكاه: يحتفظ بثلاثي السيكاه المشرق في الأسفل (E-–F–G) ويبني فوق الدرجة الثالثة G جنس الحجاز (G–Ab–B–c). أما إيقاع السماعي الثقيل (10/8) فهو الإطار الكلاسيكي لأشهر قالب آلي عثماني–عربي (السماعي بأربع خانات وتسليم).",
        "temperament": "يتنفّس ميزان 10/8 الكلاسيكي وفق التقسيم 3 + 2 + 2 + 3: دم (1–2–3) · إس–تك (4–5) · دم–دم (6–7) · تك–إس–إس (8–9–10). ويمنح التمهّل اللطيف في الكتلة الأخيرة وقاراً للجملة ويوسّع الحس الإيقاعي للموازين المركبة.",
        "pitfall": "عدّ 10/8 بسرعة وكأنه 4/4 مبتور مع ابتلاع سكتتَي الزمنين 9 و10. الحل: انطق بصوت مسموع «دم (2-3) · إس-تك · دم-دم · تك (9-10)» مع النقر بالقدم على الكتل الأربع الرئيسية فقط.",
        "repertoireListenFor": [
          "استشعر كيف تتوافق قفزة Ab–B في جنس الحجاز مع ضربتَي الدم المتتاليتين (الزمنين 6 و7) قبل الارتخاء نحو E- في الزمن الأول."
        ]
      },
      "les_18_nawa_athar_finale": {
        "tags": [
          "ثانيتان زائدتان",
          "جنس نكريز + حجاز كار",
          "إيقاع الملفوف (2/4 · 3+3+2)",
          "قالب متحرك"
        ],
        "structure": "يُعد مقام النوى أثر (C–D–Eb–F#–G–Ab–B–c) من أكثر مقامات 12-TET تماثلاً وحدةً: يجمع جنس النكريز في الأسفل (بثانية زائدة Eb–F#) وجنس الحجاز كار في الأعلى (بثانية زائدة Ab–B)، مما يولّد حسّاستين قويتين (F#→G وB→c).",
        "temperament": "إيقاع الملفوف (اللف) دورة نشطة في 2/4 بنبر 3 + 3 + 2 (دم · · تك · · تك ·)، يشيع في المقدمات الاستعراضية والرقصات التراثية، ويتطلب مع طاقة النوى أثر ريشةً متبادلةً متماسكةً ودقةً عالية في الضبط.",
        "pitfall": "خفض نغمة F# (الرابعة الزائدة) على الوتر الثالث داخل القالب المتحرك المغلق. الحل: اضبط F# بالإنصات إلى انجذابها الفوري بنصف بعد نحو الغمّاز G حتى مع تسارع الإيقاع.",
        "repertoireListenFor": [
          "تأمل الأثر الدرامي للثانيتين الزائدتين (Eb–F# وAb–B) وهما تلمعان فوق الاندفاع المتأرجح للإيقاع."
        ]
      },
      "les_19_modal_chords_voicing": {
        "tags": [
          "توزيع التآلف (نغمة/وتر)",
          "الهيتيروفونيا مقابل البوليفونية",
          "العود المعاصر",
          "ضرب متدرج منضبط"
        ],
        "structure": "في التراث العربي الكلاسيكي تؤدي الآلات تنويعات على الخط اللحني نفسه (هيتيروفونيا). ومنذ القرن العشرين أدخل عازفو العود المعاصرون تآلفات مفتوحة من 3 إلى 4 أوتار تعتمد على الرابعـات والخامسات لحفظ الروح المقامية دون تقليد الغيتار.",
        "temperament": "في آلة ذات 11 أو 12 وتراً مزدوجاً سرعان ما تتعكر التآلفات الكثيفة ذات 5 أو 6 أوتار. لذا تعتمد أفضل التوزيعات على 3 أو 4 أوتار متجاورة مع الاستعانة بوتر مطلق واحد على الأقل لصون نقاء الرنين.",
        "pitfall": "ضرب التآلف بسرعة وقوة مفرطة بريشة صلبة مما يغطي النغمات بضجيج النقر. الحل: أمِل الريشة بنحو 30 درجة وامررها بهدوء عبر الأوتار ليتفتح صوت كل زوج، وتجنب التآلفات الثقيلة في القرار.",
        "repertoireListenFor": [
          "لاحظ كيف يمزج أنور براهم تآلفات مفتوحة متباعدة مع خطوط لحنية منفردة مستثمراً الصمت لإبراز الهارموني."
        ]
      },
      "les_20_neutral_rast_triad": {
        "tags": [
          "الثالوث المحايد (1–3-–5)",
          "C–E-–G",
          "صوتيات 24-TET",
          "هارموني ربع توني"
        ],
        "structure": "يقسم ثالوث الراست المحايد (1 – 3- – 5 مثل C – E- – G) الخامسة التامة (700¢) إلى نصفين متساويين تماماً من الثالثة المحايدة (350¢ + 350¢)، فلا هو كبير ولا صغير، متجاوزاً ثنائية الفرح والحزن في الهارموني الغربي.",
        "temperament": "لأن الثالثة المحايدة لا تنطبق على التوافقيات الطبيعية الأولى لقرار C، يبدو هذا الثالوث أكثر شفافية عند عزفه مفككاً (أربيج) أو بتوزيع مفتوح يرفع 3- ديواناً فوق القرار الغليظ، مما يفتح أفقاً فريداً للموسيقى المقامية المعاصرة.",
        "pitfall": "جذب E- تلقائياً نحو Eb أو E الطبيعية عند سماع الخامسة C–G معها. الحل: اعزف C → G → E- ببطء مراقباً مؤشر الاستماع 24-TET لتعويد الأذن على قبول الاستقرار المحايد بوضوح.",
        "repertoireListenFor": [
          "اصغِ إلى مقاطع الأربيج حيث تطفو الثالثة المحايدة فوق وتر قرار غليظ راسمةً لوناً مقامياً فريداً."
        ]
      },
      "les_21_cadence_qafla_seq": {
        "tags": [
          "القفلة المقامية (Qafla)",
          "حركة bII → I وbVII → I",
          "تسيير الأصوات",
          "جاذبية الدرجة المتصلة"
        ],
        "structure": "بينما يعتمد الهارموني الأوروبي على قفلة الخامسة الهابطة (V → I)، تستند القفلات المقامية العربية إلى التآلفات المجاورة بنصف تون أو تون كامل (bII → I في الحجاز والكرد؛ bVII → I في البياتي والراست والنهاوند)، محافظةً على نقاء الجنس الأساسي.",
        "temperament": "في تتابع مثل Eb كبير → D كبير (bII → I في حجاز D)، يولّد الهبوط المتوازي بنصف تون جاذبية مقامية قوية دون إدخال نغمات دخيلة على المقام، مما يصوغ نهايات طبيعية في مختلف القوالب المقامية.",
        "pitfall": "عزف كل تآلف ككتلة منفصلة مع رفع جميع الأصابع عند كل انتقال. الحل: حدّد الإصبع الذي يبقى قريباً أو على الوتر نفسه بين خطوة وأخرى لتسيير الأصوات بنعومة نحو وجهة الجملة.",
        "repertoireListenFor": [
          "انتبه كيف يوظّف المرافق دورات قصيرة من bII → I وiv → bIII → bII → I (القفلة الأندلسية) لإسناد جمل العود."
        ]
      },
      "les_22_pos_third_body": {
        "tags": [
          "طبقة الجواب (الديوان الحاد)",
          "الوضعية 3 على الوجه",
          "تباعد لوغاريتمي",
          "ذروة التقسيم"
        ],
        "structure": "في النظرية العربية يُسمى الديوان الغليظ «قراراً» والمنطقة الوسطى «وسطاً» والديوان الحاد «جواباً». على العود يسكن الجواب الوضعية الثالثة فوق الوجه (بعد 10q على الوترين الأول والثاني) حيث تبلغ الجملة ذروتها العاطفية.",
        "temperament": "بعد 10q تتقلص المسافة الفعلية لربع التون إلى أقل من نصف عرضها عند الأنف، كما يرتفع الوتر قليلاً عن الوجه؛ مما يتطلب ضغطاً دقيقاً بطرف الإصبع وتعديلاً سمعياً بالغ الدقة ليحافظ الجواب على نقائه وسط التوزيعات الكثيفة.",
        "pitfall": "رفع الكتف اليسرى أو إمالة العود للنظر إلى الوجه مما يُفقد الإبهام ثباته عند عنق الزند. الحل: أبقِ العود مستقراً في حجرك وارتكز بجانب الإبهام على مفصل الزند كمرساة ثابتة.",
        "repertoireListenFor": [
          "لاحظ البريق النافذ لنغمات الوجه وكيف يستخدم العازف الفرداش السريع (الريشة المزدوجة) لإطالة رنين الجوابات."
        ]
      },
      "les_23_maqam_nikriz": {
        "tags": [
          "جنس النكريز (1–2–b3–#4–5)",
          "محور الحجاز على الدرجة 2",
          "غمّاز G",
          "12-TET درامي"
        ],
        "structure": "يمتلك خماسي جنس النكريز (C–D–Eb–F#–G) خاصية هندسية ثمينة: فإذا بدأت الغناء من درجته الثانية (D–Eb–F#–G) حصلت تماماً على جنس حجاز مكتمل، ولذلك يشكل النكريز والحجاز شريكَين طبيعيين للانتقال في التقسيم.",
        "temperament": "في نصفه العلوي (انطلاقاً من الغمّاز G) يستخدم النكريز التقليدي جنس النهاوند (G–A–Bb–c) أو الراست (G–A–B-–c)، مما يلطف حدة قاعدته — خلافاً للنوى أثر الذي يركّب حجازاً ثانياً في القمة.",
        "pitfall": "الخلط بين مركز النكريز على C والحجاز على D لاشتراكهما في D–Eb–F#–G. الحل: أكّد دائماً الهبوط Eb → D → C والارتكاز الغليظ على القرار C حتى لا يضيع مركز المقام.",
        "repertoireListenFor": [
          "استمع إلى أناقة الانتقال بين قفزة Eb–F# في الأسفل والرباعي الهادئ على G في الطبقة الوسطى."
        ]
      },
      "les_24_transposition_ayyub": {
        "tags": [
          "التصوير (Taswir)",
          "حجاز على النوى (على G)",
          "القالب المتحرك المغلق",
          "إيقاع الأيوب (2/4)"
        ],
        "structure": "يُعرف أداء المقام على قرار مختلف عن درجته التاريخية في الموسيقى العربية بـ «التصوير» (مثل الحجاز على G — حجاز على النوى — بدلاً من D). وفضلاً عن ملاءمة طبقات المغنين يكشف التصوير توليفات جديدة للأوتار المطلقة وألواناً مختلفة على الزند.",
        "temperament": "يتميّز إيقاع الأيوب (أو الزار في 2/4: دم · · كاه · دم · تك ·) بتأرجح آسر يرتبط بحلقات الذكر الصوفية والرقصات الشعبية، وغالباً ما يبدأ بطيئاً ويتسارع تدريجياً. والتصوير فوق نبض مستمر يمنحك حرية العزف على امتداد الزند.",
        "pitfall": "الاعتماد الحصري على أصابع الوضعية الأولى بالأوتار المطلقة والارتباك عند تغيّر الطبقة. الحل: تدرّب على القالب المتحرك المغلق دون أي وتر مطلق لتمييز الأبعاد فوق أي قرار جديد.",
        "repertoireListenFor": [
          "استشعر الدفعة المتأرجحة لنبرة «كاه» قبل الدم الثاني وكيف تصعد الجمل القصيرة من مازورتين بالتوتر تدريجياً."
        ]
      },
      "les_25_egyptian_cairo_school": {
        "tags": [
          "الدوزان المصري (D–G–A–d–g–c)",
          "مدرسة القاهرة",
          "الطرب والليغاتو",
          "قرارات D وG"
        ],
        "structure": "يستبدل الدوزان المصري (D–G–A–d–g–c) وتر C الغليظ بـ D في الوتر السادس وF بـ G في الوتر الخامس، فتتطابق فوراً الأوتار الغليظة المطلقة مع قرار (D) وغمّاز (G) أشهر المقامات المصرية (البياتي والحجاز والصبا والكرد).",
        "temperament": "تمتاز الأعواد المصرية تقليدياً بصندوق أرحب ووجه متين وصوت دافئ عميق وممتد. وتُعلي مدرسة القاهرة (القصبجي والسنباطي وفريد الأطرش) من شأن الجملة الغنائية والهزّة السخية والطرب العاطفي في السياقات اللحنية.",
        "pitfall": "نسيان أن الوتر الخامس أصبح G لا F وعزف نماذج الوضعية الأولى القديمة دون تعديل السمع. الحل: وظّف وترَي D وG المطلقين للترقيم الجهير في وقفات السير دون المبالغة في الهزّة على حساب الوضوح الإيقاعي.",
        "repertoireListenFor": [
          "لاحظ الوقار المهيب لوترَي القرار D وG وهما يجيبان الجمل الغنائية في الطبقة الوسطى."
        ]
      },
      "les_26_turkish_istanbul_school": {
        "tags": [
          "الدوزان التركي (D–E–A–B–e–a)",
          "مدرسة إسطنبول",
          "نظام 53-TET (الكوما)",
          "ريشة رشيقة"
        ],
        "structure": "يتميز العود التركي بزند أقصر (~58.5 سم مقابل ~60–62 سم في العود العربي) ودوزان أعلى بتون كامل (D–E–A–B–e–a أو C#–F#–B–e–a–d)، فتمنح زيادة الشدّ وقصر الزند سرعة في الزخارف وقفزات واسعة ونطقاً بلورياً.",
        "temperament": "في النظرية العثمانية الكلاسيكية (نظام آرال–أزغي–أوزديليك) ينقسم الديوان إلى 53 كوما (~22.6¢ للكوما) لا 24 ربع تون؛ لذا ترتفع الدرجة الثانية في مقام العشّاق (شقيق البياتي) قليلاً عن 2- العربية (~1–2 كوما تحت E)، مما يصنع لهجة إسطنبول المميّزة.",
        "pitfall": "استخدام شدة ضرب الريشة المصرية الثقيلة فوق الجرس الحاد للدوزان التركي. الحل: أرخِ المعصم الأيمن بضربات قصيرة خفيفة مع زخارف يسارية رشيقة دون التفريط في الضبط أو النبض.",
        "repertoireListenFor": [
          "انتبه إلى انسيابية الزخارف السريعة بلا تكلف، وبريق الجرس، وصفاء كل نغمة منطوقة."
        ]
      },
      "les_27_iraqi_baghdad_school": {
        "tags": [
          "الدوزان العراقي (F–C–d–g–c–f)",
          "الفرس المتحرك",
          "مدرسة بغداد",
          "الفراغ والصمت"
        ],
        "structure": "رسّخت مدرسة بغداد (الشريف محيي الدين حيدر وجميل ومنير بشير) رفع الوتر الأول الحاد إلى F (F–C–d–g–c–f)، مما يوسّع المدى العالي دون انتقالات شاقة ويوفّر قرارات قوية بالخامسة والديوان (F–C).",
        "temperament": "تعتمد كثير من الأعواد العراقية على فرس متحرك وشمسية بيضاوية بلا عوارض أسفل الفرس، فتنتج ضربة مركّزة صافية وتأملية تتيح لكل نغمة أن تخفت في الصمت بدقة تشبه موسيقى الحجرة.",
        "pitfall": "ملء كل ثانية بنغمات سريعة دون ترك مساحة للصوت كي يتنفس. الحل: التزم بانضباط بغداد — بعد كل جملة من 4 إلى 6 نغمات عدّ زمنين من الصمت التام مستمعاً لرنين الخشب.",
        "repertoireListenFor": [
          "تأمل التوظيف البارع للصمت، وعمق قرارات F وC، والصفاء الحجري الآسر لمدرسة بغداد."
        ]
      },
      "les_28_taqsim_architecture": {
        "tags": [
          "بناء التقسيم في 4 فصول",
          "الاستهلال (الفصل 1)",
          "الغمّاز (الفصل 2)",
          "الجواب (3) والقفلة (4)"
        ],
        "structure": "التقسيم العظيم ليس تدفقاً عشوائياً بل سرد معماري محكم: (1) الاستهلال يعرض الجنس الأول بتأنٍ في الوسط والقرار؛ (2) الغمّاز يطوّر الجنس الثاني ويفتح للانتقالات؛ (3) الجواب يبلغ الذروة في الديوان الحاد؛ (4) القفلة تهبط بقوس منضبط إلى القرار.",
        "temperament": "في الدقائق الأولى (الاستهلال) ينصبّ التركيز على تثبيت النغمات المميّزة (مثل E- في الراست) «لضبط أذن المستمع» على المقام المختار قبل أي استعراض تقني؛ والتفكير في أربعة فصول يصوغ بناءً متيناً لأي ارتجال.",
        "pitfall": "الصعود خلال الثواني العشر الأولى إلى أعلى النغمات وأسرعها مما يستنفد المنحنى الدرامي مبكراً. الحل: احترم خريطة الطبقات وادّخر الوتر الأول الحاد والوضعية الثالثة للفصل الثالث.",
        "repertoireListenFor": [
          "تتبّع بالساعة المراحل الأربع: الاستهلال الهادئ في الجنس الأول، الحوار عند الغمّاز G، الذروة في الجواب والهبوط الختامي عبر Bb."
        ]
      },
      "les_29_chained_modulation": {
        "tags": [
          "سلسلة الانتقال (Intiqal)",
          "بياتي → حجاز → صبا → بياتي",
          "محور مشترك (D وG)",
          "التماسك المقامي"
        ],
        "structure": "تتابع البياتي (D) → جنس الحجاز على الغمّاز (G) → مقام الصبا (D) → العودة للبياتي (D) هو من أقوى الرحلات الوجدانية في الموسيقى العربية: يبدأ بشجن متزن، ويشتعل درامياً في الجواب (بياتي شوري)، ويغوص في ألم الرابعة الناقصة (Gb) ثم يعيد طمأنينة الرابعة التامة (G).",
        "temperament": "سرّ الانتقالات المتسلسلة هو التمهيد السلس للدرجة المتحولة: فعند الانتقال من البياتي إلى الصبا أكّد الدرجة الثالثة F قبل خفض G إلى Gb، وعند العودة احتفِ باستعادة G الطبيعية بثبات ووضوح.",
        "pitfall": "تبديل المقام كل ثلاث ثوانٍ قبل أن يتشرب المستمع لون كل محطة. الحل: خصّص جملتين كاملتين على الأقل (سؤالاً وجواباً) لكل جنس تزوره قبل المضي إلى التالي.",
        "repertoireListenFor": [
          "استشعر القشعريرة اللحنية في اللحظة التي تتنحى فيها Gb الصبا لتعود G الطبيعية للبياتي عند الرجوع إلى البيت."
        ]
      },
      "les_30_master_recital": {
        "tags": [
          "الخلاصة الكلاسيكية",
          "تقسيم حر + إيقاع 10/8",
          "منصة زِن (Zen)",
          "الهوية الشخصية على العود"
        ],
        "structure": "في الوصلة التراثية أو الحفل المنفرد يعمل التقسيم الحر بلا وزن كبوابة تأملية تهيّئ الأذن لدخول الدورة الإيقاعية (مثل السماعي الثقيل 10/8). والجمع بين حرية الزمن الحر ودقة الميزان المركّب يمثّل النضج الكامل على الآلة.",
        "temperament": "على المسرح الصافي للوضع الغامر (Zen) قلّل المؤشرات البصرية إلى الحد الأدنى واعتمد على المثلث الذي درّبته عبر الفصول العشرة: الأذن الداخلية، ورنين الخشب الطبيعي، والمراجعة الخاطفة لأداة الاستماع 24-TET.",
        "pitfall": "الاعتقاد بأن الإتقان يعني حشد جميع التقنيات معاً. الحل: تُقاس الأستاذية على العود بصفاء الدوزان، وجمال الجرس، وصدق كل سكتة.",
        "repertoireListenFor": [
          "تذوّق الانتقال العضوي بين الارتجال الحر الافتتاحي ودخول السماعي الموزون لتستلهم منه عرضك الخاص في الوضع الغامر."
        ]
      },
      "les_31_dorian_aeolian_folk": {
        "tags": [
          "سلم الدوريان (1–2–b3–4–5–6–b7)",
          "السادسة الكبيرة المميّزة",
          "فولكلور كلتي ومقامي",
          "ارتكاز على D"
        ],
        "structure": "يشترك سلم الدوريان في 6 من أصل 7 نغمات مع الصغير الطبيعي (الإيولي)، مستبدلاً السادسة الصغيرة (b6) بسادسة كبيرة (6). وعلى العود من D تكون هذه النغمة هي B الطبيعية على الوتر الثاني (4q)، فتصنع تبايناً مشرقاً فورياً أمام الثالثة الصغيرة (F).",
        "temperament": "في الفولكلور الأوروبي والروك المقامي والموسيقى التصويرية تتبع النغمات نظام 12-TET نقياً، غير أن الأوتار المزدوجة بلا دساتين تسمح بزحفات رقيقة على السادسة الكبيرة والسابعة الصغيرة مع استمرار أوتار الارتكاز D وA كأرضية دافئة.",
        "pitfall": "الانزلاق بالعادة من النهاوند أو الكرد إلى Bb بدلاً من B الطبيعية. الحل: أبرز حركة F → B → A في الجمل الأولى لترسيخ إشراقة الدوريان، وتجنّب القفلات التونالية المغلقة التي تكسر الطابع المقامي المفتوح.",
        "repertoireListenFor": [
          "لاحظ كيف تضيء السادسة الكبيرة (B الطبيعية على D) الجملة الرئيسية دون أن تفقد المناخ العريق للسلم الصغير."
        ]
      },
      "les_32_lydian_mixolydian_open": {
        "tags": [
          "سلم الليديان (#4)",
          "أجواء سينمائية",
          "الميكسوليديان (b7)",
          "رنين قرب الشمسية"
        ],
        "structure": "يزيل سلم الليديان (C–D–E–F#–G–A–B) الجاذبية الهابطة للرابعة التامة (F → E) ويستبدلها برابعة زائدة صاعدة (F# → G). أما الميكسوليديان (C–D–E–F–G–A–Bb) فيخفض السابعة إلى b7 محاكياً الهبوط الكلاسيكي لمقام العجم.",
        "temperament": "في الموسيقى السينمائية والاندماج الصوتي، يولّد عزف الليديان قرب الشمسية بالجمالية المصرية توافقيات مخملية تنسجم بسلاسة مع التشيللو والبيانو والأجواء المحيطة وتبرز التباين بين #4 وb7.",
        "pitfall": "ترك نغمة F# (#4) معلّقة بلا حلّ إلى G أو E مما يضيع الإحساس بقرار C. الحل: شغّل الارتكاز على C وثبّت ختام الجمل على ثالوث C–E–G قبل التحليق نحو F# مع ترك فراغ للآلات المرافقة.",
        "repertoireListenFor": [
          "تأمّل استخدام الأبعاد المفتوحة للخامسة والسابعة الكبيرة و#4 مما يجعل صندوق العود يتنفس كآلة حجرة."
        ]
      },
      "les_33_power_voicings_box": {
        "tags": [
          "تآلف الخامسة (1–5)",
          "رابعات تامة (A–d–g–c)",
          "قالب متحرك مغلق",
          "كتم خفيف بالريشة"
        ],
        "structure": "يستغني تآلف الخامسة (1–5 مثل D–A) عن الثالثة، ولذلك ينسجم بسلاسة مع المقامات الكبيرة والصغيرة والربع تونية معاً. وعلى الأوتار الأربعة الحادة المضبوطة بالرابعة (A–d–g–c) تقع الخامسة التامة دائماً على مسافة تون واحد (4q) للأمام على الوتر الأعلى المجاور.",
        "temperament": "الخامسة التامة الخالصة (نسبة 3:2) هي أصفى توافق بعد الديوان. وعلى الزند بلا دساتين، حين يضبط الإصبعان 1 و3 الخامسة بدقة يختفي الاهتزاز ويتضاعف إسقاط وجه العود في مرافقة الغيتار أو الباص أو الإيقاع في 12-TET.",
        "pitfall": "تراخي الإصبع 3 قليلاً على الوتر المجاور فتنتج خامسة خافتة غير مضبوطة. الحل: راجع التآلف نغمةً فنغمة ببطء قبل ضرب الوترين معاً بهدوء ودون قسوة.",
        "repertoireListenFor": [
          "انتبه إلى الدقة الإيقاعية لليد اليمنى وهي تناوب بين عبارات القرار وتآلفات الخامسة والرابعة المفتوحة."
        ]
      },
      "les_34_pentatonics_fretless": {
        "tags": [
          "الخماسية الصغيرة",
          "بلوز الصحراء (الساحل)",
          "مجموعات من 3 نغمات",
          "بلا أنصاف أتون"
        ],
        "structure": "تحذف الخماسية الصغيرة (1–b3–4–5–b7) الدرجتين الثانية والسادسة فتزيل جميع أنصاف الأتون. وعلى العود تبني جسراً طبيعياً بين البلوز الأمريكي وموسيقى الطوارق والساحل الإفريقي (مالي والنيجر) القريبة تاريخياً من آلات العود الإفريقية (النغوني والتيدينيت).",
        "temperament": "لأن جميع خطواتها تون كامل (4q) أو تون ونصف (6q)، تكتسب اليد اليسرى سلاسة فورية في الجمل الإيقاعية دون تزاحم الأصابع في أنصاف الأتون، مما يصوغ خلايا ساحرة تتحاور مع الإيقاع.",
        "pitfall": "عزف الخماسية صعوداً وهبوطاً بترتيب خطي جامد كإحماء تقليدي. الحل: اكسر المسار بقفزات رابعة (D→G وF→A وG→C) ونبرات مزاحة وسكتات قصيرة بين موتيفات من 3 نغمات.",
        "repertoireListenFor": [
          "استشعر النبض الآسر للجمل الخماسية القصيرة المستندة إلى نغمات قرار متكررة."
        ]
      },
      "les_35_microtonal_blue_notes": {
        "tags": [
          "نغمة البلوز الأصيلة (3- و7-)",
          "الزحفة بدلاً من الشدّ",
          "جسر دلتا بلوز ↔ راست",
          "استماع 24-TET"
        ],
        "structure": "أثبتت أبحاث الإثنوموزيكولوجيا أن «نغمة البلوز» الأصلية في غناء دلتا المسيسيبي والساحل ليست ثالثة صغيرة ولا كبيرة ثابتة، بل ثالثة محايدة (~350¢) — أي الطبقة نفسها تماماً لدرجة السيكاه (E-) في مقام الراست.",
        "temperament": "بدلاً من شدّ الوتر جانبياً (bend) كما في الغيتار المعدني، يُزلق عازف العود إصبعه طولياً على الزند (زحفة)، داخلاً إلى E- (3-) من الأسفل (Eb → E-) دون الإخلال بدوزان زوج الأوتار.",
        "pitfall": "محاولة شدّ الأوتار المزدوجة جانبياً مما يُفسد تآلف الزوج وقد يزيح الفرس. الحل: التزم دائماً بالزحفة الطولية على امتداد الزند مع استقرار واعٍ على الدرجة المحايدة.",
        "repertoireListenFor": [
          "أصغِ إلى الزحفات التعبيرية فوق الثالثة المحايدة والترايتون (b5) وهي تمزج روح البلوز بصياغة العود."
        ]
      },
      "les_36_blues_shuffle_bass": {
        "tags": [
          "السؤال والجواب",
          "الترايتون b5 (بلو نوت)",
          "قرارات D وA",
          "تأرجح الشافل (Shuffle)"
        ],
        "structure": "يُبنى البلوز الصوتي كحوار حي: جملة غنائية على الأوتار الحادة (سؤال) تعقبها إجابة جهيرة إيقاعية على أوتار القرار (جواب)، وهو ما يعكس تماماً بنية السؤال والجواب في التقسيم الكلاسيكي.",
        "temperament": "خلافاً للروك المستقيم يتأرجح البلوز بتقسيم ثلاثي (طويل–قصير). ويقابل ذلك بالريشة ضربة هابطة (↓) أطول قليلاً وضربة صاعدة (↑) أكثر استرخاءً، مع تكفل القرارات بحفظ التأرجح.",
        "pitfall": "الإفراط في التوقف عند نغمة b5 (Ab على D) أو تقسية النبض وإضاعة التأرجح الثلاثي. الحل: استخدم b5 كبهار عابر وسريع بين G وA لإبقاء الإيقاع متدفقاً.",
        "repertoireListenFor": [
          "راقب كيف تحفظ النغمات الغليظة النبض بينما تبتكر اليد اليسرى ربطات وزحفات رشيقة على الأوتار الحادة."
        ]
      },
      "les_37_ziryab_andalusian": {
        "tags": [
          "زرياب (قرطبة، ق. 9)",
          "القفلة الأندلسية (iv–bIII–bII–I)",
          "الأندلس",
          "رومبا / تانغوس"
        ],
        "structure": "تمثل القفلة الأندلسية (على D: Gm – F – Eb – D) الصلة الحية بين عود الأندلس الوسيط وغيتار الفلامنكو الحديث؛ إذ تهبط درجةً بعد درجة في القرار (G → F → Eb → D) لتنتهي بانحدار نصف تون مغناطيسي bII → I.",
        "temperament": "في الأندلس — وفي فن النوبة المحفوظ في المغرب والجزائر وتونس — يرافق العود الغناء الجماعي بضربات إيقاعية متماسكة وتفكيكات تمهّد لجمالية «الكومباس» الإسباني، حيث يحمل وضوح القرار الهابط توتر الجملة كلها.",
        "pitfall": "إضاعة نبض 4/4 عند تبديل التآلفات في المتسلسل. الحل: تدرّب أولاً على خط القرار الهابط وحده (G – F – Eb – D) فوق إيقاع الرومبا قبل ملء التآلفات الكاملة دون كسر الاستمرارية الإيقاعية.",
        "repertoireListenFor": [
          "اصغِ إلى الحوار التاريخي بين الكومباس الأندلسي والقفلة الهابطة واللون المقامي للحجاز والفريجي."
        ]
      },
      "les_38_phrygian_dom_picado": {
        "tags": [
          "الفريجي السائد (Por Medio)",
          "بيكادو بالريشة (↓↑)",
          "جرس شامي جاف",
          "سلالم هابطة"
        ],
        "structure": "بينما يضغط مقام الحجاز التقليدي الثانية الزائدة قليلاً (Eb أعلى وF# أخفض) ويصعد بسادسة محايدة (B-)، يعمل الفريجي السائد في الفلامنكو بنظام 12-TET مشرق مع b6 (Bb) وb7 (C)، مفضّلاً الجري السريع والنهايات الحاسمة على النبرة القوية.",
        "temperament": "لبلوغ سرعة «البيكادو» بنقاء على العود، أمسك الريشة قصيرة بين الأصابع واضرب قرب الفرس بالطابع الشامي مع تقليص حركة المعصم إلى أدنى مدى؛ فالاقتصاد في الحركة يولّد الوضوح والسرعة في الريشة المتبادلة ↓↑.",
        "pitfall": "التسرّع قبل تزامن اليدين فتخرج نغمات مكتومة. الحل: ابدأ عند 76 BPM بوضوح بلوري لكل ضربة ولا تصعد نحو 108 BPM إلا بعد أن تصبح حركة ↓↑ تلقائية ونظيفة.",
        "repertoireListenFor": [
          "لاحظ الضربة الحادة قرب الفرس والجمل القصيرة التي تنفجر في جري هابط نحو القرار."
        ]
      },
      "les_39_rebetiko_tsifteteli": {
        "tags": [
          "الريبتيكو وإزمير (Smyrneika)",
          "الدوروموي (حجاز / عشاق)",
          "الجفتتلي (8/4)",
          "دوزان تركي–يوناني (D–a)"
        ],
        "structure": "تُعد «الدوروموي» (المسالك) في موسيقى الريبتيكو اليونانية قريبةً مباشرةً للمقامات العربية والعثمانية: هيتزاز (حجاز) وأوساك (بياتي/عشاق) وصباح (صبا) وراست وهزام. وفي تراث إزمير يفتتح العود اليوناني (أوتي) الأغنية بتقسيم مرتجل قبل دخول الجفتتلي (8/4).",
        "temperament": "يحمل إيقاع الجفتتلي (في 8/4: دم · · تك · · تك · دم · دم · تك · · ·) تأرجحاً رحباً وحسياً، وتعمل ضربتا «الدم» في النصف الثاني كمنصة انطلاق لجمل غنائية مزخرفة بلمسات سريعة.",
        "pitfall": "حشو جميع أزمنة 8/4 بنغمات متواصلة دون احترام الفراغات الطويلة. الحل: اترك فراغاً بعد أول «دم» وادخل باللحن مجيباً لضربتَي «التك» المتأرجحتين.",
        "repertoireListenFor": [
          "تذوّق التآلف بين الدوزان المشرق (D–a) والفرْدَش القصير والتأرجح الفريد للجفتتلي."
        ]
      },
      "les_40_modal_jazz_dorian": {
        "tags": [
          "الجاز المقامي",
          "مركز الدوريان المقامي",
          "الرابعات والسادسة الكبيرة",
          "الفراغ والصمت"
        ],
        "structure": "في الجاز المقامي يحمل سلم واحد عدة موازير أو مقطعاً كاملاً (مثل D دوريان في «So What»)، وتتجنب الهارموني القفلات التونالية المتوقعة مفضّلةً خطوطاً مبنية على الرابعـات التامة والسادسة الكبيرة.",
        "temperament": "يضيف العود إلى الجاز المقامي لوناً هجيناً فريداً: إما بضبط 12-TET نقي يتحاور مع البيانو والكونتراباص، أو بانعطافات ربع تونية دقيقة تقرّب الخط من روح المقام عبر موتيفات إيقاعية وسكتات واعية.",
        "pitfall": "ملء الارتجال بكروماتيكيات سريعة آلية تشتّت مركز الدوريان. الحل: التزم بنغمات الدوريان السبع وجدّد الجمل عبر الإيقاع والتقطيع والأبعاد المفتوحة.",
        "repertoireListenFor": [
          "راقب كيف تنبض المقاطع الطويلة فوق قرار واحد بالحياة بفضل الإيقاع والجرس والتنفس."
        ]
      },
      "les_41_seventh_chords_arpeggios": {
        "tags": [
          "تآلفات السابعة (Maj7 · m7 · 7)",
          "النغمات الدليلية (3 و7)",
          "أربيج متصل",
          "اللون الهارموني"
        ],
        "structure": "بينما تتألف الثواليث من 3 نغمات، تضيف التآلفات الرباعية السابعة (كبيرة في Maj7 وصغيرة في m7 والسائدة 7). وتعمل الثالثة والسابعة كنغمات دليلية يكفي سماع انتقالها لتمييز الوظيفة الهارمونية فوراً.",
        "temperament": "عند تفكيك الرباعيات على زند بلا دساتين تتطلب السابعة الكبيرة (11 نصف تون) والسابعة الصغيرة (10 أنصاف أتون) إصغاءً دقيقاً مقابل القرار، ويُبرز الأربيج المتصل صفاءهما بوضوح.",
        "pitfall": "التسرّع في الأربيج دون إتاحة تداخل رنين النغمات. الحل: خفّض السرعة وأبقِ الأصابع على الزند بينما ترنّ الأوتار لصون دقة السابعة والامتداد الطبيعي.",
        "repertoireListenFor": [
          "اصغِ إلى الأربيجات المتتابعة وهي ترسم شفافية هارمونية رشيقة دون إثقال النسيج."
        ]
      },
      "les_42_contemporary_oud_trio": {
        "tags": [
          "ثلاثي العود",
          "الصغير اللحني",
          "حوار موسيقى الحجرة",
          "الديناميك والجرس"
        ],
        "structure": "يجمع السلم الصغير اللحني (1–2–b3–4–5–6–7) بين القاعدة الصغيرة والصعود المشرق بسادسة وسابعة كبيرتين، فيبني جسراً طبيعياً بين الجاز المعاصر وموسيقى الحجرة والارتجال المقامي.",
        "temperament": "في ثلاثي يضم الباص والإيقاع تتسع مساحة العود لتنويع الجرس والديناميك — بين لمسة ناعمة قرب الشمسية وكونترابوينت خفيف وصمت بليغ يمنح الشركاء مجالاً للتعبير.",
        "pitfall": "العزف طوال الوقت بمستوى جهارة واحد يصنع جداراً صوتياً جامداً. الحل: اصنع تبايناً مقصوداً بين جمل هامسة ولحظات غنائية بارزة.",
        "repertoireListenFor": [
          "تأمل الإصغاء المتبادل بين العازفين والأناقة التي تبدأ بها كل جملة وتنتهي."
        ]
      },
      "les_43_nordestino_lydian_b7_baiao": {
        "tags": [
          "النمط الشمالي الشرقي (ليديان b7)",
          "الباياو والزابومبا (2/4)",
          "الرابيكا والفيولا",
          "التأرجح البرازيلي"
        ],
        "structure": "يجمع الليديان b7 (1–2–3–#4–5–6–b7) بين #4 المميّزة للتراث البرازيلي الشمالي الشرقي وb7 الميكسوليدية، ويبدو على العود طبيعياً بشكل لافت سواء في الباياو والفورو أو في الحوار مع المقامات الشرقية.",
        "temperament": "يتطلب إيقاع الباياو والزابومبا (2/4) مرونةً ووضوحاً: ترسم القرارات الأرضية بثبات بينما تدفع النبرات الوسطى الجملة بريشة خفيفة تحفظ روح التأرجح.",
        "pitfall": "عزف اللحن بصرامة آلية تقتل ليونة الباياو. الحل: غنِّ تأرجح الباياو أولاً وأبرز نقاط الالتقاء مع الضربات الغليظة للزابومبا.",
        "repertoireListenFor": [
          "استشعر التأرجح المميّز لميزان 2/4 البرازيلي وبريق #4 وb7 داخل اللحن."
        ]
      },
      "les_44_choro_bass_counterpoint": {
        "tags": [
          "الشورو البرازيلي",
          "البايشارياس على القرارات",
          "نطق الكروش",
          "الزند الكامل"
        ],
        "structure": "يقوم فن الشورو على خطوط لحنية رشيقة وكونترابوينت غني في القرار (البايشارياس) وتنقل سلس بين الطبقات؛ ويتيح توظيف الأوتار الغليظة وكامل الزند في العود وصل القرارات الغنائية بالجمل الحادة.",
        "temperament": "في جمل الشورو السريعة يحمي التموضع الدقيق للأصابع على الزند بلا دساتين والتزامن المحكم بين الريشة واليد اليسرى خطوط الكروش من الاختلاط أو النشاز.",
        "pitfall": "فقدان دقة الضبط عند القفز السريع من الأوتار الغليظة إلى الحادة. الحل: تدرّب على مقاطع وجيزة بسرعة بطيئة مع التحقق من كل نغمة قبل التسريع.",
        "repertoireListenFor": [
          "لاحظ كيف تسير خطوط القرار بإرادة لحنية مستقلة بدلاً من الاكتفاء بترقيم التآلفات."
        ]
      },
      "les_45_bossa_nova_open_harmony": {
        "tags": [
          "البوسا نوفا",
          "تآلفات Maj7 وm7",
          "ديناميك هادئ",
          "العزف قرب الشمسية"
        ],
        "structure": "تمزج البوسا نوفا بين ألحان رقيقة وتآلفات غنية بالسابعات وتوتر متزن، وفي العود يُبرز التفكيك المفتوح والاقتصاد في النغمات دفء الخشب الطبيعي.",
        "temperament": "يتيح ضبط 12-TET النقي رنين السابعات الكبيرة والصغيرة بصفاء فوق القرار دون اهتزازات، فيما تحفظ اللمسة الخفيفة قرب الشمسية رشاقة البوسا نوفا.",
        "pitfall": "المبالغة في قوة الريشة أو سرعتها مما يُفقد البوسا نوفا خفتها. الحل: خفّف الضرب واترك النغمات تتنفّس بهدوء.",
        "repertoireListenFor": [
          "تأمّل الاتزان الإيقاعي والتكافؤ بين القرار والهارموني وانسيابية النبض."
        ]
      },
      "les_46_oud_to_renaissance_lute": {
        "tags": [
          "من العود إلى اللوت",
          "كونترابوينت لصوتين",
          "نبض ثلاثي (3/4)",
          "استقلالية الأصوات"
        ],
        "structure": "ينظّم الكونترابوينت لصوتين خط قرار أكثر ثباتاً وصوتاً علوياً أكثر حركة، وهي كتابة تعانق مباشرةً القرابة التاريخية بين العود العربي واللوت الأوروبي في عصر النهضة.",
        "temperament": "يتطلب إبراز صوتين مسموعين معاً على العود ضبط الجرس والمدة: التمييز بين ثقل القرار الممتد وخفة الصوت الحاد يبقي الخطين واضحين.",
        "pitfall": "طغيان الصوت العلوي على القرار أو قطع القرار مبكراً جداً. الحل: ثبّت القرار على الزمن الأول واتركه يرنّ بينما تعزف الأزمنة التالية بخفة.",
        "repertoireListenFor": [
          "لاحظ كيف يتشابك خطّان مستقلان مع الحفاظ على الوضوح اللحني لكليهما."
        ]
      },
      "les_47_polyphonic_preludes": {
        "tags": [
          "مقدمات بوليفونية",
          "أربيجات متداخلة",
          "استمرار الرنين",
          "دقة بلا دساتين"
        ],
        "structure": "تنمّي المقدمات المفككة السلاسة الهارمونية وانضباط اليد اليمنى عبر بسط التآلفات (مثل Sus4 وMaj7) في خطوط متصلة صاعدة وهابطة.",
        "temperament": "يجعل الرنين الممتد للعود نغمات الأربيج الواحد تتعانق في الهواء؛ وإبقاء أصابع اليد اليسرى ثابتة أثناء اهتزاز الأوتار يولّد الأثر البوليفوني المميّز لمؤلفات اللوت والعود المنفرد.",
        "pitfall": "تسريع الأربيج مع فقدان الانتظام الإيقاعي أو رفع الأصابع مبكراً مما يقطع الرنين المتراكب. الحل: حافظ على نبض متساوٍ وثبّت اليد على شكل التآلف.",
        "repertoireListenFor": [
          "استمع كيف يرسم الأربيج الخلفية الهارمونية بينما توحي النغمات العليا بخط غنائي."
        ]
      },
      "les_48_universal_oud_synthesis": {
        "tags": [
          "خلاصة الدروس الـ48",
          "مقام + إيقاع + عالم",
          "منصة زِن (Zen)",
          "هوية العازف على العود"
        ],
        "structure": "يدعوك الدرس 48 إلى جمع كل ما بنيته: المقامات العربية وأجناسها، والانتقال عبر الغمّاز، والدورات الإيقاعية المتنوعة، والهارموني المفتوح، وحرية الزند الربع توني.",
        "temperament": "أياً كان الأسلوب المختار — عربياً كلاسيكياً أو بلوز أو متوسطياً أو جازاً أو برازيلياً — يبقى جوهر العود هو الإصغاء الدقيق، والضبط الواعي، والعزف بصدق وروح.",
        "pitfall": "الظن بوجود قالب واحد جامد خارج التراث أو خلط العناصر بلا هدف موسيقي. الحل: امتلك الجذور بعمق واجعل كل انتقال في اللون أو الإيقاع أو الوضعية يخدم قصدك التعبيري.",
        "repertoireListenFor": [
          "شاهد كيف يجمع كبار العازفين بين الإتقان التقني والإصغاء العميق والحرية الإبداعية دون التفريط في هويتهم."
        ]
      },
      "les_49_timbre_textural_role_by_style": {
        "tags": [
          "الهيتيروفونيا مقابل الفرقة",
          "المساحة الهارمونية",
          "الأوتار الغليظة والنطق",
          "ديناميك متعدد الأساليب"
        ],
        "structure": "في التراث الشرقي تتيح الهيتيروفونيا لعدة أصوات زخرفة اللحن نفسه بحرية ربع تونية. أما عند انضمام العود إلى الجاز أو الفولكلور أو الموسيقى البرازيلية بجانب البيانو أو الغيتار أو الباص، فإن تحديد دوره النسيجي — لحن رئيسي أو كونترابوينت خفيف أو ارتكاز أو تآلف مفتوح — يمنع تداخل الترددات ويُبرز جمال الخشب.",
        "temperament": "تجمع صوتيات العود بين نقرة الريشة الإيقاعية والرنين المتصل للصندوق؛ ففي التوزيعات الكثيفة يمنح الاقتراب من الفرس وضوحاً أعلى، بينما يوسّع العزف قرب الشمسية دفء القرار والليغاتو.",
        "pitfall": "منافسة الفرقة في الجهارة أو ملء كل مازورة بالتآلفات فوق مرافقة مكتملة. الحل: أنصت للفرقة واستخدم السكتات والنغمات الطويلة والارتكازات المنتقاة.",
        "repertoireListenFor": [
          "راقب كيف يوازن العود بين الحضور اللحني والإنصات المتأني والإسناد الهادئ أثناء عزف بقية المنفردين."
        ]
      },
      "les_50_microtones_vs_tempered_contexts": {
        "tags": [
          "24-TET والفروق التقليدية",
          "الحوار مع 12-TET",
          "القصد الربع توني",
          "حلّ واضح"
        ],
        "structure": "يتيح الزند بلا دساتين التنقل بين الدرجات المحايدة (2- و3-) ونغمات 12-TET المعدّلة. وفي الأساليب المعدّلة يتوقف الوضوح الهارموني على التمييز الواعي بين لحظة التلوين الربع توني المقصود ولحظة الانسجام مع التآلف المعدّل.",
        "temperament": "في سياقات الاندماج تكون أذن العازف هي الجسر بين النظامين: إذ تتطلب نغمات الاستقرار والقفلة ضبطاً ثابتاً، بينما تلمع الانعطافات الدقيقة حين تتباين مع نقاط ارتكاز راسخة.",
        "pitfall": "ترك الدرجات المحايدة متذبذبة بلا مرجع أمام القرار أو الهارموني المحيط. الحل: غنِّ النغمة الهدف في ذهنك قبل وضع الإصبع على الزند.",
        "repertoireListenFor": [
          "لاحظ كيف يظل قصد الضبط ناصعاً حتى عندما يعبر اللحن الحدود بين التقاليد المقامية والهارموني الحديث."
        ]
      },
      "les_51_bridging_maqam_and_world_grooves": {
        "tags": [
          "السير والقفلة في أساليب جديدة",
          "دورات إيقاعية عالمية",
          "هوية العود",
          "ارتجال واعٍ"
        ],
        "structure": "دمج صوت العود في أساليب متعددة لا يعني التخلي عن قواعده التعبيرية: فالتطوير التدريجي للموتيف (السير)، والحوار بين مراكز الجاذبية، والإغلاق الواعي للجملة (القفلة) تمنح عمقاً لأي أسلوب من المتوسطي والبرازيلي إلى الإيقاعات المعاصرة.",
        "temperament": "تنبثق هوية العود من تكامل الجلسة وزاوية الريشة واختيار الأوتار المطلقة والمغموزة والإصغاء لخمود الرنين؛ وحفظ هذه الركائز يُبقي الآلة واضحة الشخصية في أي قالب.",
        "pitfall": "تقليد حركات سطحية لآلات أخرى كالغيتار على حساب تنفّس العود. الحل: تشبّع بإيقاع الأسلوب وهارمونيته، لكن صُغ الجمل وتنفّس بروح العود.",
        "repertoireListenFor": [
          "تأمّل كيف يحافظ كل فنان على بصمته الصوتية الخاصة أثناء تنقله بين السرعات والهارمونيات والتشكيلات المختلفة."
        ]
      },
      "les_52_suznak_hijaz_kar_mirror": {
        "tags": [
          "مقام السوزناك",
          "الحجاز كار",
          "جنس راست + حجاز",
          "المقارن Diff"
        ],
        "structure": "يجمع السوزناك بين جنس الراست (C–D–E-–F–G) في الطابق السفلي وجنس الحجاز (G–Ab–B–C) على الخامسة (الغمّاز)، بينما يعكس الحجاز كار جنس الحجاز في الطبقتين (C–Db–E–F وG–Ab–B–C).",
        "temperament": "في السوزناك تحافظ 3- (E-) على انخفاض الراست الدقيق (-8¢)، بينما تنجذب b6 (Ab) قليلاً للأسفل (-10¢) وترتفع الحسّاسة 7 (B) بنحو (+8¢) لتنعيم الثانية الزائدة.",
        "pitfall": "عزف السوزناك وكأنه حجاز كار منذ البداية مما يُضيع وقار خماسي الراست قبل كشف الحجاز العلوي.",
        "repertoireListenFor": [
          "المدخل الهادئ في الراست ثم الوهج الدرامي المفاجئ عند عبور الغمّاز G.",
          "تماثل قفزتَي الحجاز (Db–E وAb–B) وهما تترددان بين القرار والجواب."
        ]
      },
      "les_53_bayati_shuri_nahawand_murassah": {
        "tags": [
          "البياتي شوري",
          "النهاوند المرصّع",
          "الخامسة الناقصة (b5)",
          "جنس + جنس"
        ],
        "structure": "يصل البياتي شوري بين جنس البياتي (D–E-–F–G) وجنس الحجاز على الرابعة التامة (G–Ab–B–C)، ويطبّق النهاوند المرصّع المبدأ نفسه على قاعدة صغيرة (C–D–Eb–F + F–Gb–A–Bb).",
        "temperament": "في ثانية البياتي المحايدة (E-، -12¢) تجنب السقوط نحو Eb (الكرد)؛ وفي جنس الحجاز العلوي اضغط b5 قليلاً (-10¢) لتعزيز انجذابها نحو الرابعة.",
        "pitfall": "الإطالة في الاستقرار على الخامسة الناقصة (b5) وكأنها نغمة قرار بدلاً من حلّها على الغمّاز (الدرجة الرابعة).",
        "repertoireListenFor": [
          "التباين العاطفي بين رقة D–E-–F واندفاع G–Ab–B.",
          "اللون المرصّع المشرق لبُعد Gb–A فوق الرباعي الصغير."
        ]
      },
      "les_54_athar_kurd_jiharkah_saba_zamzam": {
        "tags": [
          "أثر كرد",
          "الجهاركاه",
          "صبا زمزم",
          "12-TET مقابل 24-TET"
        ],
        "structure": "يعمل أثر كرد (1–b2–b3–#4–5–b6–7–8) وصبا زمزم (1–b2–b3–b4–5–b6–b7–8) ضمن 12-TET بصياغة عربية أصيلة، بينما يجمع الجهاركاه (F) قاعدة كبيرة مع 7- (E-) في الصعود.",
        "temperament": "حتى بلا أرباع أتون في القاعدة يكتسب أثر كرد تعبيراً أعمق برفع طفيف لـ #4 و7 كحسّاستين، بينما يعتمد الجهاركاه انزياح -8¢ على السابعة المحايدة.",
        "pitfall": "عزف صبا زمزم كسلم فريجي عادي دون إبراز الرابعة الناقصة (b4 = Gb) والغمّاز على الثالثة الصغيرة (F).",
        "repertoireListenFor": [
          "الطابع السينمائي الحديث لقفزة b3–#4–5 المميّزة لريبرتوار القاهرة.",
          "إشراقة فا الكبير التي تلطّفها السابعة المحايدة 7- أثناء الصعود."
        ]
      },
      "les_55_baghdad_jurjina_10_8": {
        "tags": [
          "إيقاع الجورجينا",
          "10/8",
          "مدرسة بغداد",
          "الفراغ والصمت"
        ],
        "structure": "يقسم الجورجينا 10 كروشات إلى نبضات غير متماثلة (D·T D·T ·T··)، ويشيع في الأغاني العراقية والبشارف والارتجالات المعاصرة على العود.",
        "temperament": "في مقام البياتي فوق الجورجينا تنفّس على الثانية المحايدة (2-) في الأزمنة 8–10 ليملأ رنين الخشب سكتات نهاية الدورة.",
        "pitfall": "استعجال سكتتَي الزمنين الأخيرين (9 و10) مما يقلّص الدورة إلى 8/8 بفعل العادة الثنائية.",
        "repertoireListenFor": [
          "الاقتصاد في النغمات والدقة الجراحية لليد اليمنى فوق تأرجح 10/8."
        ]
      },
      "les_56_istanbul_aqsaq_9_8_53tet": {
        "tags": [
          "53-TET العثماني",
          "الكوما (22.64¢)",
          "إيقاع الأقصاق (9/8)",
          "السيكاه"
        ],
        "structure": "تقسم النظرية العثمانية الديوان إلى 53 كوما (22.64¢ لكل كوما): التون الكامل 9 كوما (~204¢)، ونصف التون البقية 4 كوما (~91¢)، والسيكاه (3-) 17 كوما (~385¢)، فيما يقسم الأقصاق 9/8 إلى 2+2+2+3.",
        "temperament": "يُظهر التبديل بين 24-TET العربي و53-TET العثماني في المختبر المقامي فوراً سبب إشراق ثالثة راست إسطنبول مقارنة براست القاهرة أو حلب.",
        "pitfall": "رفع الإصبع لسيكاه إسطنبول مع نسيان أن المجموعة الأخيرة في الأقصاق (الأزمنة 7–8–9) تتألف من 3 كروشات لا اثنتين.",
        "repertoireListenFor": [
          "الطبقة العالية البلورية للسيكاه مع التأرجح 2+2+2+3 لإيقاع الأقصاق."
        ]
      },
      "les_57_cairo_masmudi_kabir_zalzal": {
        "tags": [
          "المصمودي الكبير (8/4)",
          "الوحدة (4/4)",
          "تضبيط زلزل (11/9)",
          "الطرب"
        ],
        "structure": "يوسّع المصمودي الكبير المازورة إلى 8/4 (16 تقسيماً) مع ضربتَي دم مهيبتين في البداية، موفّراً مدى رحباً للجمل الغنائية والآلية الطويلة.",
        "temperament": "في ملف زلزل الخالص (الفارابي، ق. 10) ترتفع الخامسة التامة +2¢ (3/2 = 702¢)، وتنخفض الرابعة -2¢ (4/3 = 498¢)، وتستقر الثالثة المحايدة عند 11/9 (347.4¢) مما يقلّص الاهتزاز مع الارتكاز.",
        "pitfall": "فقدان العدّ الداخلي وسط النبضات الـ16 للمصمودي الكبير واستباق عودة الدم الأول.",
        "repertoireListenFor": [
          "فخامة ضربتَي الدم المفتوحتين وهما تحملان جملاً متأنية مزخرفة."
        ]
      },
      "les_58_persian_dastgah_shur_koron": {
        "tags": [
          "دستكاه شور",
          "البربط الفارسي",
          "الكورون (2-)",
          "الكوشه (Gusheh)"
        ],
        "structure": "يقوم دستكاه شور على 1–2-–b3–4–5–b6–b7–8، مشتركاً مع البياتي في الرباعي السفلي لكنه يتطوّر عبر وحدات تقليدية (الرديف والكوشه) تتمحور حول نغمة الشاهد.",
        "temperament": "يضع الكورون الفارسي الدرجة الثانية بين 130¢ و150¢ (قريباً من 2- البياتي)؛ حافظ على نقاء الرابعة التامة واسمح بمرونة هابطة لطيفة في b6.",
        "pitfall": "عزف السلم خطياً من الأعلى إلى الأسفل بدلاً من بناء خلايا صغيرة من 3–4 نغمات تعود دوماً إلى القرار.",
        "repertoireListenFor": [
          "اللمسة الناعمة للريشة الفارسية والعودات التأملية إلى الدرجة الثانية كورون."
        ]
      },
      "les_59_maghreb_gnawa_chaabi_6_8": {
        "tags": [
          "المغرب العربي",
          "الشعبي / كناوة (6/8)",
          "الخماسية على القرارات",
          "تعدد الإيقاع"
        ],
        "structure": "يسند إيقاع الشعبي/كناوة (6/8) أوستيناتو خماسياً (1–b3–4–5–b7) على الأوتار الغليظة للعود، مستحضراً روح الكمبري المغاربي مع إجابات إيقاعية في الطبقة الوسطى.",
        "temperament": "ضبط 12-TET نقي في الخماسيات مع ضربة ثابتة قرب الفرس لإبراز وضوح القرارات فوق نبض 6/8.",
        "pitfall": "ترك الأوتار الغليظة تتداخل عشوائياً — اكتم بخفة باليد اليسرى بين ضربات الجملة المتكررة.",
        "repertoireListenFor": [
          "اندماج العود المغربي مع أوستيناتو آسر في ميزان 6/8."
        ]
      },
      "les_60_indian_raga_bhairav_drone_meend": {
        "tags": [
          "راغا بايراف",
          "دستكاه جهاركاه",
          "ارتكاز / ألاب",
          "ميند / زحفة"
        ],
        "structure": "يُبرز راغا بايراف (Sa–re–Ga–Ma–Pa–dha–Ni–Sa = 1–b2–3–4–5–b6–7–8) التباين بين وقار b2/b6 وإشراق 3/7 ضمن ألاب حر فوق وتر ارتكاز.",
        "temperament": "جرّب تفعيل ملف خالص / زلزل في المختبر المقامي: إذ تندمج الخامسة الخالصة (3/2) والرابعة الخالصة (4/3) بلا اهتزاز تقريباً مع الارتكاز على C.",
        "pitfall": "العزف على عجل ودون زحفات — في راغا بايراف يتقدم الوصل السلس على الوتر نفسه على السرعة.",
        "repertoireListenFor": [
          "التذبذب المتأني (أندولان) على b2 وb6 مستنداً إلى الارتكاز المستمر."
        ]
      },
      "les_61_dulab_loop_risha_mastery": {
        "tags": [
          "أستوديو الدولاب",
          "الريشة (↓/↑)",
          "تكرار متدرّج",
          "الريبرتوار الكلاسيكي"
        ],
        "structure": "تلخّص الدواليب الستة الكلاسيكية في التطبيق (راست وبياتي وحجاز ونهاوند وكرد وهزام) هوية كل مقام في 10–12 خطوة مع اتجاه الريشة الدقيق (↓ صدّ / ↑ ردّ).",
        "temperament": "يرث كل دولاب تلقائياً تردد الدوزان A4 النشط والانزياحات الربع تونية (24-TET أو 53-TET أو .scl) للمقام المختار.",
        "pitfall": "رفع السرعة إلى 1.0× قبل استيعاب أسهم ↑ (الردّ) على أنصاف الأزمنة (½).",
        "repertoireListenFor": [
          "الدقة الموحدة للتخت وهو يفتتح المقام قبل دخول العازف المنفرد."
        ]
      },
      "les_62_motif_recorder_melograph_xray": {
        "tags": [
          "مسجّل الموتيفات",
          "الميلوغراف (CSV/JSON)",
          "مدرب الأذن",
          "التقييم الذاتي"
        ],
        "structure": "مسار متكامل للتدريب الواعي: 1) سجّل جملة على الزند (#mot=...)، 2) تدرّب عليها في تكرار فوق الإيقاع، 3) قِس أداءك بالأشعة السينية (الميلوغراف)، و4) تحقّق من الثالثات والأجناس بالعزف المباشر في مدرب الأذن.",
        "temperament": "قارن متوسط الانحراف المطلق بالسنتات (|¢|) بين الجلسات عبر تصدير CSV؛ فالبقاء دون 12¢ في النغمات الربع تونية دليل على تحكم ممتاز باليد اليسرى.",
        "pitfall": "ترك صوت المركّب مرتفعاً جداً في الغرفة أثناء الالتقاط بالميكروفون — استخدم سماعات أو خط DI لقراءة صافية.",
        "repertoireListenFor": [
          "ثبات نغمات الارتكاز (القرار والغمّاز) في مقابل تعبيرية b2."
        ]
      },
      "les_63_daw_midi_24tet_scala_workflow": {
        "tags": [
          "MIDI 24-TET (.mid)",
          "Pitch Bend 14-bit",
          "Scala (.scl)",
          "إنتاج DAW"
        ],
        "structure": "يولّد مصدّر SMF ملفات .mid من النوع 0 برسالة RPN 0,0 (±2 نصف تون) وأحداث Pitch Bend قبل كل نغمة ربع تونية، مما يتيح توزيع الوتريات والبيانو والسنث في 24-TET و53-TET.",
        "temperament": "يُترجم أي ملف Scala (.scl) مستورد في المختبر المقامي إلى انزياحات دقيقة بالسنتات تسري على صوت التطبيق وملفات .mid المصدّرة معاً.",
        "pitfall": "استيراد ملف .mid ربع توني إلى آلة افتراضية مضبوطة على ±12 نصف تون بدلاً من ±2 — اضبطها على ±2 لضمان دقة الضبط.",
        "repertoireListenFor": [
          "كيف تتحاور الصياغة الربع تونية للعود بسلاسة مع التوزيعات الحديثة وإنتاج الأستوديو."
        ]
      }
    }
  },
  "tr": {
    "modules": {
      "mod_foundation": {
        "title": "1. Temeller ve 12-TET",
        "subtitle": "Çeyrek seslere geçmeden önce açık telleri, 1. Pozisyonu ve 12-TET dizilerini kavrayın."
      },
      "mod_ajnas": {
        "title": "2. Çeşniler (Ajnas) Dünyası",
        "subtitle": "Uzun dizileri ezberlemeyi bırakın: 3–5 notalık bloklarla düşünün ve ilk çeyrek seslerinizi oturtun."
      },
      "mod_sayr_rhythm": {
        "title": "3. Seyir ve Usul",
        "subtitle": "Dizileri müziğe dönüştürün: alt ve üst çeşnileri bağlayın, seyri izleyin ve usule oturun."
      },
      "mod_mobility_mod": {
        "title": "4. Pozisyon Geçişleri ve Geçki",
        "subtitle": "Ünison ve pivot noktalarıyla 1. Pozisyon dışına çıkın ve Güçlü (Gammaz) üzerinden geçki yapın."
      },
      "mod_technique_textures": {
        "title": "5. Teknik, Süslemeler ve Doku",
        "subtitle": "Bariolaj, mikrotonal kaydırma (zahfa) ve ekoller arası tını bilincini geliştirin."
      },
      "mod_expressive_maqamat": {
        "title": "6. İfadeli Makamlar ve Bileşik Usuller",
        "subtitle": "Saba ve Hüzzam gibi derin ifadeli makamları bileşik usullerle birlikte keşfedin."
      },
      "mod_harmony_voicings": {
        "title": "7. Modal Armoni ve Akor Dizilimleri",
        "subtitle": "Ud'un akustik berraklığını koruyarak açık akor dizilimlerini, nötr üçlüleri ve modal kadansları keşfedin."
      },
      "mod_upper_register_transposition": {
        "title": "8. Tiz Bölge (Cevap) ve Şed (Tasvir)",
        "subtitle": "Göğüs bölgesinde (3. Pozisyon) güven kazanın, Nikriz'i keşfedin ve temiz şed yapın."
      },
      "mod_regional_schools": {
        "title": "9. Bölgesel Ekoller ve Akortlar",
        "subtitle": "Kahire, İstanbul ve Bağdat geleneklerindeki akort, tını ve estetik farkları keşfedin."
      },
      "mod_taqsim_mastery": {
        "title": "10. Taksim Mimarisi ve Ustalık",
        "subtitle": "Dramatik yay, zincirleme geçkiler ve derin dinleme ile bütünlüklü doğaçlamalar kurun."
      },
      "mod_world_western_modes": {
        "title": "11. Batı Modları, Folk ve Modal Rock",
        "subtitle": "Ud'un kimliğini kaybetmeden diyatonik modlarda, açık demlerde ve net dizilimlerde çalın."
      },
      "mod_world_blues_pentatonics": {
        "title": "12. Blues, Pentatonikler ve Blue Notlar",
        "subtitle": "Ud'u pentatoniklere, nötr blue notlara ve soru-cevap kalıplarına bağlayın."
      },
      "mod_world_mediterranean_flamenco": {
        "title": "13. Akdeniz, Endülüs ve Flamenko",
        "subtitle": "İnici Endülüs kadanslarını, keskin artikülasyonu ve Doğu Akdeniz ritimlerini keşfedin."
      },
      "mod_world_modal_jazz": {
        "title": "14. Modal Caz ve Çağdaş Ud Üçlüsü",
        "subtitle": "Çağdaş topluluklarda modal etkileşim, yedili arpejler ve dinamik dinleme."
      },
      "mod_world_brazilian_music": {
        "title": "15. Ud'da Brezilya Müziği: Kuzeydoğu, Choro ve Bossa",
        "subtitle": "Ud'u doğal bir üslupla Brezilya ritimlerine, modlarına ve armonik yürüyüşlerine taşıyın."
      },
      "mod_world_lute_synthesis": {
        "title": "16. Erken Müzik (Lavta) ve Küresel Sentez",
        "subtitle": "Ud'u kontrpuan, arpejli prelüdler ve gelenekler arası yaratıcı sentezle buluşturun."
      },
      "mod_world_stylistic_integration": {
        "title": "17. Üslup Bütünleşmesi ve Çok Stilli Tını",
        "subtitle": "Ud'un kimliğini yitirmeden farklı tarzlarda parlaması için tını, mikroton ve doku rolünü uyarlayın."
      },
      "mod_mastery_compound_maqamat": {
        "title": "Böl. 18 · Bileşik Makamlar ve Çapraz Aileler",
        "subtitle": "Görsel Karşılaştırıcı ve Çeşni Kurucu ile farklı ailelerden çeşnileri (Rast+Hicaz, Bayati+Hicaz) birleştirin."
      },
      "mod_mastery_odd_meters_tuning": {
        "title": "Böl. 19 · Aksak Usuller ve Tarihsel Entonasyon Ekolleri (53-TET)",
        "subtitle": "Bağdat, İstanbul ve Kahire'nin aksak usullerini (Curcuna 10/8, Aksak 9/8, Masmudi 8/4) 53-TET ve Zalzal ile çalışın."
      },
      "mod_world_silk_road_maghreb": {
        "title": "Böl. 20 · İpek Yolu, Mağrip ve Hindistan",
        "subtitle": "Ud'u kardeş geleneklere bağlayın: İran Barbatı (Şur Destgâhı), Mağrip 6/8 (Şaabi/Gnawa) ve Raga Bhairav."
      },
      "mod_world_studio_repertoire": {
        "title": "Böl. 21 · Stüdyo: Dolap, Melograf ve DAW İş Akışı",
        "subtitle": "Uygulamayı tam bir laboratuvara dönüştürün: Mızraplı (↓/↑) Dolap döngüleri, Motif Kaydedici, Röntgen ve 24-TET MIDI."
      }
    },
    "lessons": {
      "les_01_open_first_pos": {
        "title": "Açık Teller ve 1. Pozisyon",
        "summary": "Ud sapı perdesizdir; ancak 6 tel çifti C–F–A–d–g–c düzeninde tam dörtlülerle (yalnızca F–A arasında büyük üçlüyle) son derece anlaşılır bir mantık izler.",
        "task": "Senaryoyu uygulayın ve önce eşik (ANF) kenarında 0 parmakla gösterilen açık telleri çalın. Ardından 1. Pozisyon içinde 1, 2 ve 3. parmaklarla nota nota yukarı çıkın.",
        "earTip": "Başparmağınızı sapın arkasında ▲ Başparmak (3q) işaretiyle hizalayın ve açık tellerin tınlamasını entonasyon referansı olarak dinleyin."
      },
      "les_02_ajam_major": {
        "title": "Acem Makamı (Arap Majör Dizisi)",
        "summary": "Acem makamı Batı majör dizisine (12-TET) karşılık gelir. Çeyrek seslere geçmeden önce tam ve yarım perde aralıklarını kalibre etmenizi sağlar.",
        "task": "1. Pozisyonda tüm diziyi Yakut (Karar C) ve Kehribar (Güçlü/Gammaz G) taşlarını izleyerek çalın. Her sesin saptaki yerini doğrulamak için portede notalara tıklayın.",
        "earTip": "Sol eli kaydırmadan çalabileceğiniz tüm ses alanını duymak için «I · 1. Poz» kapsülündeki ▶ düğmesine basın."
      },
      "les_03_nahawand_kurd": {
        "title": "Nihavend Makamı ve Minör Evreni",
        "summary": "Nihavend (armonik/doğal minör) ve Kürdî (Frigyen), 12-TET içindeki iki temel minör sütundur. Nihavend'de 7. derece çıkarken yeden (7), inerken doğal (b7) duyulur.",
        "task": "1. Pozisyonda C üzerinde 1 – 2 – b3 – 4 – 5 derecelerini çalışın. Ardından üst çubuktan «Modalite» menüsünü açıp ↑ Çıkıcı ve ↓ İnici arasında geçerek B'nin Bb'ye dönüşümünü dinleyin.",
        "earTip": "Ek ipucu: C üzerinde Nihavend'e alıştıktan sonra D üzerinde Kürdî makamını deneyin; her ikisi de yalnızca yarım ses kılavuzları (12-TET) kullanır."
      },
      "les_04_what_is_jins": {
        "title": "Çeşni (Jins) Nedir? (Bloklarla Düşünmek)",
        "summary": "Arap ve makam müziğinde her makam, Cins (çoğulu Ecnas) denen iki veya daha fazla bloğun birleşiminden doğar. 4–5 seslik bir cinsi kavramak onlarca makamın kapısını açar.",
        "task": "Klavyede izole edilmiş Nihavend cinsini (1 – 2 – b3 – 4 – 5) inceleyin. Tüm oktavı gezmek yerine yalnızca bu 5 sesle kısa cümleler doğaçlayın ve hep 1 (Yakut) ya da 5 (Kehribar) üzerinde karar kılın.",
        "earTip": "Çalarken her dereceyi mırıldanın: bloğun çekim merkezini hissetmek doğaçlamada tereddüdü ortadan kaldırır."
      },
      "les_05_jins_rast": {
        "title": "Rast Çeşnisi — Nötr Üçlü (3-)",
        "summary": "24-TET sistemine hoş geldiniz. Erik moru yıldız (۞) 3- (E-, Segâh) derecesini gösterir: Eb (minör) ile E natürel (majör) arasında tam ortada yer alan nötr üçlüdür.",
        "task": "C üzerinde dem sesini (Drone) açın ve D (3. açık tel), E- (3. telde 3q kılavuzundaki yıldız) ve F arasında yavaşça gezinin. Portedeki yarım bemol işaretini izleyin.",
        "earTip": "Minör gibi hüzünlü duyuluyorsa 1. parmağı birkaç milimetre ileri alın; majör gibi fazla parlaksa hafifçe geri çekin."
      },
      "les_06_jins_bayati": {
        "title": "Bayati Çeşnisi — Nötr İkili (2-)",
        "summary": "Arap müziğinin en sevilen cinsi aynı mikrotonal E- sesini kullanır; ancak bu kez D (Dügâh) kararı üzerinde nötr 2. derece (2-) olarak içten bir lirizm yaratır.",
        "task": "3. açık teli (D) karar noktası yapın ve 1 – 2- – b3 – 4 (D – E- – F – G) hücresini 0 – 1 – 2 – 0 (2. açık tel) parmak düzeniyle çalın.",
        "earTip": "D dem sesi açıkken F (b3) üzerinde dinlenin ve acele etmeden E- (2-) üzerinden D kararına inin."
      },
      "les_07_maqam_rast": {
        "title": "Rast Makamı — Çıkış, İniş ve Seyir",
        "summary": "Makam yalnızca bir dizi değil, melodik bir yürüyüştür (Seyir). Rast çıkarken nötr 7. dereceyi (B-, Evç) kullanır; inerken bunu küçük 7'liye (Bb, Acem) çevirir.",
        "task": "Klavyedeki numaralı ①→②→③ oklarını (1. İstihlâl cümlesi) izleyin. Cümleyi porte ve sap üzerinde nota nota takip etmek için «▶ Örneği Dinle» düğmesine basın.",
        "earTip": "Seyrin 3 evresini keşfedin: 1. İstihlâl (açılış), 2. Gammaz (5. derecede doruk) ve 3. Kafle (karara iniş)."
      },
      "les_08_maqam_hijaz": {
        "title": "Hicaz Makamı — b2–3 Atlaması",
        "summary": "D üzerinde Hicaz makamı, Eb (b2) ile F# (3) arasındaki artık ikiliyle öne çıkar. Klasik icrada Eb piyanodan biraz dik, F# ise biraz pes duyulur.",
        "task": "Parmak numaraları açıkken 3. telde (d) 1. parmak (2q'da Eb) ile 3. parmak (8q'da F#) arasındaki açıklığı çalışın ve hep 4. derece G'ye (Gammaz) yaslanın.",
        "earTip": "Bileğinizi germeyin: başparmağı gevşetin ve F# sesine sağlam basmak için 2 yerine 3. parmağı kullanın."
      },
      "les_09_sayr_maqsum": {
        "title": "Maksum Usulü (4/4) Üzerinde Kafla",
        "summary": "Maksum usulü (D–T · T D · T ·) Arap repertuvarının en temel ritmik döngüsüdür. Usul üzerinde kafle (karar cümlesi) çalışmak güçlü zamana oturma duygusunu geliştirir.",
        "task": "Maksum ritmini 86 BPM'de başlatın ve Beyati makamının 3. Kafle cümlesini son D (Karar) notası tam ilk DÜM vuruşuna düşecek biçimde çalın.",
        "earTip": "Pes vuruşlarda (DÜM) aşağı mızrap (Rişe), hızlı geçitlerde ise üst-alt dönüşümlü mızrap kullanın."
      },
      "les_10_unison_bridges": {
        "title": "Ünison Köprüleri (=1., =2., =3.)",
        "summary": "Aynı ses bir telde açık, komşu daha pes telde ise basılı olarak çalınabilir. Bu ünison köprüleri hem akort kontrolü hem de tını değişimi sağlar.",
        "task": "Tam klavye görünümünde taşların üzerindeki «=1ª», «=2ª» veya «=3ª» mikrokapsüllerine tıklayarak ünisonu dinleyin ve bağlantı yayını izleyin.",
        "earTip": "1. açık tel yerine 2. telde basılı çalmak daha kadifemsi bir tını verir ve vibrato yapmanıza imkân tanır."
      },
      "les_11_hand_shifts": {
        "title": "Pozisyon Geçişleri (II Orta ve III Göğüs)",
        "summary": "1. Pozisyonun ötesine (10q'daki göğüs birleşimine kadar) çıkarken el, 4 parmak ergonomisini koruyarak blok hâlinde 2. Pozisyona (II) ve 3. Pozisyona (III) kayar.",
        "task": "Başparmak taşınmasını incelemek ve her bölgeyi duymak için «⇄P2» ve «⇄P3» pivotlarına ya da «II · 2. Poz» ve «III · Göğüs» kapsüllerine tıklayın.",
        "earTip": "10q'daki kesikli birleşim çizgisine kayarken sapı sıkmadan başparmağı 1. parmakla birlikte hareket ettirin."
      },
      "les_12_modulation_ghammaz": {
        "title": "Güçlü (Gammaz) Üzerinden Geçki (Rast → Suznak)",
        "summary": "Gammaz (kehribar nota), alt ve üst cinsin buluştuğu menteşedir. 5. derece (G) üzerindeki üst Rast cinsini Hicaz'la değiştirmek ünlü Suzinak makamını doğurur.",
        "task": "C üzerinde Rast makamını uygulayın, 2. Gammaz cümlesini dinleyin ve karara dönmeden önce Geçki Radarından G üzerinde Hicaz cinsini deneyin.",
        "earTip": "Bu gidiş-dönüş (Karar → Gammaz → yeni Cins → Karar) her geleneksel taksimin omurgasıdır."
      },
      "les_13_bariolage_pedal": {
        "title": "Bariolaj ve Açık Tel Demi",
        "summary": "Bir açık dem telini hareketli bir ezgi çizgisiyle dönüşümlü çalmak Udda ritmik akışkanlık içinde iki sesli bir doku oluşturur.",
        "task": "Basılı ezgi notaları ile açık destek telini dönüşümlü çalışın; dem telini ana çizgiye göre daha hafif tutun.",
        "earTip": "Bariolajın berraklığı ezgi (kararlı) ile dem teli (hafif) arasındaki dinamik farka dayanır."
      },
      "les_14_zahfa_microtonal": {
        "title": "Zahfa ve Segâh Makamı (Nötr Karar E-)",
        "summary": "Segâh makamında karar nötr E- derecesine oturur. Kısa ve kontrollü kaydırmalar (zahfa) mikrotonal merkeze şarkı söyler gibi sağlamlık verir.",
        "task": "Segâh üçlüsünü ve 5. dereceye çıkışı keşfedin; kısa kaydırmanın çeyrek ses niyetini nasıl güçlendirdiğini izleyin.",
        "earTip": "Perde belirsizliğinden kaçınmak için kaydırmanın hemen ardından parmağı varış notasının merkezine kilitleyin."
      },
      "les_15_syrian_vs_egyptian": {
        "title": "Tını ve Artikülasyon: Suriye vs. Mısır",
        "summary": "Rişe (mızrap) vuruş noktasını köprü ile kafes arasında kaydırmak aynı makamda Udun parlaklığını, atağını ve tınlama süresini değiştirir.",
        "task": "Köprüye yakın daha kuru ve net artikülasyonu, kafese yakın daha sıcak ve bağlı tınıyla karşılaştırın.",
        "earTip": "Mızrap noktasını düzenlemedeki boşluğa ve cümlenin ifade karakterine göre ayarlayın."
      },
      "les_16_maqam_saba": {
        "title": "Saba Makamı ve Eksik Dörtlü",
        "summary": "Saba makamı 2- derecesinin inceliğini eksik 4'lünün gerilimiyle birleştirerek yüksek duygusal yoğunlukta cümleler yaratır.",
        "task": "Saba cümlelerini çözülüşe giden dar aralığa ve cümleler arasındaki nefes boşluklarına dikkat ederek çalın.",
        "earTip": "Cümlelerin nefes almasına izin verin; Saba'nın ifade gücü aceleye getirildiğinde söner."
      },
      "les_17_maqam_huzam_samai": {
        "title": "Hüzzam Makamı ve Bileşik Usul (10/8)",
        "summary": "Hüzzam rengini 10/8'lik döngülerle (Semaî Sakil gibi) birleştirmek aksak vurguları duyma ve kararlı cümleleme becerisini geliştirir.",
        "task": "10/8 üzerinde iç gruplamaları hissederek ve sus zamanlarını yemeden cümleler kurun.",
        "earTip": "4/4 zorlamak yerine iç ritmik bölmeleri doğal akışıyla sayın."
      },
      "les_18_nawa_athar_finale": {
        "title": "Neveser / Nawa Athar ve Melfuf Usulü",
        "summary": "Neveser (Nawa Athar), 12-TET içinde keskin aralık kontrastı sunar ve kıvrak Melfuf usulü üzerinde güçlü bir ritmik itki kazanır.",
        "task": "Taşınabilir kalıpta parmak düzenini çalışın ve Melfuf nabzına net ritmik motifler oturtun.",
        "earTip": "Hızlı pasajlarda bile değiştirilmiş perdelerin entonasyonunu sağlam tutun."
      },
      "les_19_modal_chords_voicing": {
        "title": "Açık Akorlar ve Tel Berraklığı",
        "summary": "Açık aralıklar (tel başına tek nota, beşliler ve dörtlüler) seçmek Udun çift tellerinin çamurlanmasını önler.",
        "task": "Birlikte tınlatmadan önce her telin berraklığını duymak için akoru tel tel ayırarak çalın.",
        "earTip": "Udda iyi aralanmış daha az nota, sıkışık ve yoğun akorlardan çok daha temiz tınlar."
      },
      "les_20_neutral_rast_triad": {
        "title": "Nötr Üçlü ve Rast Rengi",
        "summary": "Karar, nötr üçlü ve beşliyi birleştirmek majör–minör ikiliğinin dışına çıkan benzersiz bir armonik renk üretir.",
        "task": "Nötr üçlünün karar ile beşli arasındaki dengesini dinleyerek akoru ağır ağır arpejleyin.",
        "earTip": "Berrak bir nötr üçlü, açık dokularda modal rengi anında pekiştirir."
      },
      "les_21_cadence_qafla_seq": {
        "title": "Modal Kadanslar ve Ses Yürüyüşü",
        "summary": "Kadans dizileri komşu derecelerin ve modal merkezlerin kulağı nasıl doğal biçimde karara taşıdığını gösterir.",
        "task": "Kadans adımlarını izlerken ortak kalan ve yanaşık hareket eden sesleri gözlemleyin.",
        "earTip": "Yumuşak ses yürüyüşü, armoni değişse de çizginin sürekliliğini korur."
      },
      "les_22_pos_third_body": {
        "title": "Göğüs Üstünde 3. Pozisyon (Cevap)",
        "summary": "Göğüs bölgesinde perdeler fiziksel olarak daralır; tını melodik doruklar için parlak ve tiz bir projeksiyon kazanır.",
        "task": "Başparmağı hafifçe destekleyip eli gevşek tutarak 3. Pozisyon notalarını keşfedin.",
        "earTip": "Ses alanı tizleştikçe parmağın her milimetresini kulak yönetmelidir."
      },
      "les_23_maqam_nikriz": {
        "title": "Nikriz Makamı ve Modal Karşıtlıklar",
        "summary": "Nikriz, tabanındaki çarpıcı aralık yapısını ifadeli bir üst bölgeyle birleştirerek geniş cümleleme imkânları açar.",
        "task": "Nikriz dizisini çalın; pes bölgeyle 5. derece üzerindeki durakları nöbetleştiren cümleler kurun.",
        "earTip": "Modal merkezin net kalması için kadanslarda kararı güçlü biçimde pekiştirin."
      },
      "les_24_transposition_ayyub": {
        "title": "Eyyub Usulü Üzerinde Şed (Tasvir)",
        "summary": "Bir makamı sürekli bir ritim üzerinde başka bir karara aktarmak (tasvir/göçürme) parmak ve kulak bağımsızlığı kazandırır.",
        "task": "Eyyub usulü üzerinde G kararlı Hicaz'ı aynı aralık çizgisini ve sağlam nabzı koruyarak çalın.",
        "earTip": "Eski pozisyon alışkanlığına güvenmek yerine aralıkları yeni karara göre duyun."
      },
      "les_25_egyptian_cairo_school": {
        "title": "Kahire Akordu ve Estetiği (D–G–A–d–g–c)",
        "summary": "Mısır akordu pes dem tellerini Kahire repertuvarının en sık karar ve güçlü seslerine yaklaştırarak dolgun, şarkılı bir tını sunar.",
        "task": "D–G–A–d–g–c akordunu Beyati cümleleriyle birlikte pes dem tellerinin tınlamasını dinleyerek keşfedin.",
        "earTip": "Pes açık telleri gürlüğü abartmadan ifadeli bir vurguyla kullanın."
      },
      "les_26_turkish_istanbul_school": {
        "title": "İstanbul Akordu ve Artikülasyonu",
        "summary": "Türk akordu tel gerginliğini ve berraklığı artırarak keskin artikülasyon, ince süslemeler ve ritmik çeviklik kazandırır.",
        "task": "Makamı Türk akordunda dinleyip çalarken artikülasyon ve cümleleme netliğini gözlemleyin.",
        "earTip": "Her notanın şeffaflığını korumak için mızrabı (Rişe) hafif ve kontrollü tutun."
      },
      "les_27_iraqi_baghdad_school": {
        "title": "Bağdat Akordu ve Mekânsal Berraklık",
        "summary": "Irak akordu tiz ses alanını genişletir; akustik berraklığı, sessizliği ve her tek notanın dinlenişini öne çıkarır.",
        "task": "Çalgının doğal tınlama süresini duymak için aralarında belirgin suslar bırakarak kısa cümleler çalın.",
        "earTip": "Cümleler arasındaki sessizlik, çalınan notalar kadar ifadenin ayrılmaz parçasıdır."
      },
      "les_28_taqsim_architecture": {
        "title": "Bir Taksimin Dramatik Yayı",
        "summary": "İyi bir doğaçlama zaman içinde gerilim ve gevşemeyi örer: berrak açılış, gelişim, doruk ve bilinçli karar.",
        "task": "Seyir hattını izleyin ve karara inmeden önce ses alanı yükselerek büyüyen bir cümle kurun.",
        "earTip": "En tiz bölgeye çıkmadan önce cümlenin varış noktasını zihninizde planlayın."
      },
      "les_29_chained_modulation": {
        "title": "Zincirleme Geçkiler ve Karara Dönüş",
        "summary": "Farklı modal renkler arasında dolaşıp özgün merkeze berrakça dönmek eserin bütünlüğünü bozmadan zenginlik katar.",
        "task": "Etkin merkezden Geçki Radarını keşfedin ve başlangıç noktasına bilinçli bir dönüş çalışın.",
        "earTip": "Her geçki açık bir giriş, gelişim ve kararlı bir dönüşle anlam kazanır."
      },
      "les_30_master_recital": {
        "title": "Klasik Sentez: Taksim ve Bileşik Usul",
        "summary": "Mikrotonal duyum, cümleleme ve bileşik usulü Daldırma (Zen) Modunda bütüncül bir pratikte birleştirin.",
        "task": "Ön ayarı uygulayın, dilediğinizde usulü açın ve ezgi, artikülasyon ve net kalışları birleştirerek doğaçlayın.",
        "earTip": "Hızdan çok kulağınıza ve cümlenin nefesine güvenin."
      },
      "les_31_dorian_aeolian_folk": {
        "title": "Doryen Modu ve Modal Folk",
        "summary": "Doryen modu minör rengi karakteristik büyük 6'lı ile birleştirerek açık dem telleri ve halk ezgileriyle doğal uyum sağlar.",
        "task": "Basılı seslerle açık destek tellerini nöbetleştirerek Doryen modunda motifler çalın.",
        "earTip": "Ezginin Doryen rengini pekiştirmek için büyük 6'lıyı belirginleştirin."
      },
      "les_32_lydian_mixolydian_open": {
        "title": "Açık Alanda Lidyen ve Miksolidyen",
        "summary": "Lidyen (#4) ve Miksolidyen (b7), film müzikleri, düzenlemeler ve modal doğaçlamalar için ferah ve aydınlık atmosferler sunar.",
        "task": "Karar üzerinde modun karakteristik derecesini öne çıkaran uzun ve geniş nefesli cümleler deneyin.",
        "earTip": "Ahşabın sıcak tınısını parlatmak için seslerin acele etmeden tınlamasına izin verin."
      },
      "les_33_power_voicings_box": {
        "title": "Beşli Dizilimler ve Modal Ritim",
        "summary": "Tam beşli açık akorları, modal ritimler ve füzyonlarda armonik çakışma yaratmadan doğrudan destek verir.",
        "task": "Taşınabilir kalıpta voicing'i çalışın; kısa riffleri net ritmik vurgularla birleştirin.",
        "earTip": "Dalgalanmayı (vuru) önlemek için beşli aralığında tam entonasyon hedefleyin."
      },
      "les_34_pentatonics_fretless": {
        "title": "Perdesiz Klavyede Minör Pentatonik",
        "summary": "Minör pentatonik, ritmik doğaçlama, blues ve füzyonlar için dolaysız ve ifadeli motifler sunar.",
        "task": "Minör pentatonikte ritim, artikülasyon ve tekrarları çeşitlendirerek kısa hücreler çalın.",
        "earTip": "Diziyi baştan sona koşmak yerine küçük çeşitlemelerle kısa motifleri yineleyin."
      },
      "les_35_microtonal_blue_notes": {
        "title": "Nötr Blue Notlar ve Kaydırmalar (Zahfa)",
        "summary": "Nötr üçlü ve yedili, Udun mikrotonal ifade gücünü blues'un vokal bükülmeleriyle buluşturur.",
        "task": "Tam hedefi oturtmak için canlı dinleme açıkken nötr sese doğru kısa kaydırmalar deneyin.",
        "earTip": "Kaydırmanın yönü net, varış noktası ise kararlı olmalıdır."
      },
      "les_36_blues_shuffle_bass": {
        "title": "Soru-Cevap ve Shuffle Hissi",
        "summary": "Tiz tellerdeki şarkılı cümlelerle pes tellerdeki yanıtları nöbetleştirmek Udda canlı bir ritmik diyalog kurar.",
        "task": "Tiz bölgede soru cümleleri çalıp zamana oturan pes seslerle yanıt verme çalışması yapın.",
        "earTip": "Üçlemeli salınımda (swing) rahat ve istikrarlı bir nabız koruyun."
      },
      "les_37_ziryab_andalusian": {
        "title": "Endülüs Kadansı ve Tarihsel Köprü",
        "summary": "Yanaşık derecelerle inen kadans, Akdeniz modal geleneğini Endülüs ve flamenko yürüyüşleriyle buluşturur.",
        "task": "Kadans adımlarını izlerken bas çizgisinin karara doğru inişini dikkatle takip edin.",
        "earTip": "Kadans gerilimini taşımak için her değişimde bas sesine berraklık verin."
      },
      "les_38_phrygian_dom_picado": {
        "title": "Frigyen Dominant ve Keskin Artikülasyon",
        "summary": "Frigyen Dominant güçlü bir modal gerilim taşır ve hızlı geçitlerde temiz, keskin bir mızrap artikülasyonu ister.",
        "task": "Her notayı berrak ve zamanda tutarak kısa cümleler ve inici koşular çalışın.",
        "earTip": "Hız aramadan önce netlik kazanmak için sağ bilekteki hareketi olabildiğince ekonomik tutun."
      },
      "les_39_rebetiko_tsifteteli": {
        "title": "Rebetiko, İzmir Üslubu ve Çiftetelli",
        "summary": "Çiftetellinin (8/4) geniş salınımı ifadeli ezgiler, kısa süslemeler ve nefes boşluklarıyla kusursuz örtüşür.",
        "task": "Ritmin dayanaklarını dinleyerek ve fikirler arasında boşluk bırakarak Çiftetelli üzerinde cümleler kurun.",
        "earTip": "Tüm zamanları doldurmayın; boşluk 8/4'ün salınımını öne çıkarır."
      },
      "les_40_modal_jazz_dorian": {
        "title": "Doryen Merkezi Üzerinde Doğaçlama",
        "summary": "Tek bir modal merkezi sürdürmek hızlı akor değişimleri yerine ritmik çeşitlilik, ifadeli aralıklar ve topluluk dinleyişi ister.",
        "task": "Ritim, ses alanı ve susları çeşitlendirerek Doryen üzerinde motifler geliştirin.",
        "earTip": "Cümleyi tazelemek için sessizliği ve bölge değişimlerini kullanın."
      },
      "les_41_seventh_chords_arpeggios": {
        "title": "Yedili Arpejler ve Armonik Renk",
        "summary": "Yedili akorları arpejlemek kılavuz sesleri öne çıkarır ve caz ile füzyon bağlamlarında yeni armonik ufuklar açar.",
        "task": "Her dereceyi duyup tellerin tınlamasını koruyarak akoru berrakça arpejleyin.",
        "earTip": "3'lü ve 7'linin temiz entonasyonu akorun rengini kesin biçimde belirler."
      },
      "les_42_contemporary_oud_trio": {
        "title": "Üçlü Formatında Dinamikler ve Dinleme",
        "summary": "Üçlü veya oda müziği topluluklarında ezgi, ölçülü destek ve sessizlik arasında geçiş yapmak grubun dokusunu dengeler.",
        "task": "Ritim üzerinde daha içe dönük anlarla daha belirgin çıkılan pasajları nöbetleştirerek çalışın.",
        "earTip": "Ne zaman alan açıp ne zaman öne çıkacağınıza karar vermek için diğer çalgıları dinleyin."
      },
      "les_43_nordestino_lydian_b7_baiao": {
        "title": "Lidyen b7 ve Kuzeydoğu Brezilya Ritmi",
        "summary": "Lidyen b7 modu, salınım ve berrak artikülasyonla çalındığında canlı ezgiler ve Kuzeydoğu Brezilya ritimleriyle bütünleşir.",
        "task": "Ölçünün ritmik nabzını ve vurgularını hissederek Lidyen b7 cümleleri çalın.",
        "earTip": "Ritmik salınım, güçlü vurgularla hafif notalar arasındaki dengeye dayanır."
      },
      "les_44_choro_bass_counterpoint": {
        "title": "Artikülasyon, Bas Yürüyüşü ve Kontrpuan",
        "summary": "Sekizlik hatlar ve bas kontrpuanı (baixarias), Udda bölgeleri birbirine bağlar ve Choro'nun akıcılığıyla söyleşir.",
        "task": "Ritmik süreklilik ve temiz entonasyonla pes ve tiz sesleri bağlayan geçitler çalışın.",
        "earTip": "Bas çizgisini armoniyi yönlendiren bağımsız bir ezgi gibi dinleyin."
      },
      "les_45_bossa_nova_open_harmony": {
        "title": "Bossa Nova, Yedililer ve İnce Dokunuş",
        "summary": "Bossa Nova'nın ritmik hafifliği ve yedilileri, ölçülü bir dokunuş ve Udun doğal tınlamasına özen ister.",
        "task": "Sakin ve dengeli bir tempoyu koruyarak akoru yumuşakça arpejleyin.",
        "earTip": "Rişede daha az baskı kullanmak yedili renklerini zarifçe öne çıkarır."
      },
      "les_46_oud_to_renaissance_lute": {
        "title": "Ud ve Lavta: İki Sesli Kontrpuan",
        "summary": "Ud ile Avrupa lavtasının ortak tarihi, tek çalgıda iki bağımsız sesi berrakça yürütme sanatında yansır.",
        "task": "Pes ses ile üst çizginin diyalogunu gözlemleyin ve iki katmanı da net duyurmaya çalışın.",
        "earTip": "Üst sesin ezgi çizgisini bastırmadan pes desteği sürdürün."
      },
      "les_47_polyphonic_preludes": {
        "title": "Arpejli Prelüdler ve Rezonans",
        "summary": "Arpejli prelüdler sol el kontrolünü güçlendirir ve çalgının doğal tınlama zenginliğinden yararlanır.",
        "task": "Sesler arasında kesintisiz bir akış arayarak arpeji eşit zamanlarla çalın.",
        "earTip": "Ritmik düzenlilik ve temiz entonasyon arpeji çok daha etkileyici kılar."
      },
      "les_48_universal_oud_synthesis": {
        "title": "Küresel Sentez: Makam, Ritim ve Ses",
        "summary": "Her tarzda berraklık ve özgün kimlikle doğaçlamak için makamları, dizileri, usulleri ve klavye duyumunu birleştirin.",
        "task": "Ön ayarı uygulayın; modal cümlelemeyi aktif ritmik nabız ve bilinçli tını seçimiyle harmanlayarak doğaçlayın.",
        "earTip": "Müzikal kimlik, dikkatli dinleyişten ve her cümledeki içten niyetten doğar."
      },
      "les_49_timbre_textural_role_by_style": {
        "title": "Çok Stilli Topluluklarda Doku Rolü ve Tını",
        "summary": "Klasik Arap müziğinde Ud genellikle ezgiyle birlikte yürür (heterofoni). Akorlu, nefesli, yaylı veya Batı vurmalılı topluluklarda ise orta bölgeyi tıkamadan açık demler ya da hafif cümleler arasında rol seçer.",
        "task": "Ön ayarı uygulayın; 2. ve 1. tellerde şarkılı ezgi ile açık tellerde ritmik destek arasında geçiş yaparak paylaşım hâlinde bölge ve artikülasyonun nasıl değiştiğini gözlemleyin.",
        "earTip": "Armoniyi başka çalgılar dolduruyorsa yoğun akorlar yerine kısa motifler, dem sesleri ve temiz suslar seçin."
      },
      "les_50_microtones_vs_tempered_contexts": {
        "title": "Mikrotonalite ve Eşit Temperaman Bağlamları",
        "summary": "Udu farklı tarzlara uyarlamak, makamların 24-TET nüansları ile tampere akort (12-TET veya koma sistemleri) arasındaki ilişkiyi bilmeyi; çeyrek sesi (3-, 2-) ne zaman koruyup ne zaman armoniye yaslanacağını seçmeyi gerektirir.",
        "task": "24-TET Dinleme ve Drone açıkken nötr üçlü (3-) ile yarım ses referanslarını (b3 / 3) karşılaştırın; mikrotonal renge tereddütsüz girip çıkmayı çalışın.",
        "earTip": "Mikrotonalite yönlü ve kararlı olduğunda etkileyicidir; perdeler arasındaki tereddüt detone gibi duyulur."
      },
      "les_51_bridging_maqam_and_world_grooves": {
        "title": "Makam, Modlar ve Dünya Ritimleri Arasında Köprü",
        "summary": "Olgun bir füzyon, Batı modları, pentatonikler, Lidyen b7 veya farklı kültürlerin ritimleri üzerinde çalarken bile Udun cümleleme mantığını (Seyir), çekim merkezini ve kalışını (Kafle) korumasıyla doğar.",
        "task": "Ön ayarı uygulayın ve modal yayı (açılış, gerilim, karara çözülüş) aktif ritmik nabızla birleştiren cümleleri sapın farklı pozisyonlarında doğaçlayın.",
        "earTip": "Dar Arap repertuvarı dışında bile başlangıç, gelişme ve varış düşünmek her Ud solosuna anlatı bütünlüğü verir."
      },
      "les_52_suznak_hijaz_kar_mirror": {
        "title": "Suznak ve Hicazkâr: Güçlü Üzerinde Hicaz Parıltısı",
        "summary": "Suzinak makamı tabandaki güneşli Rast beşlisini (C) tam 5'li (G) üzerindeki dramatik Hicaz cinsiyle birleştirir; Hicazkâr ise her iki katta da Hicaz cinsini aynalayarak çift artık ikili simetrisi kurar.",
        "task": "Suzinak (C) ön ayarını uygulayın, Seyir cümlesini çalın ve Modal Lab → Diff Karşılaştırıcı ile aynı kararda Suzinak × Rast ve Suzinak × Hicazkâr farklarını inceleyin.",
        "earTip": "Gammaz G üzerindeki b6–7 (Ab–B) atlamasının C kararını yitirmeden alt Rast'ın dinginliğini nasıl dönüştürdüğünü dinleyin."
      },
      "les_53_bayati_shuri_nahawand_murassah": {
        "title": "Bayati Şuri ve Nihavend Murassa: Eksik 5'li Gerilimi",
        "summary": "4. dereceye (Gammaz) Hicaz cinsi yerleştirildiğinde hem Beyati Şuri hem Nihavend Murassa tam 5'li yerine yakıcı bir b5 ve ardından büyük 6'lı getirerek anında çekim yaratır.",
        "task": "D üzerinde Beyati Şuri seyrini çalın, 4. derece üzerindeki gerilimi (G → Ab → B) hissedin ve aynı tarifi Modal Lab → Cins + Cins Kurucu'da (10q pivotta Beyati + Hicaz) yeniden kurun.",
        "earTip": "b5'i 4. dereceye doğru çekilen ifadeli bir geçit sesi olarak kullanın; dörtlüye bu gevşeme Şuri'nin ruhudur."
      },
      "les_54_athar_kurd_jiharkah_saba_zamzam": {
        "title": "Eser Kürdi, Çargâh ve Saba Zemzem: 12/24-TET Köprüleri",
        "summary": "Her klasik makam tabanda çeyrek ses kullanmaz: Eser Kürdî ve Saba Zemzem %100 Doğu sözdizimiyle 12-TET çalışırken, Çargâh/Ciharkâh majör tabanı (F) çıkışta mikrotonal 7- ile renklendirir.",
        "task": "Eser Kürdî'nin (C) sinematik b2–b3–#4–5 sıçramasını keşfedin; seçiciden Saba Zemzem (D) ve Ciharkâh'a (F) geçerek hangi perdelerin mikrotonal ayar istediğini karşılaştırın.",
        "earTip": "Eser Kürdî'de b3 ve b2 üzerinden C kararına inmeden önce #4 (F#) sesini açık G teline (5'li) karşı tınlatın."
      },
      "les_55_baghdad_jurjina_10_8": {
        "title": "Bağdat ve Irak: Curcuna Usulü (10/8) ve Asılı Cümleler",
        "summary": "Curcuna/Corcina usulü (10/8, 3+2+2+3 veya D·TD·T·T··) Irak Ud ekolünün (Münir Beşir, Nasır Şamma) kalbidir; döngü sonundaki suslar geniş nefesli, asılı cümlelere davet eder.",
        "task": "Curcuna (10/8) usulünü 108 BPM'de başlatın, 1. ve 4. zamanlardaki iki DÜM'ü hissedin ve 9–10. zamanlarda bilinçli sessizlik bırakarak Beyati (D) doğaçlayın.",
        "earTip": "İçinizden «1-2-3 · 1-2 · 1-2 · 1-2-3» sayın ve her bölmeyi doldurmayın; Curcuna'nın büyüsü aksak salınımındadır."
      },
      "les_56_istanbul_aqsaq_9_8_53tet": {
        "title": "İstanbul ve 53-TET: Aksak Usul (9/8) ve Komalarla Segâh",
        "summary": "Osmanlı ekolünde (22,64¢'lik 53 koma sistemi) Segâh (3-) perdesi (~385¢, 17 koma) Arap Sikah'ından (~342–350¢) daha diktir; 9/8 Aksak usulüyle (2+2+2+3) birleşerek İstanbul rengini tanımlar.",
        "task": "Modal Lab → 53-TET / Scala.scl sekmesinden «Osmanlı 53-TET» profilini açın, Aksak (9/8) ritmini başlatın ve akort cihazı açıkken Rast (C) makamını 24-TET ile 53-TET arasında kıyaslayın.",
        "earTip": "3. dereceye (E-) dikkat edin: Osmanlı 53-TET'te nötr 24-TET'e göre yaklaşık +35¢ yükselerek Batı büyük üçlüsünün neredeyse bir koma altına oturur."
      },
      "les_57_cairo_masmudi_kabir_zalzal": {
        "title": "Görkemli Kahire: Masmudi Kebir (8/4) ve Zalzal (11/9)",
        "summary": "Görkemli Masmudi Kebir (16 darplı 8/4) Mısır Tarab klasiklerini ve ağır muvaşşahları taşır. Saf / Zelzel entonasyonunu (11/9 = 347,4¢ ve saf 3/2 beşli) açtığınızda Udun tarihsel rezonansını duyarsınız.",
        "task": "Modal Lab → 53-TET /.scl içinden «Saf / Zelzel» profilini etkinleştirin, Masmudi Kebir'i (8/4) açın ve açılıştaki iki DÜM'e yaslanarak Ciharkâh (F) veya Rast (C) üzerinde geniş ezgiler çalın.",
        "earTip": "Saf beşliyi (3/2) dem sesine karşı uzatırken Mısır (sıcak, vurmalı) ve Suriye (parlak, açık) tınılarını karşılaştırın."
      },
      "les_58_persian_dastgah_shur_koron": {
        "title": "İran ve Barbat: Şur Destgâhı ve Koron Mikrotonu (2-)",
        "summary": "İran Barbatı, Arap Udunun doğrudan atasıdır. Dastgah Şur'da koron 2. derece (2-, natürelden hafifçe pes) içten ve dingin bir tanık ses (Şahid) işlevi görür.",
        "task": "Dastgah Şur (D) ön ayarını uygulayın, dem sesi üzerinde mikrotonal diziyi dinleyin ve zarif süslemelerle 2- (E-) ile 4. derece (G) sıçramasını öne çıkaran ağır cümleler kurun.",
        "earTip": "Şur'u Beyati ile kıyaslayın: küçük 6'lı (b6 = Bb) ve küçük inici hücreler (Guşe) Şur'a daha içe dönük bir hava verir."
      },
      "les_59_maghreb_gnawa_chaabi_6_8": {
        "title": "Mağrip ve Gnawa: Şaabi (6/8) İçinde Pentatonik Rifler",
        "summary": "Fas'tan Tunus'a Ud, 6/8'lik üçlü döngülerde Gnawa Guembri'si ve Şaabi repertuvarıyla söyleşir. Pes dem tellerinde (C, F, A) pentatonik ostinatolar çalmak hipnotik bir ritmik trans doğurur.",
        "task": "Şaabi / Gnawa (6/8) ritmini 114 BPM'de başlatın ve Minör Pentatonik (D) üzerinde pes dem telleriyle tiz yanıtları nöbetleştiren 2 ölçülük bir riff kurun.",
        "earTip": "6/8 içindeki 2'ye karşı 3 poliritmini hissedin: üçlü salınım için 1 ve 4. vuruşlara, Afrika gerilimi için her 2 sekizlikte bir çapraz vurgulara yaslanın."
      },
      "les_60_indian_raga_bhairav_drone_meend": {
        "title": "Hindistan ile Diyalog: Dem Üzerinde Raga Bhairav ve Meend/Zahfa",
        "summary": "Raga Bhairav (şafağın büyük ragası), Hicazkâr ve Çehargâh ile aynı iskeleti (1–b2–3–4–5–b6–7) paylaşır; ancak sürekli dem sesi üzerinde ağır kaydırmalarla (Meend/Zahfa) çiçek açar.",
        "task": "Perküsyonsuz C dem sesini açın, tam odak için Zen Moduna geçin ve aynı telde parmağı kaydırarak b2 → 1 ile b6 → 5 bağlantılarını kuran ağır bir Alap/Taksim geliştirin.",
        "earTip": "Raga Bhairav'da b2 (Db) ve b6 (Ab) ağır ve derin bir salınım (Andolan) taşır — her notanın dem sesine karşı 3–4 saniye nefes almasına izin verin."
      },
      "les_61_dulab_loop_risha_mastery": {
        "title": "Dolap Ustalığı ve Sağ El Mızrabı (↓/↑ Döngü)",
        "summary": "Dulab, şarkı veya taksim öncesi makamı ilan eden klasik saz açılışıdır. Aşamalı döngüde (0.5× → 0.85× → 1.0×) çalışmak güçlü zamanlarda Sadde (↓) ve zayıf zamanlarda Radde (↑) dengesini oturtur.",
        "task": "Üst çubuktan Dulab'ı açıp «Dulab Rast» veya «Dulab Beyati» seçin; ↓/↑ oklarını izleyerek 0.65× hızda başlayın ve Maksum eşliğinde 1.0× hızına çıkın.",
        "earTip": "Sağ bileği gevşek tutun: her Radde (↑) neredeyse Sadde (↓) kadar dolgun tınlamalı ve sekizliklerde tempo kaçmamalıdır."
      },
      "les_62_motif_recorder_melograph_xray": {
        "title": "Motif Kaydedici, Taksim Röntgeni (Melograf) ve YIN",
        "summary": "Udda en hızlı gelişim döngüsü üretim ile nesnel ölçümü birleştirir: klavyede 4–8 notalık bir motif kaydedin, Melograf ile canlı çalın ve Kulak Eğiticisinde aralıkları doğrudan Udla doğrulayın.",
        "task": "Dulab → Motif Kaydediciyi açıp Hicaz (D) cümlesi kaydedin; ardından akort cihazı + ● Röntgen Kaydı ile |¢| ortalamanızı inceleyip CSV veya JSON olarak dışa aktarın.",
        "earTip": "Hızlandığınızda b2 (Eb) sesini dikleştirme veya 3. dereceyi (F#) pesleştirme eğiliminizi görmek için Melograf ısı haritasını kullanın."
      },
      "les_63_daw_midi_24tet_scala_workflow": {
        "title": "Mikrotonal Prodüksiyon: 24-TET MIDI (.mid) ve Scala (.scl)",
        "summary": "Ud sözlüğünü çeyrek sesleri kaybetmeden DAW veya nota editörünüze taşıyın: dizileri, Seyir cümlelerini, Dulabları veya motifleri 14-bit Pitch Bend (±50¢) içeren .mid olarak dışa aktarın ve tam reçeteleri URL ile paylaşın.",
        "task": "Suzinak (C) etkinken Dışa Aktar & Oturumlar'ı (veya ⌘K → MIDI 24-TET Dışa Aktar) açın, Seyir .mid dosyasını indirin ve 53-TET / Scala.scl sekmesinde özel bir dizi içe aktarmayı deneyin.",
        "earTip": "DAW'da .mid dosyasını açtığınızda her çeyrek sesin tam korunması için sanal enstrümanın Pitch Bend aralığını ±2 yarım sese (GM/RPN 0,0) ayarlayın."
      }
    },
    "dossiers": {
      "les_01_open_first_pos": {
        "tags": [
          "Dörtlü Tel Düzeni (C–F–A–d–g–c)",
          "Üst Eşik (Anf)",
          "3q'da Başparmak",
          "1–2–3. Parmaklar"
        ],
        "structure": "Ud sapı üst üste binen tam dörtlüler (A→d→g→c ve C→F) biçiminde kurulur; yalnızca 5. tel (F) ile 4. tel (A) arasında büyük üçlü kırılması vardır. Bu sayede bir telde öğrendiğiniz 4 notalık herhangi bir kalıp komşu tiz tellerde aynı geometriyle tekrarlanır.",
        "temperament": "Perdesiz ve çift telli bir çalgıda sol parmak, tel çiftinin iki teline de eşit basınçla ve klavyeye dik basmalıdır. Parmak yana yatarsa tellerden biri dikleşir ve metalik dalgalanma (vuru) oluşur. Farklı tarz topluluklarda açık tellerle basılı sesleri dengelemek doğal tınlamayı ritmik kontrol ve armonik berraklıkla buluşturur.",
        "pitfall": "Başparmakla sapı aşırı sıkmak ya da sol bileği içe kırmak. Çözüm: başparmağı 3q noktasında hafif bir destek olarak tutun ve klavyeyi ezmeden sol kolun doğal ağırlığını kullanın. Bas bölgesi başka çalgılarca tutuluyorken açık tellerin kontrolsüz tınlamasına izin vermeyin.",
        "repertoireListenFor": [
          "Her açık teldeki mızrap atağının berraklığını ve pes dem telleri ile tiz teller arasındaki ses dengesini dinleyin."
        ]
      },
      "les_02_ajam_major": {
        "tags": [
          "Acem Cinsi (C–D–E–F–G)",
          "Karar C",
          "Gammaz G",
          "12-TET"
        ],
        "structure": "Acem makamı altta Acem beşlisi (1–2–3–4–5) ile üst bölgede Acem veya Nihavend cinsini birleştirir. Batı tonal majöründen farklı olarak Arap Acem'i sert V7–I kadanslarından kaçınır; sıkça 3. derecede (E) asma kalış yapar veya karara dönmeden önce küçük 7. dereceden (b7 / Bb) iner.",
        "temperament": "Acem 12-TET grubunda (çeyrek sessiz) yer alsa da geleneksel icracılar büyük 3'lüyü (E) piyanodan birkaç sent pes (saf 5:4 üçlüsüne yakın, -14¢) basarak açık C teline karşı daha tatlı bir tını elde eder. Dünya müziği, halk ezgileri ve eşliklerde 12-TET majör, şarkı söyler gibi cümleleme karakterini koruyarak tampere çalgılarla uyum sağlar.",
        "pitfall": "3. parmağı 2. parmağa fazla yaklaştırıp F (4. derece) sesini pes basmak. Çözüm: E–F yarım sesini kalibre etmek için 3. teldeki F sesini 5. açık telin (F2) oktavıyla karşılaştırın. Acem'i kuru bir dizi alıştırması gibi çalmayın; nefesler, motif tekrarları ve beşli üzerindeki duraklarla şekillendirin.",
        "repertoireListenFor": [
          "C–D–E–F–G beşlisinin aydınlık ve ezgisel karakterine ve 5. derece (G) üzerindeki anlamlı kalışlara dikkat edin."
        ]
      },
      "les_03_nahawand_kurd": {
        "tags": [
          "Nihavend Cinsi (1–2–b3–4–5)",
          "Çıkıcı B ↑ / İnici Bb ↓",
          "Kürdî Cinsi (1–b2–b3–4)"
        ],
        "structure": "Nihavend makamı altta Nihavend beşlisini (C–D–Eb–F–G), 5. derecede çıkarken Hicaz (G–Ab–B–C) ve inerken Kürdî (G–Ab–Bb–C) cinsiyle birleştirir. Kürdî makamı ise büyük 2'li yerine küçük 2'li (D–Eb–F–G) koyarak çeyrek sese gerek kalmadan b2 → 1 çekimi oluşturur.",
        "temperament": "Nihavend'de Eb (b3) ile F (4) arası geniş bir tam ses, D–Eb ise dar bir yarım sestir. İnişte natürel B yerine Bb kullanmak armonik gerilimi çözer ve Orta Doğu'ya özgü modal melankoliyi geri getirir. 12-TET içindeki minör ve Frigyen renkler Akdeniz, Balkan, Latin ve modal repertuvarlarla doğal köprü kurar.",
        "pitfall": "Her seferinde aynı doğal minör diziyle inip çıkmak (çıkarken B yedenini atlamak) ya da inerken de B natürel basıp cümleyi mekanikleştirmek. Çözüm: çıkarken B → C çekimini duyurun, inerken C → Bb → Ab → G hattıyla gevşeyin; seçimi melodik bağlama bırakın.",
        "repertoireListenFor": [
          "Ezgide natürel B yedeninin parıltısıyla Bb ve Ab üzerindeki akıcı inişlerin nasıl nöbetleştiğini dinleyin.",
          "Nihavend beşlisinin (1–2–b3–4–5) berraklığını ve Gammaz'a sürekli geri dönüşünü gözlemleyin."
        ]
      },
      "les_04_what_is_jins": {
        "tags": [
          "Cins (Kök / Tür)",
          "Dörtlü ve Beşli",
          "Gammaz (Menteşe)",
          "Blok Doğaçlama"
        ],
        "structure": "Arapça «Cins» sözcüğü tür ya da aile anlamına gelir. Klasik makam kuramında (Kindî ve Farabî'den beri) temel düşünme birimi oktav değil cinstir: müzisyen 3, 4 veya 5 seslik bir cins içinde doğaçlar ve yalnızca Gammaz üzerinden dönerek ikinci bir cinse renk değiştirir.",
        "temperament": "Her cins, 4–5 derecesi arasındaki mikro oranların belirlediği kendine özgü bir duygusal tat (Tab') taşır. 9 temel cinsi kavramak onlarca bileşik makamın sözlüğüne hâkim olmak demektir. Kısa 3–5 seslik bloklarla düşünmek her tarzda dem sesleri veya tekrarlı ritimler üzerinde net melodik şekillerle doğaçlamayı kolaylaştırır.",
        "pitfall": "Motif kurmadan 8 seslik tüm diziyi baştan sona inip çıkmak. Çözüm: 2 dakika boyunca kendinizi yalnızca cinsin 4 sesiyle sınırlayın; genişlemeden önce ritim, sus ve tekrarlarla küçük bloğun karakterini derinleştirin.",
        "repertoireListenFor": [
          "Solistin oktavı açmadan önce yalnızca alt cinsin 5 sesi üzerinde ne kadar uzun ve yaratıcı dolaştığına dikkat edin."
        ]
      },
      "les_05_jins_rast": {
        "tags": [
          "Nötr 3'lü (E- / Segâh)",
          "350¢ (24-TET)",
          "Bölgesel Nüans (-10¢ / +5¢)",
          "D–E-–F Çekimi"
        ],
        "structure": "Rast cinsi (C–D–E-–F–G) Arap müziğinin temel taşıdır: [Tam ses (4q) · 3/4 ses (3q) · 3/4 ses (3q) · Tam ses (4q)] aralıklarından oluşan bir beşlidir. İki 3/4 seslik adımın (D→E- ve E-→F) simetrisi soylu, dingin ve güneşli bir duygu doğurur.",
        "temperament": "Kuramsal 24-TET'te E- sesi C'nin tam 350 sent üzerindedir (natürel E'den 50¢ pes). Canlı icrada Kahire (Mısır) ekolü Rast E-'sini biraz daha dik (~355–360¢, daha parlak) çalarken Suriye/Levant ekolü 350¢ civarında kalır. Mikrotonalite ile tampere tarzlar arasında geçiş yaparken 3- derecesi karar ve beşli direklerine karşı konumlandığında güçlü bir ifade kazanır.",
        "pitfall": "E-'yi fazla pesleştirip Eb'ye (Nihavend) ya da fazla dikleştirip natürel E'ye (Acem) yaklaştırmak. Çözüm: C dem sesi ve 24-TET dinleme açıkken D → F çalın ve iki ses arasındaki tam geometrik ortayı kulak kararlılığıyla hedefleyin.",
        "repertoireListenFor": [
          "Ezgi C'den G'ye çıkıp karar öncesi E- üzerinde durakladığında nötr üçlünün güneşli dengesini dinleyin."
        ]
      },
      "les_06_jins_bayati": {
        "tags": [
          "Nötr 2'li (E- / 150¢)",
          "Karar D (Dügâh)",
          "Rast'tan Daha Pes E-",
          "Lirizm"
        ],
        "structure": "Beyati cinsi (D–E-–F–G) [3/4 ses (3q) · 3/4 ses (3q) · Tam ses (4q)] yapısında bir dörtlüdür. Rast cinsiyle aynı E- (Segâh) adıyla yazılsa da işlevi tamamen değişir: burada E-, D kararına doğru aşağı çekilen geçit niteliğinde bir nötr 2. derecedir.",
        "temperament": "Arap entonasyonunun temel sırlarından biri: Beyati'deki E- genellikle Rast'taki E-'den 10–20 sent DAHA PES basılır (tam 150¢ yerine D üzerinde ~130–140¢). D'ye yönelik bu yerçekimi Beyati'nin hüzünlü tatlılığını doğurur ve hem solo taksimlerde hem de yaylı, nefesli veya vurmalılarla modal diyaloglarda vokal bir yakınlık kazandırır.",
        "pitfall": "Beyati E-'sini fazla dik basmak (sert, minör/Doryen gibi) veya Eb'ye (Kürdî) düşecek kadar pesleştirmek. Çözüm: D–F çalın ve F'den D'ye gevşek, hafifçe pes bir E- üzerinden süzülerek dem sesine karşı yumuşak çözülüşü dinleyin.",
        "repertoireListenFor": [
          "1. Hanede motifin D–E-–F–G çevresinde nasıl döndüğünü ve çözülüşte E-'nin ince bir biçimde aşağı çekildiğini fark edin."
        ]
      },
      "les_07_maqam_rast": {
        "tags": [
          "Seyir (Melodik Yürüyüş)",
          "B- ↑ (Evç) / Bb ↓ (Acem)",
          "İstihlâl → Gammaz → Kafle"
        ],
        "structure": "Klasik Rast makamı, makamın neden yalnızca dizi olmadığını gösterir: Gammaz'dan (G) tiz karara (c) çıkarken üst Rast cinsini (G–A–B-–c, nötr 7'li Evç) kullanır; karara doğru kadans inişinde B- yerine Bb'ye (G üzerinde Nihavend: c–Bb–A–G) geçerek kapanışı yumuşatır.",
        "temperament": "Rast'taki mikrotonal simetriye dikkat edin: alt cinsteki E- (3-) ile üst cinsteki B- (7-) aralarında tam bir beşli (E- → B-) oluşturur. B-'yi E-'den tam beşli duyarak akortlamak iki bölge arasında kusursuz tutarlılık sağlar; çıkıcı ve inici seyri ayırmak her tempoda cümleye anlatı yönü kazandırır.",
        "pitfall": "Rastgele B- ile inmek ya da Bb ile çıkmak klasik seyir imzasını siler. Çözüm: B-'yi tiz c'ye yükselen enerjiyle, Bb'yi ise Kafle'ye inen gevşeme jestiyle özdeşleştirin; aynı kalıp dizilimi mekanik biçimde yinelemekten kaçının.",
        "repertoireListenFor": [
          "Ezginin B- üzerinden tiz c'ye ulaştığı ve G'ye dönerken hemen Bb'ye geçtiği anı dikkatle izleyin."
        ]
      },
      "les_08_maqam_hijaz": {
        "tags": [
          "b2–3 Atlaması (Eb–F#)",
          "Hicaz Cinsi (2q–6q–2q)",
          "Gammaz G",
          "Geleneksel Entonasyon"
        ],
        "structure": "D üzerinde Hicaz makamı altta Hicaz cinsini (D–Eb–F#–G), Gammaz G üzerinde ise Nihavend (G–A–Bb–c–d) veya Rast (G–A–B-–c) cinsini birleştirir. Klasik icrada Hicaz seyri önce Gammaz'ı (G) yerleştirmeden ya da G → F# → Eb → D hattıyla inmeden doğrudan D'den F#'ye kuru bir sıçrama yapmaz.",
        "temperament": "Piyanodaki «İspanyol/Çingene dizisi» ile kritik fark: Levant ve Mısır geleneğinde artık ikili (12-TET'te 300¢) hafifçe DARALTILIR — Eb ~10–15¢ dikleşir ve F# ~10–15¢ pesleşir (toplam ~270–280¢), böylece çok daha organik ve vokal duyulur. Hicaz rengi Arap, Osmanlı, Balkan, klezmer ve İber geleneklerinde görülür ve her üslupta tını ile artikülasyonun ince ayarını ister.",
        "pitfall": "Eb'yi fazla pes ve F#'yi fazla dik basarak artık ikiliyi karikatürize etmek. Çözüm: 1. parmağı Eb üzerinde rahat bırakın ve eli zorlamadan 3. parmağı F#'ye hafifçe yaklaştırıp cümleye nefes alanı tanıyın.",
        "repertoireListenFor": [
          "Eb–F# artık ikilisinin sert ya da mekanik olmadan nasıl akıcı ve yumuşatılmış biçimde söylendiğine ve çalındığına kulak verin."
        ]
      },
      "les_09_sayr_maqsum": {
        "tags": [
          "Maksum Usulü (4/4)",
          "D–T · T D · T ·",
          "DÜM'de Rişe (↓)",
          "1. Zamanda Kafle"
        ],
        "structure": "Maksum usulü (DÜM–TEK · sus · TEK–DÜM · sus · TEK · sus) 8 alt bölümlü bir 4/4 döngüsü kurar. Ortadaki senkop — öncelenmiş TEK ardından 3. vuruşa gelen ikinci DÜM — Arap müziğini köşeli bir 4/4'ten ayıran salınımın motorudur.",
        "temperament": "Sağ el (Rişe/mızrap) tekniğinde altın kural, aşağı vuruşları (↓ Sadde) ana darplara (özellikle DÜM'lere) hizalamak, yukarı vuruşları (↑ Radde) ise zayıf zamanlar ve hızlı geçitlerde kullanmaktır. Maksum üzerinde Kafle çalışmak her usulde geçerli ritmik yerleşim ve karar duygusu kazandırır.",
        "pitfall": "Maksum'un ikinci DÜM'ünü duymadan tüm cümleyi çalmak ya da Kafle'yi 1. zamanın dışında bitirmek. Çözüm: ezgiye geçmeden önce 4 döngü boyunca yalnızca darbukadaki her DÜM'de D kararını vurun; cümle sonunu güçlü zamanın önüne itmeyin.",
        "repertoireListenFor": [
          "Melodik cümlelerin ikinci DÜM'den sonraki boşlukta nasıl nefes aldığını ve sonraki ölçünün ilk DÜM'üne ağırlıkla oturduğunu izleyin."
        ]
      },
      "les_10_unison_bridges": {
        "tags": [
          "Ünison Köprüleri (=1ª..3ª)",
          "Basılı vs. Açık Tını",
          "Vibrato",
          "Akustik Kontrol"
        ],
        "structure": "Tiz tellerdeki her açık ses (c, g, d, A), bir alttaki daha pes telde 10q noktasında (tam dörtlü, 5 yarım ses) basılı olarak da bulunur — yalnızca 5. tel (F) ile 4. tel (A) arasında ünison 8q noktasında (büyük üçlü, 4 yarım ses) yer alır.",
        "temperament": "Temel frekans aynı olsa da açık tel daha parlak, uzun ve geniş tınlar; aynı ses komşu telde basıldığında daha koyu, kadifemsi bir tını sunar ve vibrato (Hazzah) ile kaydırmaya (Zahfa) izin verir. Ünisonlara hâkim olmak oda müziği ve füzyon düzenlemelerinde çizgiyi kırmadan renk değiştirmeyi sağlar.",
        "pitfall": "Tüm notaların vibratolu çalındığı yavaş, lirik bir cümlenin ortasında açık tel bırakıp ani bir tını sıçraması yaratmak. Çözüm: vokal akış istediğinde açık tel yerine pes teldeki basılı ünisonu seç; tını farkını bilinçli yankı veya soru-cevap için kullan.",
        "repertoireListenFor": [
          "Münir Beşir'in yankı ve soru-cevap etkisi yaratmak için aynı sesi bilerek açık ve basılı tel arasında nasıl değiştirdiğine kulak verin."
        ]
      },
      "les_11_hand_shifts": {
        "tags": [
          "I · II · III. Pozisyonlar",
          "Göğüs Birleşimi (10q)",
          "⇄P2 ve ⇄P3 Pivotları",
          "Blok Kaydırma"
        ],
        "structure": "Sapın 1. Pozisyon (0–8q), 2. Pozisyon (4–12q) ve 3. Pozisyon/Göğüs (9–16q+) olarak ayrılması çalgının anatomisini izler: 10q'daki kesikli çizgi sapın tekneyle (Göğüs) birleştiği ve sol el destek açısının değiştiği noktayı gösterir.",
        "temperament": "2. ve 3. pozisyonlara çıktıkça telin titreşen boyu logaritmik olarak kısalır; yarım sesler ve çeyrek sesler fiziksel olarak birbirine yaklaşır. Artık sabit 1. pozisyon kas hafızasının yerini kulak almalıdır; böylece pes açık tellere bağlı kalmadan tiz bölgede geniş ezgiler çalabilirsiniz.",
        "pitfall": "Parmakları 2. pozisyona uzatırken başparmağı 1. pozisyon arkasında unutmak. Çözüm: ⇄P2 ve ⇄P3 geçişlerinde başparmağı ve 1. parmağı tek bir blok gibi sakin ve akıcı biçimde birlikte taşıyın.",
        "repertoireListenFor": [
          "Ezgi 2. ve 3. Hanelerde göğüs birleşimini geçerken pozisyon değişimlerinin akıcılığını kaybetmeden nasıl temiz kaldığını izleyin."
        ]
      },
      "les_12_modulation_ghammaz": {
        "tags": [
          "Geçki (İntikal)",
          "Pivot Olarak Gammaz",
          "Rast + Hicaz = Suzinak",
          "Karara Dönüş"
        ],
        "structure": "Klasik Arap geçkisi (İntikal / Tahvil), Gammaz'ı sabit tutup üst cinsi değiştirmekle doğar. C üzerindeki Rast makamında 5. derece G Gammaz'dır: aynı G üzerinde Rast cinsini (G–A–B-–c) Hicaz cinsiyle (G–Ab–B–c) değiştirmek anında repertuvarın en dramatik makamlarından Suzinak'ı yaratır.",
        "temperament": "Karara dönüşün (Kafle) inceliğine dikkat edin: Suzinak'taki Ab ve natürel B geriliminden sonra inişte natürel A ve Bb/E-'yi geri getirmek dinleyiciye ilk Rast'ta «eve dönme» hissini yaşatır. Gammaz üzerinden geçki, uzun doğaçlamalarda merkezi kaybetmeden rengi tazeler.",
        "pitfall": "Yeni cinse geçip ana makama dönmeyi unutmak ve taksimin bütünlüğünü bozmak. Çözüm: her geçkiyi geçici bir ziyaret gibi kurgulayın — Gammaz'ı sabitleyin, yeni rengi 2–3 bağlantılı cümleyle sunun ve açık biçimde karara dönün.",
        "repertoireListenFor": [
          "Gammaz G üzerinde Ab ve natürel B seslerinin belirip C'ye çözülmeden önce Suzinak dramını ateşlediği anı yakalayın."
        ]
      },
      "les_13_bariolage_pedal": {
        "tags": [
          "Bariolaj",
          "Açık Dem Teli",
          "Dönüşümlü Mızrap ↓↑",
          "Irak Ekolü"
        ],
        "structure": "Bariolaj Udda aynı anda iki ses çalınıyormuş izlenimi yaratır: bir telde ilerleyen ezgi (ör. 2. telde C–Bb–A–G) sabit bir açık telle (3. telde D dem sesi) söyleşerek akor basmadan hipnotik ve zengin bir doku kurar.",
        "temperament": "Bariolajın berraklığını sağ el dinamiği belirler: ezgi ön planda (sağlam aşağı vuruş ↓), açık dem teli ise arka planda (~%50 gürlükte, hafif yukarı vuruş ↑) tınlamalıdır ki tekne çamurlanmasın. Bu teknik ostinatolar ve modal eşliklerde çok etkilidir.",
        "pitfall": "Dem telini ezgiyle aynı gürlükte (ya da daha sert) vurmak veya ikisini de sürekli aşağı mızrapla çalıp hız kaybetmek. Çözüm: ↓ (ezgi) – ↑ (dem) kalıbını dinamik farkı abartarak yavaşça ve düzenli mızrapla çalışın.",
        "repertoireListenFor": [
          "Açık tellerin kesintisiz bir halı sererken ezginin üzerinde nasıl özgürce aktığına kulak verin."
        ]
      },
      "les_14_zahfa_microtonal": {
        "tags": [
          "Zahfa (Kaydırma)",
          "Segâh Makamı (Karar E-)",
          "E-–F–G Üçlüsü",
          "Vokal Bükülme"
        ],
        "structure": "Segâh makamı, kararını (Karar) doğrudan mikrotonal bir perdeye (E-) oturtmasıyla benzersizdir. Taban bloğu 3 seslik Segâh üçlüsüdür (E-–F–G) ve G üzerinde üst Rast cinsiyle (G–A–B-–c) birleşir. 1. derecede doğrudan açık tel referansı olmadığından merkezi kulak taşır.",
        "temperament": "Zahfa (aynı parmakla 1–2 çeyrek seslik seri kaydırma) Udu Arap vokal sanatına bağlar. Segâh'ta E-'ye alttan ince bir kaydırmayla (D# → E-) yaklaşmak çeyrek ses hissini detone olmadan güçlendirir ve lirik pasajlara nefes katar.",
        "pitfall": "Kaydırmayı gereğinden yavaş ve gevşek tutup varış notasını belirsizleştirmek. Çözüm: mızrap atağının hemen ardından kaydırmayı başlatın ve parmağı anında E-'nin merkezine kilitleyin.",
        "repertoireListenFor": [
          "Solistin mikrotonal karara sağlamlık vermek için E- sesini hızlı mikro kaydırmalar ve dar vibratoyla nasıl yonttuğunu dinleyin."
        ]
      },
      "les_15_syrian_vs_egyptian": {
        "tags": [
          "Rişe Vuruş Noktası",
          "Suriye Ekolü (Kuru/Net)",
          "Mısır Ekolü (Kafes/Bağlı)",
          "2. Pozisyon"
        ],
        "structure": "D üzerindeki aynı Beyati makamı, 1. Pozisyondan (bol açık tel, doğrudan atak) 2. Pozisyona (vibratolu ve bağlı basılı sesler) geçildiğinde ve mızrap köprü ile orta kafes arasında gezdirildiğinde tamamen farklı bir kişiliğe bürünür.",
        "temperament": "Akustik olarak köprüye yakın vurmak (Suriye/Levant estetiği) keskin orta-tiz doğuşkanları öne çıkarır ve hızlı pasajlara uygun kuru bir sönüm verir; kafese yakın vurmak (Mısır estetiği) temel sesi ve gövde baslarını güçlendirerek uzun şarkılı cümleleri (Tarab) besler.",
        "pitfall": "Tüm parça boyunca sağ eli göğsün tek bir noktasında kilitlemek. Çözüm: İstihlâl açılışını kafes yanında sıcak tınıyla yapın, ritmik doruklarda köprüye doğru kademeli 3 cm yaklaşın.",
        "repertoireListenFor": [
          "Sunbati'nin yuvarlak tekne tınısını, bağlı geçişlerini ve geniş vibratosunu Suriye ekolünün kuru ve keskin ritmik atağıyla karşılaştırın."
        ]
      },
      "les_16_maqam_saba": {
        "tags": [
          "Eksik 4'lü (Gb / b4)",
          "İç İçe Dörtlüler",
          "F Üzerinde Hicaz (b3)",
          "Derin Hüzün"
        ],
        "structure": "Saba makamı yapısal olarak büyüleyicidir çünkü tam 4'lü veya 5'liyle geleneksel bir oktav kapatmaz: tabandaki Saba cinsi (D–E-–F–Gb) hemen 3. derecede Hicaz cinsiyle (F–Gb–A–Bb) ve 6. derecede Nikriz veya Acem ile örtüşür. Tam 4'lü (G) neredeyse yok olur.",
        "temperament": "Saba'da E- sesi Beyati'den bile daha içten ve pes duyulur; Gb ise 3. derece F'ye iyice yaklaşarak dar, yakıcı bir yarım ses (Gb → F) oluşturur. Bu mikrotonal sürtünme Saba'yı özlemin zirve makamı yapar ve hassas entonasyon ile geniş nefes ister.",
        "pitfall": "Yanlışlıkla 2. açık tele (natürel G) dokunup Saba büyüsünü anında bozarak Beyati'ye düşmek. Çözüm: 3. teldeki basılı Gb'ye odaklanın, 3. derece F üzerinde bolca soluklanın ve çözülüşleri aceleye getirmeyin.",
        "repertoireListenFor": [
          "Solistin A → Gb → F inişiyle gerilimi nasıl ördüğünü ve sonunda D'ye inmeden önce zamanı nasıl askıda tuttuğunu izleyin."
        ]
      },
      "les_17_maqam_huzam_samai": {
        "tags": [
          "Hüzzam Makamı (E-)",
          "Segâh + Hicaz (G)",
          "Semaî Sakil (10/8)",
          "3+2+2+3 Gruplaması"
        ],
        "structure": "Hüzzam makamı Segâh'ın daha dramatik kardeşidir: tabanda aydınlık Segâh üçlüsünü (E-–F–G) korur ama 3. derece G üzerine Hicaz cinsini (G–Ab–B–c) yerleştirir. Semaî Sakil (10/8) usulü ise klasik Osmanlı–Arap saz semaisinin (4 Hane ve Teslim) temel çerçevesidir.",
        "temperament": "Klasik 10/8 nefesi 3 + 2 + 2 + 3 sekizlik olarak bölünür: DÜM (1–2–3) · es–TEK (4–5) · DÜM–DÜM (6–7) · TEK–es–es (8–9–10). Son 3'lü bloktaki ince genişleme cümleye vakar katar ve kulağı Akdeniz'in aksak usullerine hazırlar.",
        "pitfall": "10/8'i aceleyle kırpılmış bir 4/4 gibi sayıp 9 ve 10. zamanların suslarını yutmak. Çözüm: yüksek sesle «DÜM (2-3) · es-TEK · DÜM-DÜM · TEK (9-10)» diyerek yalnızca 4 ana grubu ayakla vurun.",
        "repertoireListenFor": [
          "Hicaz cinsindeki Ab–B atlamasının çift DÜM vuruşlarına (6 ve 7. zamanlar) nasıl oturduğunu ve 1. zamanda E-'ye gevşediğini hissedin."
        ]
      },
      "les_18_nawa_athar_finale": {
        "tags": [
          "Çift Artık 2'li",
          "Nikriz + Hicazkâr",
          "Melfuf Usulü (2/4 · 3+3+2)",
          "Taşınabilir Kalıp"
        ],
        "structure": "Nawa Athar / Neveser makamı (C–D–Eb–F#–G–Ab–B–c), 12-TET ailesinin en simetrik ve yoğun modlarından biridir: altta Nikriz (artık ikili Eb–F#) ile üstte Hicazkâr (artık ikili Ab–B) birleşerek iki güçlü yeden (F#→G ve B→c) doğurur.",
        "temperament": "Melfuf (Leff) usulü 3 + 3 + 2 onaltılık vurgulu kıvrak bir 2/4 döngüsüdür (DÜM · · TEK · · TEK ·). Virtüöz açılışlar ve halk danslarında sık kullanılan bu usul, Nawa Athar'ın dramatik enerjisiyle birleşince sağlam dönüşümlü mızrap ve keskin entonasyon ister.",
        "pitfall": "Kapalı taşınabilir kalıp içinde 3. teldeki F# (artık 4'lü) sesini pes bırakmak. Çözüm: hız artsa bile F#'yi Gammaz G'ye yönelik yarım ses çekimini dinleyerek kalibre edin.",
        "repertoireListenFor": [
          "İki artık ikilinin (Eb–F# ve Ab–B) senkoplu ritim itkisi üzerinde nasıl parlak ve dramatik biçimde öne çıktığını duyun."
        ]
      },
      "les_19_modal_chords_voicing": {
        "tags": [
          "Voicing (Tel Başına 1 Nota)",
          "Heterofoni vs. Polifoni",
          "Çağdaş Ud",
          "Kontrollü Tarama"
        ],
        "structure": "Klasik Arap geleneğinde tüm çalgılar aynı ezgi çizgisinin çeşitlemelerini çalar (heterofoni). 20. yüzyıldan itibaren çağdaş udi ve besteciler, pop gitara benzemeden modal ruhu koruyan dörtlü, beşli ve geniş aralıklı 3–4 telli açık akorları repertuvara kattı.",
        "temperament": "Çift telli 11 veya 12 telli bir çalgıda 5–6 tellik yoğun akorlar hızla bulanıklaşır. En iyi Ud voicing'leri bitişik 3–4 teli kullanır ve kristal berraklığı korumak için en az bir açık telden yararlanır.",
        "pitfall": "Sert bir mızrapla akoru fazla hızlı ve kuvvetli tarayıp sesleri mızrap gürültüsüne boğmak. Çözüm: mızrabı ~30° eğin ve her tel çiftinin açılmasına zaman tanıyarak sakinçe geçin; pes bölgede yoğun akorlardan kaçının.",
        "repertoireListenFor": [
          "Anouar Brahem'in seyrek açık akorlarla çıplak ezgi çizgilerini nasıl harmanladığını ve armoniyi parlatmak için sessizliği nasıl kullandığını dinleyin."
        ]
      },
      "les_20_neutral_rast_triad": {
        "tags": [
          "Nötr Üçlü Akor (1–3-–5)",
          "C–E-–G",
          "24-TET Akustiği",
          "Mikrotonal Armoni"
        ],
        "structure": "Rast nötr üçlü akoru (1 – 3- – 5, ör. C – E- – G), tam beşliyi (700¢) tam ortadan iki eşit nötr üçlüye (350¢ + 350¢) böler. Ne majör ne de minör olduğu için Batı tonal armonisindeki neşeli/hüzünlü ikiliğini aşar.",
        "temperament": "Nötr üçlü, pes C sesinin ilk doğal doğuşkanlarıyla çakışmadığından arpejlenerek ya da 3- sesini pes demin bir oktav üzerine koyan açık bir voicing ile çok daha şeffaf tınlar; modal müzik ve füzyonlara özgün bir armoni yolu açar.",
        "pitfall": "C–G beşlisini duyunca E-'yi içgüdüsel olarak Eb ya da natürel E'ye çekmek. Çözüm: 24-TET dinleme ibresini izleyerek C → G → E- arpejini yavaşça çalın ve kulağınızı nötr kalışın dinginliğine alıştırın.",
        "repertoireListenFor": [
          "Nötr üçlünün pes bir dem teli üzerinde arpejlendiği anlarda doğan benzersiz modal renge kulak kesilin."
        ]
      },
      "les_21_cadence_qafla_seq": {
        "tags": [
          "Modal Kadans (Kafle)",
          "bII → I / bVII → I Hareketi",
          "Ses Yürüyüşü",
          "Yanaşık Çekim"
        ],
        "structure": "Avrupa tonal armonisi inen beşliyle (V → I) çözülürken, Arap modal kadansları (Kafle) ana cinsin karakterini bozmadan yarım veya tam ses komşu akorlara yaslanır (Hicaz/Kürdî'de bII → I; Beyati/Rast/Nihavend'de bVII → I).",
        "temperament": "D üzerinde Hicaz'daki Eb Majör → D Majör (bII → I) gibi yürüyüşlerde yarım ses aşağı paralel hareket, makama yabancı nota sokmadan güçlü bir modal çekim yaratır ve farklı türlerle doğal köprüler kurar.",
        "pitfall": "Her geçişte tüm parmakları kaldırıp akorları kopuk bloklar gibi basmak. Çözüm: bir adımdan diğerine aynı telde veya yakında kalan parmağı bulun ve sesleri cümlenin hedefine akıcı biçimde taşıyın.",
        "repertoireListenFor": [
          "Eşliğin Ud cümlelerini taşımak için kısa bII → I ve iv → bIII → bII → I (Endülüs kadansı) döngülerini nasıl kullandığını fark edin."
        ]
      },
      "les_22_pos_third_body": {
        "tags": [
          "Tiz Bölge (Cevap / Jawab)",
          "Göğüste 3. Pozisyon",
          "Logaritmik Aralıklar",
          "Taksim Doruğu"
        ],
        "structure": "Arap kuramında pes oktav Karar, orta bölge Vasat, tiz oktav ise Cevap (Jawab) olarak adlandırılır. Udda Cevap bölgesi göğüs üzerindeki 3. Pozisyonda (1. ve 2. tellerde 10q ötesinde) yer alır ve müziğin duygusal zirvesini taşır.",
        "temperament": "10q sonrasında bir çeyrek sesin fiziksel genişliği eşik yanındakinin yarısından da aza iner ve tel yüksekliği biraz artar. Bu nedenle tizlerin yoğun eşlikler üzerinde temiz parlaması için parmak ucu sağlamlığı ve mikroskobik kulak ayarı gerekir.",
        "pitfall": "Göğsü görmek için sol omzu kaldırmak veya çalgıyı eğip sap kıvrımındaki başparmak desteğini kaybetmek. Çözüm: Udu kucakta sabit tutun ve başparmağın yanını sap birleşimine güvenli bir çapa gibi yaslayın.",
        "repertoireListenFor": [
          "Göğüs üzerindeki seslerin parlak nüfuzunu ve solistin çabuk sönen tizleri uzatmak için hızlı tremolo (çift mızrap) kullanımını izleyin."
        ]
      },
      "les_23_maqam_nikriz": {
        "tags": [
          "Nikriz Cinsi (1–2–b3–#4–5)",
          "2. Derecede Hicaz Pivotu",
          "Gammaz G",
          "Dramatik 12-TET"
        ],
        "structure": "Nikriz beşlisi (C–D–Eb–F#–G) değerli bir geometrik sır taşır: 2. dereceden başlayarak (D–Eb–F#–G) söylediğinizde eksiksiz bir Hicaz cinsi elde edersiniz. Bu nedenle Nikriz ve Hicaz taksimde doğal geçki ortaklarıdır.",
        "temperament": "Üst yarısında (Gammaz G'den itibaren) geleneksel Nikriz, Nihavend (G–A–Bb–c) veya Rast (G–A–B-–c) cinsi kullanarak tabanın sertliğini yumuşatır — üstte ikinci bir Hicaz kuran Nawa Athar'dan temel farkı budur.",
        "pitfall": "D–Eb–F#–G notalarını paylaştıkları için C üzerindeki Nikriz'i D üzerindeki Hicaz'la karıştırmak. Çözüm: her zaman Eb → D → C inişini ve pes C kararını belirginleştirerek merkezi koruyun.",
        "repertoireListenFor": [
          "Tabandaki Eb–F# atlaması ile orta bölgede G üzerindeki yumuşak dörtlü arasındaki zarif geçişi dinleyin."
        ]
      },
      "les_24_transposition_ayyub": {
        "tags": [
          "Tasvir (Göçürme)",
          "Neva'da Hicaz (G Üzerinde)",
          "Kapalı Taşınabilir Kalıp",
          "Eyyub Usulü (2/4)"
        ],
        "structure": "Arap müzikolojisinde bir makamı tarihsel yerinden başka bir kararda icra etmeye (D yerine G üzerinde Hicaz — Hicaz alâ Neva gibi) Tasvir denir. Solist ses alanına uyum sağlamanın yanında klavyede yeni açık tel ve tını bileşimleri açar.",
        "temperament": "Eyyub (veya Zar, 2/4: DÜM · · KAH · DÜM · TEK ·) usulü sufi zikirleri ve geleneksel danslarla özdeşleşen hipnotik bir salınıma sahiptir; ağır başlayıp organik biçimde hızlanır. Sürekli usul üzerinde tasvir tüm klavyede özgürlük kazandırır.",
        "pitfall": "Yalnızca 1. Pozisyondaki açık telli parmak düzenine bağımlı kalıp ton değiştiğinde kilitlenmek. Çözüm: açık tel kullanmadan kapalı taşınabilir kalıbı çalışıp yeni kararlarda aralıkları doğrudan duyun.",
        "repertoireListenFor": [
          "İkinci DÜM öncesindeki senkoplu KAH vuruşunun salınımını ve 2 ölçülük kısa cümlelerle artan yoğunluğu hissedin."
        ]
      },
      "les_25_egyptian_cairo_school": {
        "tags": [
          "Mısır Akordu (D–G–A–d–g–c)",
          "Kahire Ekolü",
          "Tarab & Legato",
          "D ve G Dem Telleri"
        ],
        "structure": "Mısır akordu (D–G–A–d–g–c) 6. teldeki pes C yerine D, 5. teldeki F yerine G koyar. Sonuç anında hissedilir: iki pes dem teli Mısır'da en sık çalınan makamların (Beyati, Hicaz, Saba ve Kürdî) Karar (D) ve Gammaz (G) sesleriyle birebir örtüşür.",
        "temperament": "Mısır udları geleneksel olarak biraz daha geniş gövdeli, sağlam göğüslü, sıcak ve uzun tınlayan bir sese sahiptir. Kahire ekolü (Kasabci, Sunbati, Ferid el-Atraş) şarkılı cümleleme, geniş vibrato ve yoğun duygusal derinliği (Tarab) öne çıkarır.",
        "pitfall": "5. telin artık F değil G olduğunu unutup 1. pozisyon alışkanlıklarını kulağı ayarlamadan çalmak. Çözüm: açık D ve G demlerini Seyir duraklarında güçlü noktalama olarak kullanın; vibratoyu ritmik berraklığı bozacak kadar abartmayın.",
        "repertoireListenFor": [
          "Orta bölgedeki lirik cümlelere yanıt veren D ve G dem tellerinin görkemli ağırlığını dinleyin."
        ]
      },
      "les_26_turkish_istanbul_school": {
        "tags": [
          "Türk Akordu (D–E–A–B–e–a)",
          "İstanbul Ekolü",
          "53-TET Sistemi (Koma)",
          "Çevik Mızrap"
        ],
        "structure": "Türk udu daha kısa saplıdır (~58,5 cm tel boyu, Arap udunun ~60–62 cm'sine karşılık) ve bir tam ses daha tiz akortlanır (D–E–A–B–e–a veya C#–F#–B–e–a–d). Daha parlak gerginlik ve kısa tel boyu hızlı triller, geniş sıçramalar ve berrak artikülasyonu kolaylaştırır.",
        "temperament": "Klasik Osmanlı kuramında (Arel–Ezgi–Uzdilek) oktav 24 çeyrek sese değil 53 Holder komasına (~22,6¢) bölünür. Bu yüzden Uşşak makamının 2. derecesi Arap Beyati'sinin 2-'sinden biraz daha dik (~natürel E'den 1–2 koma pes) duyularak İstanbul şivesini belirler.",
        "pitfall": "Mısır udunun ağır mızrap baskısını Türk akordunun parlak tınısına aynen uygulamak. Çözüm: sağ bileği hafifletip kısa, temiz mızrap vuruşları ve seri sol el süslemeleriyle entonasyon ve nabzı koruyun.",
        "repertoireListenFor": [
          "Trillerin zahmetsiz akıcılığına, parlak tınıya ve her artiküle notanın kristal şeffaflığına dikkat edin."
        ]
      },
      "les_27_iraqi_baghdad_school": {
        "tags": [
          "Irak Akordu (F–C–d–g–c–f)",
          "Hareketli Köprü",
          "Bağdat Ekolü",
          "Boşluk & Sessizlik"
        ],
        "structure": "Şerif Muhiddin Haydar, Cemil Beşir ve Münir Beşir'le özdeşleşen Bağdat ekolü, en tiz 1. teli F'ye çıkarır (F–C–d–g–c–f); böylece göğüste zorlayıcı geçişler gerekmeden tiz alan genişler ve F–C demleri güçlü beşli/oktav projeksiyonu sunar.",
        "temperament": "Pek çok Irak udu (viyolonseldeki gibi kuyruklu) hareketli köprü ve oval kafeslerle odaklanmış, berrak ve dingin bir atak üretir; her nota sessizliğin içinde oda müziği hassasiyetiyle sönümlenir.",
        "pitfall": "Akustik boşluk bırakmadan her saniyeyi hızlı notalarla doldurmak. Çözüm: Bağdat disiplinini benimseyin — her 4–6 notalık cümleden sonra 2 vuruş mutlak sessizlik sayıp teknenin tınlayışını dinleyin.",
        "repertoireListenFor": [
          "Sessizliğin ustaca kullanımını, F/C baslarını ve Bağdat ekolünün oda müziğini andıran berraklığını izleyin."
        ]
      },
      "les_28_taqsim_architecture": {
        "tags": [
          "4 Perdeli Dramaturji",
          "İstihlâl (1. Perde)",
          "Gammaz (2. Perde)",
          "Cevap (3) & Kafle (4)"
        ],
        "structure": "Büyük bir taksim rastgele notalar akışı değil, mimari bir anlatıdır: (1) İstihlâl alt cinsi pes-orta bölgede acele etmeden tanıtır; (2) Gammaz üst cinsi işler ve geçkilere kapı açar; (3) Cevap tiz oktavda duygusal zirveye ulaşır; (4) Kafle kontrollü bir yayla Karar'a iner.",
        "temperament": "İlk dakikalarda (İstihlâl) öncelik, virtüözlükten önce karakteristik perdeleri (Rast'ta E- gibi) kusursuz basarak dinleyicinin kulağını makama «akortlamaktır». Dört perdeli düşünmek her türde doğaçlamaya net yön verir.",
        "pitfall": "İlk 10 saniyede en tiz ve hızlı seslere tırmanıp dramatik eğriyi baştan tüketmek. Çözüm: ses alanı haritasına sadık kalın; tiz 1. teli ve 3. Pozisyonu yalnızca 3. Perdeye saklayın.",
        "repertoireListenFor": [
          "Saat tutarak 4 evreyi işaretleyin: alt cinste dingin açılış, Gammaz G'de diyalog, Cevap'ta doruk ve Bb üzerinden karar inişi."
        ]
      },
      "les_29_chained_modulation": {
        "tags": [
          "Zincirleme Geçki",
          "Beyati → Hicaz → Saba → Beyati",
          "Ortak Pivot (D & G)",
          "Modal Bütünlük"
        ],
        "structure": "Beyati (D) → Gammaz'da (G) Hicaz → Saba (D) → Beyati'ye (D) dönüş zinciri Arap müziğinin en etkileyici duygusal yolculuklarındandır: dengeli lirizmle başlar, tizde dramı yakar (Beyati Şuri), eksik 4'lünün (Gb) sızısına dalar ve sonunda tam 4'lünün (G) huzurunu geri getirir.",
        "temperament": "Zincirleme geçkilerde anahtar, değişen dereceyi yumuşakça hazırlamaktır: Beyati'den Saba'ya geçerken G'yi Gb'ye indirmeden önce 3. derece F'yi pekiştirin; Saba'dan dönerken natürel G'nin dönüşünü kararlılıkla vurgulayın.",
        "pitfall": "Dinleyici rengi sindirmeden her 3 saniyede bir makam değiştirmek. Çözüm: bir sonrakine geçmeden önce uğranan her cinse en az 2 tam cümle (soru ve yanıt) ayırın.",
        "repertoireListenFor": [
          "Eve dönüşte Saba'nın Gb'si yerini yeniden Beyati'nin natürel G'sine bıraktığı andaki armonik ürpertiyi hissedin."
        ]
      },
      "les_30_master_recital": {
        "tags": [
          "Tam Sentez",
          "Serbest Taksim + 10/8 Usul",
          "Zen Sahnesi",
          "Udda Özgün Ses"
        ],
        "structure": "Geleneksel Vusla veya solo resitalde ölçüsüz serbest taksim, kulağı ritmik döngünün (Semaî Sakil 10/8 gibi) girişine hazırlayan meditatif bir eşiktir. Rubato özgürlüğünü aksak usul kesinliğiyle birleştirmek çalgıda olgunluğun göstergesidir.",
        "temperament": "Daldırma (Zen) Modunun sade sahnesinde görsel yardımı en aza indirin ve 10 bölümde kurduğunuz üçgene güvenin: iç kulak, ahşabın akustik rezonansı ve 24-TET dinleyicisinin noktasal geri bildirimi.",
        "pitfall": "Ustalığın tüm teknikleri aynı anda sergilemek olduğunu sanmak. Çözüm: Udda ustalık entonasyon berraklığı, tını güzelliği ve her susun samimiyetiyle ölçülür.",
        "repertoireListenFor": [
          "Başlangıçtaki serbest doğaçlamadan Semaî'nin nabızlı girişine organik geçişi dinleyerek Zen Modu icranıza ilham alın."
        ]
      },
      "les_31_dorian_aeolian_folk": {
        "tags": [
          "Doryen Modu (1–2–b3–4–5–6–b7)",
          "Karakteristik Büyük 6'lı",
          "Kelt & Modal Folk",
          "D Dem Sesi"
        ],
        "structure": "Doryen modu doğal minörün (Eolyen) 7 sesinden 6'sını paylaşır; yalnızca küçük 6'lı (b6) yerine büyük 6'lı (6) getirir. D kararlı Udda bu ses 2. teldeki natürel B'dir (4q) ve küçük 3'lü (F) karşısında anında aydınlık bir kontrast kurar.",
        "temperament": "Avrupa halk müziği, modal rock ve film müziklerinde 12-TET temizliği geçerlidir; yine de perdesiz çift telli Ud, gayda ve buzukiyi andıran ince kaydırmalarla D ve A demleri üzerinde zengin bir ses dünyası açar.",
        "pitfall": "Nihavend/Kürdî refleksiyle natürel B yerine Bb'ye düşmek. Çözüm: ilk cümlelerde F → B → A dönüşünü özellikle vurgulayarak Doryen parıltısını kulağa kazıyın ve kapalı tonal kadanslardan kaçının.",
        "repertoireListenFor": [
          "Büyük 6'lının (D'de natürel B) minörün kadim atmosferini bozmadan ana cümleyi nasıl aydınlattığını izleyin."
        ]
      },
      "les_32_lydian_mixolydian_open": {
        "tags": [
          "Lidyen Modu (#4)",
          "Sinematik Atmosfer",
          "Miksolidyen (b7)",
          "Kafes Yanında Tınlama"
        ],
        "structure": "Lidyen modu (C–D–E–F#–G–A–B), tam 4'lünün aşağı çekimini (F → E) kaldırıp yerine yukarı çekilen artık 4'lüyü (F# → G) koyar. Miksolidyen (C–D–E–F–G–A–Bb) ise 7'liyi b7'ye indirerek Acem makamının klasik inişini yansıtır.",
        "temperament": "Film müziği ve akustik füzyonda Mısır profiliyle kafese yakın çalınan Lidyen, çello, piyano ve ambiyans dokularıyla kusursuz kaynaşan kadifemsi doğuşkanlar üretir.",
        "pitfall": "F# (#4) sesini G veya E'ye çözmeden havada bırakıp C kararını kaybettirmek. Çözüm: C dem sesini açın ve F#'de süzülmeden önce cümle sonlarını C–E–G üçlüsüne sabitleyin.",
        "repertoireListenFor": [
          "Açık 5'li, büyük 7'li ve #4 aralıklarının Ud teknesine oda müziği soluğu kazandırdığı anları dinleyin."
        ]
      },
      "les_33_power_voicings_box": {
        "tags": [
          "Beşli Akor (1–5)",
          "Tam Dörtlüler (A–d–g–c)",
          "Kapalı Taşınabilir Kalıp",
          "Mızrap Susturma"
        ],
        "structure": "Bir Power Voicing (1–5, ör. D–A) üçlüyü dışarıda bıraktığı için majör, minör veya mikrotonal modların tümünde sürtünmesiz çalışır. Dörtlü akortlu 4 tiz telde (A–d–g–c) tam beşli her zaman üst komşu telde 1 tam ses (4q) ileridedir.",
        "temperament": "Saf tam beşli (3:2 oranı) oktavdan sonraki en uyumlu aralıktır. Perdesiz sapta 1. ve 3. parmak tam beşliyi kusursuz bastığında vuru kaybolur ve göğüs, 12-TET bas, gitar veya vurmalılarla birlikte iki kat projeksiyon kazanır.",
        "pitfall": "3. parmağın komşu telde biraz pes kalıp mat ve detone bir beşli üretmesi. Çözüm: iki teli birlikte taramadan önce akoru nota nota yavaşça kontrol edin ve aşırı sert vurmayın.",
        "repertoireListenFor": [
          "Sağ elin pes rifflerle açık beşli ve dörtlü akorları nöbetleştirirken koruduğu ritmik kesinliğe dikkat edin."
        ]
      },
      "les_34_pentatonics_fretless": {
        "tags": [
          "Minör Pentatonik",
          "Çöl Blues'u (Sahel)",
          "3 Notalık Gruplar",
          "Yarım Sessiz Yapı"
        ],
        "structure": "Minör Pentatonik (1–b3–4–5–b7), minör diziden 2. ve 6. dereceleri çıkararak tüm yarım sesleri kaldırır. Udda Amerikan blues'u ile Afrika lavtalarına (ngoni, tidinit) akraba Tuareg/Sahel (Mali ve Nijer) müziği arasında doğal bir köprü kurar.",
        "temperament": "Tüm adımlar 1 tam ses (4q) veya 1,5 ses (6q) olduğundan sol el dar yarım seslere takılmadan hızlı cümlelerde akıcılık kazanır; vurmalı ve baslarla hipnotik bir diyalog kurar.",
        "pitfall": "Pentatoniği yalnızca ısınma egzersizi gibi düz çıkıp inmek. Çözüm: çizgiyi dörtlü sıçramalarla (D→G, F→A, G→C), kaydırılmış vurgularla ve 3 notalık kısa motifler arasındaki suslarla kırın.",
        "repertoireListenFor": [
          "Tekrarlı pes sesler üzerine kurulan kısa minör pentatonik cümlelerin hipnotik nabzını hissedin."
        ]
      },
      "les_35_microtonal_blue_notes": {
        "tags": [
          "Gerçek Blue Note (3- & 7-)",
          "Bend Yerine Zahfa",
          "Delta Blues ↔ Rast Köprüsü",
          "24-TET Dinleme"
        ],
        "structure": "Etnomüzikoloji, Mississippi Deltası ve Sahel vokal geleneğindeki özgün «blue note»un sabit bir küçük ya da büyük üçlü değil, NÖTR ÜÇLÜ (~350¢) olduğunu gösterir — yani Rast makamındaki Segâh (E-) perdesiyle birebir aynı yüksekliktedir.",
        "temperament": "Çelik telli gitardaki gibi teli yana çekmek (bend) yerine udi parmağını klavye boyunca uzunlamasına kaydırır (Zahfa); E- (3-) sesine alttan (Eb → E-) girerek tel çiftinin akordunu bozmadan ifade yakalar.",
        "pitfall": "Udun çift tellerini yukarı-aşağı çekerek bend yapmaya çalışmak — bu hem çift teli akorttan düşürür hem köprüyü oynatabilir. Çözüm: her zaman sap boyunca Zahfa kullanıp nötr sese net niyetle varın.",
        "repertoireListenFor": [
          "Nötr üçlü ve artmış dörtlü (b5) üzerindeki ifadeli kaydırmaların blues ruhunu Ud cümleleriyle nasıl buluşturduğunu dinleyin."
        ]
      },
      "les_36_blues_shuffle_bass": {
        "tags": [
          "Soru & Yanıt",
          "Triton b5 (Blue Note)",
          "Pes Demler (D & A)",
          "Swing / Shuffle"
        ],
        "structure": "Akustik blues bir söyleşi gibi kurulur: tiz tellerde söylenen şarkılı cümleyi (Call), pes dem tellerindeki vurmalı yanıt (Response) izler; bu yapı klasik taksimin soru-cevap mantığını doğrudan yansıtır.",
        "temperament": "Düz rock'ın aksine blues üçlemeli bölünmeyle salınır (shuffle: uzun–kısa). Mızrapta bu biraz daha uzun aşağı vuruş (↓) ve hafifçe gecikmiş rahat yukarı vuruş (↑) anlamına gelir; dem telleri salınımı taşır.",
        "pitfall": "b5 (D üzerinde Ab) notasında fazla oyalanmak veya üçlemeli salınımı sertleştirip kaybetmek. Çözüm: b5'i G ile A arasında kısa bir geçit baharatı olarak kullanarak ritmik akışı canlı tutun.",
        "repertoireListenFor": [
          "Sol el tiz tellerde bağlı geçişler ve kaydırmalarla oynarken pes seslerin nabzı nasıl taşıdığını izleyin."
        ]
      },
      "les_37_ziryab_andalusian": {
        "tags": [
          "Ziryab (Kurtuba, 9. yy)",
          "Endülüs Kadansı (iv–bIII–bII–I)",
          "Endülüs",
          "Rumba / Tangos"
        ],
        "structure": "Endülüs Kadansı (D'de Gm – F – Eb – D), Orta Çağ Endülüs udu ile çağdaş flamenko gitarı arasındaki canlı köprüdür. Bas çizgisi yanaşık derecelerle iner (G → F → Eb → D) ve çekici bII → I yarım ses düşüşüyle sonlanır.",
        "temperament": "Endülüs'te ve bugün Fas, Cezayir ile Tunus'ta yaşayan Nuba geleneğinde Ud, koro ezgilerine İspanyol compás estetiğini haber veren kararlı taramalar ve arpejlerle eşlik eder; inen basın berraklığı tüm gerilimi taşır.",
        "pitfall": "Sıralayıcıda akor değiştirirken 4/4 nabzını kaçırmak. Çözüm: tam akorları doldurmadan önce Flamenko Rumbası üzerinde yalnızca inen bas hattını (G – F – Eb – D) kesintisiz ritimle çalışın.",
        "repertoireListenFor": [
          "Endülüs compás'ı, inici kadans ve Hicaz/Frigyen modal rengi arasındaki tarihsel diyalogu dinleyin."
        ]
      },
      "les_38_phrygian_dom_picado": {
        "tags": [
          "Frigyen Dominant (Por Medio)",
          "Rişe Picado'su (↓↑)",
          "Kuru Suriye Tınısı",
          "İnici Koşular"
        ],
        "structure": "Geleneksel Hicaz makamı artık ikiliyi hafifçe daraltır (Eb biraz dik, F# biraz pes) ve çıkarken nötr 6'lı (B-) kullanırken, Flamenkonun Frigyen Dominantı b6 (Bb) ve b7 (C) ile parlak 12-TET'te hızlı koşular ve güçlü zaman bitişlerini öne çıkarır.",
        "temperament": "Udda keskin bir picado için mızrabı parmaklar arasında kısa tutun, Suriye profiliyle köprüye yakın vurun ve bilek hareketini en aza indirin — hareket ekonomisi ↓↑ dönüşümünde hem netlik hem hız kazandırır.",
        "pitfall": "İki eli eşitlemeden hızlanıp boğuk sesler çıkarmak. Çözüm: her ses kristal berraklığında çıkacak biçimde 76 BPM'de başlayın ve ↓↑ otomatikleşince 108 BPM'ye çıkın.",
        "repertoireListenFor": [
          "Köprü yanındaki keskin atağa ve karara doğru inici koşularla patlayan kısa cümlelere kulak verin."
        ]
      },
      "les_39_rebetiko_tsifteteli": {
        "tags": [
          "Rebetiko & İzmir (Smyrneika)",
          "Dromoi (Hicaz / Uşşak)",
          "Çiftetelli (8/4)",
          "Türk–Yunan Akordu (D–a)"
        ],
        "structure": "Yunan Rebetiko'sunun «Dromoi» (yollar) sistemi Arap makamları ve Osmanlı makamlarının doğrudan akrabasıdır: Hitzaz (Hicaz), Ousak (Beyati/Uşşak), Sabah (Saba), Rast ve Hüzzam. İzmir (Smyrneika) geleneğinde Outi şarkıyı 8/4 Çiftetelli öncesi doğaçlama bir Taksim ile açar.",
        "temperament": "Çiftetelli döngüsü (8/4: DÜM · · TEK · · TEK · DÜM · DÜM · TEK · · ·) geniş ve kıvrak bir salınım taşır; ikinci yarıdaki çift DÜM, kısa çarpma süslemeli şarkılı cümleler için sıçrama tahtası olur.",
        "pitfall": "8/4'ün geniş boşluklarını hiçe sayıp her vuruşu aralıksız notayla doldurmak. Çözüm: ilk DÜM'den sonra nefes verin ve senkoplu iki TEK'e yanıt vererek ezgiye girin.",
        "repertoireListenFor": [
          "Parlak D–a akordu, kısa tremololar ve Çiftetellinin kendine özgü salınımı arasındaki uyumu tadın."
        ]
      },
      "les_40_modal_jazz_dorian": {
        "tags": [
          "Modal Caz",
          "Doryen Modal Merkezi",
          "Dörtlüler & Büyük 6'lı",
          "Boşluk & Sessizlik"
        ],
        "structure": "Modal cazda tek bir dizi veya mod onlarca ölçüyü ya da tüm bir bölümü taşır («So What»taki D Doryen gibi). Armoni bilindik tonal kadanslardan kaçınır; tam dörtlü ve büyük altılılarla örülen ezgileri öne çıkarır.",
        "temperament": "Modal cazda Ud eşsiz bir melez renk sunar: piyano ve kontrbasla temiz 12-TET konuşabileceği gibi, ritmik motifler ve sessizlikler içinde makama yakın ince çeyrek ses bükülmeleri de katabilir.",
        "pitfall": "Doryen merkezinden koparan otomatik kromatik koşulara saplanmak. Çözüm: Doryen'in 7 sesine sadık kalıp ritim, artikülasyon ve açık aralıklarla çeşitlilik yaratın.",
        "repertoireListenFor": [
          "Aynı karar üzerinde uzanan bölümlerin ritim, tını ve nefesle nasıl canlılık kazandığını gözlemleyin."
        ]
      },
      "les_41_seventh_chords_arpeggios": {
        "tags": [
          "Dörtlü Akorlar (Maj7 · m7 · 7)",
          "Kılavuz Sesler (3'lü & 7'li)",
          "Legato Arpej",
          "Armonik Renk"
        ],
        "structure": "Üçlü akorlar 3 sesten oluşurken dörtlü akorlar 7'liyi ekler (Maj7'de büyük, m7 ve Dominant 7'de küçük). 3'lü ve 7'li kılavuz seslerdir; aralarındaki geçişi duymak armonik işlevi anında tanıtır.",
        "temperament": "Perdesiz Udda dörtlü akor arpejlerken büyük 7'li (11 yarım ses) ve küçük 7'li (10 yarım ses) karara göre hassas kulak kontrolü ister; legato arpej bu iki kılavuz sesi berrakça parlatır.",
        "pitfall": "Önceki notanın tınlaması bir sonrakine katılmadan arpeji aceleyle geçmek. Çözüm: tempoyu düşürün ve sesler tınlarken parmakları klavyede tutarak 7'li entonasyonunu sağlamlaştırın.",
        "repertoireListenFor": [
          "Ardı ardına çizilen arpejlerin dokuyu ağırlaştırmadan nasıl armonik şeffaflık yarattığını dinleyin."
        ]
      },
      "les_42_contemporary_oud_trio": {
        "tags": [
          "Ud Üçlüsü",
          "Melodik Minör",
          "Oda Müziği Diyalogu",
          "Dinamik & Tını"
        ],
        "structure": "Melodik Minör dizisi (1–2–b3–4–5–6–7), minör tabanı büyük 6'lı ve büyük 7'li aydınlık çıkışla birleştirerek çağdaş caz, modern oda müziği ve modal cümleleme arasında doğal bir köprü kurar.",
        "temperament": "Bas ve vurmalılarla üçlü düzende Ud, kafes yanında yumuşak atak, hafif kontrpuan ve anlamlı sessizlikler arasında geniş bir dinamik yelpazeyle eşit diyalog kurar.",
        "pitfall": "Tüm parça boyunca tekdüze orta gürlükte («ses duvarı») çalmak. Çözüm: fısıltılı samimi cümlelerle güçlü, şarkılı doruklar arasında bilinçli zıtlık kurun.",
        "repertoireListenFor": [
          "Çalgılar arasındaki karşılıklı dinleyişe ve her cümlenin başlayıp bitişindeki zarafete dikkat edin."
        ]
      },
      "les_43_nordestino_lydian_b7_baiao": {
        "tags": [
          "Kuzeydoğu Modu (Lidyen b7)",
          "Baião & Zabumba (2/4)",
          "Rabeca & Viola",
          "Brezilya Salınımı"
        ],
        "structure": "Lidyen b7 (1–2–3–#4–5–6–b7), akustik Kuzeydoğu Brezilya dizisinin karakteristik #4'ünü Miksolidyen b7 ile birleştirir. Udda hem Baião ve Forró içinde hem de Doğu makamlarıyla diyalogda şaşırtıcı biçimde doğal tınlar.",
        "temperament": "Baião / Zabumba (2/4) ritmi esneklik ve netlik ister: pes vuruşlar zemini sağlam tutarken ara vurgular hafif, kıvrak bir Rişe ile ezgiye salınım verir.",
        "pitfall": "Salınım isteyen ritmin üzerinde ezgiyi köşeli ve sert çalmak. Çözüm: çalmadan önce Baião salınımını mırıldanın ve zabumbanın pes vuruşlarıyla buluşan vurguları belirginleştirin.",
        "repertoireListenFor": [
          "Kuzeydoğu 2/4'ünün karakteristik salınımını ve ezgideki #4 ile b7 parıltısını hissedin."
        ]
      },
      "les_44_choro_bass_counterpoint": {
        "tags": [
          "Brezilya Choro'su",
          "Dem Tellerinde Baixarias",
          "Sekizlik Artikülasyon",
          "Tam Klavye"
        ],
        "structure": "Choro, kıvrak melodik çizgilere, bas kontrpuanına (baixarias) ve bölgeler arası akıcı geçişlere dayanır. Udda pes telleri ve tam klavyeyi kullanmak şarkılı basları tiz cümlelere bağlar.",
        "temperament": "Hızlı Choro cümlelerinde perdesiz sapta kesin parmak yerleşimi ve Rişe–sol el eşzamanlılığı sekizliklerin çamurlanmadan berrak tınlamasını sağlar.",
        "pitfall": "Pes tellerden tizlere hızla geçerken entonasyon kaybetmek. Çözüm: hızlanmadan önce kısa bölümleri yavaş tempoda her sesi dinleyerek çalışın.",
        "repertoireListenFor": [
          "Bas çizgilerinin yalnızca akor işaretlemek yerine kendi melodik iradesiyle nasıl yürüdüğünü izleyin."
        ]
      },
      "les_45_bossa_nova_open_harmony": {
        "tags": [
          "Bossa Nova",
          "Maj7 & m7 Akorları",
          "Ölçülü Dinamik",
          "Kafes Yanı Dokunuş"
        ],
        "structure": "Bossa Nova, yumuşak ezgileri yedililerle zenginleştirilmiş sakin armonilerle birleştirir. Udda ekonomik ve açık arpejler ahşabın sıcak sesini öne çıkarır.",
        "temperament": "Temiz 12-TET entonasyon, büyük ve küçük yedililerin karar üzerinde vuru olmadan tınlamasını sağlar; kafes yanında ölçülü dokunuş Bossa Nova'nın hafifliğini korur.",
        "pitfall": "Mızrapta fazla güç ya da hız kullanarak Bossa Nova'nın zarafetini bozmak. Çözüm: hafif çalın ve seslerin nefes almasına izin verin.",
        "repertoireListenFor": [
          "Ritmik ölçülülüğe, bas–armoni dengesine ve nabzın doğallığına dikkat edin."
        ]
      },
      "les_46_oud_to_renaissance_lute": {
        "tags": [
          "Ud → Lavta",
          "2 Sesli Kontrpuan",
          "Üçlü Ölçü (3/4)",
          "Ses Bağımsızlığı"
        ],
        "structure": "İki sesli kontrpuan, daha dingin bir bas çizgisi ile daha hareketli bir üst sesi örgütler. Udda bu yazım, Arap Udu ile Rönesans Avrupa lavtası arasındaki ortak mirasa doğrudan bağlanır.",
        "temperament": "Udda iki sesi aynı anda duyulur kılmak tını ve süre denetimi ister: basın ağırlığını üst sesin çevikliğinden ayırmak iki katmanı da berraklaştırır.",
        "pitfall": "Üst sesin bası bastırması veya basın erken kesilmesi. Çözüm: 1. zamanda bası tutup tınlatırken sonraki zamanları hafifçe çalın.",
        "repertoireListenFor": [
          "İki bağımsız çizginin ikisi de melodik berraklığını koruyarak nasıl örüldüğünü dinleyin."
        ]
      },
      "les_47_polyphonic_preludes": {
        "tags": [
          "Polifonik Prelüdler",
          "Üst Üste Arpejler",
          "Tınlama Süresi",
          "Perdesiz Kesinlik"
        ],
        "structure": "Arpejli prelüdler, Sus4 ve Maj7 gibi akorları kesintisiz çıkıcı ve inici hatlara açarak armonik akıcılık ve sağ el denetimi geliştirir.",
        "temperament": "Udun doğal tınlaması aynı arpejin seslerini havada buluşturur: teller tınlarken sol el parmaklarını basılı tutmak, lavta ve solo Ud yazımının karakteristik polifonik etkisini doğurur.",
        "pitfall": "Arpeji hızlandırıp ritmik eşitliği bozmak veya parmakları erken kaldırıp tınlamayı kesmek. Çözüm: sabit nabız koruyun ve akor boyunca parmakları yerinden oynatmayın.",
        "repertoireListenFor": [
          "Arpej arka planda armoniyi örerken en tiz notaların nasıl şarkılı bir çizgi sezdirişini dinleyin."
        ]
      },
      "les_48_universal_oud_synthesis": {
        "tags": [
          "48 Dersin Sentezi",
          "Makam + Ritim + Dünya",
          "Zen Sahnesi",
          "Udda Özgün Kimlik"
        ],
        "structure": "48. ders şimdiye dek kurduğunuz her şeyi birleştirir: Arap makamları ve cinsleri, Gammaz geçkisi, çeşitli usuller, açık armoni ve perdesiz klavyenin mikrotonal özgürlüğü.",
        "temperament": "Seçilen üslup ister klasik Arap, blues, Akdeniz, caz ister Brezilya müziği olsun, Udun sırrı hep aynıdır: dikkatle dinlemek, niyetle akortlamak ve ruhla cümlelemek.",
        "pitfall": "Gelenek dışında tek bir katı doğru olduğunu sanmak veya öğeleri müzikal amaçsız karıştırmak. Çözüm: kökleri sağlam öğrenin ve her renk, ritim veya pozisyon değişimine açık bir anlam verin.",
        "repertoireListenFor": [
          "Büyük ustaların teknik titizlik, derin dinleyiş ve yaratıcı özgürlük arasında kimliklerini yitirmeden nasıl gezindiklerini gözlemleyin."
        ]
      },
      "les_49_timbre_textural_role_by_style": {
        "tags": [
          "Heterofoni vs. Topluluk",
          "Armonik Alan",
          "Demler & Artikülasyon",
          "Çok Tarzlı Dinamik"
        ],
        "structure": "Orta Doğu geleneklerinde heterofoni, birden fazla sesin aynı ezgiyi mikrotonal özgürlükle süslemesine olanak tanır. Ud; piyano, gitar veya bas içeren caz, folk ya da Brezilya topluluklarına katıldığında ana ezgi, hafif kontrpuan, dem veya açık akor rolünü netleştirmek frekans çakışmasını önler ve ahşabı parlatır.",
        "temperament": "Ud akustiği vurmalı mızrap atağını teknenin sürekli tınlamasıyla birleştirir. Yoğun düzenlemelerde köprüye yaklaşmak netliği artırır; sakin ve açık alanlarda kafes yanı gövde baslarını ve legatoyu büyütür.",
        "pitfall": "Zaten dolu bir eşliğin üzerinde gürlük yarışı yapmak ya da her ölçüyü akorlarla doldurmak. Çözüm: topluluğu dinleyin; suslar, uzun sesler ve yerli yerinde demlerle nefes açın.",
        "repertoireListenFor": [
          "Diğer solistler konuşurken Udun melodik öne çıkış ile dikkatli dinleyiş ve ölçülü destek arasında nasıl geçiş yaptığını izleyin."
        ]
      },
      "les_50_microtones_vs_tempered_contexts": {
        "tags": [
          "24-TET & Geleneksel Nüanslar",
          "12-TET ile Diyalog",
          "Mikrotonal Niyet",
          "Net Çözülüş"
        ],
        "structure": "Perdesiz sap, nötr dereceler (2-, 3-) ile tampere 12-TET sesleri arasında geçişe imkân verir. Tampere tarzlarda armonik berraklık, mikrotonalitenin ne zaman bilinçli renk, ne zaman tampere uyum gerektirdiğini bilmeye bağlıdır.",
        "temperament": "Füzyonda sistemler arası köprü müzisyenin kulağıdır: kalış ve kadans sesleri sağlam akortlanmalı, mikrotonal bükülmeler ise kararlı referanslarla kontrast içinde anlam kazanmalıdır.",
        "pitfall": "Karar veya armoni referansı olmadan nötr dereceleri belirsizce dalgalandırmak. Çözüm: parmağı klavyeye koymadan önce hedef sesi zihninizde söyleyin.",
        "repertoireListenFor": [
          "Cümleleme modal geleneklerle modern armoni arasında gezinirken bile entonasyon niyetinin nasıl berrak kaldığına dikkat edin."
        ]
      },
      "les_51_bridging_maqam_and_world_grooves": {
        "tags": [
          "Yeni Tarzlarda Seyir & Kafle",
          "Küresel Ritim Döngüleri",
          "Ud Kimliği",
          "Bilinçli Doğaçlama"
        ],
        "structure": "Udu farklı türlere taşımak kendi dilbilgisini bırakmak değildir: bir motifin aşamalı gelişimi (Seyir), çekim merkezleri arasındaki diyalog ve bilinçli kapanış (Kafle) Akdeniz ve Brezilya ritimlerinden çağdaş groove'lara kadar her tarza derinlik katar.",
        "temperament": "Udun ses kimliği duruş, mızrap açısı, açık–basılı tel seçimi ve doğal sönümü dinlemenin toplamıdır; bu temelleri korumak çalgıyı her müzik ortamında tanınır kılar.",
        "pitfall": "Udun kendi nefesinden vazgeçip yüzeysel gitar klişelerini taklit etmek. Çözüm: tarzın ritmini ve armonisini özümseyin ama Ud gibi cümleleyip nefes alın.",
        "repertoireListenFor": [
          "Her sanatçının farklı tempolar, armoniler ve topluluklar arasında gezinirken özgün ses imzasını nasıl koruduğunu gözlemleyin."
        ]
      },
      "les_52_suznak_hijaz_kar_mirror": {
        "tags": [
          "Suzinak Makamı",
          "Hicazkâr",
          "Rast + Hicaz Cinsi",
          "Diff Karşılaştırıcı"
        ],
        "structure": "Suzinak altta Rast beşlisini (C–D–E-–F–G), 5'lide (Gammaz) ise Hicaz cinsini (G–Ab–B–C) birleştirir. Hicazkâr iki katta da Hicaz cinsini aynalar (C–Db–E–F ve G–Ab–B–C).",
        "temperament": "Suzinak'ta 3- (E-) Rast'ın mikrotonal geri çekilişini (-8¢) korurken b6 (Ab) hafifçe pesleşir (-10¢) ve 7 yeden (B) (+8¢) yükselerek artık ikiliyi yumuşatır.",
        "pitfall": "Üst Hicaz'ı açmadan daha ilk ölçüde Suzinak'ı Hicazkâr gibi çalıp Rast beşlisinin başlangıç dinginliğini yitirmek.",
        "repertoireListenFor": [
          "Rast'taki dingin giriş ve Gammaz G geçilirken parlayan dramatik dönüşüm.",
          "Pes ve tiz arasında yankılanan iki Hicaz sıçramasının (Db–E ve Ab–B) simetrisi."
        ]
      },
      "les_53_bayati_shuri_nahawand_murassah": {
        "tags": [
          "Beyati Şuri",
          "Nihavend Murassa",
          "Eksik 5'li (b5)",
          "Cins + Cins"
        ],
        "structure": "Beyati Şuri altta Beyati cinsini (D–E-–F–G) tam 4'lüde Hicaz cinsiyle (G–Ab–B–C) birleştirir. Nihavend Murassa aynı ilkeyi minör tabana uygular (C–D–Eb–F + F–Gb–A–Bb).",
        "temperament": "Beyati'nin nötr 2'lisinde (E-, -12¢) Eb'ye (Kürdî) kaymayın; üst Hicaz cinsinde b5'i hafifçe daraltmak (-10¢) 4. dereceye doğru çekimi güçlendirir.",
        "pitfall": "Eksik 5'liyi (b5) Gammaz'a (4. derece) çözmek yerine karar sesi gibi uzun tutmak.",
        "repertoireListenFor": [
          "D–E-–F yumuşaklığı ile G–Ab–B patlaması arasındaki duygusal zıtlık.",
          "Minör dörtlü üzerinde «mücevher kakmalı» Gb–A rengi."
        ]
      },
      "les_54_athar_kurd_jiharkah_saba_zamzam": {
        "tags": [
          "Eser Kürdî",
          "Ciharkâh",
          "Saba Zemzem",
          "12-TET vs 24-TET"
        ],
        "structure": "Eser Kürdî (1–b2–b3–#4–5–b6–7–8) ve Saba Zemzem (1–b2–b3–b4–5–b6–b7–8) Arap modal cümlelemeli 12-TET yapılardır; Ciharkâh (F) majör tabanı çıkıcı 7- (E-) ile birleştirir.",
        "temperament": "Tabanda çeyrek ses olmasa da Eser Kürdî'de #4 ve 7'nin yeden olarak hafifçe dikleştirilmesi ifadeyi artırır; Ciharkâh ise nötr 7'lide -8¢ sapmasını kullanır.",
        "pitfall": "Saba Zemzem'i eksik dörtlüyü (b4 = Gb) ve küçük üçlüdeki Gammaz'ı (F) vurgulamadan sıradan bir Frigyen gibi çalmak.",
        "repertoireListenFor": [
          "Kahire sinema repertuvarına özgü b3–#4–5 sıçramasının modern draması.",
          "Çıkışta mikrotonal 7- ile yumuşayan Fa majör aydınlığı."
        ]
      },
      "les_55_baghdad_jurjina_10_8": {
        "tags": [
          "Curcuna Usulü",
          "10/8",
          "Bağdat Ekolü",
          "Boşluk & Sessizlik"
        ],
        "structure": "Curcuna 10 sekizliği aksak vuruşlara böler (D·T D·T ·T··); Irak şarkılarında, peşrevlerde ve çağdaş Ud sololarında çok yaygındır.",
        "temperament": "Curcuna üzerinde Beyati çalarken 8–10. zamanlarda nötr 2'lide (2-) soluklanın; döngü sonundaki susları ahşabın rezonansı doldursun.",
        "pitfall": "Son iki sus zamanını (9 ve 10) aceleyle geçip ikili refleksle döngüyü 8/8'e kısaltmak.",
        "repertoireListenFor": [
          "10/8 salınımı üzerinde nota ekonomisi ve sağ elin cerrahi berraklığı."
        ]
      },
      "les_56_istanbul_aqsaq_9_8_53tet": {
        "tags": [
          "Osmanlı 53-TET",
          "Komalar (22,64¢)",
          "Aksak Usulü (9/8)",
          "Segâh"
        ],
        "structure": "Osmanlı kuramı oktavı 53 komaya (her biri 22,64¢) böler: tam ses 9 koma (~204¢), bakiye yarım sesi 4 koma (~91¢), Segâh (3-) ise 17 komadır (~385¢). Aksak 9/8'i 2+2+2+3 gruplar.",
        "temperament": "Modal Lab'da Arap 24-TET ↔ Osmanlı 53-TET geçişi, İstanbul Rast'ının üçlüde neden Kahire veya Halep Rast'ından daha parlak duyulduğunu anında gösterir.",
        "pitfall": "Türk Segâh'ı için parmağı dikleştirirken Aksak'ın son grubunun (7–8–9. zamanlar) 2 değil 3 sekizlik olduğunu unutmak.",
        "repertoireListenFor": [
          "Segâh'ın dik ve kristal entonasyonu ile Aksak'ın 2+2+2+3 salınımı."
        ]
      },
      "les_57_cairo_masmudi_kabir_zalzal": {
        "tags": [
          "Masmudi Kebir (8/4)",
          "Vahde (4/4)",
          "Zelzel Entonasyonu (11/9)",
          "Tarab"
        ],
        "structure": "Masmudi Kebir ölçüyü açılıştaki iki ağır DÜM ile 8/4'e (16 vuruş) genişleterek uzun nefesli vokal ve saz cümlelerine görkemli alan açar.",
        "temperament": "Saf / Zelzel profilinde (Farabî, 10. yy) tam 5'li +2¢ yükselir (3/2 = 702¢), 4'lü -2¢ iner (4/3 = 498¢) ve nötr üçlü 11/9'a (347,4¢) oturarak dem sesine karşı vuruyu azaltır.",
        "pitfall": "Masmudi Kebir'in 16 darplı akışı ortasında sayımı kaybedip 1. DÜM'ü erken getirmek.",
        "repertoireListenFor": [
          "Ağır ve süslü cümleleri taşıyan açılıştaki iki açık DÜM'ün vakarı."
        ]
      },
      "les_58_persian_dastgah_shur_koron": {
        "tags": [
          "Dastgah Şur",
          "İran Barbatı",
          "Koron (2-)",
          "Guşe (Gusheh)"
        ],
        "structure": "Dastgah Şur 1–2-–b3–4–5–b6–b7–8 üzerine kurulur; alt dörtlüsünü Beyati ile paylaşır ancak tanık ses (Şahid) etrafında geleneksel hücrelerle (Redif / Guşe) gelişir.",
        "temperament": "İran koronu 2. dereceyi 130¢–150¢ arasına yerleştirir (Beyati 2-'sine yakın); tam 4'lüyü saf tutun ve b6'da hafif inici esnekliğe izin verin.",
        "pitfall": "Hep karara dönen 3–4 notalık kısa hücreler kurmak yerine diziyi baştan sona düz çalmak.",
        "repertoireListenFor": [
          "İran mızrabının yumuşak atağı ve koron 2. dereceye yapılan dingin dönüşler."
        ]
      },
      "les_59_maghreb_gnawa_chaabi_6_8": {
        "tags": [
          "Mağrip",
          "Şaabi / Gnawa (6/8)",
          "Dem Tellerinde Pentatonik",
          "Poliritim"
        ],
        "structure": "Şaabi/Gnawa (6/8) ritmi Udun pes tellerinde Kuzey Afrika Guembri'sini çağrıştıran pentatonik ostinatoları (1–b3–4–5–b7) taşır ve orta bölgede vurmalı yanıtlara yer açar.",
        "temperament": "Pentatoniklerde temiz 12-TET entonasyon ve 6/8 içinde basları belirginleştirmek için köprüye yakın kararlı atak kullanın.",
        "pitfall": "Pes dem tellerinin birbirinin üstüne binip bulanıklaşmasına izin vermek — riff vuruşları arasında sol elle hafifçe susturun.",
        "repertoireListenFor": [
          "Fas Udunun 6/8'lik hipnotik ostinatolarla kaynaşması."
        ]
      },
      "les_60_indian_raga_bhairav_drone_meend": {
        "tags": [
          "Raga Bhairav",
          "Dastgah Çehargâh",
          "Dem / Alap",
          "Meend / Zahfa"
        ],
        "structure": "Raga Bhairav (Sa–re–Ga–Ma–Pa–dha–Ni–Sa = 1–b2–3–4–5–b6–7–8), dem sesi üzerindeki serbest Alap içinde b2/b6 ağırlığı ile 3/7 parıltısını karşıtlaştırır.",
        "temperament": "Modal Lab'da Saf / Zelzel profilini deneyin: saf beşli (3/2) ve saf dörtlü (4/3), C dem sesiyle neredeyse vurusuz kaynaşır.",
        "pitfall": "Aceleyle ve kaydırmasız (Zahfa) çalmak — Raga Bhairav'da aynı teldeki akıcı bağlantı hızdan çok daha değerlidir.",
        "repertoireListenFor": [
          "Sürekli dem sesi üzerinde b2 ve b6'daki sabırlı salınım (Andolan)."
        ]
      },
      "les_61_dulab_loop_risha_mastery": {
        "tags": [
          "Dulab Stüdyosu",
          "Rişe (↓/↑)",
          "Aşamalı Döngü",
          "Klasik Repertuvar"
        ],
        "structure": "Uygulamadaki 6 klasik Dulab (Rast, Beyati, Hicaz, Nihavend, Kürdî ve Hüzzam), her makamın imzasını kesin mızrap yönleriyle (↓ Sadde / ↑ Radde) 10–12 adımda özetler.",
        "temperament": "Her Dulab etkin A4 diyapazonunu ve seçili makamın mikrotonal sapmalarını (24-TET, 53-TET veya .scl) otomatik olarak devralır.",
        "pitfall": "Yarım zaman (½) zayıf vuruşlardaki ↑ (Radde) oklarını içselleştirmeden hızı 1.0×'e çıkarmak.",
        "repertoireListenFor": [
          "Solist girmeden önce makamı açan topluluğun ünison keskinliği."
        ]
      },
      "les_62_motif_recorder_melograph_xray": {
        "tags": [
          "Motif Kaydedici",
          "Melograf (CSV/JSON)",
          "Kulak Eğitici",
          "Öz Değerlendirme"
        ],
        "structure": "Bilinçli çalışma döngüsü: 1) klavyede cümle kaydedin (#mot=...), 2) usul üzerinde döngüde çalışın, 3) icranızı Röntgen'de (Melograf) ölçün ve 4) Kulak Eğiticisinde üçlü ve cinsleri doğrudan Udla doğrulayın.",
        "temperament": "Melograf CSV dışa aktarımıyla oturumlar arası mutlak sent ortalamanızı (|¢|) karşılaştırın; mikrotonal seslerde 12¢ altı mükemmel sol el hâkimiyeti gösterir.",
        "pitfall": "Mikrofon algılaması sırasında sentezleyici sesini odada fazla yüksek bırakmak — temiz okuma için kulaklık veya DI hattı kullanın.",
        "repertoireListenFor": [
          "b2'nin ifadesiyle kontrast oluşturan direk seslerin (Karar ve Gammaz) sağlamlığı."
        ]
      },
      "les_63_daw_midi_24tet_scala_workflow": {
        "tags": [
          "MIDI 24-TET (.mid)",
          "14-bit Pitch Bend",
          "Scala (.scl)",
          "DAW Prodüksiyonu"
        ],
        "structure": "SMF dışa aktarıcı, RPN 0,0 (±2 yarım ses) mesajı ve her mikrotonal nota öncesi Pitch Bend olaylarıyla Tip 0 .mid dosyaları üretir; 24-TET ve 53-TET'te yaylı, piyano veya sentezleyici düzenlemesine olanak tanır.",
        "temperament": "Modal Lab'a aktarılan herhangi bir Scala (.scl) dosyası hem uygulama içi sentezleyicide hem de dışa aktarılan .mid dosyalarında geçerli kesin sent sapmalarına dönüşür.",
        "pitfall": "Mikrotonal bir .mid dosyasını ±2 yerine ±12 yarım ses Pitch Bend ayarlı bir sanal enstrümanda açmak — doğru akort için ±2'ye getirin.",
        "repertoireListenFor": [
          "Udun mikrotonal cümlelerinin çağdaş düzenlemeler ve stüdyo prodüksiyonuyla organik diyalogu."
        ]
      }
    }
  }
};


const STUDY_CONTENT_CH27_LOCALES = {
  "es": {
    "modules": {
      "mod_mastery_stage_forms_six_courses": {
        "title": "Cap. 27 — Escenario, 6.ª Orden y Formas Clásicas",
        "subtitle": "Posiciones cerradas móviles en 6 órdenes, disciplina de Dulab y Risha, Taqsim en 4 actos y transiciones en compases impares."
      }
    },
    "lessons": {
      "les_79_closed_positions_six_courses": {
        "title": "Posiciones Cerradas Móviles en 6 Órdenes (Oud Árabe)",
        "summary": "Domina el desplazamiento en caja cerrada sin cuerdas al aire para mantener timbre homogéneo en las 6 órdenes del Oud.",
        "task": "Recorre Maqam Rast en C dentro de la caja cerrada anclada en D sin cuerdas al aire, manteniendo estable la 3.ª neutra (E♭/2).",
        "earTip": "Compara la resonancia pisada con la cuerda al aire: la posición cerrada iguala el decaimiento y facilita vibratos y traslados."
      },
      "les_80_dulab_entry_risha_discipline": {
        "title": "Apertura en Dulab y Disciplina de Risha (Sadd/Radd)",
        "summary": "Estructura una introducción breve (Dulab) en Maqam Bayati con alternancia estricta de púa descendente (Sadd) y ascendente (Radd).",
        "task": "Sobre Maqsum a 92 BPM, presenta Jins Bayati en D con Sadd en tiempos fuertes (Dum/Tak) y Radd en las subdivisiones de retorno.",
        "earTip": "El Dulab no busca velocidad; fija el centro gravitacional del Maqam en menos de 30 segundos para todo el conjunto."
      },
      "les_81_taqsim_four_acts_nawa_athar": {
        "title": "Arquitectura del Taqsim en 4 Actos (Maqam Nawa Athar)",
        "summary": "Conduce un Taqsim completo en Nawa Athar: Apertura (Istihlal), desarrollo en el Ghammaz, clímax en la octava (Jawab) y Qafla final.",
        "task": "Explora las dos segundas aumentadas de Nawa Athar en C, respirando 2 segundos entre actos (Waqfa) antes de resolver en la tónica.",
        "earTip": "La tensión dramática de Nawa Athar nace de sus dos segundas aumentadas simétricas (Eb–F# y Ab–B); respira antes de cada salto."
      },
      "les_82_odd_meters_stage_transitions": {
        "title": "Transiciones de Escenario en Compases Impares (Sama'i 10/8)",
        "summary": "Integra frases en Maqam Hijaz sobre el ciclo asimétrico Sama'i Thaqil (10/8 = 3+2+2+3) preparando giros de Taslim y Khana.",
        "task": "Activa Iqa' Sama'i Thaqil a 108 BPM en Hijaz D y apoya las frases en el Dum inicial (tiempo 1) y los dos Dums centrales (6 y 7).",
        "earTip": "En lugar de contar hasta 10, siente el balanceo asimétrico 3+2+2+3: el último bloque de 3 impulsa la frase hacia el tiempo 1."
      }
    },
    "dossiers": {
      "les_79_closed_positions_six_courses": {
        "tags": ["6 Órdenes", "Posición Cerrada", "Maqam Rast", "Unidad Tímbrica"],
        "structure": "La caja cerrada distribuye Jins Rast en tres órdenes adyacentes sin cuerdas al aire, permitiendo transposición inmediata.",
        "temperament": "Sin apoyo de cuerdas al aire, el oído afina la 3.ª neutra (~350–360 cents) frente al bordón.",
        "pitfall": "Tensar el pulgar izquierdo en la 6.ª orden grave y perder agilidad al subir al registro medio.",
        "repertoireListenFor": ["Igualdad tímbrica entre graves y medios en pasajes rápidos con cuerdas pisadas."]
      },
      "les_80_dulab_entry_risha_discipline": {
        "tags": ["Dulab", "Risha Sadd/Radd", "Maqam Bayati", "Apertura"],
        "structure": "El Dulab expone el Sayr de Maqam Bayati en 4 a 8 compases regulares, anclando la 2.ª neutra sobre D.",
        "temperament": "En Bayati sobre D, el 2.º grado (E♭/2) suele situarse alrededor de 140–150 cents sobre D.",
        "pitfall": "Tocar todas las notas con Sadd descendente, rompiendo el balanceo del Maqsum.",
        "repertoireListenFor": ["Alternancia precisa de la Risha y cadencia limpia que abre paso al Taqsim."]
      },
      "les_81_taqsim_four_acts_nawa_athar": {
        "tags": ["Taqsim 4 Actos", "Maqam Nawa Athar", "Waqfa", "Qafla"],
        "structure": "Nawa Athar combina Jins Nikriz en la base con Jins Hijazkar en el registro superior.",
        "temperament": "La entonación expresiva acerca sutilmente F# a G y B a C, tensando las sensibles.",
        "pitfall": "Subir a la octava aguda (Jawab) demasiado pronto sin desarrollar el diálogo con el Ghammaz.",
        "repertoireListenFor": ["Uso estructural del silencio (Waqfa) entre la exposición grave y el clímax agudo."]
      },
      "les_82_odd_meters_stage_transitions": {
        "tags": ["Sama'i Thaqil 10/8", "Compases Impares", "Maqam Hijaz", "Taslim y Khana"],
        "structure": "La forma Sama'i alterna secciones Khanat con un estribillo Taslim en 10/8 (3+2+2+3).",
        "temperament": "En Jins Hijaz sobre D, la entonación tradicional suaviza la 2.ª aumentada (Eb ligeramente alto, F# ligeramente bajo).",
        "pitfall": "Acelerar el último grupo de 3 tiempos, convirtiendo 10/8 en un 9/8 accidental.",
        "repertoireListenFor": ["Respiración melódica sobre los dos Dums centrales (tiempos 6 y 7) antes del Taslim."]
      }
    }
  },
  "fr": {
    "modules": {
      "mod_mastery_stage_forms_six_courses": {
        "title": "Ch. 27 — Scène, 6e Chœur & Formes Classiques",
        "subtitle": "Positions fermées mobiles sur 6 chœurs, discipline de Dulab et Risha, Taqsim en 4 actes et transitions en mesures impaires."
      }
    },
    "lessons": {
      "les_79_closed_positions_six_courses": {
        "title": "Positions Fermées Mobiles sur 6 Chœurs (Oud Arabe)",
        "summary": "Maîtrisez le jeu en boîte fermée sans cordes à vide pour un timbre homogène sur les 6 chœurs du Oud.",
        "task": "Parcourez Maqam Rast en C dans la position fermée ancrée sur D sans cordes à vide, en stabilisant la tierce neutre (E♭/2).",
        "earTip": "Comparez corde appuyée et corde à vide : la position fermée unifie le timbre et libère le vibrato."
      },
      "les_80_dulab_entry_risha_discipline": {
        "title": "Ouverture Dulab & Discipline de Risha (Sadd/Radd)",
        "summary": "Construisez une courte ouverture (Dulab) en Maqam Bayati avec alternance rigoureuse Sadd (bas) et Radd (haut).",
        "task": "Sur Maqsum à 92 BPM, exposez Jins Bayati en D avec Sadd sur les temps forts et Radd sur les retours.",
        "earTip": "Le Dulab n'est pas une vitrine de vitesse : il fixe le centre modal en moins de 30 secondes pour tout l'ensemble."
      },
      "les_81_taqsim_four_acts_nawa_athar": {
        "title": "Architecture du Taqsim en 4 Actes (Maqam Nawa Athar)",
        "summary": "Menez un Taqsim complet en Nawa Athar : Istihlal, développement sur le Ghammaz, sommet à l'octave (Jawab) et Qafla.",
        "task": "Explorez les deux secondes augmentées de Nawa Athar en C en ménageant une pause (Waqfa) de 2 secondes entre les actes.",
        "earTip": "La tension dramatique de Nawa Athar repose sur ses deux secondes augmentées symétriques ; respirez avant chaque saut."
      },
      "les_82_odd_meters_stage_transitions": {
        "title": "Transitions de Scène en Mesures Impaires (Sama'i 10/8)",
        "summary": "Tissez des phrases en Maqam Hijaz sur le cycle asymétrique Sama'i Thaqil (10/8 = 3+2+2+3) pour réussir Taslim et Khana.",
        "task": "Activez Sama'i Thaqil à 108 BPM en Hijaz D et alignez les sommets de phrase sur le Dum 1 et les Dums centraux 6 et 7.",
        "earTip": "Ressentez le balancement 3+2+2+3 plutôt que de compter jusqu'à 10 : le dernier groupe de 3 relance vers le temps 1."
      }
    },
    "dossiers": {
      "les_79_closed_positions_six_courses": {
        "tags": ["6 Chœurs", "Position Fermée", "Maqam Rast", "Homogénéité"],
        "structure": "La boîte fermée répartit Jins Rast sur trois chœurs voisins sans cordes à vide pour transposer instantanément.",
        "temperament": "Sans corde à vide, l'oreille règle la tierce neutre (~350–360 cents) directement contre le bourdon.",
        "pitfall": "Crisper le pouce gauche sur le 6e chœur grave et perdre en souplesse lors des démanchés.",
        "repertoireListenFor": ["Homogénéité du timbre entre graves et médiums dans les traits rapides."]
      },
      "les_80_dulab_entry_risha_discipline": {
        "tags": ["Dulab", "Risha Sadd/Radd", "Maqam Bayati", "Ouverture"],
        "structure": "Le Dulab présente le Sayr de Bayati en 4 à 8 mesures régulières autour de la seconde neutre sur D.",
        "temperament": "En Bayati sur D, le 2e degré (E♭/2) se situe vers 140–150 cents au-dessus de D.",
        "pitfall": "Jouer uniquement en coups vers le bas (Sadd), brisant le balancement du Maqsum.",
        "repertoireListenFor": ["Précision de l'alternance de la Risha et cadence d'ouverture vers le Taqsim."]
      },
      "les_81_taqsim_four_acts_nawa_athar": {
        "tags": ["Taqsim 4 Actes", "Maqam Nawa Athar", "Waqfa", "Qafla"],
        "structure": "Nawa Athar associe Jins Nikriz à la base et Jins Hijazkar au sommet.",
        "temperament": "L'intonation expressive resserre subtilement F# vers G et B vers C.",
        "pitfall": "Monter trop tôt à l'octave supérieure sans avoir développé le dialogue avec le Ghammaz.",
        "repertoireListenFor": ["Rôle structurel du silence (Waqfa) entre l'exposition grave et le sommet aigu."]
      },
      "les_82_odd_meters_stage_transitions": {
        "tags": ["Sama'i Thaqil 10/8", "Mesures Impaires", "Maqam Hijaz", "Taslim & Khana"],
        "structure": "La forme Sama'i alterne couplets (Khanat) et refrain (Taslim) sur un cycle de 10/8 (3+2+2+3).",
        "temperament": "Dans Jins Hijaz sur D, l'intonation adoucit la seconde augmentée (Eb légèrement haut, F# légèrement bas).",
        "pitfall": "Presser le dernier groupe de 3 temps et comprimer le 10/8 en 9/8.",
        "repertoireListenFor": ["Respiration mélodique sur les deux Dums centraux (6 et 7) avant le retour du Taslim."]
      }
    }
  },
  "ar": {
    "modules": {
      "mod_mastery_stage_forms_six_courses": {
        "title": "الفصل ٢٧ — المسرح، الوتر السادس والقوالب الكلاسيكية",
        "subtitle": "المواضع المغلقة المتحركة على ٦ أوتار، انضباط الدولاب والريشة، التقسيم في ٤ فصول والانتقالات الإيقاعية الفردية."
      }
    },
    "lessons": {
      "les_79_closed_positions_six_courses": {
        "title": "المواضع المغلقة المتحركة على ٦ أوتار (العود العربي)",
        "summary": "أتقن العزف في الموضع المغلق دون أوتار مطلقة للحفاظ على تجانس الجرس عبر الأوتار الستة.",
        "task": "اعزف مقام الراست على الدو داخل الموضع المغلق دون أوتار مطلقة مع تثبيت درجة السيكاه.",
        "earTip": "قارن رنين الوتر المضغوط بالمطلق: الموضع المغلق يوحّد الصوت ويسهّل الاهتزاز والانتقال."
      },
      "les_80_dulab_entry_risha_discipline": {
        "title": "مقدمة الدولاب وانضباط الريشة (صدّ / ردّ)",
        "summary": "ابنِ مقدمة دولاب متماسكة في مقام البياتي مع تناوب دقيق بين الريشة الهابطة (صدّ) والصاعدة (ردّ).",
        "task": "على إيقاع المقسوم بسرعة ٩٢، اعزف جنس البياتي على الري باستخدام الصدّ على النبضات القوية والردّ على العائدة.",
        "earTip": "الدولاب ليس للاستعراض السريع؛ بل يرسّخ مركز المقام في أقل من نصف دقيقة للتخت كله."
      },
      "les_81_taqsim_four_acts_nawa_athar": {
        "title": "بنية التقسيم في ٤ فصول (مقام نوى أثر)",
        "summary": "قد تقسيماً كاملاً في نوى أثر: الاستهلال، التطوير حول الغماز، الذروة في الجواب والقفلة.",
        "task": "استكشف المسافتين الزائدتين في نوى أثر على الدو مع وقفة صمت لثانيتين بين كل فصل وآخر.",
        "earTip": "تأتي قوة نوى أثر من تناظر الثانيتين الزائدتين؛ تنفّس قبل كل قفزة لحنية."
      },
      "les_82_odd_meters_stage_transitions": {
        "title": "انتقالات المسرح في الإيقاعات الفردية (سماعي ثقيل ١٠/٨)",
        "summary": "انسج جملاً في مقام الحجاز فوق إيقاع السماعي الثقيل (١٠/٨ = ٣+٢+٢+٣) مع تسليم وخانات متقنة.",
        "task": "فعّل إيقاع السماعي الثقيل بسرعة ١٠٨ في الحجاز على الري واضبط الذروة على الدم الأولى والدمّين ٦ و٧.",
        "earTip": "اشعر بتقسيم ٣+٢+٢+٣ بدلاً من العد حتى ١٠؛ المجموعة الأخيرة تدفع الجملة نحو النبضة الأولى."
      }
    },
    "dossiers": {
      "les_79_closed_positions_six_courses": {
        "tags": ["٦ أوتار", "موضع مغلق", "مقام الراست", "تجانس الجرس"],
        "structure": "يوزّع الموضع المغلق جنس الراست على ثلاثة أوتار متجاورة دون أوتار مطلقة لتسهيل النقل الفوري.",
        "temperament": "دون أوتار مطلقة تعتمد الأذن على علاقة السيكاه (~٣٥٠–٣٦٠ سنت) مع القرار المستمر.",
        "pitfall": "شدّ الإبهام الأيسر على الوتر السادس الغليظ مما يبطئ الانتقال إلى المنطقة الوسطى.",
        "repertoireListenFor": ["تساوي الجرس بين القرار والوسط في الجمل السريعة المغلقة."]
      },
      "les_80_dulab_entry_risha_discipline": {
        "tags": ["دولاب", "ريشة صدّ وردّ", "مقام البياتي", "افتتاحية التخت"],
        "structure": "يعرض الدولاب سير مقام البياتي في ٤ إلى ٨ موازير منتظمة مرسّخاً الدرجة الثانية المحايدة.",
        "temperament": "في البياتي على الري تميل الدرجة الثانية (مي نصف بيمول) إلى نحو ١٤٠–١٥٠ سنت فوق الري.",
        "pitfall": "العزف بالريشة الهابطة فقط مما يكسر انسيابية إيقاع المقسوم.",
        "repertoireListenFor": ["انضباط تناوب الريشة والقفلة الممهدة للتقسيم."]
      },
      "les_81_taqsim_four_acts_nawa_athar": {
        "tags": ["تقسيم ٤ فصول", "مقام نوى أثر", "وقفة", "قفلة"],
        "structure": "يجمع نوى أثر بين جنس النكريز في القرار وجنس الحجازكار في الفرع.",
        "temperament": "يميل الأداء التعبيري إلى تقريب الفا دييز من الصول والسي من الدو.",
        "pitfall": "الصعود المبكر إلى الجواب قبل استنفاد الحوار بين القرار والغماز.",
        "repertoireListenFor": ["استخدام الصمت البنائي (الوقفة) بين القرار والذروة العالية."]
      },
      "les_82_odd_meters_stage_transitions": {
        "tags": ["سماعي ثقيل ١٠/٨", "إيقاعات فردية", "مقام الحجاز", "تسليم وخانة"],
        "structure": "يتناوب قالب السماعي بين الخانات والتسليم على ميزان ١٠/٨ (٣+٢+٢+٣).",
        "temperament": "في جنس الحجاز على الري يُلطّف الأداء التقليدي الثانية الزائدة قليلاً مقارنة بالتعديل المتساوي.",
        "pitfall": "استعجال المجموعة الأخيرة من ٣ نبضات مما يختصر الدورة إلى ٩/٨.",
        "repertoireListenFor": ["تنفّس الجملة فوق الدمّين الوسطيين (٦ و٧) قبل العودة إلى التسليم."]
      }
    }
  },
  "tr": {
    "modules": {
      "mod_mastery_stage_forms_six_courses": {
        "title": "Bölüm 27 — Sahne, 6. Tel & Klasik Formlar",
        "subtitle": "6 telli udda hareketli kapalı pozisyonlar, Dulab ve mızrap disiplini, 4 perdeli Taksim ve aksak sahne geçişleri."
      }
    },
    "lessons": {
      "les_79_closed_positions_six_courses": {
        "title": "6 Telde Hareketli Kapalı Pozisyonlar (Arap Udu)",
        "summary": "Açık tel kullanmadan kapalı kutu geçişleriyle 6 tel boyunca homojen tını ve projeksiyon kazanın.",
        "task": "Do kararlı Rast makamını açık tel kullanmadan kapalı pozisyonda çalın ve nötr üçlüyü (Segâh) sabit tutun.",
        "earTip": "Basılı tel ile açık telin rezonansını kıyaslayın: kapalı pozisyon tınıyı eşitler ve vibratoyu kolaylaştırır."
      },
      "les_80_dulab_entry_risha_discipline": {
        "title": "Dulab Açılışı & Mızrap Disiplini (Üst/Alt Vuruş)",
        "summary": "Bayati makamında sıkı üst/alt mızrap (Sadd/Radd) değişimiyle kısa bir Dulab girişi kurun.",
        "task": "92 BPM Maksum üzerinde Re kararlı Bayati cinsini güçlü vuruşlarda üst, dönüşlerde alt mızrapla sunun.",
        "earTip": "Dulab hız gösterisi değildir; 30 saniyeden kısa sürede tüm topluluk için makam merkezini kurar."
      },
      "les_81_taqsim_four_acts_nawa_athar": {
        "title": "4 Perdeli Taksim Mimarisi (Neveser / Nawa Athar)",
        "summary": "Nawa Athar makamında tam Taksim kurun: Giriş (İstihlal), Gammaz gelişimi, Tiz doruk (Cevap) ve Karar (Kafle).",
        "task": "Do kararlı Nawa Athar'daki iki artık ikiliyi keşfedin ve her bölüm arasında 2 saniye nefes (Vakfe) bırakın.",
        "earTip": "Nawa Athar'ın dramatik gerilimi simetrik artık ikililerden gelir; her atlamadan önce nefes alın."
      },
      "les_82_odd_meters_stage_transitions": {
        "title": "Aksak Usullerde Sahne Geçişleri (Semaî 10/8)",
        "summary": "10/8 (3+2+2+3) Ağır Semaî usulü üzerinde Hicaz cümleleri kurarak Hane ve Teslim dönüşlerini hazırlayın.",
        "task": "108 BPM'de 10/8 Semaî'yi açın ve Hicaz Re cümlelerini 1. vuruş ile 6–7. orta Düm vuruşlarına hizalayın.",
        "earTip": "10'a kadar saymak yerine 3+2+2+3 salınımını hissedin: son 3'lü blok cümleyi 1. vuruşa iter."
      }
    },
    "dossiers": {
      "les_79_closed_positions_six_courses": {
        "tags": ["6 Tel", "Kapalı Pozisyon", "Rast Makamı", "Tını Birliği"],
        "structure": "Kapalı kutu, Rast cinsini açık tel olmadan üç komşu tele yayarak anında göçürme sağlar.",
        "temperament": "Açık tel desteği olmadan kulak, nötr üçlüyü (~350–360 sent) doğrudan dem sesine göre ayarlar.",
        "pitfall": "6. pest telde sol başparmağı sıkarak orta bölge geçişlerinde akıcılığı kaybetmek.",
        "repertoireListenFor": ["Hızlı kapalı pasajlarda pest ve orta teller arasındaki tını eşitliği."]
      },
      "les_80_dulab_entry_risha_discipline": {
        "tags": ["Dulab", "Üst/Alt Mızrap", "Bayati Makamı", "Topluluk Girişi"],
        "structure": "Dulab, Bayati seyrini 4–8 düzenli ölçüde özetleyerek soliste veya hanendeye zemini hazırlar.",
        "temperament": "Re kararlı Bayati'de 2. derece (Mi çeyrek bemol) genellikle 140–150 sent civarında tınlar.",
        "pitfall": "Tüm notaları üst mızrapla çalarak Maksum salınımını sertleştirmek.",
        "repertoireListenFor": ["Dengeli üst/alt mızrap akışı ve Taksim'e açılan temiz karar."]
      },
      "les_81_taqsim_four_acts_nawa_athar": {
        "tags": ["4 Perdeli Taksim", "Nawa Athar", "Vakfe", "Kafle"],
        "structure": "Nawa Athar, pestte Nikriz ve tizde Hicazkâr cinslerini birleştiren simetrik bir yapı sunar.",
        "temperament": "İfadeli entonasyon Fa#'ı Sol'e ve Si'yi Do'ya hafifçe yaklaştırarak yeden çekimini güçlendirir.",
        "pitfall": "Gammaz diyaloğunu olgunlaştırmadan tiz oktava (Cevap) erken çıkmak.",
        "repertoireListenFor": ["Pest serim ile tiz doruk arasındaki yapısal sessizlik (Vakfe)."]
      },
      "les_82_odd_meters_stage_transitions": {
        "tags": ["Ağır Semaî 10/8", "Aksak Usuller", "Hicaz Makamı", "Teslim & Hane"],
        "structure": "Semaî formu, 10/8 (3+2+2+3) usulünde Haneler ile sabit Teslim nakaratını nöbetleşe işler.",
        "temperament": "Re kararlı Hicaz cinsinde geleneksel icra artık ikiliyi 12-TET'e göre hafifçe yumuşatır.",
        "pitfall": "Son 3'lü grubu hızlandırarak 10/8 döngüsünü yanlışlıkla 9/8'e sıkıştırmak.",
        "repertoireListenFor": ["Teslim dönüşü öncesi 6. ve 7. Düm vuruşları üzerinde melodik nefeslenme."]
      }
    }
  }
};

for (const lg of ["es", "fr", "ar", "tr"]) {
  for (const pack of [STUDY_CONTENT_CH5_LOCALES, STUDY_CONTENT_CH6_LOCALES, STUDY_CONTENT_CH27_LOCALES]) {
    if (STUDY_CONTENT_LOCALES[lg] && pack[lg]) {
      Object.assign(STUDY_CONTENT_LOCALES[lg].modules, pack[lg].modules);
      Object.assign(STUDY_CONTENT_LOCALES[lg].lessons, pack[lg].lessons);
      Object.assign(STUDY_CONTENT_LOCALES[lg].dossiers, pack[lg].dossiers);
    }
  }
}
