/**
 * teacherWritingPacer.ts
 * Real-Human Teacher "Write-then-Explain" Audio-Chalk Synchronizer
 *
 * Implements Phase 2:
 * 1. Detects verbal writing announcements in Cherry Ma'am's spoken dialogue.
 * 2. Accelerates typewriter handwriting cadence when writing the announced formula,
 *    ensuring the equation is rendered before variable deconstruction begins.
 * 3. Provides clean teacher pacing states (announcing -> writing -> explaining -> idle).
 *
 * Strict < 100 LOC, 100% modular.
 */

export type TeacherPacingState = "announcing" | "writing" | "explaining" | "idle";

const ANNOUNCEMENT_PATTERNS = [
  /board par\s*(dekho|likh|likhte|banate|note)/i,
  /blackboard\s*(par|pe|dekho|likh|dekhiye)/i,
  /likh\s*diya/i,
  /pehla\s*section/i,
  /formula\s*(likh|likhte|note|dekhte)/i,
  /diagram\s*(bana|dekhte|draw)/i,
  /equation\s*(likh|note|dekhte)/i,
  /step\s*(note|likh|dekhte)/i,
  /copy me\s*note/i,
  /writing on (the )?board/i,
  /let('?s)? write/i,
];

/**
 * Checks if latest spoken speech indicates Cherry Ma'am is announcing writing on the board.
 */
export function detectWritingAnnouncement(speech?: string): boolean {
  if (!speech || !speech.trim()) return false;
  const cleanSpeech = speech.toLowerCase();
  return ANNOUNCEMENT_PATTERNS.some((pattern) => pattern.test(cleanSpeech));
}

/**
 * Checks if the current text slice has an imminent core formula ($$, begin, svg)
 * right after a verbal writing announcement, requiring an energetic handwriting cadence.
 */
export function shouldAccelerateWritingToFormula(
  sliceFromCurrent: string,
  isAnnouncing: boolean
): { shouldAccelerate: boolean; boostMultiplier: number } {
  if (!sliceFromCurrent) {
    return { shouldAccelerate: false, boostMultiplier: 1.0 };
  }

  const prefix = sliceFromCurrent.slice(0, 300).toLowerCase();

  // Style A: Master Formula Box / Core Law / Hero SVG Schematic
  // Promptly lands master formula on the board so teacher can guide attention and circle variables
  const isMasterFormulaStyleA =
    prefix.includes("### 📐 formula") ||
    prefix.includes("### master formula") ||
    prefix.includes("### core law") ||
    prefix.includes("<svg") ||
    prefix.includes("<diagram");

  // Style B: Step-by-step derivations should flow in natural speech-sync pace
  const isStepDerivationStyleB =
    prefix.includes("step 1") ||
    prefix.includes("step-1") ||
    prefix.includes("step 2") ||
    prefix.includes("### 🔢 step");

  if (isMasterFormulaStyleA && !isStepDerivationStyleB) {
    return { shouldAccelerate: true, boostMultiplier: 3.5 };
  }

  const hasImminentMathOrSvg =
    prefix.includes("$$") ||
    prefix.includes("\\begin") ||
    prefix.includes("<svg") ||
    prefix.includes("### ") ||
    prefix.includes("**formula") ||
    prefix.includes("**definition");

  if (isAnnouncing && hasImminentMathOrSvg) {
    // 2.5x cadence sprint so the chalkboard equation lands synchronously with teacher announcement
    return { shouldAccelerate: true, boostMultiplier: 2.5 };
  }

  return { shouldAccelerate: false, boostMultiplier: 1.0 };
}

export interface PacingStateParams {
  isTyping: boolean;
  hasUpcomingMath: boolean;
  isAnnouncing: boolean;
  isCherrySpeaking: boolean;
}

/**
 * Determines current teacher pedagogical action state for visual and acoustic feedback.
 */
export function determineTeacherPacingState(params: PacingStateParams): TeacherPacingState {
  const { isTyping, hasUpcomingMath, isAnnouncing, isCherrySpeaking } = params;

  if (isAnnouncing && isCherrySpeaking) {
    return "announcing";
  }

  if (isTyping || hasUpcomingMath) {
    return "writing";
  }

  if (isCherrySpeaking) {
    return "explaining";
  }

  return "idle";
}
