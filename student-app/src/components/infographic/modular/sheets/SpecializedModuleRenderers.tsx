import React from "react";
import { CheckCircle2, AlertTriangle, Layers, FlaskConical, Thermometer, Gauge, Sparkles } from "lucide-react";

export interface SpecializedModuleRenderersProps {
  layoutType: string;
  data: any;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

/**
 * SpecializedModuleRenderers
 * Modular renderer for domain-specific infographic sections (occurrence, forms, reactions, conditions, roadmaps)
 * Strictly modular and < 200 LOC.
 */
export const SpecializedModuleRenderers: React.FC<SpecializedModuleRenderersProps> = ({
  layoutType,
  data,
  renderKatex,
}) => {
  // 1. Occurrence & Physical Forms Layout
  if (layoutType === "occurrence_forms" || data.occurrenceItems || data.formItems) {
    if (data.occurrenceItems) {
      return (
        <div className="space-y-1 text-[8.5px]">
          <div className="grid grid-cols-2 gap-1">
            {data.occurrenceItems.slice(0, 2).map((item: any, i: number) => (
              <div key={i} className="p-1.5 rounded-lg bg-emerald-50/70 border border-emerald-200/80">
                <span className="font-bold text-emerald-950 block text-[9px]">{item.title}</span>
                <p className="text-slate-700 leading-tight mt-0.5">{item.description}</p>
              </div>
            ))}
          </div>
          {data.occurrenceItems[2] && (
            <div className="p-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700">
              <span className="font-bold text-slate-900">{data.occurrenceItems[2].title}: </span>
              <span>{data.occurrenceItems[2].description}</span>
            </div>
          )}
        </div>
      );
    }

    if (data.formItems) {
      return (
        <div className="grid grid-cols-2 gap-1 text-[8.5px]">
          {data.formItems.slice(0, 4).map((f: any, i: number) => (
            <div key={i} className="p-1.5 rounded-lg bg-purple-50/70 border border-purple-200/80">
              <div className="flex items-center justify-between mb-0.5">
                <span className="font-bold text-purple-950 text-[9px] truncate">{f.title}</span>
                {f.badgeLabel && (
                  <span className="text-[7.5px] font-mono px-1 py-0.2 rounded bg-purple-200 text-purple-900 font-bold shrink-0">
                    {f.badgeLabel}
                  </span>
                )}
              </div>
              <p className="text-slate-700 leading-tight line-clamp-2">{f.description}</p>
            </div>
          ))}
        </div>
      );
    }
  }

  // 2. Favourable Conditions & Laboratory Preparation Layout
  if (layoutType === "favourable_conditions" || data.conditions || data.reactionLatex) {
    return (
      <div className="space-y-1 text-[8.5px]">
        {data.reactionLatex && renderKatex && (
          <div className="p-1 rounded bg-slate-100 border border-slate-200 text-center font-mono overflow-x-auto">
            {renderKatex(data.reactionLatex, false)}
          </div>
        )}

        {/* Industrial Conditions Matrix */}
        {data.conditions && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 text-[8px]">
            {data.conditions.slice(0, 4).map((c: any, i: number) => (
              <div key={i} className="p-1 rounded bg-amber-50/80 border border-amber-200 text-center">
                <span className="font-bold uppercase text-amber-900 block truncate">{c.label}</span>
                <span className="font-black text-indigo-950 block text-[9px]">{c.value}</span>
                {c.notes && <span className="text-slate-600 block text-[7px] truncate">{c.notes}</span>}
              </div>
            ))}
          </div>
        )}

        {/* Lab Prep Details */}
        {data.reactants && (
          <div className="p-1 rounded bg-sky-50/80 border border-sky-200 text-slate-800">
            <span className="font-bold text-sky-950">Reactants: </span>
            <span>{data.reactants}</span>
          </div>
        )}

        {data.precautions && (
          <div className="text-[8px] text-slate-700 space-y-0.5">
            {data.precautions.slice(0, 2).map((p: string, idx: number) => (
              <div key={idx} className="flex items-start gap-1">
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{p}</span>
              </div>
            ))}
          </div>
        )}

        {data.unsuitableWarning && (
          <div className="p-1 rounded bg-rose-50 border border-rose-200 text-[8px] text-rose-900 flex items-start gap-1">
            <AlertTriangle className="w-3 h-3 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block text-rose-950">{data.unsuitableWarning.title}</span>
              <span>{data.unsuitableWarning.description}</span>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 3. Strategic Roadmap / Worked Examples Layout
  if (layoutType === "strategic_roadmap" || data.steps || data.workedExample) {
    return (
      <div className="space-y-1 text-[8.5px]">
        {data.steps && (
          <div className="space-y-0.5 text-slate-700">
            {data.steps.slice(0, 4).map((step: string, i: number) => (
              <div key={i} className="flex items-start gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0 mt-1" />
                <span>{step}</span>
              </div>
            ))}
          </div>
        )}

        {data.workedExample && (
          <div className="p-1.5 rounded-lg bg-indigo-50/90 border border-indigo-200 text-indigo-950 space-y-0.5">
            <div className="flex items-center justify-between">
              <span className="font-bold uppercase text-[8px] text-indigo-700">Worked Example</span>
              <span className="font-mono font-bold text-[8.5px]">{data.workedExample.name}</span>
            </div>
            {data.workedExample.finalStructure && (
              <div className="p-1 rounded bg-white font-mono text-[8px] text-indigo-900 border border-indigo-200/80 text-center font-bold">
                {data.workedExample.finalStructure}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default SpecializedModuleRenderers;
