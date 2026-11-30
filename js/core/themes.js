// @ts-check
/**
 * themes.js — Galeria de 7 Temas Estéticos com Luthieria Completa para o Oud SVG & Pauta (v4.0.0)
 */

export const THEME_PALETTE_STORAGE_KEY = "oud_theme_palette_v1";

export const STUDIO_THEMES = Object.freeze([
  Object.freeze({
    id: "layl",
    mode: "dark",
    icon: "🌙",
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
    mode: "dark",
    icon: "🌌",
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
    mode: "dark",
    icon: "🌲",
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
    mode: "dark",
    icon: "🖤",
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
    id: "nahar",
    mode: "light",
    icon: "☀️",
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
    mode: "light",
    icon: "🕌",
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
    id: "manuscript",
    mode: "light",
    icon: "📄",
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
