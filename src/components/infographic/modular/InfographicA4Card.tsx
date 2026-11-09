import React from "react";
import { Sparkles, AlertTriangle, Lightbulb, CheckCircle2, ArrowRight } from "lucide-react";
import { UnifiedPosterModule, UnifiedPosterDomain } from "../../../types/unifiedInfographicTypes";
import { renderKatexNode } from "../katexUtils";

export interface InfographicA4CardProps {
  mod: UnifiedPosterModule;
  domain: UnifiedPosterDomain;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
  onStartLecture?: (topic: string) => void;
}

export const InfographicA4Card: React.FC<InfographicA4CardProps> = ({
  mod,
  domain,
  renderKatex = renderKatexNode,
  onStartLecture,
}) => {
  const { title, subtitle, number, layoutType, data, colorTheme, badgeText } = mod;

  const getThemeColors = () => {
    switch (colorTheme) {
      case "emerald":
        return { badge: "bg-emerald-100 text-emerald-800 border-emerald-300", accent: "text-emerald-700", border: "border-emerald-200" };
      case "rose":
        return { badge: "bg-rose-100 text-rose-800 border-rose-300", accent: "text-rose-700", border: "border-rose-200" };
      case "amber":
        return { badge: "bg-amber-100 text-amber-800 border-amber-300", accent: "text-amber-700", border: "border-amber-200" };
      case "purple":
        return { badge: "bg-purple-100 text-purple-800 border-purple-300", accent: "text-purple-700", border: "border-purple-200" };
      case "cyan":
        return { badge: "bg-sky-100 text-sky-800 border-sky-300", accent: "text-sky-700", border: "border-sky-200" };
      case "navy":
      default:
        return { badge: "bg-indigo-100 text-[#796AEF] border-indigo-300", accent: "text-[#796AEF]", border: "border-indigo-100" };
    }
  };

  const theme = getThemeColors();

  return (
    <div className={`w-full bg-white rounded-xl border ${theme.border} p-2.5 shadow-2xs flex flex-col justify-between overflow-hidden text-left`}>
      {/* 1. Compact Card Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-1.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className={`w-5 h-5 rounded-md flex items-center justify-center font-mono font-black text-[11px] shrink-0 ${theme.badge}`}>
            {number}
          </span>
          <div className="min-w-0">
            <h3 className="text-xs font-black uppercase text-slate-900 tracking-tight truncate leading-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[9.5px] font-medium text-slate-500 truncate leading-tight">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {badgeText && (
          <span className="text-[8.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
            {badgeText}
          </span>
        )}
      </div>

      {/* 2. Compact Content Visualizer */}
      <div className="space-y-1.5 text-xs flex-1">
        {/* Contrast Grid: Concept A vs Concept B */}
        {layoutType === "contrast_grid" && data.conceptA && data.conceptB && (
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-sky-50/70 border border-sky-200/80 rounded-lg p-1.5">
              <span className="font-bold text-sky-950 text-[10.5px] block truncate">{data.conceptA.name}</span>
              <p className="text-[9.5px] text-sky-800 line-clamp-2 leading-tight">{data.conceptA.description}</p>
            </div>
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-lg p-1.5">
              <span className="font-bold text-amber-950 text-[10.5px] block truncate">{data.conceptB.name}</span>
              <p className="text-[9.5px] text-amber-800 line-clamp-2 leading-tight">{data.conceptB.description}</p>
            </div>
          </div>
        )}

        {/* Formula Matrix / Rules / Key Equation */}
        {(layoutType === "formula_matrix" || data.formulaLatex) && (
          <div className="space-y-1">
            {data.formulaLatex && (
              <div className="bg-indigo-50/60 border border-indigo-200/80 rounded-lg py-1 px-2 text-center overflow-x-auto">
                <span className="text-xs font-bold text-indigo-950 inline-block font-mono">
                  {renderKatex(data.formulaLatex, false)}
                </span>
              </div>
            )}
            {data.variablesExplanation && (
              <p className="text-[9.5px] text-slate-600 leading-snug line-clamp-2">
                <span className="font-bold text-slate-800">Parameters: </span>
                {data.variablesExplanation}
              </p>
            )}
          </div>
        )}

        {/* Systematic Table or Matrix Data */}
        {layoutType === "systematic_table" && data.headers && data.rows && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 text-[9.5px]">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold">
                  {data.headers.slice(0, 3).map((h: string, i: number) => (
                    <th key={i} className="p-1 text-left border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.rows.slice(0, 3).map((row: any, rIdx: number) => (
                  <tr key={rIdx} className="bg-white">
                    <td className="p-1 font-bold text-slate-900 truncate max-w-[100px]">{row.col1 || row.rule}</td>
                    <td className="p-1 text-slate-700 truncate max-w-[130px]">{row.col2 || row.meaning}</td>
                    <td className="p-1 font-mono text-indigo-700">{row.col3 || row.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Classified Cards / Functional Groups / Isomers */}
        {layoutType === "classified_cards" && (
          <div className="grid grid-cols-2 gap-1">
            {(data.cards || data.rules || data.categories || []).slice(0, 4).map((c: any, cIdx: number) => (
              <div key={cIdx} className="p-1 rounded-md bg-slate-50 border border-slate-200 text-[9.5px]">
                <span className="font-bold text-slate-900 block truncate">{c.title || c.ruleNumber || c.name}</span>
                <span className="text-slate-600 block line-clamp-1">{c.body || c.explanation || c.suffix}</span>
              </div>
            ))}
          </div>
        )}

        {/* Hybrid Flow / Chain / Bullets */}
        {layoutType === "hybrid_flow" && (
          <div className="space-y-1">
            {data.chain && (
              <div className="flex items-center gap-1 overflow-x-auto text-[9px] font-bold">
                {data.chain.slice(0, 4).map((item: any, iIdx: number) => (
                  <React.Fragment key={iIdx}>
                    <span className="px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-900 truncate">
                      {item.label}
                    </span>
                    {iIdx < Math.min(data.chain.length, 4) - 1 && <ArrowRight className="w-2.5 h-2.5 text-slate-400 shrink-0" />}
                  </React.Fragment>
                ))}
              </div>
            )}
            {data.definitionBody && (
              <p className="text-[9.5px] text-slate-700 leading-snug line-clamp-2">
                {data.definitionBody}
              </p>
            )}
            {data.rootWords && (
              <div className="flex flex-wrap gap-1">
                {data.rootWords.slice(0, 6).map((rw: any, rIdx: number) => (
                  <span key={rIdx} className="px-1 py-0.2 rounded bg-sky-50 text-sky-900 border border-sky-200 text-[9px] font-mono font-bold">
                    {rw.c}: {rw.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Fallback General Summary Bullets */}
        {data.bullets && (
          <ul className="space-y-0.5 text-[9.5px] text-slate-600">
            {data.bullets.slice(0, 3).map((b: string, bIdx: number) => (
              <li key={bIdx} className="flex items-start gap-1 leading-snug">
                <CheckCircle2 className="w-2.5 h-2.5 text-[#796AEF] shrink-0 mt-0.5" />
                <span className="line-clamp-1">{b}</span>
              </li>
            ))}
          </ul>
        )}

        {/* High-Yield Trap / Callout Box */}
        {data.trap && (
          <div className="p-1 rounded-md bg-rose-50 border border-rose-200 text-[9px] leading-tight space-y-0.5">
            <span className="font-bold text-rose-800 flex items-center gap-1">
              <AlertTriangle className="w-2.5 h-2.5 text-rose-600" />
              <span>Trap:</span>
            </span>
            <p className="text-rose-900 line-clamp-2">{data.trap}</p>
          </div>
        )}

        {/* Key Takeaway / Tip */}
        {data.takeaway && !data.trap && (
          <div className="p-1 rounded-md bg-emerald-50 border border-emerald-200 text-[9px] leading-tight">
            <span className="font-bold text-emerald-800">Key Takeaway: </span>
            <span className="text-emerald-900 line-clamp-2">{data.takeaway}</span>
          </div>
        )}
      </div>
    </div>
  );
};
