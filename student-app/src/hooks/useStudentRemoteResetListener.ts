/**
 * useStudentRemoteResetListener.ts
 * Real-time hook for student app to listen to remote reset commands from Admin (< 70 LOC)
 */
import { useEffect, useRef } from "react";
import { auth } from "../lib/firebase";
import {
  subscribeToRemoteResetSignal,
  executeClientCachePurge,
} from "../services/studentRemoteResetService";

interface UseStudentRemoteResetListenerProps {
  studentId?: string;
  onToast?: (message: string, type?: "info" | "success" | "error" | "warning") => void;
  onSessionReset?: () => void;
}

export function useStudentRemoteResetListener({
  studentId,
  onToast,
  onSessionReset,
}: UseStudentRemoteResetListenerProps = {}) {
  const activeStudentId = studentId || auth.currentUser?.uid;
  const onToastRef = useRef(onToast);
  onToastRef.current = onToast;
  const onSessionResetRef = useRef(onSessionReset);
  onSessionResetRef.current = onSessionReset;

  useEffect(() => {
    if (!activeStudentId) return;

    const handleCommand = (command: any) => {
      // 1. Purge local cache
      executeClientCachePurge(command.action, command.nonce);

      // 2. If session reset requested, trigger disconnect
      if (command.action === "session_reset" || command.action === "full_refresh") {
        onSessionResetRef.current?.();
      }

      // 3. User feedback toast
      const actionName =
        command.action === "session_reset"
          ? "Live Classroom Session Reset"
          : command.action === "full_refresh"
          ? "Complete Study Desk Re-sync"
          : "Cache & Whiteboard Synchronized";

      onToastRef.current?.(
        `🔄 ${actionName} applied by Administrator: ${command.reason || "Sync completed"}`,
        "info"
      );
    };

    const unsub = subscribeToRemoteResetSignal(activeStudentId, handleCommand);

    const handleLocalBroadcast = (e: any) => {
      const command = e.detail;
      if (!command) return;
      if (
        command.studentId === activeStudentId ||
        command.studentId === "all" ||
        activeStudentId.includes(command.studentId) ||
        command.studentId.includes(activeStudentId)
      ) {
        handleCommand(command);
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("cherry_remote_reset_broadcast", handleLocalBroadcast);
    }

    return () => {
      unsub();
      if (typeof window !== "undefined") {
        window.removeEventListener("cherry_remote_reset_broadcast", handleLocalBroadcast);
      }
    };
  }, [activeStudentId]);
}
