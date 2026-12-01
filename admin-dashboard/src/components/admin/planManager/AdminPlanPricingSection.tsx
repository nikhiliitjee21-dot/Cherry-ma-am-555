import React from "react";
import { IndianRupee } from "lucide-react";
import { PlanFormData } from "./types";

interface AdminPlanPricingSectionProps {
  formData: PlanFormData;
  setFormData: React.Dispatch<React.SetStateAction<PlanFormData>>;
}

export const AdminPlanPricingSection: React.FC<AdminPlanPricingSectionProps> = ({
  formData,
  setFormData,
}) => {
  const discountPercent =
    formData.originalPriceINR > formData.priceINR
      ? Math.round(
          ((formData.originalPriceINR - formData.priceINR) /
            formData.originalPriceINR) *
            100
        )
      : 0;

  return (
    <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
          <IndianRupee className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>Pricing &amp; Amount (मूल्य) *</span>
        </span>
        {discountPercent > 0 && (
          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-md">
            {discountPercent}% DISCOUNT
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="text-[10px] font-semibold text-slate-500 block mb-1">
            Student Offer Price (₹) *
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
              ₹
            </span>
            <input
              type="number"
              min={0}
              required
              value={formData.priceINR}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  priceINR: Math.max(0, parseInt(e.target.value) || 0),
                }))
              }
              className="w-full text-sm font-black pl-7 pr-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#796AEF] text-slate-900"
            />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-semibold text-slate-500 block mb-1">
            Original MRP (₹)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
              ₹
            </span>
            <input
              type="number"
              min={0}
              value={formData.originalPriceINR}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  originalPriceINR: Math.max(0, parseInt(e.target.value) || 0),
                }))
              }
              className="w-full text-sm pl-7 pr-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#796AEF] text-slate-500 line-through"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
