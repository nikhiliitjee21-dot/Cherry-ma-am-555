/**
 * usePredictionPollState.ts
 * Manages active selection, voting state, and local persistence for Socratic Polls.
 * Modular layer: Board Hooks
 */

import { useState, useEffect, useCallback } from "react";

export interface UsePredictionPollStateResult {
  selectedOption: string | null;
  hasVoted: boolean;
  handleSelectOption: (optionId: string) => void;
}

export const usePredictionPollState = (pollId: string): UsePredictionPollStateResult => {
  const storageKey = `socratic_poll_${pollId}`;

  const [selectedOption, setSelectedOption] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem(storageKey);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(storageKey);
      if (stored && stored !== selectedOption) {
        setSelectedOption(stored);
      }
    } catch {
      // Ignore session storage errors
    }
  }, [storageKey, selectedOption]);

  const handleSelectOption = useCallback((optionId: string) => {
    setSelectedOption(optionId);
    try {
      sessionStorage.setItem(storageKey, optionId);
    } catch {
      // Ignore
    }
  }, [storageKey]);

  return {
    selectedOption,
    hasVoted: selectedOption !== null,
    handleSelectOption,
  };
};
