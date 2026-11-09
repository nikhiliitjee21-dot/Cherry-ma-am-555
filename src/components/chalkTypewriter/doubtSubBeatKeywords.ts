/**
 * doubtSubBeatKeywords.ts
 * Specialized pedagogical keyword banks for sequential Phase 4 (Doubt Solver & Fortification) sub-beat unlocking:
 * - Sub-Beat 1: Doubt Inquiry, Cognitive Breakdown & Question ($❓$, $🔍$)
 * - Sub-Beat 2: Intuitive Visual, Analogy, Mnemonic & Jugaad ($💡$, $🧠$)
 * - Sub-Beat 3: Concept Fortification, Checkpoint & Clarity Confirmation ($🎯$, $✅$)
 *
 * Strict < 120 LOC, 100% modular.
 */

export const DOUBT_SUBBEAT1_KEYWORDS: readonly string[] = [
  "doubt solver", "cognitive breakdown", "doubt", "confusion", "kya confusion",
  "kaha atke", "samajh nahi aaya", "sawaal", "misconception", "chalo dekhte hain",
  "ek baar fir", "socho", "micro question", "problem kahan hai", "kaha doubt hai",
  "kya dikkat hai", "student doubt", "breakdown karte hain", "suno dhyan se",
  "confuse ho rahe", "galti kahan hui", "samajhte hain isko"
];

export const DOUBT_SUBBEAT2_KEYWORDS: readonly string[] = [
  "jugaad", "trick", "mnemonic", "intuitive", "visualize", "example se samjho",
  "analogy", "socho agar", "simple shabdon me", "real life me", "aise samjho",
  "short trick", "easy way", "simple tarika", "fundamentally socho", "core reason",
  "visualize karo", "dhyan se dekho", "formula ka logic"
];

export const DOUBT_SUBBEAT3_KEYWORDS: readonly string[] = [
  "ab clear hua", "ab samajh aaya", "checkpoint", "crystal clear", "mast samajh",
  "ab koi doubt nahi", "pakka clear", "topper tip", "ab confuse nahi hoge",
  "concept pakka", "confidence aaya", "done deal", "badhiya", "clear hai na"
];

/**
 * Returns true if header text indicates a Phase 4 Doubt section.
 */
export function isDoubtSectionHeader(lowerHeader: string): boolean {
  return (
    lowerHeader.includes("doubt solver") ||
    lowerHeader.includes("cognitive breakdown") ||
    lowerHeader.includes("doubt") ||
    lowerHeader.includes("misconception") ||
    lowerHeader.includes("mnemonic") ||
    lowerHeader.includes("jugaad") ||
    lowerHeader.includes("🔍") ||
    lowerHeader.includes("🧠") ||
    lowerHeader.includes("confuse") ||
    lowerHeader.includes("breakdown")
  );
}

/**
 * Returns specialized keyword lists for Doubt sub-beats (1, 2, 3).
 * Falls back to null if outside Doubt sub-beat scope.
 */
export function getDoubtSubBeatKeywords(subBeatRank: number, lowerHeader: string): string[] | null {
  if (
    subBeatRank === 2 ||
    lowerHeader.includes("jugaad") ||
    lowerHeader.includes("mnemonic") ||
    lowerHeader.includes("trick") ||
    lowerHeader.includes("analogy") ||
    lowerHeader.includes("intuitive")
  ) {
    return [...DOUBT_SUBBEAT2_KEYWORDS];
  }

  if (
    subBeatRank === 3 ||
    lowerHeader.includes("checkpoint") ||
    lowerHeader.includes("fortification") ||
    lowerHeader.includes("clarity") ||
    lowerHeader.includes("topper tip")
  ) {
    return [...DOUBT_SUBBEAT3_KEYWORDS];
  }

  if (
    subBeatRank === 1 ||
    isDoubtSectionHeader(lowerHeader)
  ) {
    return [...DOUBT_SUBBEAT1_KEYWORDS];
  }

  return null;
}
