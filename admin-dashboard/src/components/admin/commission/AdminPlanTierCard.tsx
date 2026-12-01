import React from "react";
import { Crown } from "lucide-react";
import { PlanReferralTier } from "../../../utils/referralStore";

interface AdminPlanTierCardProps {
  tier: PlanReferralTier;
  onPercentageChange: (
    tierIdentifier: string | number,
    field: "level1Percent" | "level5Percent",
    val: number
  ) => void;
}

export const AdminPlanTierCard: React.FC<AdminPlanTierCardProps> = ({
  tier,
  onPercentageChange,
}) => {
  const totalCap = (Number(tier.level1Percent) || 0) + (Number(tier.level5Percent) || 0);
  const companyMargin = Math.max(0, 100 - totalCap);
  const isVip = Boolean(tier.isMaxVip || tier.durationMonths >= 12);
  const price = tier.priceINR || 0;
  const l1Est = price > 0 ? Math.round((price * (Number(tier.level1Percent) || 0)) / 100) : null;
  const l5Est = price > 0 ? Math.round((price * (Number(tier.level5Percent) || 0)) / 100) : null;

  return (
    <div
      className={`p-3 rounded-xl border transition-all relative space-y-2.5 ${
        isVip
          ? "bg-gradient-to-b from-amber-50/50 to-white border-amber-300/80 shadow-2xs"
          : "bg-slate-50/50 border-slate-200"
      }`}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5 min-w-0">
          {isVip ? (
            <Crown className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-[#796AEF] shrink-0" />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-xs font-black text-slate-900 truncate">{tier.label}</span>
              {price > 0 && (
                <span className="text-[9px] font-bold text-slate-600 bg-slate-200/70 px-1 py-0.2 rounded font-mono">
                  ₹{price}
                </span>
              )}
            </div>
            {tier.planName && tier.planName !== tier.label && (
              <p className="text-[9.5px] text-slate-500 truncate leading-tight">{tier.planName}</p>
            )}
          </div>
        </div>
        <span
          className={`text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0 ${
            isVip ? "bg-amber-200/80 text-amber-900" : "bg-indigo-100 text-indigo-800"
          }`}
        >
          {tier.badge}
        </span>
      </div>

      {/* Level 1 & Level 5 Inputs */}
      <div className="grid grid-cols-2 gap-2">
        {/* Level 1 (Direct %) */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-emerald-900 flex items-center justify-between">
            <span>L1 Direct:</span>
          </label>
          <div className="relative">
            <input
              type="number"
              min={0}
              max={70}
              value={tier.level1Percent}
              onChange={(e) =>
                onPercentageChange(
                  tier.tierId || tier.planId || tier.durationMonths,
                  "level1Percent",
                  Number(e.target.value)
                )
              }
              className="w-full pr-6 pl-2.5 py-1.5 bg-white border border-emerald-300 rounded-lg text-xs font-black text-emerald-950 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30"
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-emerald-700">
              %
            </span>
          </div>
          {l1Est !== null && (
            <div className="text-[9px] text-emerald-700 font-bold font-mono text-center">
              ≈ ₹{l1Est}/sale
            </div>
          )}
        </div>

        {/* Level 5 (Team Royalty %) */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-indigo-900 flex items-center justify-between">
            <span>L5 Royalty:</span>
          </label>
          <div className="relative">
            <input
              type="number"
              min={0}
              max={50}
              value={tier.level5Percent}
              onChange={(e) =>
                onPercentageChange(
                  tier.tierId || tier.planId || tier.durationMonths,
                  "level5Percent",
                  Number(e.target.value)
                )
              }
              className="w-full pr-6 pl-2.5 py-1.5 bg-white border border-indigo-300 rounded-lg text-xs font-black text-indigo-950 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30"
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-indigo-700">
              %
            </span>
          </div>
          {l5Est !== null && (
            <div className="text-[9px] text-indigo-700 font-bold font-mono text-center">
              ≈ ₹{l5Est}/sale
            </div>
          )}
        </div>
      </div>

      {/* Live Computed Stats Bar */}
      <div className="pt-1.5 border-t border-slate-200/70 flex items-center justify-between text-[10px] font-mono">
        <span className="text-slate-600 font-semibold">
          Cap:{" "}
          <strong className={totalCap > 70 ? "text-rose-600" : "text-slate-900"}>
            {totalCap}%
          </strong>
        </span>
        <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/60">
          Margin: {companyMargin}%
        </span>
      </div>
    </div>
  );
};
