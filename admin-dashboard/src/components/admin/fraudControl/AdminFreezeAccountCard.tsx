import React from "react";
import { Snowflake, Unlock } from "lucide-react";
import { StudentReferralSummary } from "../../../utils/referralStore";

interface AdminFreezeAccountCardProps {
  student: StudentReferralSummary;
  isFrozen: boolean;
  freezeReason: string;
  setFreezeReason: (val: string) => void;
  onToggleFreeze: () => void;
}

export const AdminFreezeAccountCard: React.FC<AdminFreezeAccountCardProps> = ({
  student,
  isFrozen,
  freezeReason,
  setFreezeReason,
  onToggleFreeze,
}) => {
  return (
    <div
      className={`p-4 rounded-2xl border transition-all ${
        isFrozen
          ? "bg-cyan-50/70 border-cyan-200"
          : "bg-slate-50 border-slate-200"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              {isFrozen ? "Account Frozen State" : "Account Operational State"}
            </span>
          </div>
          <p className="text-[11.5px] text-slate-600 leading-relaxed">
            {isFrozen
              ? "This account is currently FROZEN. Commission earnings, direct invites, and UPI withdrawal requests are completely blocked."
              : "Freezing this account will immediately revoke referral capabilities, hold pending cashouts, and prevent further commission generation."}
          </p>
          {isFrozen && student.freezeReason && (
            <div className="p-2 bg-white rounded-xl border border-cyan-200/80 text-[11px] text-cyan-900 font-medium mt-1">
              <strong>Freeze Reason:</strong> {student.freezeReason}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleFreeze}
          className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-xs cursor-pointer transition-all active:scale-95 shrink-0 ${
            isFrozen
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-cyan-600 hover:bg-cyan-700 text-white"
          }`}
        >
          {isFrozen ? (
            <>
              <Unlock className="w-3.5 h-3.5" />
              <span>Unfreeze</span>
            </>
          ) : (
            <>
              <Snowflake className="w-3.5 h-3.5" />
              <span>Freeze</span>
            </>
          )}
        </button>
      </div>

      {!isFrozen && (
        <div className="mt-3 pt-3 border-t border-slate-200">
          <input
            type="text"
            value={freezeReason}
            onChange={(e) => setFreezeReason(e.target.value)}
            placeholder="Optional audit reason (e.g. Self-referring with duplicate numbers)"
            className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-cyan-500"
          />
        </div>
      )}
    </div>
  );
};
