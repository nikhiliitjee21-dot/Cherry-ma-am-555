/**
 * useStudentSuspensionGuard.ts
 * Real-time guard hook that monitors whether the active student account has been frozen/suspended
 * Domain: Student Protection (< 80 LOC)
 */
import { useState, useEffect } from "react";
import { subscribeToStudentSuspension, StudentSuspensionData } from "../services/studentSuspensionService";
import { auth } from "../lib/firebase";

export function useStudentSuspensionGuard(customStudentId?: string) {
  const [suspension, setSuspension] = useState<StudentSuspensionData>({
    isSuspended: false,
    suspensionReason: "",
  });

  useEffect(() => {
    const studentId = customStudentId || auth.currentUser?.uid;
    if (!studentId) {
      setSuspension((prev) => (prev.isSuspended ? { isSuspended: false, suspensionReason: "" } : prev));
      return;
    }

    const unsub = subscribeToStudentSuspension(studentId, (data) => {
      setSuspension((prev) =>
        prev.isSuspended === data.isSuspended && prev.suspensionReason === data.suspensionReason
          ? prev
          : data
      );
    });

    return () => unsub();
  }, [customStudentId, auth.currentUser?.uid]);

  return suspension;
}
