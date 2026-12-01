/**
 * useAdminDirectMessageActions.ts
 * Dedicated hook for Admin to open 1:1 direct message modal (< 60 LOC)
 */
import { useState } from "react";
import { StudentCRMRecord } from "../types";

export function useAdminDirectMessageActions(
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void
) {
  const [messagingStudent, setMessagingStudent] = useState<StudentCRMRecord | null>(null);

  const handleOpenDirectMessage = (student: StudentCRMRecord) => {
    setMessagingStudent(student);
  };

  const handleMessageSuccess = (msg: string) => {
    onToast?.(msg, "success");
    setMessagingStudent(null);
  };

  return {
    messagingStudent,
    setMessagingStudent,
    handleOpenDirectMessage,
    handleMessageSuccess,
  };
}
