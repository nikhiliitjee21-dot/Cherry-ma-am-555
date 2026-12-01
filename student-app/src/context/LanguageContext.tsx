/**
 * LanguageContext.tsx
 * Context provider managing active UI language, typography fonts, and translation helper.
 * Strict < 100 LOC.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { AppLanguage, LanguageOption, SUPPORTED_LANGUAGES } from "../theme/typography/types";
import { applyDocumentFont, getLanguageConfig } from "../theme/typography/fontEngine";
import { getTranslation, TranslationKey } from "../i18n";
import { resolveMediumToLanguage } from "../utils/languageResolver";

interface LanguageContextType {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: (key: TranslationKey) => string;
  languageConfig: LanguageOption;
  supportedLanguages: LanguageOption[];
}

const STORAGE_KEY = "cherry_ui_language";

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as AppLanguage;
      if (saved && SUPPORTED_LANGUAGES.some((item) => item.code === saved)) {
        return saved;
      }

      // Seamlessly inherit from existing student profile medium if available
      const savedProfile = localStorage.getItem("cherry_student_profile");
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        const med = parsed?.mediumOfLearning;
        if (med) return resolveMediumToLanguage(med);
      }
    } catch {
      // Ignore
    }
    return "en"; // Default English
  });

  useEffect(() => {
    applyDocumentFont(language);
  }, [language]);

  useEffect(() => {
    const handleCustomChange = (e: any) => {
      const newLang = e?.detail?.language || (typeof e?.detail === "string" ? e.detail : undefined);
      if (newLang && SUPPORTED_LANGUAGES.some((item) => item.code === newLang) && newLang !== language) {
        setLanguageState(newLang);
        applyDocumentFont(newLang);
      }
    };
    window.addEventListener("cherry_language_changed", handleCustomChange);
    return () => window.removeEventListener("cherry_language_changed", handleCustomChange);
  }, [language]);

  const setLanguage = useCallback((lang: AppLanguage) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore
    }
    applyDocumentFont(lang);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("cherry_language_changed", { detail: { language: lang } }));
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => {
      return getTranslation(language, key);
    },
    [language]
  );

  const languageConfig = getLanguageConfig(language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        languageConfig,
        supportedLanguages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
