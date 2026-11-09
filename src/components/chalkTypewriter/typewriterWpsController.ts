/**
 * typewriterWpsController.ts
 * Audio-Duration-Paced Adaptive Cadence (WPS Controller)
 *
 * Synchronizes Whiteboard chalk writing with Cherry Ma'am's spoken lecture audio.
 * Locks typewriter speed strictly into the human speech envelope (12–20 Characters Per Second / 140–160 WPM).
 *
 * Strict < 150 LOC, 100% modular.
 */

import { calculatePhoneticNumberPause } from "./phoneticNumberSync";
import { calculatePhysicalUnitPause } from "./physicalUnitSync";

export interface WpsCadenceParams {
  sliceFromCurrent: string;
  currentTarget: string;
  currentIndex: number;
  isCherrySpeaking: boolean;
  volume: number;
  lagLength: number;
  speechSpeed: number;
  isExplainer?: boolean;
  choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk";
  silenceDurationMs?: number;
  hasSpokenInThisChunk?: boolean;
  isWatchdogTimedOut?: boolean;
}

export interface WpsCadenceResult {
  charsPerStep: number;
  baseDelay: number;
  effectiveCps: number;
}

// Human Speech Envelope Constants (Lecture-grade Hinglish/English)
export const HUMAN_CADENCE = {
  MIN_CPS: 12, // Deliberate, reflective explanation (12 chars/sec = ~83ms/char)
  DEFAULT_CPS: 15, // Standard classroom lecture cadence (15 chars/sec = ~66ms/char)
  MAX_CPS: 20, // Upper speed ceiling during energetic explanations (20 chars/sec = 50ms/char)
  SILENCE_CPS: 7, // Natural chalk slow-crawl pace during teacher breath/pause (7 chars/sec = ~142ms/char)
} as const;

/**
 * Calculates human-paced Characters Per Second (CPS) locked into the 12–20 CPS envelope.
 */
export function calculateTargetCps(
  isCherrySpeaking: boolean,
  volume: number,
  speechSpeed: number,
  isInsidePoll: boolean
): number {
  const speed = speechSpeed > 0 ? speechSpeed : 1.0;

  // If teacher is silent or between turns:
  // Decelerate to gentle breathing crawl (~7 CPS) so board doesn't race ahead of voice!
  if (!isCherrySpeaking) {
    return HUMAN_CADENCE.SILENCE_CPS * speed;
  }

  // Active speaking mode: Modulate between 12 and 20 CPS based on vocal volume/energy
  let baseCps: number = HUMAN_CADENCE.DEFAULT_CPS; // 15 CPS (~140 WPM)

  if (isInsidePoll) {
    // Socratic questions are spoken thoughtfully and slowly
    baseCps = 13;
  } else if (volume > 0.18) {
    // High vocal energy / emphatic points
    baseCps = 19;
  } else if (volume > 0.08) {
    // Confident classroom explanation
    baseCps = 16.5;
  } else if (volume > 0.02) {
    // Normal steady lecture voice
    baseCps = 14.5;
  } else {
    // Nuanced explanation / soft syllables
    baseCps = 13.5;
  }

  // Clamp strictly within human envelope before applying user speed multiplier
  const clampedCps = Math.min(HUMAN_CADENCE.MAX_CPS, Math.max(HUMAN_CADENCE.MIN_CPS, baseCps));
  return clampedCps * speed;
}

/**
 * Calculates natural human hand & breath pauses for punctuation and structure.
 */
