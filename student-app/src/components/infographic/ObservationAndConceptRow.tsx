import React from "react";
import { Check, Copy } from "lucide-react";
import { CenterVisualDiagram } from "./CenterVisualDiagram";
import { renderKatex, renderTextWithKatex, getFormulaFontSizeClass } from "./katexUtils";

export interface ConditionItem {
  rawName?: string;
  conditionLatex?: string;
  resultText?: string;
}

export interface ObservationAndConceptRowProps {
  conceptSection?: {
    badgeText?: string;
    definition?: string;
  } | null;
  cleanConceptFormula: string;
  centerVisual?: {
    visualType?: string;
    labelA?: string;
    labelB?: string;
    description?: string;
  } | null;
  observationSection?: {
    badgeText?: string;
    subHeading?: string;
    formulaLatex?: string;
    conditions?: ConditionItem[];
  } | null;
  cleanObservationFormula: string;
  cleanSubject: string;
  cleanMainTitle: string;
  cleanTopicTag: string;
  copiedSection: string | null;
  onCopyFormula: (formula: string, label: string) => void;
}

export const ObservationAndConceptRow: React.FC<ObservationAndConceptRowProps> = ({
  conceptSection,
  cleanConceptFormula,
  centerVisual,
  observationSection,
  cleanObservationFormula,
  cleanSubject,
  cleanMainTitle,
  cleanTopicTag,
  copiedSection,
  onCopyFormula,
}) => {
  const safeConcept = conceptSection || { definition: "" };
  const safeObs = observationSection || {};

  return (
    <div className="grid grid-cols-12 gap-3.5 items-stretch">
      {/* Left: Concept Card */}
      <div className="col-span-3 rounded-2xl border border-purple-200/80 bg-purple-50/30 p-3.5 flex flex-col justify-between gap-2.5 shadow-xs relative group">
        <div>
          <span className="inline-block px-3 py-0.5 rounded-md bg-purple-700 text-white text-[10px] font-bold tracking-wider uppercase mb-2">
            {safeConcept.badgeText || "CONCEPT"}
          </span>
          <p
            className="text-xs text-slate-700 leading-relaxed font-normal"
            dangerouslySetInnerHTML={{
              __html: renderTextWithKatex(safeConcept.definition || "Core conceptual principles."),
            }}
          />
        </div>

        <div className="p-2.5 rounded-xl bg-purple-100/60 border border-purple-200 text-center flex items-center justify-center relative">
          <span
            className="text-xs sm:text-sm font-serif font-bold text-purple-950"
            dangerouslySetInnerHTML={{
              __html: renderKatex(cleanConceptFormula, true),
            }}
          />
          <button
            onClick={() => onCopyFormula(cleanConceptFormula, "concept")}
            className="absolute right-1.5 top-1.5 opacity-0 group-hover:opacity-100 p-1 text-purple-600 hover:text-purple-900 transition cursor-pointer"
            title="Copy LaTeX"
          >
            {copiedSection === "concept" ? (
              <Check className="w-3 h-3 text-emerald-600" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
          </button>
        </div>
      </div>

      {/* Center: Dynamic Illustrated Scene */}
      <CenterVisualDiagram
        centerVisual={centerVisual}
        cleanSubject={cleanSubject}
        cleanMainTitle={cleanMainTitle}
        cleanTopicTag={cleanTopicTag}
      />

      {/* Right: Observation Card */}
      <div className="col-span-3 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/25 p-3.5 flex flex-col justify-between gap-2 shadow-xs">
        <div>
          <span className="inline-block px-3 py-0.5 rounded-md bg-emerald-700 text-white text-[10px] font-bold tracking-wider uppercase mb-1.5">
            {safeObs.badgeText || "OBSERVATION"}
          </span>
          <div
            className="text-[11px] font-semibold text-slate-700"
            dangerouslySetInnerHTML={{
              __html: renderTextWithKatex(
                safeObs.subHeading ||
                  "Key Observations & Quantitative Constraints"
              ),
            }}
          />
        </div>

        <div className="p-2 rounded-xl bg-emerald-100/60 border border-emerald-200 text-center flex items-center justify-center min-h-[36px] overflow-hidden">
          <span
            className={`font-serif font-bold text-emerald-950 max-w-full break-words ${getFormulaFontSizeClass(
              cleanObservationFormula,
              "lg"
            )}`}
            dangerouslySetInnerHTML={{
              __html: renderKatex(cleanObservationFormula, true),
            }}
          />
        </div>

        <div className="flex flex-col gap-1.5 text-[10px] text-slate-700">
          {safeObs.conditions?.map((cond, idx) => {
            let rawName = (cond.rawName || "").trim();
            let resultText = (cond.resultText || "").trim();

            if (!rawName && cond.conditionLatex && !cond.conditionLatex.includes("\\")) {
              rawName = cond.conditionLatex.trim();
            }

            if (rawName && resultText.toLowerCase().startsWith(rawName.toLowerCase())) {
              resultText = resultText
                .slice(rawName.length)
                .replace(/^[:\s-]+/, "")
                .trim();
            }

            resultText = resultText.replace(/^([A-Za-z\s]+):\s*\1:\s*/i, "$1: ");
            resultText = resultText.replace(/^[,:\s-]+/, "").trim();

            return (
              <div key={idx} className="flex items-start gap-1.5 leading-tight">
                <span className="text-emerald-600 font-bold shrink-0">•</span>
                <div className="flex-1 break-words">
                  {rawName ? (
                    <span className="font-bold text-slate-900">{rawName}: </span>
                  ) : cond.conditionLatex &&
                    cond.conditionLatex !== cond.resultText &&
                    !cond.conditionLatex.includes(resultText) ? (
                    <span
                      className="font-serif font-bold text-slate-900 mr-1"
                      dangerouslySetInnerHTML={{
                        __html: renderKatex(cond.conditionLatex, false),
                      }}
                    />
                  ) : null}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: renderTextWithKatex(resultText),
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
