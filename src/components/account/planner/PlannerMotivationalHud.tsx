/**
 * PlannerMotivationalHud.tsx
 * Motivational HUD showing weekly study completion meter, active streak, and XP rewards.
 * Strict Mobile-First Touch Ergonomics (< 120 LOC).
 */
import React from "react";
import { Flame, Trophy, CheckCircle2, ArrowRight } from "lucide-react";
import { PlannerWeeklyStats } from "./plannerUtils";

interface PlannerMotivationalHudProps {
  stats: PlannerWeeklyStats;
  isEnglish?: boolean;
  onJumpToToday: () => void;
  isViewingToday: boolean;
}

export const PlannerMotivationalHud: React.FC<PlannerMotivationalHudProps> = ({
  stats,
  isEnglish = false,
  onJumpToToday,
  isViewingToday,
}) => {
  return (
    <div className="bg-gradient-to-br from-white via-indigo-50/20 to-slate-50 border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
      {/* Top Quick Stats Strip */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {/* Metric 1: Weekly Progress */}
        <div className="bg-white border border-slate-100 rounded-xl p-2.5 sm:p-3 shadow-2xs text-left">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#796AEF]" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              {isEnglish ? "Weekly Pace" : "सप्ताहिक गति"}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-base sm:text-xl font-extrabold text-slate-900 font-mono">
              {stats.percent}%
            </span>
            <span className="text-[10px] text-slate-600 font-medium font-mono">
              ({stats.completedCount}/{stats.totalTasks})
            </span>
          </div>
        </div>

        {/* Metric 2: Active Streak */}
        <div className="bg-white border border-slate-100 rounded-xl p-2.5 sm:p-3 shadow-2xs text-left">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              {isEnglish ? "Streak" : "कंसिस्टेंसी"}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-base sm:text-xl font-extrabold text-slate-900 font-mono">
              {stats.streakDays}
            </span>
            <span className="text-[10px] text-amber-600 font-bold">
              {isEnglish ? "Days 🔥" : "दिन 🔥"}
            </span>
          </div>
        </div>

        {/* Metric 3: XP Rewards */}
        <div className="bg-white border border-slate-100 rounded-xl p-2.5 sm:p-3 shadow-2xs text-left">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              {isEnglish ? "XP Points" : "स्टडी XP"}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-base sm:text-xl font-extrabold text-[#796AEF] font-mono">
              +{stats.earnedXp}
            </span>
            <span className="text-[10px] text-emerald-600 font-bold">XP</span>
          </div>
        </div>
      </div>

      {/* Progress Bar & Jump To Today Action */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-600 font-medium">
            {isEnglish
              ? `Today's Target: ${stats.todayCompletedCount} of ${stats.todayTotalCount} completed`
              : `आज का लक्ष्य: ${stats.todayCompletedCount}/${stats.todayTotalCount} कार्य पूर्ण`}
          </span>
          {!isViewingToday && (
            <button
              type="button"
              onClick={onJumpToToday}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#796AEF] hover:text-[#6456d9] active:scale-95 transition-all cursor-pointer py-1 px-2 rounded-lg hover:bg-indigo-50"
            >
              <span>{isEnglish ? "Jump to Today" : "आज के टास्क देखें"}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Animated Visual Progress Track */}
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-200/50">
          <div
            className="bg-gradient-to-r from-[#796AEF] via-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${Math.max(stats.percent, 5)}%` }}
          />
        </div>
      </div>
    </div>
  );
};
