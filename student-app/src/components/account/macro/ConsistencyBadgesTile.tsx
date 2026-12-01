/**
 * ConsistencyBadgesTile.tsx
 * Consistency, Milestone & Badges Progress tile with circular Stamina gauge and sync counters.
 */
import React from "react";

interface ConsistencyBadgesTileProps {
  dashboardStats: any;
  pastSessions?: any[];
  snapshots?: any[];
  quizAttempts?: any[];
  masteredCards?: Record<string, boolean>;
}

export const ConsistencyBadgesTile: React.FC<ConsistencyBadgesTileProps> = ({
  dashboardStats,
  pastSessions = [],
  snapshots = [],
  quizAttempts = [],
  masteredCards = {}
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-5 shadow-xs flex flex-col justify-between space-y-3.5 text-left">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-base">🏆</span>
            <div>
              <h4 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight font-sans">
                Consistency Milestone
              </h4>
              <p className="text-[10px] text-slate-400 font-medium">Socratic Stamina Tracking</p>
            </div>
          </div>
          <span className="text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/80 px-2 py-0.5 rounded-full shrink-0">
            Target: Scholar
          </span>
        </div>

        {/* Dynamic Stamina Gauge Details (Clean & Less Text) */}
        <div className="flex items-center gap-3.5 bg-slate-50/80 border border-slate-200/80 rounded-2xl p-3 shadow-2xs">
          <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="28"
                cy="28"
                r="24"
                className="stroke-slate-200/70"
                strokeWidth="4"
                fill="transparent"
              />
              <circle
                cx="28"
                cy="28"
                r="24"
                className="stroke-[#796AEF] transition-all duration-500"
                strokeWidth="4"
                fill="transparent"
                strokeDasharray="150.8"
                strokeDashoffset={
                  150.8 -
                  (150.8 * dashboardStats.socraticStamina) / 100
                }
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-xs font-black text-slate-900 font-mono">
              {dashboardStats.socraticStamina}%
            </span>
          </div>
          <div className="space-y-0.5 min-w-0">
            <span className="text-xs font-bold text-slate-900 block truncate">
              Socratic Stamina
            </span>
            <p className="text-[10.5px] text-slate-400 font-medium leading-tight">
              Classroom attendance & quiz consistency
            </p>
          </div>
        </div>

        {/* Classroom Real-time 4-Stat Strip */}
        <div className="grid grid-cols-2 gap-2 pt-0.5">
          <div className="bg-white border border-slate-200/80 rounded-xl p-2 text-center shadow-2xs">
            <span className="text-sm font-black text-slate-900 font-mono block">
              {pastSessions?.length || 0}
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              Classes
            </span>
          </div>
          <div className="bg-white border border-slate-200/80 rounded-xl p-2 text-center shadow-2xs">
            <span className="text-sm font-black text-slate-900 font-mono block">
              {snapshots?.length || 0}
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              Notes
            </span>
          </div>
          <div className="bg-white border border-slate-200/80 rounded-xl p-2 text-center shadow-2xs">
            <span className="text-sm font-black text-slate-900 font-mono block">
              {quizAttempts?.length || 0}
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              Quizzes
            </span>
          </div>
          <div className="bg-white border border-slate-200/80 rounded-xl p-2 text-center shadow-2xs">
            <span className="text-sm font-black text-slate-900 font-mono block">
              {
                Object.keys(masteredCards).filter(
                  (k) => masteredCards[k],
                ).length
              }
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              Mastered
            </span>
          </div>
        </div>
      </div>

      {/* Unlocked Badges Row */}
      <div className="pt-2.5 border-t border-slate-100 space-y-1.5">
        <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">
          Earned Badges
        </span>
        <div className="flex gap-1.5 flex-wrap">
          {pastSessions?.length > 0 && (
            <span
              className="bg-emerald-50 text-emerald-700 border border-emerald-200/80 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
              title="Attended live sessions with Cherry Ma'am"
            >
              🌿 Pioneer
            </span>
          )}
          {snapshots?.length > 0 && (
            <span
              className="bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/20 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
              title="Saved chalkboard whiteboard equations"
            >
              📸 Archivist
            </span>
          )}
          {quizAttempts?.length > 0 && (
            <span
              className="bg-amber-50 text-amber-700 border border-amber-200/80 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
              title="Completed practice quizzes"
            >
              📝 Conqueror
            </span>
          )}
          {!pastSessions?.length && !snapshots?.length && !quizAttempts?.length && (
            <span className="text-[10.5px] text-slate-400 font-medium italic">
              Take a session to unlock badges
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
