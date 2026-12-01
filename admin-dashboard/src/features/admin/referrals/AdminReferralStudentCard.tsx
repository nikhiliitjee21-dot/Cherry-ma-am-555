/**
 * AdminReferralStudentCard.tsx
 * Admin Referral & Affiliate Payouts Domain
 */
import React from "react";
import {
  Crown,
  Snowflake,
  ShieldAlert,
  Copy,
  PauseCircle,
  PlayCircle,
  ChevronRight,
} from "lucide-react";
import { AdminReferralStudentCardProps } from "./types";

export const AdminReferralStudentCard: React.FC<AdminReferralStudentCardProps> = ({
  summary,
  activeCommissionConfig,
  onToggleReferralStatus,
  onInspectStudent,
  onToast,
}) => {
  const bridgeMembers = Math.max(
    0,
    (summary?.totalTeamMembers || 0) - (summary?.directMembers || 0) - (summary?.indirectMembers || 0)
  );

  const studentName = summary?.studentName || "Scholar";
  const initial = studentName.charAt(0).toUpperCase();

  return (
    <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-2xs hover:border-indigo-300 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
      <div className="flex items-start sm:items-center gap-3 w-full md:w-auto">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#796AEF] to-indigo-700 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-2xs">
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              {studentName}
            </span>
            <span
              className={`px-2 py-0.2 rounded-full text-[9px] font-black uppercase ${
                summary?.status === "active"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {summary.status === "active" ? "Active" : "Paused"}
            </span>
            {summary.planTierLabel && (
              <span className="px-2 py-0.2 rounded-full bg-purple-100 text-purple-800 font-mono font-black text-[9px] flex items-center gap-1">
                <Crown className="w-2.5 h-2.5 text-purple-600" />
                {summary.planTierLabel} Tier
              </span>
            )}
            {summary.walletFrozen && (
              <span className="px-2 py-0.2 rounded-full bg-rose-100 text-rose-800 font-black text-[9px] flex items-center gap-1">
                <Snowflake className="w-2.5 h-2.5" />
                Wallet Frozen
              </span>
            )}
            {summary.fraudFlags && summary.fraudFlags.length > 0 && (
              <span className="px-2 py-0.2 rounded-full bg-red-100 text-red-800 font-black text-[9px] flex items-center gap-1">
                <ShieldAlert className="w-2.5 h-2.5" />
                {summary.fraudFlags.length} Fraud Alerts
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5 flex-wrap">
            <span className="font-mono bg-slate-100 px-1.5 py-0.2 rounded text-[11px] font-semibold text-slate-700">
              Code: {summary.referralCode}
            </span>
            {summary.studentEmail && (
              <span className="truncate max-w-[140px] text-[11px]">
                {summary.studentEmail}
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(summary.referralCode);
                onToast?.(`Copied code: ${summary.referralCode}`, "info");
              }}
              className="text-[#796AEF] hover:underline font-semibold text-[10.5px] inline-flex items-center gap-0.5"
            >
              <Copy className="w-3 h-3" />
              Copy
            </button>
          </div>
        </div>
      </div>

      {/* Network Stats & Earnings Badges */}
      <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto border-t md:border-t-0 pt-2 md:pt-0">
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="bg-slate-50 rounded-xl px-2.5 py-1.5 border border-slate-100">
            <span className="text-[9.5px] uppercase font-bold text-slate-600 block">Total Team</span>
            <div className="font-black text-slate-800 flex items-center justify-center gap-1">
              <span>{summary?.totalTeamMembers ?? 0}</span>
              <span className="text-[9px] font-normal text-slate-600 hidden sm:inline">
                ({summary?.directMembers ?? 0}L1+{bridgeMembers}Mid+{summary?.indirectMembers ?? 0}L5)
              </span>
            </div>
          </div>
          <div className="bg-emerald-50 rounded-xl px-2.5 py-1.5 border border-emerald-100">
            <span className="text-[9.5px] uppercase font-bold text-emerald-800 block">Total Earned</span>
            <span className="font-black text-emerald-700">₹{summary?.totalEarningsINR ?? 0}</span>
          </div>
          <div className="bg-indigo-50 rounded-xl px-2.5 py-1.5 border border-indigo-100">
            <span className="text-[9.5px] uppercase font-bold text-indigo-800 block">Wallet Bal</span>
            <span className="font-black text-[#796AEF]">₹{summary?.currentBalanceINR ?? 0}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() =>
              onToggleReferralStatus(
                summary.studentId,
                summary.status === "active" ? "frozen" : "active"
              )
            }
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              summary.status === "active"
                ? "bg-slate-50 hover:bg-amber-50 text-slate-600 hover:text-amber-700 border-slate-200"
                : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200"
            }`}
            title={summary.status === "active" ? "Pause Account" : "Activate Account"}
          >
            {summary.status === "active" ? (
              <PauseCircle className="w-4 h-4" />
            ) : (
              <PlayCircle className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onInspectStudent(summary)}
            className="px-3 py-2 bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-1 cursor-pointer"
          >
            <span>Dossier</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminReferralStudentCard;
