import React from "react";
import { CheckCircle2 } from "lucide-react";
import { AIPredictedPaperReport } from "../../types";
import { SectionFilter } from "./types";

interface PredictedPaperMetaCardProps {
  report: AIPredictedPaperReport;
  studentName: string;
  selectedSectionFilter: SectionFilter;
  setSelectedSectionFilter: (filter: SectionFilter) => void;
}

export const PredictedPaperMetaCard: React.FC<PredictedPaperMetaCardProps> = ({
  report,
  studentName,
  selectedSectionFilter,
  setSelectedSectionFilter,
}) => {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-400 font-mono">CANDIDATE:</span>
          <span className="text-xs font-extrabold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg">
            {studentName}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-2.5 py-1 rounded-lg">
            {report.subject} ({report.grade} - {report.board})
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg">
            Max Marks: {report.totalMarks} | Time: 3 Hours
          </span>
        </div>
        <div className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/80 font-bold flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Academic Year: {report.academicYear} Verified</span>
        </div>
      </div>

      {/* Section Quick Summary Pills */}
      {report.sectionsSummary && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          <div
            onClick={() => setSelectedSectionFilter("A")}
            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              selectedSectionFilter === "A"
                ? "bg-blue-50 border-blue-500 shadow-xs"
                : "bg-slate-50 border-slate-200/80 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold font-mono text-blue-700">
              <span>SEC A (1M)</span>
              <span>{report.sectionsSummary.sectionA.totalMarks}M</span>
            </div>
            <div className="text-xs font-black text-slate-800 mt-1 font-mono">
              {report.sectionsSummary.sectionA.questionCount} Questions
            </div>
          </div>

          <div
            onClick={() => setSelectedSectionFilter("B")}
            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              selectedSectionFilter === "B"
                ? "bg-teal-50 border-teal-500 shadow-xs"
                : "bg-slate-50 border-slate-200/80 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold font-mono text-teal-700">
              <span>SEC B (2M)</span>
              <span>{report.sectionsSummary.sectionB.totalMarks}M</span>
            </div>
            <div className="text-xs font-black text-slate-800 mt-1 font-mono">
              {report.sectionsSummary.sectionB.questionCount} Questions
            </div>
          </div>

          <div
            onClick={() => setSelectedSectionFilter("C")}
            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              selectedSectionFilter === "C"
                ? "bg-amber-50 border-amber-500 shadow-xs"
                : "bg-slate-50 border-slate-200/80 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold font-mono text-amber-700">
              <span>SEC C (3M)</span>
              <span>{report.sectionsSummary.sectionC.totalMarks}M</span>
            </div>
            <div className="text-xs font-black text-slate-800 mt-1 font-mono">
              {report.sectionsSummary.sectionC.questionCount} Questions
            </div>
          </div>

          <div
            onClick={() => setSelectedSectionFilter("D")}
            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              selectedSectionFilter === "D"
                ? "bg-purple-50 border-purple-500 shadow-xs"
                : "bg-slate-50 border-slate-200/80 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold font-mono text-purple-700">
              <span>SEC D (5M)</span>
              <span>{report.sectionsSummary.sectionD.totalMarks}M</span>
            </div>
            <div className="text-xs font-black text-slate-800 mt-1 font-mono">
              {report.sectionsSummary.sectionD.questionCount} Questions
            </div>
          </div>

          <div
            onClick={() => setSelectedSectionFilter("E")}
            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              selectedSectionFilter === "E"
                ? "bg-emerald-50 border-emerald-500 shadow-xs"
                : "bg-slate-50 border-slate-200/80 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold font-mono text-emerald-700">
              <span>SEC E (Case)</span>
              <span>{report.sectionsSummary.sectionE.totalMarks}M</span>
            </div>
            <div className="text-xs font-black text-slate-800 mt-1 font-mono">
              {report.sectionsSummary.sectionE.questionCount} Cases
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
