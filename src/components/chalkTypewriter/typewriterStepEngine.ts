/**
 * typewriterStepEngine.ts
 * Core execution engine for a single typewriter advancement step.
 * Decouples calculation of speech alignment, section gating, cadence, and atomic jumping.
 * Strict < 200 LOC, 100% modular.
 */
import { SectionBoundary } from "./types";
import {
  getPhaseRank,
  evaluateSectionUnroll,
  getActiveSubBeatTargetIndex,
  checkLockedBoundaryParking,
} from "./sectionPhaseGating";
import { evaluateAtomicBlockJump } from "./typewriterMathSync";
import { calculateCadence } from "./typewriterCadence";
import { evaluateVocalSyncState, shouldPauseChalkForVocalBreath } from "./webAudioProgressSync";
import { detectWritingAnnouncement, shouldAccelerateWritingToFormula } from "./teacherWritingPacer";
import { findSpeechAlignmentIndex } from "./speechAlignmentEngine";
import { AudioPlaybackClockSnapshot } from "../../hooks/live-session/playbackClock";

export interface TypewriterStepContext {
  currentTarget: string;
  currentIndex: number;
  state: string;
  volume: number;
  latestSpeech?: string;
  isAcademicNotes: boolean;
  wasFallback: boolean;
  teachingPhase: string;
  speechSpeed: number;
  isExplainer: boolean;
  choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk";
  boundaries: SectionBoundary[];
  unlockedSectionIndex: number;
  boundaryWaitStartTime: number;
  waitingBoundaryIdx: number;
  consecutivePauseDurationMs?: number;
  silenceDurationMs?: number;
  hasSpokenInThisChunk?: boolean;
  isWatchdogTimedOut?: boolean;
  audioClock?: AudioPlaybackClockSnapshot;
}

export type TypewriterStepResult =
  | { action: "complete" }
  | {
      action: "park";
      parkedIndex: number;
      newUnlockedIndex: number;
      newWaitingBoundaryIdx: number;
      resetBoundaryWaitTime: boolean;
      delay: number;
    }
  | { action: "breath_pause"; delay: number; newUnlockedIndex: number }
  | {
      action: "atomic_jump";
      nextIndex: number;
      delay: number;
      newUnlockedIndex: number;
      resetBoundaryWaitTime: boolean;
    }
  | {
      action: "speech_snap";
      nextIndex: number;
      delay: number;
      newUnlockedIndex: number;
      resetBoundaryWaitTime: boolean;
    }
  | {
      action: "advance";
      nextIndex: number;
      delay: number;
      newUnlockedIndex: number;
      resetBoundaryWaitTime: boolean;
    };

