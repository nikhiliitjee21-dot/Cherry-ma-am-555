/**
 * documentModeUtils.ts
 * Single Source of Truth (SSOT) for Document Learning Modes in Socratic Classroom.
 * Eliminates mode list drift and guarantees 100% chunk parity between client and server.
 * Strict < 50 LOC, 100% modular.
 */

export const NON_EXPLAINER_MODES = [
  "open_board",
  "socratic",
  "mistake",
  "doubt",
  "pyq",
] as const;

export type NonExplainerMode = (typeof NON_EXPLAINER_MODES)[number];

/**
 * Returns true if the document mode utilizes Socratic micro-chunking (25-40 words per chunk).
 * Explainer modes include standard syllabus uploads, textbook pages, explain_experiment, and discuss_concept.
 */
export function isExplainerDocumentMode(mode?: string): boolean {
  if (!mode || typeof mode !== "string") return true;
  const normalized = mode.toLowerCase().trim();
  return !NON_EXPLAINER_MODES.includes(normalized as NonExplainerMode);
}

/**
 * Returns true if the session is an Open Blackboard direct study session without predetermined text.
 */
export function isOpenBoardMode(mode?: string): boolean {
  if (!mode || typeof mode !== "string") return false;
  return mode.toLowerCase().trim() === "open_board";
}

/**
 * Returns true if the document mode is a single-problem interactive diagnostic mode (socratic, mistake, doubt).
 */
export function isSingleProblemMode(mode?: string): boolean {
  if (!mode || typeof mode !== "string") return false;
  const normalized = mode.toLowerCase().trim();
  return normalized === "socratic" || normalized === "mistake" || normalized === "doubt";
}
