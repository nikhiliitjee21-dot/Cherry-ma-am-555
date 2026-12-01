/**
 * useAppTheme.ts
 * Manages blackboard theme preference, local storage sync, and active color tokens.
 */
import { useState, useCallback } from "react";
import { THEME_CONFIGS, ThemeType } from "../../types";

interface UseAppThemeParams {
  addToast: (message: string, type: "info" | "success" | "error") => void;
}

export function useAppTheme({ addToast }: UseAppThemeParams) {
  const [theme, setTheme] = useState<ThemeType>(() => {
    try {
      const saved = localStorage.getItem("preferred_classroom_theme");
      if (saved === "notebook" || saved === "emerald") {
        return saved;
      }
    } catch (_) {}
    return "notebook";
  });

  const handleThemeChange = useCallback(
    (newTheme?: ThemeType) => {
      const appliedTheme: ThemeType = newTheme === "notebook" ? "notebook" : "emerald";
      setTheme(appliedTheme);
      try {
        localStorage.setItem("preferred_classroom_theme", appliedTheme);
      } catch (_) {}
      const label = appliedTheme === "notebook" ? "Ruled Notebook Paper 📝" : "Socratic Emerald Chalkboard 🌿";
      addToast(`Board theme: ${label}`, "success");
    },
    [addToast]
  );

  const activeColors = THEME_CONFIGS[theme] || THEME_CONFIGS.emerald;

  return {
    theme,
    setTheme,
    handleThemeChange,
    activeColors,
  };
}
