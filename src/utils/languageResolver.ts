/**
 * languageResolver.ts
 * Unified resolution and synchronization between academic medium of learning and UI language.
 * Strict < 100 LOC.
 */
import { AppLanguage, SUPPORTED_LANGUAGES } from "../theme/typography/types";
import { applyDocumentFont } from "../theme/typography/fontEngine";

export const STORAGE_KEY_UI_LANGUAGE = "cherry_ui_language";

/**
 * Maps the academic medium of learning chosen during enrollment to the UI AppLanguage.
 * "Hinglish" defaults to English ("en") navigation with Hinglish teacher audio,
 * whereas "Hindi" maps to pure Hindi ("hi").
 */
export function resolveMediumToLanguage(medium?: string | null): AppLanguage {
  if (!medium) return "en";
  const normalized = medium.trim().toLowerCase();

  if (normalized === "hindi" || normalized === "शुद्ध हिंदी") {
    return "hi";
  }
  if (normalized === "bengali" || normalized.includes("বাংলা") || normalized === "bn") {
    return "bn";
  }
  if (
    normalized === "odia" ||
    normalized === "odisha" ||
    normalized.includes("ଓଡ଼ିଆ") ||
    normalized === "or"
  ) {
    return "or";
  }
  if (normalized === "marathi" || normalized.includes("मराठी") || normalized === "mr") {
    return "mr";
  }
  // English, Hinglish, and defaults map to "en"
  return "en";
}

/**
 * Reverse mapping from AppLanguage code to human-readable medium label.
 */
export function resolveLanguageToMedium(lang: AppLanguage): string {
  switch (lang) {
    case "hi":
      return "Hindi";
    case "bn":
      return "Bengali";
    case "or":
      return "Odisha";
    case "mr":
      return "Marathi";
    case "en":
    default:
      return "English";
  }
}

/**
 * Synchronizes UI language across localStorage, document attributes, typography, and CustomEvent.
 */
export function syncLanguagePreference(targetLang: AppLanguage): void {
  const isValid = SUPPORTED_LANGUAGES.some((item) => item.code === targetLang);
  const langToSet: AppLanguage = isValid ? targetLang : "en";

  try {
    localStorage.setItem(STORAGE_KEY_UI_LANGUAGE, langToSet);
  } catch (err) {
    console.warn("[languageResolver] Failed to write localStorage:", err);
  }

  try {
    if (typeof document !== "undefined") {
      document.documentElement.lang = langToSet;
      document.documentElement.setAttribute("data-lang", langToSet);
    }
  } catch (_) {}

  try {
    applyDocumentFont(langToSet);
  } catch (_) {}

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("cherry_language_changed", {
        detail: { language: langToSet },
      })
    );
  }
}