export function computeNextTypewriterStep(ctx: TypewriterStepContext): TypewriterStepResult {
  const {
    currentTarget,
    currentIndex,
    state,
    volume,
    latestSpeech,
    isAcademicNotes,
    wasFallback,
    teachingPhase,
    speechSpeed,
    isExplainer,
    boundaries,
    boundaryWaitStartTime,
  } = ctx;

  let unlockedIndex = ctx.unlockedSectionIndex;
  let resetBoundaryWait = false;
  let newWaitingIdx = ctx.waitingBoundaryIdx;

  if (!currentTarget || currentIndex >= currentTarget.length) {
    return { action: "complete" };
  }

  // 0. Web Audio & Section-Gated Real-Time Unroll Engine
  const vocalSync = evaluateVocalSyncState(state, volume);
  const speech = (latestSpeech || "").toLowerCase();
  const currentPhase = teachingPhase || "intro";
  const currentPhaseRank = getPhaseRank(currentPhase);
  const isCherrySpeaking = vocalSync.isVocalActive;

  const elapsedSectionTime = boundaryWaitStartTime > 0 ? Date.now() - boundaryWaitStartTime : 0;

  if (isAcademicNotes || wasFallback) {
    unlockedIndex = boundaries.length;
  } else {
    const { nextUnlockedIndex } = evaluateSectionUnroll(
      boundaries,
      currentPhaseRank,
      speech,
      unlockedIndex,
      elapsedSectionTime,
      isCherrySpeaking,
      isExplainer
    );
    if (nextUnlockedIndex > unlockedIndex) {
      unlockedIndex = nextUnlockedIndex;
      resetBoundaryWait = true;
      newWaitingIdx = -1;
    }
  }

  // Check locked boundary limit
  const parkedIndex = checkLockedBoundaryParking(
    boundaries,
    currentIndex,
    unlockedIndex,
    isAcademicNotes || wasFallback,
    isExplainer
  );
  if (parkedIndex !== null) {
    if (newWaitingIdx !== unlockedIndex) {
      newWaitingIdx = unlockedIndex;
      resetBoundaryWait = true;
    }
    return {
      action: "park",
      parkedIndex,
      newUnlockedIndex: unlockedIndex,
      newWaitingBoundaryIdx: newWaitingIdx,
      resetBoundaryWaitTime: resetBoundaryWait,
      delay: 60,
    };
  }

  // Active Sub-Beat Target & Lag Pacing
  const isSimultaneousStyle = ctx.choreographyStyle === "simultaneous_chalk_and_talk";
  const activeTargetLimit =
    isAcademicNotes || wasFallback || (isExplainer && !isSimultaneousStyle)
      ? currentTarget.length
      : getActiveSubBeatTargetIndex(boundaries, unlockedIndex, currentTarget.length, isExplainer);
  const lagLength = Math.max(0, activeTargetLimit - currentIndex);

  // Freeze chalk writing during natural vocal pauses only when not lagging active sub-beat, bounded by unfreeze timer
  if (
    shouldPauseChalkForVocalBreath(
      vocalSync,
      isAcademicNotes || wasFallback,
      lagLength,
      isExplainer && !isSimultaneousStyle,
      currentIndex,
      ctx.consecutivePauseDurationMs || 0
    )
  ) {
    return { action: "breath_pause", delay: 70, newUnlockedIndex: unlockedIndex };
  }

  const sliceFromCurrent = currentTarget.slice(currentIndex);

  // 1. Atomic Jump Protection (SVG Diagram, LaTeX Math, Prediction Poll, Markdown Header)
  const atomicJump = evaluateAtomicBlockJump(currentTarget, currentIndex, isCherrySpeaking, lagLength);
  if (atomicJump !== null) {
    const jumpIndex = Math.min(atomicJump.jumpIndex, currentTarget.length);
    const effectiveJumpIndex = Math.max(jumpIndex, currentIndex + 1);
    return {
      action: "atomic_jump",
      nextIndex: Math.min(effectiveJumpIndex, currentTarget.length),
      delay: atomicJump.pauseMs,
      newUnlockedIndex: unlockedIndex,
      resetBoundaryWaitTime: resetBoundaryWait,
    };
  }

  // 2. Calibrated Acoustic Buffer & Audio Stream Word Alignment Snapping
  // Smoothly glides the chalk cursor toward spoken audio rather than abruptly tele-jumping ahead of acoustic playback
  const speechIdx = findSpeechAlignmentIndex(
    currentTarget,
    currentIndex,
    latestSpeech,
    activeTargetLimit,
    ctx.audioClock
  );
  if (isCherrySpeaking && speechIdx !== null && speechIdx > currentIndex + 6) {
    const forwardLag = speechIdx - currentIndex;
    // Paced catch-up: smooth leap (max 12 chars per step) so visual writing stays in natural sync with audible PCM sound
    const catchupStep = Math.min(forwardLag, Math.max(4, Math.round(forwardLag * 0.45)));
    const calibratedIndex = Math.min(currentIndex + catchupStep, activeTargetLimit);
    return {
      action: "speech_snap",
      nextIndex: calibratedIndex,
      delay: forwardLag > 15 ? 24 : 32,
      newUnlockedIndex: unlockedIndex,
      resetBoundaryWaitTime: resetBoundaryWait,
    };
  }

  // 3. Audio-Paced Adaptive Cadence (WPS Controller) & Write-then-Explain Pacing
  const isAnnouncing = detectWritingAnnouncement(latestSpeech);
  const { boostMultiplier } = shouldAccelerateWritingToFormula(sliceFromCurrent, isAnnouncing);
  const effectiveSpeed = (speechSpeed || 1.0) * boostMultiplier;

  const { charsPerStep, baseDelay } = calculateCadence({
    sliceFromCurrent,
    currentTarget,
    currentIndex,
    isCherrySpeaking,
    volume,
    lagLength,
    speechSpeed: effectiveSpeed,
    isExplainer,
    choreographyStyle: ctx.choreographyStyle,
    silenceDurationMs: ctx.silenceDurationMs || 0,
    hasSpokenInThisChunk: ctx.hasSpokenInThisChunk,
    isWatchdogTimedOut: ctx.isWatchdogTimedOut,
    bufferedAheadSeconds: ctx.audioClock?.bufferedAheadSeconds,
  });

  const safeTargetLimit = currentTarget.length;
  const nextIndex = Math.min(
    Math.max(currentIndex + charsPerStep, currentIndex + 1),
    safeTargetLimit
  );
  return {
    action: "advance",
    nextIndex,
    delay: baseDelay,
    newUnlockedIndex: unlockedIndex,
    resetBoundaryWaitTime: resetBoundaryWait,
  };
}
