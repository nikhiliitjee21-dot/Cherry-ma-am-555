/**
 * typewriterTextReconciler.ts
 * Determines whether chalkboard text should incrementally update or trigger a complete reset.
 * Strict < 50 LOC, 100% modular.
 */

import { sanitizeRawBoardData } from "../../utils/boardFilter";

export type TextReconcileAction = "instant" | "reset" | "incremental";

export interface TextReconcileResult {
  action: TextReconcileAction;
  cleanText: string;
}

export function reconcileDisplayedPrefix(prevDisplayed: string, cleanText: string): { text: string; nextIndex: number } {
  if (!prevDisplayed) return { text: "", nextIndex: 0 };
  let commonLen = 0;
  const maxL = Math.min(prevDisplayed.length, cleanText.length);
  while (commonLen < maxL && prevDisplayed[commonLen] === cleanText[commonLen]) {
    commonLen++;
  }
  return { text: cleanText.slice(0, commonLen), nextIndex: commonLen };
}

/**
 * Reconciles incoming blackboard text updates with current typewriter state.
 */
export function reconcileTypewriterUpdate(
  prevText: string,
  newRawText: string,
  isAcademicNotes: boolean,
  isFallback: boolean,
  wasFallback: boolean
): TextReconcileResult {
  const cleanText = sanitizeRawBoardData(newRawText || "");

  if (isFallback || isAcademicNotes || (wasFallback && !isFallback)) {
    return { action: "instant", cleanText };
  }

  if (shouldResetTypewriter(prevText, cleanText)) {
    return { action: "reset", cleanText };
  }

  return { action: "incremental", cleanText };
}

function extractCleanTitle(text: string): string {
  const firstLine = (text.split("\n")[0] || "").trim();
  return firstLine.replace(/^[#\s\p{Emoji}\p{Extended_Pictographic}]+/u, "").trim().toLowerCase();
}

export function shouldResetTypewriter(prevText: string, newText: string): boolean {
  const prevClean = prevText ? prevText.replace(/[\\/\s\n]+$/g, "").trim() : "";
  const textClean = newText ? newText.replace(/[\\/\s\n]+$/g, "").trim() : "";

  // 1. Board explicitly wiped
  if (!textClean) return true;
  if (!prevClean) return false;

  // 2. Phase transition poll retirement:
  // When Phase 1 completed poll is retired for Phase 2 concept notes, if it is for the SAME topic,
  // preserve the existing chalkboard notes (Title & SVG) and do NOT wipe the board!
  const hadPoll = prevClean.includes("❓") || prevClean.toUpperCase().includes("PREDICTION POLL");
  const hasPoll = textClean.includes("❓") || textClean.toUpperCase().includes("PREDICTION POLL");
  if (hadPoll && !hasPoll) {
    const prevTitle = extractCleanTitle(prevClean);
    const nextTitle = extractCleanTitle(textClean);
    const isSameTopic = prevTitle && nextTitle && (prevTitle.includes(nextTitle) || nextTitle.includes(prevTitle));
    if (isSameTopic) {
      return false;
    }
    return true;
  }

  // 3. Significant shrinkage (e.g. sections cleared or replaced by shorter block)
  if (textClean.length < prevClean.length - 15) return true;

  // 4. Exact prefix extension check:
  // If newText genuinely extends prevText (progressive note append), DO NOT reset.
  if (textClean.startsWith(prevClean)) {
    return false;
  }

  // 5. Topic Title Harmonization:
  // If both refer to the same topic (ignoring decorative emojis like 🚀/🎯), and newText expands the notes,
  // do not reset!
  const prevTitle = extractCleanTitle(prevClean);
  const nextTitle = extractCleanTitle(textClean);
  if (prevTitle && nextTitle && (prevTitle.includes(nextTitle) || nextTitle.includes(prevTitle))) {
    if (textClean.length >= prevClean.length - 15) {
      return false;
    }
  }

  // 6. Divergence check:
  // Find common prefix length. If content diverged early, reset to prevent text scrambling.
  let commonLen = 0;
  const maxCheck = Math.min(prevClean.length, textClean.length);
  while (commonLen < maxCheck && prevClean[commonLen] === textClean[commonLen]) {
    commonLen++;
  }

  // If common prefix is less than 85% of previous text or less than 50 chars when prev is substantial,
  // it indicates content replacement rather than simple extension
  const isDiverged = commonLen < Math.min(prevClean.length, 50) || commonLen < prevClean.length * 0.85;

  return isDiverged;
}

