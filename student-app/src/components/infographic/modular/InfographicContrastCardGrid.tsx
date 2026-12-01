import React from "react";
import { Check, X, ArrowRight, Lightbulb } from "lucide-react";
import { renderKatexNode } from "../katexUtils";
import { renderKatexCached } from "../../mathRenderer/katexCache";

export interface ContrastCardData {
  title?: string;
  definition?: string;
  formulaLatex?: string;
  nature?: string;
  unit?: string;
  dependsOn?: string;
  points?: string[];
}

export interface InfographicContrastCardGridProps {
  conceptA: ContrastCardData;
  conceptB: ContrastCardData;
  keyRelationships?: string[];
  thereforePoints?: string[];
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

export const InfographicContrastCardGrid: React.FC<InfographicContrastCardGridProps> = ({
  conceptA,
  conceptB,
  keyRelationships,
  thereforePoints,
  renderKatex = renderKatexNode,
}) => {
  const safeKatex = (latex: string, displayMode = false): React.ReactNode => {
    if (!latex) return null;
    if (React.isValidElement(latex)) return latex;
    if (typeof latex === "string" && (latex.includes("<span class=\"katex") || latex.includes("<math"))) {
      return (
        <span
          className={displayMode ? "katex-display-wrapper block overflow-x-auto my-0.5" : "katex-inline-wrapper inline-block"}
          dangerouslySetInnerHTML={{ __html: latex }}
        />
      );
    }
    const res = renderKatex(latex, displayMode);
    if (React.isValidElement(res)) return res;
    if (typeof res === "string") {
      const html = res.includes("<span") || res.includes("<math") ? res : renderKatexCached(res, displayMode);
      return (
        <span
          className={displayMode ? "katex-display-wrapper block overflow-x-auto my-0.5" : "katex-inline-wrapper inline-block"}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    return res;
  };

  const renderCard = (card: ContrastCardData, accent: "blue" | "purple") => {
    const isBlue = accent === "blue";
    return (
      <div
        className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 shadow-2xs ${
          isBlue
            ? "bg-sky-50/40 border-sky-200/80 text-sky-950"
            : "bg-purple-50/40 border-purple-200/80 text-purple-950"
        }`}
      >
        <div className="space-y-1.5">
          <div
            className={`px-2 py-0.5 rounded-md font-bold text-xs uppercase tracking-wider inline-block ${
              isBlue ? "bg-sky-700 text-white" : "bg-purple-700 text-white"
            }`}
          >
            {card.title}
          </div>
          {card.definition && (
            <p className="text-[11.5px] font-medium text-slate-700 leading-snug">
              {card.definition}
            </p>
          )}
          {card.formulaLatex && (
            <div className="my-1.5 p-2 rounded-lg bg-white border border-slate-200 text-center font-bold text-xs shadow-3xs">
              {safeKatex(card.formulaLatex)}
            </div>
          )}
          {card.nature && (
            <div className="text-[10.5px] text-slate-600 flex items-center justify-between border-t border-slate-200/60 pt-1">
              <span className="font-semibold text-slate-500">Nature:</span>
              <span className="font-bold text-slate-800">{card.nature}</span>
            </div>
          )}
          {card.unit && (
            <div className="text-[10.5px] text-slate-600 flex items-center justify-between">
              <span className="font-semibold text-slate-500">Unit / Metric:</span>
              <span className="font-bold text-slate-800">{card.unit}</span>
            </div>
          )}
          {card.dependsOn && (
            <div className="text-[10.5px] text-slate-600 flex items-center justify-between">
              <span className="font-semibold text-slate-500">Depends on:</span>
              <span className="font-bold text-slate-800">{card.dependsOn}</span>
            </div>
          )}
        </div>

        {card.points && card.points.length > 0 && (
          <ul className="space-y-1 pt-1.5 border-t border-slate-200/60 text-[11px]">
            {card.points.map((pt, idx) => {
              const isPositive = pt.startsWith("✔") || pt.includes("positive");
              const isNegative = pt.startsWith("✖") || pt.includes("negative");
              const cleanText = pt.replace(/^[✔✖•]\s*/, "");
              return (
                <li key={idx} className="flex items-start gap-1.5 text-slate-700 leading-tight">
                  {isPositive ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : isNegative ? (
                    <X className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0 mt-1.5" />
                  )}
                  <span>{cleanText}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-2.5">
      {/* 2-Column Side-by-Side Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {renderCard(conceptA, "blue")}
        {renderCard(conceptB, "purple")}
      </div>

      {/* Relationships and Therefore Section */}
      {(keyRelationships || thereforePoints) && (
        <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-3xs">
          {keyRelationships && keyRelationships.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600 fill-amber-500/20" />
                <span>Key Relationships:</span>
              </span>
              <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-800">
                {keyRelationships.map((rel, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-white border border-amber-200">
                    {safeKatex(rel)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {thereforePoints && thereforePoints.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                <span>Therefore Deduction:</span>
              </span>
              <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-700 font-medium">
                {thereforePoints.map((tp, i) => (
                  <span key={i} className="bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded border border-emerald-200">
                    {tp}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
