/**
 * AdminStudentProPlanStrip.tsx
 * Admin Students Domain
 */
import React from "react";
import { Zap, Receipt } from "lucide-react";
import { AdminStudentProPlanStripProps } from "./types";

export const AdminStudentProPlanStrip: React.FC<AdminStudentProPlanStripProps> = ({
  student,
  studentSubscriptions,
  isProcessingAction,
  onExtend,
  onOpenManageSub,
  onOpenReceipt,
}) => {
  return (
    <div className="flex items-center justify-between text-[11px] bg-indigo-50/70 rounded-xl px-2.5 py-1.5 border border-indigo-100">
      <div className="flex items-center gap-1.5 text-indigo-950 font-semibold truncate">
        <Zap className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
        <span>
          Plan: <strong className="text-[#796AEF]">{student.subscriptionPlan || "Pro Tier"}</strong>
        </span>
        {student.subscriptionExpires && (
          <span className="text-slate-500 font-normal truncate">• Expires: {student.subscriptionExpires}</span>
        )}
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={() => {
            const matchedSub = studentSubscriptions.find(
              (s) => s.studentId === student.id || s.id === student.id
            );
            onOpenReceipt(
              matchedSub || {
                id: student.id,
                studentName: student.name,
                planId: "semiannual_149",
                planName: student.subscriptionPlan || "6 Months Special Pass",
                amountINR: student.paymentAmount || 149,
                status: "active",
                isPro: true,
                utrNumber: student.utrNumber,
                submittedAt: student.submittedAt || new Date().toISOString(),
                activatedAt: student.submittedAt || new Date().toISOString(),
                expiresAt: student.subscriptionExpires,
                approvedBy: student.approvedBy || "Admin",
              }
            );
          }}
          className="px-2 py-0.5 bg-white hover:bg-indigo-100 border border-indigo-200 text-indigo-700 font-bold text-[10px] rounded flex items-center gap-1 cursor-pointer"
          title="Generate Official Digital Fee Receipt"
        >
          <Receipt className="w-2.5 h-2.5" />
          <span>Receipt</span>
        </button>

        <button
          onClick={() => onExtend(student, 1)}
          disabled={isProcessingAction}
          className="px-2 py-0.5 bg-[#796AEF] hover:bg-indigo-700 text-white font-bold text-[10px] rounded flex items-center gap-1 cursor-pointer disabled:opacity-50"
          title="Add +1 Month to Subscription"
        >
          <span>+1 Mo</span>
        </button>

        <button
          onClick={() => onOpenManageSub(student)}
          className="px-2 py-0.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-[10px] rounded cursor-pointer"
        >
          Manage
        </button>
      </div>
    </div>
  );
};

export default AdminStudentProPlanStrip;
