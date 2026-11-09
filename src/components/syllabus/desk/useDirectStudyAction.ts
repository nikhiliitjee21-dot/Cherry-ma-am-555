import type React from "react";
import { apiFetch } from "../../../utils/apiConfig";
import { generateDirectStudyCurriculumClient } from "../../../services/directStudyCurriculumClient";
import { buildInstantDirectStudyDocument } from "../../../services/directStudyCurriculumBuilder";

interface UseDirectStudyActionProps {
  studentDetails: any;
  setStudentDetails?: React.Dispatch<React.SetStateAction<any>>;
  disconnect?: () => void;
  setSessionId?: (id: string | null) => void;
  setActiveDocument?: (doc: any) => void;
  setActiveTopicIndex?: (idx: number) => void;
  setCustomBoardContent?: (c: string) => void;
  setTopicBoardsContent?: React.Dispatch<React.SetStateAction<Record<number, string>>>;
  setDialogueHistory?: React.Dispatch<React.SetStateAction<any[]>>;
  setUploadedButWaitingWakeup?: (w: boolean) => void;
  setCurrentScreen?: (s: any) => void;
  addToast?: (msg: string, type: any) => void;
}

export function useDirectStudyAction({
  studentDetails,
  setStudentDetails,
  disconnect,
  setSessionId,
  setActiveDocument,
  setActiveTopicIndex,
  setCustomBoardContent,
  setTopicBoardsContent,
  setDialogueHistory,
  setUploadedButWaitingWakeup,
  setCurrentScreen,
  addToast,
}: UseDirectStudyActionProps) {
  const handleStartDirectLecture = async (topicTitle: string, detectedSubject?: string) => {
    const cleanTitle = topicTitle?.trim();
    if (!cleanTitle) return;

    disconnect?.();
    if (detectedSubject && detectedSubject !== studentDetails?.subject) {
      setStudentDetails?.((prev: any) => ({ ...prev, subject: detectedSubject }));
      addToast?.(`Auto-detected "${cleanTitle}" as a ${detectedSubject} topic! ✨`, "info");
    }

    const effectiveSub = detectedSubject || studentDetails?.subject || "Mathematics";
    const newSessionId = "session_" + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
    setSessionId?.(newSessionId);

    // 1. Immediately generate complete, authentic NCERT Socratic lecture document (t=0ms)
    const directDoc = buildInstantDirectStudyDocument({
      topicTitle: cleanTitle,
      subject: effectiveSub,
      grade: studentDetails?.grade,
      board: studentDetails?.board,
    });

    setActiveDocument?.(directDoc);
    setActiveTopicIndex?.(0);
    setCustomBoardContent?.("");
    setTopicBoardsContent?.({});
    try {
      localStorage.setItem("cherry_active_topic_index", "0");
      localStorage.removeItem("cherry_custom_board_content");
      localStorage.removeItem("cherry_topic_boards_content");
    } catch (_) {}
    setDialogueHistory?.([]);
    setUploadedButWaitingWakeup?.(true);

    // 2. Immediately sync active document with backend session store so Cherry socket has it right at t=0ms
    try {
      await apiFetch("/api/active-document", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: newSessionId, activeDocument: directDoc, resetSession: true }),
      });
    } catch (_) {}

    // 3. Instantly bring Whiteboard in front of student
    setCurrentScreen?.("classroom");
    addToast?.(`Socratic Blackboard Lecture on "${cleanTitle}" ready! Click 'Wake Up' to begin! 🖊️🎨`, "success");

    // 4. Non-blocking background enrichment
    generateDirectStudyCurriculumClient({
      topicTitle: cleanTitle,
      subject: effectiveSub,
      grade: studentDetails?.grade,
      board: studentDetails?.board,
      medium: studentDetails?.mediumOfLearning,
      sessionId: newSessionId,
    }, 15000).then((res) => {
      if (res && res.success && res.markdown && res.markdown.length > 100) {
        const enrichedDoc = {
          filename: res.filename || `${cleanTitle}.md`,
          mimeType: "text/markdown",
          detectedSubject: res.detectedSubject || effectiveSub,
          mode: "explain" as const,
          markdown: res.markdown,
        };
        setActiveDocument?.(enrichedDoc);
        apiFetch("/api/active-document", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: newSessionId, activeDocument: enrichedDoc, resetSession: false }),
        }).catch(() => {});
      }
    }).catch(() => {});
  };

  const handleStartInstantBlackboard = () => {
    disconnect?.();
    const newSessionId = "session_" + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
    setSessionId?.(newSessionId);

    const openBoardDoc = {
      filename: "Live_Discussion.md",
      mimeType: "text/markdown",
      mode: "open_board",
      markdown: `# 1. Live Interactive Classroom\nWelcome to your open Socratic session with Cherry Ma'am! Ask any question, and let's solve it together step-by-step on the blackboard.`,
    };

    const initialWelcomeNotes = `# 🎙️ Live 1-on-1 Socratic Blackboard\n\nWelcome to your direct interactive session with Cherry Ma'am!\n\n• **Microphone Active**: Ask any topic, formula derivation, or numerical problem via your mic.\n• **Digital Chalkboard**: Steps and formulas will appear right here as we discuss!`;

    setActiveDocument?.(openBoardDoc);
    setActiveTopicIndex?.(0);
    setCustomBoardContent?.(initialWelcomeNotes);
    setTopicBoardsContent?.({ 0: initialWelcomeNotes });
    try {
      localStorage.setItem("cherry_active_topic_index", "0");
      localStorage.setItem("cherry_custom_board_content", initialWelcomeNotes);
      localStorage.setItem("cherry_topic_boards_content", JSON.stringify({ 0: initialWelcomeNotes }));
    } catch (_) {}
    setDialogueHistory?.([]);
    setUploadedButWaitingWakeup?.(false);

    apiFetch("/api/active-document", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: newSessionId, activeDocument: openBoardDoc, resetSession: true }),
    }).catch(() => {});

    setCurrentScreen?.("classroom");
    addToast?.("Joined Live Voice Blackboard Session! 🎙️", "success");
  };

  return {
    handleStartDirectLecture,
    handleStartInstantBlackboard,
  };
}
