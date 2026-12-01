import React from "react";
import { Sparkles, AlertTriangle, Lightbulb, CheckCircle2 } from "lucide-react";
import { UnifiedPosterModule, UnifiedPosterDomain } from "../../../../types/unifiedInfographicTypes";
import { renderKatexNode } from "../../katexUtils";
import { SpecializedModuleRenderers } from "./SpecializedModuleRenderers";

export interface A4ModuleRendererProps {
  mod: UnifiedPosterModule;
  domain: UnifiedPosterDomain;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

export const A4ModuleRenderer: React.FC<A4ModuleRendererProps> = ({
  mod,
  renderKatex = renderKatexNode,
}) => {
  const { title, subtitle, number, layoutType, data, colorTheme, badgeText } = mod;

  const getThemeHeader = () => {
    switch (colorTheme) {
      case "emerald":
        return { bg: "bg-[#064E3B]", text: "text-white", border: "border-emerald-200" };
      case "rose":
        return { bg: "bg-[#881337]", text: "text-white", border: "border-rose-200" };
      case "purple":
        return { bg: "bg-[#4C1D95]", text: "text-white", border: "border-purple-200" };
      case "cyan":
        return { bg: "bg-[#0E7490]", text: "text-white", border: "border-sky-200" };
      case "amber":
        return { bg: "bg-[#B45309]", text: "text-white", border: "border-amber-200" };
      case "navy":
      default:
        return { bg: "bg-[#0B3B60]", text: "text-white", border: "border-slate-200" };
    }
  };

  const theme = getThemeHeader();

  return (
    <div className={`w-full bg-white rounded-xl border ${theme.border} p-2 shadow-2xs flex flex-col justify-between overflow-hidden text-left`}>
      {/* 1. Header Bar with Section Number and Title */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-1 mb-1">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className={`${theme.bg} ${theme.text} text-[10px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider shrink-0`}>
            {number}.
          </span>
          <div className="min-w-0">
            <h3 className="text-[10.5px] font-black uppercase text-slate-900 tracking-tight truncate leading-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[8.5px] text-slate-500 truncate leading-tight">{subtitle}</p>
            )}
          </div>
        </div>
        {badgeText && (
          <span className="text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
            {badgeText}
          </span>
        )}
      </div>

      {/* 2. Content Body */}
      <div className="space-y-1 text-xs flex-1">
        {/* Metrics Strip */}
        {(layoutType === "metrics_strip" || data.metrics) && data.metrics && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 text-center">
            {data.metrics.map((m: any, i: number) => (
              <div key={i} className="p-1 rounded-lg bg-sky-50/70 border border-sky-200/80">
                <span className="text-[8px] font-bold uppercase text-slate-500 block truncate">{m.label}</span>
                <span className="text-[11px] font-black text-indigo-900 block font-mono leading-tight">{m.value}</span>
                {m.note && <span className="text-[7.5px] text-slate-600 block truncate">{m.note}</span>}
              </div>
            ))}
          </div>
        )}

