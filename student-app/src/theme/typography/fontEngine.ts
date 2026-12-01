/**
 * fontEngine.ts
 * Manages runtime typography font injection and data attributes.
 * Strict < 100 LOC.
 */

import { AppLanguage, SUPPORTED_LANGUAGES, LanguageOption } from "./types";

export const getLanguageConfig = (lang: AppLanguage): LanguageOption => {
  return (
    SUPPORTED_LANGUAGES.find((item) => item.code === lang) ||
    SUPPORTED_LANGUAGES[0]
  );
};

export const applyDocumentFont = (lang: AppLanguage): void => {
  if (typeof document === "undefined") return;

  const config = getLanguageConfig(lang);
  const root = document.documentElement;
  const body = document.body;

  // Set data attributes for fine-tuned CSS targeting
  root.setAttribute("data-app-lang", config.code);
  root.setAttribute("data-app-font", config.fontClass);
  root.setAttribute("lang", config.code);
  if (body) {
    body.setAttribute("data-app-lang", config.code);
  }

  // Set CSS custom variable for active UI font
  root.style.setProperty("--app-ui-font", config.fontFamily);
  root.style.fontFamily = config.fontFamily;
  if (body) {
    body.style.fontFamily = config.fontFamily;
  }
};
