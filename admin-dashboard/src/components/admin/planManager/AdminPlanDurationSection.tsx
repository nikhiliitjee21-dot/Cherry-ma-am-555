import React from "react";
import { Calendar } from "lucide-react";
import { PlanFormData } from "./types";

interface AdminPlanDurationSectionProps {
  formData: PlanFormData;
  setFormData: React.Dispatch<React.SetStateAction<PlanFormData>>;
}

export const AdminPlanDurationSection: React.FC<AdminPlanDurationSectionProps> = ({
  formData,
  setFormData,
}) => {
  const handleSelectDurationPreset = (months: number) => {
    const label =
      months === 1
        ? "1 Month"
        : months === 12
        ? "1 Year (12 Months)"
        : `${months} Months`;
    setFormData((prev) => ({
      ...prev,
      durationMonths: months,
      durationLabel: label,
    }));
  };

  return (
    <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>Duration &amp; Validity (अवधि) *</span>
        </span>
        <span className="text-[11px] font-bold text-[#796AEF]">
          {formData.durationMonths} {formData.durationMonths === 1 ? "Month" : "Months"} Access
        </span>
      </div>

      {/* Quick Presets */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {[1, 3, 6, 12, 24].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => handleSelectDurationPreset(m)}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              formData.durationMonths === m
                ? "bg-[#796AEF] text-white shadow-xs"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
            }`}
          >
            {m === 1 ? "1 Month" : m === 12 ? "1 Year (12 Mo)" : `${m} Mo`}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <div>
          <label className="text-[10px] font-semibold text-slate-500 block mb-1">
            Months Count (संख्या)
          </label>
          <input
            type="number"
            min={1}
            max={60}
            required
            value={formData.durationMonths}
            onChange={(e) => {
              const m = Math.max(1, parseInt(e.target.value) || 1);
              setFormData((prev) => ({
                ...prev,
                durationMonths: m,
                durationLabel: m === 1 ? "1 Month" : `${m} Months`,
              }));
            }}
            className="w-full text-xs font-bold px-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#796AEF] text-slate-900"
          />
        </div>

        <div>
          <label className="text-[10px] font-semibold text-slate-500 block mb-1">
            Custom Duration Label
          </label>
          <input
            type="text"
            value={formData.durationLabel}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, durationLabel: e.target.value }))
            }
            placeholder="e.g. 6 Months"
            className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#796AEF] text-slate-800"
          />
        </div>
      </div>
    </div>
  );
};
