/**
 * useLineDecodingSpotlight.ts
 * Visual Eye-Tracking & Active Line Spotlight Hook for Cherry Ma'am's Line-by-Line Teaching.
 * Spotlight glow disabled (Option B) for clean blackboard readability.
 *
 * Strict < 40 LOC, 100% modular.
 */

import { useMemo } from "react";

export interface LineDecodingSpotlight {
  activeLineText?: string;
  isDecodingActive: boolean;
  spotlightLabel: string;
  spotlightScore: number;
}

export function useLineDecodingSpotlight(
  _boardText: string,
  _latestSpeech?: string
): LineDecodingSpotlight {
  return useMemo(() => ({
    activeLineText: undefined,
    isDecodingActive: false,
    spotlightLabel: "",
    spotlightScore: 0,
  }), []);
}
