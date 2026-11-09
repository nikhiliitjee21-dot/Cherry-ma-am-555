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
      // Fire kickoff trigger immediately upon connection without delay (parity with Test-ai-tutor-)
      hasInjectedAutoStartRef.current = true;
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      const currentTopic = topics && typeof activeTopicIndex === "number" ? topics[activeTopicIndex] : undefined;
      const { prompt, toastMessage } = buildAutoLessonPromptAndToast(activeDocument, studentDetails, currentTopic);
      injectPromptText(prompt);
      addToast(toastMessage, "success");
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
