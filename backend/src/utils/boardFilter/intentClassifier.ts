/**
 * intentClassifier.ts
 * Determines the true pedagogical intent for whiteboard updates:
 * - Accidental Wipe Guard: Prevents streaming glitches from blanking the blackboard.
 * - Explicit Slide/Topic Transition: Restores true replacement when append: false.
 * - Partial Section Reconcile: In-place markdown section updates for deltas.
 *
 * Strict < 150 LOC, 100% modular.
 */

export interface WhiteboardResolution {
  action: "keep_prev" | "replace" | "reconcile" | "append";
  reason: string;
}

export function extractMainHeading(markdown: string): string {
  if (!markdown) return "";
  const match = markdown.match(/(?:^|\n)(#\s+[^\n]+)/);
  if (!match) return "";
  return match[1]
    .replace(/^#+\s*/, "")
    .replace(/[*_#`~:]/g, "")
    .trim()
    .toLowerCase();
}

export function isAccidentalWipe(prevText: string, incomingText: string): boolean {
  const trimmedPrev = (prevText || "").trim();
  const trimmedIncoming = (incomingText || "").trim();
  if (!trimmedPrev) return false;
  // If previous had meaningful content (> 30 chars), and incoming is empty or trivial (< 10 chars)
  if (trimmedPrev.length > 30 && trimmedIncoming.length < 10) {
    return true;
  }
  return false;
}

export function isFreshSlideTransition(prevText: string, incomingText: string): boolean {
  const trimmedPrev = (prevText || "").trim();
  const trimmedIncoming = (incomingText || "").trim();
  if (!trimmedIncoming) return false;
  if (!trimmedPrev) return true;

  const prevHeading = extractMainHeading(trimmedPrev);
  const incHeading = extractMainHeading(trimmedIncoming);

  // If incoming has a primary heading (# Title or ## Title)
  if (incHeading) {
    // If previous had a primary heading and incoming has a different primary heading, it's a slide transition
    if (prevHeading && incHeading !== prevHeading && !incHeading.includes(prevHeading) && !prevHeading.includes(incHeading)) {
      return true;
    }
    // If incoming has an explicit "Part X", "Topic X", "Section X", "Chapter X" marker
    if (/\b(?:part|topic|section|chapter|lecture|unit)\s*\d+/i.test(incHeading)) {
      return true;
    }
  }

  // If incoming has substantial markdown content (> 120 chars) with structured headings
  const hasSubstantialStructure =
    trimmedIncoming.length >= 120 &&
    /(?:^|\n)#{1,3}\s+/.test(trimmedIncoming);

  return hasSubstantialStructure;
}

export function resolveWhiteboardIntent(
  prevText: string,
  incomingText: string,
  append?: boolean,
  isExplainer?: boolean
): WhiteboardResolution {
  const trimmedPrev = (prevText || "").trim();
  const trimmedIncoming = (incomingText || "").trim();

  // 1. If no incoming or accidental wipe glitch, preserve previous blackboard content
  if (!trimmedIncoming || isAccidentalWipe(trimmedPrev, trimmedIncoming)) {
    return { action: "keep_prev", reason: "accidental_wipe_protection" };
  }

  // 2. If blackboard was empty, always initialize with incoming
  if (!trimmedPrev) {
    return { action: "replace", reason: "initial_render" };
  }

  // 3. Explicit replacement intent (append === false)
  if (append === false) {
    // In explainer mode: distinguish fresh slide transitions from partial in-place deltas
    if (isExplainer) {
      if (isFreshSlideTransition(trimmedPrev, trimmedIncoming)) {
        return { action: "replace", reason: "fresh_slide_transition" };
      }
      // If it's a small section or delta without major slide heading, reconcile in-place
      return { action: "reconcile", reason: "explainer_partial_delta" };
    }

    // Outside explainer mode, append: false is always true replacement
    return { action: "replace", reason: "explicit_replace" };
  }

  // 4. Default append/reconcile flow
  return { action: "append", reason: "append_requested" };
}
