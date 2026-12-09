// @ts-check
/**
 * i18nManualLocales.js — Tradução integral do Manual (8 capítulos) e Pranchas Imprimíveis
 * nos 6 idiomas suportados (pt, en, es, fr, ar, tr) — Onda C.
 */

export const MANUAL_CHAPTER_LOCALES = {
  "es": {
    "getting-started": {
      "title": "Primeros Pasos (Escritorio, iPhone y PWA)",
      "summary": "Recorrido por la interfaz, Barra de Comandos, barra móvil y instalación 100% offline.",
      "sections": [
        {
          "heading": "Distribución Principal del Espacio de Trabajo",
          "paragraphs": [
            "Oud Visualizer abre por defecto en Modo Libre (diapasón cromático 24-TET interactivo) para que puedas escuchar notas al instante sin saturación visual. En cuanto seleccionas un Maqam, Jins, Escala, Acorde o Lección de Estudio, la aplicación cambia automáticamente del Modo Libre a la claridad de Posición.",
            "Sobre el mástil se encuentra la Barra de Comandos Unificada organizada en cuatro paneles: Afinación y Nota Base (Qarar), Modalidad (Maqamat, Ajnas, Escalas, Acordes y Cadencias), Mástil y Guías, y Ritmo y Audio."
          ],
          "bullets": [
            "Escritorio: utiliza la Barra de Comandos superior, la barra de Claridad sobre el mástil y el panel inferior (Guía de Escala, Radar de Modulación y Guía de Estudios).",
            "Móvil (iPhone / Android): utiliza la barra inferior de 5 acciones (Tocar, Bordón, Afinar, Herramientas y Estudio) y desliza los paneles hacia abajo para cerrarlos.",
            "Instalación PWA Offline: en Safari de iOS pulsa Compartir -> Añadir a pantalla de inicio; en Chrome/Edge haz clic en el icono de instalación en la barra de direcciones."
          ]
        }
      ]
    },
    "reading-neck-24tet": {
      "title": "Lectura del Mástil del Oud en 24-TET",
      "summary": "Jerarquía visual en 3 capas, cuartos de tono, posiciones I/II/III, marcadores pivote y formas para daltonismo.",
      "sections": [
        {
          "heading": "Jerarquía Visual y Cuartos de Tono",
          "paragraphs": [
            "Cada marcador de nota en el mástil sigue una jerarquía de 3 niveles: el Nivel 1 destaca la Nota Base (Qarar) con mayor radio; el Nivel 2 resalta la nota pivote dominante (Ghammaz) y los cuartos de tono característicos (como E- o B-); el Nivel 3 dibuja los demás grados de la escala con anillos limpios.",
            "Los cuatro modos de Claridad sobre el mástil alternan entre Libre (cromático 24-TET), Posición (región anatómica activa con notas guía fantasma), 1ª Octava (0 a 12 cuartos de tono) y Mástil Todo."
          ],
          "bullets": [
            "Haz doble clic (o Shift + clic) en cualquier nota para fijarla como nueva Nota Base (Qarar) y trazar el recorrido anclado de 1 octava.",
            "Las posiciones I (1ª), II (2ª) y III (Tapa/Jawab) se pueden aislar o escuchar directamente desde las cápsulas sobre el mástil.",
            "Modo Daltonismo (Menú -> Formas y Daltonismo): distingue Base (cuadrado), Pivote/Ghammaz (rombo), Cuarto de Tono (estrella) y grados regulares (círculo).",
            "Escuelas de Lutería (Damasco, El Cairo/Bagdad, Estambul): personaliza la madera de la tapa, el golpeador, la roseta y el clavijero en Mástil y Guías."
          ]
        }
      ]
    },
    "tuning-and-di": {
      "title": "Afinación, Afinador de 6 Órdenes y Modo Línea (DI)",
      "summary": "5 afinaciones clásicas, afinaciones personalizadas, diapasón A4, estrobo ±4¢ e interfaz de audio USB.",
      "sections": [
        {
          "heading": "Afinación con el Clavijero Interactivo (Banjak)",
          "paragraphs": [
            "Haz clic en cualquiera de las 6 clavijas del Banjak para escuchar el orden al aire mediante síntesis de modelado físico, calibrada al Diapasón Global A4 (415 a 446 Hz, con preajustes en 415, 432, 440 y 442 Hz).",
            "Además de las 5 afinaciones estándar (Árabe C-C, Siria/Egipcia, Turca/Bolahenk, Iraquí/Mounir Bashir y F-F), puedes guardar afinaciones personalizadas ilimitadas de 6 órdenes en Herramientas -> Afinaciones Guardadas."
          ],
          "bullets": [
            "3 modos de escucha en vivo (YIN 24-TET): Maqam 24-TET (verifica los cents_dev tradicionales), 24-TET Puro (pasos exactos de 50¢) y Afinador de 6 Órdenes.",
            "Estrobo ±4¢ y Estabilizador de Graves: suaviza las órdenes graves (< 115 Hz) mientras responde al instante en saltos melódicos.",
            "Calibración de Sala: mide el ruido ambiente y ajusta automáticamente la puerta de ruido (Noise Gate).",
            "Modo Línea (DI / USB): cambia de Mic a Línea (DI) al usar pastilla piezo o interfaz de audio para desactivar filtros de voz del navegador, aislar canales (Auto, Canal 1, Canal 2) y vigilar el medidor dBFS / CLIP."
          ]        },
        {
          "heading": "Precisión Fina (±4¢) y Estrobo Continuo",
          "paragraphs": [
            "La banda de Precisión Fina (±4¢) permanece siempre activa en la parte inferior del detector y funciona como un afinador estroboscópico óptico de alta sensibilidad para detectar microdesvíos.",
            "Si las barras se desplazan a la izquierda (♭ −), la nota está ligeramente baja; hacia la derecha (♯ +), está alta. Al entrar en la ventana de ±4 cents, la banda se bloquea en verde confirmando la afinación exacta."
          ],
          "bullets": [
            "Afinador Cromático + Guía de 6 Órdenes: en modo Afinador cualquier nota se lee cromáticamente en 24-TET mientras la barra de 6 órdenes sirve de guía y referencia sonora.",
            "Estabilizador de Graves (< 115 Hz): suaviza los bordones graves sin retrasar saltos melódicos rápidos.",
            "Uso en Cuartos de Tono: en Escala Activa, el bloqueo ±4¢ valida los desvíos microtonales tradicionales (cents_dev) de cada Maqam."
          ]
        }
      ]
    },
    "maqamat-modallab": {
      "title": "Maqamat, Ajnas, Sayr y Laboratorio Modal",
      "summary": "Formas ascendentes/descendentes, frases de Sayr, Radar de Modulación, Comparador Diff, Constructor Jins+Jins y 53-TET.",
      "sections": [
        {
          "heading": "Explorando Familias Modales e Intiqal",
          "paragraphs": [
            "El catálogo incluye 18 Maqamat clásicos, 9 Ajnas fundamentales, 15 escalas globales, 26 acordes en 24-TET y cadencias Qaflat. En el modo Maqam, alterna entre Ascendente y Descendente para ver alteraciones clásicas (como B- bajando a Bb en Rast descendente).",
            "La pestaña Radar de Modulación en el panel inferior mapea rutas tradicionales de modulación (Intiqal) desde el Ghammaz o grados pivote, con vista previa de audio antes de aplicar el cambio."
          ],
          "bullets": [
            "Frases de Sayr: escucha y lee fraseo melódico auténtico en la partitura 24-TET a través de etapas progresivas.",
            "Comparador Visual (Diff): en Herramientas -> Lab Modal, superpone dos Maqamat sobre la misma tónica (ej. Rast vs. Bayati o Kurd vs. Hijaz) para resaltar exactamente qué notas cambian.",
            "Constructor Jins + Jins: combina cualquier Jins inferior + pivote + Jins superior y guarda tu Maqam personalizado localmente o en un enlace compartible.",
            "Afinación 53-TET y Scala (.scl): alterna entre 24-TET Árabe, 53-TET Otomano (komas Arel-Ezgi-Uzdilek), Entonación Justa o importa archivos .scl propios."
          ]
        }
      ]
    },
    "rhythm-mixer-risha": {
      "title": "Ritmos (Iqa'at), Bordón, Mezclador de 4 Canales y Risha",
      "summary": "17 ciclos rítmicos humanizados, 4 escuelas acústicas (Damasco, El Cairo, Estambul y Bagdad), reverberación de sala procedural, Tap Tempo, Speed Trainer y técnica de púa.",
      "sections": [
        {
          "heading": "Motor Rítmico Humanizado y Mezcla Acústica",
          "paragraphs": [
            "Los 17 ciclos rítmicos (Maqsum, Baladi, Saidi, Malfuf, Ayyub, Sama'i Thaqil 10/8, Jurjina 10/8, Aqsaq 9/8, Chiftetelli, Wahda, Baião y más) funcionan con un planificador de reloj de audio de alta precisión y humanización sutil de micro-tiempo y dinámica para que el groove respire sin perder pulso.",
            "El panel de Ritmo y Audio alberga el Mezclador independiente de 4 canales — Oud, Bordón, Ritmo y Sala (reverberación procedural adaptada a los timbres Sirio seco y Egipcio cálido) — junto con Tap Tempo y A4 Global."
          ],
          "bullets": [
            "Dinámica de Risha: el modelado físico distingue los golpes hacia abajo (Sadda ↓, con más cuerpo) de los golpes hacia arriba (Radda ↑, más ligeros y brillantes).",
            "Cuenta previa y Speed Trainer: activa la cuenta audible en bucles de Dulab, Motivos o ejercicios de Risha, y enciende la aceleración progresiva automática de BPM.",
            "Tecla Esc (Panic): detiene de inmediato cualquier escala, acorde, ritmo, bordón o ejercicio activo."
          ]
        }
      ]
    },
    "studio-tools-export": {
      "title": "Herramientas del Estudio y Exportaciones",
      "summary": "Dulab/Sama'i, Grabador de Motivos, Constructor de Acordes, Entrenamiento Auditivo, Melógrafo y exportación DAW/partitura.",
      "sections": [
        {
          "heading": "Repertorio, Creación y Análisis Acústico",
          "paragraphs": [
            "Todos los módulos avanzados viven dentro de Herramientas (en la barra del escenario o en la barra móvil), manteniendo el mástil despejado sin renunciar a un estudio completo.",
            "En el Melógrafo (Gráfico de Afinación), pulsar Grabar Rayos-X activa automáticamente el micrófono o entrada DI si está apagada, trazando tu curva continua de cents y el mapa de calor del Taqsim."
          ],
          "bullets": [
            "Dulab, Sama'i y Motivos: repite secciones clásicas (Khana/Taslim) con velocidad variable o graba tus propias frases directamente sobre el mástil.",
            "Diccionario y Constructor de Acordes: explora 26 acordes 24-TET (incluyendo tríadas neutras y voicings por cuartas), construye acordes propios y encuentra Maqamat compatibles.",
            "Entrenamiento Auditivo: identifica terceras (b3 / 3- / 3), microtonos y Ajnas haciendo clic o respondiendo directamente en tu Oud real mediante YIN.",
            "Exportaciones Profesionales: láminas PNG 2× Retina y SVG, MIDI Microtonal 24-TET (.mid con Pitch Bend ±50¢), MusicXML 24-TET (.musicxml con <alter> ±0.5), Melógrafo CSV/JSON y Respaldo JSON completo."
          ]
        }
      ]
    },
    "teachers-classroom": {
      "title": "Guía de Estudios, Profesores y Flujo de Clase",
      "summary": "72 lecciones en 24 capítulos, Tutor Activo, Bloqueo de Afinación, Enlaces de Tarea e Informe PDF del alumno.",
      "sections": [
        {
          "heading": "Ruta Curricular y Flujo Profesor <-> Alumno",
          "paragraphs": [
            "La Guía de Estudios organiza 72 lecciones y 72 dossieres teóricos en 6 idiomas a lo largo de 24 capítulos (desde Fundamentos hasta Maestro y Mundo/Fusión). Cada lección ofrece 3 pestañas: Lección (dossier y configuración en un clic), Practicar (ejercicios de Risha, Escucha y Repite en 3 velocidades y Checkpoints YIN en vivo) y Mi Progreso (nivel de dominio, gráfico de evolución en cents, notas y respaldo).",
            "Activa el Bloqueo de Afinación Física en el encabezado de la lección cuando quieras aplicar escalas y ritmos de cualquier capítulo sin alterar la afinación actual de tu Oud real."
          ],
          "bullets": [
            "Crear Tarea (Profesor): desde el Menú (⋯), agrupa una lección, escala, ritmo, BPM objetivo y nota semanal en un único enlace que configura automáticamente el estudio del alumno.",
            "Informe de Estudio (PDF): en Mi Progreso, los estudiantes exportan un informe imprimible limpio con lecciones completadas, nivel de dominio, precisión en cents y anotaciones.",
            "Repaso Espaciado: la app sugiere automáticamente las lecciones listas para repasar según el tiempo transcurrido y la precisión registrada."
          ]
        }
      ]
    },
    "shortcuts-troubleshooting": {
      "title": "Atajos de Teclado y Solución de Problemas",
      "summary": "Atajos rápidos, consejos de audio en iOS/Bluetooth, permisos de micrófono, caché PWA y recuperación de respaldos.",
      "sections": [
        {
          "heading": "Atajos Esenciales y Diagnóstico Rápido",
          "paragraphs": [
            "La Paleta de Comandos (⌘K / Ctrl+K o /) te permite saltar directamente a cualquier Maqam, Jins, Acorde, Lección, término del Glosario o acción del Estudio sin soltar el teclado."
          ],
          "bullets": [
            "Atajos clave: ⌘K o / (Paleta de Comandos), ? (Guía de Atajos), F (Modo Inmersivo / Zen), Esc (Panic — silencia todo el audio y cierra ventanas).",
            "Sin sonido en iPhone / iPad: comprueba el interruptor lateral de silencio, pulsa Menú -> Reactivar Audio y evita cambiar rutas Bluetooth durante la reproducción.",
            "El micrófono no capta el Oud: verifica los permisos del navegador, ejecuta la Calibración de Sala y cambia de Mic a Línea (DI) cuando uses interfaz de audio.",
            "Caché PWA desactualizada: pulsa Actualizar ahora en el aviso de actualización o inspecciona Service Worker y almacenamiento en Menú -> Diagnóstico del Estudio.",
            "Protege tu progreso: descarga un Respaldo (.json) desde Guía de Estudios -> Mi Progreso antes de borrar datos del navegador o cambiar de dispositivo."
          ]
        }
      ]
    }
  },
  "fr": {
    "getting-started": {
      "title": "Premiers Pas (Bureau, iPhone & PWA)",
      "summary": "Tour de l'interface, Barre de Commandes, barre mobile et installation PWA 100% hors-ligne.",
      "sections": [
        {
          "heading": "Organisation Principale de l'Espace de Travail",
          "paragraphs": [
            "Oud Visualizer s'ouvre par défaut en Mode Libre (manche chromatique 24-TET cliquable) afin d'écouter immédiatement chaque note sans surcharge visuelle. Dès que vous choisissez un Maqam, Jins, Mode, Accord ou une Leçon, l'application bascule automatiquement en clarté Position.",
            "Au-dessus du manche se trouve la Barre de Commandes Unifiée structurée en quatre blocs : Accordage & Tonique (Qarar), Modalité (Maqamat, Ajnas, Gammes, Accords et Cadences), Manche & Repères, et Rythme & Audio."
          ],
          "bullets": [
            "Bureau : utilisez la Barre de Commandes supérieure, la barre de Clarté au-dessus du manche et le panneau inférieur (Guide du Mode, Radar de Modulation et Guide d'Études).",
            "Mobile (iPhone / Android) : utilisez la barre inférieure à 5 actions (Jouer, Bourdon, Accorder, Outils et Étude) et glissez les feuilles vers le bas pour les fermer.",
            "Installation PWA Hors-Ligne : sur Safari iOS appuyez sur Partager -> Sur l'écran d'accueil ; sur Chrome/Edge cliquez sur l'icône d'installation dans la barre d'adresse."
          ]
        }
      ]
    },
    "reading-neck-24tet": {
      "title": "Lire le Manche du Oud en 24-TET",
      "summary": "Hiérarchie visuelle en 3 niveaux, quarts de ton, positions I/II/III, pivots et formes daltonisme.",
      "sections": [
        {
          "heading": "Hiérarchie Visuelle et Quarts de Ton",
          "paragraphs": [
            "Chaque repère de note utilise une hiérarchie en 3 couches : Niveau 1 met en avant la Tonique (Qarar) avec un rayon plus grand ; Niveau 2 souligne le pivot dominant (Ghammaz) et les quarts de ton caractéristiques (comme E- ou B-) ; Niveau 3 affiche les autres degrés avec des anneaux épurés.",
            "Les quatre modes de Clarté au-dessus du manche basculent entre Libre (chromatique 24-TET), Position (région anatomique active avec notes fantômes), 1re Octave (0 à 12 quarts de ton) et Manche Entier."
          ],
          "bullets": [
            "Double-cliquez (ou Maj + clic) sur n'importe quelle note pour la définir comme nouvelle Tonique (Qarar) et tracer le parcours ancré d'une octave.",
            "Les positions I (1re), II (2e) et III (Table/Jawab) peuvent être isolées ou écoutées directement depuis les capsules au-dessus du manche.",
            "Mode Daltonisme (Menu -> Formes & Daltonisme) : distingue Tonique (carré), Pivot/Ghammaz (losange), Quart de ton (étoile) et degrés réguliers (cercle).",
            "Écoles de Lutherie (Damas, Le Caire/Bagdad, Istanbul) : personnalisez le bois de table, la plaque, la rosace et le chevillier dans Manche & Repères."
          ]
        }
      ]
    },
    "tuning-and-di": {
      "title": "Accordage, Accordeur 6 Chœurs & Mode Ligne (DI)",
      "summary": "5 accordages classiques, accordages personnalisés, diapason A4, stroboscope ±4¢ et interface audio USB.",
      "sections": [
        {
          "heading": "Accorder avec le Chevillier Interactif (Banjak)",
          "paragraphs": [
            "Cliquez sur l'une des 6 chevilles du Banjak pour entendre le chœur à vide par synthèse à modélisation physique, calibré sur le Diapason Global A4 (415 à 446 Hz, avec préréglages à 415, 432, 440 et 442 Hz).",
            "En plus des 5 accordages classiques (Arabe C-C, Syrien/Égyptien, Turc/Bolahenk, Irakien/Mounir Bashir et F-F), enregistrez autant d'accordages 6 chœurs personnalisés que vous voulez dans Outils -> Accordages Enregistrés."
          ],
          "bullets": [
            "3 modes d'écoute en direct (YIN 24-TET) : Maqam 24-TET (vérifie les cents_dev traditionnels), 24-TET Pur (pas exacts de 50¢) et Accordeur 6 Chœurs.",
            "Stroboscope ±4¢ et Stabilisateur de Graves : lisse les chœurs graves (< 115 Hz) tout en réagissant instantanément aux sauts mélodiques.",
            "Calibrage de Salle : mesure le bruit ambiant et règle automatiquement le seuil du Noise Gate.",
            "Mode Ligne (DI / USB) : passez de Micro à Ligne (DI) avec un capteur piézo ou une interface audio pour contourner le traitement vocal du navigateur, isoler les canaux (Auto, Canal 1, Canal 2) et surveiller le VU dBFS / CLIP."
          ]        },
        {
          "heading": "Précision Fine (±4¢) et Stroboscope Continu",
          "paragraphs": [
            "La bande de Précision Fine (±4¢) reste toujours active au bas du détecteur et agit comme un accordeur stroboscopique optique de haute sensibilité pour révéler les micro-écarts.",
            "Lorsque les bandes glissent à gauche (♭ −), la note est légèrement basse ; vers la droite (♯ +), elle est haute. Dans la fenêtre de ±4 cents, la bande se verrouille en vert pour confirmer une justesse exacte."
          ],
          "bullets": [
            "Accordeur Chromatique + Guide 6 Chœurs : en mode Accordeur, chaque note est lue chromatiquement en 24-TET tandis que la barre des 6 chœurs sert de repère et de note de référence.",
            "Stabilisateur des Graves (< 115 Hz) : lisse les bourdons graves sans ralentir les sauts mélodiques.",
            "Justesse des Quarts de Ton : en Gamme Active, le verrouillage ±4¢ valide les écarts microtonaux traditionnels (cents_dev) de chaque Maqam."
          ]
        }
      ]
    },
    "maqamat-modallab": {
      "title": "Maqamat, Ajnas, Sayr & Laboratoire Modal",
      "summary": "Formes ascendantes/descendantes, phrases de Sayr, Radar de Modulation, Comparateur Diff, Constructeur Jins+Jins et 53-TET.",
      "sections": [
        {
          "heading": "Explorer les Familles Modales et l'Intiqal",
          "paragraphs": [
            "Le catalogue réunit 18 Maqamat classiques, 9 Ajnas fondamentaux, 15 gammes du monde, 26 accords 24-TET et des cadences Qaflat. En mode Maqam, alternez Ascendant et Descendant pour observer les altérations classiques (comme B- devenant Bb en Rast descendant).",
            "L'onglet Radar de Modulation du panneau inférieur cartographie les routes traditionnelles de modulation (Intiqal) depuis le Ghammaz ou les degrés pivots, avec pré-écoute audio avant application."
          ],
          "bullets": [
            "Phrases de Sayr : écoutez et lisez un phrasé mélodique authentique sur la partition 24-TET par étapes progressives.",
            "Comparateur Visuel (Diff) : dans Outils -> Labo Modal, superposez deux Maqamat sur la même tonique (ex. Rast vs. Bayati ou Kurd vs. Hijaz) pour voir les différences exactes.",
            "Constructeur Jins + Jins : combinez n'importe quel Jins inférieur + pivot + Jins supérieur et sauvegardez votre Maqam localement ou par lien partageable.",
            "Intonation 53-TET & Scala (.scl) : basculez entre 24-TET Arabe, 53-TET Ottoman (komas Arel-Ezgi-Uzdilek), Intonation Juste ou importez vos fichiers .scl."
          ]
        }
      ]
    },
    "rhythm-mixer-risha": {
      "title": "Rythmes (Iqa'at), Bourdon, Mixeur 4 Canaux & Risha",
      "summary": "17 cycles rythmiques humanisés, 4 écoles acoustiques (Damas, Le Caire, Istanbul et Bagdad), réverbération de salle procédurale, Tap Tempo, Speed Trainer et technique du plectre.",
      "sections": [
        {
          "heading": "Moteur Rythmique Humanisé et Mixage Acoustique",
          "paragraphs": [
            "Les 17 cycles rythmiques (Maqsum, Baladi, Saidi, Malfuf, Ayyub, Sama'i Thaqil 10/8, Jurjina 10/8, Aqsaq 9/8, Chiftetelli, Wahda, Baião, etc.) tournent sur un séquenceur d'horloge audio avec micro-timing et vélocité subtilement humanisés pour un groove vivant sans dérive.",
            "Le panneau Rythme & Audio héberge le Mixeur indépendant 4 canaux — Oud, Bourdon, Rythme et Salle (réverbération procédurale adaptée aux profils Syrien sec et Égyptien chaud) — avec Tap Tempo et Diapason A4."
          ],
          "bullets": [
            "Dynamique de Risha : la modélisation physique distingue les coups vers le bas (Sadda ↓, plus amples) des coups vers le haut (Radda ↑, plus légers et brillants).",
            "Décompte & Speed Trainer : activez un décompte audible sur les boucles Dulab, Motifs ou exercices de Risha, ainsi que l'accélération automatique du BPM.",
            "Touche Esc (Panic) : coupe instantanément toute gamme, accord, rythme, bourdon ou exercice en cours."
          ]
        }
      ]
    },
    "studio-tools-export": {
      "title": "Outils du Studio & Exports",
      "summary": "Dulab/Sama'i, Enregistreur de Motifs, Constructeur d'Accords, Entraînement Auditif, Mélographe et exports DAW/partition.",
      "sections": [
        {
          "heading": "Répertoire, Création et Analyse Acoustique",
          "paragraphs": [
            "Tous les modules avancés sont regroupés dans Outils (barre supérieure ou barre mobile), gardant le manche dégagé tout en offrant un studio complet.",
            "Dans le Mélographe, cliquer sur Enreg. Rayons-X active automatiquement le micro ou l'entrée DI si besoin, traçant votre courbe continue en cents et la carte de chaleur du Taqsim."
          ],
          "bullets": [
            "Dulab, Sama'i & Motifs : bouclez les sections classiques (Khana/Taslim) à vitesse variable ou enregistrez vos propres motifs directement sur le manche.",
            "Dictionnaire & Constructeur d'Accords : explorez 26 accords 24-TET (triades neutres et voicings par quartes inclus), créez vos formes et trouvez les Maqamat compatibles.",
            "Entraînement Auditif : reconnaissez tierces (b3 / 3- / 3), microtons et Ajnas au clic ou en répondant directement sur votre vrai Oud via YIN.",
            "Exports Professionnels : planches PNG 2× Retina et SVG, MIDI Microtonal 24-TET (.mid avec Pitch Bend ±50¢), MusicXML 24-TET (.musicxml avec <alter> ±0.5), Mélographe CSV/JSON et Sauvegarde JSON complète."
          ]
        }
      ]
    },
    "teachers-classroom": {
      "title": "Guide d'Études, Professeurs & Cours",
      "summary": "72 leçons en 24 chapitres, Coach Actif, Verrou d'Accordage, Liens de Devoir et Rapport PDF de l'élève.",
      "sections": [
        {
          "heading": "Parcours Pédagogique et Flux Professeur <-> Élève",
          "paragraphs": [
            "Le Guide d'Études rassemble 72 leçons et 72 dossiers théoriques en 6 langues sur 24 chapitres (des Fondations jusqu'au niveau Maître et Monde/Fusion). Chaque leçon offre 3 onglets : Leçon (dossier et préréglage en 1 clic), Pratiquer (exercices Risha, Écouter & Répéter à 3 vitesses et Checkpoints YIN en direct) et Ma Progression (niveau, courbe d'intonation en cents, notes et sauvegarde).",
            "Activez le Verrou d'Accordage Physique dans l'en-tête de la leçon pour appliquer modes et rythmes sans modifier l'accordage réel de votre Oud."
          ],
          "bullets": [
            "Créer un Devoir (Professeur) : depuis le Menu (⋯), regroupez leçon, mode, rythme, BPM cible et note hebdomadaire en un lien unique qui configure automatiquement le studio de l'élève.",
            "Rapport d'Étude (PDF) : depuis Ma Progression, l'élève exporte un rapport imprimable clair résumant leçons terminées, maîtrise, précision en cents et notes.",
            "Révision Espacée : l'application met en avant les leçons prêtes à être révisées selon le temps écoulé et la précision enregistrée."
          ]
        }
      ]
    },
    "shortcuts-troubleshooting": {
      "title": "Raccourcis Clavier & Dépannage",
      "summary": "Commandes rapides, conseils audio iOS/Bluetooth, autorisations micro, cache PWA et restauration de sauvegarde.",
      "sections": [
        {
          "heading": "Raccourcis Essentiels et Dépannage Rapide",
          "paragraphs": [
            "La Palette de Commandes (⌘K / Ctrl+K ou /) permet d'accéder directement à n'importe quel Maqam, Jins, Accord, Leçon, terme du Glossaire ou action du Studio sans quitter le clavier."
          ],
          "bullets": [
            "Raccourcis clés : ⌘K ou / (Palette de Commandes), ? (Guide des Raccourcis), F (Mode Immersif / Zen), Esc (Panic — coupe tout l'audio et ferme les fenêtres).",
            "Pas de son sur iPhone / iPad : vérifiez l'interrupteur silencieux matériel, touchez Menu -> Réactiver l'Audio et évitez de changer de sortie Bluetooth en cours de lecture.",
            "Le micro ne capte pas le Oud : vérifiez les autorisations navigateur, lancez le Calibrage de Salle et passez de Micro à Ligne (DI) avec une interface audio.",
            "Cache PWA bloqué : cliquez sur Actualiser maintenant à l'apparition de la bannière ou inspectez Service Worker et stockage dans Menu -> Diagnostic du Studio.",
            "Protégez votre progression : téléchargez une Sauvegarde (.json) depuis Guide d'Études -> Ma Progression avant d'effacer le navigateur ou de changer d'appareil."
          ]
        }
      ]
    }
  },
  "ar": {
    "getting-started": {
      "title": "البداية السريعة (الحاسوب، الآيفون و PWA)",
      "summary": "جولة في الواجهة، شريط الأوامر، الشريط السفلي للهاتف والتثبيت للعمل دون إنترنت 100%.",
      "sections": [
        {
          "heading": "تخطيط مساحة العمل الرئيسية",
          "paragraphs": [
            "يفتح Oud Visualizer افتراضياً في الوضع الحر (زند كروماتي 24-TET قابل للعزف فوراً) للاستماع لأي نغمة دون ازدحام بصري. وبمجرد اختيار مقام أو جنس أو سلم أو تآلف أو درس، ينتقل التطبيق تلقائياً إلى وضوح الوضعية.",
            "فوق الزند يقع شريط الأوامر الموحد مقسماً إلى أربع بطاقات: الدوزان والقرار، المقام والنمط (المقامات والأجناس والسلالم والتآلفات والقفلات)، الزند والأدلة، والإيقاع والصوت."
          ],
          "bullets": [
            "الحاسوب: استخدم شريط الأوامر العلوي، وشريط الوضوح فوق الزند، واللوحة السفلية (دليل المقام، رادار التحويلات، ودليل الدراسة).",
            "الهاتف (iPhone / Android): استخدم الشريط السفلي ذي الأزرار الخمسة (عزف، قرار، موالف، أدوات، دراسة) واسحب اللوحات للأسفل لإغلاقها.",
            "التثبيت للعمل دون إنترنت (PWA): في Safari على iOS اضغط مشاركة -> إضافة إلى الشاشة الرئيسية؛ وفي Chrome/Edge انقر أيقونة التثبيت في شريط العنوان."
          ]
        }
      ]
    },
    "reading-neck-24tet": {
      "title": "قراءة زند العود بنظام 24-TET",
      "summary": "التدرج البصري ثلاثي الطبقات، أرباع التون، الوضعيات I/II/III، النقاط المحورية وأشكال عمى الألوان.",
      "sections": [
        {
          "heading": "التدرج البصري وأرباع التون",
          "paragraphs": [
            "تتبع كل علامة نغمة على الزند تدرجاً بصرياً من 3 طبقات: الطبقة الأولى تبرز درجة القرار بنصف قطر أكبر؛ الطبقة الثانية تميّز الغماز وأرباع التون المميزة (مثل E- و B-)؛ والطبقة الثالثة تعرض بقية درجات المقام بحلقات واضحة.",
            "تبدّل أوضاع الوضوح الأربعة فوق الزند بين الوضع الحر (كروماتيك 24-TET)، والوضعية (المنطقة التشريحية النشطة مع نغمات إرشادية شبحية)، والأوكتاف الأول (0 إلى 12 ربع تون)، والزند الكامل."
          ],
          "bullets": [
            "انقر نقرتين (أو Shift + نقر) على أي نغمة لتعيينها كقرار جديد ورسم مسار أوكتاف واحد واضح.",
            "يمكن عزل الوضعيات I (الأولى) و II (الثانية) و III (الصدر/الجواب) أو الاستماع إليها مباشرة من البطاقات فوق الزند.",
            "وضع عمى الألوان (القائمة -> أشكال عمى الألوان): يميّز القرار (مربع)، والغماز (معيّن)، وربع التون (نجمة)، والدرجات العادية (دائرة).",
            "مدارس صناعة العود (دمشق، القاهرة/بغداد، إسطنبول): خصّص خشب الوجه والرقمة والشمسية والبنجق من لوحة الزند والأدلة."
          ]
        }
      ]
    },
    "tuning-and-di": {
      "title": "الدوزان، موالف 6 أوتار ووضع الخط المباشر (DI)",
      "summary": "5 دوزانات كلاسيكية، دوزانات مخصصة، التردد المرجعي A4، مؤشر ±4¢ وواجهة الصوت USB.",
      "sections": [
        {
          "heading": "الدوزان عبر البنجق التفاعلي",
          "paragraphs": [
            "انقر على أي مفتاح من مفاتيح البنجق الستة للاستماع للوتر المطلق بتقنية النمذجة الفيزيائية، معايرًا وفق التردد المرجعي العالمي A4 (من 415 إلى 446 هرتز، مع اختيارات سريعة 415 و 432 و 440 و 442 هرتز).",
            "إلى جانب الدوزانات الخمسة القياسية (العربي C-C، السوري/المصري، التركي، العراقي/منير بشير و F-F)، يمكنك حفظ دوزانات مخصصة غير محدودة لستة أوتار في الأدوات -> الدوزانات المحفوظة."
          ],
          "bullets": [
            "3 أوضاع استماع مباشر (YIN 24-TET): مقام 24-TET (يتحقق من الانحرافات التقليدية)، و 24-TET نقي (خطوات 50¢ دقيقة)، وموالف 6 أوتار.",
            "مؤشر الدقة ±4¢ ومثبّت القرار: يهدّئ قراءة الأوتار الغليظة (< 115 Hz) مع استجابة فورية للقفزات اللحنية.",
            "معايرة الغرفة: تقيس ضوضاء المكان وتضبط بوابة الضوضاء (Noise Gate) تلقائياً.",
            "وضع الخط المباشر (DI / USB): بدّل من الميكروفون إلى الخط عند استخدام لاقط بيزو أو كارت صوت لتجاوز معالجة الصوت بالمتصفح وعزل القنوات ومراقبة مستوى dBFS / CLIP."
          ]        },
        {
          "heading": "الدقة الفائقة (±4¢) والستروبوسكوب الدائم",
          "paragraphs": [
            "يبقى شريط الدقة الفائقة (±4¢) مفعّلاً دائماً أسفل الموالف ويعمل كموالف ستروبوسكوبي بصري عالي الحساسية لكشف الانحرافات الصوتية الدقيقة.",
            "عندما تتحرك الخطوط يساراً (♭ −) تكون النغمة منخفضة قليلاً، وعندما تتحرك يميناً (♯ +) تكون مرتفعة. وعند الدخول ضمن نطاق ±4 سنت يثبت الشريط بالأخضر تأكيداً لضبط النغمة بدقة."
          ],
          "bullets": [
            "موالف كروماتيكي + دليل 6 أوتار: في وضع الموالف تُقرأ أي نغمة كروماتيكياً بنظام 24-TET بينما يضيء شريط الأوتار الستة كدليل ومرجع صوتي.",
            "مثبّت القرارات (< 115 Hz): يقلل التذبذب في الأوتار الغليظة دون إبطاء القفزات اللحنية.",
            "دقة أرباع التون: في وضع المقام النشط يتحقق قفل ±4¢ من الانحرافات الميكروتونية التقليدية لكل مقام."
          ]
        }
      ]
    },
    "maqamat-modallab": {
      "title": "المقامات، الأجناس، السير ومختبر المقامات",
      "summary": "الصعود والهبوط، جمل السير، رادار التحويلات، المقارن البصري، منشئ جنس+جنس ونظام 53-TET.",
      "sections": [
        {
          "heading": "استكشاف العائلات المقامية والانتقال",
          "paragraphs": [
            "يضم الدليل 18 مقاماً كلاسيكياً و 9 أجناس أساسية و 15 سلماً عالمياً و 26 تآلفاً بنظام 24-TET وقفلات تقليدية. في وضع المقام، بدّل بين الصعود والهبوط لرؤية التحويلات الكلاسيكية (مثل تحول B- إلى Bb في هبوط الراست).",
            "يرسم تبويب رادار التحويلات في اللوحة السفلية مسارات الانتقال المقامي التقليدي من الغماز أو الدرجات المحورية، مع معاينة صوتية قبل تطبيق التحويل."
          ],
          "bullets": [
            "جمل السير (Sayr): استمع واقرأ جمل السير الأصيلة على النوتة 24-TET عبر مراحل تدريجية.",
            "المقارن البصري (Diff): داخل الأدوات -> مختبر المقامات، قارن مقامين على نفس القرار (مثل راست ضد بياتي أو كرد ضد حجاز) لإبراز الفروق الدقيقة.",
            "منشئ جنس + جنس: ادمج أي جنس سفلي + غماز + جنس علوي واحفظ مقامك المخصص محلياً أو عبر رابط قابل للمشاركة.",
            "دوزان 53-TET وملفات Scala (.scl): بدّل بين 24-TET العربي و 53-TET العثماني (الكومات) أو استورد ملفات .scl الخاصة بك."
          ]
        }
      ]
    },
    "rhythm-mixer-risha": {
      "title": "الإيقاعات، القرار، المازج رباعي القنوات والريشة",
      "summary": "17 دورة إيقاعية بإحساس بشري و4 مدارس صوتية (دمشق والقاهرة وإسطنبول وبغداد)، صدى قاعة ديناميكي، Tap Tempo، مسرّع التمرين وتقنية الريشة.",
      "sections": [
        {
          "heading": "محرك الإيقاع البشري والمزج الصوتي",
          "paragraphs": [
            "تعمل الدورات الإيقاعية الـ 17 (مقسوم، بلدي، صعيدي، ملفوف، أيوب، سماعي ثقيل 10/8، جرجينة 10/8، أقصاق 9/8، شفتتلي، وحدة وغيرها) بمحرك توقيت صوتي دقيق مع تباين زمني وديناميكي لطيف يمنح الإيقاع روحاً طبيعية دون انحراف.",
            "تضم لوحة الإيقاع والصوت المازج المستقل بأربع قنوات — العود، القرار، الإيقاع والقاعة (صدى متكيف مع النبرة السورية الجافة والمصرية الدافئة) — إلى جانب Tap Tempo وتردد A4."
          ],
          "bullets": [
            "ديناميكية الريشة: تميّز النمذجة الفيزيائية بين الصدّة لأسفل (↓، أعمق وأغنى) والردّة لأعلى (↑، أخف وأوضح).",
            "العدّ التمهيدي ومسرّع التدريب (Speed Trainer): فعّل العد المسموع قبل بدء الدواليب أو الجمل أو تمارين الريشة، مع تسريع تدريجي تلقائي للسرعة.",
            "مفتاح Esc (إيقاف فوري): يسكت فوراً أي مقام أو تآلف أو إيقاع أو قرار أو تمرين نشط."
          ]
        }
      ]
    },
    "studio-tools-export": {
      "title": "أدوات الاستوديو والتصدير الاحترافي",
      "summary": "دولاب/سماعي، مسجل الجمل، منشئ التآلفات، تدريب الأذن، الميلوغراف وتصدير DAW والنوتة.",
      "sections": [
        {
          "heading": "الريبرتوار والتأليف والتحليل الصوتي",
          "paragraphs": [
            "تتجمع كل الأدوات المتقدمة داخل قائمة الأدوات (في شريط الزند أو الشريط السفلي للهاتف)، مما يحافظ على نقاء المساحة الرئيسية مع إمكانيات استوديو كاملة.",
            "في الميلوغراف (منحنى الدوزان)، يؤدي النقر على تسجيل المسح إلى تشغيل الميكروفون أو مدخل الخط تلقائياً، راسماً منحنى السنت المباشر وخريطة دقة التقاسيم."
          ],
          "bullets": [
            "دولاب، سماعي وجمل: كرّر الأقسام الكلاسيكية (الخانة/التسليم) بسرعة متغيرة أو سجّل جملك الخاصة مباشرة على الزند.",
            "معجم ومنشئ التآلفات: استكشف 26 تآلفاً بنظام 24-TET (بما فيها الثلاثيات المحايدة)، وركّب تآلفاتك وطابقها مع المقامات المتوافقة.",
            "تدريب الأذن: تعرّف على الثالثات (b3 / 3- / 3) وأرباع التون والأجناس بالنقر أو بالعزف مباشرة على عودك الحقيقي عبر YIN.",
            "التصدير الاحترافي: لوحات PNG 2× و SVG، وملفات MIDI 24-TET (مع Pitch Bend ±50¢)، و MusicXML 24-TET، وتقارير الميلوغراف CSV/JSON والنسخ الاحتياطي JSON."
          ]
        }
      ]
    },
    "teachers-classroom": {
      "title": "دليل الدراسة، المعلمون وسير الدروس",
      "summary": "72 درساً في 24 فصلاً، المدرب النشط، قفل الدوزان، روابط الواجبات وتقرير PDF للطالب.",
      "sections": [
        {
          "heading": "المسار التعليمي والتواصل بين المعلم والطالب",
          "paragraphs": [
            "ينظّم دليل الدراسة 72 درساً و 72 ملفاً نظرياً بـ 6 لغات عبر 24 فصلاً (من الأساسيات حتى الاحتراف وموسيقى العالم). ويضم كل درس 3 تبويبات: الدرس (الملف النظري والتطبيق بنقرة واحدة)، التدريب (تمارين الريشة، استمع وكرّر بـ 3 سرعات، وفحص YIN المباشر) وتقدّمي (مستوى الإتقان، رسم تطور الدقة بالسنت، الملاحظات والنسخ الاحتياطي).",
            "فعّل قفل الدوزان الفيزيائي في رأس الدرس لتطبيق المقامات والإيقاعات من أي فصل دون تغيير دوزان عودك الفعلي."
          ],
          "bullets": [
            "إنشاء واجب (للمعلم): من القائمة (⋯)، اجمع الدرس والمقام والإيقاع والسرعة المستهدفة وملاحظة الأسبوع في رابط واحد يضبط مساحة الطالب تلقائياً.",
            "تقرير الدراسة (PDF): من تبويب تقدّمي، يصدّر الطالب تقريراً قابلاً للطباعة يوضح الدروس المنجزة ومستوى الإتقان ودقة الدوزان والملاحظات.",
            "المراجعة المتباعدة: يعرض التطبيق تلقائياً الدروس المستحقة للمراجعة بناءً على الوقت المنقضي ودقة العزف."
          ]
        }
      ]
    },
    "shortcuts-troubleshooting": {
      "title": "اختصارات لوحة المفاتيح وحل المشكلات",
      "summary": "الأوامر السريعة، نصائح صوت iOS/Bluetooth، أذونات الميكروفون، ذاكرة PWA واستعادة النسخ الاحتياطي.",
      "sections": [
        {
          "heading": "الاختصارات الأساسية والتشخيص السريع",
          "paragraphs": [
            "تتيح لوحة الأوامر السريعة (⌘K / Ctrl+K أو /) الانتقال فوراً إلى أي مقام أو جنس أو تآلف أو درس أو مصطلح في المعجم أو أمر في الاستوديو دون ترك لوحة المفاتيح."
          ],
          "bullets": [
            "الاختصارات الأساسية: ⌘K أو / (لوحة الأوامر)، ? (دليل الاختصارات)، F (وضع التركيز الكامل)، Esc (إيقاف كل الأصوات وإغلاق النوافذ).",
            "لا يوجد صوت على iPhone / iPad: تحقق من زر الصامت الجانبي، واضغط القائمة -> إعادة تفعيل الصوت، وتجنّب تبديل سماعات Bluetooth أثناء العزف.",
            "الميكروفون لا يلتقط صوت العود: تأكد من أذونات المتصفح، وشغّل معايرة الغرفة، وبدّل إلى وضع الخط (DI) عند التوصيل بواجهة صوت.",
            "ذاكرة PWA قديمة: انقر تحديث الآن عند ظهور إشعار التحديث، أو افحص Service Worker والتخزين في القائمة -> تشخيص الاستوديو.",
            "حماية التقدم: نزّل نسخة احتياطية (.json) من دليل الدراسة -> تقدّمي قبل مسح بيانات المتصفح أو الانتقال لجهاز آخر."
          ]
        }
      ]
    }
  },
  "tr": {
    "getting-started": {
      "title": "Başlarken (Masaüstü, iPhone ve PWA)",
      "summary": "Arayüz turu, Komut Çubuğu, mobil alt çubuk ve %100 çevrimdışı PWA kurulumu.",
      "sections": [
        {
          "heading": "Ana Çalışma Alanı Düzeni",
          "paragraphs": [
            "Oud Visualizer varsayılan olarak Serbest Modda (tıklanabilir 24-TET kromatik klavye) açılır; böylece görsel kalabalık olmadan notaları hemen dinleyebilirsiniz. Bir Makam, Çeşni, Dizi, Akor veya Çalışma Dersi seçtiğiniz anda uygulama otomatik olarak Pozisyon netliğine geçer.",
            "Klavyenin üstünde dört panelden oluşan Birleşik Komut Çubuğu yer alır: Akort ve Karar Perdesi, Makam/Mod (Makamlar, Çeşniler, Diziler, Akorlar ve Kadanslar), Klavye ve Kılavuzlar ile Usul ve Ses."
          ],
          "bullets": [
            "Masaüstü: üst Komut Çubuğunu, klavye üstündeki Netlik çubuğunu ve alt paneli (Makam Rehberi, Geçki Radarı ve Çalışma Rehberi) kullanın.",
            "Mobil (iPhone / Android): alttaki 5 eylemli çubuğu (Çal, Dem, Akort, Araçlar, Çalışma) kullanın ve açılan pencereleri aşağı kaydırarak kapatın.",
            "Çevrimdışı PWA Kurulumu: iOS Safari'de Paylaş -> Ana Ekrana Ekle'ye dokunun; Chrome/Edge'de adres çubuğundaki yükle simgesine tıklayın."
          ]
        }
      ]
    },
    "reading-neck-24tet": {
      "title": "24-TET Ud Klavyesini Okuma",
      "summary": "3 katmanlı görsel hiyerarşi, çeyrek sesler, I/II/III pozisyonları, pivot işaretleri ve renk körlüğü şekilleri.",
      "sections": [
        {
          "heading": "Görsel Hiyerarşi ve Çeyrek Sesler",
          "paragraphs": [
            "Klavyedeki her nota işareti 3 katmanlı bir hiyerarşi izler: 1. Katman Karar perdesini daha büyük yarıçapla vurgular; 2. Katman Güçlü perdeyi (Gammaz) ve karakteristik çeyrek sesleri (E- veya B- gibi) öne çıkarır; 3. Katman diğer dizi derecelerini temiz halkalarla gösterir.",
            "Klavye üstündeki dört Netlik modu; Serbest (kromatik 24-TET), Pozisyon (hayalet referans notalı aktif anatomik bölge), 1. Oktav (0–12 çeyrek ses) ve Tüm Klavye arasında geçiş yapar."
          ],
          "bullets": [
            "Herhangi bir notaya çift tıklayarak (veya Shift + tıklama) onu yeni Karar perdesi yapın ve 1 oktavlık net yolu görün.",
            "I (1. Pozisyon), II (2. Pozisyon) ve III (Göğüs/Tiz) bölgeleri klavye üstündeki kapsüllerden yalıtılabilir veya dinlenebilir.",
            "Renk Körlüğü Modu (Menü -> Renk Körlüğü Şekilleri): Karar (kare), Güçlü/Gammaz (baklava), Çeyrek Ses (yıldız) ve diğer dereceleri (daire) ayırır.",
            "Luthier Okulları (Şam, Kahire/Bağdat, İstanbul): Klavye ve Kılavuzlar bölümünden göğüs ağacı, mızraplık, kafes ve burgu kutusu tasarımını seçin."
          ]
        }
      ]
    },
    "tuning-and-di": {
      "title": "Akort, 6 Telli Akort Cihazı ve Hat Girişi (DI)",
      "summary": "5 klasik akort, özel akortlar, küresel A4 frekansı, ±4¢ stroboskop ve USB ses kartı kurulumu.",
      "sections": [
        {
          "heading": "Etkileşimli Burgu Kutusu (Banjak) ile Akort",
          "paragraphs": [
            "Fiziksel modelleme senteziyle açık teli duymak için burgu kutusundaki 6 burgudan herhangi birine tıklayın; tüm sesler Küresel A4 referansına (415–446 Hz; 415, 432, 440 ve 442 Hz hazır ayarlarıyla) kalibredir.",
            "5 standart akorda (Arap C-C, Suriye/Mısır, Türk/Bolahenk, Irak/Münir Beşir ve F-F) ek olarak Araçlar -> Kayıtlı Akortlar bölümünde sınırsız sayıda özel 6 telli akort saklayabilirsiniz."
          ],
          "bullets": [
            "3 canlı dinleme modu (YIN 24-TET): Makam 24-TET (geleneksel sent sapmalarını denetler), Saf 24-TET (tam 50¢ adımlar) ve 6 Telli Akort.",
            "±4¢ Stroboskop ve Pes Dengeleyici: melodik atlamalarda anında tepki verirken pes telleri (< 115 Hz) pürüzsüzleştirir.",
            "Oda Kalibrasyonu: ortam gürültüsünü ölçer ve Gürültü Kapısını (Noise Gate) otomatik ayarlar.",
            "Hat Girişi (DI / USB) Modu: piezo manyetik veya ses kartı kullanırken tarayıcı ses filtrelerini devre dışı bırakmak, kanalları ayırmak ve dBFS VU / CLIP izlemek için Mic'ten Hat (DI) moduna geçin."
          ]        },
        {
          "heading": "Hassas Ayar (±4¢) ve Sürekli Stroboskop",
          "paragraphs": [
            "Hassas Ayar (±4¢) şeridi akort çubuğunun altında her zaman aktiftir ve en ince perde sapmalarını gösteren yüksek hassasiyetli bir optik stroboskop gibi çalışır.",
            "Şeritler sola kayıyorsa (♭ −) ses hafif pesttir; sağa kayıyorsa (♯ +) hafif tizdir. ±4 sent aralığına girdiğinizde şerit yeşile kilitlenerek tam entonasyonu onaylar."
          ],
          "bullets": [
            "Kromatik Akort + 6 Tel Rehberi: Akort modunda her nota 24-TET kromatik olarak okunur; 6 tel şeridi ise eşleşen açık teli vurgular ve referans sesi sunar.",
            "Bas Dengeleyici (< 115 Hz): kalın bas tellerindeki dalgalanmayı yumuşatır, melodik sıçramalarda gecikme yaratmaz.",
            "Çeyrek Ses Entonasyonu: Aktif Makam modunda ±4¢ kilidi her makamın geleneksel mikrotonal sapmalarını doğrular."
          ]
        }
      ]
    },
    "maqamat-modallab": {
      "title": "Makamlar, Çeşniler, Seyir ve Makam Laboratuvarı",
      "summary": "Çıkıcı/inici biçimler, Seyir cümleleri, Geçki Radarı, Diff karşılaştırıcı, Çeşni+Çeşni kurucu ve 53-TET.",
      "sections": [
        {
          "heading": "Makam Ailelerini ve Geçkileri Keşfetmek",
          "paragraphs": [
            "Katalogda 18 klasik Makam, 9 temel Çeşni, 15 dünya dizisi, 24-TET sisteminde 26 akor ve Kafla kadansları yer alır. Makam modunda Çıkıcı ve İnisi arasında geçiş yaparak klasik perde değişimlerini (örneğin Rast inişinde B-'nin Bb'ye dönüşmesini) görebilirsiniz.",
            "Alt paneldeki Geçki Radarı sekmesi, Güçlü veya pivot perdelerden geleneksel geçki yollarını sesli ön izlemeyle haritalar."
          ],
          "bullets": [
            "Seyir Cümleleri: aşamalı cümlelerle 24-TET portrede otantik melodik seyri dinleyin ve okuyun.",
            "Görsel Karşılaştırıcı (Diff): Araçlar -> Makam Laboratuvarı içinde aynı kararda iki makamı (ör. Rast vs. Bayati veya Kürdi vs. Hicaz) üst üste bindirip farkları görün.",
            "Çeşni + Çeşni Oluşturucu: herhangi bir alt çeşni + güçlü + üst çeşniyi birleştirip özel makamınızı yerel olarak veya paylaşılabilir bağlantıyla kaydedin.",
            "53-TET ve Scala (.scl) Akortları: 24-TET Arap, 53-TET Osmanlı (Arel-Ezgi-Uzdilek komaları), Doğal Entonasyon arasında geçiş yapın veya kendi .scl dosyalarınızı yükleyin."
          ]
        }
      ]
    },
    "rhythm-mixer-risha": {
      "title": "Usuller (Iqa'at), Dem, 4 Kanallı Mikser ve Mızrap",
      "summary": "17 insanlaştırılmış usul döngüsü ve 4 akustik ekol (Şam, Kahire, İstanbul ve Bağdat), prosedürel oda yankısı, Tap Tempo, Hız Eğitmeni ve mızrap tekniği.",
      "sections": [
        {
          "heading": "İnsanlaştırılmış Usul Motoru ve Akustik Miksaj",
          "paragraphs": [
            "17 usul döngüsünün tamamı (Maksum, Baladi, Saidi, Melfuf, Eyyub, Ağır Semai 10/8, Curcuna 10/8, Aksak 9/8, Çiftetelli, Vahde ve daha fazlası), tempodan sapmadan doğal bir nefes veren ince mikro-zamanlama ve dinamik insanlaştırmayla çalışır.",
            "Usul ve Ses paneli; bağımsız 4 kanallı Mikseri — Ud, Dem, Usul ve Oda (kuru Suriye ve sıcak Mısır tınılarına uyumlu prosedürel yankı) — Tap Tempo ve Küresel A4 ile birlikte barındırır."
          ],
          "bullets": [
            "Rişa (Mızrap) Dinamikleri: fiziksel modelleme üstten vuruşları (Sadda ↓, daha dolgun) alttan vuruşlardan (Radda ↑, daha parlak ve hafif) ayırır.",
            "Ön Sayım ve Speed Trainer: Dolap, Motif veya Mızrap egzersizlerinde sesli ön sayımı ve otomatik kademeli BPM hızlandırmasını açın.",
            "Esc Tuşu (Panic): çalan tüm dizi, akor, usul, dem veya egzersizleri anında durdurur."
          ]
        }
      ]
    },
    "studio-tools-export": {
      "title": "Stüdyo Araçları ve Dışa Aktarmalar",
      "summary": "Dolap/Semai, Motif Kaydedici, Akor Oluşturucu, Kulak Eğitimi, Melograf ve DAW/nota dışa aktarma.",
      "sections": [
        {
          "heading": "Repertuvar, Üretim ve Akustik Analiz",
          "paragraphs": [
            "Tüm gelişmiş modüller Araçlar menüsünde (sahne çubuğu veya mobil alt çubuk) yer alır; böylece ana sahne sade kalırken tam stüdyo gücü elinizin altında olur.",
            "Melografta Röntgen Kaydet'e tıkladığınızda mikrofon/DI kapalıysa otomatik açılır; sürekli sent eğrinizi ve taksim ısı haritanızı çizer."
          ],
          "bullets": [
            "Dolap, Semai ve Motifler: klasik bölümleri (Hane/Teslim) değişken hızda döngüye alın veya klavyede doğrudan kendi cümlelerinizi kaydedin.",
            "Akor Sözlüğü ve Oluşturucu: 26 adet 24-TET akorunu (nötr üçlüler dahil) inceleyin, özel biçimler kurun ve uyumlu makamları bulun.",
            "Kulak Eğitimi: üçlüleri (b3 / 3- / 3), mikrotonları ve çeşnileri tıklayarak veya gerçek udunuzda YIN ile çalarak tanıyın.",
            "Profesyonel Dışa Aktarma: 2× Retina PNG ve SVG kartları, 24-TET Mikrotonal MIDI (.mid, ±50¢ Pitch Bend), 24-TET MusicXML (.musicxml, ±0.5 <alter>), Melograf CSV/JSON ve tam JSON Yedeği."
          ]
        }
      ]
    },
    "teachers-classroom": {
      "title": "Çalışma Rehberi, Öğretmenler ve Ders Akışı",
      "summary": "24 bölümde 72 ders, Aktif Koç, Akort Kilidi, Ödev Bağlantıları ve Öğrenci PDF Raporu.",
      "sections": [
        {
          "heading": "Müfredat Yolu ve Öğretmen <-> Öğrenci Akışı",
          "paragraphs": [
            "Çalışma Rehberi 24 bölümde 6 dilde 72 ders ve 72 teori dosyasını düzenler (Temelden Ustalığa ve Dünya/Füzyon). Her derste 3 sekme bulunur: Ders (dosya ve tek tık ön ayar), Pratik (Rişa egzersizleri, 3 hızlı Dinle ve Tekrarla, canlı YIN Kontrol Noktaları) ve İlerlemem (ustalık düzeyi, sent gelişim grafiği, notlar ve yedekleme).",
            "Gerçek udunuzun mevcut akordunu değiştirmeden herhangi bir bölümün makam ve usulünü uygulamak için ders başlığındaki Fiziksel Akort Kilidi'ni açın."
          ],
          "bullets": [
            "Ödev Oluştur (Öğretmen): Menü (⋯) içinden bir ders, makam, usul, hedef BPM ve haftalık notu tek bir paylaşılabilir bağlantıda toplayın; öğrencinin çalışma alanı otomatik kurulur.",
            "Çalışma Raporu (PDF): öğrenciler İlerlemem sekmesinden tamamlanan dersleri, ustalık düzeyini, sent doğruluğunu ve notları gösteren temiz bir PDF rapor alabilir.",
            "Aralıklı Tekrar: uygulama geçen süreye ve kaydedilen doğruluğa göre tekrarı gelen dersleri otomatik öne çıkarır."
          ]
        }
      ]
    },
    "shortcuts-troubleshooting": {
      "title": "Klavye Kısayolları ve Sorun Giderme",
      "summary": "Hızlı komutlar, iOS/Bluetooth ses ipuçları, mikrofon izinleri, PWA önbelleği ve yedek kurtarma.",
      "sections": [
        {
          "heading": "Temel Kısayollar ve Hızlı Sorun Giderme",
          "paragraphs": [
            "Komut Paleti (⌘K / Ctrl+K veya /) klavyeden elinizi çekmeden herhangi bir Makam, Çeşni, Akor, Ders, Sözlük maddesi veya Stüdyo eylemine doğrudan geçmenizi sağlar."
          ],
          "bullets": [
            "Temel kısayollar: ⌘K veya / (Komut Paleti), ? (Kısayollar Rehberi), F (Odak / Zen Modu), Esc (Panic — tüm sesi susturur ve pencereleri kapatır).",
            "iPhone / iPad'de ses yok: yandaki sessiz anahtarını kontrol edin, Menü -> Sesi Yeniden Başlat'a dokunun ve çalarken Bluetooth geçişinden kaçının.",
            "Mikrofon udu algılamıyor: tarayıcı mikrofon izinlerini doğrulayın, Oda Kalibrasyonunu çalıştırın ve ses kartı bağlıysa Hat (DI) moduna geçin.",
            "PWA önbelleği güncellenmiyor: güncelleme bildirimi geldiğinde Şimdi yenile'ye tıklayın veya Menü -> Stüdyo Tanılama bölümünü inceleyin.",
            "İlerlemenizi koruyun: tarayıcı verilerini temizlemeden veya cihaz değiştirmeden önce Çalışma Rehberi -> İlerlemem'den JSON Yedeği indirin."
          ]
        }
      ]
    }
  }
};

