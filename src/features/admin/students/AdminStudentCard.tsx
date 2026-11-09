/**
 * AdminStudentCard.tsx
 * Admin Students Domain
 */
import React from "react";
import {
  Sparkles,
  Clock,
  CheckCircle2,
  XCircle,
  Award,
  CreditCard,
  Eye,
  FileText,
} from "lucide-react";
import { AdminStudentCardProps } from "./types";
import { AdminStudentPendingUtrBox } from "./AdminStudentPendingUtrBox";
import { AdminStudentProPlanStrip } from "./AdminStudentProPlanStrip";

export const AdminStudentCard: React.FC<AdminStudentCardProps> = ({
  student,
  plans,
  studentSubscriptions,
  isProcessingAction,
  copiedUtrId,
  onCopyUtr,
  onQuickApprove,
  onExtend,
  onOpenManageSub,
  onOpenReceipt,
  onSelectStudentForModal,
  onSwitchToStudentView,
}) => {
  const isPending = student.subscriptionStatus === "pending_verification";
  const isPro = student.isPro || student.subscriptionStatus === "active";
  const isSuspended = !!student.isSuspended || student.subscriptionStatus === "suspended";

  const accuracyColor =
    student.quizAccuracy >= 85
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : student.quizAccuracy >= 70
      ? "text-amber-700 bg-amber-50 border-amber-200"
      : "text-rose-700 bg-rose-50 border-rose-200";

  return (
    <div
      className={`bg-white rounded-2xl p-4 border transition-all duration-200 space-y-3 shadow-xs hover:shadow-md ${
        isPending
          ? "border-amber-400/80 bg-amber-50/20 ring-1 ring-amber-400/30"
          : isPro
          ? "border-indigo-200 bg-gradient-to-b from-white to-indigo-50/15"
          : "border-slate-200"
      }`}
    >
      {/* Student Identity Top Line */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            onClick={() => onSelectStudentForModal(student)}
            className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#796AEF] font-bold text-sm shrink-0 shadow-xs cursor-pointer hover:scale-105 transition-transform"
            title="Inspect Comprehensive Student Dossier"
          >
            {student.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4
                onClick={() => onSelectStudentForModal(student)}
                className="text-xs sm:text-sm font-bold text-slate-900 truncate hover:text-[#796AEF] cursor-pointer"
              >
                {student.name}
              </h4>

              {/* Status Badge */}
              {isPending && (
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full animate-pulse shadow-xs">
                  <Clock className="w-3 h-3 text-amber-600" />
                  <span>Pending UTR Verification</span>
                </span>
              )}
              {isPro && !isPending && (
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold bg-indigo-100 text-indigo-900 border border-indigo-200 px-2 py-0.5 rounded-full shadow-xs">
                  <Sparkles className="w-3 h-3 text-[#796AEF]" />
                  <span>Pro Active</span>
                </span>
              )}
              {isSuspended && (
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold bg-rose-100 text-rose-800 border border-rose-200 px-2 py-0.5 rounded-full">
                  <XCircle className="w-3 h-3 text-rose-600" />
                  <span>Suspended</span>
                </span>
              )}
              {!isPro && !isPending && !isSuspended && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                  Free Tier
                </span>
              )}
            </div>

            <p className="text-[11px] text-slate-500 font-medium truncate">
              {student.grade} • {student.board} • {student.subject} • {student.mediumOfLearning}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onSelectStudentForModal(student)}
            className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-[#796AEF] text-slate-600 transition-colors cursor-pointer"
            title="Inspect Dossier"
          >
            <FileText className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => onOpenManageSub(student)}
            className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-[#796AEF] text-slate-600 transition-colors cursor-pointer"
            title="Manage Plan & Expiry"
          >
            <CreditCard className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() =>
              onSwitchToStudentView({
                name: student.name,
                grade: student.grade,
                subject: student.subject,
                board: student.board,
                mediumOfLearning: student.mediumOfLearning,
              })
            }
            className="w-7 h-7 flex items-center justify-center rounded-lg bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] transition-colors cursor-pointer"
            title="Simulate / View as this Student"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="bg-slate-50 rounded-xl p-2 border border-slate-100">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Sessions</span>
          <span className="text-xs sm:text-sm font-black text-slate-900">{student.totalSessions}</span>
        </div>
        <div className="bg-slate-50 rounded-xl p-2 border border-slate-100">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Quizzes</span>
          <span className="text-xs sm:text-sm font-black text-slate-900">{student.totalQuizzes}</span>
        </div>
        <div className={`rounded-xl p-2 border ${accuracyColor}`}>
          <span className="text-[10px] font-bold uppercase tracking-wider block flex items-center justify-center gap-0.5">
            <Award className="w-2.5 h-2.5" />
            Accuracy
          </span>
          <span className="text-xs sm:text-sm font-black">{student.quizAccuracy}%</span>
        </div>
      </div>

      {/* Pending UTR Box */}
      {isPending && (
        <AdminStudentPendingUtrBox
          student={student}
          plans={plans}
          isProcessingAction={isProcessingAction}
          copiedUtrId={copiedUtrId}
          onCopyUtr={onCopyUtr}
          onOpenManageSub={onOpenManageSub}
          onQuickApprove={onQuickApprove}
        />
      )}

      {/* Active Pro Plan Strip */}
      {isPro && !isPending && (
        <AdminStudentProPlanStrip
          student={student}
          studentSubscriptions={studentSubscriptions}
          isProcessingAction={isProcessingAction}
          onExtend={onExtend}
          onOpenManageSub={onOpenManageSub}
          onOpenReceipt={onOpenReceipt}
        />
      )}
    </div>
  );
};

export default AdminStudentCard;
