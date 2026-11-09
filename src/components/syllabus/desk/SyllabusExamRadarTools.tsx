import React from "react";
import { Flame, BarChart3, Award, ChevronRight } from "lucide-react";

export interface SyllabusExamRadarToolsProps {
  effectiveSubject: string;
  grade: string;
  board: string;
  onOpenPYQ8020Modal?: (subject: string, grade: string, board: string) => void;
  onOpenWeightageHeatmapModal?: (subject: string, grade: string, board: string) => void;
  onOpenPredictedPaperModal?: (subject: string, grade: string, board: string) => void;
}

export const SyllabusExamRadarTools: React.FC<SyllabusExamRadarToolsProps> = ({
  effectiveSubject,
  grade,
  board,
  onOpenPYQ8020Modal,
  onOpenWeightageHeatmapModal,
  onOpenPredictedPaperModal,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
      {/* 10-Year PYQ 80/20 Radar */}
      <div
        onClick={() => onOpenPYQ8020Modal?.(effectiveSubject, grade, board)}
        className="bg-white rounded-2xl p-4 sm:p-5 border border-amber-200/80 hover:border-amber-400 cursor-pointer transition-all shadow-xs flex items-center justify-between group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
              10-Year PYQ 80/20 Radar
            </h3>
            <p className="text-[11px] text-slate-500">Guaranteed repeat questions</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
      </div>

      {/* Weightage Heatmap */}
      <div
        onClick={() => onOpenWeightageHeatmapModal?.(effectiveSubject, grade, board)}
        className="bg-white rounded-2xl p-4 sm:p-5 border border-indigo-200/80 hover:border-indigo-400 cursor-pointer transition-all shadow-xs flex items-center justify-between group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
              Weightage Heatmap
            </h3>
            <p className="text-[11px] text-slate-500">Section-wise marks breakdown</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
      </div>

      {/* 2026 Predicted Paper */}
      <div
        onClick={() => onOpenPredictedPaperModal?.(effectiveSubject, grade, board)}
        className="bg-white rounded-2xl p-4 sm:p-5 border border-emerald-200/80 hover:border-emerald-400 cursor-pointer transition-all shadow-xs flex items-center justify-between group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
              2026 Predicted Paper
            </h3>
            <p className="text-[11px] text-slate-500">Official format mock test</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </div>
  );
};
