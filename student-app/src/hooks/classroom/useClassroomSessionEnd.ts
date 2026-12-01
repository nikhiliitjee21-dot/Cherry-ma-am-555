import { useCallback, useEffect, useRef, type Dispatch, type SetStateAction } from "react";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../../lib/firebase";
import { safeSavePastSessions } from "../../utils/safeStorage";
import { triggerCelebrationConfetti } from "../../utils/confetti";

interface UseClassroomSessionEndProps {
  sessionId: string | null;
  setSessionId: (id: string | null) => void;
  user: any;
  state: string;
  connect: (overrideSessionId?: string) => void;
  disconnect: () => void;
  customBoardContent: string;
  setCustomBoardContent: Dispatch<SetStateAction<string>>;
  topicBoardsContent: Record<number, string>;
  setTopicBoardsContent: Dispatch<SetStateAction<Record<number, string>>>;
  topics: string[];
  activeTopicIndex: number;
  studentDetails: { subject?: string; grade?: string; [key: string]: any };
  currentScreen: any;
  setCurrentScreen: any;
  setPastSessions: Dispatch<SetStateAction<any[]>>;
  setPostLessonSession: (data: any) => void;
  setShowPostLessonModal: (show: boolean) => void;
  setDialogueHistory: Dispatch<SetStateAction<Array<{ id: string; sender: "user" | "cherry"; text: string }>>>;
  setUploadedButWaitingWakeup: (val: boolean) => void;
  uploadedButWaitingWakeup?: boolean;
  addToast: (message: string, type: "info" | "success" | "error") => void;
  setTeachingPhase?: (phase: string) => void;
}

