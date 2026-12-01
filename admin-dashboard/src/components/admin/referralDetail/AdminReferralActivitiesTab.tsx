import React from "react";
import { ReferralAccountState } from "../../../utils/referralStore";

interface AdminReferralActivitiesTabProps {
  fullAccount: ReferralAccountState;
}

export const AdminReferralActivitiesTab: React.FC<AdminReferralActivitiesTabProps> = ({
  fullAccount,
}) => {
  return (
    <div className="space-y-2">
      <div className="text-xs font-bold text-slate-800">
        Recent Network Onboarding Feed
      </div>
      {fullAccount.activities.length === 0 ? (
        <div className="p-6 text-center text-slate-400 text-xs bg-slate-50 rounded-2xl border border-slate-200">
          No referral joins logged yet.
        </div>
      ) : (
        <div className="space-y-1.5">
          {fullAccount.activities.map((act, aIdx) => (
            <div
              key={`admin-ref-act-${aIdx}-${act.id || aIdx}`}
              className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-6 h-6 rounded-lg text-[10px] font-black flex items-center justify-center ${
                    act.level === 1
                      ? "bg-emerald-100 text-emerald-800"
                      : act.level === 5
                      ? "bg-indigo-100 text-indigo-800"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  L{act.level}
                </span>
                <div>
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5 flex-wrap">
                    <span>{act.name}</span>
                    {act.tierLabel && (
                      <span className="px-1.5 py-0.2 bg-purple-100 text-purple-800 rounded text-[8.5px] font-bold">
                        {act.tierLabel}
                      </span>
                    )}
                    {act.appliedPercent && (
                      <span className="px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded text-[8.5px] font-mono font-bold">
                        {act.appliedPercent}% Comm.
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {act.date}
                    {act.planName && ` • Plan: ${act.planName}`}
                    {act.planPriceINR && ` (₹${act.planPriceINR})`}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span
                  className={`text-xs font-black ${
                    act.amount > 0 ? "text-emerald-600" : "text-slate-400"
                  }`}
                >
                  {act.amount > 0 ? `+₹${act.amount}` : "₹0"}
                </span>
                <div className="text-[9px] text-slate-400 capitalize">{act.status}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
