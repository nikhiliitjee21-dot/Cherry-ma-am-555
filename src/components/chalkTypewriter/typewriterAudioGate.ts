/**
 * typewriterAudioGate.ts - Style 2 Audio-Gated First-Stroke Release & Watchdog Engine.
 * Holds first stroke until teacher vocal playback physically begins.
 * Enforces a strict 1200ms fail-safe watchdog timer to guarantee zero deadlocks.
 */
import { VOCAL_AUDIO_THRESHOLD } from "./webAudioProgressSync";

export const STYLE2_AUDIO_GATE_TIMEOUT_MS = 3500;
export const STYLE2_GATE_POLL_INTERVAL_MS = 50;

export interface AudioGateState {
  chunkCreatedAt: number;
  isGateReleased: boolean;
  hasSpokenInThisChunk?: boolean;
  isWatchdogTimedOut?: boolean;
}

export function createAudioGateState(): AudioGateState {
  return {
    chunkCreatedAt: 0,
    isGateReleased: false,
    hasSpokenInThisChunk: false,
    isWatchdogTimedOut: false,
  };
}

export interface AudioGateCheckParams {
  choreographyStyle?: string;
  sessionState: string;
  volume: number;
  gateState: AudioGateState;
  currentIndex: number;
}

export interface AudioGateDecision {
  shouldHold: boolean;
  holdDelayMs: number;
}

/**
 * Evaluates whether typing should wait for the opening audio stream of a new chunk in Style 2.
 */
export function evaluateAudioGate(params: AudioGateCheckParams): AudioGateDecision {
  const { choreographyStyle, sessionState, volume, gateState, currentIndex } = params;

  // Audio gate only applies to Style 2 (Simultaneous Chalk & Talk)
  if (choreographyStyle !== "simultaneous_chalk_and_talk") {
    gateState.isGateReleased = true;
    gateState.isWatchdogTimedOut = false;
    return { shouldHold: false, holdDelayMs: 0 };
  }

  const isAudioPhysicallySounding =
    sessionState === "speaking" ||
    volume >= VOCAL_AUDIO_THRESHOLD;

  if (isAudioPhysicallySounding) {
    gateState.hasSpokenInThisChunk = true;
    gateState.isWatchdogTimedOut = false;
  }

  // If already released for the current chunk or past initial stroke, do not hold
  if (gateState.isGateReleased || currentIndex > 0) {
    gateState.isGateReleased = true;
    return { shouldHold: false, holdDelayMs: 0 };
  }

  const now = Date.now();
  if (gateState.chunkCreatedAt === 0) {
    gateState.chunkCreatedAt = now;
  }

  // Case 1: Audio is physically sounding! Release gate permanently for this chunk
  if (isAudioPhysicallySounding) {
    gateState.isGateReleased = true;
    gateState.hasSpokenInThisChunk = true;
    gateState.isWatchdogTimedOut = false;
    return { shouldHold: false, holdDelayMs: 0 };
  }

  // Case 2: Watchdog timeout reached (1200ms fail-safe to guarantee zero deadlocks)
  const elapsed = now - gateState.chunkCreatedAt;
  if (elapsed >= STYLE2_AUDIO_GATE_TIMEOUT_MS) {
    gateState.isGateReleased = true;
    gateState.isWatchdogTimedOut = true;
    return { shouldHold: false, holdDelayMs: 0 };
  }

  // Case 3: Audio not sounding yet and watchdog has not elapsed -> hold typing
  return {
    shouldHold: true,
    holdDelayMs: STYLE2_GATE_POLL_INTERVAL_MS,
  };
}
