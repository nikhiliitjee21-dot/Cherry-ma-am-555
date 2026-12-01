/**
 * types.ts
 * Type definitions for multilingual UI typography and script support.
 * Strict < 100 LOC.
 */

export type AppLanguage = "en" | "hi" | "bn" | "or" | "mr";

export interface LanguageOption {
  code: AppLanguage;
  name: string;
  nativeLabel: string;
  script: string;
  boardHint: string;
  fontFamily: string;
  fontClass: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: "en",
    name: "English",
    nativeLabel: "English",
    script: "Latin",
    boardHint: "CBSE / ICSE / General",
    fontFamily: "'Outfit', -apple-system, sans-serif",
    fontClass: "font-outfit",
  },
  {
    code: "hi",
    name: "Hindi",
    nativeLabel: "हिंदी",
    script: "देवनागरी",
    boardHint: "UP / Bihar / MP / Rajasthan Board",
    fontFamily: "'Noto Sans Devanagari', 'Outfit', sans-serif",
    fontClass: "font-devanagari",
  },
  {
    code: "bn",
    name: "Bengali",
    nativeLabel: "বাংলা",
    script: "বাংলা লিপি",
    boardHint: "WBBSE / West Bengal Board",
    fontFamily: "'Noto Sans Bengali', 'Outfit', sans-serif",
    fontClass: "font-bengali",
  },
  {
    code: "or",
    name: "Odia",
    nativeLabel: "ଓଡ଼ିଆ",
    script: "ଓଡ଼ିଆ ଲିପି",
    boardHint: "BSE Odisha Board",
    fontFamily: "'Noto Sans Oriya', 'Noto Sans Odia', 'Outfit', sans-serif",
    fontClass: "font-odia",
  },
  {
    code: "mr",
    name: "Marathi",
    nativeLabel: "मराठी",
    script: "मराठी देवनागरी",
    boardHint: "Maharashtra State Board",
    fontFamily: "'Noto Sans Devanagari', 'Outfit', sans-serif",
    fontClass: "font-devanagari",
  },
];
