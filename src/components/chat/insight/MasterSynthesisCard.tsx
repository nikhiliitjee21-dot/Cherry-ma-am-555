import React, { useState } from "react";
import { BookOpen, AlertOctagon, Zap, ChevronDown, ChevronUp } from "lucide-react";
import { ChapterMasterSynthesis } from "../../../types";
import { renderKatexNode } from "../../infographic/katexUtils";

interface MasterSynthesisCardProps {
  synthesis: ChapterMasterSynthesis;
}

export const MasterSynthesisCard: React.FC<MasterSynthesisCardProps> = ({ synthesis }) => {
  const [isOpen, setIsOpen] = useState(true);

  if (!synthesis) return null;
  const { allFormulasRegistry = [], criticalExceptionsAndTraps = [], oneGlanceSummary = [] } = synthesis;

  if (allFormulasRegistry.length === 0 && criticalExceptionsAndTraps.length === 0 && oneGlanceSummary.length === 0) {
    return null;
  }

  return (
    <div className="bg-slate-50/60 border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs text-left">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-100/60 transition-colors cursor-pointer select-none"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#796AEF] text-white flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900">
              Chapter Master Synthesis
            </h4>
            <p className="text-[10px] text-slate-500 font-medium">
              Consolidated equations, blindspots & recall keys
            </p>
          </div>
        </div>
        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-1 border-t border-slate-200/60 space-y-3.5 animate-fade-in">
          {/* 1. All Formulas Registry */}
          {allFormulasRegistry.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                Consolidated Equations ({allFormulasRegistry.length})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {allFormulasRegistry.map((item, idx) => (
                  <div key={idx} className="bg-white p-2.5 rounded-xl border border-slate-200/70 shadow-2xs space-y-1">
                    <div className="flex items-center justify-between gap-1 text-[10.5px] font-bold text-slate-700">
                      <span className="truncate">{item.name}</span>
                      {item.topicRef && (
                        <span className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-normal shrink-0">
                          {item.topicRef}
                        </span>
                      )}
                    </div>
                    <div className="text-center font-mono text-xs text-[#796AEF] py-1 bg-slate-50/50 rounded-lg overflow-x-auto">
                      {renderKatexNode(item.latex, false)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Critical Exceptions and Traps */}
          {criticalExceptionsAndTraps.length > 0 && (
            <div className="bg-rose-50/40 border border-rose-200/60 rounded-xl p-3 space-y-2">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1">
                <AlertOctagon className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                <span>Chapter-Wide Blindspots & Traps</span>
              </span>
              <div className="space-y-1.5">
                {criticalExceptionsAndTraps.map((trap, i) => (
                  <div key={i} className="text-[11px] bg-white p-2.5 rounded-lg border border-rose-100 shadow-2xs space-y-0.5">
                    <div className="font-bold text-rose-800 flex items-center gap-1">
                      <span>⚠️</span>
                      <span>{trap.trapOrException}</span>
                    </div>
                    <p className="text-slate-600 pl-4">{trap.correction}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. 10-Second Recall Points */}
          {oneGlanceSummary.length > 0 && (
            <div className="bg-amber-50/40 border border-amber-200/60 rounded-xl p-3 space-y-1.5">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>10-Second Master Recall Key</span>
              </span>
              <ul className="space-y-1.5">
                {oneGlanceSummary.map((point, i) => (
                  <li key={i} className="text-[11px] text-amber-950 font-medium flex items-start gap-2 leading-snug">
                    <span className="text-amber-500 font-bold shrink-0">★</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