export const MANUAL_UI_LOCALES = {
  "pt": {
    "modalTitle": "Manual de Instruções",
    "modalSub": "Guia Completo v5.1.0 · Offline e Imprimível",
    "close": "Fechar",
    "searchPh": "Buscar no manual (ex.: 24-TET, Linha DI, Risha, iPhone, Backup)...",
    "sheetsAria": "Cartões de referência imprimíveis",
    "printPdfLbl": "Imprimir / PDF:",
    "sheetTunings": "Afinações & Posições",
    "sheetMaqamat": "18 Maqamat & 17 Iqa'at",
    "sheetRoutine": "Roteiro 30 min",
    "sheetFull": "Manual Completo",
    "navAria": "Capítulos do manual",
    "chapterWord": "Capítulo",
    "noMatch": "Nenhum capítulo encontrado para essa busca.",
    "tryOther": "Tente outro termo (ex.: Maqam, DI, Risha, Backup, iPhone).",
    "printHint": "Use Imprimir (Cmd/Ctrl + P) -> Salvar como PDF",
    "popupBlocked": "Pop-up bloqueado — prancha baixada (.html)",
    "sheetOpened": "Prancha aberta — pressione Cmd/Ctrl+P para salvar em PDF",
    "sheetError": "Não foi possível abrir a prancha imprimível",
    "shTunTitle": "Cartão de Bolso — Afinações & Posições I–III do Oud",
    "shTunH1": "Afinações Tradicionais de 6 Ordens",
    "shTunCol1": "Afinação",
    "shTunCol2": "Ordens (Grave -> Aguda)",
    "shTunCol3": "Tradição / Uso",
    "shTunH2": "Mapa das Posições Anatômicas no Braço (24-TET)",
    "shPos1T": "1ª Posição (Aberta / Pestana)",
    "shPos1P": "Quartos de tom 0 a 6 a partir da pestana. Base para Ajnas Rast, Bayati, Kurd, Hijaz e Nahawand aproveitando cordas soltas como ressonância.",
    "shPos2T": "2ª Posição (Meio do Braço / Pivô)",
    "shPos2P": "Quartos de tom 5 a 11. Ideal para alcançar tetracordes superiores (Ghammaz), transições suaves (⇄P2) e transposições fechadas (Taswir).",
    "shPos3T": "3ª Posição (Tampo / Jawab)",
    "shPos3P": "Quartos de tom 10 a 24 sobre o tampo. Usada para clímax expressivo no Taqsim e resolução na oitava superior.",
    "shQtT": "Leitura de Quartos de Tom & Dedilhado",
    "shQtP": "Meio-bemol (b/2 ou -) situa-se ~50 cents abaixo da nota natural (cents_dev tradicionais ajustam E- e B- levemente mais baixos em Bayati/Rast).",
    "shMaqTitle": "Mapa Rápido — 18 Maqamat & 17 Iqa'at",
    "shMaqH1": "Maqamat Clássicos (Estrutura 24-TET)",
    "shMaqCol1": "Maqam",
    "shMaqCol2": "Ajnas (Base + Superior)",
    "shMaqCol3": "Graus",
    "shMaqCol4": "Caráter",
    "shMaqH2": "Ciclos Rítmicos (Iqa'at)",
    "shIqaCol1": "Iqa'",
    "shIqaCol2": "Compasso",
    "shIqaCol3": "Padrão de Golpes (DUM / TAK / KAH)",
    "shRoutTitle": "Roteiro Diário de Prática no Oud (30 Minutos)",
    "shRoutIntro": "Rotina diária equilibrada combinando precisão de afinação, destreza de Risha, percepção microtonal, repertório e improvisação.",
    "shRout1T": "Afinação & Ressonância nas Cordas Soltas",
    "shRout1B1": "Abra o Afinador ao Vivo (6 Ordens + Estrobo ±4¢) e confira o diapasão A4.",
    "shRout1B2": "Toque golpes descendentes lentos (Sadda ↓) em cada ordem solta, equilibrando as duas cordas de cada par.",
    "shRout2T": "Técnica de Risha & Speed Trainer",
    "shRout2B1": "Abra Guia de Estudos -> aba Praticar e selecione o padrão de Risha da lição ativa.",
    "shRout2B2": "Ative Count-in e Speed Trainer (+4 BPM a cada 2 ciclos), mantendo o pulso relaxado.",
    "shRout3T": "Intonação do Maqam & Call & Response",
    "shRout3B1": "Ligue o Drone no Qarar e valide os Checkpoints YIN em modo Maqam 24-TET.",
    "shRout3B2": "Pratique 3 rodadas de Call & Response em 0.65x -> 0.85x -> 1.0x buscando precisão < ±10¢.",
    "shRout4T": "Dulab / Repertório & Raio-X de Taqsim",
    "shRout4B1": "Estude em loop uma seção de Dulab ou Sama'i sobre o Iqa' com groove humanizado.",
    "shRout4B2": "Finalize com 2 minutos de Taqsim livre gravado no Melógrafo e registre +10 min em Meu Progresso.",
    "shFullTitle": "App Oud Visualizer — Manual Completo do Usuário (v5.1.0)"
  },
  "en": {
    "modalTitle": "User Manual",
    "modalSub": "Complete v5.1.0 Guide · Offline & Printable",
    "close": "Close",
    "searchPh": "Search manual (e.g. 24-TET, Line DI, Risha, iPhone, Backup)...",
    "sheetsAria": "Printable reference cards",
    "printPdfLbl": "Print / PDF:",
    "sheetTunings": "Tunings & Positions",
    "sheetMaqamat": "18 Maqamat & 17 Iqa'at",
    "sheetRoutine": "30-Min Routine",
    "sheetFull": "Full Manual",
    "navAria": "Manual chapters",
    "chapterWord": "Chapter",
    "noMatch": "No chapters match your search.",
    "tryOther": "Try another keyword (e.g., Maqam, DI, Risha, Backup, iPhone).",
    "printHint": "Use Browser Print (Cmd/Ctrl + P) -> Save as PDF",
    "popupBlocked": "Pop-up blocked — printable sheet downloaded (.html)",
    "sheetOpened": "Printable sheet opened — press Cmd/Ctrl+P to Save as PDF",
    "sheetError": "Could not open printable sheet",
    "shTunTitle": "Pocket Card — Oud Tunings & Positions I-III",
    "shTunH1": "Standard 6-Course Tunings",
    "shTunCol1": "Tuning",
    "shTunCol2": "Courses (Low -> High)",
    "shTunCol3": "Tradition / Notes",
    "shTunH2": "Anatomical Fingerboard Positions (24-TET)",
    "shPos1T": "1st Position (Open / Nut)",
    "shPos1P": "Quarter-tones 0 to 6 from the nut. Foundation for Ajnas Rast, Bayati, Kurd, Hijaz, and Nahawand using open courses as resonance.",
    "shPos2T": "2nd Position (Mid-Neck / Pivot)",
    "shPos2P": "Quarter-tones 5 to 11. Ideal for reaching upper tetrachords (Ghammaz), smooth shifts (⇄P2), and closed-box transpositions (Taswir).",
    "shPos3T": "3rd Position (Body / Jawab)",
    "shPos3P": "Quarter-tones 10 to 24 above the soundboard edge. Used for climax phrasing in Taqsim and upper-octave resolution.",
    "shQtT": "Reading Quarter-Tones & Fingering",
    "shQtP": "Half-flat (b/2 or -) sits ~50 cents below the natural note (traditional cents_dev adjusts E- and B- slightly lower in Bayati/Rast).",
    "shMaqTitle": "Quick Reference — 18 Maqamat & 17 Iqa'at",
    "shMaqH1": "Classical Maqamat (24-TET Intervals)",
    "shMaqCol1": "Maqam",
    "shMaqCol2": "Ajnas (Lower + Upper)",
    "shMaqCol3": "Degrees",
    "shMaqCol4": "Character",
    "shMaqH2": "Rhythmic Cycles (Iqa'at)",
    "shIqaCol1": "Iqa'",
    "shIqaCol2": "Meter",
    "shIqaCol3": "Stroke Pattern (DUM / TAK / KAH)",
    "shRoutTitle": "Daily 30-Minute Oud Practice Blueprint",
    "shRoutIntro": "A balanced daily routine combining tuning precision, Risha dexterity, microtonal ear training, repertoire, and improvisation.",
    "shRout1T": "Tuning & Open-String Resonance",
    "shRout1B1": "Open Live Tuner (6-Course mode + ±4¢ Strobe) and calibrate A4.",
    "shRout1B2": "Play slow downstrokes (Sadda ↓) on each open course, checking even balance across both strings of each pair.",
    "shRout2T": "Risha & Speed Trainer",
    "shRout2B1": "Open Study Guide -> Practice tab and select the active lesson's Risha pattern.",
    "shRout2B2": "Enable Count-in and Speed Trainer (+4 BPM every 2 cycles), keeping wrist relaxed.",
    "shRout3T": "Maqam Intonation & Call & Response",
    "shRout3B1": "Turn on Drone on the Qarar and run YIN Checkpoints in Maqam 24-TET mode.",
    "shRout3B2": "Practice 3 rounds of Call & Response at 0.65x -> 0.85x -> 1.0x targeting < ±10¢.",
    "shRout4T": "Dulab / Repertoire & Taqsim X-Ray",
    "shRout4B1": "Loop a Dulab or Sama'i section over its Iqa' with humanized groove.",
    "shRout4B2": "Finish with 2 minutes of free Taqsim recorded in the Melograph and log +10 min in My Progress.",
    "shFullTitle": "App Oud Visualizer — Complete User Manual (v5.1.0)"
  },
  "es": {
    "modalTitle": "Manual de Instrucciones",
    "modalSub": "Guía Completa v5.1.0 · Offline e Imprimible",
    "close": "Cerrar",
    "searchPh": "Buscar en el manual (ej.: 24-TET, Línea DI, Risha, iPhone, Backup)...",
    "sheetsAria": "Tarjetas de referencia imprimibles",
    "printPdfLbl": "Imprimir / PDF:",
    "sheetTunings": "Afinaciones y Posiciones",
    "sheetMaqamat": "18 Maqamat y 17 Iqa'at",
    "sheetRoutine": "Rutina 30 min",
    "sheetFull": "Manual Completo",
    "navAria": "Capítulos del manual",
    "chapterWord": "Capítulo",
    "noMatch": "Ningún capítulo coincide con tu búsqueda.",
    "tryOther": "Prueba otro término (ej.: Maqam, DI, Risha, Backup, iPhone).",
    "printHint": "Usa Imprimir (Cmd/Ctrl + P) -> Guardar como PDF",
    "popupBlocked": "Ventana emergente bloqueada — ficha descargada (.html)",
    "sheetOpened": "Ficha abierta — pulsa Cmd/Ctrl+P para guardar como PDF",
    "sheetError": "No se pudo abrir la ficha imprimible",
    "shTunTitle": "Tarjeta de Bolsillo — Afinaciones y Posiciones I–III del Oud",
    "shTunH1": "Afinaciones Estándar de 6 Órdenes",
    "shTunCol1": "Afinación",
    "shTunCol2": "Órdenes (Grave -> Agudo)",
    "shTunCol3": "Tradición / Uso",
    "shTunH2": "Posiciones Anatómicas del Mástil (24-TET)",
    "shPos1T": "1ª Posición (Al aire / Cejuela)",
    "shPos1P": "Cuartos de tono 0 a 6 desde la cejuela. Base para Ajnas Rast, Bayati, Kurd, Hijaz y Nahawand usando órdenes al aire como resonancia.",
    "shPos2T": "2ª Posición (Medio Mástil / Pivote)",
    "shPos2P": "Cuartos de tono 5 a 11. Ideal para tetracordios superiores (Ghammaz), cambios suaves (⇄P2) y transposiciones cerradas (Taswir).",
    "shPos3T": "3ª Posición (Tapa / Jawab)",
    "shPos3P": "Cuartos de tono 10 a 24 sobre la tapa. Usada para clímax en Taqsim y resolución en la octava superior.",
    "shQtT": "Lectura de Cuartos de Tono y Digitación",
    "shQtP": "El medio-bemol (b/2 o -) se ubica ~50 cents debajo de la nota natural (cents_dev ajusta E- y B- ligeramente más bajos en Bayati/Rast).",
    "shMaqTitle": "Referencia Rápida — 18 Maqamat y 17 Iqa'at",
    "shMaqH1": "Maqamat Clásicos (Intervalos 24-TET)",
    "shMaqCol1": "Maqam",
    "shMaqCol2": "Ajnas (Inferior + Superior)",
    "shMaqCol3": "Grados",
    "shMaqCol4": "Carácter",
    "shMaqH2": "Ciclos Rítmicos (Iqa'at)",
    "shIqaCol1": "Iqa'",
    "shIqaCol2": "Compás",
    "shIqaCol3": "Patrón de Golpes (DUM / TAK / KAH)",
    "shRoutTitle": "Plan Diario de Práctica de Oud (30 Minutos)",
    "shRoutIntro": "Rutina diaria equilibrada que combina precisión de afinación, técnica de Risha, oído microtonal, repertorio e improvisación.",
    "shRout1T": "Afinación y Resonancia en Cuerdas al Aire",
    "shRout1B1": "Abre el Afinador en Vivo (6 Órdenes + Estrobo ±4¢) y verifica A4.",
    "shRout1B2": "Toca golpes descendentes lentos (Sadda ↓) en cada orden al aire equilibrando ambas cuerdas del par.",
    "shRout2T": "Técnica de Risha y Speed Trainer",
    "shRout2B1": "Abre Guía de Estudios -> Practicar y selecciona el patrón de Risha de la lección activa.",
    "shRout2B2": "Activa Cuenta previa y Speed Trainer (+4 BPM cada 2 ciclos) manteniendo la muñeca relajada.",
    "shRout3T": "Entonación del Maqam y Escucha y Repite",
    "shRout3B1": "Activa el Bordón en el Qarar y supera los Checkpoints YIN en modo Maqam 24-TET.",
    "shRout3B2": "Practica 3 rondas de Escucha y Repite a 0.65x -> 0.85x -> 1.0x buscando < ±10¢.",
    "shRout4T": "Dulab / Repertorio y Rayos-X de Taqsim",
    "shRout4B1": "Estudia en bucle una sección de Dulab o Sama'i sobre su Iqa' humanizado.",
    "shRout4B2": "Termina con 2 minutos de Taqsim libre grabado en el Melógrafo y registra +10 min en Mi Progreso.",
    "shFullTitle": "App Oud Visualizer — Manual Completo del Usuario (v5.1.0)"
  },
  "fr": {
    "modalTitle": "Manuel d'Utilisation",
    "modalSub": "Guide Complet v5.1.0 · Hors-ligne & Imprimable",
    "close": "Fermer",
    "searchPh": "Rechercher dans le manuel (ex. : 24-TET, Ligne DI, Risha, iPhone, Backup)...",
    "sheetsAria": "Fiches de référence imprimables",
    "printPdfLbl": "Imprimer / PDF :",
    "sheetTunings": "Accordages & Positions",
    "sheetMaqamat": "18 Maqamat & 17 Iqa'at",
    "sheetRoutine": "Routine 30 min",
    "sheetFull": "Manuel Complet",
    "navAria": "Chapitres du manuel",
    "chapterWord": "Chapitre",
    "noMatch": "Aucun chapitre ne correspond à votre recherche.",
    "tryOther": "Essayez un autre mot-clé (ex. : Maqam, DI, Risha, Backup, iPhone).",
    "printHint": "Utilisez Imprimer (Cmd/Ctrl + P) -> Enregistrer en PDF",
    "popupBlocked": "Pop-up bloqué — fiche téléchargée (.html)",
    "sheetOpened": "Fiche ouverte — appuyez sur Cmd/Ctrl+P pour enregistrer en PDF",
    "sheetError": "Impossible d'ouvrir la fiche imprimable",
    "shTunTitle": "Fiche de Poche — Accordages & Positions I–III du Oud",
    "shTunH1": "Accordages Standards à 6 Chœurs",
    "shTunCol1": "Accordage",
    "shTunCol2": "Chœurs (Grave -> Aigu)",
    "shTunCol3": "Tradition / Notes",
    "shTunH2": "Positions Anatomiques du Manche (24-TET)",
    "shPos1T": "1re Position (À vide / Sillet)",
    "shPos1P": "Quarts de ton 0 à 6 depuis le sillet. Base des Ajnas Rast, Bayati, Kurd, Hijaz et Nahawand avec résonance des chœurs à vide.",
    "shPos2T": "2e Position (Milieu du Manche / Pivot)",
    "shPos2P": "Quarts de ton 5 à 11. Idéal pour atteindre les tétracordes supérieurs (Ghammaz), démanchés doux (⇄P2) et transpositions (Taswir).",
    "shPos3T": "3e Position (Table / Jawab)",
    "shPos3P": "Quarts de ton 10 à 24 au-dessus de la table. Utilisée pour les sommets expressifs en Taqsim et l'octave supérieure.",
    "shQtT": "Lecture des Quarts de Ton & Doigtés",
    "shQtP": "Le demi-bémol (b/2 ou -) se situe ~50 cents sous la note naturelle (les cents_dev traditionnels abaissent légèrement E- et B- en Bayati/Rast).",
    "shMaqTitle": "Référence Rapide — 18 Maqamat & 17 Iqa'at",
    "shMaqH1": "Maqamat Classiques (Intervalles 24-TET)",
    "shMaqCol1": "Maqam",
    "shMaqCol2": "Ajnas (Inférieur + Supérieur)",
    "shMaqCol3": "Degrés",
    "shMaqCol4": "Caractère",
    "shMaqH2": "Cycles Rythmiques (Iqa'at)",
    "shIqaCol1": "Iqa'",
    "shIqaCol2": "Mesure",
    "shIqaCol3": "Motif de Frappes (DUM / TAK / KAH)",
    "shRoutTitle": "Plan Quotidien de Pratique du Oud (30 Minutes)",
    "shRoutIntro": "Routine quotidienne équilibrée mêlant justesse d'accordage, agilité du Risha, oreille microtonale, répertoire et improvisation.",
    "shRout1T": "Accordage & Résonance à Vide",
    "shRout1B1": "Ouvrez l'Accordeur Direct (6 Chœurs + Stroboscope ±4¢) et vérifiez A4.",
    "shRout1B2": "Jouez des coups descendants lents (Sadda ↓) sur chaque chœur à vide en équilibrant les deux cordes.",
    "shRout2T": "Technique de Risha & Speed Trainer",
    "shRout2B1": "Ouvrez Guide d'Études -> Pratiquer et choisissez le motif de Risha de la leçon active.",
    "shRout2B2": "Activez le Décompte et le Speed Trainer (+4 BPM tous les 2 cycles) poignet détendu.",
    "shRout3T": "Intonation du Maqam & Écouter et Répéter",
    "shRout3B1": "Activez le Bourdon sur le Qarar et validez les Checkpoints YIN en mode Maqam 24-TET.",
    "shRout3B2": "Faites 3 tours d'Écouter et Répéter à 0.65x -> 0.85x -> 1.0x en visant < ±10¢.",
    "shRout4T": "Dulab / Répertoire & Rayons-X de Taqsim",
    "shRout4B1": "Travaillez en boucle une section de Dulab ou Sama'i sur son Iqa' humanisé.",
    "shRout4B2": "Terminez par 2 minutes de Taqsim libre enregistré dans le Mélographe et ajoutez +10 min dans Ma Progression.",
    "shFullTitle": "App Oud Visualizer — Manuel Complet d'Utilisation (v5.1.0)"
  },
  "ar": {
    "modalTitle": "دليل الاستخدام",
    "modalSub": "الدليل الكامل v5.1.0 · يعمل دون إنترنت وقابل للطباعة",
    "close": "إغلاق",
    "searchPh": "ابحث في الدليل (مثال: 24-TET، خط DI، ريشة، iPhone، نسخ احتياطي)...",
    "sheetsAria": "بطاقات مرجعية قابلة للطباعة",
    "printPdfLbl": "طباعة / PDF:",
    "sheetTunings": "الدوزان والوضعيات",
    "sheetMaqamat": "18 مقاماً و 17 إيقاعاً",
    "sheetRoutine": "روتين 30 دقيقة",
    "sheetFull": "الدليل الكامل",
    "navAria": "فصول الدليل",
    "chapterWord": "الفصل",
    "noMatch": "لا توجد فصول مطابقة لبحثك.",
    "tryOther": "جرّب كلمة أخرى (مثل: مقام، DI، ريشة، نسخ احتياطي، iPhone).",
    "printHint": "استخدم طباعة المتصفح (Cmd/Ctrl + P) -> حفظ بصيغة PDF",
    "popupBlocked": "تم حظر النافذة المنبثقة — تم تنزيل البطاقة (.html)",
    "sheetOpened": "تم فتح البطاقة — اضغط Cmd/Ctrl+P للحفظ بصيغة PDF",
    "sheetError": "تعذر فتح البطاقة القابلة للطباعة",
    "shTunTitle": "بطاقة جيب — دوزانات العود والوضعيات I–III",
    "shTunH1": "الدوزانات القياسية لـ 6 أوتار",
    "shTunCol1": "الدوزان",
    "shTunCol2": "الأوتار (غليظ -> حاد)",
    "shTunCol3": "المدرسة / الملاحظات",
    "shTunH2": "الوضعيات التشريحية على الزند (24-TET)",
    "shPos1T": "الوضعية الأولى (المطلقة / الأنف)",
    "shPos1P": "أرباع التون 0 إلى 6 من الأنف. الأساس لأجناس الراست والبياتي والكرد والحجاز والنهاوند مع رنين الأوتار المطلقة.",
    "shPos2T": "الوضعية الثانية (وسط الزند / المحورية)",
    "shPos2P": "أرباع التون 5 إلى 11. مثالية للوصول للأجناس العليا (الغماز)، والانتقالات السلسة (⇄P2)، والتصوير المغلق.",
    "shPos3T": "الوضعية الثالثة (الصدر / الجواب)",
    "shPos3P": "أرباع التون 10 إلى 24 فوق الصدر. تُستخدم للذروة التعبيرية في التقاسيم والقفلات في الجواب.",
    "shQtT": "قراءة أرباع التون والأصابع",
    "shQtP": "نصف البيمول (b/2 أو -) يقع بنحو 50 سنتاً أسفل النغمة الطبيعية (وتضبط الانحرافات التقليدية E- و B- بدقة في البياتي والراست).",
    "shMaqTitle": "مرجع سريع — 18 مقاماً و 17 إيقاعاً",
    "shMaqH1": "المقامات الكلاسيكية (أبعاد 24-TET)",
    "shMaqCol1": "المقام",
    "shMaqCol2": "الأجناس (سفلي + علوي)",
    "shMaqCol3": "الدرجات",
    "shMaqCol4": "الطابع",
    "shMaqH2": "الدورات الإيقاعية (الإيقاعات)",
    "shIqaCol1": "الإيقاع",
    "shIqaCol2": "الميزان",
    "shIqaCol3": "نمط الضربات (دم / تك / كا)",
    "shRoutTitle": "خطة التمرين اليومي على العود (30 دقيقة)",
    "shRoutIntro": "روتين يومي متوازن يجمع بين دقة الدوزان ومرونة الريشة وتدريب الأذن الميكروتوني والريبرتوار والتقاسيم.",
    "shRout1T": "الدوزان ورنين الأوتار المطلقة",
    "shRout1B1": "افتح الموالف المباشر (وضع 6 أوتار + مؤشر ±4¢) وتحقق من تردد A4.",
    "shRout1B2": "اعزف ضربات صدّة بطيئة (↓) على كل وتر مطلق مع موازنة صوت الوترين في كل زوج.",
    "shRout2T": "تقنية الريشة ومسرّع التدريب",
    "shRout2B1": "افتح دليل الدراسة -> تبويب التدريب واختر نمط الريشة للدرس النشط.",
    "shRout2B2": "فعّل العدّ التمهيدي ومسرّع التدريب (+4 BPM كل دورتين) مع إرخاء المعصم.",
    "shRout3T": "ضبط المقام والاستماع والتكرار",
    "shRout3B1": "شغّل القرار المستمر واختبر نقاط YIN في وضع مقام 24-TET.",
    "shRout3B2": "تدرّب على 3 جولات استماع وتكرار بسرعات 0.65x -> 0.85x -> 1.0x بدقة أقل من ±10¢.",
    "shRout4T": "دولاب / ريبرتوار ومسح التقاسيم",
    "shRout4B1": "كرّر قسماً من دولاب أو سماعي فوق إيقاعه الطبيعي.",
    "shRout4B2": "اختم بدقيقتين من التقاسيم الحرة المسجلة في الميلوغراف وسجّل +10 دقائق في تقدّمي.",
    "shFullTitle": "App Oud Visualizer — دليل الاستخدام الكامل (v5.1.0)"
  },
  "tr": {
    "modalTitle": "Kullanım Kılavuzu",
    "modalSub": "Tam Kılavuz v5.1.0 · Çevrimdışı ve Yazdırılabilir",
    "close": "Kapat",
    "searchPh": "Kılavuzda ara (ör. 24-TET, Hat DI, Mızrap, iPhone, Yedek)...",
    "sheetsAria": "Yazdırılabilir referans kartları",
    "printPdfLbl": "Yazdır / PDF:",
    "sheetTunings": "Akort ve Pozisyonlar",
    "sheetMaqamat": "18 Makam ve 17 Usul",
    "sheetRoutine": "30 Dk Rutin",
    "sheetFull": "Tam Kılavuz",
    "navAria": "Kılavuz bölümleri",
    "chapterWord": "Bölüm",
    "noMatch": "Aramanızla eşleşen bölüm bulunamadı.",
    "tryOther": "Başka bir sözcük deneyin (ör. Makam, DI, Rişa, Yedek, iPhone).",
    "printHint": "Tarayıcı Yazdır (Cmd/Ctrl + P) -> PDF Olarak Kaydet'i kullanın",
    "popupBlocked": "Açılır pencere engellendi — kart indirildi (.html)",
    "sheetOpened": "Yazdırılabilir kart açıldı — PDF için Cmd/Ctrl+P'ye basın",
    "sheetError": "Yazdırılabilir kart açılamadı",
    "shTunTitle": "Cep Kartı — Ud Akortları ve I–III Pozisyonları",
    "shTunH1": "Standart 6 Telli Akortlar",
    "shTunCol1": "Akort",
    "shTunCol2": "Teller (Pes -> Tiz)",
    "shTunCol3": "Gelenek / Notlar",
    "shTunH2": "Anatomik Klavye Pozisyonları (24-TET)",
    "shPos1T": "1. Pozisyon (Açık / Üst Eşik)",
    "shPos1P": "Üst eşikten 0–6 çeyrek ses. Açık tellerin tınlamasıyla Rast, Bayati, Kürdi, Hicaz ve Nihavend çeşnilerinin temeli.",
    "shPos2T": "2. Pozisyon (Orta Sap / Pivot)",
    "shPos2P": "5–11 çeyrek ses. Üst çeşnilere (Güçlü/Gammaz) ulaşmak, akıcı geçişler (⇄P2) ve kapalı şed (Tasvir) için ideal.",
    "shPos3T": "3. Pozisyon (Göğüs / Tiz Bölge)",
    "shPos3P": "Göğüs kenarı üstünde 10–24 çeyrek ses. Taksimde doruk cümleleri ve üst oktav kararları için kullanılır.",
    "shQtT": "Çeyrek Ses Okuma ve Parmak Düzeni",
    "shQtP": "Yarım bemol (b/2 veya -) doğal notanın ~50 sent altındadır (geleneksel sapmalar Bayati/Rast'ta E- ve B-'yi hafifçe ayarlar).",
    "shMaqTitle": "Hızlı Başvuru — 18 Makam ve 17 Usul",
    "shMaqH1": "Klasik Makamlar (24-TET Aralıkları)",
    "shMaqCol1": "Makam",
    "shMaqCol2": "Çeşniler (Alt + Üst)",
    "shMaqCol3": "Dereceler",
    "shMaqCol4": "Karakter",
    "shMaqH2": "Usul Döngüleri (Iqa'at)",
    "shIqaCol1": "Usul",
    "shIqaCol2": "Ölçü",
    "shIqaCol3": "Vuruş Kalıbı (DÜM / TEK / KAH)",
    "shRoutTitle": "Günlük 30 Dakikalık Ud Çalışma Planı",
    "shRoutIntro": "Akort hassasiyeti, mızrap çevikliği, mikrotonal kulak eğitimi, repertuvar ve doğaçlamayı dengeleyen günlük rutin.",
    "shRout1T": "Akort ve Açık Tel Rezonansı",
    "shRout1B1": "Canlı Akort Cihazını açın (6 Tel + ±4¢ Stroboskop) ve A4 frekansını doğrulayın.",
    "shRout1B2": "Her açık telde yavaş üstten vuruşlar (Sadda ↓) yaparak çift tellerde dengeli tını yakalayın.",
    "shRout2T": "Mızrap Tekniği ve Speed Trainer",
    "shRout2B1": "Çalışma Rehberi -> Pratik sekmesini açın ve aktif dersin Rişa/mızrap kalıbını seçin.",
    "shRout2B2": "Bileğinizi rahat tutarak Ön Sayım ve Speed Trainer'ı (her 2 döngüde +4 BPM) etkinleştirin.",
    "shRout3T": "Makam Entonasyonu ve Dinle-Tekrarla",
    "shRout3B1": "Karar perdesinde Dem sesini açın ve Makam 24-TET modunda YIN Kontrol Noktalarını test edin.",
    "shRout3B2": "< ±10¢ hedefiyle 0.65x -> 0.85x -> 1.0x hızlarında 3 tur Dinle ve Tekrarla çalışın.",
    "shRout4T": "Dolap / Repertuvar ve Taksim Röntgeni",
    "shRout4B1": "İnsanlaştırılmış usul eşliğinde bir Dolap veya Semai bölümünü döngüde çalışın.",
    "shRout4B2": "Melografta kaydedilen 2 dakikalık serbest taksimle bitirin ve İlerlemem'e +10 dk ekleyin.",
    "shFullTitle": "App Oud Visualizer — Tam Kullanım Kılavuzu (v5.1.0)"
  }
};

