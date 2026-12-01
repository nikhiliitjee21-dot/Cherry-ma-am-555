/**
 * useAdminSuspensionActions.ts
 * Dedicated hook handling Admin account suspension & reactivation actions (< 100 LOC)
 * Domain: Admin CRM
 */
import { useState } from "react";
import { StudentCRMRecord } from "../types";
import { suspendStudentAccount, reactivateStudentAccount } from "../../../services/studentSuspensionService";

export function useAdminSuspensionActions(
  currentUser: any,
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void,
  onRefreshStudents?: () => void
) {
  const [suspendingStudent, setSuspendingStudent] = useState<StudentCRMRecord | null>(null);

  const handleSuspend = async (student: StudentCRMRecord, reason: string) => {
    try {
      await suspendStudentAccount(student.id, reason, currentUser?.email || "admin@cherryai.com");
      onToast?.(`Account for ${student.name} has been administratively frozen.`, "warning");
      onRefreshStudents?.();
    } catch (err: any) {
      onToast?.(`Failed to freeze account: ${err?.message || "Unknown error"}`, "error");
    }
  };

  const handleReactivate = async (student: StudentCRMRecord) => {
    try {
      await reactivateStudentAccount(student.id);
      onToast?.(`Account for ${student.name} has been reactivated.`, "success");
      onRefreshStudents?.();
    } catch (err: any) {
      onToast?.(`Failed to reactivate account: ${err?.message || "Unknown error"}`, "error");
    }
  };

  return {
    suspendingStudent,
    setSuspendingStudent,
    handleSuspend,
    handleReactivate,
  };
}
