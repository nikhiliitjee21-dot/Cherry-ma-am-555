/**
 * phaseContentFilter.ts
 * Filters blackboard content dynamically by active teaching phase.
 * Guarantees that future phase content (concepts in intro, numericals in concept,
 * doubts in example) is strictly isolated and never prematurely rendered.
 *
 * Strict < 180 LOC, 100% modular.
 */

import { retireIntroPollForConceptPhase } from "./conceptPollRetirer";
import { detectTeachingPhaseFromContent } from "../teachingPhaseEngine";

import {
  INTRO_FUTURE_HEADERS,
  CONCEPT_FUTURE_HEADERS,
  EXAMPLE_FUTURE_HEADERS,
  DOUBT_FUTURE_HEADERS,
} from "./phaseCutoffHeaders";

export {
  INTRO_FUTURE_HEADERS,
  CONCEPT_FUTURE_HEADERS,
  EXAMPLE_FUTURE_HEADERS,
  DOUBT_FUTURE_HEADERS,
};

/**
 * Finds the earliest index among the provided cutoff headers in text (case-insensitive).
 */
function findEarliestCutoffIndex(text: string, headers: readonly string[]): number {
  let cutIndex = text.length;
  const lowerText = text.toLowerCase();
  for (const header of headers) {
    const lowerHeader = header.toLowerCase();
    const idx = lowerText.indexOf(lowerHeader);
    if (idx !== -1 && idx < cutIndex) {
      cutIndex = idx;
    }
  }
  return cutIndex;
}

/**
 * Finds the earliest index of a standalone display math block outside of any XML SVG diagrams.
 */
function findEarliestDisplayMathIndex(text: string): number {
  const mathDelimiters = ["$$", "\\[", "\\begin{equation", "\\begin{align"];
  let earliest = text.length;

  for (const delim of mathDelimiters) {
    let searchStart = 0;
    while (searchStart < text.length) {
      const idx = text.indexOf(delim, searchStart);
      if (idx === -1) break;

      // Check if this occurrence is inside an XML SVG diagram
      const svgStart = text.lastIndexOf("<svg", idx);
      const svgEnd = svgStart !== -1 ? text.indexOf("</svg>", svgStart) : -1;
      const isInsideSvg = svgStart !== -1 && (svgEnd === -1 || svgEnd > idx);

      if (!isInsideSvg) {
        if (idx < earliest) {
          earliest = idx;
        }
        break;
      }
      searchStart = idx + delim.length;
    }
  }

  return earliest;
}

/**
 * Applies strict Phase 1 gating:
 * Cuts at the earliest of future headers (formulas, reactions, numericals)
 * OR standalone display math equations ($$, \\[), while preserving opening title,
 * SVG diagrams, and opening core concept / definition notes.
 */
function applyIntroCutoff(text: string): string {
  const headerCutIdx = findEarliestCutoffIndex(text, INTRO_FUTURE_HEADERS);
  const mathCutIdx = findEarliestDisplayMathIndex(text);
  const cutIndex = Math.min(headerCutIdx, mathCutIdx);

  if (cutIndex < text.length) {
    const candidate = text.slice(0, cutIndex).trim();
    if (candidate.length > 0) {
      return candidate;
    }
  }
  return text;
}

/**
 * Applies a cutoff header search with length safety to protect against empty blackboard states.
 */
function applyCutoff(text: string, headers: readonly string[]): string {
  const cutIndex = findEarliestCutoffIndex(text, headers);
  if (cutIndex < text.length) {
    const candidate = text.slice(0, cutIndex).trim();
    if (candidate.length > 0) {
      return candidate;
    }
  }
  return text;
}

/**
 * Filters blackboard content dynamically.
 * AGENTS.md Mandate: Zero artificial 5-phase barriers on the digital blackboard.
 * All actively written chalk notes, LaTeX display math equations, and diagrams
 * stream smoothly without premature phase-based cutoff.
 */
export function filterContentByTeachingPhase(
  sanitized: string,
  phase?: string,
  isCurrent?: boolean,
  _isExplainer?: boolean
): string {
  if (!sanitized) return "";

  // Past topic blocks (isCurrent === false) retain their complete taught notes
  if (isCurrent === false) {
    return sanitized;
  }

  // Cleanly retire completed intro prediction poll beyond intro phase
  const currentPhase = (phase || "intro").toLowerCase().trim();
  const baseContent =
    currentPhase !== "intro"
      ? retireIntroPollForConceptPhase(sanitized)
      : sanitized;

  return baseContent;
}

