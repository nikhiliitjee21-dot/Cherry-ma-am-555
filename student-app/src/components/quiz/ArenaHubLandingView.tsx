/**
 * ArenaHubLandingView.tsx
 * Ultra-clean, modern and premium Command Center for Battle Arena.
 * Cohesive Bento Card architecture with unified #796AEF brand palette and zero-pill discipline.
 * Mobile-first native UI, strict < 200 LOC.
 */
import React from "react";
import {
  Trophy,
  ArrowRight,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { BattleHeroCard } from "./BattleHeroCard";

export interface ArenaHubLandingViewProps {
  onSelectMode: (mode: "solo-setup" | "battle" | "leaderboard") => void;
  currentSubject?: string;
  grade?: string;
}

export const ArenaHubLandingView: React.FC<ArenaHubLandingViewProps> = ({
  onSelectMode,
  currentSubject = "Science",
  grade = "Class 10",
}) => {
  return (
    <div className="space-y-4 py-1 animate-fade-in text-left select-none max-w-md mx-auto">
      {/* Mode Selector Header Title */}
      <div className="px-1 flex items-center justify-between">
        <h3 className="text-base font-black text-slate-900 tracking-tight">
          Choose Your Arena Mode
        </h3>
        <span className="text-xs font-bold text-[#796AEF] bg-[#796AEF]/10 border border-[#796AEF]/20 px-3 py-1 rounded-full shrink-0">
          {grade}
        </span>
      </div>

      {/* 3. Hero Bento Card: Battle Arena (VIP Top Showcase) */}
      <BattleHeroCard onSelect={() => onSelectMode("battle")} />

      {/* 4. 2-Column Bento Grid Workspaces (My Hub & STEM Lab Matched) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5 pb-24 sm:pb-20">
        {/* Card 1: Solo Practice (Adaptive AI Test) */}
        <div
          onClick={() => onSelectMode("solo-setup")}
          className="group relative bg-white border border-slate-200/90 hover:border-[#796AEF]/40 rounded-3xl p-4 sm:p-4.5 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer active:scale-[0.97] min-h-[160px] overflow-hidden"
        >
          {/* Top Row: Squircle Icon + Circular Action Arrow */}
          <div className="flex items-center justify-between gap-2">
            <div className="w-11 h-11 rounded-2xl bg-[#796AEF]/10 border border-[#796AEF]/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5 text-[#796AEF]" />
            </div>

            <div className="w-9.5 h-9.5 rounded-full bg-[#796AEF] hover:bg-[#6857DE] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* Bottom Content: Bold Title + Activity Subtitle */}
          <div className="mt-3.5 space-y-1">
            <div className="flex items-center gap-1.5">
              <h4 className="text-sm sm:text-[14.5px] font-black text-slate-900 tracking-tight leading-snug group-hover:text-[#796AEF] transition-colors line-clamp-1">
                Solo Practice
              </h4>
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            </div>
            <p className="text-[11px] font-medium text-slate-500 leading-tight line-clamp-2">
              Adaptive AI · {currentSubject}
            </p>
          </div>
        </div>

        {/* Card 2: Hall of Fame & Leaderboard */}
        <div
          onClick={() => onSelectMode("leaderboard")}
          className="group relative bg-white border border-slate-200/90 hover:border-amber-300 rounded-3xl p-4 sm:p-4.5 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer active:scale-[0.97] min-h-[160px] overflow-hidden"
        >
          {/* Top Row: Squircle Icon + Circular Action Arrow */}
          <div className="flex items-center justify-between gap-2">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-100/90 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Trophy className="w-5 h-5 text-amber-600" />
            </div>

            <div className="w-9.5 h-9.5 rounded-full bg-[#B45309] hover:bg-[#9A3412] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* Bottom Content: Bold Title + Activity Subtitle */}
          <div className="mt-3.5 space-y-1">
            <h4 className="text-sm sm:text-[14.5px] font-black text-slate-900 tracking-tight leading-snug group-hover:text-amber-800 transition-colors line-clamp-1">
              Hall of Fame
            </h4>
            <p className="text-[11px] font-medium text-slate-500 leading-tight line-clamp-2">
              Rankings & XP Badges
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArenaHubLandingView;
