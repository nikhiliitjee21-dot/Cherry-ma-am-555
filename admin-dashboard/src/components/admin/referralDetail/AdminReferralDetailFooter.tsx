import React from "react";
import { PauseCircle, PlayCircle, ArrowUpRight } from "lucide-react";
import { StudentReferralSummary } from "../../../utils/referralStore";

interface AdminReferralDetailFooterProps {
  summary: StudentReferralSummary;
  onToggleStatus: () => void;
  onSwitchToStudentView?: (preset?: any) => void;
  onClose: () => void;
}

export const AdminReferralDetailFooter: React.FC<AdminReferralDetailFooterProps> = ({
  summary,
  onToggleStatus,
  onSwitchToStudentView,
  onClose,
}) => {
  return (
    <div className="p-4 border-t border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row items-center justify-between gap-2.5">
      <button
        type="button"
        onClick={onToggleStatus}
        className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
          summary.status === "active"
            ? "bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200"
            : "bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200"
        }`}
      >
        {summary.status === "active" ? (
          <>
            <PauseCircle className="w-4 h-4 text-amber-600" />
            <span>Pause Referral Program</span>
          </>
        ) : (
          <>
            <PlayCircle className="w-4 h-4 text-emerald-600" />
            <span>Resume Referral Program</span>
          </>
        )}
      </button>

      <div className="flex items-center gap-2 w-full sm:w-auto">
        {onSwitchToStudentView && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onSwitchToStudentView({
                name: summary.studentName,
                grade: summary.grade,
                board: summary.board,
              });
            }}
            className="flex-1 sm:flex-none px-4 py-2.5 bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border border-indigo-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Test Student View</span>
          </button>
        )}

        <button
          type="button"
          onClick={onClose}
          className="flex-1 sm:flex-none px-4 py-2.5 bg-slate-200/80 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};
