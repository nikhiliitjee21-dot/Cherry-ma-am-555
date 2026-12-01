import React from "react";
import { Sliders, Cloud, RotateCcw } from "lucide-react";
import { PlanReferralTier } from "../../../utils/referralStore";

interface AdminCommissionHeaderProps {
  tiersInput: PlanReferralTier[];
  isSyncing: boolean;
  onSyncCloud: () => void;
  onResetDefaults: () => void;
}

export const AdminCommissionHeader: React.FC<AdminCommissionHeaderProps> = ({
  tiersInput,
  isSyncing,
  onSyncCloud,
  onResetDefaults,
}) => {
  const minPercent = tiersInput[0]?.totalPercent || 37;
  const maxPercent = tiersInput[tiersInput.length - 1]?.totalPercent || 67;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-indigo-50 text-[#796AEF] flex items-center justify-center font-bold">
          <Sliders className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              Commission &amp; Payout Policy Configurator
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
              Multipliers ({minPercent}% - {maxPercent}%) • {tiersInput.length} Plans
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Set direct income (Level 1) and team royalty (Level 5) multipliers dynamically across all active subscription plans.
          </p>
        </div>
      </div>

      {/* Sync & Reset Actions */}
      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
        <button
          type="button"
          onClick={onSyncCloud}
          disabled={isSyncing}
          className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          title="Fetch latest commission rates from Firestore Cloud"
        >
          <Cloud className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin text-[#796AEF]" : "text-indigo-600"}`} />
          <span>{isSyncing ? "Syncing..." : "Sync Cloud"}</span>
        </button>

        <button
          type="button"
          onClick={onResetDefaults}
          className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          title="Reset to default tier multipliers across active plans"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Defaults</span>
        </button>
      </div>
    </div>
  );
};
