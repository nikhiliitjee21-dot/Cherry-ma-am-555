/**
 * AdminStudentReportActions.tsx
 * Action button strip for Student Report Modal (< 110 LOC)
 * Domain: Admin CRM
 */
import React from "react";
import { ShieldAlert, Mail, RotateCcw, Gift, CreditCard, Eye } from "lucide-react";
import { StudentCRMRecord } from "../types";

interface AdminStudentReportActionsProps {
  student: StudentCRMRecord;
  onClose: () => void;
  onManageSubscription: (student: StudentCRMRecord) => void;
  onOpenSuspendModal?: (student: StudentCRMRecord) => void;
  onOpenDirectMessage?: (student: StudentCRMRecord) => void;
  onOpenRemoteResetModal?: (student: StudentCRMRecord) => void;
  onOpenBonusGrantModal?: (student: StudentCRMRecord) => void;
  onSwitchToStudentView: (preset?: {
    name?: string;
    grade?: string;
    subject?: string;
    board?: string;
    mediumOfLearning?: string;
  }) => void;
}

export const AdminStudentReportActions: React.FC<AdminStudentReportActionsProps> = ({
  student,
  onClose,
  onManageSubscription,
  onOpenSuspendModal,
  onOpenDirectMessage,
  onOpenRemoteResetModal,
  onOpenBonusGrantModal,
  onSwitchToStudentView,
}) => {
  return (
    <div className="pt-2 flex flex-col gap-2">
      {onOpenSuspendModal && (
        <button
          onClick={() => onOpenSuspendModal(student)}
          className={`w-full h-10 border font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
            student.isSuspended
              ? "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700"
              : "bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-700"
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>{student.isSuspended ? "Reactivate Student Account" : "Freeze / Suspend Account"}</span>
        </button>
      )}

      {onOpenDirectMessage && (
        <button
          onClick={() => onOpenDirectMessage(student)}
          className="w-full h-10 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-[#796AEF] font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>Send Direct 1:1 Message</span>
        </button>
      )}

      {onOpenRemoteResetModal && (
        <button
          onClick={() => onOpenRemoteResetModal(student)}
          className="w-full h-10 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-amber-600" />
          <span>Remote Cache & Session Reset</span>
        </button>
      )}

      {onOpenBonusGrantModal && (
        <button
          onClick={() => onOpenBonusGrantModal(student)}
          className="w-full h-10 bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Gift className="w-4 h-4 text-purple-600" />
          <span>Grant Bonus Pro Validity Days</span>
        </button>
      )}

      <button
        onClick={() => onManageSubscription(student)}
        className="w-full h-10 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-[#796AEF] font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <CreditCard className="w-4 h-4" />
        <span>Manage Subscription & UTR Status</span>
      </button>

      <button
        onClick={() => {
          onClose();
          onSwitchToStudentView({
            name: student.name,
            grade: student.grade,
            subject: student.subject,
            board: student.board,
            mediumOfLearning: student.mediumOfLearning,
          });
        }}
        className="w-full h-11 bg-[#796AEF] hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <Eye className="w-4 h-4" />
        <span>View Study Desk as Student</span>
      </button>
    </div>
  );
};
