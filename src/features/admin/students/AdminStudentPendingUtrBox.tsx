/**
 * AdminStudentPendingUtrBox.tsx
 * Admin Students Domain
 */
import React from "react";
import { Check, Copy, CheckCircle2 } from "lucide-react";
import { AdminStudentPendingUtrBoxProps } from "./types";

export const AdminStudentPendingUtrBox: React.FC<AdminStudentPendingUtrBoxProps> = ({
  student,
  plans,
  isProcessingAction,
  copiedUtrId,
  onCopyUtr,
  onOpenManageSub,
  onQuickApprove,
}) => {
  return (
    <div className="bg-gradient-to-r from-amber-50 to-amber-100/70 rounded-xl p-2.5 border border-amber-200 space-y-2">
      <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">
            Submitted UTR:
          </span>
          <span className="font-mono font-black text-amber-950 bg-white px-2 py-0.5 rounded-md border border-amber-300 text-[11px]">
            {student.utrNumber || "Not Provided"}
          </span>
          {student.utrNumber && (
            <button
              onClick={() => onCopyUtr(student.utrNumber!)}
              className="p-1 hover:bg-amber-200 text-amber-800 rounded transition-colors cursor-pointer"
              title="Copy UTR Reference"
            >
              {copiedUtrId === student.utrNumber ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>
        <div className="text-[11px] font-bold text-amber-900">
          Plan: {student.subscriptionPlan || "Launch Special"} • ₹{student.paymentAmount || 149}
        </div>
      </div>

      {student.notes && (
        <p className="text-[10.5px] text-amber-800 italic">
          "{student.notes}" {student.submittedAt && `• ${student.submittedAt}`}
        </p>
      )}

      <div className="flex items-center justify-between gap-2 pt-1 border-t border-amber-200/70">
        <button
          onClick={() => onOpenManageSub(student)}
          className="text-xs font-bold text-amber-900 underline hover:text-amber-950 cursor-pointer"
        >
          Inspect & Select Custom Plan
        </button>

        <button
          onClick={() => onQuickApprove(student, student.planId || plans[0]?.id || "semiannual_149")}
          disabled={isProcessingAction}
          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Quick Approve</span>
        </button>
      </div>
    </div>
  );
};

export default AdminStudentPendingUtrBox;
