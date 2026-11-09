/**
 * sectionGatingEngine.ts
 * Manages section unlocking based on phase rank, audio keyword triggers,
 * and pauses typing at locked section boundaries.
 */
import { SectionBoundary } from "./sectionBoundaryParser";

export interface SectionGateCheckParams {
  currentTarget: string;
  currentIndex: number;
  boundaries: SectionBoundary[];
  unlockedIndex: number;
  currentPhaseRank: number;
  speech: string;
  isAcademicNotes: boolean;
}

export interface SectionGateResult {
  nextUnlockedIndex: number;
  pauseAtIndex?: number;
}

export function checkSectionGate(params: SectionGateCheckParams): SectionGateResult {
  const { currentTarget, currentIndex, boundaries, currentPhaseRank, speech, isAcademicNotes } = params;
  let nextUnlockedIndex = params.unlockedIndex;

  if (isAcademicNotes || currentPhaseRank >= 5) {
    return { nextUnlockedIndex: boundaries.length };
  }

  // Check which sections can be unlocked by rank or spoken keywords
  for (let i = 0; i < boundaries.length; i++) {
    const b = boundaries[i];
    if (b.requiredPhaseRank <= currentPhaseRank) {
      nextUnlockedIndex = Math.max(nextUnlockedIndex, i + 1);
    } else if (speech && b.keywords.some((kw) => speech.includes(kw))) {
      nextUnlockedIndex = Math.max(nextUnlockedIndex, i + 1);
    }
  }

  // Check if current index has reached a locked boundary
  if (boundaries.length > 0 && currentIndex < currentTarget.length) {
    for (let i = 0; i < boundaries.length; i++) {
      if (i >= nextUnlockedIndex && currentIndex >= boundaries[i].index) {
        const b = boundaries[i];
        const keywordMatched = speech && b.keywords.some((kw) => speech.includes(kw));
        if (keywordMatched || b.requiredPhaseRank <= currentPhaseRank) {
          nextUnlockedIndex = Math.max(nextUnlockedIndex, i + 1);
        } else {
          return { nextUnlockedIndex, pauseAtIndex: boundaries[i].index };
        }
      }
    }
  }

  return { nextUnlockedIndex };
}
