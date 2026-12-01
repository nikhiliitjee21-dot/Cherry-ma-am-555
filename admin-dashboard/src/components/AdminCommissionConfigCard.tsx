import React from "react";
import { Percent, RotateCcw } from "lucide-react";
import { useAdminCommissionState } from "./admin/commission/useAdminCommissionState";
import { AdminCommissionHeader } from "./admin/commission/AdminCommissionHeader";
import { AdminPlanTierCard } from "./admin/commission/AdminPlanTierCard";
import { AdminCommissionFooter } from "./admin/commission/AdminCommissionFooter";

interface AdminCommissionConfigCardProps {
  onToast?: (msg: string, type?: "success" | "info" | "warning" | "error") => void;
  onConfigSaved?: () => void;
}

export const AdminCommissionConfigCard: React.FC<AdminCommissionConfigCardProps> = ({
  onToast,
  onConfigSaved,
}) => {
  const {
    minWithdrawalInput,
    setMinWithdrawalInput,
    tiersInput,
    isSaving,
    isSyncing,
    hasChanges,
    syncStatus,
    handleTierPercentageChange,
    handleResetTierDefaults,
    handleSave,
    handleResetDefaults,
    handleSyncCloud,
  } = useAdminCommissionState({ onToast, onConfigSaved });

  const firstTier = tiersInput[0];
  const lastTier = tiersInput[tiersInput.length - 1];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-3.5 sm:p-4 space-y-3.5">
      {/* Header */}
      <AdminCommissionHeader
        tiersInput={tiersInput}
        isSyncing={isSyncing}
        onSyncCloud={handleSyncCloud}
        onResetDefaults={handleResetDefaults}
      />

      {/* Plan Referral Tier Multipliers Dynamic Matrix */}
      <div className="space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-50 text-[#796AEF] flex items-center justify-center font-bold shrink-0">
              <Percent className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  Plan Referral Tier Multipliers (Live %)
                </h4>
                <span className="text-[9.5px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  {tiersInput.length} Active Plans Connected
                </span>
              </div>
              <p className="text-[10.5px] text-slate-500">
                Direct (L1 %) and Team Royalty (L5 %) applied automatically to student referrals. New plans created in Plan &amp; Pricing appear here dynamically.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetTierDefaults}
            className="self-start sm:self-auto text-[10.5px] font-bold text-[#796AEF] hover:text-indigo-800 flex items-center gap-1 px-2 py-1 rounded-md hover:bg-indigo-50 transition-colors cursor-pointer"
            title="Reset tier percentages to defaults across all active plans"
          >
            <RotateCcw className="w-3 h-3" />
            <span>
              Reset Tiers ({firstTier?.level1Percent || 22}/{firstTier?.level5Percent || 15} -{" "}
              {lastTier?.level1Percent || 37}/{lastTier?.level5Percent || 30})
            </span>
          </button>
        </div>

        {/* Dynamic Responsive Grid for all Active Plans */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
          {tiersInput.map((tier, tIdx) => (
            <AdminPlanTierCard
              key={`${tier.tierId || `tier_${tier.durationMonths}`}_${tIdx}`}
              tier={tier}
              onPercentageChange={handleTierPercentageChange}
            />
          ))}
        </div>
      </div>

      {/* Secondary Policy Setting & Action Bar */}
      <AdminCommissionFooter
        minWithdrawalInput={minWithdrawalInput}
        onMinWithdrawalChange={setMinWithdrawalInput}
        hasChanges={hasChanges}
        isSaving={isSaving}
        onSave={handleSave}
        tiersInput={tiersInput}
        syncStatus={syncStatus}
      />
    </div>
  );
};
