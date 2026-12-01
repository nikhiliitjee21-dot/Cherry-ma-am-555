import React from "react";
import { parseYouTubeLectureClient } from "../../../services/youtubeImportClient";
import { syncDocumentToSessionAndCloud } from "../../../hooks/document/documentSessionSync";
import { apiFetch } from "../../../utils/apiConfig";
import { StudentDetailsSummary } from "./syllabusDeskTypes";

export interface UseYouTubeImportActionProps {
  studentDetails: StudentDetailsSummary;
  setStudentDetails?: React.Dispatch<React.SetStateAction<any>>;
  sessionId?: string;
  setSessionId?: (id: string) => void;
  setActiveDocument?: (doc: any) => void;
  setUploadedButWaitingWakeup?: (val: boolean) => void;
  setActiveTopicIndex?: (idx: number) => void;
  setCustomBoardContent?: (content: string) => void;
  setTopicBoardsContent?: (content: Record<number, string>) => void;
  setCurrentScreen?: (screen: "home" | "syllabus" | "classroom" | "quiz" | "lab" | "profile") => void;
  setDialogueHistory?: (history: any[]) => void;
  disconnect?: () => void;
  setYoutubeUrl?: (url: string) => void;
  setIsYoutubeLoading?: (loading: boolean) => void;
  setShowMobileYtPlayer?: (val: boolean) => void;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
  user?: any;
  setUser?: (u: any) => void;
  setPastSessions?: (sessions: any[]) => void;
  loadPastSessions?: (uid: string) => Promise<void>;
}

export function useYouTubeImportAction({
  studentDetails,
  setStudentDetails,
  sessionId,
  setSessionId,
  setActiveDocument,
  setUploadedButWaitingWakeup,
  setActiveTopicIndex,
  setCustomBoardContent,
  setTopicBoardsContent,
  setCurrentScreen,
  setDialogueHistory,
  disconnect,
  setYoutubeUrl,
  setIsYoutubeLoading,
  setShowMobileYtPlayer,
  addToast,
  user,
  setUser,
  setPastSessions,
  loadPastSessions,
}: UseYouTubeImportActionProps) {
  const handleImportYouTube = async (url: string) => {
    const cleanUrl = url?.trim();
    if (!cleanUrl) {
      addToast?.("Please paste a valid YouTube video link.", "error");
      return;
    }

    setIsYoutubeLoading?.(true);
    addToast?.("Extracting YouTube lecture notes & whiteboard plan... 🎥⏳", "info");

    try {
      const result = await parseYouTubeLectureClient({
        youtubeUrl: cleanUrl,
        grade: studentDetails?.grade,
        board: studentDetails?.board,
        subject: studentDetails?.subject,
        medium: studentDetails?.mediumOfLearning,
        sessionId,
      });

      if (!result.success || !result.markdown) {
        addToast?.(result.error || "Failed to process YouTube lecture.", "error");
        return;
      }

      // 1. Reset previous speech / connection state
      disconnect?.();
      setDialogueHistory?.([]);
      setUploadedButWaitingWakeup?.(true);

      // 2. Set active document state for the whiteboard
      const docPayload = {
        filename: result.filename || `YouTube Video: ${cleanUrl}`,
        mimeType: "video/youtube",
        markdown: result.markdown,
        mode: "explain" as const,
        detectedSubject: result.detectedSubject,
        videoId: result.videoId,
      };
      setActiveDocument?.(docPayload);
      setActiveTopicIndex?.(0);
      setCustomBoardContent?.("");
      setTopicBoardsContent?.({});
      try {
        localStorage.setItem("cherry_active_topic_index", "0");
        localStorage.removeItem("cherry_custom_board_content");
        localStorage.removeItem("cherry_topic_boards_content");
      } catch (_) {}
      setYoutubeUrl?.(cleanUrl);

      // 3. Update student details with detected subject if relevant
      const finalSubject = result.detectedSubject || studentDetails?.subject || "Science & Math";
      if (setStudentDetails) {
        setStudentDetails((prev: any) => ({ ...prev, subject: finalSubject }));
      }

      // 4. Synchronize session ID with server memory store
      const effectiveSessionId =
        result.sessionId ||
        sessionId ||
        ("session_yt_" + Math.random().toString(36).substring(2, 9) + Date.now().toString(36));
      setSessionId?.(effectiveSessionId);

      // Re-hydrate server memory explicitly so WebSocket kickoff has 100% document parity
      try {
        await apiFetch("/api/active-document", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: effectiveSessionId,
            activeDocument: docPayload,
            resetSession: true,
          }),
        });
      } catch (syncErr) {
        console.warn("[useYouTubeImportAction] Active document re-hydration notice:", syncErr);
      }

      // 5. Sync to session storage and cloud past sessions
      if (setUser && setPastSessions && loadPastSessions) {
        await syncDocumentToSessionAndCloud({
          data: {
            success: true,
            filename: docPayload.filename,
            mimeType: "video/youtube",
            markdown: docPayload.markdown,
            mode: "explain",
            detectedSubject: docPayload.detectedSubject,
          },
          studentDetails: {
            name: studentDetails?.name || "Student",
            grade: studentDetails?.grade || "Class 10",
            subject: finalSubject,
            board: studentDetails?.board,
            mediumOfLearning: studentDetails?.mediumOfLearning,
          },
          finalSubject,
          newSessionId: effectiveSessionId,
          user,
          setUser,
          setPastSessions,
          loadPastSessions,
        });
      }

      // 6. AUTOMATICALLY OPEN THE BLACKBOARD / WHITEBOARD SCREEN (Clean, pure blackboard without video clutter)
      setShowMobileYtPlayer?.(false);
      setCurrentScreen?.("classroom");

      // 7. Success toast with guidance
      const titleClean = (result.filename || "")
        .replace(/^YouTube:\s*/i, "")
        .replace(/\s*\(ID:[^)]+\)/, "");
      addToast?.(
        `YouTube Lecture "${titleClean || "Video"}" ready on Blackboard! Click 'Wake Up' to begin! 🎥📚✨`,
        "success"
      );
    } catch (err: any) {
      console.error("[useYouTubeImportAction] Error:", err);
      addToast?.("An unexpected error occurred while importing YouTube video.", "error");
    } finally {
      setIsYoutubeLoading?.(false);
    }
  };

  return { handleImportYouTube };
}
