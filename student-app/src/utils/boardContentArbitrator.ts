/**
 * boardContentArbitrator.ts
 * Core Arbitration Engine for Blackboard Content, Speech Transcripts,
 * and Student Doubt Query Intent Classification.
 *
 * Enforces Dual-Choreography (Style A vs. Style B) and protects blackboard memory.
 * Strict < 200 LOC, 100% modular.
 */

import { extractBoardContent } from "./boardFilter";
import type { ChalkAnnotationColor, ChalkAnnotationShape } from "../types/chalkAnnotationTypes";

export type DoubtQueryIntent =
  | "reference_doubt"
  | "numerical_request"
  | "master_formula"
  | "conceptual"
  | "none";

export interface ChoreographyArbitrationResult {
  intent: DoubtQueryIntent;
  choreographyStyle: "style_a" | "style_b" | "voice_only";
  matchedTerm: string | null;
  recommendedShape: ChalkAnnotationShape;
  recommendedColor: ChalkAnnotationColor;
  recommendedLabel?: string;
  preserveBoard: boolean;
  promptDirective?: string;
}

const COMMON_MATH_SYMBOLS = [
  "F", "m", "a", "v", "u", "t", "s", "r", "g", "k", "q", "E",
  "p", "w", "c", "I", "V", "R", "x", "y", "z", "h", "N"
];

const SIGN_KEYWORDS: Record<string, { term: string; shape: ChalkAnnotationShape; color: ChalkAnnotationColor }> = {
  "minus": { term: "-", shape: "circle", color: "rose" },
  "negative": { term: "-", shape: "circle", color: "rose" },
  "plus": { term: "+", shape: "circle", color: "emerald" },
  "square": { term: "^2", shape: "box", color: "amber" },
  "unit": { term: "N", shape: "underline", color: "emerald" },
};

/**
 * Scans board content for the presence of a target term or symbol.
 */
export function isTermPresentOnBoard(term: string, boardContent: string): boolean {
  if (!term || !boardContent) return false;
  const cleanBoard = boardContent.toLowerCase();
  const cleanTerm = term.toLowerCase().trim();

  if (cleanBoard.includes(cleanTerm)) return true;

  // Check LaTeX variations: $term$, $$term$$, \mathbf{term}
  const latexRegex = new RegExp(`(\\$|\\$\\$|\\\\mathbf\\{|\\\\text\\{)?${cleanTerm.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&")}(\\}|\\$|\\$\\$)?`, "i");
  return latexRegex.test(boardContent);
}

/**
 * Arbitrates student query against current blackboard memory.
 * Decides whether to invoke Style A (Marking existing term) or Style B (Chalk & Talk step-by-step).
 */
