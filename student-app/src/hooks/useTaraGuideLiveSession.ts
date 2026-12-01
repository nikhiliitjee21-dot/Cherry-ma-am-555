import { useState, useRef, useEffect, useCallback } from "react";
import { AudioStreamer } from "../utils/AudioStreamer";
import { LiveTranscription } from "../types";
import { getWebSocketUrl } from "../utils/apiConfig";
import { getActiveApiKey } from "../utils/geminiKeyStorage";

export type TaraLiveState = "disconnected" | "connecting" | "idle" | "listening" | "speaking" | "error";

export interface UseTaraGuideLiveSessionProps {
  studentName?: string;
  grade?: string;
  board?: string;
  subject?: string;
  problemText?: string;
  replyContext?: string;
  onToast?: (message: string, type: "info" | "success" | "error") => void;
}

export function useTaraGuideLiveSession({
  studentName = "Student",
  grade = "Class 10",
  board = "CBSE",
  subject = "Mathematics",
  problemText = "",
  replyContext = "",
  onToast,
}: UseTaraGuideLiveSessionProps) {
  const [sessionState, setSessionState] = useState<TaraLiveState>("disconnected");
  const [userVolume, setUserVolume] = useState<number>(0);
  const [taraVolume, setTaraVolume] = useState<number>(0);
  const [userTranscript, setUserTranscript] = useState<LiveTranscription>({ text: "", finished: true });
  const [taraTranscript, setTaraTranscript] = useState<LiveTranscription>({ text: "", finished: true });
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const wsRef = useRef<WebSocket | null>(null);
  const streamerRef = useRef<AudioStreamer | null>(null);
  const taraTurnIdRef = useRef<string | null>(null);
  const isMutedRef = useRef<boolean>(false);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const getStreamer = (): AudioStreamer => {
    if (!streamerRef.current) {
      streamerRef.current = new AudioStreamer();
    }
    return streamerRef.current;
  };

  const stopTaraPlayback = useCallback(() => {
    if (streamerRef.current) {
      streamerRef.current.stopPlayback();
    }
    setTaraVolume(0);
  }, []);

  const disconnectTara = useCallback(() => {
    setSessionState("disconnected");

    if (streamerRef.current) {
      streamerRef.current.destroy();
      streamerRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch (e) {}
      wsRef.current = null;
    }

    setUserVolume(0);
    setTaraVolume(0);
    taraTurnIdRef.current = null;
  }, []);

  const handleServerMessage = useCallback(
    async (event: MessageEvent) => {
      try {
        const msg = JSON.parse(event.data);

        // Model audio playback chunks
        if (msg.type === "audio" && msg.data) {
          setSessionState("speaking");
          const streamer = getStreamer();
          await streamer.playAudioChunk(msg.data, () => {
            if (streamer.getPlaybackVolume() === 0) {
              setSessionState((prev) => (prev === "speaking" ? "idle" : prev));
              setTaraVolume(0);
            }
          });
        }
        // Interruption by student speech
        else if (msg.type === "interrupted") {
          console.log("[WS Guide Live] Tara Ma'am interrupted by student voice.");
          stopTaraPlayback();
          setSessionState("listening");
          setTaraTranscript((prev) => ({ ...prev, finished: true }));
          taraTurnIdRef.current = null;
        }
        // Transcriptions (Input from Student)
        else if (msg.type === "inputTranscription") {
          setUserTranscript({
            text: msg.text,
            finished: msg.finished,
          });
        }
        // Transcriptions (Output from Tara Ma'am)
        else if (msg.type === "outputTranscription") {
          if (!taraTurnIdRef.current) {
            taraTurnIdRef.current = "tara-" + Math.random().toString(36).substring(2, 9);
            setTaraTranscript({
              text: msg.text,
              finished: msg.finished,
              id: taraTurnIdRef.current,
            });
          } else {
            setTaraTranscript((prev) => {
              const currentId = taraTurnIdRef.current || prev.id;
              const originalText = prev.id === currentId ? prev.text : "";
              return {
                text: originalText + msg.text,
                finished: msg.finished,
                id: currentId,
              };
            });
          }

          if (msg.finished) {
            taraTurnIdRef.current = null;
          } else {
            setSessionState("speaking");
          }
        }
        // Handshake confirmed
        else if (msg.type === "ready") {
          console.log("[WS Guide Live] Handshake completed with Tara Ma'am.");
          setSessionState("idle");
          onToast?.("Tara Ma'am is online! Bolna shuru karein 🧭", "success");
        }
        // Server disconnection or quota/network error
        else if (msg.type === "disconnected" || msg.type === "error") {
          console.warn("[WS Guide Live] Session ended/errored:", msg.error);
          disconnectTara();
          if (msg.type === "error") {
            onToast?.(msg.error || "Voice connection closed.", "error");
          }
        }
      } catch (err) {
        console.error("[WS Guide Live] Message parsing error:", err);
      }
    },
    [onToast, stopTaraPlayback, disconnectTara]
  );

  const connectTara = useCallback(async () => {
    if (sessionState !== "disconnected") return;

    setSessionState("connecting");
    onToast?.("Connecting with Tara Ma'am (Live Voice)... 🧭", "info");

    try {
      const streamer = getStreamer();
      const apiKey = getActiveApiKey();

      const query = new URLSearchParams({
        studentName,
        grade,
        board,
        subject,
        replyContext: replyContext || problemText,
      });

      if (apiKey) {
        query.set("apiKey", apiKey);
      }

      const wsUrl = getWebSocketUrl(`/api/guide-live?${query.toString()}`);
      console.log("[WS Guide Live] Connecting to WebSocket:", wsUrl);
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onmessage = handleServerMessage;
      ws.onclose = () => {
        console.log("[WS Guide Live] WebSocket connection closed.");
        disconnectTara();
      };
      ws.onerror = (e) => {
        console.error("[WS Guide Live] WebSocket encountered error:", e);
        setSessionState("error");
        onToast?.("Failed connecting to Tara Voice. Retrying...", "error");
        disconnectTara();
      };

      // Start capturing microphone audio (PCM16 16kHz)
      await streamer.startRecording(
        (base64PCM) => {
          if (isMutedRef.current) return;
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(
              JSON.stringify({
                type: "audio",
                data: base64PCM,
              })
            );
          }
        },
        (micVol) => {
          if (isMutedRef.current) {
            setUserVolume(0);
            return;
          }
          setUserVolume(micVol);
          if (micVol > 0.02) {
            setSessionState((prev) => (prev === "idle" ? "listening" : prev));
          }
        }
      );

      // Heartbeat ping interval
      const pingInterval = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "ping" }));
        }
      }, 15000);

      ws.addEventListener("close", () => clearInterval(pingInterval));
    } catch (err: any) {
      console.error("[WS Guide Live] Microphone start error:", err);
      setSessionState("error");
      onToast?.(err.message || "Microphone access is required for Voice Discussion.", "error");
      disconnectTara();
    }
  }, [sessionState, studentName, grade, board, subject, replyContext, problemText, onToast, handleServerMessage, disconnectTara]);

  // Volume monitoring loop for smooth visualizer animation
  useEffect(() => {
    let animId: number;
    const monitorVolume = () => {
      if (streamerRef.current && sessionState === "speaking") {
        const vol = streamerRef.current.getPlaybackVolume();
        setTaraVolume(vol);
      } else {
        setTaraVolume(0);
      }
      animId = requestAnimationFrame(monitorVolume);
    };
    monitorVolume();
    return () => cancelAnimationFrame(animId);
  }, [sessionState]);

  useEffect(() => {
    return () => {
      disconnectTara();
    };
  }, [disconnectTara]);

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const sendVisualRoughWork = useCallback(
    (base64Image: string, mimeType: string = "image/png", prompt?: string) => {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(
          JSON.stringify({
            type: "image",
            data: base64Image,
            mimeType,
            prompt:
              prompt ||
              `Tara Ma'am, maine abhi rough work canvas par yeh calculation draw kiya hai. Kripya dekh kar batayein ki mere steps sahi hain ya nahi?`,
          })
        );
        onToast?.("Rough Work snapshot Live Voice me Tara Ma'am ko share ho gaya! 🎨🎙️", "success");
      }
    },
    [onToast]
  );

  return {
    state: sessionState,
    userVolume,
    taraVolume,
    userTranscript,
    taraTranscript,
    isMuted,
    toggleMute,
    connect: connectTara,
    disconnect: disconnectTara,
    sendVisualRoughWork,
  };
}
