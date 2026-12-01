import type { MutableRefObject } from "react";
import {
  PlaybackClockState,
  recordAudioBufferScheduled,
  resetPlaybackClock,
} from "./playbackClock";

/**
 * audioPlaybackEngine.ts
 * Audio conversion, gapless PCM audio buffer scheduling, and RMS volume analysis for live assistant.
 */

// Converts signed 16-bit PCM buffer to standard Float32Array
export function pcm16ToFloat32(buffer: ArrayBuffer): Float32Array {
  const view = new DataView(buffer);
  const length = buffer.byteLength / 2;
  const result = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const val = view.getInt16(i * 2, true);
    result[i] = val / 32768.0;
  }
  return result;
}

// Converts binary ArrayBuffer to Base64 string
export function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export interface PlaybackEngineRefs {
  playbackCtxRef: MutableRefObject<AudioContext | null>;
  playbackAnalyserRef: MutableRefObject<AnalyserNode | null>;
  activeSources: MutableRefObject<AudioBufferSourceNode[]>;
  nextStartTimeRef: MutableRefObject<number>;
  cherryVolSmoothed: MutableRefObject<number>;
  queueEmptyTimerRef?: MutableRefObject<NodeJS.Timeout | null>;
  isPausedRef?: MutableRefObject<boolean>;
  pausedAudioQueueRef?: MutableRefObject<string[]>;
  playbackClockStateRef?: MutableRefObject<PlaybackClockState>;
}

export async function queueAudioPlayback(
  base64AudioData: string,
  refs: PlaybackEngineRefs,
  onQueueEmpty: () => void
): Promise<void> {
  const ctx = refs.playbackCtxRef.current;
  if (!ctx) return;

  // If playback is currently paused, store incoming chunks so they play upon resume
  if (refs.isPausedRef?.current) {
    if (refs.pausedAudioQueueRef) {
      if (refs.pausedAudioQueueRef.current.length >= 50) {
        refs.pausedAudioQueueRef.current.shift();
      }
      refs.pausedAudioQueueRef.current.push(base64AudioData);
    }
    return;
  }

  if (ctx.state === "suspended") {
    await ctx.resume();
  }

  // Cancel any pending queue-empty debounce timer since incoming audio packet arrived
  if (refs.queueEmptyTimerRef && refs.queueEmptyTimerRef.current) {
    clearTimeout(refs.queueEmptyTimerRef.current);
    refs.queueEmptyTimerRef.current = null;
  }

  // Convert PCM byte array data to playable Float32Array
  const binary = atob(base64AudioData);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const float32Data = pcm16ToFloat32(bytes.buffer);

  // Build audio buffer
  const audioBuffer = ctx.createBuffer(1, float32Data.length, 24000);
  audioBuffer.getChannelData(0).set(float32Data);

  const source = ctx.createBufferSource();
  source.buffer = audioBuffer;

  // Direct connection to speaker output destination
  source.connect(ctx.destination);

  // Parallel connection to RMS visualizer analyser
  if (refs.playbackAnalyserRef.current) {
    try {
      source.connect(refs.playbackAnalyserRef.current);
    } catch (_) {}
  }

  // Schedule strictly sequential, gapless playback with 60ms jitter pre-buffer
  const currentTime = ctx.currentTime;
  if (refs.nextStartTimeRef.current < currentTime) {
    refs.nextStartTimeRef.current = currentTime + 0.06; // 60ms jitter smoothing pad (shaves ~60ms latency)
  }

  const isFirstInTurn = refs.activeSources.current.length === 0;
  if (refs.playbackClockStateRef) {
    recordAudioBufferScheduled(
      refs.playbackClockStateRef.current,
      refs.nextStartTimeRef.current,
      audioBuffer.duration,
      isFirstInTurn
    );
  }

  source.start(refs.nextStartTimeRef.current);

  refs.activeSources.current.push(source);
  source.onended = () => {
    // Release native WebAudio node & PCM buffer immediately to free mobile RAM
    try {
      source.disconnect();
      source.buffer = null;
    } catch (_) {}

    refs.activeSources.current = refs.activeSources.current.filter((s) => s !== source);
    if (refs.activeSources.current.length === 0) {
      if (refs.playbackClockStateRef) {
        resetPlaybackClock(refs.playbackClockStateRef.current);
      }
      if (refs.queueEmptyTimerRef) {
        if (refs.queueEmptyTimerRef.current) {
          clearTimeout(refs.queueEmptyTimerRef.current);
        }
        refs.queueEmptyTimerRef.current = setTimeout(() => {
          if (refs.activeSources.current.length === 0) {
            onQueueEmpty();
          }
        }, 220);
      } else {
        onQueueEmpty();
      }
    }
  };

  refs.nextStartTimeRef.current += audioBuffer.duration;
}

export async function drainPausedAudioQueue(
  refs: PlaybackEngineRefs,
  onQueueEmpty: () => void
): Promise<void> {
  const ctx = refs.playbackCtxRef.current;
  if (!ctx) return;

  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch (_) {}
  }

  // Recalibrate nextStartTime relative to current WebAudio clock to prevent audio stampede/lag
  const currentTime = ctx.currentTime;
  if (refs.nextStartTimeRef.current < currentTime) {
    refs.nextStartTimeRef.current = currentTime + 0.05;
  }

  if (refs.pausedAudioQueueRef && refs.pausedAudioQueueRef.current.length > 0) {
    const queuedChunks = [...refs.pausedAudioQueueRef.current];
    refs.pausedAudioQueueRef.current = [];
    for (const chunk of queuedChunks) {
      await queueAudioPlayback(chunk, refs, onQueueEmpty);
    }
  }
}

export function stopAllPlayback(
  refs: PlaybackEngineRefs,
  setCherryVolume: (vol: number) => void
): void {
  if (refs.queueEmptyTimerRef && refs.queueEmptyTimerRef.current) {
    clearTimeout(refs.queueEmptyTimerRef.current);
    refs.queueEmptyTimerRef.current = null;
  }
  if (refs.pausedAudioQueueRef) {
    refs.pausedAudioQueueRef.current = [];
  }
  refs.activeSources.current.forEach((src) => {
    try {
      src.stop();
      src.disconnect();
      src.buffer = null;
    } catch (_) {}
  });
  refs.activeSources.current = [];
  refs.nextStartTimeRef.current = 0;
  if (refs.playbackClockStateRef) {
    resetPlaybackClock(refs.playbackClockStateRef.current);
  }
  setCherryVolume(0);
  refs.cherryVolSmoothed.current = 0;
}
