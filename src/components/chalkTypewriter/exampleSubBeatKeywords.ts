/**
 * exampleSubBeatKeywords.ts
 * Specialized pedagogical keyword banks for sequential Phase 3 (Worked Example) sub-beat unlocking:
 * - Sub-Beat 1: Worked Example Title, Problem Statement & Given Data ($m = 5\text{ kg}$, $u = 0$)
 * - Sub-Beat 2: Step 1 Formula Selection & Value Substitution ($F = m \cdot a = 5 \times 2$)
 * - Sub-Beat 3: Step 2 Calculation, Boxed Final Answer ($F = 10\text{ N}$) & 90% Exam Trap Alert
 *
 * Strict < 120 LOC, 100% modular.
 */

export const EXAMPLE_SUBBEAT1_KEYWORDS: readonly string[] = [
  "worked example", "worked numerical", "example problem", "numerical example",
  "sawaal", "problem dekhte", "given data", "given values", "diya gaya hai",
  "values note", "question dekho", "question mein", "identify karte",
  "mass diya", "velocity di", "force calculate", "kya nikalna hai",
  "board par example", "problem solve karte", "shuru karte hain numerical"
];

export const EXAMPLE_SUBBEAT2_KEYWORDS: readonly string[] = [
  "step 1", "step one", "pehla step", "step-1", "step 01",
  "formula lagate", "formula use karte", "formula apply", "substitute karte",
  "values put", "value rakhte", "equation me daalte", "formula dekho",
  "kaunsa formula", "substitution karte", "step 1 dekho"
];

export const EXAMPLE_SUBBEAT3_KEYWORDS: readonly string[] = [
  "step 2", "step two", "dusra step", "step-2", "step 02",
  "calculation", "calculate karte", "multiply karte", "divide karte", "solve karte",
  "final answer", "final result", "boxed answer", "boxed result", "unit dhyan",
  "si unit", "newton", "exam trap", "trap alert", "common mistake",
  "90% bacche", "galti mat karna", "answer nikal gaya", "final value"
];

/**
 * Returns true if header text indicates a Phase 3 Worked Example section.
 */
export function isExampleSectionHeader(lowerHeader: string): boolean {
  return (
    lowerHeader.includes("worked example") ||
    lowerHeader.includes("worked numerical") ||
    lowerHeader.includes("example") ||
    lowerHeader.includes("numerical") ||
    lowerHeader.includes("step 1") ||
    lowerHeader.includes("step 2") ||
    lowerHeader.includes("step-1") ||
    lowerHeader.includes("step-2") ||
    lowerHeader.includes("given data") ||
    lowerHeader.includes("given values") ||
    lowerHeader.includes("calculation") ||
    lowerHeader.includes("final answer") ||
    lowerHeader.includes("final result") ||
    lowerHeader.includes("exam trap") ||
    lowerHeader.includes("trap alert") ||
    lowerHeader.includes("trap") ||
    lowerHeader.includes("⚠️") ||
    lowerHeader.includes("🎯") ||
    lowerHeader.includes("🔬") ||
    lowerHeader.includes("🧪")
  );
}

/**
 * Returns specialized keyword lists for Worked Example sub-beats (1, 2, 3).
 * Falls back to null if outside Example sub-beat scope.
 */
export function getExampleSubBeatKeywords(subBeatRank: number, lowerHeader: string): string[] | null {
  if (
    subBeatRank === 2 ||
    lowerHeader.includes("step 1") ||
    lowerHeader.includes("step-1") ||
    lowerHeader.includes("substitution")
  ) {
    return [...EXAMPLE_SUBBEAT2_KEYWORDS];
  }

  if (
    subBeatRank === 3 ||
    subBeatRank === 5 ||
    lowerHeader.includes("step 2") ||
    lowerHeader.includes("step-2") ||
    lowerHeader.includes("calculation") ||
    lowerHeader.includes("final answer") ||
    lowerHeader.includes("result") ||
    lowerHeader.includes("trap") ||
    lowerHeader.includes("⚠️") ||
    lowerHeader.includes("🎯") ||
    lowerHeader.includes("mistake") ||
    lowerHeader.includes("pitfall") ||
    lowerHeader.includes("warning")
  ) {
    return [...EXAMPLE_SUBBEAT3_KEYWORDS];
  }

  if (
    subBeatRank === 1 ||
    lowerHeader.includes("worked example") ||
    lowerHeader.includes("numerical") ||
    lowerHeader.includes("given") ||
    lowerHeader.includes("problem") ||
    lowerHeader.includes("🔬") ||
    lowerHeader.includes("🧪")
  ) {
    return [...EXAMPLE_SUBBEAT1_KEYWORDS];
  }

  return null;
}
