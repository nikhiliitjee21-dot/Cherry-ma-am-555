import React from "react";
import { AlertCircle, Save, CheckCircle2 } from "lucide-react";
import { PlanReferralTier } from "../../../utils/referralStore";

interface AdminCommissionFooterProps {
  minWithdrawalInput: number;
  onMinWithdrawalChange: (val: number) => void;
  hasChanges: boolean;
  isSaving: boolean;
  onSave: () => void;
  tiersInput: PlanReferralTier[];
  syncStatus: string;
}

export const AdminCommissionFooter: React.FC<AdminCommissionFooterProps> = ({
  minWithdrawalInput,
  onMinWithdrawalChange,
  hasChanges,
  isSaving,
  onSave,
  tiersInput,
  syncStatus,
}) => {
  const firstTier = tiersInput[0];
  const lastTier = tiersInput[tiersInput.length - 1];

  return (
    <div className="space-y-3">
      {/* Secondary Policy Setting & Action Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        {/* Min Withdrawal Limit */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700 whitespace-nowrap">
            Min. Withdrawal Threshold:
          </span>
          <div className="relative w-28">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">
              ₹
            </span>
            <input
              type="number"
              min={10}
              step={10}
              value={minWithdrawalInput}
              onChange={(e) => onMinWithdrawalChange(Number(e.target.value))}
              className="w-full pl-6 pr-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#796AEF] focus:bg-white"
            />
          </div>
        </div>

        {/* Save to Cloud Button */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {hasChanges && (
            <span className="text-[11px] font-semibold text-amber-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Unsaved changes</span>
            </span>
          )}

          <button
            type="button"
            onClick={onSave}
            disabled={isSaving}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
              hasChanges
                ? "bg-[#796AEF] hover:bg-indigo-700 text-white animate-pulse"
                : "bg-slate-900 hover:bg-slate-800 text-white"
            }`}
          >
            <Save className={`w-3.5 h-3.5 ${isSaving ? "animate-spin" : ""}`} />
            <span>{isSaving ? "Saving..." : "Save All Rates & Tiers to Cloud"}</span>
          </button>
        </div>
      </div>

      {/* Live Preview Strip */}
      <div className="p-2.5 bg-gradient-to-r from-slate-50 to-indigo-50/50 rounded-xl border border-slate-200/80 flex items-center justify-between gap-2 text-[11px] flex-wrap">
        <div className="flex items-center gap-2 text-slate-600">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>
            Active Formula:{" "}
            <strong>
              Tiers: {firstTier?.totalPercent || 37}% ({firstTier?.label || "Base"}) to{" "}
              {lastTier?.totalPercent || 67}% ({lastTier?.label || "VIP"}) • {tiersInput.length}{" "}
              Plans Active
            </strong>{" "}
            • Min Payout: ₹{minWithdrawalInput}
          </span>
          <span className="text-slate-400">• {syncStatus}</span>
        </div>
        <span className="font-mono text-[10px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
          Firestore: /systemSettings/referralConfig
        </span>
      </div>
    </div>
  );
};
