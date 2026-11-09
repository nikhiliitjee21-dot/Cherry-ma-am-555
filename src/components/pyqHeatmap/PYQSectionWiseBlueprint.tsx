import React from "react";
import { Clock } from "lucide-react";
import { SectionWiseDistribution } from "./types";

interface PYQSectionWiseBlueprintProps {
  sectionWiseDistribution: SectionWiseDistribution;
}

export const PYQSectionWiseBlueprint: React.FC<PYQSectionWiseBlueprintProps> = ({
  sectionWiseDistribution,
}) => {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-cyan-600" />
          <h3 className="text-sm font-black text-slate-900 uppercase font-mono tracking-wide">
            Section-Wise Exam Blueprint & Target Times
          </h3>
        </div>
        <span className="text-[11px] font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
          Total Time: 180 Mins (3 Hours)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Section A */}
        <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-blue-600 text-white font-mono">
              Sec A (1M)
            </span>
            <span className="text-xs font-black text-blue-950 font-mono">
              {sectionWiseDistribution.sectionA_1Mark.totalMarks} Marks
            </span>
          </div>
          <div className="text-xs font-bold text-slate-800">
            {sectionWiseDistribution.sectionA_1Mark.questionCount} Questions
          </div>
          <p className="text-[11px] text-slate-600 line-clamp-2 leading-tight">
            {sectionWiseDistribution.sectionA_1Mark.description}
          </p>
          <div className="text-[11px] font-bold text-blue-800 font-mono bg-blue-100/80 px-2 py-1 rounded-md text-center">
            ⏱️ Target: {sectionWiseDistribution.sectionA_1Mark.targetTimeMinutes} Mins
          </div>
        </div>

        {/* Section B */}
        <div className="p-3.5 rounded-xl bg-teal-50/50 border border-teal-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-teal-600 text-white font-mono">
              Sec B (2M)
            </span>
            <span className="text-xs font-black text-teal-950 font-mono">
              {sectionWiseDistribution.sectionB_2Mark.totalMarks} Marks
            </span>
          </div>
          <div className="text-xs font-bold text-slate-800">
            {sectionWiseDistribution.sectionB_2Mark.questionCount} Questions
          </div>
          <p className="text-[11px] text-slate-600 line-clamp-2 leading-tight">
            {sectionWiseDistribution.sectionB_2Mark.description}
          </p>
          <div className="text-[11px] font-bold text-teal-800 font-mono bg-teal-100/80 px-2 py-1 rounded-md text-center">
            ⏱️ Target: {sectionWiseDistribution.sectionB_2Mark.targetTimeMinutes} Mins
          </div>
        </div>

        {/* Section C */}
        <div className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-600 text-white font-mono">
              Sec C (3M)
            </span>
            <span className="text-xs font-black text-amber-950 font-mono">
              {sectionWiseDistribution.sectionC_3Mark.totalMarks} Marks
            </span>
          </div>
          <div className="text-xs font-bold text-slate-800">
            {sectionWiseDistribution.sectionC_3Mark.questionCount} Questions
          </div>
          <p className="text-[11px] text-slate-600 line-clamp-2 leading-tight">
            {sectionWiseDistribution.sectionC_3Mark.description}
          </p>
          <div className="text-[11px] font-bold text-amber-800 font-mono bg-amber-100/80 px-2 py-1 rounded-md text-center">
            ⏱️ Target: {sectionWiseDistribution.sectionC_3Mark.targetTimeMinutes} Mins
          </div>
        </div>

        {/* Section D */}
        <div className="p-3.5 rounded-xl bg-purple-50/50 border border-purple-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-purple-600 text-white font-mono">
              Sec D (5M)
            </span>
            <span className="text-xs font-black text-purple-950 font-mono">
              {sectionWiseDistribution.sectionD_5Mark.totalMarks} Marks
            </span>
          </div>
          <div className="text-xs font-bold text-slate-800">
            {sectionWiseDistribution.sectionD_5Mark.questionCount} Questions
          </div>
          <p className="text-[11px] text-slate-600 line-clamp-2 leading-tight">
            {sectionWiseDistribution.sectionD_5Mark.description}
          </p>
          <div className="text-[11px] font-bold text-purple-800 font-mono bg-purple-100/80 px-2 py-1 rounded-md text-center">
            ⏱️ Target: {sectionWiseDistribution.sectionD_5Mark.targetTimeMinutes} Mins
          </div>
        </div>

        {/* Section E */}
        <div className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-600 text-white font-mono">
              Sec E (Case)
            </span>
            <span className="text-xs font-black text-emerald-950 font-mono">
              {sectionWiseDistribution.sectionE_4Mark_CaseStudy.totalMarks} Marks
            </span>
          </div>
          <div className="text-xs font-bold text-slate-800">
            {sectionWiseDistribution.sectionE_4Mark_CaseStudy.questionCount} Case Studies
          </div>
          <p className="text-[11px] text-slate-600 line-clamp-2 leading-tight">
            {sectionWiseDistribution.sectionE_4Mark_CaseStudy.description}
          </p>
          <div className="text-[11px] font-bold text-emerald-800 font-mono bg-emerald-100/80 px-2 py-1 rounded-md text-center">
            ⏱️ Target: {sectionWiseDistribution.sectionE_4Mark_CaseStudy.targetTimeMinutes} Mins
          </div>
        </div>
      </div>
    </div>
  );
};
