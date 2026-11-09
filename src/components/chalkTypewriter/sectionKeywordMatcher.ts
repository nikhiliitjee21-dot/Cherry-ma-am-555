/**
 * sectionKeywordMatcher.ts
 * Extracts vocal alignment keywords for sequential chalkboard sub-beat unlocking.
 *
 * Strict < 100 LOC, 100% modular.
 */

import { isSvgTagBoundary, isPollHeaderBoundary, getIntroBeatKeywords } from "./introBeatGating";
import { getConceptSubBeatKeywords } from "./conceptSubBeatKeywords";
import { getExampleSubBeatKeywords, isExampleSectionHeader } from "./exampleSubBeatKeywords";
import { getDoubtSubBeatKeywords, isDoubtSectionHeader } from "./doubtSubBeatKeywords";

export function getSectionHeaderKeywords(headerText: string, subBeatRank?: number): string[] {
  if (isPollHeaderBoundary(headerText)) {
    return getIntroBeatKeywords(3);
  }

  if (isSvgTagBoundary(headerText)) {
    return getIntroBeatKeywords(2);
  }

  const lower = headerText.toLowerCase();

  // Phase 4: Doubt Solver & Concept Fortification Sub-Beats
  if (isDoubtSectionHeader(lower)) {
    const doubtKeywords = getDoubtSubBeatKeywords(subBeatRank || 1, lower);
    if (doubtKeywords) {
      return doubtKeywords;
    }
  }

  // Phase 3: Worked Example Sub-Beats (1: Problem & Given Data, 2: Step 1 Substitution, 3: Step 2 Calculation & Trap)
  if (isExampleSectionHeader(lower)) {
    const exampleKeywords = getExampleSubBeatKeywords(subBeatRank || 1, lower);
    if (exampleKeywords) {
      return exampleKeywords;
    }
  }

  // Phase 2: Concept Phase Sub-Beats (1: Definition, 2: Key Concepts, 3: Formula)
  const conceptKeywords = getConceptSubBeatKeywords(subBeatRank || 1, lower);
  if (conceptKeywords) {
    return conceptKeywords;
  }

  // Pitfalls & Traps (Phase 3 Exam Trap Alert)
  if (subBeatRank === 5 || lower.includes("pitfall") || lower.includes("trap") || lower.includes("⚠️") || lower.includes("mistake")) {
    return [
      "pitfall", "exam trap", "common mistake", "examiner", "number katenge", "warning", "galti"
    ];
  }

  if (lower.includes("poll") || lower.includes("prediction") || lower.includes("❓")) {
    return ["prediction poll", "sawaal", "question", "option a", "option b", "kya lagta"];
  }

  // Fallback: extract meaningful words (> 3 chars) from header
  return headerText
    .replace(/[#*`_~$\-\[\]():,?!]/g, " ")
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 3 && !["about", "these", "there", "their", "which", "where", "karenge", "dekho", "socho", "suno"].includes(w));
}

export function matchSectionKeywords(keywords: string[], speech: string): boolean {
  if (!speech || !keywords || keywords.length === 0) return false;
  const lowerSpeech = speech.toLowerCase();
  return keywords.some((kw) => {
    const cleanKw = kw.toLowerCase().trim();
    return cleanKw.length >= 3 && lowerSpeech.includes(cleanKw);
  });
}
