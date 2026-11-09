/**
 * LabHubLandingView.tsx
 * Ultra-clean, modern and premium Command Center for STEM Virtual Lab.
 * Cohesive Bento Card architecture adhering to #796AEF Brand Palette and Zero-Pill discipline.
 * Mobile-first native UI, strict < 200 LOC.
 */
import React from "react";
import {
  FlaskConical,
  Calculator,
  ArrowRight,
} from "lucide-react";
import { LabHubLandingViewProps } from "./labHubTypes";
import { LabHeroSimCard } from "./LabHeroSimCard";

export const LabHubLandingView: React.FC<LabHubLandingViewProps> = ({
  onSelectMode,
  studentGrade = "Class 10",
  studentSubject = "Science",
  readyCount = 24,
  customSimCount = 0,
}) => {
  return (
    <div className="space-y-4 py-1 animate-fade-in text-left select-none max-w-md mx-auto">
      {/* Mode Selector Header Title */}
      <div className="px-1 flex items-center justify-between">
        <h3 className="text-base font-black text-slate-900 tracking-tight">
          Choose Your STEM Lab Mode
        </h3>
        <span className="text-xs font-bold text-[#5540E8] bg-[#EEF0FE] border border-indigo-100/80 px-3 py-1 rounded-full shrink-0">
          {studentGrade}
        </span>
      </div>

      {/* 3. Hero Bento Card: AI Sim Studio (VIP Top Showcase) */}
      <LabHeroSimCard
        onSelect={() => onSelectMode("custom_ai")}
        customSimCount={customSimCount}
      />

      {/* 4. 2-Column Bento Grid Workspaces (My Hub Matched) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
        {/* Card 1: Ready Experiments (Curated Interactive Labs) */}
        <div
          onClick={() => onSelectMode("ready")}
          className="group relative bg-white border border-slate-200/90 hover:border-emerald-300 rounded-3xl p-4 sm:p-4.5 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer active:scale-[0.97] min-h-[160px] overflow-hidden"
        >
          {/* Top Row: Squircle Icon + Circular Action Arrow */}
          <div className="flex items-center justify-between gap-2">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100/90 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <FlaskConical className="w-5 h-5 text-emerald-600" />
            </div>

            <div className="w-9.5 h-9.5 rounded-full bg-[#067A5B] hover:bg-[#056E52] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* Bottom Content: Bold Title + Subtitle */}
          <div className="mt-3.5 space-y-1">
            <h4 className="text-sm sm:text-[14.5px] font-black text-slate-900 tracking-tight leading-snug group-hover:text-emerald-700 transition-colors line-clamp-2">
              Ready Experiments
            </h4>
            <p className="text-[11px] font-medium text-slate-500 leading-tight line-clamp-2">
              {readyCount}+ Verified Labs · 60 FPS
            </p>
          </div>
        </div>

        {/* Card 2: AI Numerical Visualiser (Textbook Solver) */}
        <div
          onClick={() => onSelectMode("visualiser")}
          className="group relative bg-white border border-slate-200/90 hover:border-amber-300 rounded-3xl p-4 sm:p-4.5 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer active:scale-[0.97] min-h-[160px] overflow-hidden"
        >
          {/* Top Row: Squircle Icon + Circular Action Arrow */}
          <div className="flex items-center justify-between gap-2">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-100/90 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Calculator className="w-5 h-5 text-amber-700" />
            </div>

            <div className="w-9.5 h-9.5 rounded-full bg-[#B45309] hover:bg-[#9A3412] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* Bottom Content: Bold Title + Subtitle */}
          <div className="mt-3.5 space-y-1">
            <h4 className="text-sm sm:text-[14.5px] font-black text-slate-900 tracking-tight leading-snug group-hover:text-amber-800 transition-colors line-clamp-2">
              AI Visualiser
            </h4>
            <p className="text-[11px] font-medium text-slate-500 leading-tight line-clamp-2">
              NCERT & JEE · Step Derivation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabHubLandingView;
