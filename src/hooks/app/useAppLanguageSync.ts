/**
 * useAppLanguageSync.ts
 * Bidirectional state synchronizer between active UI language and Cherry Ma'am's teaching medium.
 * Strict < 100 LOC.
 */
import { useEffect, useRef } from "react";
import type { AppLanguage } from "../../theme/typography/types";
import { resolveLanguageToMedium, resolveMediumToLanguage } from "../../utils/languageResolver";

interface UseAppLanguageSyncProps {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  studentDetails: any;
  setStudentDetails?: (fn: (prev: any) => any) => void;
}

export function useAppLanguageSync({
  language,
  setLanguage,
  studentDetails,
  setStudentDetails,
}: UseAppLanguageSyncProps) {
  const prevLangRef = useRef<string>(language);
  const prevMediumRef = useRef<string | undefined>(studentDetails?.mediumOfLearning);

  useEffect(() => {
    const medium = studentDetails?.mediumOfLearning;

    // Case 1: User explicitly changed UI language
    if (prevLangRef.current !== language) {
      prevLangRef.current = language;
      const matchingMedium = resolveLanguageToMedium(language);
      if (matchingMedium && medium !== matchingMedium && medium !== "Hinglish") {
        prevMediumRef.current = matchingMedium;
        setStudentDetails?.((prev: any) => ({
          ...prev,
          mediumOfLearning: matchingMedium,
        }));
      }
      return;
    }

    // Case 2: User explicitly changed learning medium or studentDetails arrived
    if (medium && prevMediumRef.current !== medium) {
      prevMediumRef.current = medium;
      const matchingLang = resolveMediumToLanguage(medium);
      if (matchingLang !== language) {
        prevLangRef.current = matchingLang;
        setLanguage(matchingLang);
      }
    }
  }, [language, studentDetails?.mediumOfLearning, setLanguage, setStudentDetails]);
}
