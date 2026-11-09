import React, { useState } from "react";
import { ChevronDown, ChevronUp, Sparkles, AlertTriangle, ArrowRight } from "lucide-react";
import { ChapterSubtopicInsight } from "../../../types";
import { renderKatexNode } from "../../infographic/katexUtils";

interface SubtopicAccordionItemProps {
  subtopic: ChapterSubtopicInsight;
  isExpanded?: boolean;
  onToggle?: () => void;
}

export const SubtopicAccordionItem: React.FC<SubtopicAccordionItemProps> = ({
  subtopic,
  isExpanded,
  onToggle,
}) => {
  const [internalExpanded, setInternalExpanded] = useState(false);
  const expanded = isExpanded !== undefined ? isExpanded : internalExpanded;
  const toggle = onToggle || (() => setInternalExpanded((prev) => !prev));

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-2xs transition-all hover:border-indigo-200">
      {/* Header Bar */}
      <button
        type="button"
        onClick={toggle}
        className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors cursor-pointer select-none gap-3"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-6 h-6 rounded-lg bg-indigo-50 border border-indigo-100 text-[#796AEF] text-xs font-bold flex items-center justify-center shrink-0">
            {subtopic.topicNumber}
          </span>
          <span className="text-xs sm:text-sm font-bold text-slate-900 leading-snug break-words">
            {subtopic.title}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {subtopic.formulasAndEquations?.length > 0 && (
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
              {subtopic.formulasAndEquations.length} eq
            </span>
          )}
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </button>

      {/* Expanded Subtopic Content */}
      {expanded && (
        <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3.5 text-left animate-fade-in">
          {/* 1. Core Principle / Law (Clean Left-Accent Callout) */}
          <div className="border-l-3 border-[#796AEF] bg-indigo-50/30 pl-3 py-1.5 rounded-r-xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#796AEF] block mb-0.5">
              Core Principle / Law
            </span>
            <p className="text-xs text-slate-800 font-medium leading-relaxed">
              {subtopic.corePrinciple}
            </p>
          </div>

          {/* 2. Formulas & Equations */}
          {subtopic.formulasAndEquations && subtopic.formulasAndEquations.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                Governing Equations ({subtopic.formulasAndEquations.length})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {subtopic.formulasAndEquations.map((f, i) => (
                  <div key={i} className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-2.5 space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-800">
                      {f.name}
                    </div>
                    <div className="text-center font-mono text-xs text-[#796AEF] py-1 bg-white rounded-lg border border-slate-100 shadow-2xs overflow-x-auto">
                      {renderKatexNode(f.latex, false)}
                    </div>
                    {f.variables && (
                      <p className="text-[10px] text-slate-500 leading-tight">
                        <span className="font-semibold text-slate-600">Vars:</span> {f.variables}
                      </p>
                    )}
                    {f.conditions && (
                      <p className="text-[9.5px] text-indigo-700 font-medium bg-indigo-50/70 px-1.5 py-0.5 rounded border border-indigo-100/60 inline-block">
                        Condition: {f.conditions}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Observations & Key Values */}
          {subtopic.keyObservationsAndValues && subtopic.keyObservationsAndValues.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                Key Values & Observations
              </span>
              <ul className="space-y-1 bg-slate-50/50 p-2.5 rounded-xl border border-slate-100">
                {subtopic.keyObservationsAndValues.map((obs, i) => (
                  <li key={i} className="text-[11px] text-slate-700 flex items-start gap-1.5 leading-snug">
                    <span className="text-emerald-500 font-bold shrink-0">•</span>
                    <span>{obs}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 4. Boundary Conditions */}
          {subtopic.boundaryConditions && subtopic.boundaryConditions.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                Boundary Conditions & Limits
              </span>
              <div className="space-y-1.5">
                {subtopic.boundaryConditions.map((b, i) => (
                  <div key={i} className="flex items-start gap-2 bg-amber-50/30 border border-amber-200/50 p-2 rounded-xl text-[11px]">
                    <span className="font-bold text-amber-900 shrink-0">{b.condition}:</span>
                    <span className="text-slate-700 flex-1">{b.outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Exam Pitfalls & Traps */}
          {subtopic.examTrapsAndTips && subtopic.examTrapsAndTips.length > 0 && (
            <div className="bg-rose-50/40 border border-rose-200/60 rounded-xl p-3 space-y-2">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                <span>Exam Trap Alert</span>
              </span>
              {subtopic.examTrapsAndTips.map((t, i) => (
                <div key={i} className="space-y-1 text-[11px] bg-white p-2.5 rounded-lg border border-rose-100/80 shadow-2xs">
                  <div className="text-rose-700 font-semibold flex items-start gap-1.5">
                    <span className="shrink-0">❌</span>
                    <span>{t.trap}</span>
                  </div>
                  <div className="text-emerald-700 font-semibold flex items-start gap-1.5">
                    <span className="shrink-0">✅</span>
                    <span>{t.correction}</span>
                  </div>
                  {t.tip && (
                    <div className="text-[10px] text-slate-500 italic pl-5 pt-0.5">
                      💡 Tip: {t.tip}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