export function arbitrateStudentQueryIntent(
  studentSpeech: string,
  boardContent: string
): ChoreographyArbitrationResult {
  if (!studentSpeech || !studentSpeech.trim()) {
    return {
      intent: "none",
      choreographyStyle: "voice_only",
      matchedTerm: null,
      recommendedShape: "circle",
      recommendedColor: "amber",
      preserveBoard: true,
    };
  }

  const speechLower = studentSpeech.toLowerCase();

  // 1. Check for Step References (e.g. "Step 1", "Step 2", "pehla step")
  const stepMatch = speechLower.match(/(step\s*[12345]|part\s*[12345]|pehla step|doosra step)/i);
  if (stepMatch) {
    const rawStep = stepMatch[0];
    const normalizedStep = rawStep.includes("1") || rawStep.includes("pehla")
      ? "Step 1"
      : rawStep.includes("2") || rawStep.includes("doosra")
      ? "Step 2"
      : rawStep;

    if (isTermPresentOnBoard(normalizedStep, boardContent)) {
      return {
        intent: "reference_doubt",
        choreographyStyle: "style_a",
        matchedTerm: normalizedStep,
        recommendedShape: "box",
        recommendedColor: "amber",
        recommendedLabel: "Focus Step",
        preserveBoard: true,
        promptDirective: `[STUDENT_REFERENCE_DOUBT]: Student asked about "${normalizedStep}" on the board ("${studentSpeech}"). MANDATORY STYLE A: DO NOT re-write the board. Call circleTermOnBoard(term='${normalizedStep}', shape='box', color='amber') and explain this step directly!`,
      };
    }
  }

  // 2. Check for Sign / Operator Doubts (e.g. "minus sign kahan se aaya?")
  for (const [kw, config] of Object.entries(SIGN_KEYWORDS)) {
    if (speechLower.includes(kw)) {
      return {
        intent: "reference_doubt",
        choreographyStyle: "style_a",
        matchedTerm: config.term,
        recommendedShape: config.shape,
        recommendedColor: config.color,
        recommendedLabel: `${kw} sign`,
        preserveBoard: true,
        promptDirective: `[STUDENT_REFERENCE_DOUBT]: Student asked about the ${kw} sign on the board ("${studentSpeech}"). MANDATORY STYLE A: Keep board steady. Call circleTermOnBoard(term='${config.term}', shape='circle', color='rose') and explain the physical reason for this sign!`,
      };
    }
  }

  // 3. Check for Symbol / Variable References (e.g. "m kya hai?", "yeh r kahan se aaya?")
  const isReferenceQuery =
    speechLower.includes("kahan se aaya") ||
    speechLower.includes("kya hai") ||
    speechLower.includes("matlab kya hai") ||
    speechLower.includes("kisko denote") ||
    speechLower.includes("what is") ||
    speechLower.includes("why is");

  if (isReferenceQuery) {
    for (const sym of COMMON_MATH_SYMBOLS) {
      // Look for standalone symbol mention in speech
      const symRegex = new RegExp(`(^|\\s|'|")${sym.toLowerCase()}(\\s|'|"|\\?|$)`, "i");
      if (symRegex.test(speechLower) && isTermPresentOnBoard(sym, boardContent)) {
        return {
          intent: "reference_doubt",
          choreographyStyle: "style_a",
          matchedTerm: sym,
          recommendedShape: "circle",
          recommendedColor: "amber",
          recommendedLabel: `Variable ${sym}`,
          preserveBoard: true,
          promptDirective: `[STUDENT_REFERENCE_DOUBT]: Student asked about variable "${sym}" on the board ("${studentSpeech}"). MANDATORY STYLE A: Keep board steady. Call circleTermOnBoard(term='${sym}', shape='circle', color='amber') and deconstruct what "${sym}" physically represents!`,
        };
      }
    }
  }

  // 4. Check for Numerical Calculation / Step-by-Step Derivation Request (Style B)
  const isCalculationRequest =
    speechLower.includes("numerical solve") ||
    speechLower.includes("solve karke dikhao") ||
    speechLower.includes("calculate karo") ||
    speechLower.includes("aage derive") ||
    speechLower.includes("derive karke") ||
    speechLower.includes("next step calculate");

  if (isCalculationRequest) {
    return {
      intent: "numerical_request",
      choreographyStyle: "style_b",
      matchedTerm: null,
      recommendedShape: "underline",
      recommendedColor: "emerald",
      preserveBoard: true,
      promptDirective: `[STUDENT_NUMERICAL_REQUEST]: Student requested calculation/derivation ("${studentSpeech}"). MANDATORY STYLE B: Solve step-by-step using updateWhiteboard(content, append: true) in rhythm with your speech!`,
    };
  }

  // 5. Default conceptual or general question
  return {
    intent: "conceptual",
    choreographyStyle: "style_b",
    matchedTerm: null,
    recommendedShape: "circle",
    recommendedColor: "amber",
    preserveBoard: true,
    promptDirective: `[STUDENT_CONCEPTUAL_DOUBT]: Student asked: "${studentSpeech}". MANDATORY: Write key formulas, core principle bullets, or hints on the chalkboard using updateWhiteboard(content, append: true) in lockstep with your spoken voice! Never speak without writing notes on the board.`,
  };
}

export interface ArbitrateSpeechParams {
  latestSpeech: string;
  hasActiveToolContent: boolean;
  currentBoardContent: string;
  isExplainer?: boolean;
}

export interface ArbitrateSpeechResult {
  action: "ignore" | "clear" | "set_content";
  content?: string;
  reason: string;
}

/**
 * Arbitrates spoken ASR transcript updates vs authoritative tool calls.
 */
export function arbitrateSpeechBoardUpdate({
  latestSpeech,
  hasActiveToolContent,
  currentBoardContent,
  isExplainer,
}: ArbitrateSpeechParams): ArbitrateSpeechResult {
  if (!latestSpeech || !latestSpeech.trim()) {
    return { action: "ignore", reason: "Empty speech transcript" };
  }

  const lower = latestSpeech.toLowerCase();
  const isWipeTrigger =
    lower.includes("<board></board>") ||
    lower.includes("<board> //clear") ||
    lower.includes("<board>clear</board>") ||
    lower.includes("//clear board") ||
    lower.includes("clear the board") ||
    lower.includes("board clear kare");

  if (isWipeTrigger) {
    if (isExplainer) {
      return { action: "ignore", reason: "Explainer Mode notes protected against speech wipe triggers" };
    }
    return { action: "clear", reason: "Explicit board clear voice command detected" };
  }

  if (hasActiveToolContent) {
    return { action: "ignore", reason: "Tool call is authoritative over speech ASR" };
  }

  if (!lower.includes("<board>")) {
    return { action: "ignore", reason: "No <board> tags present in speech" };
  }

  const extracted = extractBoardContent(latestSpeech);
  if (!extracted || !extracted.trim()) {
    return { action: "ignore", reason: "Extracted board tag content was empty" };
  }

  const cleanCurrent = (currentBoardContent || "").trim();
  const cleanExtracted = extracted.trim();

  if (cleanCurrent === cleanExtracted || (cleanCurrent.length > 0 && cleanCurrent.includes(cleanExtracted))) {
    return { action: "ignore", reason: "Duplicate speech content already present on board" };
  }

  return { action: "set_content", content: extracted, reason: "Applied fallback speech notes" };
}