export function calculatePunctuationPause(
  currentChar: string,
  prevChar: string,
  isCherrySpeaking: boolean,
  nextChar?: string
): number {
  // Sentence completion: full teacher breath and thought decoding pause
  if (currentChar === "." || currentChar === "?" || currentChar === "!" || currentChar === "।") {
    // Exclude decimal point between digits (e.g. 9.8, 3.14) from sentence end pause
    if (currentChar === "." && /\d/.test(prevChar) && /\d/.test(nextChar || "")) {
      return 0;
    }
    return isCherrySpeaking ? 110 : 80;
  }

  // Clause separator / micro-pause
  if (currentChar === "," || currentChar === ";" || currentChar === "—") {
    return isCherrySpeaking ? 60 : 40;
  }

  // Line break: lifting chalk hand and moving down to next line (Line-by-Line decoding rhythm)
  if (currentChar === "\n") {
    return isCherrySpeaking ? 100 : 50;
  }

  if (currentChar === ":" && prevChar !== "\\") return isCherrySpeaking ? 70 : 40;
  if (currentChar === "=" && prevChar !== "\\" && prevChar !== "=" && prevChar !== "<" && prevChar !== ">") return isCherrySpeaking ? 75 : 45;
  if (currentChar === "→" || currentChar === "⇒" || currentChar === "↔" || currentChar === "⇔" || (currentChar === ">" && (prevChar === "-" || prevChar === "="))) {
    return isCherrySpeaking ? 70 : 45;
  }
  // Math inequalities & relations: >, <, ≥, ≤, ≈, ≠, ≡, ∝
  if (currentChar === ">" || currentChar === "<") {
    const isTag = (currentChar === "<" && (nextChar === "/" || /^[a-zA-Z!]/.test(nextChar || ""))) || (currentChar === ">" && (prevChar === "/" || prevChar === '"' || prevChar === "'"));
    const isQuoteOrArrow = (currentChar === ">" && (prevChar === "\n" || prevChar === "" || prevChar === "-" || prevChar === "="));
    if (!isTag && !isQuoteOrArrow && prevChar !== "\\") return isCherrySpeaking ? 70 : 45;
  }
  if ((currentChar === "≥" || currentChar === "≤" || currentChar === "≈" || currentChar === "≠" || currentChar === "≡" || currentChar === "∝") && prevChar !== "\\") {
    return isCherrySpeaking ? 70 : 45;
  }

  return 0;
}

/**
 * Main WPS Adaptive Cadence Calculator
 * Distributes character writing across audio stream time with human-grade stroke rhythm.
 */
