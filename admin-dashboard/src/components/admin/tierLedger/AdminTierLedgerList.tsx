import React from "react";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { StudentReferralSummary } from "../../../utils/referralStore";
import { CommissionLedgerEntry } from "./types";

interface AdminTierLedgerListProps {
  filteredEntries: CommissionLedgerEntry[];
  students: StudentReferralSummary[];
  onInspectStudent?: (student: StudentReferralSummary) => void;
  onClose: () => void;
}

export const AdminTierLedgerList: React.FC<AdminTierLedgerListProps> = ({
  filteredEntries,
  students,
  onInspectStudent,
  onClose,
}) => {
  return (
    <div className="p-4 space-y-2 overflow-y-auto no-scrollbar flex-1">
      {filteredEntries.length === 0 ? (
        <div className="p-8 text-center text-slate-400 text-xs bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
          <Sparkles className="w-6 h-6 text-slate-300 mx-auto" />
          <p className="font-bold text-slate-600">No commission records matched.</p>
          <p className="text-[11px]">Try selecting &quot;All Tiers&quot; or clearing the search query.</p>
        </div>
      ) : (
        filteredEntries.map((entry, eIdx) => (
          <div
            key={entry.id ? `${entry.id}_${eIdx}` : `entry_${eIdx}`}
            className="p-3 bg-white border border-slate-200 rounded-xl hover:border-indigo-200 transition-all flex items-center justify-between gap-3 shadow-2xs"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${
                  entry.level === 1
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-indigo-100 text-indigo-800"
                }`}
              >
                L{entry.level}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold text-slate-900 truncate">
                    {entry.studentName}
                  </span>
                  {entry.tierLabel && (
                    <span className="px-1.5 py-0.2 bg-purple-50 text-purple-700 border border-purple-200 rounded text-[9px] font-bold">
                      {entry.tierLabel}
                    </span>
                  )}
                  {entry.appliedPercent && (
                    <span className="px-1.5 py-0.2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[9px] font-mono font-bold">
                      {entry.appliedPercent}% Comm.
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-slate-500 flex items-center gap-1.5 flex-wrap mt-0.5">
                  <span>{entry.activityName}</span>
                  <span>•</span>
                  <span>{entry.date}</span>
                  {entry.planPriceINR && <span>(Plan: ₹{entry.planPriceINR})</span>}
                </div>
              </div>
            </div>

            <div className="text-right shrink-0 flex items-center gap-2">
              <div>
                <span
                  className={`text-xs sm:text-sm font-black ${
                    entry.amount > 0 ? "text-emerald-600" : "text-slate-400"
                  }`}
                >
                  {entry.amount > 0 ? `+₹${entry.amount}` : "₹0"}
                </span>
                <div className="text-[9px] text-slate-400 capitalize">{entry.status}</div>
              </div>

              {onInspectStudent && (
                <button
                  type="button"
                  onClick={() => {
                    const s = students.find((std) => std.studentId === entry.studentId);
                    if (s) {
                      onInspectStudent(s);
                      onClose();
                    }
                  }}
                  className="p-1 text-slate-400 hover:text-[#796AEF] hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                  title="Inspect student's full network"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};
