import React from "react";
import { Award, GraduationCap, BookmarkCheck, Trophy } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

export interface AcademicProgressCardProps {
  totalSessionsCount: number;
  allSnapshotsCount: number;
}

export const AcademicProgressCard: React.FC<AcademicProgressCardProps> = ({
  totalSessionsCount,
  allSnapshotsCount,
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-2.5 pt-1 text-left">
      <div className="flex items-center justify-between px-0.5">
        <h3 className="text-xs uppercase font-sans font-bold tracking-wider text-slate-800 flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-[#796AEF]" /> {t("academicProgress") || "Academic Progress"}
        </h3>
        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full">
          Live Sync ⚡
        </span>
      </div>

      {/* Gamified HUD Stats Strip */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-2.5 sm:p-3 shadow-2xs flex items-center justify-between gap-1.5">
        {/* Classes Attended */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider truncate">
              {t("classesCount") || "Classes"}
            </p>
            <p className="text-sm font-black text-slate-900 truncate">
              {totalSessionsCount} <span className="text-[10px] font-semibold text-slate-500">att.</span>
            </p>
          </div>
        </div>

        <div className="h-7 w-px bg-slate-200/80 shrink-0" />

        {/* Slides Saved */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-100/80 text-emerald-600 flex items-center justify-center shrink-0">
            <BookmarkCheck className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider truncate">
              {t("slidesSavedCount") || "Slides"}
            </p>
            <p className="text-sm font-black text-slate-900 truncate">
              {allSnapshotsCount} <span className="text-[10px] font-semibold text-slate-500">notes</span>
            </p>
          </div>
        </div>

        <div className="h-7 w-px bg-slate-200/80 shrink-0" />

        {/* Scholar Rank / Badge */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-100/80 text-amber-600 flex items-center justify-center shrink-0">
            <Trophy className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider truncate">
              Status
            </p>
            <p className="text-sm font-black text-amber-600 truncate">
              Scholar
            </p>
          </div>
        </div>
      </div>

      {/* Active Scholar Badge */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-3 text-left shadow-2xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center text-base shrink-0 shadow-2xs">
            🏆
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="text-xs font-bold text-slate-900 truncate">
                {t("activeScholarBadge") || "Active Scholar Badge"}
              </h4>
              <span className="px-1.5 py-0.2 rounded-md bg-amber-100/80 text-amber-800 text-[9px] font-black tracking-wider uppercase">
                {t("badgeUnlocked") || "UNLOCKED"}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-normal mt-0.5 leading-snug truncate">
              {t("badgeDesc") || "Unlocked for live lectures and direct board-books!"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

