/**
 * liveMessageProcessor.ts
 * Processes WebSocket events and streams from Cherry Ma'am's Gemini Live server.
 */
import type { MutableRefObject, Dispatch, SetStateAction } from "react";
import { SessionState, LiveTranscription } from "../../types";
import { queueAudioPlayback, PlaybackEngineRefs } from "./audioPlaybackEngine";
import { dispatchToolCalls } from "./toolCallDispatcher";
import { detectTeachingPhaseFromSpeech, resolveTeachingPhaseTransition } from "../../utils/teachingPhaseEngine";

export interface LiveMessageProcessorContext {
  playbackRefs: PlaybackEngineRefs;
  setSessionState: Dispatch<SetStateAction<SessionState>>;
  setCherryVolume: (vol: number) => void;
  stopPlayback: () => void;
  cherryTurnIdRef: MutableRefObject<string | null>;
  userTurnIdRef?: MutableRefObject<string | null>;
  setUserTranscript: Dispatch<SetStateAction<LiveTranscription>>;
  setCherryTranscript: Dispatch<SetStateAction<LiveTranscription>>;
  onThemeChange?: (theme: string) => void;
  onToast: (message: string, type: "info" | "success" | "error") => void;
  nextTopicRef: MutableRefObject<any>;
  classCompleteRef: MutableRefObject<any>;
  updateWhiteboardRef: MutableRefObject<any>;
  onTeachingPhaseChange?: (phase: string) => void;
  setTeachingPhase: (phase: string) => void;
  teachingPhaseRef: MutableRefObject<string>;
  lastActiveTopicIndexRef: MutableRefObject<number | undefined>;
  lastSyncedTopicIndexRef?: MutableRefObject<number | undefined>;
  activeTopicIndex?: number;
  wsRef: MutableRefObject<WebSocket | null>;
  isExplainer?: boolean;
}