export function useClassroomSessionEnd({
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
  uploadedButWaitingWakeup = false,
  addToast,
  setTeachingPhase,
}: UseClassroomSessionEndProps) {
  const hasManuallyEndedRef = useRef(false);
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const graduationTimerRef = useRef<NodeJS.Timeout | null>(null);
  const graduationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isGraduatingRef = useRef(false);

  // Clean up any pending graduation timers on unmount
  useEffect(() => {
    return () => {
      if (graduationTimerRef.current) {
        clearTimeout(graduationTimerRef.current);
        graduationTimerRef.current = null;
      }
      if (graduationIntervalRef.current) {
        clearInterval(graduationIntervalRef.current);
        graduationIntervalRef.current = null;
      }
    };
  }, []);

  // Gracefully end, compile, and archive the active session
  const handleEndAndArchiveSession = useCallback(
    async (targetSessionId?: unknown, options?: { preserveBoardNotes?: boolean; keepOnClassroomScreen?: boolean }) => {
      hasManuallyEndedRef.current = true;

      // 1. Immediately terminate audio playback and websocket stream
      try {
        disconnect();
      } catch (err) {
        console.warn("Disconnect error during session end:", err);
      }

      const effectiveSessionId =
        typeof targetSessionId === "string" && targetSessionId.trim().length > 0
          ? targetSessionId
          : sessionId || ("session_" + Math.random().toString(36).substring(2, 9) + "_" + Date.now().toString(36));

      const currentUser = auth.currentUser || user;
      const effectiveUid = currentUser?.uid || "local_guest_student";

      try {
        const sanitizedTopicBoards: Record<string, string> = {};
        if (topicBoardsContent && typeof topicBoardsContent === "object") {
          Object.entries(topicBoardsContent).forEach(([k, v]) => {
            sanitizedTopicBoards[String(k)] = v as string;
          });
        }

        // 2. Persist to past sessions state and local storage safely
        setPastSessions((prevSessions = []) => {
          const sessionsArr = Array.isArray(prevSessions) ? prevSessions : [];
          const existingIdx = sessionsArr.findIndex((sess) => sess.sessionId === effectiveSessionId);
          const sessionRecord = {
            sessionId: effectiveSessionId,
            customBoardContent: customBoardContent || "",
            topicBoardsContent: sanitizedTopicBoards,
            topics: topics || [],
            subject: studentDetails?.subject || "Study Session",
            grade: studentDetails?.grade || "Class 10",
            updatedAt: new Date().toISOString(),
            createdAt: existingIdx >= 0 ? sessionsArr[existingIdx].createdAt : new Date().toISOString(),
          };

          const updated =
            existingIdx >= 0
              ? sessionsArr.map((sess, idx) => (idx === existingIdx ? { ...sess, ...sessionRecord } : sess))
              : [sessionRecord, ...sessionsArr];

          try {
            safeSavePastSessions(effectiveUid, updated);
          } catch (storageErr) {
            console.warn("Local past sessions save failed:", storageErr);
          }
          return updated;
        });

        // 3. Sync to Firestore if authenticated user
        if (currentUser && currentUser.uid !== "local_guest_student" && !currentUser.uid.startsWith("local_")) {
          const sessionRef = doc(db, "classSessions", effectiveSessionId);
          try {
            await updateDoc(sessionRef, {
              customBoardContent: customBoardContent || "",
              topicBoardsContent: sanitizedTopicBoards,
              topics: topics || [],
              updatedAt: serverTimestamp(),
            });
          } catch (dbErr) {
            console.warn("Immediate cloud blackboard sync failed on archiving:", dbErr);
          }
        }

        // 4. Update post lesson session data if substantial notes exist
        if (customBoardContent && customBoardContent.trim().length > 15) {
          try {
            setPostLessonSession({
              topic: (topics && topics[activeTopicIndex]) || studentDetails?.subject || "Classroom Lecture",
              subject: studentDetails?.subject || "Science",
              grade: studentDetails?.grade || "Class 10-12",
              customBoardContent,
              sessionId: effectiveSessionId,
            });
            // Only auto-open if NOT preserving blackboard review screen
            if (!options?.keepOnClassroomScreen) {
              setShowPostLessonModal(true);
            }
          } catch (_) {}
        }
      } catch (archiveErr) {
        console.warn("Session archiving error:", archiveErr);
      } finally {
        // 5. Clean up active session state and return to study desk ALWAYS
        setSessionId(null);
        setDialogueHistory([]);
        if (!options?.preserveBoardNotes) {
          setCustomBoardContent("");
          setTopicBoardsContent({});
          if (typeof setCurrentScreen === "function") {
            setCurrentScreen("syllabus");
          }
        } else if (!options?.keepOnClassroomScreen && typeof setCurrentScreen === "function") {
          setCurrentScreen("syllabus");
        }

        addToast("Class session ended. Notes archived! 📁🎓", "success");
      }
    },

    [
      sessionId,
      user,
      disconnect,
      customBoardContent,
      topicBoardsContent,
      topics,
      activeTopicIndex,
      studentDetails,
      setPastSessions,
      setPostLessonSession,
      setShowPostLessonModal,
      setSessionId,
      setDialogueHistory,
      setCustomBoardContent,
      setTopicBoardsContent,
      addToast,
      setCurrentScreen,
    ]
  );

  const handleEndAndArchiveSessionRef = useRef(handleEndAndArchiveSession);
  handleEndAndArchiveSessionRef.current = handleEndAndArchiveSession;
  const disconnectRef = useRef(disconnect);
  disconnectRef.current = disconnect;

  // Disconnect & Auto-Archive session if student navigates away from the Classroom screen
  useEffect(() => {
    if (currentScreen !== "classroom") {
      if (hasManuallyEndedRef.current) {
        hasManuallyEndedRef.current = false;
        return;
      }
      if (sessionId) {
        handleEndAndArchiveSessionRef.current(sessionId);
      } else if (state !== "disconnected") {
        disconnectRef.current();
      }
    }
  }, [currentScreen, sessionId, state]);

  const handlePowerToggle = useCallback(() => {
    if (graduationTimerRef.current) {
      clearTimeout(graduationTimerRef.current);
      graduationTimerRef.current = null;
    }
    if (graduationIntervalRef.current) {
      clearInterval(graduationIntervalRef.current);
      graduationIntervalRef.current = null;
    }
    isGraduatingRef.current = false;

    if (state === "disconnected") {
      hasManuallyEndedRef.current = false;
      setUploadedButWaitingWakeup(false);
      setTeachingPhase?.("intro");
      let activeSid = sessionId;
      if (!activeSid || activeSid === "default") {
        activeSid = "session_" + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
        setSessionId(activeSid);
      }
      connect(activeSid);
    } else {
      hasManuallyEndedRef.current = true;
      handleEndAndArchiveSession(sessionId);
    }
  }, [state, sessionId, connect, handleEndAndArchiveSession, setUploadedButWaitingWakeup, setSessionId, setTeachingPhase]);

  const handleClassComplete = useCallback(() => {
    if (isGraduatingRef.current) return;
    isGraduatingRef.current = true;

    setTeachingPhase?.("complete");
    triggerCelebrationConfetti();
    addToast("Congratulations! 100% Chapter Mastery! 🎓🎉 Listen to Cherry Ma'am's graduation message...", "success");

    // Graceful Audio Drain Guard:
    // Allow Cherry Ma'am's closing speech to stream and finish playing through the audio buffer.
    // Check every 500ms after an initial 3s window. Once speaking ends (or after 12s safety timeout), archive gracefully.
    const startTime = Date.now();
    graduationIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const isSpeaking = stateRef.current === "speaking";

      // If Cherry has finished speaking after minimum 3s, or reached 12s max timeout:
      if ((!isSpeaking && elapsed >= 3000) || elapsed >= 12000) {
        if (graduationIntervalRef.current) {
          clearInterval(graduationIntervalRef.current);
          graduationIntervalRef.current = null;
        }
        if (graduationTimerRef.current) {
          clearTimeout(graduationTimerRef.current);
          graduationTimerRef.current = null;
        }
        // Small 1.5s grace pad for audio echo/tail before finalizing
        graduationTimerRef.current = setTimeout(() => {
          graduationTimerRef.current = null;
          isGraduatingRef.current = false;
          if (sessionId) {
            handleEndAndArchiveSession(sessionId, { preserveBoardNotes: true, keepOnClassroomScreen: true });
          } else {
            disconnect();
          }
          addToast("Class graduation complete. Cherry is heading to the staff room! 🎓🎉☕", "success");
        }, 1500);
      }
    }, 500);
  }, [sessionId, handleEndAndArchiveSession, disconnect, addToast]);

  return {
    handleEndAndArchiveSession,
    handlePowerToggle,
    handleClassComplete,
  };
}
