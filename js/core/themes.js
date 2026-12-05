// @ts-check
/**
 * themes.js — Galeria de 10 Temas Estéticos × 10 Formas Artísticas (v5.8.0) para o Oud SVG & Pauta (v4.0.0)
 */

export const THEME_PALETTE_STORAGE_KEY = "oud_theme_palette_v1";

export const STUDIO_THEMES = Object.freeze([
  Object.freeze({
    id: "layl",
    artisticForm: "arabesque",
    mode: "dark",
 icon: "",
    namePt: "Layl · Damasco Clássico",
    nameEn: "Layl · Classic Damascus",
    subtitlePt: "Abeto âmbar, ébano profundo, latão e ameixa",
    subtitleEn: "Amber spruce, deep ebony, aged brass & plum",
    metaColor: "#100d0b",
    swatches: ["#b98a55", "#17120f", "#c99a49"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#bd8d57",
        soundboardEdge: "#744c26",
        ebony: "#17120f",
        ebonyLight: "#26201c",
        ebonyDark: "#0b0807",
        rosetteRing: "#d1a14d",
        inlayStripe: "#e5dccb",
        sadaf: "#e8dfd0",
        raqma: "#2b1c14",
        bassString: "#cf9342",
        trebleString: "#dde5ef"
      },
      pegbox: {
        woodLight: "#513421",
        woodMid: "#2e1c11",
        woodDark: "#160d07",
        chamberTop: "#090604",
        chamberBot: "#18100b",
        purfling: "#ebe1ce",
        purflingOpacity: "0.78",
        trim: "#d8ac54",
        pegLight: "#3b2e27",
        pegDark: "#120c09",
        collar: "#e1b760",
        eye: "#f5edde",
        crownShape: "octagram"
      },
      gems: {
        root: ["#ef6b6b", "#b92b2b", "#6e1616"],
        ghammaz: ["#f3c969", "#c6831c", "#6d4309"],
        fixed: ["#7692b8", "#3b5984", "#1e3250"],
        micro: ["#d8b4f8", "#8b4db8", "#481e6b"],
        sayr: "#e2b963",
        sayrActive: "#c49be0"
      },
      staff: {
        bg: "#15100d",
        border: "rgba(201, 154, 73, 0.30)",
        staffLine: "rgba(226, 217, 200, 0.32)",
        clef: "#d4a84f",
        textMain: "#efe6d8",
        textMuted: "#b5a694",
        gold: "#d4a84f",
        plum: "#c49be0",
        plumSoft: "rgba(196, 155, 224, 0.14)",
        plumSolid: "#7e4ca3",
        rootFill: "#c53030",
        ghammazFill: "#c6831c",
        fixedFill: "#7692b8",
        microFill: "#b278db",
        stemColor: "rgba(239, 230, 216, 0.68)",
        inspBg: "#1d1612"
      }
    })
  }),
  Object.freeze({
    id: "bosphorus",
    artisticForm: "iznik",
    mode: "dark",
 icon: "",
    namePt: "Bosphorus · Istambul",
    nameEn: "Bosphorus · Istanbul Night",
    subtitlePt: "Abeto claro anatólio, espelho ardósia & prata-azul",
    subtitleEn: "Pale Anatolian spruce, slate ebony & silver-blue",
    metaColor: "#0c131d",
    swatches: ["#d9c8a8", "#121a26", "#7cb7d4"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#dccba9",
        soundboardEdge: "#917d5a",
        ebony: "#111824",
        ebonyLight: "#1e293b",
        ebonyDark: "#080d14",
        rosetteRing: "#d8b874",
        inlayStripe: "#e2edf7",
        sadaf: "#a9d4ea",
        raqma: "#182334",
        bassString: "#d6b06b",
        trebleString: "#e4f0fb"
      },
      pegbox: {
        woodLight: "#2a3950",
        woodMid: "#182334",
        woodDark: "#0b111b",
        chamberTop: "#06090f",
        chamberBot: "#121b29",
        purfling: "#cfe4f5",
        purflingOpacity: "0.72",
        trim: "#d8b874",
        pegLight: "#28364a",
        pegDark: "#0d131d",
        collar: "#a9d4ea",
        eye: "#f0f7ff",
        crownShape: "lozenge"
      },
      gems: {
        root: ["#f47681", "#c63547", "#731a25"],
        ghammaz: ["#f6dc8d", "#cfa041", "#785714"],
        fixed: ["#8fc9e8", "#3d7ea6", "#1d4561"],
        micro: ["#a6e3e9", "#3ba2b8", "#1a5666"],
        sayr: "#ecd08d",
        sayrActive: "#8fc9e8"
      },
      staff: {
        bg: "#101826",
        border: "rgba(124, 183, 212, 0.34)",
        staffLine: "rgba(205, 224, 245, 0.32)",
        clef: "#d8b874",
        textMain: "#eaf0f8",
        textMuted: "#9db4d0",
        gold: "#d8b874",
        plum: "#7cb7d4",
        plumSoft: "rgba(124, 183, 212, 0.16)",
        plumSolid: "#3d7ea6",
        rootFill: "#d64555",
        ghammazFill: "#cfa041",
        fixedFill: "#6eb5dc",
        microFill: "#4ec2d4",
        stemColor: "rgba(234, 240, 248, 0.7)",
        inspBg: "#162133"
      }
    })
  }),
  Object.freeze({
    id: "baghdad",
    artisticForm: "mesopotamia",
    mode: "dark",
 icon: "",
    namePt: "Baghdad · Cedro & Esmeralda",
    nameEn: "Baghdad · Cedar & Emerald",
    subtitlePt: "Tampo de cedro vermelho, jacarandá, cobre & esmeralda",
    subtitleEn: "Red cedar top, dark rosewood, copper & emerald",
    metaColor: "#0f1411",
    swatches: ["#b5673e", "#221510", "#4bb88a"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#ba6c42",
        soundboardEdge: "#683219",
        ebony: "#1e1410",
        ebonyLight: "#2e1f19",
        ebonyDark: "#0e0806",
        rosetteRing: "#e09a60",
        inlayStripe: "#e4d8c5",
        sadaf: "#7cdcb2",
        raqma: "#182820",
        bassString: "#e09452",
        trebleString: "#e8e3d8"
      },
      pegbox: {
        woodLight: "#65331d",
        woodMid: "#3c1c0f",
        woodDark: "#1c0c06",
        chamberTop: "#0b0604",
        chamberBot: "#1c100a",
        purfling: "#c8e8d8",
        purflingOpacity: "0.72",
        trim: "#de955b",
        pegLight: "#5c2f1b",
        pegDark: "#210e07",
        collar: "#e39d62",
        eye: "#7cdcb2",
        crownShape: "octagram"
      },
      gems: {
        root: ["#f07962", "#bf3d28", "#6d1f12"],
        ghammaz: ["#f3be7a", "#cc7d35", "#703f12"],
        fixed: ["#7cb5a0", "#3a7a64", "#1b4436"],
        micro: ["#7df0bf", "#2fa877", "#14593d"],
        sayr: "#e8aa74",
        sayrActive: "#6ee0b0"
      },
      staff: {
        bg: "#121b16",
        border: "rgba(212, 141, 85, 0.34)",
        staffLine: "rgba(214, 232, 220, 0.30)",
        clef: "#e09a60",
        textMain: "#edf2ec",
        textMuted: "#9cb5a4",
        gold: "#e09a60",
        plum: "#4bb88a",
        plumSoft: "rgba(75, 184, 138, 0.16)",
        plumSolid: "#2e8f67",
        rootFill: "#cf4b36",
        ghammazFill: "#d48640",
        fixedFill: "#5ca38a",
        microFill: "#46cc96",
        stemColor: "rgba(237, 242, 236, 0.68)",
        inspBg: "#18241d"
      }
    })
  }),
  Object.freeze({
    id: "oled",
    artisticForm: "artdeco",
    mode: "dark",
 icon: "",
    namePt: "Stage OLED · Concerto Preto",
    nameEn: "Stage OLED · Concert Black",
    subtitlePt: "Oud negro de concerto, ouro luminoso e alto contraste",
    subtitleEn: "Obsidian concert Oud, radiant gold & high contrast",
    metaColor: "#050507",
    swatches: ["#1e1c20", "#050507", "#f2c66d"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#2d2927",
        soundboardEdge: "#111012",
        ebony: "#07070a",
        ebonyLight: "#16161d",
        ebonyDark: "#000000",
        rosetteRing: "#f2c66d",
        inlayStripe: "#f5e9cf",
        sadaf: "#f2c66d",
        raqma: "#131116",
        bassString: "#f0b956",
        trebleString: "#f2f5fa"
      },
      pegbox: {
        woodLight: "#25242b",
        woodMid: "#131318",
        woodDark: "#050507",
        chamberTop: "#000000",
        chamberBot: "#0c0c11",
        purfling: "#f2c66d",
        purflingOpacity: "0.86",
        trim: "#f2c66d",
        pegLight: "#2c2a33",
        pegDark: "#09090d",
        collar: "#f5cc74",
        eye: "#ffffff",
        crownShape: "octagram"
      },
      gems: {
        root: ["#ff7878", "#dc2f2f", "#801212"],
        ghammaz: ["#ffe082", "#e5a624", "#825508"],
        fixed: ["#8bb8ff", "#3d74cc", "#1a3b75"],
        micro: ["#e7b8ff", "#a855f7", "#581c87"],
        sayr: "#f5cc74",
        sayrActive: "#e0b3ff"
      },
      staff: {
        bg: "#09090d",
        border: "rgba(242, 198, 109, 0.42)",
        staffLine: "rgba(245, 240, 232, 0.34)",
        clef: "#f2c66d",
        textMain: "#ffffff",
        textMuted: "#b3adb8",
        gold: "#f2c66d",
        plum: "#d8a8ff",
        plumSoft: "rgba(216, 168, 255, 0.18)",
        plumSolid: "#9d5be0",
        rootFill: "#ef4444",
        ghammazFill: "#eab308",
        fixedFill: "#60a5fa",
        microFill: "#c084fc",
        stemColor: "rgba(255, 255, 255, 0.78)",
        inspBg: "#12121a"
      }
    })
  }),
  Object.freeze({
    id: "timbuktu",
    artisticForm: "african",
    mode: "dark",
    icon: "",
    namePt: "Timbuktu · Savana & Ouro",
    nameEn: "Timbuktu · Savanna & Gold",
    subtitlePt: "Índigo profundo, ébano quente, ocre solar e terracota Ndebele",
    subtitleEn: "Deep indigo, warm ebony, solar ochre & Ndebele terracotta",
    metaColor: "#110d0b",
    swatches: ["#d89234", "#1b1412", "#c8522d"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#b96d34",
        soundboardEdge: "#612c14",
        ebony: "#181210",
        ebonyLight: "#2c201b",
        ebonyDark: "#0b0807",
        rosetteRing: "#e8b343",
        inlayStripe: "#f3e2be",
        sadaf: "#f5e6c8",
        raqma: "#2b1610",
        bassString: "#e09c3e",
        trebleString: "#ede4d4"
      },
      pegbox: {
        woodLight: "#5d2e17",
        woodMid: "#34180c",
        woodDark: "#150904",
        chamberTop: "#0a0503",
        chamberBot: "#1c0e08",
        purfling: "#f3dfb6",
        purflingOpacity: "0.84",
        trim: "#eab443",
        pegLight: "#4c2614",
        pegDark: "#180b05",
        collar: "#edb94a",
        eye: "#fff2d6",
        crownShape: "lozenge"
      },
      gems: {
        root: ["#f06d4f", "#c4381e", "#6e1b0c"],
        ghammaz: ["#f6c858", "#cf8d1b", "#704808"],
        fixed: ["#66a6b8", "#2d6d82", "#153a47"],
        micro: ["#e5a9f2", "#9e53b8", "#4d1f5e"],
        sayr: "#ebb546",
        sayrActive: "#e5a9f2"
      },
      staff: {
        bg: "#15100e",
        border: "rgba(232, 179, 67, 0.34)",
        staffLine: "rgba(243, 226, 190, 0.32)",
        clef: "#e8b343",
        textMain: "#f6ecdc",
        textMuted: "#bfa993",
        gold: "#e8b343",
        plum: "#e5a9f2",
        plumSoft: "rgba(229, 169, 242, 0.14)",
        plumSolid: "#9e53b8",
        rootFill: "#c4381e",
        ghammazFill: "#cf8d1b",
        fixedFill: "#66a6b8",
        microFill: "#c274d9",
        stemColor: "rgba(246, 236, 220, 0.72)",
        inspBg: "#1e1613"
      }
    })
  }),
  Object.freeze({
    id: "nahar",
    artisticForm: "egyptian",
    mode: "light",
 icon: "",
    namePt: "Nahar · Cairo Dourado",
    nameEn: "Nahar · Golden Cairo",
    subtitlePt: "Abeto mel envelhecido, jacarandá e pergaminho claro",
    subtitleEn: "Aged honey spruce, rosewood & warm parchment",
    metaColor: "#f4eee4",
    swatches: ["#d4a262", "#261710", "#8f5e1c"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#d6a464",
        soundboardEdge: "#95612c",
        ebony: "#251711",
        ebonyLight: "#38241b",
        ebonyDark: "#140c08",
        rosetteRing: "#b37b2c",
        inlayStripe: "#f6ecd8",
        sadaf: "#f2e4c8",
        raqma: "#452718",
        bassString: "#c78332",
        trebleString: "#f4efe6"
      },
      pegbox: {
        woodLight: "#784523",
        woodMid: "#4d2a13",
        woodDark: "#241207",
        chamberTop: "#120904",
        chamberBot: "#26150b",
        purfling: "#f5e3be",
        purflingOpacity: "0.80",
        trim: "#c98f36",
        pegLight: "#6f3c1e",
        pegDark: "#2a1408",
        collar: "#e3b254",
        eye: "#fff6e5",
        crownShape: "octagram"
      },
      gems: {
        root: ["#ea6363", "#b82828", "#6e1414"],
        ghammaz: ["#f0c15a", "#bd7915", "#693e06"],
        fixed: ["#6e8eb8", "#345480", "#1b304d"],
        micro: ["#c89cf0", "#7b3fa8", "#431b63"],
        sayr: "#a66c18",
        sayrActive: "#6b3f8c"
      },
      staff: {
        bg: "#faf5ec",
        border: "rgba(143, 94, 28, 0.34)",
        staffLine: "rgba(82, 60, 38, 0.42)",
        clef: "#8f5e1c",
        textMain: "#2b1e14",
        textMuted: "#6b5540",
        gold: "#8f5e1c",
        plum: "#6b3f8c",
        plumSoft: "rgba(107, 63, 140, 0.11)",
        plumSolid: "#6b3f8c",
        rootFill: "#c53030",
        ghammazFill: "#c6831c",
        fixedFill: "#3b5984",
        microFill: "#6b3f8c",
        stemColor: "rgba(43, 30, 20, 0.65)",
        inspBg: "#f3ebdd"
      }
    })
  }),
  Object.freeze({
    id: "andalus",
    artisticForm: "artnouveau",
    mode: "light",
 icon: "",
    namePt: "Al-Andalus · Córdoba",
    nameEn: "Al-Andalus · Córdoba",
    subtitlePt: "Cipreste solar, golpeador terracota & azul azulejo",
    subtitleEn: "Sunlit cypress, terracotta pickguard & tile cobalt",
    metaColor: "#f5efe7",
    swatches: ["#e3c492", "#b8502e", "#2b5c8f"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#e5c798",
        soundboardEdge: "#aa7947",
        ebony: "#2d1d16",
        ebonyLight: "#442c21",
        ebonyDark: "#190f0b",
        rosetteRing: "#b8502e",
        inlayStripe: "#f8f0e2",
        sadaf: "#5d93c4",
        raqma: "#6b2f1c",
        bassString: "#cc7a3d",
        trebleString: "#f7f3eb"
      },
      pegbox: {
        woodLight: "#8a4227",
        woodMid: "#5b2816",
        woodDark: "#2b1209",
        chamberTop: "#140804",
        chamberBot: "#2a130b",
        purfling: "#f4e5cc",
        purflingOpacity: "0.84",
        trim: "#d47344",
        pegLight: "#783a22",
        pegDark: "#2e140a",
        collar: "#e09a5c",
        eye: "#8bbbe8",
        crownShape: "octagram"
      },
      gems: {
        root: ["#eb7352", "#b83d1e", "#6e1f0d"],
        ghammaz: ["#f0bc68", "#c47c22", "#6e400c"],
        fixed: ["#669bd1", "#2b5c8f", "#173759"],
        micro: ["#7ec4cf", "#2a7f8f", "#144854"],
        sayr: "#b8502e",
        sayrActive: "#2b5c8f"
      },
      staff: {
        bg: "#fffaf3",
        border: "rgba(184, 80, 46, 0.34)",
        staffLine: "rgba(76, 56, 45, 0.38)",
        clef: "#b8502e",
        textMain: "#251a15",
        textMuted: "#765f50",
        gold: "#b8502e",
        plum: "#2b5c8f",
        plumSoft: "rgba(43, 92, 143, 0.12)",
        plumSolid: "#2b5c8f",
        rootFill: "#b83d1e",
        ghammazFill: "#c47c22",
        fixedFill: "#2b5c8f",
        microFill: "#2a7f8f",
        stemColor: "rgba(37, 26, 21, 0.68)",
        inspBg: "#f5ece0"
      }
    })
  }),
  Object.freeze({
    id: "brasilia",
    artisticForm: "vanguarda",
    mode: "light",
    icon: "",
    namePt: "Brasília · Vanguarda & Azulejo",
    nameEn: "Brasília · Avant-Garde & Tile",
    subtitlePt: "Cal luminoso, azul Athos Bulcão, amarelo solar e terracota marajoara",
    subtitleEn: "Luminous whitewash, Athos Bulcão cobalt, solar yellow & Marajoara clay",
    metaColor: "#f3f1eb",
    swatches: ["#1c5aa6", "#f4f1ea", "#d48a1c"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#e4d2b4",
        soundboardEdge: "#b39062",
        ebony: "#182436",
        ebonyLight: "#273954",
        ebonyDark: "#0f1724",
        rosetteRing: "#1f5da8",
        inlayStripe: "#f6f2e8",
        sadaf: "#f8f4ec",
        raqma: "#1d3557",
        bassString: "#c77d1e",
        trebleString: "#dbe4f0"
      },
      pegbox: {
        woodLight: "#2c4c78",
        woodMid: "#1a304f",
        woodDark: "#0e1b2e",
        chamberTop: "#0a1321",
        chamberBot: "#15253d",
        purfling: "#f2e6cf",
        purflingOpacity: "0.84",
        trim: "#dfa02e",
        pegLight: "#233d63",
        pegDark: "#0f1b2e",
        collar: "#e3a634",
        eye: "#fff8eb",
        crownShape: "lozenge"
      },
      gems: {
        root: ["#e3533b", "#b5331f", "#66180d"],
        ghammaz: ["#ebb434", "#bf8011", "#6b4404"],
        fixed: ["#3e7bc4", "#1d5394", "#0e2d54"],
        micro: ["#a668cf", "#6f3599", "#3b1757"],
        sayr: "#1f5da8",
        sayrActive: "#bf8011"
      },
      staff: {
        bg: "#faf8f3",
        border: "rgba(31, 93, 168, 0.28)",
        staffLine: "rgba(24, 36, 54, 0.28)",
        clef: "#1f5da8",
        textMain: "#162030",
        textMuted: "#54647a",
        gold: "#bf8011",
        plum: "#6f3599",
        plumSoft: "rgba(111, 53, 153, 0.12)",
        plumSolid: "#6f3599",
        rootFill: "#b5331f",
        ghammazFill: "#bf8011",
        fixedFill: "#1d5394",
        microFill: "#7c3fa8",
        stemColor: "rgba(22, 32, 48, 0.72)",
        inspBg: "#f2efe7"
      }
    })
  }),
  Object.freeze({
    id: "ukiyoe",
    artisticForm: "ukiyoe",
    mode: "light",
    icon: "",
    namePt: "Kyoto · Washi & Índigo",
    nameEn: "Kyoto · Washi & Indigo",
    subtitlePt: "Papel washi marfim, azul Aizome, ouro Kintsugi e selo vermelhão",
    subtitleEn: "Ivory washi paper, Aizome indigo, Kintsugi gold & vermilion seal",
    metaColor: "#f6f2e8",
    swatches: ["#21426b", "#f6f2e8", "#c84630"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#e8dac0",
        soundboardEdge: "#b89c72",
        ebony: "#1b2430",
        ebonyLight: "#2c394a",
        ebonyDark: "#10161f",
        rosetteRing: "#c79434",
        inlayStripe: "#faf5ea",
        sadaf: "#fcf8ef",
        raqma: "#23364f",
        bassString: "#c88d32",
        trebleString: "#e5ecf5"
      },
      pegbox: {
        woodLight: "#334b6b",
        woodMid: "#1f3047",
        woodDark: "#101a28",
        chamberTop: "#0b121c",
        chamberBot: "#172538",
        purfling: "#f7eedb",
        purflingOpacity: "0.82",
        trim: "#d49f3a",
        pegLight: "#7c2d20",
        pegDark: "#33110b",
        collar: "#e0ac44",
        eye: "#fff8eb",
        crownShape: "rosette"
      },
      gems: {
        root: ["#dd533c", "#b33320", "#63180c"],
        ghammaz: ["#e6b347", "#b87f14", "#664306"],
        fixed: ["#3e6999", "#21466e", "#102740"],
        micro: ["#9b68ba", "#6a3a8a", "#3a1b4f"],
        sayr: "#c79434",
        sayrActive: "#b33320"
      },
      staff: {
        bg: "#fcf9f2",
        border: "rgba(33, 66, 107, 0.26)",
        staffLine: "rgba(27, 36, 48, 0.28)",
        clef: "#21426b",
        textMain: "#1c232d",
        textMuted: "#5c6673",
        gold: "#b87f14",
        plum: "#6a3a8a",
        plumSoft: "rgba(106, 58, 138, 0.11)",
        plumSolid: "#6a3a8a",
        rootFill: "#b33320",
        ghammazFill: "#b87f14",
        fixedFill: "#21466e",
        microFill: "#7a479c",
        stemColor: "rgba(28, 35, 45, 0.72)",
        inspBg: "#f3eee3"
      }
    })
  }),
  Object.freeze({
    id: "manuscript",
    artisticForm: "bauhaus",
    mode: "light",
 icon: "",
    namePt: "Manuscript · Gravura",
    nameEn: "Manuscript · Engraving",
    subtitlePt: "Tampo marfim de estúdio, espelho grafite & tinta nítida",
    subtitleEn: "Studio ivory top, matte graphite neck & crisp ink",
    metaColor: "#f4f4f1",
    swatches: ["#e8e0ce", "#25282e", "#2c4a6e"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#eae2d0",
        soundboardEdge: "#c4b69a",
        ebony: "#252830",
        ebonyLight: "#363b47",
        ebonyDark: "#14161b",
        rosetteRing: "#8c5820",
        inlayStripe: "#f5f5f2",
        sadaf: "#cbd5e1",
        raqma: "#353942",
        bassString: "#9c6d38",
        trebleString: "#eef2f6"
      },
      pegbox: {
        woodLight: "#3d424d",
        woodMid: "#252830",
        woodDark: "#121418",
        chamberTop: "#0a0b0e",
        chamberBot: "#1c1f26",
        purfling: "#e8e4da",
        purflingOpacity: "0.80",
        trim: "#a36c2e",
        pegLight: "#3a3f4a",
        pegDark: "#15171c",
        collar: "#c49558",
        eye: "#f8fafc",
        crownShape: "lozenge"
      },
      gems: {
        root: ["#e35d5d", "#a82424", "#611111"],
        ghammaz: ["#e3b054", "#9e6616", "#593608"],
        fixed: ["#6688ad", "#2c4a6e", "#162940"],
        micro: ["#9b82c7", "#5c3f8f", "#311f52"],
        sayr: "#8c5820",
        sayrActive: "#2c4a6e"
      },
      staff: {
        bg: "#ffffff",
        border: "rgba(44, 74, 110, 0.28)",
        staffLine: "rgba(24, 26, 31, 0.36)",
        clef: "#181a1f",
        textMain: "#181a1f",
        textMuted: "#5e6673",
        gold: "#8c5820",
        plum: "#2c4a6e",
        plumSoft: "rgba(44, 74, 110, 0.10)",
        plumSolid: "#2c4a6e",
        rootFill: "#a82424",
        ghammazFill: "#9e6616",
        fixedFill: "#2c4a6e",
        microFill: "#5c3f8f",
        stemColor: "rgba(24, 26, 31, 0.72)",
        inspBg: "#f5f5f2"
      }
    })
  }),
  Object.freeze({
    id: "isfahan",
    artisticForm: "safavid",
    mode: "dark",
    icon: "",
    namePt: "Isfahan · Miniatura & Lápis",
    nameEn: "Isfahan · Miniature & Lapis",
    subtitlePt: "Lápis-lazúli safávida, ouro 24k, turquesa Firuze & romã",
    subtitleEn: "Safavid lapis lazuli, 24k gold, Firuze turquoise & pomegranate",
    metaColor: "#0b101c",
    swatches: ["#1a3566", "#dfb152", "#47b5ba"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#b89054",
        soundboardEdge: "#5c4223",
        ebony: "#10192b",
        ebonyLight: "#1d2c48",
        ebonyDark: "#080d18",
        rosetteRing: "#e2b557",
        inlayStripe: "#6fd1d4",
        sadaf: "#f2e5c6",
        raqma: "#1b2c4c",
        bassString: "#d9a44a",
        trebleString: "#dfeef7"
      },
      pegbox: {
        woodLight: "#263f6e",
        woodMid: "#152544",
        woodDark: "#0a1224",
        chamberTop: "#060b16",
        chamberBot: "#121f38",
        purfling: "#72d4d7",
        purflingOpacity: "0.82",
        trim: "#e6ba5e",
        pegLight: "#2a416b",
        pegDark: "#0e172a",
        collar: "#ecc46c",
        eye: "#f7eedb",
        crownShape: "octagram"
      },
      gems: {
        root: ["#f06e74", "#bd2f3c", "#6c1620"],
        ghammaz: ["#f5cf72", "#cf9423", "#704d0a"],
        fixed: ["#6ed1d5", "#2d8d94", "#15494e"],
        micro: ["#c6b4f8", "#7b5cc9", "#3d2674"],
        sayr: "#e6ba5e",
        sayrActive: "#6ed1d5"
      },
      staff: {
        bg: "#101727",
        border: "rgba(223, 177, 82, 0.34)",
        staffLine: "rgba(215, 226, 244, 0.32)",
        clef: "#dfb152",
        textMain: "#f3ecdd",
        textMuted: "#9aa9c4",
        gold: "#dfb152",
        plum: "#56c2c6",
        plumSoft: "rgba(86, 194, 198, 0.14)",
        plumSolid: "#2d8d94",
        rootFill: "#c93542",
        ghammazFill: "#cf9423",
        fixedFill: "#56c2c6",
        microFill: "#9d80e6",
        stemColor: "rgba(243, 236, 221, 0.72)",
        inspBg: "#162035"
      }
    })
  }),
  Object.freeze({
    id: "aleppo",
    artisticForm: "khatam",
    mode: "dark",
    icon: "",
    namePt: "Alepo · Marchetaria & Sadaf",
    nameEn: "Aleppo · Marquetry & Sadaf",
    subtitlePt: "Jacarandá-violeta, nogueira defumada, madrepérola & bronze",
    subtitleEn: "Violet rosewood, smoked walnut, cool mother-of-pearl & bronze",
    metaColor: "#120d11",
    swatches: ["#4a2a3f", "#d9a76a", "#e4dae8"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#b98d62",
        soundboardEdge: "#68422a",
        ebony: "#1a1218",
        ebonyLight: "#2c202a",
        ebonyDark: "#0d080c",
        rosetteRing: "#dcb076",
        inlayStripe: "#ece4f0",
        sadaf: "#efe8f2",
        raqma: "#382132",
        bassString: "#cfa063",
        trebleString: "#e6e2ee"
      },
      pegbox: {
        woodLight: "#573248",
        woodMid: "#341c2b",
        woodDark: "#190c14",
        chamberTop: "#0d060a",
        chamberBot: "#21121c",
        purfling: "#f0e7f4",
        purflingOpacity: "0.84",
        trim: "#deb074",
        pegLight: "#492c3e",
        pegDark: "#180d14",
        collar: "#e6bf86",
        eye: "#f9f3fc",
        crownShape: "octagram"
      },
      gems: {
        root: ["#ef7382", "#b83148", "#6b1727"],
        ghammaz: ["#f2cb7a", "#c48b34", "#6e4a12"],
        fixed: ["#9fb6d8", "#4d6b94", "#263a57"],
        micro: ["#e2c4f4", "#9c66c4", "#512b70"],
        sayr: "#deb074",
        sayrActive: "#d2a9e8"
      },
      staff: {
        bg: "#191217",
        border: "rgba(217, 167, 106, 0.32)",
        staffLine: "rgba(232, 222, 236, 0.30)",
        clef: "#d9a76a",
        textMain: "#f4eef2",
        textMuted: "#ab9aa6",
        gold: "#d9a76a",
        plum: "#c8a2d6",
        plumSoft: "rgba(200, 162, 214, 0.14)",
        plumSolid: "#8a5ea3",
        rootFill: "#c23950",
        ghammazFill: "#c48b34",
        fixedFill: "#89a4cc",
        microFill: "#c292df",
        stemColor: "rgba(244, 238, 242, 0.70)",
        inspBg: "#221820"
      }
    })
  }),
  Object.freeze({
    id: "chiaroscuro",
    artisticForm: "baroque",
    mode: "dark",
    icon: "",
    namePt: "Chiaroscuro · Alaúde Barroco",
    nameEn: "Chiaroscuro · Baroque Lute",
    subtitlePt: "Sombra queimada, carvalho antigo, ouro pictórico & carmim",
    subtitleEn: "Burnt umber, aged oak, painterly gold & Venetian carmine",
    metaColor: "#0f0b09",
    swatches: ["#7a4822", "#d89b44", "#b8453a"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#c48f4e",
        soundboardEdge: "#6e4219",
        ebony: "#1a110b",
        ebonyLight: "#2e2016",
        ebonyDark: "#0c0704",
        rosetteRing: "#dfa248",
        inlayStripe: "#efe0c4",
        sadaf: "#f2e2c4",
        raqma: "#3f2214",
        bassString: "#d18f3b",
        trebleString: "#ede3d2"
      },
      pegbox: {
        woodLight: "#693b1d",
        woodMid: "#3e210e",
        woodDark: "#1c0e05",
        chamberTop: "#0e0602",
        chamberBot: "#241308",
        purfling: "#f0deb9",
        purflingOpacity: "0.78",
        trim: "#dfa248",
        pegLight: "#542e16",
        pegDark: "#1b0d05",
        collar: "#e8b55d",
        eye: "#faf0dc",
        crownShape: "octagram"
      },
      gems: {
        root: ["#f06c5e", "#b8362a", "#6b1b14"],
        ghammaz: ["#f5ca6e", "#c98520", "#6e450a"],
        fixed: ["#8aa6bd", "#466885", "#22384c"],
        micro: ["#e5b3cf", "#a65585", "#5c2647"],
        sayr: "#e0a54b",
        sayrActive: "#d98276"
      },
      staff: {
        bg: "#17110d",
        border: "rgba(216, 155, 68, 0.34)",
        staffLine: "rgba(236, 220, 198, 0.30)",
        clef: "#d89b44",
        textMain: "#f5eadb",
        textMuted: "#ae9a85",
        gold: "#d89b44",
        plum: "#d4756a",
        plumSoft: "rgba(212, 117, 106, 0.14)",
        plumSolid: "#a6453b",
        rootFill: "#c43a2d",
        ghammazFill: "#c98520",
        fixedFill: "#7d9ab3",
        microFill: "#c97aa8",
        stemColor: "rgba(245, 234, 219, 0.70)",
        inspBg: "#211812"
      }
    })
  }),
  Object.freeze({
    id: "fez",
    artisticForm: "zellij",
    mode: "light",
    icon: "",
    namePt: "Fez · Zellij & Cedro",
    nameEn: "Fez · Zellij & Cedar",
    subtitlePt: "Estuque marfim Tadelakt, esmeralda Zellij & azul-Fez",
    subtitleEn: "Ivory Tadelakt stucco, Zellij emerald & Fez cobalt",
    metaColor: "#f2efe6",
    swatches: ["#0f6b56", "#214e8a", "#c9954c"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#d2a264",
        soundboardEdge: "#8d5d2b",
        ebony: "#182822",
        ebonyLight: "#283e36",
        ebonyDark: "#0d1713",
        rosetteRing: "#147a63",
        inlayStripe: "#f3ecdc",
        sadaf: "#f5f0e2",
        raqma: "#1d453b",
        bassString: "#c2863a",
        trebleString: "#f4f2ea"
      },
      pegbox: {
        woodLight: "#235447",
        woodMid: "#15362e",
        woodDark: "#0a1c17",
        chamberTop: "#071310",
        chamberBot: "#122c25",
        purfling: "#f2ead6",
        purflingOpacity: "0.84",
        trim: "#c99445",
        pegLight: "#3e4b45",
        pegDark: "#141f1b",
        collar: "#d9a857",
        eye: "#faf6ec",
        crownShape: "octagram"
      },
      gems: {
        root: ["#e6635c", "#b32c28", "#6b1513"],
        ghammaz: ["#eab852", "#b37416", "#663f08"],
        fixed: ["#3fa68f", "#136e5a", "#093d31"],
        micro: ["#789ee0", "#275394", "#142c54"],
        sayr: "#0f6b56",
        sayrActive: "#214e8a"
      },
      staff: {
        bg: "#fbf9f3",
        border: "rgba(15, 107, 86, 0.30)",
        staffLine: "rgba(24, 48, 40, 0.36)",
        clef: "#0f6b56",
        textMain: "#132520",
        textMuted: "#4b655c",
        gold: "#0f6b56",
        plum: "#214e8a",
        plumSoft: "rgba(33, 78, 138, 0.11)",
        plumSolid: "#214e8a",
        rootFill: "#b82e29",
        ghammazFill: "#b37416",
        fixedFill: "#136e5a",
        microFill: "#214e8a",
        stemColor: "rgba(19, 37, 32, 0.68)",
        inspBg: "#f2eee3"
      }
    })
  }),
  Object.freeze({
    id: "tezhip",
    artisticForm: "tezhip",
    mode: "light",
    icon: "",
    namePt: "Tezhip · Ouro & Tulipa",
    nameEn: "Tezhip · Gold & Tulip",
    subtitlePt: "Papel Ahar creme, sépia caligráfica, ouro fosco & tulipa Lale",
    subtitleEn: "Warm Ahar paper, calligraphic sepia, matte gold & Lale tulip red",
    metaColor: "#f5efe4",
    swatches: ["#9c2f2f", "#b88a35", "#3d2b22"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#d9b179",
        soundboardEdge: "#9c6d39",
        ebony: "#261a15",
        ebonyLight: "#3b2a22",
        ebonyDark: "#140d0a",
        rosetteRing: "#b8862e",
        inlayStripe: "#f8efdc",
        sadaf: "#f6ecd6",
        raqma: "#692222",
        bassString: "#bf8134",
        trebleString: "#f7f1e6"
      },
      pegbox: {
        woodLight: "#6f2e2b",
        woodMid: "#471c1a",
        woodDark: "#240d0c",
        chamberTop: "#140706",
        chamberBot: "#2c1110",
        purfling: "#f4e1b8",
        purflingOpacity: "0.84",
        trim: "#c9963b",
        pegLight: "#593529",
        pegDark: "#21120d",
        collar: "#dfb156",
        eye: "#fff6e5",
        crownShape: "octagram"
      },
      gems: {
        root: ["#e35d5d", "#a32727", "#611313"],
        ghammaz: ["#ecc060", "#b57d18", "#664308"],
        fixed: ["#6d8fb0", "#325678", "#1a3147"],
        micro: ["#c28ed9", "#784294", "#422054"],
        sayr: "#9c2f2f",
        sayrActive: "#7d5818"
      },
      staff: {
        bg: "#fcf8f0",
        border: "rgba(156, 47, 47, 0.28)",
        staffLine: "rgba(58, 40, 30, 0.36)",
        clef: "#9c2f2f",
        textMain: "#241914",
        textMuted: "#685244",
        gold: "#9c2f2f",
        plum: "#7d5818",
        plumSoft: "rgba(125, 88, 24, 0.12)",
        plumSolid: "#7d5818",
        rootFill: "#a32727",
        ghammazFill: "#9e6b14",
        fixedFill: "#325678",
        microFill: "#784294",
        stemColor: "rgba(36, 25, 20, 0.68)",
        inspBg: "#f3ece0"
      }
    })
  }),
  Object.freeze({
    id: "kufic",
    artisticForm: "kufic",
    mode: "light",
    icon: "",
    namePt: "Kufic · Caligrafia & Pedra",
    nameEn: "Kufic · Calligraphy & Stone",
    subtitlePt: "Travertino claro, nanquim carvão, turquesa mineral & bronze",
    subtitleEn: "Warm travertine, charcoal ink, mineral turquoise & brushed bronze",
    metaColor: "#efede8",
    swatches: ["#1d5d66", "#232629", "#9e7440"],
    luthier: Object.freeze({
      palette: {
        soundboard: "#d7ccb9",
        soundboardEdge: "#9c8f7a",
        ebony: "#1e2226",
        ebonyLight: "#31373d",
        ebonyDark: "#101214",
        rosetteRing: "#1f6a73",
        inlayStripe: "#f4f2ed",
        sadaf: "#f2efe8",
        raqma: "#28363a",
        bassString: "#a87e45",
        trebleString: "#f4f3ef"
      },
      pegbox: {
        woodLight: "#38444a",
        woodMid: "#222a2e",
        woodDark: "#111517",
        chamberTop: "#0a0d0e",
        chamberBot: "#1a2024",
        purfling: "#ebe7de",
        purflingOpacity: "0.84",
        trim: "#26747e",
        pegLight: "#3d4247",
        pegDark: "#171a1c",
        collar: "#b88a4d",
        eye: "#f7f5f0",
        crownShape: "octagram"
      },
      gems: {
        root: ["#dc5e56", "#a82d26", "#631713"],
        ghammaz: ["#d9a74f", "#9e6b18", "#593b0a"],
        fixed: ["#3e9ba6", "#1b626b", "#0d383d"],
        micro: ["#8d82c9", "#51468f", "#2c2454"],
        sayr: "#1d5d66",
        sayrActive: "#7a572c"
      },
      staff: {
        bg: "#f9f8f5",
        border: "rgba(29, 93, 102, 0.30)",
        staffLine: "rgba(24, 26, 28, 0.36)",
        clef: "#1d5d66",
        textMain: "#181a1c",
        textMuted: "#545b63",
        gold: "#1d5d66",
        plum: "#7a572c",
        plumSoft: "rgba(122, 87, 44, 0.12)",
        plumSolid: "#7a572c",
        rootFill: "#a82d26",
        ghammazFill: "#9e6b18",
        fixedFill: "#1b626b",
        microFill: "#51468f",
        stemColor: "rgba(24, 26, 28, 0.72)",
        inspBg: "#eeece6"
      }
    })
  })
]);