        {/* Systematic Table (Anatomical Stages, Formula Tables, etc.) */}
        {layoutType === "systematic_table" && data.headers && data.rows && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 text-[8.5px]">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  {data.headers.map((h: string, i: number) => (
                    <th key={i} className="p-1 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.rows.slice(0, 6).map((row: any, rIdx: number) => (
                  <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                    {row.cols ? (
                      row.cols.map((c: string, cIdx: number) => (
                        <td key={cIdx} className={`p-1 ${cIdx === 0 ? "font-bold text-slate-900" : "text-slate-700"}`}>
                          {c}
                        </td>
                      ))
                    ) : (
                      <>
                        <td className="p-1 font-bold text-slate-900">{row.col1 || row.rule}</td>
                        <td className="p-1 text-slate-700">{row.col2 || row.meaning}</td>
                        <td className="p-1 font-mono text-indigo-700">{row.col3 || row.example}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Contrast Grid (Inhalation vs Exhalation, Concept A vs Concept B) */}
        {layoutType === "contrast_grid" && data.conceptA && data.conceptB && (
          <div className="grid grid-cols-2 gap-1.5 text-[8.5px]">
            <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-1.5 space-y-0.5">
              <span className="font-bold text-sky-950 block text-[9.5px]">
                {data.conceptA.title || data.conceptA.name}
              </span>
              <p className="text-sky-800 leading-tight">
                {data.conceptA.definition || data.conceptA.description}
              </p>
              {data.conceptA.dependsOn && (
                <p className="text-slate-700 text-[8px]">
                  <b>Mechanism: </b>{data.conceptA.dependsOn}
                </p>
              )}
              {data.conceptA.points && (
                <ul className="space-y-0.2 text-[8px] text-slate-700 pt-0.5">
                  {data.conceptA.points.slice(0, 3).map((p: string, i: number) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-1.5 space-y-0.5">
              <span className="font-bold text-amber-950 block text-[9.5px]">
                {data.conceptB.title || data.conceptB.name}
              </span>
              <p className="text-amber-800 leading-tight">
                {data.conceptB.definition || data.conceptB.description}
              </p>
              {data.conceptB.dependsOn && (
                <p className="text-slate-700 text-[8px]">
                  <b>Mechanism: </b>{data.conceptB.dependsOn}
                </p>
              )}
              {data.conceptB.points && (
                <ul className="space-y-0.2 text-[8px] text-slate-700 pt-0.5">
                  {data.conceptB.points.slice(0, 3).map((p: string, i: number) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Formula Matrix (Cellular Respiration, Equations, Laws) */}
        {(layoutType === "formula_matrix" || data.formulaLatex) && (
          <div className="space-y-1">
            {data.formulaLatex && (
              <div className="bg-indigo-50/80 border border-indigo-200/90 rounded-lg py-1 px-2 text-center overflow-x-auto">
                <span className="text-xs font-bold text-indigo-950 inline-block font-mono">
                  {renderKatex(data.formulaLatex, false)}
                </span>
              </div>
            )}
            {data.variablesExplanation && (
              <p className="text-[8.5px] text-slate-600 leading-tight">
                <span className="font-bold text-slate-800">Biochemical Basis: </span>
                {data.variablesExplanation}
              </p>
            )}
            {data.insightPoints && (
              <ul className="space-y-0.5 text-[8.5px] text-slate-700">
                {data.insightPoints.slice(0, 3).map((pt: string, i: number) => (
                  <li key={i} className="flex items-start gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
            {data.numericalPatterns && (
              <div className="grid grid-cols-2 gap-1 text-[8px] pt-0.5">
                {data.numericalPatterns.slice(0, 2).map((np: any, i: number) => (
                  <div key={i} className="p-1 rounded bg-slate-50 border border-slate-200 font-mono text-center">
                    {renderKatex(np.formulaLatex || np)}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Classified Cards (High-Yield Traps, Rules, Categories) */}
        {layoutType === "classified_cards" && (data.cards || data.rules || data.categories) && (
          <div className="grid grid-cols-2 gap-1 text-[8.5px]">
            {(data.cards || data.rules || data.categories || []).slice(0, 4).map((c: any, cIdx: number) => (
              <div key={cIdx} className="p-1.5 rounded-lg bg-rose-50/60 border border-rose-200/80 space-y-0.5">
                <span className="font-bold text-rose-900 block truncate text-[9px]">
                  {c.badge || c.title || c.ruleNumber || c.name}
                </span>
                {c.condition && <p className="text-slate-600 text-[8px] line-clamp-1">{c.condition}</p>}
                {c.examples && (
                  <ul className="text-[7.5px] text-slate-700 space-y-0.2">
                    {c.examples.slice(0, 2).map((ex: string, eIdx: number) => (
                      <li key={eIdx}>• {ex}</li>
                    ))}
                  </ul>
                )}
                {c.desc && <p className="text-slate-600 text-[8px] line-clamp-2">{c.desc}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Specialized Domain Layouts (Occurrence, Forms, Reactions, Conditions, Roadmaps) */}
        <SpecializedModuleRenderers layoutType={layoutType} data={data} renderKatex={renderKatex} />

        {/* Common vs IUPAC and Root Words */}
        {data.commonVsIupac && (
          <div className="grid grid-cols-2 gap-1 text-[8px]">
            {data.commonVsIupac.map((item: any, idx: number) => (
              <div key={idx} className="p-1 rounded bg-slate-50 border border-slate-200">
                <span className="font-bold text-indigo-950 block">{item.system}</span>
                <p className="text-slate-600 leading-tight">{item.points?.[0]}</p>
              </div>
            ))}
          </div>
        )}

        {data.rootWords && (
          <div className="flex flex-wrap gap-1 text-[7.5px] font-mono pt-0.5">
            {data.rootWords.slice(0, 8).map((rw: any, i: number) => (
              <span key={i} className="px-1 py-0.2 rounded bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold">
                {rw.c}={rw.name}
              </span>
            ))}
          </div>
        )}

        {/* Isomer Types */}
        {data.isomerTypes && (
          <div className="grid grid-cols-2 gap-1 text-[8px]">
            {data.isomerTypes.slice(0, 4).map((iso: any, i: number) => (
              <div key={i} className="p-1 rounded bg-purple-50/70 border border-purple-200/80">
                <span className="font-bold text-purple-950 block">{iso.type}</span>
                <p className="text-slate-600 text-[7.5px] line-clamp-1">{iso.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Hybrid Flow (Common vs IUPAC, Bullets, Definitions) */}
        {layoutType === "hybrid_flow" && (
          <div className="space-y-1 text-[8.5px]">
            {data.definitionBody && <p className="text-slate-700 leading-snug">{data.definitionBody}</p>}
            {data.bullets && (
              <ul className="space-y-0.5 text-slate-700">
                {data.bullets.slice(0, 4).map((b: string, i: number) => (
                  <li key={i} className="flex items-start gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5 text-[#796AEF] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Callouts (Trap, Note, Takeaway) */}
        {data.trap && (
          <div className="p-1 rounded bg-rose-50 border border-rose-200 text-[8px] text-rose-900 flex items-start gap-1">
            <AlertTriangle className="w-2.5 h-2.5 text-rose-600 shrink-0 mt-0.5" />
            <span><b>Trap: </b>{data.trap}</span>
          </div>
        )}
        {data.takeaway && !data.trap && (
          <div className="p-1 rounded bg-emerald-50 border border-emerald-200 text-[8px] text-emerald-900 flex items-start gap-1">
            <Lightbulb className="w-2.5 h-2.5 text-emerald-600 shrink-0 mt-0.5" />
            <span><b>Takeaway: </b>{data.takeaway}</span>
          </div>
        )}
      </div>
    </div>
  );
};
