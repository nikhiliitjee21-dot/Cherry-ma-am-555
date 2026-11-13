import { useState, useRef, useEffect, type Dispatch, type SetStateAction } from "react";
import { ThemeType } from "../types";
import { useLiveSession } from "./useLiveSession";
import { smartMergeWhiteboardNotes, sanitizeRawBoardData } from "../utils/boardFilter";
import { isExplainerDocumentMode, isOpenBoardMode } from "../utils/documentModeUtils";
import { saveActiveLearningContext } from "../utils/activeLearningStore";
import { triggerCelebrationConfetti } from "../utils/confetti";
import { isBoardContentComplete } from "../utils/blackboardSnapshotEngine";
import { useClassroomTopicNavigation } from "./classroom/useClassroomTopicNavigation";
import { useClassroomSessionEnd } from "./classroom/useClassroomSessionEnd";
import { useClassroomPrompts } from "./classroom/useClassroomPrompts";
import { useClassroomAutoStart } from "./classroom/useClassroomAutoStart";
import { UseClassroomControllerProps } from "./classroom/types";

export type { UseClassroomControllerProps };

export function useClassroomController({
  sessionId,
  setSessionId,
  user,
  studentDetails,
  customBoardContent,
  setCustomBoardContent,
  topicBoardsContent,
  setTopicBoardsContent,
  activeTopicIndex,
  setActiveTopicIndex,
  topics,
  activeDocument,
  currentScreen,
  setCurrentScreen,
  showBrandSplash,
  showIntroWalkthrough,
  showEnrollmentScreen,
  uploadedButWaitingWakeup = false,
  setUploadedButWaitingWakeup,
  setPostLessonSession,
  setShowPostLessonModal,
  setPastSessions,
  addToast,
  handleThemeChange,
  autoCaptureSnapshot,
}: UseClassroomControllerProps) {
  const onNextTopicRef = useRef<((targetIdx?: number) => void) | undefined>(undefined);
  const onClassCompleteRef = useRef<() => void>(undefined);
  const currentPhaseRef = useRef<string>("intro");
  const activeTopicIndexRef = useRef<number>(activeTopicIndex);
  useEffect(() => { activeTopicIndexRef.current = activeTopicIndex; }, [activeTopicIndex]);
  const [choreographyStyle, setChoreographyStyle] = useState<"write_then_read" | "simultaneous_chalk_and_talk">("write_then_read");

  const persistContext = (bbContent: string) => {
    saveActiveLearningContext({
      sourceMode: activeDocument ? (activeDocument.mimeType === "video/youtube" ? "explainer_youtube" : "explainer_doc") : "live_blackboard",
      title: activeDocument?.filename || `Classroom: ${studentDetails.subject || "Lesson"}`,
      subject: studentDetails.subject,
      grade: studentDetails.grade,
      board: studentDetails.board,
      mediumOfLearning: studentDetails.mediumOfLearning,
      blackboardContent: bbContent,
      documentMarkdown: activeDocument?.markdown || "",
      topics,
      sessionId: sessionId || undefined,
    });
  };

  // 1. Hook Live Session
  const {
    state,
    isPaused,
    pauseTeaching,
    resumeTeaching,
    togglePauseTeaching,
    userVolume,
    cherryVolume,
    userTranscript,
    cherryTranscript,
    connect,
    disconnect,
    injectPromptText,
    speechSpeed,
    setSpeechSpeed,
    teachingPhase,
    setTeachingPhase,
    micStream,
    playbackStream,
    getAudioClock,
  } = useLiveSession({
    onThemeChange: handleThemeChange,
    onToast: addToast,
    onNextTopic: (targetIdx?: number) => {
      if (typeof targetIdx === "number") activeTopicIndexRef.current = targetIdx;
      onNextTopicRef.current?.(targetIdx);
    },
    onClassComplete: () => {
      onClassCompleteRef.current?.();
      triggerCelebrationConfetti();
    },
    onTeachingPhaseChange: (phase) => {
      currentPhaseRef.current = phase;
      const phaseLabels: Record<string, string> = {
        intro: "Intro (Prichey) 🎒",
        concept: "Concept (Chalk Notes) 🖊️",
        example: "Worked Numerical & Traps 📝",
        doubt: "Doubts Solving (Sawal-Jawab) ❓",
        transition: "Transition Sequence 🚀",
        complete: "Class Graduation 🎉🎓",
      };
      if (phase.toLowerCase() === "complete") {
        triggerCelebrationConfetti();
      }
      addToast(`Cherry Ma'am moved to: ${phaseLabels[phase] || phase}`, "info");
      persistContext(customBoardContent);
    },
    onUpdateWhiteboard: (content, append, activePhase, style, isCanonical) => {
      if (style) {
        setChoreographyStyle(style);
      } else if ((activePhase || currentPhaseRef.current) === "example" || /step|numerical|calculate|given/i.test(content)) {
        setChoreographyStyle("simultaneous_chalk_and_talk");
      } else {
        setChoreographyStyle("write_then_read");
      }
      setCustomBoardContent((prev) => {
        const curIdx = activeTopicIndexRef.current ?? activeTopicIndex;
        const isExplainerDoc = !!activeDocument && isExplainerDocumentMode(activeDocument.mode);
        const merged = isCanonical
          ? sanitizeRawBoardData(content)
          : smartMergeWhiteboardNotes(prev, content, append, currentPhaseRef.current, isExplainerDoc);
        setTopicBoardsContent((tb) => ({
          ...tb,
          [curIdx]: merged,
        }));
        persistContext(merged);
        return merged;
      });
    },
    studentName: studentDetails.name,
    grade: studentDetails.grade,
    board: studentDetails.board,
    mediumOfLearning: studentDetails.mediumOfLearning,
    subject: studentDetails.subject,
    activeTopicIndex,
    sessionId,
    mode: activeDocument ? activeDocument.mode : "open_board",
    topicTitle: (activeDocument?.filename || "")
      .replace(/^YouTube:\s*/i, "")
      .replace(/\s*\(ID:\s*[a-zA-Z0-9_-]{11}\)/gi, "")
      .replace(/\.md$/, "")
      .trim() || (activeDocument as any)?.detectedChapter || (activeDocument as any)?.detectedTitle || "Live Discussion",
  });

  // 2. Classroom Topic Navigation Sub-Hook
  const { handleNextTopic, handlePrevTopic, handleSyncBoardContent } = useClassroomTopicNavigation({
    topics,
    activeTopicIndex,
    setActiveTopicIndex,
    customBoardContent,
    setCustomBoardContent,
    topicBoardsContent,
    setTopicBoardsContent,
    teachingPhase,
    activeDocument,
    studentDetails,
    currentScreen,
    showBrandSplash,
    showIntroWalkthrough,
    showEnrollmentScreen,
    state,
    togglePauseTeaching,
    addToast,
    autoCaptureSnapshot,
  });

  useEffect(() => {
    onNextTopicRef.current = handleNextTopic;
  }, [handleNextTopic]);

  // 3. Dialogue & Interactive Prompts Sub-Hook
  const {
    dialogueHistory,
    setDialogueHistory,
    typedInput,
    setTypedInput,
    handleSendPromptText,
    studentAskedForWritingOrDrawing,
    latestSpeechText,
    handleSelectPrompt,
    getSubTitleText,
  } = useClassroomPrompts({
    state,
    teachingPhase,
    userVolume,
    userTranscript,
    cherryTranscript,
    injectPromptText,
    addToast,
    activeTopicIndex,
    totalTopics: topics.length,
    isOpenBoard: isOpenBoardMode(activeDocument?.mode),
    isExplainer: !!activeDocument && isExplainerDocumentMode(activeDocument.mode),
    customBoardContent,
    cherryVolume,
  });

  // 4. Session Archive & Lifecycle Sub-Hook
  const { handleEndAndArchiveSession, handlePowerToggle, handleClassComplete } = useClassroomSessionEnd({
    sessionId,
    setSessionId,
    user,
    state,
    connect,
    disconnect,
    customBoardContent,
    setCustomBoardContent,
    topicBoardsContent,
    setTopicBoardsContent,
    topics,
    activeTopicIndex,
    studentDetails,
    currentScreen,
    setCurrentScreen,
    setPastSessions,
    setPostLessonSession,
    setShowPostLessonModal,
    setDialogueHistory,
    setUploadedButWaitingWakeup,
    uploadedButWaitingWakeup,
    addToast,
    setTeachingPhase,
  });

  useEffect(() => {
    onClassCompleteRef.current = handleClassComplete;
  }, [handleClassComplete]);

  // Automatic snapshot trigger on topic conclusion/transition
  useEffect(() => {
    if (customBoardContent && isBoardContentComplete(customBoardContent) && teachingPhase) {
      if (["transition", "graduation", "completed", "quiz"].includes(teachingPhase)) {
        autoCaptureSnapshot(activeTopicIndex, customBoardContent);
      }
    }
  }, [teachingPhase, activeTopicIndex, customBoardContent, autoCaptureSnapshot]);

  // 5. Automatic Fallback Start & Uploaded Sync Sub-Hook
  useClassroomAutoStart({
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
  });

  return {
    // Live Session State & Audio Streams
    state,
    isPaused,
    pauseTeaching,
    resumeTeaching,
    togglePauseTeaching,
    userVolume,
    cherryVolume,
    userTranscript,
    cherryTranscript,
    connect,
    disconnect,
    injectPromptText,
    speechSpeed,
    setSpeechSpeed,
    teachingPhase,
    choreographyStyle,
    toggleChoreographyStyle: () =>
      setChoreographyStyle((prev) => (prev === "write_then_read" ? "simultaneous_chalk_and_talk" : "write_then_read")),
    micStream,
    playbackStream,

    // Dialogue & Typing
    dialogueHistory,
    setDialogueHistory,
    typedInput,
    setTypedInput,
    handleSendPromptText,
    latestSpeechText,
    studentAskedForWritingOrDrawing,

    // Navigation & Board Controls
    handleNextTopic,
    handlePrevTopic,
    handleSyncBoardContent,
    handlePowerToggle,
    handleClassComplete,
    handleEndAndArchiveSession,
    handleSelectPrompt,
    getSubTitleText,
    getAudioClock,
  };
}
