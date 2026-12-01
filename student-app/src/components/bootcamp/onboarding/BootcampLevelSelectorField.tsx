/**
 * BootcampLevelSelectorField.tsx
 * Ultra-Clean Minimalist 3-Level Target Selector for Student Intake Form.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Focuses on zero fluff, maximum vertical space savings, and instant clarity.
 */
import React from "react";
import { CheckCircle2 } from "lucide-react";
import { BootcampStudentLevel } from "../../../types/bootcampTypes";

interface BootcampLevelSelectorFieldProps {
  selectedLevel: BootcampStudentLevel;
  onSelectLevel: (lvl: BootcampStudentLevel) => void;
}

interface LevelOption {
  id: BootcampStudentLevel;
  icon: string;
  title: string;
  badge?: string;
  badgeStyle?: string;
  targetMarks: string;
  summary: string;
  activeBorder: string;
  activeBg: string;
}

const LEVEL_OPTIONS: LevelOption[] = [
  {
    id: "foundation",
    icon: "🥉",
    title: "Basic",
    badge: "Passing",
    badgeStyle: "bg-purple-100 text-purple-800",
    targetMarks: "50-60 M",
    summary: "NCERT Core Theorems & Direct Formulas",
    activeBorder: "border-purple-400",
    activeBg: "bg-purple-50/70",
  },
  {
    id: "booster",
    icon: "🥈",
    title: "Standard",
    badge: "⭐ Recommended",
    badgeStyle: "bg-[#796AEF] text-white",
    targetMarks: "70+ Marks",
    summary: "30 Mother Blueprints & Speed Drills",
    activeBorder: "border-[#796AEF]",
    activeBg: "bg-[#796AEF]/10",
  },
  {
    id: "pro",
    icon: "🥇",
    title: "Topper",
    badge: "Centum",
    badgeStyle: "bg-emerald-100 text-emerald-900",
    targetMarks: "80/80",
    summary: "Case Studies & Zero-Leakage Mastery",
    activeBorder: "border-emerald-500",
    activeBg: "bg-emerald-50/70",
  },
];

export const BootcampLevelSelectorField: React.FC<BootcampLevelSelectorFieldProps> = ({
  selectedLevel,
  onSelectLevel,
}) => {
  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-2xs space-y-2.5 text-left">
      {/* 1. Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-5 h-5 rounded-md bg-[#796AEF] text-white flex items-center justify-center text-[10px] font-black shrink-0">
            2
          </span>
          <h3 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight truncate">
            Target Goal & Preparation Level
          </h3>
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider shrink-0">
          Select One
        </span>
      </div>

      {/* 2. Three Ultra-Clean Compact Cards */}
      <div className="space-y-2">
        {LEVEL_OPTIONS.map((lvl) => {
          const isSelected = selectedLevel === lvl.id;
          return (
            <div
              key={lvl.id}
              onClick={() => onSelectLevel(lvl.id)}
              className={`p-2.5 sm:p-3 rounded-2xl border-2 transition-all cursor-pointer select-none active:scale-[0.99] flex items-center justify-between gap-2.5 ${
                isSelected
                  ? `${lvl.activeBorder} ${lvl.activeBg} shadow-2xs ring-1 ring-[#796AEF]/20`
                  : "border-slate-200/80 bg-slate-50/60 hover:bg-slate-100/70"
              }`}
            >
              {/* Left: Icon + Title + Micro-Badge + 1-Line Summary */}
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xl sm:text-2xl shrink-0">{lvl.icon}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`text-xs sm:text-sm font-black tracking-tight ${
                        isSelected ? "text-slate-950" : "text-slate-800"
                      }`}
                    >
                      {lvl.title}
                    </span>
                    {lvl.badge && (
                      <span
                        className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${lvl.badgeStyle}`}
                      >
                        {lvl.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[10.5px] font-semibold text-slate-500 truncate mt-0.5">
                    {lvl.summary}
                  </p>
                </div>
              </div>

              {/* Right: Target Marks + Radio Indicator */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs sm:text-sm font-black text-[#5545D6]">
                  {lvl.targetMarks}
                </span>

                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0">
                  {isSelected ? (
                    <div className="w-5 h-5 rounded-full bg-[#796AEF] text-white flex items-center justify-center shadow-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 bg-white" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BootcampLevelSelectorField;
