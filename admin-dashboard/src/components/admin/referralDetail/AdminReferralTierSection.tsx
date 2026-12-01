import React from "react";
import { Crown } from "lucide-react";
import { PlanReferralTier } from "../../../utils/referralStore";

interface AdminReferralTierSectionProps {
  activePlanTier: PlanReferralTier;
  availablePlanTiers: PlanReferralTier[];
  currentTierMonths: number;
  onTierChange: (months: number) => void;
}

export const AdminReferralTierSection: React.FC<AdminReferralTierSectionProps> = ({
  activePlanTier,
  availablePlanTiers,
  currentTierMonths,
  onTierChange,
}) => {
  return (
    <div className="p-3.5 bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/50 border border-indigo-200/80 rounded-2xl space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Crown className="w-4 h-4 text-amber-500" />
          <span className="text-xs font-bold text-slate-900">
            Subscription Tier & Commission Rates
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-[#796AEF] text-[10px] font-black uppercase tracking-wider">
          {activePlanTier.badge} {activePlanTier.label}
        </span>
      </div>

      {/* Current Rates Bar */}
      <div className="p-2 bg-white/90 border border-indigo-100 rounded-xl flex items-center justify-between text-xs">
        <div className="flex items-center gap-1">
          <span className="text-slate-500 text-[11px]">Direct (L1):</span>
          <span className="font-mono font-black text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
            {activePlanTier.level1Percent}%
          </span>
        </div>
        <div className="h-3 w-px bg-slate-200" />
        <div className="flex items-center gap-1">
          <span className="text-slate-500 text-[11px]">5th Level Team (L5):</span>
          <span className="font-mono font-black text-[#796AEF] bg-indigo-50 px-1.5 py-0.5 rounded">
            {activePlanTier.level5Percent}%
          </span>
        </div>
      </div>

      {/* Quick Tier Assignment Buttons */}
      <div>
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center justify-between">
          <span>Assign Active Plan Tier:</span>
          <span className="text-[10px] text-indigo-600 font-semibold">Instant Multiplier</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {availablePlanTiers.map((tier, tIdx) => {
            const isSelected = (currentTierMonths || 1) === tier.durationMonths;
            return (
              <button
                key={tier.tierId ? `${tier.tierId}_${tIdx}` : `tier_s_${tIdx}`}
                type="button"
                onClick={() => onTierChange(tier.durationMonths)}
                className={`p-1.5 rounded-xl border text-center transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-bold"
                    : "bg-white hover:bg-indigo-50/50 text-slate-700 border-slate-200"
                }`}
              >
                <div className="text-[11px] font-black leading-tight">{tier.label}</div>
                <div
                  className={`text-[9px] font-mono mt-0.5 ${
                    isSelected ? "text-indigo-100" : "text-emerald-600 font-bold"
                  }`}
                >
                  L1: {tier.level1Percent}%
                </div>
                <div
                  className={`text-[8.5px] font-mono ${
                    isSelected ? "text-indigo-200" : "text-slate-400"
                  }`}
                >
                  L5: {tier.level5Percent}%
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
