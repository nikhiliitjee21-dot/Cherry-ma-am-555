import React, { useState } from "react";
import { X } from "lucide-react";
import { PlanFormData } from "./types";

interface AdminPlanFeaturesSectionProps {
  formData: PlanFormData;
  setFormData: React.Dispatch<React.SetStateAction<PlanFormData>>;
}

export const AdminPlanFeaturesSection: React.FC<AdminPlanFeaturesSectionProps> = ({
  formData,
  setFormData,
}) => {
  const [featureInput, setFeatureInput] = useState("");

  const handleAddFeature = () => {
    const trimmed = featureInput.trim();
    if (!trimmed) return;
    if (formData.features.includes(trimmed)) return;
    setFormData((prev) => ({ ...prev, features: [...prev.features, trimmed] }));
    setFeatureInput("");
  };

  const handleRemoveFeature = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
        <span>Student Perks &amp; Features ({formData.features.length})</span>
        <span className="text-[10px] text-slate-400 font-normal">Shown as checkmarks</span>
      </label>

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={featureInput}
          onChange={(e) => setFeatureInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAddFeature();
            }
          }}
          placeholder="Type a feature and press Enter or Add"
          className="flex-1 text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#796AEF] focus:bg-white text-slate-800"
        />
        <button
          type="button"
          onClick={handleAddFeature}
          className="h-8 px-3 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs transition-colors cursor-pointer"
        >
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-1">
        {formData.features.map((feat, idx) => (
          <span
            key={idx}
            className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1.5 border border-slate-200/60"
          >
            <span>✓ {feat}</span>
            <button
              type="button"
              onClick={() => handleRemoveFeature(idx)}
              className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};
