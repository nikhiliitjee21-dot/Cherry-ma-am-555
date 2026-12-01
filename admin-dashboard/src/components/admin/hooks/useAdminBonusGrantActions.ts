/**
 * useAdminBonusGrantActions.ts
 * Dedicated hook for Admin bonus validity granting actions (< 50 LOC)
 */
import { useState } from "react";
import { StudentCRMRecord } from "../types";

export function useAdminBonusGrantActions(
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void,
  onRefresh?: () => void
) {
  const [grantingStudent, setGrantingStudent] = useState<StudentCRMRecord | null>(null);

  const handleBonusSuccess = (msg: string) => {
    onToast?.(msg, "success");
    setGrantingStudent(null);
    onRefresh?.();
  };

  return {
    grantingStudent,
    setGrantingStudent,
    handleBonusSuccess,
  };
}
