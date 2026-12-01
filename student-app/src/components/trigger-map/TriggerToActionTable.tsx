import React from "react";
import { AlertTriangle, Compass, CheckCircle2, Circle } from "lucide-react";
import { TriggerToActionItem } from "../../types/triggerToActionTypes";

interface TriggerToActionTableProps {
  triggers: TriggerToActionItem[];
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
}

export const TriggerToActionTable: React.FC<TriggerToActionTableProps> = ({
  triggers,
  masteredIds,
  onToggleMastered,
}) => {
  if (triggers.length === 0) {
    return (
      <div className="py-12 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
        <p className="text-sm font-medium">No triggers match your search query.</p>
        <p className="text-xs text-slate-500 mt-1">Try searching for keywords like "roots", "shadow", "tangent", or "median".</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl">
      {/* Desktop & Tablet Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800/90 text-[11px] uppercase tracking-wider text-slate-300 border-b border-slate-700/80 font-bold">
              <th className="py-3 px-4 w-12 text-center">Status</th>
              <th className="py-3 px-4 w-44">Chapter & Domain</th>
              <th className="py-3 px-4 w-60">The 'Trigger Word' / Condition</th>
              <th className="py-3 px-5">Immediate First Step (Line / Diagram)</th>
              <th className="py-3 px-5 w-72">Core Formula / Theorem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-xs">
            {triggers.map((item, idx) => {
              const isMastered = masteredIds.has(item.id);
              return (
                <tr
                  key={item.id || idx}
                  className={`transition-colors hover:bg-slate-800/40 ${
                    isMastered ? "bg-emerald-950/15" : ""
                  }`}
                >
                  {/* Status Checkbox */}
                  <td className="py-3.5 px-3 text-center align-top">
                    <button
                      onClick={() => onToggleMastered(item.id)}
                      title={isMastered ? "Mark as Unmastered" : "Mark as Mastered"}
                      className="cursor-pointer text-slate-400 hover:text-emerald-400 transition-colors pt-0.5"
                    >
                      {isMastered ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-600 hover:text-slate-400" />
                      )}
                    </button>
                  </td>

                  {/* Col 1: Chapter Name */}
                  <td className="py-3.5 px-4 align-top">
                    <div className="font-semibold text-slate-200">{item.chapterName}</div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/60 font-medium">
                        {item.category}
                      </span>
                      {item.marksTypical && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold border border-amber-500/20">
                          {item.marksTypical}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Col 2: Trigger Word / Condition */}
                  <td className="py-3.5 px-4 align-top">
                    <div className="inline-block px-2.5 py-1 rounded-lg bg-amber-400/10 border border-amber-400/30 text-amber-200 font-semibold tracking-wide shadow-sm">
                      "{item.triggerPhrase}"
                    </div>
                    {item.frequencyLevel && (
                      <div className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {item.frequencyLevel}
                      </div>
                    )}
                  </td>

                  {/* Col 3: Immediate First Step */}
                  <td className="py-3.5 px-5 align-top space-y-2">
                    <div className="text-slate-200 leading-relaxed font-medium">
                      {item.immediateFirstStep}
                    </div>
                    {item.diagramSketchGuide && (
                      <div className="flex items-start gap-1.5 text-[11px] text-cyan-300/90 bg-cyan-950/30 border border-cyan-800/40 rounded-lg p-2">
                        <Compass className="w-3.5 h-3.5 shrink-0 text-cyan-400 mt-0.5" />
                        <span><strong>Diagram Guide:</strong> {item.diagramSketchGuide}</span>
                      </div>
                    )}
                  </td>

                  {/* Col 4: Core Formula/Theorem */}
                  <td className="py-3.5 px-5 align-top space-y-2">
                    <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 font-mono text-xs text-amber-300/95 leading-relaxed break-words">
                      {item.coreFormulaOrTheorem}
                    </div>
                    {item.commonExaminerTrap && (
                      <div className="flex items-start gap-1.5 text-[11px] text-rose-300/90 bg-rose-950/20 border border-rose-900/30 rounded-lg p-2">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-400 mt-0.5" />
                        <span><strong>Trap:</strong> {item.commonExaminerTrap}</span>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile & Small Screen Responsive Cards */}
      <div className="block lg:hidden divide-y divide-slate-800 p-3 space-y-3">
        {triggers.map((item, idx) => {
          const isMastered = masteredIds.has(item.id);
          return (
            <div
              key={item.id || idx}
              className={`p-4 rounded-xl border border-slate-800/90 space-y-3 transition-colors ${
                isMastered ? "bg-emerald-950/20 border-emerald-800/40" : "bg-slate-900/90"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-medium">
                    {item.chapterName} • {item.category}
                  </span>
                  <div className="mt-1.5 text-xs font-bold text-amber-300">
                    "{item.triggerPhrase}"
                  </div>
                </div>
                <button
                  onClick={() => onToggleMastered(item.id)}
                  className="cursor-pointer text-slate-400 hover:text-emerald-400 shrink-0"
                >
                  {isMastered ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-600" />
                  )}
                </button>
              </div>

              {/* Immediate Step */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Immediate First Step:
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {item.immediateFirstStep}
                </p>
                {item.diagramSketchGuide && (
                  <p className="text-[11px] text-cyan-300 bg-cyan-950/30 p-2 rounded border border-cyan-800/40">
                    📐 {item.diagramSketchGuide}
                  </p>
                )}
              </div>

              {/* Core Formula */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Core Formula / Theorem:
                </span>
                <div className="p-2 rounded bg-slate-950 font-mono text-xs text-amber-300 border border-slate-800">
                  {item.coreFormulaOrTheorem}
                </div>
              </div>

              {item.commonExaminerTrap && (
                <div className="text-[11px] text-rose-300 bg-rose-950/20 p-2 rounded border border-rose-900/30 flex items-start gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-400 mt-0.5" />
                  <span><strong>Trap:</strong> {item.commonExaminerTrap}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
