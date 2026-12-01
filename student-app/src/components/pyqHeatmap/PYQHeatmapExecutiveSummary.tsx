import React from "react";
import { Info } from "lucide-react";
import { PYQWeightageHeatmapReport } from "../../types";

interface PYQHeatmapExecutiveSummaryProps {
  report: PYQWeightageHeatmapReport;
  studentName: string;
  selectedUnitFilter: string;
  setSelectedUnitFilter: (unit: string) => void;
}

export const PYQHeatmapExecutiveSummary: React.FC<PYQHeatmapExecutiveSummaryProps> = ({
  report,
  studentName,
  selectedUnitFilter,
  setSelectedUnitFilter,
}) => {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400 font-mono">STUDENT:</span>
          <span className="text-xs font-extrabold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg">
            {studentName}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-xs font-bold text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-lg">
            {report.grade} ({report.board})
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg">
            {report.totalExamMarks} Marks Theory Exam
          </span>
        </div>
        <div className="text-[11px] font-mono text-slate-500 font-medium">
          Analysis Span: {report.analyzedYearsSpan} (10 Years Verified)
        </div>
      </div>

      <div className="flex items-start gap-3 bg-gradient-to-r from-cyan-50/80 to-emerald-50/80 border border-cyan-200/60 rounded-xl p-4">
        <Info className="w-5 h-5 text-cyan-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-black text-slate-900 uppercase font-mono tracking-wider">
            Executive Heatmap & Priority Strategy
          </h4>
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            {report.executiveHeatmapSummary}
          </p>
        </div>
      </div>

      {/* Units Horizontal Quick Metrics */}
      {report.unitSummaries && report.unitSummaries.length > 0 && (
        <div className="space-y-2 pt-1">
          <div className="text-[11px] font-bold text-slate-400 uppercase font-mono tracking-wider">
            Unit-Wise Weightage Breakdown
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {report.unitSummaries.map((unit, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedUnitFilter(selectedUnitFilter === unit.unitName ? "all" : unit.unitName)}
                className={`p-3 rounded-xl border transition-all cursor-pointer text-left ${
                  selectedUnitFilter === unit.unitName 
                    ? "bg-cyan-50 border-cyan-500 shadow-xs" 
                    : "bg-slate-50/70 border-slate-200/70 hover:bg-slate-100/80"
                }`}
              >
                <div className="text-[10px] text-slate-500 font-medium truncate" title={unit.unitName}>
                  {unit.unitName}
                </div>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-base font-black text-slate-900 font-mono">{unit.totalMarks}M</span>
                  <span className="text-[10px] font-bold text-cyan-700 bg-cyan-100/70 px-1.5 py-0.5 rounded font-mono">
                    {unit.percentageOfExam}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
