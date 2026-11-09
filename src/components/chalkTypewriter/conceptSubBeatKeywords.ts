/**
 * conceptSubBeatKeywords.ts
 * Specialized pedagogical keyword banks for sequential Concept Phase sub-beat unlocking:
 * - Sub-Beat 1: Title & Paribhasha / Definition
 * - Sub-Beat 2: Key Concepts / Fundamental Properties / Core Principles
 * - Sub-Beat 3: Formula / Mathematical Equations / Chemical Reactions / SI Units
 *
 * Strict < 120 LOC, 100% modular.
 */

export const CONCEPT_SUBBEAT1_KEYWORDS: readonly string[] = [
  "definition", "paribhasha", "statement", "pehli line", "arth", "means", "meaning",
  "law states", "kehta hai", "state karta", "board par likha", "read karte", "samajhte hain",
  "kya hota hai", "kise kehte hain", "shuru karte hain", "pehle define", "shuru karein", "line dekho"
];

export const CONCEPT_SUBBEAT2_KEYWORDS: readonly string[] = [
  "key concept", "key concepts", "key points", "mukhya baatein", "mukhya bindu",
  "properties of", "property", "properties", "visheshata", "lakshan", "visheshtayein",
  "agle point", "second point", "dusra point", "sub-point", "point number", "points", "point",
  "points to note", "important concept", "daily life example", "chalo ab key",
  "isko visualize", "observe karte", "dhyan do", "dusri cheez", "pehle point ke baad",
  "chalo ab points", "important points", "pehla rule", "rule kya hai", "concept kya hai",
  "notice karo", "dhyan se samjho", "rules", "baatein", "points dekhte hain", "concept dekhte"
];

export const CONCEPT_SUBBEAT3_KEYWORDS: readonly string[] = [
  "formula", "core formula", "main formula", "equation", "samikaran", "si unit",
  "chemical reaction", "reaction", "chemical equation", "balanced equation", "abhikriya",
  "rasayanik abhikriya", "mathematical formula", "ganitiya sutra", "sutra",
  "derivation", "reactant", "product", "symbol", "units dekhte", "mathematical form",
  "mathematically", "formula draw", "formula likhte", "calculate karte", "equation par aao",
  "formula dekho", "mathematical relation", "relation", "expression", "unit kya hai",
  "force", "mass", "acceleration", "velocity", "f =", "f equals", "v =", "a =", "newton", "joule"
];

/**
 * Returns specialized keyword lists for Concept sub-beats (1, 2, 3).
 * Falls back to null if outside Concept sub-beat scope.
 */
export function getConceptSubBeatKeywords(subBeatRank: number, lowerHeader: string): string[] | null {
  // If the header belongs to Worked Example or Numerical, defer to example sub-beat keywords
  if (
    lowerHeader.includes("worked example") ||
    lowerHeader.includes("worked numerical") ||
    lowerHeader.includes("numerical") ||
    lowerHeader.includes("step 1") ||
    lowerHeader.includes("step 2") ||
    lowerHeader.includes("step-1") ||
    lowerHeader.includes("step-2") ||
    lowerHeader.includes("given data") ||
    lowerHeader.includes("calculation") ||
    lowerHeader.includes("final answer")
  ) {
    return null;
  }

  if (subBeatRank === 1 || lowerHeader.includes("definition") || lowerHeader.includes("paribhasha")) {
    return [...CONCEPT_SUBBEAT1_KEYWORDS];
  }
  if (subBeatRank === 2 || lowerHeader.includes("key concept") || lowerHeader.includes("💡") || lowerHeader.includes("property")) {
    return [...CONCEPT_SUBBEAT2_KEYWORDS];
  }
  if (subBeatRank === 3 || lowerHeader.includes("formula") || lowerHeader.includes("📐") || lowerHeader.includes("equation") || lowerHeader.includes("reaction") || lowerHeader.includes("chemical") || lowerHeader.includes("⚗️")) {
    return [...CONCEPT_SUBBEAT3_KEYWORDS];
  }
  return null;
}
