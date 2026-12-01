/**
 * BootcampPlanPreviewCard.tsx
 * Ultra-Clean Minimalist Dynamic Strategy Preview for Student Intake Form.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Focuses on zero fluff, high-impact 2-stage timeline, and minimal vertical height.
 */
import React from "react";
import { Zap, Flame, CalendarCheck } from "lucide-react";
import { BootcampStudentLevel } from "../../../types/bootcampTypes";

interface BootcampPlanPreviewCardProps {
  remainingDays: number;
  selectedLevel: BootcampStudentLevel;
  studentName?: string;
}

export const BootcampPlanPreviewCard: React.FC<BootcampPlanPreviewCardProps> = ({
  remainingDays,
  selectedLevel,
}) => {
  const revisionDays = Math.max(0, remainingDays - 5);

  const targetMarksBadge =
    selectedLevel === "foundation" ? "50-60M" : selectedLevel === "booster" ? "70+M" : "80/80M";

  return (
    <div className="bg-gradient-to-r from-[#1E1B4B] via-[#241F55] to-[#1E1B4B] text-white rounded-2xl sm:rounded-3xl p-3 sm:p-3.5 shadow-xs border border-[#796AEF]/30 space-y-2 text-left">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-black text-amber-300">
          <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>{remainingDays}-Day Strategy Preview</span>
        </div>
        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#796AEF]/40 border border-[#796AEF]/60 text-white">
          Target: {targetMarksBadge}
        </span>
      </div>

      {/* 2-Stage Compact Grid */}
      <div className="grid grid-cols-2 gap-2 pt-0.5">
        {/* Stage 1 */}
        <div className="p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-0.5">
          <div className="flex items-center gap-1 text-[11px] font-black text-amber-300">
            <Flame className="w-3 h-3 text-amber-400 shrink-0" />
            <span className="truncate">Stage 1: 5d Core</span>
          </div>
          <p className="text-[10px] font-semibold text-white/80 leading-tight">
            30 Mother Blueprints · 75m/d
          </p>
        </div>

        {/* Stage 2 */}
        <div className="p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-0.5">
          <div className="flex items-center gap-1 text-[11px] font-black text-emerald-300">
            <CalendarCheck className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="truncate">Stage 2: {revisionDays}d GPS</span>
          </div>
          <p className="text-[10px] font-semibold text-white/80 leading-tight">
            Daily 20m + 3 Board Mocks
          </p>
        </div>
      </div>
    </div>
  );
};

export default BootcampPlanPreviewCard;
