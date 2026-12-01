/**
 * AdminReferralSettingsSubTab.tsx
 * Admin Referral & Affiliate Payouts Domain
 */
import React from "react";
import { Sparkles } from "lucide-react";
import { AdminCommissionConfigCard } from "../../../components/AdminCommissionConfigCard";
import { AdminReferralSettingsSubTabProps } from "./types";

export const AdminReferralSettingsSubTab: React.FC<AdminReferralSettingsSubTabProps> = ({
  activeCommissionConfig,
  activeCommissionPlanTiers,
  onToast,
  onConfigSaved,
}) => {
  return (
    <div className="space-y-4">
      <AdminCommissionConfigCard onToast={onToast} onConfigSaved={onConfigSaved} />

      {/* 5-Level Compensation Plan Reference Banner */}
      <div className="p-4 bg-gradient-to-r from-indigo-50/70 via-white to-emerald-50/70 border border-indigo-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#796AEF] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-900 block">
              Live 5-Level Compensation Plan Dynamics ({activeCommissionPlanTiers.length} Plans Synchronized):
            </span>
            <span className="text-slate-600 text-[11px] block mt-0.5 leading-relaxed">
              • <strong>Level 1 (Direct Referral):</strong> {activeCommissionPlanTiers[0]?.level1Percent || 22}% to {activeCommissionPlanTiers[activeCommissionPlanTiers.length - 1]?.level1Percent || 37}% instant wallet credit based on referrer's active plan tier.<br />
              • <strong>Levels 2, 3, 4 (Bridge Tiers):</strong> ₹0 commission; builds network depth and motivation.<br />
              • <strong>Level 5 (Team Milestone Royalty):</strong> {activeCommissionPlanTiers[0]?.level5Percent || 15}% to {activeCommissionPlanTiers[activeCommissionPlanTiers.length - 1]?.level5Percent || 30}% indirect team royalty payout across {activeCommissionPlanTiers.length} active subscription plans.<br />
              • <strong>Minimum UPI Payout:</strong> ₹{activeCommissionConfig?.minWithdrawalLimit || 50} threshold with direct instant UPI settlement.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReferralSettingsSubTab;
