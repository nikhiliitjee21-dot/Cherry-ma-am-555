import React, { useState } from "react";
import { Flame, Trophy, CheckCircle2, ArrowRight, RotateCcw, CalendarDays, AlertCircle } from "lucide-react";
import { PlannerWeeklyStats } from "./plannerUtils";

interface PlannerMotivationalHudProps {
  stats: PlannerWeeklyStats;
  isEnglish?: boolean;
  onJumpToToday: () => void;
  isViewingToday: boolean;
  weekDateRange?: string;
  onResetWeek?: () => void;
  isNewWeekDetected?: boolean;
  subject?: string;
}

export const PlannerMotivationalHud: React.FC<PlannerMotivationalHudProps> = ({
  stats,
  isEnglish = false,
  onJumpToToday,
  isViewingToday,
  weekDateRange,
  onResetWeek,
  isNewWeekDetected = false,
  subject = "Mathematics",
}) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const handleConfirmReset = () => {
    setShowConfirmReset(false);
    if (onResetWeek) onResetWeek();
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3.5 text-left">
      {/* 0. Weekly Cycle Meta Header Strip */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-1.5 text-slate-600 font-sans text-xs min-w-0">
          <CalendarDays className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span className="font-bold text-slate-800 text-[11px] sm:text-xs truncate">
            {weekDateRange || (isEnglish ? "Current Study Week" : "सप्ताहिक सत्र")}
          </span>
        </div>

        {onResetWeek && (
          <button
            type="button"
            onClick={() => setShowConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[34px] text-[10.5px] sm:text-[11px] font-bold text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 active:scale-95 rounded-xl border border-slate-200/80 transition-all cursor-pointer shadow-2xs shrink-0 select-none"
            title={isEnglish ? "Reset checklist for a new week" : "नया सप्ताह शुरू करें"}
          >
            <RotateCcw className="w-3 h-3 text-slate-500 hover:text-emerald-700 shrink-0" />
            <span>{isEnglish ? "New Week" : "नया सप्ताह"}</span>
          </button>
        )}
      </div>

      {/* 0.1 New Week Rollover Prompt Banner (if previous week was completed) */}
      {isNewWeekDetected && onResetWeek && (
        <div className="bg-amber-50/90 border border-amber-200/80 rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-left">
          <div className="flex items-start sm:items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs text-amber-900 font-medium leading-snug">
              {isEnglish
                ? "A fresh calendar week has begun! Would you like to clear completed tasks for this week's plan?"
                : "नया सप्ताह शुरू हो चुका है! क्या आप इस हफ़्ते के नए प्लान के लिए चेकलिस्ट रीसेट करना चाहते हैं?"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowConfirmReset(true)}
            className="px-3 py-1.5 min-h-[38px] bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-[11px] font-extrabold shrink-0 shadow-2xs cursor-pointer active:scale-95 transition-all self-start sm:self-auto"
          >
            {isEnglish ? "Start Fresh Week" : "नया सप्ताह शुरू करें"}
          </button>
        </div>
      )}

      {/* 0.2 Safe Confirmation Modal Popover */}
      {showConfirmReset && (
        <div className="bg-white border-2 border-indigo-200 rounded-2xl p-3.5 shadow-md text-left space-y-2.5 animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-slate-900">
                {isEnglish ? `Start New Week for ${subject}?` : `${subject} के लिए नया सप्ताह शुरू करें?`}
              </h5>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {isEnglish
                  ? "This will clear all checked tasks for this subject so you can start a fresh 7-day study cycle."
                  : "यह इस विषय के सभी चेक किए गए टास्क को रीसेट कर देगा ताकि आप नया 7-दिवसीय अभ्यास चक्र शुरू कर सकें।"}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowConfirmReset(false)}
              className="px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              {isEnglish ? "Cancel" : "रद्द करें"}
            </button>
            <button
              type="button"
              onClick={handleConfirmReset}
              className="px-3 py-1.5 min-h-[36px] bg-[#067A5B] hover:bg-[#056E52] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isEnglish ? "Yes, Reset Checklist" : "हाँ, रीसेट करें"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Top Quick Stats Strip: Exact My Hub Bento Style */}
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
        {/* Metric 1: Weekly Pace */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-2.5 sm:p-3 shadow-2xs text-left flex flex-col justify-between min-h-[92px] group hover:bg-white hover:border-emerald-300 transition-all">
          <div className="flex items-center justify-between gap-1">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-50 border border-emerald-100/90 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#067A5B]" />
            </div>
            <span className="text-[9px] font-mono font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-100">
              {stats.completedCount}/{stats.totalTasks}
            </span>
          </div>

          <div className="mt-2 space-y-0.5">
            <div className="text-sm xs:text-base sm:text-lg font-black text-slate-900 font-mono tracking-tight leading-none">
              {stats.percent}%
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 truncate">
              {isEnglish ? "Weekly Pace" : "सप्ताहिक गति"}
            </div>
          </div>
        </div>

        {/* Metric 2: Active Streak */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-2.5 sm:p-3 shadow-2xs text-left flex flex-col justify-between min-h-[92px] group hover:bg-white hover:border-amber-300 transition-all">
          <div className="flex items-center justify-between gap-1">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-50 border border-amber-100/90 text-amber-700 flex items-center justify-center shrink-0">
              <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 fill-amber-500/20" />
            </div>
            <span className="text-[9px] font-black text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-100">
              🔥
            </span>
          </div>

          <div className="mt-2 space-y-0.5">
            <div className="text-sm xs:text-base sm:text-lg font-black text-slate-900 font-mono tracking-tight leading-none">
              {stats.streakDays} <span className="text-[10px] font-bold text-amber-600">{isEnglish ? "Days" : "दिन"}</span>
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 truncate">
              {isEnglish ? "Streak" : "कंसिस्टेंसी"}
            </div>
          </div>
        </div>

        {/* Metric 3: XP Rewards */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-2.5 sm:p-3 shadow-2xs text-left flex flex-col justify-between min-h-[92px] group hover:bg-white hover:border-purple-300 transition-all">
          <div className="flex items-center justify-between gap-1">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-purple-50 border border-purple-100/90 text-[#796AEF] flex items-center justify-center shrink-0">
              <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#796AEF]" />
            </div>
            <span className="text-[9px] font-black text-[#796AEF] bg-purple-50 px-1.5 py-0.5 rounded-md border border-purple-100">
              XP
            </span>
          </div>

          <div className="mt-2 space-y-0.5">
            <div className="text-sm xs:text-base sm:text-lg font-black text-[#067A5B] font-mono tracking-tight leading-none">
              +{stats.earnedXp}
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 truncate">
              {isEnglish ? "Study XP" : "स्टडी XP"}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar & Jump To Today Action */}
      <div className="space-y-1.5 sm:space-y-2 pt-0.5">
        <div className="flex items-center justify-between text-xs gap-2">
          <span className="text-slate-600 font-medium text-[10.5px] sm:text-xs truncate">
            {isEnglish
              ? `Today: ${stats.todayCompletedCount}/${stats.todayTotalCount} completed`
              : `आज: ${stats.todayCompletedCount}/${stats.todayTotalCount} कार्य पूर्ण`}
          </span>
          {!isViewingToday && (
            <button
              type="button"
              onClick={onJumpToToday}
              className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 active:scale-95 transition-all cursor-pointer py-1 px-2.5 rounded-xl shadow-2xs shrink-0 select-none min-h-[30px]"
            >
              <span>{isEnglish ? "Jump to Today" : "आज के टास्क"}</span>
              <ArrowRight className="w-3 h-3 text-emerald-700" />
            </button>
          )}
        </div>

        {/* Animated Visual Progress Track */}
        <div
          role="progressbar"
          aria-valuenow={stats.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={isEnglish ? "Weekly study progress" : "साप्ताहिक अध्ययन प्रगति"}
          className="w-full bg-slate-100 rounded-full h-2 sm:h-2.5 overflow-hidden p-0.5 border border-slate-200/50"
        >
          <div
            className="bg-gradient-to-r from-emerald-600 via-teal-500 to-[#796AEF] h-full rounded-full transition-all duration-700 ease-out"
            style={{ width: `${Math.max(stats.percent, 4)}%` }}
          />
        </div>

        {/* 100% Weekly Milestone Banner */}
        {stats.percent === 100 && (
          <div className="bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-emerald-500/15 border border-emerald-300/80 rounded-xl p-2.5 sm:p-3 flex items-center justify-between gap-2.5 text-left animate-in fade-in duration-300">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#067A5B] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Trophy className="w-3.5 h-3.5 text-emerald-100" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-black text-emerald-950 font-sans tracking-tight">
                    {isEnglish ? "Full Week Mastered! 🏆" : "पूरा सप्ताह मास्टर हुआ! 🏆"}
                  </span>
                  <span className="text-[9px] font-extrabold bg-[#067A5B] text-white px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow-2xs">
                    +{stats.earnedXp} XP
                  </span>
                </div>
                <p className="text-[10.5px] text-emerald-800/90 font-medium font-sans truncate">
                  {isEnglish
                    ? "Incredible! You've accomplished all weekly study goals."
                    : "अद्भुत! आपने इस सप्ताह के सभी अध्ययन लक्ष्यों को पूरा कर लिया है।"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
