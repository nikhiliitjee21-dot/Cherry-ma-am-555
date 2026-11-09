import React from "react";
import {
  Star,
  Copy,
  Edit2,
  Trash2,
  Tag,
} from "lucide-react";
import { SubscriptionPlan } from "../../../utils/subscriptionStore";

interface AdminPlanCardProps {
  plan: SubscriptionPlan;
  index: number;
  totalPlans: number;
  onTogglePopular: (planId: string) => void;
  onDuplicatePlan: (plan: SubscriptionPlan) => void;
  onOpenEditForm: (plan: SubscriptionPlan) => void;
  onRequestDelete: (plan: SubscriptionPlan) => void;
}

export const AdminPlanCard: React.FC<AdminPlanCardProps> = ({
  plan,
  index,
  totalPlans,
  onTogglePopular,
  onDuplicatePlan,
  onOpenEditForm,
  onRequestDelete,
}) => {
  const isLaunchDefault = plan.id === "semiannual_149";

  return (
    <div
      className={`bg-white rounded-2xl p-4 border transition-all shadow-xs space-y-3.5 ${
        plan.popular
          ? "border-[#796AEF] ring-2 ring-[#796AEF]/15"
          : isLaunchDefault
          ? "border-indigo-200"
          : "border-slate-200"
      }`}
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-lg bg-indigo-50 text-[#796AEF] font-bold text-xs flex items-center justify-center shrink-0">
            {index + 1}
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                {plan.name}
              </h4>
              {plan.popular && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-50 border border-amber-200 text-amber-700 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  <span>Popular Choice</span>
                </span>
              )}
              {isLaunchDefault && (
                <span className="px-2 py-0.5 bg-indigo-50 border border-indigo-200 text-[#796AEF] text-[10px] font-bold rounded-full">
                  Default Special Offer
                </span>
              )}
            </div>
            <span className="text-[10px] font-mono text-slate-400">ID: {plan.id}</span>
          </div>
        </div>

        {/* Card Action Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onTogglePopular(plan.id)}
            className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer flex items-center gap-1 ${
              plan.popular
                ? "bg-amber-50 border-amber-200 text-amber-800"
                : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800"
            }`}
            title="Toggle featured popular badge for students"
          >
            <Star className={`w-3 h-3 ${plan.popular ? "fill-amber-500 text-amber-500" : ""}`} />
            <span>{plan.popular ? "Featured" : "Set Popular"}</span>
          </button>

          <button
            type="button"
            onClick={() => onDuplicatePlan(plan)}
            className="h-7 px-2 rounded-lg text-[11px] font-semibold border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 transition-all cursor-pointer flex items-center gap-1"
            title="Duplicate this plan"
          >
            <Copy className="w-3 h-3 text-slate-500" />
            <span className="hidden sm:inline">Duplicate</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenEditForm(plan)}
            className="h-7 px-2.5 rounded-lg text-[11px] font-bold bg-[#796AEF]/10 hover:bg-[#796AEF]/20 text-[#796AEF] transition-all cursor-pointer flex items-center gap-1"
            title="Edit plan name, description, validity, pricing"
          >
            <Edit2 className="w-3 h-3" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            onClick={() => onRequestDelete(plan)}
            disabled={totalPlans <= 1}
            className={`h-7 w-7 rounded-lg text-[11px] font-bold border flex items-center justify-center transition-all ${
              totalPlans <= 1
                ? "border-slate-200 text-slate-300 cursor-not-allowed"
                : "border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
            }`}
            title={totalPlans <= 1 ? "At least one plan required" : "Delete plan"}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tagline / Description Display */}
      {plan.tagline && (
        <div className="flex items-start gap-1.5 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
          <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
          <span className="leading-relaxed">{plan.tagline}</span>
        </div>
      )}

      {/* Key Metrics / Snapshot Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-0.5">
            Offer Price
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-base font-black text-slate-900">₹{plan.priceINR}</span>
            {plan.originalPriceINR > plan.priceINR && (
              <span className="text-[11px] text-slate-400 line-through">
                ₹{plan.originalPriceINR}
              </span>
            )}
          </div>
        </div>

        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-0.5">
            Validity Duration
          </span>
          <span className="text-sm font-bold text-slate-900 block">
            {plan.durationMonths} {plan.durationMonths === 1 ? "Month" : "Months"}
          </span>
          <span className="text-[10px] text-slate-500 font-medium">({plan.durationLabel})</span>
        </div>

        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-0.5">
            Student Discount
          </span>
          <span className="text-sm font-extrabold text-emerald-600 block">
            {plan.discountPercent}% OFF
          </span>
          <span className="text-[10px] text-emerald-700/80 font-medium">
            Save ₹{Math.max(0, (plan.originalPriceINR || 0) - plan.priceINR)}
          </span>
        </div>

        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-0.5">
            Monthly Equiv.
          </span>
          <span className="text-sm font-bold text-slate-900 block">
            ₹{Math.round(plan.priceINR / (plan.durationMonths || 1))}/mo
          </span>
          <span className="text-[10px] text-slate-400 font-medium">Effective cost</span>
        </div>
      </div>

      {/* Feature Chips */}
      {plan.features && plan.features.length > 0 && (
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Student Features ({plan.features.length})
          </span>
          <div className="flex flex-wrap gap-1">
            {plan.features.slice(0, 3).map((feat, fi) => (
              <span
                key={fi}
                className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[10px] font-medium truncate max-w-xs"
              >
                ✓ {feat}
              </span>
            ))}
            {plan.features.length > 3 && (
              <span className="px-2 py-0.5 bg-indigo-50 text-[#796AEF] rounded-md text-[10px] font-bold">
                +{plan.features.length - 3} more perks
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
