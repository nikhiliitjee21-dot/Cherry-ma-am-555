import React from "react";
import { Edit2, Plus, X, Star, Eye, Check } from "lucide-react";
import { PlanFormData } from "./types";
import { AdminPlanDurationSection } from "./AdminPlanDurationSection";
import { AdminPlanPricingSection } from "./AdminPlanPricingSection";
import { AdminPlanFeaturesSection } from "./AdminPlanFeaturesSection";

interface AdminPlanFormModalProps {
  editingPlanId: string | null;
  formData: PlanFormData;
  setFormData: React.Dispatch<React.SetStateAction<PlanFormData>>;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const AdminPlanFormModal: React.FC<AdminPlanFormModalProps> = ({
  editingPlanId,
  formData,
  setFormData,
  onClose,
  onSubmit,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#796AEF] flex items-center justify-center text-white shadow-md">
              {editingPlanId ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                {editingPlanId ? "Edit Subscription Plan" : "Create New Subscription Plan"}
              </h3>
              <p className="text-[11px] text-indigo-200">
                Set Plan Name, Description, Duration in Months &amp; Pricing
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
            title="Close form"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={onSubmit} className="p-5 overflow-y-auto space-y-4 flex-1">
          {/* 1. Plan Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
              <span>Plan Name (योजना का नाम) *</span>
              <span className="text-[10px] text-slate-400 font-normal">
                e.g. 6 Months Special Pass, Monthly Pro
              </span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g. 6 Months Special Pass"
              className="w-full text-sm font-semibold px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#796AEF] focus:bg-white text-slate-900 transition-all"
            />
          </div>

          {/* 2. Description / Tagline */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
              <span>Description / Tagline (विवरण / ऑफर संदेश)</span>
              <span className="text-[10px] text-slate-400 font-normal">
                Displayed directly under the plan name
              </span>
            </label>
            <textarea
              rows={2}
              value={formData.tagline}
              onChange={(e) => setFormData((prev) => ({ ...prev, tagline: e.target.value }))}
              placeholder="e.g. Complete Syllabus Coverage + 1-on-1 AI Doubt Solver for Class 6-12"
              className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#796AEF] focus:bg-white text-slate-800 transition-all resize-none"
            />
          </div>

          {/* 3. Duration & Validity (Months) */}
          <AdminPlanDurationSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* 4. Pricing (Amount in ₹) */}
          <AdminPlanPricingSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* 5. Popular Badge Toggle */}
          <div className="p-3 bg-amber-50/60 border border-amber-200/80 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <div>
                <span className="text-xs font-bold text-slate-800 block">
                  Mark as Most Popular / Recommended
                </span>
                <span className="text-[10px] text-slate-500">
                  Highlights this plan with a golden badge for students during onboarding
                </span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={formData.popular}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, popular: e.target.checked }))
              }
              className="w-4 h-4 rounded text-[#796AEF] focus:ring-[#796AEF] cursor-pointer"
            />
          </div>

          {/* 6. Included Student Features List */}
          <AdminPlanFeaturesSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* Live Student Card Preview */}
          <div className="p-3.5 bg-indigo-50/70 border border-indigo-100 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-1 text-[#796AEF] text-xs font-bold">
              <Eye className="w-3.5 h-3.5" />
              <span>Student Registration Preview</span>
            </div>
            <div className="bg-white rounded-xl p-3 border border-indigo-100/80 shadow-xs flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-slate-900">
                    {formData.name || "Untitled Plan"}
                  </span>
                  {formData.popular && (
                    <span className="px-1.5 py-0.2 bg-amber-100 text-amber-800 text-[9px] font-bold rounded">
                      POPULAR
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-slate-500 block truncate max-w-xs">
                  {formData.tagline || `${formData.durationMonths} Months access`}
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-black text-[#796AEF]">₹{formData.priceINR}</span>
                <span className="text-[10px] text-slate-400 block">
                  for {formData.durationLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-xs transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 px-6 rounded-xl bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{editingPlanId ? "Update Plan" : "Create Plan"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