/**
 * Traduz rótulo da interface do manual ou prancha imprimível.
 * @param {string | undefined} lang
 * @param {string} key
 * @returns {string}
 */
export function manualT(lang, key) {
  const code = (lang && MANUAL_UI_LOCALES[lang]) ? lang : (lang === "pt" ? "pt" : "en");
  return MANUAL_UI_LOCALES[code]?.[key] ?? MANUAL_UI_LOCALES.en?.[key] ?? MANUAL_UI_LOCALES.pt?.[key] ?? key;
}

/**
 * Retorna um capítulo do manual resolvido no idioma ativo (pt, en, es, fr, ar, tr).
 * @param {string | undefined} lang
 * @param {any} ch
 */
export function getLocalizedManualChapter(lang, ch) {
  if (lang === "pt") {
    return {
      ...ch,
      title: ch.titlePt,
      summary: ch.summaryPt,
      sections: (ch.sections || []).map((s) => ({
        heading: s.headingPt,
        paragraphs: s.paragraphsPt || [],
        bullets: s.bulletsPt || []
      }))
    };
  }
  const tr = (lang && MANUAL_CHAPTER_LOCALES[lang]?.[ch.id]) || null;
  if (tr) {
    return {
      ...ch,
      title: tr.title || ch.titleEn,
      summary: tr.summary || ch.summaryEn,
      sections: (ch.sections || []).map((s, idx) => ({
        heading: tr.sections?.[idx]?.heading || s.headingEn,
        paragraphs: tr.sections?.[idx]?.paragraphs || s.paragraphsEn || [],
        bullets: tr.sections?.[idx]?.bullets || s.bulletsEn || []
      }))
    };
  }
  return {
    ...ch,
    title: ch.titleEn,
    summary: ch.summaryEn,
    sections: (ch.sections || []).map((s) => ({
      heading: s.headingEn,
      paragraphs: s.paragraphsEn || [],
      bullets: s.bulletsEn || []
    }))
  };
}
