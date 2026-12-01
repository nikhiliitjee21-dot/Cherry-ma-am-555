/**
 * useAdminRemoteResetActions.ts
 * Dedicated hook for Admin remote reset command actions (< 60 LOC)
 */
import { useState } from "react";
import { StudentCRMRecord } from "../types";
import { RemoteResetAction } from "../../../types";
import { triggerRemoteStudentReset } from "../../../services/studentRemoteResetService";

export function useAdminRemoteResetActions(
  currentUser: any,
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void
) {
  const [resettingStudent, setResettingStudent] = useState<StudentCRMRecord | null>(null);

  const handleConfirmReset = async (params: {
    student: StudentCRMRecord;
    action: RemoteResetAction;
    reason: string;
  }) => {
    try {
      await triggerRemoteStudentReset({
        studentId: params.student.id,
        studentName: params.student.name,
        action: params.action,
        reason: params.reason,
        adminEmail: currentUser?.email || "Admin",
      });

      onToast?.(
        `⚡ Remote reset dispatched to ${params.student.name}'s active device!`,
        "success"
      );
      setResettingStudent(null);
    } catch (err: any) {
      onToast?.(`Failed to send remote reset: ${err?.message || "Unknown error"}`, "error");
    }
  };

  return {
    resettingStudent,
    setResettingStudent,
    handleConfirmReset,
  };
}
