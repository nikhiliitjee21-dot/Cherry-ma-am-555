import React from "react";
import { ShieldCheck, Clock } from "lucide-react";
import { SubscriptionPlan } from "../../../utils/subscriptionStore";

interface AdminPlanSelectorSectionProps {
  plans: SubscriptionPlan[];
  selectedPlanId: string;
  setSelectedPlanId: (id: string) => void;
  notes: string;
  setNotes: (notes: string) => void;
}

export const AdminPlanSelectorSection: React.FC<AdminPlanSelectorSectionProps> = ({
  plans,
  selectedPlanId,
  setSelectedPlanId,
  notes,
  setNotes,
}) => {
  return (
    <div className="space-y-3 pt-2 border-t border-slate-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Pre-Activated Pro Plan</span>
        </div>
        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
          100% Free VIP Bypass
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {plans.map((p, idx) => {
          const isSelected = selectedPlanId === p.id;
          return (
            <button
              type="button"
              key={`${p.id || "plan"}_${idx}`}
              onClick={() => setSelectedPlanId(p.id)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer relative ${
                isSelected
                  ? "border-[#796AEF] bg-indigo-50/60 ring-2 ring-indigo-500/20 shadow-xs"
                  : "border-slate-200 bg-slate-50/50 hover:bg-slate-100/70"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">{p.name}</p>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{p.durationMonths} Months Duration</span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-indigo-700">₹{p.priceINR}</span>
                  {p.popular && (
                    <span className="block text-[9px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded mt-0.5">
                      Popular
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Admin Remark / Notes <span className="text-slate-400 font-normal">(Internal Reference)</span>
        </label>
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Direct cash payment / Special merit scholar / Offline coaching student"
          className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all"
        />
      </div>
    </div>
  );
};
