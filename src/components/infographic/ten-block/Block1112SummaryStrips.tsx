import React from "react";
import { Star, Lightbulb, ArrowRight } from "lucide-react";
import { ExamMemoryFormulaItem } from "../../../types/posterArchitectureTypes";
import { renderKatex } from "../katexUtils";

export interface Block1112SummaryStripsProps {
  examMemoryFormulas: ExamMemoryFormulaItem[];
  fiveHighValueInsights: string[];
  footerSlogan?: string;
}

export const Block1112SummaryStrips: React.FC<Block1112SummaryStripsProps> = ({
  examMemoryFormulas,
  fiveHighValueInsights,
  footerSlogan = "Understand the Concept ➔ See the Connection ➔ Score Better!",
}) => {
  return (
    <div className="flex flex-col gap-3 w-full">
      {/* 2-Column Split: Exam Memory Formula Pipeline vs 5 High-Value Insights */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        {/* Strip 1: ★ EXAM MEMORY FORMULA */}
        <div className="col-span-12 md:col-span-7 rounded-xl border border-sky-300 bg-white p-3 flex flex-col justify-between gap-2 shadow-2xs">
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#004e89] text-white text-[10.5px] font-black tracking-wide w-fit">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            <span>EXAM MEMORY FORMULA</span>
          </div>

          {/* Sequential Pipeline Flow with connected arrows */}
          <div className="flex flex-wrap items-center gap-1.5 py-1">
            {examMemoryFormulas.map((item, idx) => (
              <React.Fragment key={idx}>
                <div className="px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50/60 flex flex-col items-center text-center shadow-2xs">
                  <span className="text-[8px] font-black text-sky-900 uppercase tracking-tight">
                    {item.concept}
                  </span>
                  <span
                    className="text-[9.5px] font-serif font-bold text-slate-900 mt-0.5"
                    dangerouslySetInnerHTML={{
                      __html: renderKatex(item.formulaOrRule, false),
                    }}
                  />
                </div>
                {idx < examMemoryFormulas.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Strip 2: 💡 5 HIGH-VALUE INSIGHTS Sticky Note */}
        <div className="col-span-12 md:col-span-5 rounded-xl border-2 border-amber-300/80 bg-amber-50/80 p-3 flex flex-col justify-between gap-1 shadow-2xs">
          <div className="flex items-center gap-1.5 text-amber-950 font-black text-[11px] uppercase tracking-wide">
            <div className="p-1 rounded-md bg-amber-200/80 text-amber-800">
              <Lightbulb className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
            </div>
            <span>5 HIGH-VALUE INSIGHTS</span>
          </div>

          <ol className="text-[9px] text-amber-950/90 font-medium space-y-1 list-decimal pl-4 leading-tight mt-1">
            {fiveHighValueInsights.slice(0, 5).map((insight, idx) => (
              <li key={idx} className="pl-0.5">
                <span>{insight}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Footer Baseline Slogan */}
      <footer className="w-full py-2 px-4 rounded-xl bg-gradient-to-r from-sky-50 via-indigo-50 to-amber-50 border border-slate-200/80 text-center flex items-center justify-center">
        <span className="text-xs sm:text-sm font-black text-[#0b2d52] tracking-wider uppercase font-sans">
          {footerSlogan}
        </span>
      </footer>
    </div>
  );
};
