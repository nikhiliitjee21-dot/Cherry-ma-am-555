import React from "react";
import { StudentReferralSummary, ReferralAccountState, ReferralCommissionConfig } from "../../../utils/referralStore";

interface AdminReferralNetworkTabProps {
  summary: StudentReferralSummary;
  fullAccount: ReferralAccountState;
  commissionConfig: ReferralCommissionConfig;
}

export const AdminReferralNetworkTab: React.FC<AdminReferralNetworkTabProps> = ({
  summary,
  fullAccount,
  commissionConfig,
}) => {
  return (
    <div className="space-y-2.5">
      <div className="text-xs font-bold text-slate-800 flex items-center justify-between">
        <span>Multi-Tier Network Distribution</span>
        <span className="text-[11px] text-[#796AEF] font-bold">
          Total Team: {summary.totalTeamMembers} scholars
        </span>
      </div>

      {/* Level 1 Direct */}
      <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
            L1
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
              <span>1st Level (Direct Income)</span>
              <span className="px-1.5 py-0.2 bg-emerald-200 text-emerald-900 rounded-full text-[9px] font-black">
                ₹{commissionConfig.level1Reward} / member
              </span>
            </div>
            <p className="text-[10px] text-slate-500">
              Direct students joined using invite code
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-black text-emerald-800">
            {summary.directMembers} Students
          </div>
          <div className="text-[10px] font-bold text-emerald-600">
            +₹{summary.directMembers * commissionConfig.level1Reward} Earned
          </div>
        </div>
      </div>

      {/* Levels 2, 3, 4 Bridge Tiers */}
      <div className="grid grid-cols-3 gap-2">
        {[2, 3, 4].map((lvl) => {
          const count = fullAccount.tierCounts[lvl] || 0;
          return (
            <div key={lvl} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-center">
              <div className="text-[10px] font-bold text-slate-600">Level {lvl} (Bridge)</div>
              <div className="text-xs font-black text-slate-800 mt-0.5">{count} Members</div>
              <div className="text-[9px] text-slate-400 font-medium mt-0.5">₹0 (Network Step)</div>
            </div>
          );
        })}
      </div>

      {/* Level 5 Indirect */}
      <div className="p-3 bg-indigo-50/50 border border-indigo-200 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF] text-white flex items-center justify-center font-bold text-xs">
            L5
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
              <span>5th Level (Indirect Income)</span>
              <span className="px-1.5 py-0.2 bg-indigo-200 text-indigo-900 rounded-full text-[9px] font-black">
                ₹{commissionConfig.level5Reward} / member
              </span>
            </div>
            <p className="text-[10px] text-slate-500">
              Network progression invites from Tier 4 team
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-black text-[#796AEF]">
            {summary.indirectMembers} Students
          </div>
          <div className="text-[10px] font-bold text-indigo-600">
            +₹{summary.indirectMembers * commissionConfig.level5Reward} Earned
          </div>
        </div>
      </div>
    </div>
  );
};
