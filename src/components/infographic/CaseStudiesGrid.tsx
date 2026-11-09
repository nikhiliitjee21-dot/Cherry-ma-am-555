import React from "react";
import { CaseStudyGraphic } from "./CaseStudyGraphic";
import { renderKatex, renderTextWithKatex, getFormulaFontSizeClass } from "./katexUtils";

export interface CaseStudyItem {
  caseNumber?: string | number;
  title: string;
  observationText: string;
  formulaLatex?: string;
  speedFormulaLatex?: string;
  diagramType?: string;
}

export interface CaseStudiesGridProps {
  caseStudies: CaseStudyItem[];
  cleanSubject: string;
  cleanMainTitle: string;
  cleanTopicTag: string;
}

export const CaseStudiesGrid: React.FC<CaseStudiesGridProps> = ({
  caseStudies,
  cleanSubject,
  cleanMainTitle,
  cleanTopicTag,
}) => {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex justify-center">
        <span className="px-5 py-1 rounded-lg bg-[#0d2159] text-white text-[11px] font-extrabold tracking-wider uppercase shadow-xs">
          {`CASE STUDIES (${cleanTopicTag || cleanMainTitle || "ANALYTICAL BREAKDOWN"})`}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {caseStudies.map((cs, idx) => {
          const badgeBg =
            idx === 0
              ? "bg-emerald-600 text-white"
              : idx === 1
              ? "bg-sky-600 text-white"
              : idx === 2
              ? "bg-amber-500 text-white"
              : "bg-purple-600 text-white";

          const cardBorder =
            idx === 0
              ? "border-emerald-200 bg-emerald-50/15"
              : idx === 1
              ? "border-sky-200 bg-sky-50/15"
              : idx === 2
              ? "border-amber-200 bg-amber-50/15"
              : "border-purple-200 bg-purple-50/15";

          const formulaBoxBg =
            idx === 0
              ? "bg-emerald-50 border-emerald-200 text-emerald-950"
              : idx === 1
              ? "bg-sky-50 border-sky-200 text-sky-950"
              : idx === 2
              ? "bg-amber-50 border-amber-200 text-amber-950"
              : "bg-purple-50 border-purple-200 text-purple-950";

          return (
            <div
              key={idx}
              className={`col-span-1 rounded-2xl border ${cardBorder} p-3 flex flex-col justify-between gap-2 shadow-xs hover:shadow-sm transition`}
            >
              {/* Top Case Badge & Title */}
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${badgeBg}`}
                >
                  {cs.caseNumber || idx + 1}
                </span>
                <span className="text-[11px] font-bold text-slate-800 uppercase tracking-tight line-clamp-1">
                  {cs.title}
                </span>
              </div>

              {/* Dynamic Case Graphic */}
              <div className="w-full h-11 flex items-center justify-center bg-white rounded-lg border border-slate-100 p-1 overflow-hidden">
                <CaseStudyGraphic
                  idx={idx}
                  cs={cs}
                  cleanSubject={cleanSubject}
                  cleanMainTitle={cleanMainTitle}
                  cleanTopicTag={cleanTopicTag}
                />
              </div>

              {/* Formula Pill */}
              {cs.formulaLatex && (
                <div
                  className={`p-1.5 rounded-xl border text-center overflow-hidden flex items-center justify-center min-h-[30px] ${formulaBoxBg}`}
                >
                  <span
                    className={`font-serif font-bold whitespace-normal leading-tight break-words max-w-full ${getFormulaFontSizeClass(
                      cs.formulaLatex,
                      "md"
                    )}`}
                    dangerouslySetInnerHTML={{
                      __html: renderKatex(cs.formulaLatex, false),
                    }}
                  />
                </div>
              )}

              {/* Observation text */}
              <div className="flex-1 flex flex-col justify-start">
                <p
                  className="text-[10.5px] text-slate-700 leading-snug break-words"
                  dangerouslySetInnerHTML={{
                    __html: renderTextWithKatex(cs.observationText),
                  }}
                />
              </div>

              {/* Speed Formula / Takeaway */}
              {cs.speedFormulaLatex && cs.speedFormulaLatex !== cs.formulaLatex && (
                <div className="pt-1.5 border-t border-dashed border-slate-200 text-[9.5px] text-slate-600 flex items-start justify-between gap-1 font-mono mt-auto">
                  <span className="font-bold text-slate-500 shrink-0 text-[9px] uppercase tracking-wider">
                    Tip:
                  </span>
                  <span
                    className="font-serif font-semibold text-slate-900 text-right leading-tight break-words flex-1"
                    dangerouslySetInnerHTML={{
                      __html: renderTextWithKatex(cs.speedFormulaLatex),
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
