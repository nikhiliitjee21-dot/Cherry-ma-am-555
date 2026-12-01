/**
 * playbackClock.ts
 * High-resolution Web Audio hardware playback clock tracker.
 *
 * Tracks physical audio speaker playback progress in real-time
 * based on AudioContext.currentTime, eliminating transcript arrival desync.
 *
 * Strict < 90 LOC, 100% modular.
 */

export interface AudioPlaybackClockSnapshot {
  currentTime: number;
  playedTimeSeconds: number;
  bufferedAheadSeconds: number;
  totalQueuedSeconds: number;
  isAudioActive: boolean;
}

export interface PlaybackClockState {
  turnStartTime: number;
  totalDurationScheduled: number;
  isActive: boolean;
}

export function createPlaybackClockState(): PlaybackClockState {
  return {
    turnStartTime: 0,
    totalDurationScheduled: 0,
    isActive: false,
  };
}

export function recordAudioBufferScheduled(
  clockState: PlaybackClockState,
  ctxCurrentTime: number,
  bufferDuration: number,
  isFirstInTurn: boolean
): void {
  if (isFirstInTurn || !clockState.isActive || clockState.turnStartTime === 0) {
    clockState.turnStartTime = ctxCurrentTime;
    clockState.totalDurationScheduled = 0;
    clockState.isActive = true;
  }
  clockState.totalDurationScheduled += bufferDuration;
}

export function resetPlaybackClock(clockState: PlaybackClockState): void {
  clockState.turnStartTime = 0;
  clockState.totalDurationScheduled = 0;
  clockState.isActive = false;
}

export function getPlaybackClockSnapshot(
  clockState: PlaybackClockState,
  ctx: AudioContext | null,
  nextStartTime: number,
  activeSourcesCount: number
): AudioPlaybackClockSnapshot {
  if (!ctx || !clockState.isActive || clockState.turnStartTime === 0) {
    return {
      currentTime: ctx ? ctx.currentTime : 0,
      playedTimeSeconds: 0,
      bufferedAheadSeconds: 0,
      totalQueuedSeconds: 0,
      isAudioActive: false,
    };
  }

  const now = ctx.currentTime;
  const played = Math.max(0, now - clockState.turnStartTime);
  const buffered = Math.max(0, nextStartTime - now);
  const isAudioActive = activeSourcesCount > 0 && now >= clockState.turnStartTime && now <= nextStartTime;

  return {
    currentTime: now,
    playedTimeSeconds: played,
    bufferedAheadSeconds: buffered,
    totalQueuedSeconds: clockState.totalDurationScheduled,
    isAudioActive,
  };
}
