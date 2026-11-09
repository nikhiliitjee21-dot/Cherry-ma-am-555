/**
 * introBeatGating.ts
 * Manages 3-Beat progressive unrolling inside Phase 1 (Intro):
 * Beat 1: Title (Topic Recognition & Relief)
 * Beat 2: Visual Schematic Diagram (XML SVG & Origin Mystery)
 * Beat 3: Prediction Poll Card (90% Trap Dilemma & Options A vs B)
 *
 * Strict < 100 LOC, 100% modular.
 */

export function isSvgTagBoundary(headerOrTag: string): boolean {
  if (!headerOrTag) return false;
  const lower = headerOrTag.toLowerCase();
  return (
    lower.startsWith("<svg") ||
    lower.includes("```xml") ||
    lower.startsWith("```<svg") ||
    lower.includes("<svg ") ||
    lower.includes("<svg>") ||
    lower.includes("<diagram") ||
    lower.includes("<primitive") ||
    lower.includes("diagram") ||
    lower.includes("schematic") ||
    lower.includes("visual") ||
    lower.includes("aarekh") ||
    lower.includes("chitra") ||
    lower.includes("चित्र") ||
    lower.includes("आरेख") ||
    lower.includes("🎨")
  );
}

export function isPollHeaderBoundary(headerText: string): boolean {
  if (!headerText) return false;
  const lower = headerText.toLowerCase();
  return (
    lower.includes("poll") ||
    lower.includes("prediction") ||
    lower.includes("❓") ||
    lower.includes("gut-check") ||
    lower.includes("dilemma") ||
    lower.includes("option a") ||
    lower.includes("option b") ||
    lower.includes("sawaal") ||
    lower.includes("सवाल") ||
    lower.includes("trap")
  );
}

/**
 * Returns sub-beat rank inside Phase 1 Intro:
 * 1: Title (First to appear alone)
 * 2: Visual Schematic Diagram (Second to appear)
 * 3: Prediction Poll Card (Third to appear)
 */
export function getIntroSubBeatRank(headerOrTag: string): number {
  if (isPollHeaderBoundary(headerOrTag)) {
    return 3;
  }
  if (isSvgTagBoundary(headerOrTag)) {
    return 2;
  }
  return 1;
}

/**
 * Vocal keywords required to unlock progressive Intro sub-beats.
 */
export function getIntroBeatKeywords(subRank: number): string[] {
  if (subRank === 2) {
    // Beat 2: Diagram keywords (English, Hindi, Hinglish)
    return [
      "diagram", "aarekh", "chitra", "board par dekho", "figure", "visual",
      "dekho", "look at", "draw", "draw kiya", "ye jo", "pipe", "roof", "chhat",
      "hawa", "circuit", "motion", "car", "block", "pappu", "gadi", "object",
      "screen par", "blackboard par", "ye dekho", "maan lo", "imagine", "scenario",
      "chalo", "shuru", "aao", "start", "samajhte hain", "observe"
    ];
  }
  if (subRank === 3) {
    // Beat 3: Poll & Trap dilemma keywords
    return [
      "poll", "prediction", "option a", "option b", "option", "sawaal",
      "question", "trap", "90%", "gut-check", "andaza", "kya lagta",
      "instinct", "batao", "choice", "dilemma", "socho", "jawab", "soch", "a ya b",
      "kaunsa", "vote", "guess", "kya hoga", "sochiye", "tell me"
    ];
  }
  return ["hello", "welcome", "shuru", "aaj", "topic", "scoring", "darna nahi"];
}
