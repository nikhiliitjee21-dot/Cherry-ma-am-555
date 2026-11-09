import { calculateWpsCadence } from "./typewriterWpsController";

export interface CadenceParams {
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
  bufferedAheadSeconds?: number;
}

export interface CadenceResult {
  charsPerStep: number;
  baseDelay: number;
}

/**
 * Calculates adaptive character step size and delay locked into the human speech envelope (12–20 CPS).
 * Paces chalkboard writing directly with Cherry Ma'am's real-time lecture audio stream and Web Audio buffer depth.
 */
export function calculateCadence(params: CadenceParams): CadenceResult {
  const result = calculateWpsCadence(params);
  let baseDelay = result.baseDelay;

  // Web Audio hardware buffer pace modulation:
  // When hardware buffer has plenty of audio scheduled ahead (> 1.2s), writing paces forward naturally.
  // When buffer drains near zero (< 0.25s) and vocal volume drops, handwriting eases into a gentle rest.
  if (typeof params.bufferedAheadSeconds === "number") {
    if (params.bufferedAheadSeconds > 1.2) {
      baseDelay = Math.max(22, Math.round(baseDelay * 0.85));
    } else if (params.bufferedAheadSeconds < 0.25 && params.volume < 0.002) {
      baseDelay = Math.round(baseDelay * 1.25);
    }
  }

  return {
    charsPerStep: result.charsPerStep,
    baseDelay,
  };
}

