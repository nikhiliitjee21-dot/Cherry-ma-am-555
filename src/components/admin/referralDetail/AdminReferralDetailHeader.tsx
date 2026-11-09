import React from "react";
import { X, Snowflake, ShieldAlert } from "lucide-react";
import { StudentReferralSummary } from "../../../utils/referralStore";

interface AdminReferralDetailHeaderProps {
  summary: StudentReferralSummary;
  isFrozen: boolean;
  fraudFlags: any[];
  onClose: () => void;
}

export const AdminReferralDetailHeader: React.FC<AdminReferralDetailHeaderProps> = ({
  summary,
  isFrozen,
  fraudFlags,
  onClose,
}) => {
  return (
    <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#796AEF] to-indigo-700 text-white flex items-center justify-center font-bold text-base shadow-sm">
          {summary.studentName.charAt(0)}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
              {summary.studentName}
            </h3>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                summary.status === "active"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {summary.status === "active" ? "Active" : "Paused"}
            </span>

            {isFrozen && (
              <span className="px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 font-mono font-black text-[9.5px] flex items-center gap-1">
                <Snowflake className="w-3 h-3" />
                <span>Frozen</span>
              </span>
            )}

            {fraudFlags.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-mono font-black text-[9.5px] flex items-center gap-1">
                <ShieldAlert className="w-3 h-3" />
                <span>
                  {fraudFlags.length} Flag{fraudFlags.length > 1 ? "s" : ""}
                </span>
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 font-medium">
            {summary.grade || "Class 10"} • {summary.board || "CBSE"} •{" "}
            {summary.studentEmail || "Student Account"}
          </p>
        </div>
      </div>
      <button
        onClick={onClose}
        className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-300 text-slate-600 flex items-center justify-center transition-all cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
