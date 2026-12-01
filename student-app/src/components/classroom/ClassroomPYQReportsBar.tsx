/**
 * ClassroomPYQReportsBar.tsx
 * Sleek, native-mobile floating pill for 10-Year PYQ mode in live classroom.
 * Allows instant 1-tap access to:
 * 1. 80/20 Repeated Topics
 * 2. Marking Blueprint Heatmap
 * 3. 2026 AI Predicted Board Paper
 * Strict < 120 LOC, 100% modular.
 */

import React from "react";
import { Trophy, Flame, Layers, FileText, ChevronRight } from "lucide-react";
import { UsePYQReportsReturn } from "../../hooks/usePYQReports";
import { PYQReportsDeskOverlay } from "../syllabus/desk/PYQReportsDeskOverlay";

export interface ClassroomPYQReportsBarProps {
  pyq: UsePYQReportsReturn;
  studentDetails: { name: string; grade: string; subject: string; board?: string };
  uploadedPYQName: string;
  addToast?: (msg: string, type: "info" | "success" | "error" | "warning") => void;
  isLightBg?: boolean;
}

export const ClassroomPYQReportsBar: React.FC<ClassroomPYQReportsBarProps> = ({
  pyq,
  studentDetails,
  uploadedPYQName,
  addToast,
  isLightBg = false,
}) => {
  return (
    <>
      <div className="w-full px-3 py-1.5 shrink-0 z-20 animate-fade-in">
        <div
          className={`max-w-4xl mx-auto rounded-xl p-1.5 flex flex-wrap items-center justify-between gap-1.5 border shadow-2xs backdrop-blur-md transition-all ${
            isLightBg
              ? "bg-white/95 border-indigo-100 text-[#1E293B]"
              : "bg-[#0C201A]/95 border-[#796AEF]/30 text-white"
          }`}
        >
          <button
            type="button"
            onClick={pyq.openHub}
            className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#796AEF]/10 hover:bg-[#796AEF]/20 text-[#796AEF] transition-all cursor-pointer group"
            title="Open Full 10-Year PYQ Reports Hub"
          >
            <Trophy className="w-3.5 h-3.5 text-[#796AEF] group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-bold font-sans tracking-tight">10-Yr PYQ Hub</span>
            <ChevronRight className="w-3 h-3 text-[#796AEF]/70" />
          </button>

          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-0.5">
            <button
              type="button"
              onClick={() => pyq.openModal("8020")}
              className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/20 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-3 h-3 text-amber-500" />
              <span>80/20 Repeated</span>
            </button>

            <button
              type="button"
              onClick={() => pyq.openModal("heatmap")}
              className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <Layers className="w-3 h-3 text-emerald-500" />
              <span>Weightage Heatmap</span>
            </button>

            <button
              type="button"
              onClick={() => pyq.openModal("predictedPaper")}
              className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold bg-[#796AEF] hover:bg-[#6858e0] text-white shadow-2xs active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3 h-3 text-white" />
              <span>2026 Predicted Paper</span>
            </button>
          </div>
        </div>
      </div>

      <PYQReportsDeskOverlay
        pyq={pyq}
        studentDetails={studentDetails}
        uploadedPYQName={uploadedPYQName}
        addToast={addToast}
      />
    </>
  );
};
