/**
 * useClassroomAutoStart.ts
 * Manages fallback auto-start lesson trigger and uploaded state sync for Cherry Ma'am
 */
import { useRef, useEffect } from "react";
import { buildAutoLessonPromptAndToast } from "../../utils/cherryAutoPrompts";

interface UseClassroomAutoStartProps {
  state: string;
  teachingPhase: string;
  customBoardContent: string;
  activeDocument: any;
  studentDetails: any;
  topics?: string[];
  activeTopicIndex?: number;
  setUploadedButWaitingWakeup: (val: boolean) => void;
  injectPromptText: (text: string) => void;
  addToast: (message: string, type: "info" | "success" | "error") => void;
}

export function useClassroomAutoStart({
  state,
  teachingPhase,
  customBoardContent,
  activeDocument,
  studentDetails,
  topics,
  activeTopicIndex,
  setUploadedButWaitingWakeup,
  injectPromptText,
  addToast,
}: UseClassroomAutoStartProps) {
  const lastStateRef = useRef<string>("disconnected");
  const hasInjectedAutoStartRef = useRef<boolean>(false);
  const fallbackTimerRef = useRef<NodeJS.Timeout | null>(null);

  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const upperBoard = (customBoardContent || "").toUpperCase();
    const isOpenBoard = activeDocument?.mode === "open_board";
    const isPastIntro =
      (teachingPhase && teachingPhase !== "intro") ||
      (!isOpenBoard &&
        customBoardContent &&
        customBoardContent.trim().length > 40 &&
        !upperBoard.includes("PREDICTION POLL") &&
        !upperBoard.includes("GUT-CHECK"));

    if (state === "disconnected") {
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      // Do not reset auto-start if class was already underway or past intro
      if (isPastIntro) {
        hasInjectedAutoStartRef.current = true;
      } else {
        hasInjectedAutoStartRef.current = false;
      }
    } else if (state === "speaking") {
      // Server-side kickoff is already delivering spoken audio; cancel fallback trigger permanently
      hasInjectedAutoStartRef.current = true;
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    } else if (
      (state === "idle" || state === "listening") &&
      lastStateRef.current === "connecting" &&
      !hasInjectedAutoStartRef.current &&
      !isPastIntro
    ) {
      // Server-side kickoff was dispatched at t=0ms on WebSocket connection.
      // Wait for server-side audio turn to begin speaking. If no speech arrives within 5s, trigger fallback.
      if (!fallbackTimerRef.current) {
        fallbackTimerRef.current = setTimeout(() => {
          fallbackTimerRef.current = null;
          if (!hasInjectedAutoStartRef.current && stateRef.current !== "speaking") {
            hasInjectedAutoStartRef.current = true;
            const currentTopic = topics && typeof activeTopicIndex === "number" ? topics[activeTopicIndex] : undefined;
            const { prompt, toastMessage } = buildAutoLessonPromptAndToast(activeDocument, studentDetails, currentTopic);
            console.log("[useClassroomAutoStart] Server kickoff did not yield speech within 5s. Triggering fallback kickoff...");
            injectPromptText(prompt);
            addToast(toastMessage, "info");
          }
        }, 5000);
      }
    }
    lastStateRef.current = state;

    return () => {
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };
  }, [state, activeDocument, injectPromptText, addToast, studentDetails, teachingPhase, customBoardContent, topics, activeTopicIndex]);

  useEffect(() => {
    if (state !== "disconnected") {
      setUploadedButWaitingWakeup(false);
    }
  }, [state, setUploadedButWaitingWakeup]);
}
