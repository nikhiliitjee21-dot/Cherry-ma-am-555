import React from "react";
import { Thermometer, Gauge, Sparkles, AlertTriangle, Layers, Flame, CheckCircle2, XCircle } from "lucide-react";
import { renderKatexNode } from "../../katexUtils";

export interface FavourableConditionItem {
  iconType?: "temp" | "pressure" | "catalyst" | "promoter" | "ratio";
  label: string;
  value: string;
  notes?: string;
}

export interface InfographicFavourableConditionsProps {
  reactants?: string;
  reactionLatex?: string;
  reactionNote?: string;
  conditions?: FavourableConditionItem[];
  precautions?: string[];
  unsuitableWarning?: {
    title: string;
    description: string;
  };
  collectionMethod?: {
    method: string;
    reason: string;
  };
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

export const InfographicFavourableConditions: React.FC<InfographicFavourableConditionsProps> = ({
  reactants,
  reactionLatex,
  reactionNote,
  conditions,
  precautions,
  unsuitableWarning,
  collectionMethod,
  renderKatex = renderKatexNode,
}) => {
  const renderConditionIcon = (type?: string) => {
    switch (type) {
      case "temp":
        return <Thermometer className="w-4 h-4 text-rose-500 shrink-0" />;
      case "pressure":
        return <Gauge className="w-4 h-4 text-sky-600 shrink-0" />;
      case "catalyst":
        return <Layers className="w-4 h-4 text-indigo-600 shrink-0" />;
      case "promoter":
        return <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />;
      default:
        return <Flame className="w-4 h-4 text-emerald-600 shrink-0" />;
    }
  };

  return (
    <div className="space-y-2.5 text-left text-xs">
      {/* 1. Reactants & Balanced Reaction Equation Box */}
      {(reactants || reactionLatex) && (
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1.5">
          {reactants && (
            <div className="flex items-start gap-1.5 text-[11px] text-slate-800">
              <span className="w-2 h-2 rounded-full bg-[#796AEF] mt-1 shrink-0" />
              <span>
                <strong className="font-bold text-slate-900">Reactants: </strong>
                {reactants}
              </span>
            </div>
          )}

          {reactionLatex && (
            <div className="p-2 rounded-lg bg-white border border-slate-200 shadow-3xs text-center font-bold">
              {renderKatex(reactionLatex, true)}
              {reactionNote && (
                <span className="text-[10px] text-slate-500 block pt-0.5 font-normal italic">
                  ({reactionNote})
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. Side-by-side: Favourable Conditions Table & Collection Method */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-stretch">
        {conditions && conditions.length > 0 && (
          <div className={`${collectionMethod ? "md:col-span-8" : "md:col-span-12"} rounded-xl border border-slate-200 overflow-hidden bg-white shadow-3xs`}>
            <div className="bg-amber-500/10 px-3 py-1 border-b border-amber-200 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-amber-900 tracking-wider">
                FAVOURABLE CONDITIONS
              </span>
              <span className="text-[9px] text-amber-700 font-medium">OPTIMAL YIELD</span>
            </div>
            <div className="divide-y divide-slate-100 text-[11px]">
              {conditions.map((cond, cIdx) => (
                <div key={cIdx} className="grid grid-cols-12 p-1.5 px-3 items-center hover:bg-slate-50 transition-colors">
                  <div className="col-span-4 flex items-center gap-1.5 font-semibold text-slate-700">
                    {renderConditionIcon(cond.iconType)}
                    <span>{cond.label}</span>
                  </div>
                  <div className="col-span-8 font-bold text-slate-900 font-mono">
                    {cond.value}
                    {cond.notes && (
                      <span className="text-[9.5px] font-sans font-normal text-slate-500 block">
                        {cond.notes}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {collectionMethod && (
          <div className="md:col-span-4 rounded-xl border border-sky-200 bg-sky-50/60 p-2.5 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black uppercase text-sky-800 tracking-wider block mb-1">
                COLLECTION METHOD
              </span>
              <p className="text-[11px] font-bold text-slate-900 leading-snug">
                {collectionMethod.method}
              </p>
              <p className="text-[10px] text-slate-600 mt-1 leading-normal">
                {collectionMethod.reason}
              </p>
            </div>
            <div className="flex items-center gap-1 text-[9px] text-sky-700 font-semibold pt-1">
              <CheckCircle2 className="w-3 h-3 text-sky-600 shrink-0" />
              <span>Standard Laboratory Technique</span>
            </div>
          </div>
        )}
      </div>

      {/* 3. Precautions Bullet Points */}
      {precautions && precautions.length > 0 && (
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
          <span className="text-[10px] font-black text-slate-700 uppercase tracking-wide block">
            PRECAUTIONS & DRYING TECHNIQUE:
          </span>
          <ul className="space-y-1 text-[10.5px] text-slate-700">
            {precautions.map((p, pIdx) => (
              <li key={pIdx} className="flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 4. Unsuitable Reagents Red Alert Warning (Matching Reference 1 conc H2SO4 Alert) */}
      {unsuitableWarning && (
        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200/90 flex items-start gap-2 shadow-3xs">
          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="text-[10.5px]">
            <span className="font-bold text-rose-950 block">
              {unsuitableWarning.title}
            </span>
            <span className="text-rose-800 leading-snug">
              {unsuitableWarning.description}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