export function calculateWpsCadence(params: WpsCadenceParams): WpsCadenceResult {
  const {
    sliceFromCurrent,
    currentTarget,
    currentIndex,
    isCherrySpeaking,
    volume,
    lagLength,
    speechSpeed,
    isExplainer,
    choreographyStyle = "write_then_read",
    silenceDurationMs = 0,
    hasSpokenInThisChunk = false,
    isWatchdogTimedOut = false,
  } = params;

  // 1. Turn-Completion Catch-up Sprint (Style 1 only):
  // In Style 1 (write_then_read), chalkboard notes must finish quickly before Cherry reads them.
  // In Style 2 (simultaneous_chalk_and_talk), NEVER sprint at 120 CPS—let it flow at natural speech cadence!
  if (!isCherrySpeaking && choreographyStyle !== "simultaneous_chalk_and_talk") {
    if (lagLength > 0) {
      const sprintChars = Math.min(
        lagLength,
        Math.max(choreographyStyle === "write_then_read" || isExplainer ? 4 : 2, Math.ceil(lagLength / (isExplainer ? 4 : 5)))
      );
      return {
        charsPerStep: sprintChars,
        baseDelay: 16,
        effectiveCps: 120,
      };
    }
  }

  // 2. Style 1: "Write First then Read" (write_then_read):
  // Renders chunk notes briskly (28–36 CPS) with soft micro-pauses so writing completes first,
  // allowing Cherry Ma'am to immediately read and decode line-by-line.
  if (choreographyStyle === "write_then_read" || (isExplainer && choreographyStyle !== "simultaneous_chalk_and_talk")) {
    const effectiveSpeed = speechSpeed > 0 ? speechSpeed : 1.0;
    const charsPerStep = lagLength > 60 ? 3 : 2;
    let baseDelay = Math.max(22, Math.round((lagLength > 60 ? 25 : 32) / effectiveSpeed));

    // Soft micro-pause for punctuation during explainer reading
    const currentChar = currentTarget[currentIndex] || "";
    const prevChar = currentIndex > 0 ? currentTarget[currentIndex - 1] : "";
    if (currentChar === "\n" || currentChar === ".") {
      baseDelay += 45;
    } else if (
      (currentChar === "=" || currentChar === "→" || currentChar === "⇒") &&
      prevChar !== "=" &&
      prevChar !== "\\"
    ) {
      baseDelay += 35;
    }
    return {
      charsPerStep,
      baseDelay,
      effectiveCps: 34 * effectiveSpeed,
    };
  }

  // 3. Style 2: "Simultaneous Voice & Writing" (simultaneous_chalk_and_talk):
  // Real-time chalk handwriting synchronized strictly with Cherry Ma'am's spoken lecture audio (14–18 CPS).
  const isInsidePoll =
    sliceFromCurrent.toLowerCase().includes("poll") ||
    currentTarget.slice(0, currentIndex).toLowerCase().includes("prediction poll") ||
    currentTarget.slice(0, currentIndex).includes("❓");

  // Post-Turn Completion or Silent Watchdog Fallback:
  // 1) Post-turn completion: Cherry spoke in this chunk and is now silent for >= 700ms -> fast 26–30 CPS catch-up.
  // 2) Extended silent fallback: No audio for >= 6000ms (complete audio failure / muted mode) -> fast 26–30 CPS fallback.
  // CRITICAL SYNC FIX: If watchdog timed out (>3500ms) but silence is < 6000ms, DO NOT trigger fast fallback!
  // Instead, allow typewriter to proceed at a gentle 6–7 CPS deliberate crawl so board never races ahead of delayed voice.
  const isPostTurnSilent = !isCherrySpeaking && silenceDurationMs >= 700 && hasSpokenInThisChunk;
  const isExtendedSilentFallback = !isCherrySpeaking && !hasSpokenInThisChunk && silenceDurationMs >= 6000;

  if ((isPostTurnSilent || isExtendedSilentFallback) && lagLength > 0) {
    const effectiveSpeed = speechSpeed > 0 ? speechSpeed : 1.0;
    const charsPerStep = lagLength > 80 ? 3 : lagLength > 20 ? 2 : 1;
    let baseDelay = Math.max(26, Math.round(35 / effectiveSpeed));
    const currentChar = currentTarget[currentIndex] || "";
    if (currentChar === "\n" || currentChar === ".") baseDelay += 35;
    else if (currentChar === "=" || currentChar === "→") baseDelay += 25;
    return {
      charsPerStep,
      baseDelay,
      effectiveCps: 28 * effectiveSpeed,
    };
  }

  const effectiveCps = calculateTargetCps(isCherrySpeaking, volume, speechSpeed, isInsidePoll);

  let charsPerStep = 1;
  let baseDelay = Math.round(1000 / Math.max(1, effectiveCps));

  // When Cherry is speaking: scale charsPerStep dynamically with lagLength
  // so the chalkboard never falls drastically behind spoken audio!
  if (isCherrySpeaking) {
    if (lagLength > 80) {
      charsPerStep = 4;
      baseDelay = Math.max(18, Math.round(baseDelay * 0.6));
    } else if (lagLength > 45) {
      charsPerStep = 3;
      baseDelay = Math.max(22, Math.round(baseDelay * 0.75));
    } else if (lagLength > 20) {
      charsPerStep = 2;
      baseDelay = Math.max(24, Math.round(baseDelay * 0.85));
    }
  } else {
    // When Cherry is taking a breath or paused between turns in Style 2:
    // Decelerate into a deliberate, human chalk slow crawl (~6-8 CPS, 1 char per step)
    // NEVER machine-gun sprint or freeze mid-word!
    charsPerStep = 1;
  }

  // Punctuation, Math Operators & Line-break pauses: ALWAYS apply during active speech for true line-by-line rhythm!
  const currentChar = currentTarget[currentIndex] || "";
  const prevChar = currentIndex > 0 ? currentTarget[currentIndex - 1] : "";
  const nextChar = currentTarget[currentIndex + 1] || "";
  let punctuationDelay = calculatePunctuationPause(currentChar, prevChar, isCherrySpeaking, nextChar);

  // Audio backlog safeguard: compress pauses dynamically if board falls behind speech
  if (lagLength > 50) {
    punctuationDelay = Math.round(punctuationDelay * 0.25);
  } else if (lagLength > 20) {
    punctuationDelay = Math.round(punctuationDelay * 0.5);
  }

  baseDelay += punctuationDelay;

  // Spoken Numbers & Digits Phonetic Cadence (Phase 1 & 2):
  const phoneticDelay = calculatePhoneticNumberPause(currentTarget, currentIndex, isCherrySpeaking, lagLength);
  baseDelay += phoneticDelay;

  // Spoken STEM Units Compound Cadence (Phase 3):
  const unitDelay = calculatePhysicalUnitPause(currentTarget, currentIndex, isCherrySpeaking, lagLength);
  baseDelay += unitDelay;

  // Anti-freeze clamp: during active speech, no single step may exceed 110ms (or 65ms when lagging)
  if (isCherrySpeaking) {
    baseDelay = Math.min(lagLength > 30 ? 65 : 110, baseDelay);
  }

  return {
    charsPerStep,
    baseDelay,
    effectiveCps,
  };
}
