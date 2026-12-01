import React from "react";
import { Check, X, ShieldAlert, Sparkles, Layers } from "lucide-react";

export interface ClassifiedCardItem {
  title?: string;
  name?: string;
  header?: string;
  badge?: string;
  desc?: string;
  punchySentence?: string;
  punchyInsight?: string;
  condition?: string;
  examples?: string[];
  example?: string;
  icon?: string;
  arena?: string;
  pull?: string[];
  push?: string[];
  color?: string;
}

export interface InfographicClassifiedCardsProps {
  cards?: ClassifiedCardItem[];
  rules?: Array<{ num: number; title: string; desc: string }>;
  categories?: Array<{ arena: string; pull: string[]; push: string[] }>;
  isomerTypes?: Array<{ type: string; desc: string; example: string }>;
  metrics?: Array<{ label: string; value: string; note: string }>;
}

export const InfographicClassifiedCards: React.FC<InfographicClassifiedCardsProps> = ({
  cards,
  rules,
  categories,
  isomerTypes,
  metrics,
}) => {
  // If metrics strip (e.g. Eye diameter, near point, etc.)
  if (metrics && metrics.length > 0) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {metrics.map((m, i) => (
          <div
            key={i}
            className="p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs text-center flex flex-col justify-between gap-1 hover:border-cyan-300 transition-all"
          >
            <span className="text-[10.5px] font-medium text-slate-600 line-clamp-2">
              {m.label}
            </span>
            <span className="text-base sm:text-lg font-black text-cyan-800 tracking-tight">
              {m.value}
            </span>
            <span className="text-[9.5px] font-semibold text-slate-500 bg-slate-50 py-0.5 px-1.5 rounded border border-slate-200/60">
              {m.note}
            </span>
          </div>
        ))}
      </div>
    );
  }

  // If rules cards (e.g. IUPAC 4 rules)
  if (rules && rules.length > 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {rules.map((r, i) => (
          <div
            key={i}
            className="p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex flex-col gap-1.5 hover:border-purple-300 transition-all"
          >
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                {r.num}
              </span>
              <h5 className="text-xs font-bold text-slate-900 truncate">{r.title}</h5>
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">{r.desc}</p>
          </div>
        ))}
      </div>
    );
  }

  // If categories with pull/push factors (Human Migration)
  if (categories && categories.length > 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex flex-col gap-2.5"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 border-b border-slate-100 pb-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span>{cat.arena}</span>
            </div>

            {/* Pull Factors (Green) */}
            <div className="space-y-1">
              <span className="text-[9.5px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-block">
                PULL FACTORS
              </span>
              <ul className="space-y-0.5 text-[11px] text-slate-700 pl-1">
                {cat.pull.map((item, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-1">
                    <Check className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Push Factors (Red) */}
            <div className="space-y-1 pt-1.5 border-t border-slate-100">
              <span className="text-[9.5px] font-bold uppercase tracking-wider text-rose-800 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 inline-block">
                PUSH FACTORS
              </span>
              <ul className="space-y-0.5 text-[11px] text-slate-700 pl-1">
                {cat.push.map((item, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-1">
                    <X className="w-3 h-3 text-rose-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // If structural isomerism types
  if (isomerTypes && isomerTypes.length > 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {isomerTypes.map((iso, i) => (
          <div
            key={i}
            className="p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between gap-1.5"
          >
            <div>
              <h5 className="text-xs font-bold text-indigo-900">{iso.type}</h5>
              <p className="text-[11px] text-slate-600 leading-snug mt-0.5">{iso.desc}</p>
            </div>
            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/70 text-[10.5px] text-slate-800 font-mono">
              <span className="font-sans font-bold text-slate-500 block text-[9.5px] uppercase">
                Example:
              </span>
              {iso.example}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // General cards fallback
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
      {(cards || []).map((card, i) => (
        <div
          key={i}
          className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between gap-2"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h5 className="text-xs font-bold text-slate-900">
                {card.title || card.header || card.name || card.badge || "Key Insight"}
              </h5>
              {card.badge && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {card.badge}
                </span>
              )}
            </div>
            {(card.desc || card.punchySentence || card.punchyInsight) && (
              <p className="text-[11px] text-slate-600 leading-snug">
                {card.desc || card.punchySentence || card.punchyInsight}
              </p>
            )}
            {card.condition && (
              <p className="text-[11px] font-medium text-slate-700 mt-1">
                {card.condition}
              </p>
            )}
          </div>

          {card.examples && card.examples.length > 0 && (
            <div className="pt-1.5 border-t border-slate-100 flex flex-wrap gap-1 text-[10px]">
              {card.examples.map((ex, eIdx) => (
                <span
                  key={eIdx}
                  className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-medium"
                >
                  {ex}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
