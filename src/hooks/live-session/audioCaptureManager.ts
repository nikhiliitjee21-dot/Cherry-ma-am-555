/**
 * audioCaptureManager.ts
 * Manages user microphone capture, 16kHz PCM encoding, and WebSocket audio streaming.
 */

import type { MutableRefObject, Dispatch, SetStateAction } from "react";
import { arrayBufferToBase64 } from "./audioPlaybackEngine";
import { SessionState } from "../../types";

export interface AudioCaptureRefs {
  micStreamRef: MutableRefObject<MediaStream | null>;
  micCtxRef: MutableRefObject<AudioContext | null>;
  processorRef: MutableRefObject<ScriptProcessorNode | null>;
  userVolSmoothed: MutableRefObject<number>;
  sessionStateRef: MutableRefObject<SessionState>;
  teachingPhaseRef: MutableRefObject<string>;
  activeSources?: MutableRefObject<AudioBufferSourceNode[]>;
  playbackCtxRef?: MutableRefObject<AudioContext | null>;
  nextStartTimeRef?: MutableRefObject<number>;
  isPausedRef?: MutableRefObject<boolean>;
}

export interface AudioCaptureCallbacks {
  setIsMicActive: (active: boolean) => void;
  setUserVolume: (vol: number) => void;
  setSessionState: Dispatch<SetStateAction<SessionState>>;
  onToast: (message: string, type: "info" | "success" | "error") => void;
}

export async function setupMicrophoneStream(
  refs: AudioCaptureRefs,
  callbacks: AudioCaptureCallbacks,
  ws: WebSocket | MutableRefObject<WebSocket | null>
): Promise<void> {
  let stream: MediaStream | null = null;
  let fallbackMic = false;

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
    refs.micStreamRef.current = stream;
    callbacks.setIsMicActive(true);
  } catch (micErr) {
    fallbackMic = true;
    callbacks.setIsMicActive(false);
    callbacks.onToast("Speaker-Only Mode active! (Mic access blocked). You can still listen and type questions! 🔊💬", "info");
  }

  if (!fallbackMic && stream) {
    const micCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    refs.micCtxRef.current = micCtx;
    if (micCtx.state === "suspended") await micCtx.resume();

    const sourceNode = micCtx.createMediaStreamSource(stream);
    const scriptProcessor = micCtx.createScriptProcessor(2048, 1, 1);
    refs.processorRef.current = scriptProcessor;

    // Use zero-gain node to keep processor active without echoing mic into phone speaker
    const muteGain = micCtx.createGain();
    muteGain.gain.value = 0;
    sourceNode.connect(scriptProcessor);
    scriptProcessor.connect(muteGain);
    muteGain.connect(micCtx.destination);

    // Pre-allocated reusable buffer to prevent mobile GC thrashing
    const reusablePcm16 = new Int16Array(2048);

    scriptProcessor.onaudioprocess = (e) => {
      // If paused, drop mic audio chunks to prevent background noise from sending to Gemini
      if (refs.isPausedRef?.current) {
        if (refs.userVolSmoothed.current !== 0) {
          refs.userVolSmoothed.current = 0;
          callbacks.setUserVolume(0);
        }
        return;
      }

      const floatData = e.inputBuffer.getChannelData(0);

      // Compute Mic dynamic volume with responsive smoothing
      let sum = 0;
      for (let i = 0; i < floatData.length; i++) {
        sum += floatData[i] * floatData[i];
      }
      const rms = Math.sqrt(sum / floatData.length);
      refs.userVolSmoothed.current = refs.userVolSmoothed.current * 0.75 + rms * 0.25;
      callbacks.setUserVolume(refs.userVolSmoothed.current > 0.003 ? refs.userVolSmoothed.current : 0);

      // Set visual states based on volume activity threshold
      if (rms > 0.02) {
        callbacks.setSessionState((prev) => (prev === "idle" ? "listening" : prev));
      }

      const activeWs = ws && "current" in ws ? ws.current : ws;
      if (!activeWs || activeWs.readyState !== WebSocket.OPEN) {
        return;
      }

      // Convert F32 to standard Int16 signed binary PCM buffer
      const len = floatData.length;
      for (let i = 0; i < len; i++) {
        const sample = Math.max(-1, Math.min(1, floatData[i]));
        reusablePcm16[i] = sample < 0 ? sample * 32768 : sample * 32767;
      }

      // Push standard Base64 chunks inside currently active WS live socket
      activeWs.send(
        JSON.stringify({
          type: "audio",
          data: arrayBufferToBase64(reusablePcm16.buffer.slice(0, len * 2)),
        })
      );
    };
  }
}
