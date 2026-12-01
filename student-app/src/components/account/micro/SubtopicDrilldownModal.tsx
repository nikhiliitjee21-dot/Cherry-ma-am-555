/**
 * SubtopicDrilldownModal.tsx
 * Ultra-clean Question Drilldown Modal examining problem attempts, submitted steps, and model solutions.
 */
import React from "react";
import { Sparkles, X, Zap, CheckCircle2, AlertCircle } from "lucide-react";
import { ProcessedSubtopic } from "./microTypes";

interface SubtopicDrilldownModalProps {
  selectedDrillSubtopic: ProcessedSubtopic;
  onClose: () => void;
  onDiscussWithCherry?: (topicDetails: {
    topic: string;
    question?: string;
    answer?: string;
    hint?: string;
    conceptTested?: string;
    subject?: string;
  }) => void;
  onEnterClassroom?: () => void;
}

export const SubtopicDrilldownModal: React.FC<SubtopicDrilldownModalProps> = ({
  selectedDrillSubtopic,
  onClose,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  const recentQuestions = selectedDrillSubtopic?.recentQuestions || [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-5 animate-fade-in">
      <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-left">
        {/* Modal Header */}
        <div className="px-4 sm:px-5 py-3.5 bg-white border-b border-slate-100 text-slate-900 flex items-center justify-between shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/20 px-2 py-0.5 rounded-md">
                {selectedDrillSubtopic.subject} • {selectedDrillSubtopic.chapter}
              </span>
              <span className="text-[10.5px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200/70 px-2 py-0.5 rounded-md">
                Mastery: {selectedDrillSubtopic.masteryScore}%
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate tracking-tight font-sans">
              {selectedDrillSubtopic.name} • Diagnostics
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-slate-100 active:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors flex items-center justify-center cursor-pointer shrink-0"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 flex-1">
          {/* Strategy Tip Banner */}
          {selectedDrillSubtopic.prescriptionHint && (
            <div className="bg-[#796AEF]/5 border border-[#796AEF]/15 rounded-xl p-3 text-xs text-slate-700 leading-relaxed flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#796AEF] shrink-0" />
              <p className="truncate">
                <strong className="text-slate-900 font-bold">Strategy:</strong>{" "}
                {selectedDrillSubtopic.prescriptionHint}
              </p>
            </div>
          )}

          {/* Question Logs */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-800 tracking-tight font-sans">
                Diagnostic Problem History
              </h4>
              <span className="text-[10px] font-mono font-bold text-slate-400">
                {recentQuestions.length} Problem{recentQuestions.length === 1 ? "" : "s"}
              </span>
            </div>

            {recentQuestions.map((q, idx) => (
              <div
                key={idx}
                className={`p-3 sm:p-3.5 rounded-xl border space-y-2.5 ${
                  q.isCorrect
                    ? "bg-emerald-50/20 border-emerald-200/80"
                    : "bg-rose-50/20 border-rose-200/80"
                }`}
              >
                {/* Problem meta row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-slate-500">
                    Problem #{idx + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10.5px] font-mono text-slate-400">
                      {q.latencySec}s
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                        q.isCorrect
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-rose-50 text-rose-700 border-rose-200"
                      }`}
                    >
                      {q.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Correct</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3 h-3 text-rose-600" />
                          <span>{q.mistakeType || "Review"} Error</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>

                {/* Question Prompt */}
                <p className="text-xs sm:text-[13px] font-bold text-slate-900 leading-snug">
                  {q.question}
                </p>

                {/* Submitted Step vs Standard Derivation */}
                <div className="bg-white/90 p-2.5 rounded-xl border border-slate-200/70 text-xs space-y-1.5 leading-relaxed">
                  <div className="text-slate-600">
                    <strong className="text-slate-800 font-bold">
                      Your Step:
                    </strong>{" "}
                    {q.userAnswer}
                  </div>
                  <div className="text-emerald-900 pt-1 border-t border-slate-100">
                    <strong className="text-emerald-950 font-bold">
                      Standard Derivation:
                    </strong>{" "}
                    {q.explanation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-5 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200/80 transition-colors cursor-pointer active:scale-95"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              if (onDiscussWithCherry) {
                onDiscussWithCherry({
                  topic: selectedDrillSubtopic.name,
                  subject: selectedDrillSubtopic.subject,
                  conceptTested: selectedDrillSubtopic.name,
                  hint: selectedDrillSubtopic.prescriptionHint,
                  question: `Cherry Ma'am, please explain ${selectedDrillSubtopic.name} step-by-step on the blackboard with a targeted problem to fix my calculation accuracy.`,
                });
              } else if (onEnterClassroom) {
                onEnterClassroom();
              }
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#796AEF] hover:bg-[#6857DE] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-[0.98]"
          >
            <Zap className="w-3.5 h-3.5 text-white" />
            <span>Practice on Blackboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};
