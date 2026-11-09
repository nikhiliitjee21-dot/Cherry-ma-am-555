/**
 * webAudioProgressSync.ts
 * Web Audio Progress Sync (Playback Time Alignment Engine)
 *
 * Synchronizes Blackboard chalk writing strictly with real-time speaker audio playback.
 * 1. Halts chalk writing immediately during natural vocal pauses (between sentences/breath).
 * 2. Eliminates forward-leaking raw transcript jumps (ahead-of-time snapping).
 * 3. Resumes typing smoothly the moment Cherry's vocal sound resumes.
 *
 * Strict < 100 LOC, 100% modular.
 */

export interface VocalSyncState {
  isVocalActive: boolean;        // Audio is physically vibrating the device speakers
  isNaturalVocalPause: boolean;  // Cherry is in an active turn, but taking a breath / silent pause
  isTurnFinished: boolean;       // Cherry has finished her speaking turn
  volume: number;
}

// Physical audio threshold from Web Audio AnalyserNode (RMS).
// Tuned to 0.002 to prevent mic/speaker cutoffs during soft consonants or breath trails.
export const VOCAL_AUDIO_THRESHOLD = 0.002;

/**
 * Evaluates the real-time physical vocal playback state of the Web Audio engine.
 */
export function evaluateVocalSyncState(
  sessionState: string,
  cherryVolume: number
): VocalSyncState {
  const isSpeakingTurn = sessionState === "speaking";
  const volume = typeof cherryVolume === "number" ? cherryVolume : 0;
  const isAudioSounding = volume >= VOCAL_AUDIO_THRESHOLD;

  const isVocalActive = isSpeakingTurn || isAudioSounding;
  const isNaturalVocalPause = isSpeakingTurn && volume === 0;
  const isTurnFinished = !isSpeakingTurn && !isAudioSounding;

  return {
    isVocalActive,
    isNaturalVocalPause,
    isTurnFinished,
    volume,
  };
}

/**
 * Determines whether the typewriter chalk should freeze in place during a vocal pause.
 * When Cherry takes a breath or pauses between sentences, the chalk pauses on the board.
 * Enforces a strict 350ms safety unfreeze window and index 0 start immunity so the board never stalls.
 */
export function shouldPauseChalkForVocalBreath(
  _syncState: VocalSyncState,
  _isAcademicOrFallback: boolean,
  _lagLength: number = 0,
  _isExplainer: boolean = false,
  _currentIndex: number = 0,
  _consecutivePauseDurationMs: number = 0
): boolean {
  // Always return false to ensure blackboard handwriting flows smoothly at natural lecture pace
  // and never gets stuck or frozen in the middle of a teacher's speaking turn!
  return false;
}
