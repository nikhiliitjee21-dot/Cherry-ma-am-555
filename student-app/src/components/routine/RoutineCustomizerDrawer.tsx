import React from "react";
import { Sliders, Sparkles } from "lucide-react";
import { RoutineProfile } from "./types";

export interface RoutineCustomizerDrawerProps {
  profile: RoutineProfile;
  schoolHours: string;
  setSchoolHours: (v: string) => void;
  targetFocusSubject: string;
  setTargetFocusSubject: (v: string) => void;
  dailyFocusGoalHrs: number;
  setDailyFocusGoalHrs: (v: number) => void;
  onSelectProfile: (p: RoutineProfile) => void;
  onResetToDefault: () => void;
  onApplyRecalculation: () => void;
  onClose: () => void;
}

const PROFILES: Array<{ key: RoutineProfile; label: string; desc: string }> = [
  { key: "school_day", label: "🏫 School Day", desc: "Balanced evening study" },
  { key: "exam_sprint", label: "⚡ Exam Sprint", desc: "3h mocks & PYQ drills" },
  { key: "weekend_deep", label: "☕ Weekend Deep", desc: "Extended self-paced work" },
  { key: "night_owl", label: "🌙 Night Owl", desc: "Late evening focus" },
];

export const RoutineCustomizerDrawer: React.FC<RoutineCustomizerDrawerProps> = ({
  profile,
  schoolHours,
  setSchoolHours,
  targetFocusSubject,
  setTargetFocusSubject,
  dailyFocusGoalHrs,
  setDailyFocusGoalHrs,
  onSelectProfile,
  onResetToDefault,
  onApplyRecalculation,
  onClose,
}) => {
  return (
    <div className="bg-white border border-indigo-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-4 overflow-hidden text-left">
      <div className="flex items-center justify-between">
        <h5 className="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#796AEF]" />
          Customize Daily Schedule Parameters
        </h5>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
        >
          Close ✕
        </button>
      </div>

      {/* Profile Presets */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
          Select Schedule Preset:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PROFILES.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectProfile(item.key)}
              className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer shadow-2xs ${
                profile === item.key
                  ? "bg-indigo-50 border-[#796AEF] text-indigo-950 font-bold ring-2 ring-indigo-200"
                  : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
              }`}
            >
              <div className="text-xs font-bold">{item.label}</div>
              <div className="text-[10.5px] sm:text-[11px] text-slate-500 mt-0.5">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Fine-Tuning Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
        <div className="space-y-1">
          <label className="text-[11.5px] font-bold text-slate-600">
            School / Tuition Hours:
          </label>
          <input
            type="text"
            value={schoolHours}
            onChange={(e) => setSchoolHours(e.target.value)}
            placeholder="e.g. 08:00 AM - 02:30 PM"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#796AEF]"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[11.5px] font-bold text-slate-600">
            Target Priority Subject:
          </label>
          <input
            type="text"
            value={targetFocusSubject}
            onChange={(e) => setTargetFocusSubject(e.target.value)}
            placeholder="e.g. Mathematics"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#796AEF]"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[11.5px] font-bold text-slate-600">
            Daily Self-Study Goal:
          </label>
          <select
            value={dailyFocusGoalHrs}
            onChange={(e) => setDailyFocusGoalHrs(Number(e.target.value))}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#796AEF]"
          >
            <option value={2}>2 Hours (Light Revision)</option>
            <option value={3}>3 Hours (Recommended)</option>
            <option value={4}>4 Hours (High Yield)</option>
            <option value={5}>5+ Hours (Exam Sprint)</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onResetToDefault}
          className="text-xs font-bold text-slate-500 hover:text-slate-700 cursor-pointer"
        >
          Reset to Default
        </button>

        <button
          type="button"
          onClick={onApplyRecalculation}
          className="bg-[#796AEF] hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs transition-all cursor-pointer active:scale-95 flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Apply & Recalculate Routine</span>
        </button>
      </div>
    </div>
  );
};