export async function processLiveServerMessage(
  event: MessageEvent,
  ctx: LiveMessageProcessorContext
): Promise<void> {
  try {
    const msg = JSON.parse(event.data);

    if (msg.type === "turnPending") {
      if (!ctx.playbackRefs.isPausedRef?.current) {
        ctx.setSessionState("speaking");
      }
    } else if (msg.type === "audio" && msg.data) {
      if (!ctx.playbackRefs.isPausedRef?.current) {
        ctx.setSessionState("speaking");
      }
      await queueAudioPlayback(msg.data, ctx.playbackRefs, () => {
        if (!ctx.playbackRefs.isPausedRef?.current) {
          ctx.setSessionState((prev) => (prev === "speaking" ? "idle" : prev));
        }
        ctx.setCherryVolume(0);
        ctx.playbackRefs.cherryVolSmoothed.current = 0;
      });
    } else if (msg.type === "interrupted") {
      ctx.stopPlayback();
      ctx.setSessionState("listening");
      ctx.setCherryTranscript((prev) => {
        if (prev.id && prev.id === ctx.cherryTurnIdRef.current) {
          return { ...prev, finished: true };
        }
        return prev;
      });
      ctx.cherryTurnIdRef.current = null;
    } else if (msg.type === "toolCall") {
      dispatchToolCalls(msg.toolCall, {
        onThemeChange: ctx.onThemeChange,
        onToast: ctx.onToast,
        nextTopicRef: ctx.nextTopicRef,
        classCompleteRef: ctx.classCompleteRef,
        updateWhiteboardRef: ctx.updateWhiteboardRef,
        onTeachingPhaseChange: ctx.onTeachingPhaseChange,
        setTeachingPhase: ctx.setTeachingPhase,
        teachingPhaseRef: ctx.teachingPhaseRef,
        lastActiveTopicIndexRef: ctx.lastActiveTopicIndexRef,
        lastSyncedTopicIndexRef: ctx.lastSyncedTopicIndexRef,
        activeTopicIndex: ctx.activeTopicIndex,
        wsRef: ctx.wsRef,
        isExplainer: ctx.isExplainer,
      });
    } else if (msg.type === "inputTranscription") {
      const delta = msg.text || "";
      if (ctx.userTurnIdRef) {
        if (!ctx.userTurnIdRef.current) {
          ctx.userTurnIdRef.current = "user-" + Math.random().toString(36).substring(2, 11);
          ctx.setUserTranscript({ text: delta, finished: !!msg.finished, id: ctx.userTurnIdRef.current });
        } else {
          ctx.setUserTranscript((prev) => {
            const currentId = ctx.userTurnIdRef?.current || prev.id;
            const originalText = prev.id === currentId ? (prev.text || "") : "";
            const needsSpace =
              originalText &&
              !originalText.endsWith(" ") &&
              delta &&
              !delta.startsWith(" ") &&
              !/^[.,!?;:']/.test(delta);
            const combinedText = needsSpace ? `${originalText} ${delta}` : `${originalText}${delta}`;
            return { text: combinedText, finished: !!msg.finished, id: currentId };
          });
        }
        if (msg.finished) {
          ctx.userTurnIdRef.current = null;
        }
      } else {
        ctx.setUserTranscript({ text: delta, finished: !!msg.finished });
      }
    } else if (msg.type === "outputTranscription") {
      if (!ctx.cherryTurnIdRef.current) {
        ctx.cherryTurnIdRef.current = "cherry-" + Math.random().toString(36).substring(2, 11);
        ctx.setCherryTranscript({ text: msg.text, finished: msg.finished, id: ctx.cherryTurnIdRef.current });
      } else {
        ctx.setCherryTranscript((prev) => {
          const currentId = ctx.cherryTurnIdRef.current || prev.id;
          const originalText = prev.id === currentId ? prev.text : "";
          return { text: originalText + msg.text, finished: msg.finished, id: currentId! };
        });
      }
      if (msg.finished) ctx.cherryTurnIdRef.current = null;
      if (!msg.finished && !ctx.playbackRefs.isPausedRef?.current) ctx.setSessionState("speaking");

      if (!ctx.isExplainer && msg.text) {
        const detected = detectTeachingPhaseFromSpeech(msg.text, ctx.teachingPhaseRef.current);
        if (detected && detected !== ctx.teachingPhaseRef.current) {
          ctx.setTeachingPhase(detected);
          ctx.teachingPhaseRef.current = detected;
          if (ctx.onTeachingPhaseChange) ctx.onTeachingPhaseChange(detected);
        }
      }
    } else if (msg.type === "ready") {
      ctx.setSessionState("idle");
      ctx.onToast("Cherry's online! Start talking whenever you're ready. 😘", "success");
    } else if (msg.type === "phaseSync") {
      if (msg.phase) {
        const curPhase = ctx.teachingPhaseRef.current || "intro";
        const res = resolveTeachingPhaseTransition(curPhase, msg.phase, false);
        if (res.phase !== curPhase) {
          ctx.setTeachingPhase(res.phase);
          ctx.teachingPhaseRef.current = res.phase;
          if (ctx.onTeachingPhaseChange) ctx.onTeachingPhaseChange(res.phase);
        }
      }
    } else if (msg.type === "syncActiveTopic") {
      if (typeof msg.activeTopicIndex === "number" && ctx.nextTopicRef.current) {
        ctx.lastActiveTopicIndexRef.current = msg.activeTopicIndex;
        ctx.nextTopicRef.current(msg.activeTopicIndex);
      }
      if (msg.content && ctx.updateWhiteboardRef.current) {
        ctx.updateWhiteboardRef.current(msg.content, false, undefined, undefined, true);
      }
    } else if (msg.type === "pauseSync") {
      if (typeof msg.isPaused === "boolean" && ctx.playbackRefs.isPausedRef) {
        ctx.playbackRefs.isPausedRef.current = msg.isPaused;
      }
    } else if (msg.type === "restoreState") {
      if (msg.teachingPhase) {
        ctx.setTeachingPhase(msg.teachingPhase);
        if (ctx.onTeachingPhaseChange) ctx.onTeachingPhaseChange(msg.teachingPhase);
      }
      if (typeof msg.activeTopicIndex === "number" && ctx.nextTopicRef.current && msg.activeTopicIndex !== ctx.lastActiveTopicIndexRef.current) {
        ctx.lastActiveTopicIndexRef.current = msg.activeTopicIndex;
        ctx.nextTopicRef.current(msg.activeTopicIndex);
      }
      if (msg.whiteboardNotes && ctx.updateWhiteboardRef.current) {
        ctx.updateWhiteboardRef.current(msg.whiteboardNotes, false, undefined, undefined, true);
      }
    } else if (msg.type === "error") {
      ctx.setSessionState("error");
      ctx.onToast(msg.error || "A connection fault occurred.", "error");
    }
  } catch (err) {
    console.error("[Client Hook] WS process message failed:", err);
  }
}
