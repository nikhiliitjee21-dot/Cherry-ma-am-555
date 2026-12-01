/**
 * index.ts
 * Unified i18n lookup engine. Fallback to English guaranteed.
 * Strict < 100 LOC.
 */

import { AppLanguage } from "../theme/typography/types";
import { UiTranslations, TranslationKey } from "./types";
import { englishTranslations } from "./locales/english";
import { hindiTranslations } from "./locales/hindi";
import { bengaliTranslations } from "./locales/bengali";
import { odiaTranslations } from "./locales/odia";
import { marathiTranslations } from "./locales/marathi";

const DICTIONARY_MAP: Record<AppLanguage, UiTranslations> = {
  en: englishTranslations,
  hi: hindiTranslations,
  bn: bengaliTranslations,
  or: odiaTranslations,
  mr: marathiTranslations,
};

export const getTranslation = (lang: AppLanguage, key: TranslationKey): string => {
  const dict = DICTIONARY_MAP[lang] || englishTranslations;
  return dict[key] || englishTranslations[key] || String(key);
};

export * from "./types";
