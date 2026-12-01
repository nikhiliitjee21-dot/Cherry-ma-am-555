import { useState, useRef, useEffect, useCallback } from "react";
import { SessionState, LiveTranscription } from "../types";
import { stopAllPlayback, drainPausedAudioQueue } from "./live-session/audioPlaybackEngine";
import { setupMicrophoneStream } from "./live-session/audioCaptureManager";
import { useVolumeMonitor } from "./live-session/useVolumeMonitor";
import { useAudioLifecycle } from "./live-session/useAudioLifecycle";
import { UseLiveSessionProps } from "./live-session/types";
import { LiveWebSocketClient } from "./live-session/liveWebSocketClient";
import { processLiveServerMessage } from "./live-session/liveMessageProcessor";
import { createPlaybackClockState, getPlaybackClockSnapshot, PlaybackClockState } from "./live-session/playbackClock";
import { isExplainerDocumentMode } from "../utils/documentModeUtils";

export function useLiveSession({
  onThemeChange,
  onToast,
  onNextTopic,
  onClassComplete,
  onTeachingPhaseChange,
  onUpdateWhiteboard,
  studentName,
  grade,
  board,
  mediumOfLearning,
  subject,
  activeTopicIndex,
  sessionId,
  mode,
  topicTitle,
}: UseLiveSessionProps) {
  const [sessionState, setSessionState] = useState<SessionState>("disconnected");
  const sessionStateRef = useRef<SessionState>("disconnected");
  useEffect(() => { sessionStateRef.current = sessionState; }, [sessionState]);

  const [teachingPhase, setTeachingPhase] = useState<string>("intro");
  const teachingPhaseRef = useRef<string>("intro");
  useEffect(() => { teachingPhaseRef.current = teachingPhase; }, [teachingPhase]);

  const nextTopicRef = useRef(onNextTopic);
  const classCompleteRef = useRef(onClassComplete);
  const updateWhiteboardRef = useRef(onUpdateWhiteboard);
  const lastActiveTopicIndexRef = useRef<number | undefined>(activeTopicIndex);
  const lastSyncedTopicIndexRef = useRef<number | undefined>(activeTopicIndex);
  const sessionIdRef = useRef(sessionId);
  useEffect(() => { sessionIdRef.current = sessionId; }, [sessionId]);

  useEffect(() => {
    nextTopicRef.current = onNextTopic;
    classCompleteRef.current = onClassComplete;
    updateWhiteboardRef.current = onUpdateWhiteboard;
    lastActiveTopicIndexRef.current = activeTopicIndex;
  }, [onNextTopic, onClassComplete, onUpdateWhiteboard, activeTopicIndex]);

  const [userVolume, setUserVolume] = useState<number>(0);
  const [cherryVolume, setCherryVolume] = useState<number>(0);
  const [isMicActive, setIsMicActive] = useState<boolean>(true);
  const playbackAnalyserRef = useRef<AnalyserNode | null>(null);

  const [userTranscript, setUserTranscript] = useState<LiveTranscription>({ text: "", finished: true });
  const [cherryTranscript, setCherryTranscript] = useState<LiveTranscription>({ text: "", finished: true });

  const wsRef = useRef<WebSocket | null>(null);
  const wsClientRef = useRef<LiveWebSocketClient | null>(null);
  const cherryTurnIdRef = useRef<string | null>(null), userTurnIdRef = useRef<string | null>(null);
  const isConnectingRef = useRef<boolean>(false);

  const micCtxRef = useRef<AudioContext | null>(null), playbackCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null), micStreamRef = useRef<MediaStream | null>(null);
  const activeSources = useRef<AudioBufferSourceNode[]>([]);
  const nextStartTimeRef = useRef<number>(0);
  const userVolSmoothed = useRef<number>(0), cherryVolSmoothed = useRef<number>(0);
  const queueEmptyTimerRef = useRef<NodeJS.Timeout | null>(null), isPausedRef = useRef<boolean>(false);
  const pausedAudioQueueRef = useRef<string[]>([]);
  const playbackClockStateRef = useRef<PlaybackClockState>(createPlaybackClockState());

  const playbackRefs = {
    playbackCtxRef,
    playbackAnalyserRef,
    activeSources,
    nextStartTimeRef,
    cherryVolSmoothed,
    queueEmptyTimerRef,
    isPausedRef,
    pausedAudioQueueRef,
    playbackClockStateRef,
  };

  const stopPlayback = useCallback(() => {
    stopAllPlayback(playbackRefs, setCherryVolume);
  }, []);

  const disconnectSession = useCallback(() => {
    if (queueEmptyTimerRef.current) { clearTimeout(queueEmptyTimerRef.current); queueEmptyTimerRef.current = null; }
    isConnectingRef.current = false;
    setSessionState("disconnected");
    if (wsClientRef.current) { wsClientRef.current.disconnect(); wsClientRef.current = null; }
    if (micStreamRef.current) { micStreamRef.current.getTracks().forEach((t) => t.stop()); micStreamRef.current = null; }
    if (processorRef.current) { try { processorRef.current.disconnect(); } catch (_) {} processorRef.current = null; }
    stopPlayback();
    if (micCtxRef.current) { try { micCtxRef.current.close(); } catch (_) {} micCtxRef.current = null; }
    if (playbackCtxRef.current) { try { playbackCtxRef.current.close(); } catch (_) {} playbackCtxRef.current = null; }
    if (wsRef.current) { try { wsRef.current.close(); } catch (_) {} wsRef.current = null; }
    setUserVolume(0);
    userVolSmoothed.current = 0;
    setIsPaused(false);
    isPausedRef.current = false;
    pausedAudioQueueRef.current = [];
    setUserTranscript({ text: "", finished: true });
    setCherryTranscript({ text: "", finished: true });
    cherryTurnIdRef.current = null;
    userTurnIdRef.current = null;
  }, [stopPlayback]);

  const handleServerMessage = useCallback(
    async (event: MessageEvent) => {
      await processLiveServerMessage(event, {
        playbackRefs,
        setSessionState,
        setCherryVolume,
        stopPlayback,
        cherryTurnIdRef,
        userTurnIdRef,
        setUserTranscript,
        setCherryTranscript,
        onThemeChange,
        onToast,
        nextTopicRef,
        classCompleteRef,
        updateWhiteboardRef,
        onTeachingPhaseChange,
        setTeachingPhase,
        teachingPhaseRef,
        lastActiveTopicIndexRef,
        lastSyncedTopicIndexRef,
        activeTopicIndex,
        wsRef,
        isExplainer: isExplainerDocumentMode(mode),
      });
    },
    [onThemeChange, onToast, stopPlayback, onTeachingPhaseChange, activeTopicIndex, mode]
  );

  const connectSession = async (overrideSessionId?: string) => {
    if (isConnectingRef.current) return;
    if (sessionStateRef.current !== "disconnected" && sessionStateRef.current !== "error") return;
    if (wsClientRef.current?.isOpen) return;

    if (overrideSessionId) {
      sessionIdRef.current = overrideSessionId;
    }

    isConnectingRef.current = true;
    setSessionState("connecting");
    onToast("Connecting to Cherry...", "info");

    try {
      setIsPaused(false);
      isPausedRef.current = false;
      pausedAudioQueueRef.current = [];
      if (wsClientRef.current) { wsClientRef.current.disconnect(); wsClientRef.current = null; }
      if (playbackCtxRef.current) { try { playbackCtxRef.current.close(); } catch (_) {} playbackCtxRef.current = null; }
      stopPlayback();

      const playbackCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      playbackCtxRef.current = playbackCtx;
      if (playbackCtx.state === "suspended") await playbackCtx.resume();

      const analyser = playbackCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.connect(playbackCtx.destination);
      playbackAnalyserRef.current = analyser;

      const client = new LiveWebSocketClient(
        () => ({
          grade,
          board,
          mediumOfLearning,
          studentName,
          subject,
          activeTopicIndex,
          sessionId: overrideSessionId || sessionIdRef.current || sessionId,
          mode,
          topicTitle,
        }),
        {
          onMessage: handleServerMessage,
          onStateChange: (newState) => {
            if (newState === "idle" || newState === "speaking" || newState === "listening") {
              isConnectingRef.current = false;
            }
            setSessionState(newState);
          },
          onToast,
          onFatalDisconnect: () => disconnectSession(),
          onSocketCreated: (ws) => {
            wsRef.current = ws;
          },
        }
      );
      wsClientRef.current = client;
      const ws = client.connect();
      wsRef.current = ws;

      await setupMicrophoneStream(
        { micStreamRef, micCtxRef, processorRef, userVolSmoothed, sessionStateRef, teachingPhaseRef, activeSources, playbackCtxRef, nextStartTimeRef, isPausedRef },
        { setIsMicActive, setUserVolume, setSessionState, onToast },
        wsRef
      );
    } catch (err: any) {
      isConnectingRef.current = false;
      setSessionState("error");
      onToast(err.message || "Failed initializing audio streams.", "error");
      disconnectSession();
    }
  };

  useEffect(() => () => disconnectSession(), [disconnectSession]);

  useVolumeMonitor({
    playbackAnalyserRef,
    sessionState,
    cherryVolSmoothed,
    setCherryVolume,
  });

  useAudioLifecycle(playbackCtxRef, micCtxRef);

  const lastInjectedPromptRef = useRef<{ text: string; time: number }>({ text: "", time: 0 });
  const injectPromptText = useCallback((text: string) => {
    const now = Date.now();
    if (lastInjectedPromptRef.current.text === text && now - lastInjectedPromptRef.current.time < 2500) {
      return;
    }
    lastInjectedPromptRef.current = { text, time: now };
    if (wsClientRef.current?.isOpen) {
      wsClientRef.current.send(JSON.stringify({ type: "injectPrompt", text }));
    }
  }, []);

  useEffect(() => {
    if (
      wsClientRef.current?.isOpen &&
      typeof activeTopicIndex === "number" &&
      lastSyncedTopicIndexRef.current !== activeTopicIndex
    ) {
      lastSyncedTopicIndexRef.current = activeTopicIndex;
      wsClientRef.current.send(JSON.stringify({ type: "syncActiveTopic", activeTopicIndex, source: "manual" }));
    }
  }, [activeTopicIndex]);

  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [speechSpeed, setSpeechSpeed] = useState<number>(1);

  const pauseTeaching = useCallback(async () => {
    setIsPaused(true);
    isPausedRef.current = true;
    if (playbackCtxRef.current && playbackCtxRef.current.state === "running") {
      try { await playbackCtxRef.current.suspend(); } catch (_) {}
    }
    setCherryVolume(0);
    cherryVolSmoothed.current = 0;
    wsClientRef.current?.send(JSON.stringify({ type: "pauseTeaching" }));
  }, [setCherryVolume]);

  const resumeTeaching = useCallback(async () => {
    setIsPaused(false);
    isPausedRef.current = false;
    if (playbackCtxRef.current && playbackCtxRef.current.state === "suspended") {
      try { await playbackCtxRef.current.resume(); } catch (_) {}
    }
    if (playbackRefs.pausedAudioQueueRef?.current && playbackRefs.pausedAudioQueueRef.current.length > 0) {
      setSessionState("speaking");
    }
    await drainPausedAudioQueue(playbackRefs, () => {
      setSessionState((prev) => (prev === "speaking" ? "idle" : prev));
      setCherryVolume(0);
      cherryVolSmoothed.current = 0;
    });
    wsClientRef.current?.send(JSON.stringify({ type: "resumeTeaching" }));
  }, [setCherryVolume]);

  const togglePauseTeaching = useCallback(() => (isPaused ? resumeTeaching() : pauseTeaching()), [isPaused, resumeTeaching, pauseTeaching]);

  return {
    state: sessionState,
    isPaused,
    pauseTeaching,
    resumeTeaching,
    togglePauseTeaching,
    userVolume,
    cherryVolume,
    userTranscript,
    cherryTranscript,
    connect: connectSession,
    disconnect: disconnectSession,
    stopPlayback,
    injectPromptText,
    speechSpeed,
    setSpeechSpeed,
    isMicActive,
    teachingPhase,
    setTeachingPhase,
    micStream: micStreamRef.current,
    playbackStream: null as MediaStream | null,
    getAudioClock: () => getPlaybackClockSnapshot(playbackClockStateRef.current, playbackCtxRef.current, nextStartTimeRef.current, activeSources.current.length),
  };
}
