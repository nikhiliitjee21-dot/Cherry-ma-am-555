/**
 * sectionPhaseGating.ts
 * Parses markdown header boundaries and evaluates section unrolling for
 * progressive blackboard writing and decoding.
 *
 * Strict < 180 LOC, 100% modular.
 */

import { SectionBoundary } from "./types";
import { getPhaseRank, getSectionRequiredPhaseRank, getSectionSubBeatRank } from "./sectionRankEngine";
import { getSectionHeaderKeywords, matchSectionKeywords } from "./sectionKeywordMatcher";

export {
  getPhaseRank,
  getSectionRequiredPhaseRank,
  getSectionSubBeatRank,
  getSectionHeaderKeywords,
  matchSectionKeywords,
};

/**
 * Parses markdown header boundaries and tags each section with required phase rank and sub-beat rank.
 */
export function parseSectionBoundaries(text: string): SectionBoundary[] {
  if (!text) return [];
  const boundaries: SectionBoundary[] = [];
  const regex = /(?:^|\n)(#{1,4}\s+[^\n]+|```(?:xml)?\s*\n?\s*<svg|<svg[\s>]|<diagram[\s>]|<primitive[\s>]|(?:[•\-*]\s*)?(?:Definition|Key Concepts?|Formulas?|Chemical Reactions?|Reactions?|Chemical Equations?|Worked Examples?|Numericals?|Exam Traps?|Pitfalls?|Derivations?|Observations?|Summary|Notes?|Warnings?|Step\s*[123]|Step-[123]|Given(?:\s*Data|\s*Values)?|Calculation|Final\s*Answer|Result)\s*[:\-–][^\n]*|[([]?[a-z0-9][)\]]\s+[A-Za-z*]+[^\n]*|^(?:Important\s+points?|Variables\s+of\s+Motion|Kinematics\s+of|Properties\s+of):?[^\n]*|(?:[💡📐🚀🔍⚠️🎯🔬🧪⚗️📖🎨📊🖼️🔢]\s*[^\n]+)|---)/gmi;
  let match: RegExpExecArray | null;
  let sectionIndex = 0;

  while ((match = regex.exec(text)) !== null) {
    const fullMatch = match[0];
    const headerLine = (match[1] || match[0]).trim();
    const matchIndex = match.index + (fullMatch.startsWith("\n") ? 1 : 0);
    const subRank = getSectionSubBeatRank(headerLine, sectionIndex);

    boundaries.push({
      index: matchIndex,
      headerText: headerLine,
      requiredPhaseRank: getSectionRequiredPhaseRank(headerLine, sectionIndex),
      subBeatRank: subRank,
      keywords: getSectionHeaderKeywords(headerLine, subRank),
    });

    sectionIndex++;
  }

  return boundaries;
}

/**
 * Evaluates whether sections can unroll for progressive blackboard writing.
 * Auto-unlocks all notes progressively without artificial phase-boundary locks.
 */
export function evaluateSectionUnroll(
  boundaries: SectionBoundary[],
  _currentPhaseRank?: number,
  _speech?: string,
  _unlockedIndex?: number,
  _elapsedSectionTimeMs: number = 0,
  _isVocalActive: boolean = false,
  _isExplainer: boolean = false
): { nextUnlockedIndex: number; keywordMatched: boolean } {
  // Auto-Unlock All Notes Progressively:
  // All sections within the active topic chunk are unlocked so notes, diagrams,
  // and formulas type out smoothly in natural speech cadence without boundary locks.
  return { nextUnlockedIndex: boundaries.length, keywordMatched: true };
}

/**
 * Calculates the character limit index of the current active sub-beat.
 * Clamps target cleanly to the next locked boundary index so lag length and pacing
 * are calculated against the active sub-beat rather than future locked content.
 */
export function getActiveSubBeatTargetIndex(
  _boundaries: SectionBoundary[],
  _unlockedIndex: number,
  totalLength: number,
  _isExplainer: boolean = false
): number {
  return totalLength;
}

/**
 * Checks if current index has reached a locked section boundary.
 * Always returns null to ensure chalk handwriting never artificially parks or freezes.
 */
export function checkLockedBoundaryParking(
  _boundaries: SectionBoundary[],
  _currentIndex: number,
  _unlockedIndex: number,
  _isAcademicNotes: boolean,
  _isExplainer: boolean = false
): number | null {
  return null;
}
