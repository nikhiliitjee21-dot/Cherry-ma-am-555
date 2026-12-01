/**
 * MyHubBootcampBannerCard.tsx
 * VIP Hero Showcase Card for EDURACT 5-Day Maths Bootcamp inside "My Hub".
 * 100% Mobile-First Ergonomics, strict Brand Color Palette (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Displays live progress, marks locked, and provides 1-tap transition to full-screen portal.
 */
import React from "react";
import { Flame, ArrowRight, ShieldCheck, Sparkles, BookOpen } from "lucide-react";
import { loadLocalBootcampState } from "../../features/bootcamp/bootcampStorage";
import { isBootcampEligible } from "../../types/bootcampTypes";

interface MyHubBootcampBannerCardProps {
  onSelect: () => void;
  boardName?: string;
  grade?: string;
}

export const MyHubBootcampBannerCard: React.FC<MyHubBootcampBannerCardProps> = ({
  onSelect,
  boardName = "CBSE",
  grade,
}) => {
  // If student's grade is provided and not Class 10, do not display this card
  if (grade && !isBootcampEligible(grade)) {
    return null;
  }

  // Load current student progress (e.g. Day 1, Locked Marks)
  const bootcampState = React.useMemo(() => {
    return loadLocalBootcampState();
  }, []);

  const activeDay = bootcampState.currentActiveDay || 1;
  const totalLocked = bootcampState.totalLockedMarks || 0;
  const progressPercent = Math.min(100, Math.round(((activeDay - 1) / 5) * 100) + (totalLocked > 0 ? 10 : 0));

  return (
    <div
      onClick={onSelect}
      className="group relative bg-gradient-to-br from-[#796AEF] via-[#6857DE] to-[#5545D6] rounded-3xl p-5 text-white shadow-md shadow-[#796AEF]/20 transition-all duration-200 cursor-pointer active:scale-[0.98] overflow-hidden select-none"
    >
      {/* Subtle Ambient Decorative Glow matching Kiara */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />

      <div className="relative z-10 space-y-3.5">
        {/* Top Row: Icon + Title/Subtitle + Status Pill */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-11 h-11 xs:w-12 xs:h-12 rounded-2xl bg-white text-[#796AEF] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <Flame className="w-5.5 h-5.5 xs:w-6 xs:h-6 text-[#796AEF] fill-[#796AEF]/15" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                30 High-Yield
                <span className="block font-black">Mother Questions</span>
              </h4>
              <div className="text-[11px] xs:text-xs font-semibold text-white/80 tracking-tight mt-0.5 truncate">
                Mission 70+ · {totalLocked > 0 ? `${totalLocked}/80 Marks Locked` : `${boardName} Code 041`}
              </div>
            </div>
          </div>
          <span className="text-[10px] xs:text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/20 text-white border border-white/25 backdrop-blur-xs shrink-0 flex items-center gap-1.5 shadow-2xs mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
            <span>Day {activeDay} of 5 Ready</span>
          </span>
        </div>

        {/* Clean Description matching Kiara */}
        <p className="text-xs font-medium text-white/90 leading-relaxed">
          Pichle 10 saal ke 30 fixed Mother Blueprints par based guaranteed 70+ marks roadmap & whiteboard solving.
        </p>

        {/* High-Contrast White Action Button with Sleek Micro-Progress Track */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-slate-50 text-[#796AEF] font-black text-xs sm:text-sm tracking-wide shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 group-hover:shadow-md relative overflow-hidden"
        >
          <span>Open 5-Day Bootcamp Portal</span>
          <ArrowRight className="w-4 h-4 text-[#796AEF] group-hover:translate-x-0.5 transition-transform" />

          {/* Micro Progress Bar along bottom edge of button (Zero vertical expansion) */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-100/60">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-emerald-500 transition-all duration-500"
              style={{ width: `${Math.max(15, progressPercent)}%` }}
            />
          </div>
        </button>
      </div>
    </div>
  );
};

export default MyHubBootcampBannerCard;
