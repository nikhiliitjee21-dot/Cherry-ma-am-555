/**
 * analyticsNavigationStore.ts
 * Lightweight decoupled store for Cognitive Analytics navigation state.
 * Synchronizes the unified top navigation bar with the active diagnostic module.
 */
import { useState, useEffect } from "react";

let currentActiveModule: string | null = null;
const moduleListeners = new Set<(mod: string | null) => void>();

export const setAnalyticsActiveModule = (mod: string | null) => {
  currentActiveModule = mod;
  moduleListeners.forEach((listener) => listener(mod));
};

export const getAnalyticsActiveModule = () => currentActiveModule;

export const useAnalyticsActiveModule = () => {
  const [activeModule, setActiveModuleState] = useState<string | null>(currentActiveModule);

  useEffect(() => {
    moduleListeners.add(setActiveModuleState);
    return () => {
      moduleListeners.delete(setActiveModuleState);
    };
  }, []);

  return [activeModule, setAnalyticsActiveModule] as const;
};
