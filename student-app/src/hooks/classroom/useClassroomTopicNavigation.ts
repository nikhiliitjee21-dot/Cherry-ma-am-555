import { useEffect, useCallback, type Dispatch, type SetStateAction } from "react";
import { isBoardContentComplete } from "../../utils/blackboardSnapshotEngine";

interface UseClassroomTopicNavigationProps {
  topics: string[];
  activeTopicIndex: number;
  setActiveTopicIndex: Dispatch<SetStateAction<number>>;
  customBoardContent: string;
  setCustomBoardContent: Dispatch<SetStateAction<string>>;
  topicBoardsContent: Record<number, string>;
  setTopicBoardsContent: Dispatch<SetStateAction<Record<number, string>>>;
  teachingPhase: string;
  activeDocument: any;
  studentDetails: { subject?: string; [key: string]: any };
  currentScreen: any;
  showBrandSplash: boolean;
  showIntroWalkthrough: boolean;
  showEnrollmentScreen: boolean;
  state: string;
  togglePauseTeaching: () => void;
  addToast: (message: string, type: "info" | "success" | "error") => void;
  autoCaptureSnapshot: (topicIndex: number, boardContent: string, isManual?: boolean) => Promise<void>;
}

export function useClassroomTopicNavigation({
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
}: UseClassroomTopicNavigationProps) {
  // Slide player transitions and notifications
  const handleNextTopic = useCallback((targetIndex?: number) => {
    if (customBoardContent && isBoardContentComplete(customBoardContent)) {
      autoCaptureSnapshot(activeTopicIndex, customBoardContent);
    }
    setActiveTopicIndex((prev) => {
      const nextIndex = typeof targetIndex === "number"
        ? Math.min(Math.max(0, targetIndex), Math.max(0, topics.length - 1))
        : prev + 1 < topics.length ? prev + 1 : prev;
      if (nextIndex !== prev) {
        addToast(`Syllabus screen updated to topic: Part ${nextIndex + 1}! 📖`, "info");
        const nextContent = topicBoardsContent[nextIndex] || (topics && topics[nextIndex]) || "";
        setTopicBoardsContent((tb) => ({
          ...tb,
          [prev]: customBoardContent,
          ...(nextContent ? { [nextIndex]: tb[nextIndex] || nextContent } : {}),
        }));
        setCustomBoardContent(nextContent);
      } else if (!customBoardContent && topics && topics[nextIndex]) {
        setCustomBoardContent(topics[nextIndex]);
      }
      return nextIndex;
    });
  }, [topics, addToast, activeTopicIndex, customBoardContent, autoCaptureSnapshot, topicBoardsContent, setActiveTopicIndex, setTopicBoardsContent, setCustomBoardContent]);

  const handlePrevTopic = useCallback(() => {
    if (customBoardContent && isBoardContentComplete(customBoardContent)) {
      autoCaptureSnapshot(activeTopicIndex, customBoardContent);
    }
    setActiveTopicIndex((prev) => {
      const prevIndex = prev > 0 ? prev - 1 : prev;
      if (prevIndex !== prev) {
        addToast(`Syllabus screen updated to topic: Part ${prevIndex + 1}! 📖`, "info");
        const prevContent = topicBoardsContent[prevIndex] || (topics && topics[prevIndex]) || "";
        setTopicBoardsContent((tb) => ({ ...tb, [prev]: customBoardContent }));
        setCustomBoardContent(prevContent);
      }
      return prevIndex;
    });
  }, [addToast, activeTopicIndex, customBoardContent, autoCaptureSnapshot, topicBoardsContent, setActiveTopicIndex, setTopicBoardsContent, setCustomBoardContent, topics]);

  const handleSyncBoardContent = useCallback(
    (idx: number, content: string) => {
      if (!content || !content.trim()) return;
      setTopicBoardsContent((prev) => {
        if (prev[idx] === content) return prev;
        return {
          ...prev,
          [idx]: content,
        };
      });
    },
    [setTopicBoardsContent]
  );

  // Synchronize clean topic header specifically during active live class if whiteboard is empty
  useEffect(() => {
    if (state === "disconnected") return;
    if (
      activeDocument?.markdown ||
      activeDocument?.mode === "open_board" ||
      activeDocument?.mode === "explain" ||
      activeDocument?.mode === "discuss_concept" ||
      activeDocument?.mode === "explain_experiment"
    ) return;
    const currentPhase = (teachingPhase || "intro").toLowerCase();
    const isIntroPhase = currentPhase === "intro";

    if (isIntroPhase && (!customBoardContent || customBoardContent.trim() === "")) {
      const activeTopicText = topics && topics.length > activeTopicIndex && topics[activeTopicIndex] ? topics[activeTopicIndex] : "";
      const topicHeaderLine = activeTopicText.split("\n")[0] || "";

      const rawFallback = activeDocument?.filename
        ? activeDocument.filename.replace(/\.[^/.]+$/, "")
        : activeDocument?.detectedSubject || studentDetails.subject || "Classroom Lesson";
      const isRawFallbackId = /^\d{8,}$/.test(rawFallback.trim()) || (rawFallback.trim().length > 20 && /^[0-9a-fA-F\-]+$/.test(rawFallback.trim()));
      const safeFallbackTitle = isRawFallbackId ? activeDocument?.detectedSubject || studentDetails.subject || "Classroom Lesson" : rawFallback;

      const rawHeaderClean = topicHeaderLine
        .replace(/[#*_~`]/g, "")
        .replace(/\.(md|markdown|txt|pdf|docx|jpg|jpeg|png|webp|gif)$/i, "")
        .replace(/^["']|["']$/g, "")
        .replace(/[\_]/g, " ")
        .trim();
      const isRawHeaderId = /^\d{8,}$/.test(rawHeaderClean) || (rawHeaderClean.length > 20 && /^[0-9a-fA-F\-]+$/.test(rawHeaderClean));
      const safeTopicTitle = !isRawHeaderId && rawHeaderClean ? rawHeaderClean : safeFallbackTitle;
      const cleanIntroContent = `# 🚀 ${safeTopicTitle}`;

      if (activeTopicText.trim() || activeDocument?.filename || studentDetails?.subject) {
        setCustomBoardContent(cleanIntroContent);
      }
    }
  }, [state, teachingPhase, activeTopicIndex, topics, customBoardContent, studentDetails.subject, activeDocument, currentScreen, showBrandSplash, showIntroWalkthrough, showEnrollmentScreen, setCustomBoardContent]);

  return {
    handleNextTopic,
    handlePrevTopic,
    handleSyncBoardContent,
  };
}