export function resolveStudioTheme(idOrMode) {
  const key = String(idOrMode || "").trim().toLowerCase();
  const exact = STUDIO_THEMES.find((t) => t.id === key);
  if (exact) return exact;
  if (key === "light") return STUDIO_THEMES.find((t) => t.id === "nahar") || STUDIO_THEMES[4];
  return STUDIO_THEMES[0];
}

export function getActiveStudioTheme() {
  if (typeof document !== "undefined") {
    const pal = document.documentElement.getAttribute("data-palette") || document.body?.getAttribute("data-palette");
    if (pal) return resolveStudioTheme(pal);
    const mode = document.documentElement.getAttribute("data-theme") || document.body?.getAttribute("data-theme");
    if (mode) return resolveStudioTheme(mode);
  }
  return STUDIO_THEMES[0];
}

export function loadSavedThemePalette(fallbackMode = "dark") {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const saved = window.localStorage.getItem(THEME_PALETTE_STORAGE_KEY);
      if (saved) return resolveStudioTheme(saved);
    }
  } catch {}
  return resolveStudioTheme(fallbackMode === "light" ? "nahar" : "layl");
}

export function saveThemePalette(themeId) {
  const theme = resolveStudioTheme(themeId);
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(THEME_PALETTE_STORAGE_KEY, theme.id);
      window.localStorage.setItem("oud_theme_pref", theme.mode);
    }
  } catch {}
  return theme;
}

export function applyStudioThemeToDom(themeId) {
  const theme = resolveStudioTheme(themeId);
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme.mode);
    document.documentElement.setAttribute("data-palette", theme.id);
    if (document.body) {
      document.body.setAttribute("data-theme", theme.mode);
      document.body.setAttribute("data-palette", theme.id);
      document.body.classList.toggle("theme-light", theme.mode === "light");
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme.metaColor);
  }
  return theme;
}
