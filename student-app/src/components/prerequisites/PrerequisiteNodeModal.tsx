/**
 * PrerequisiteNodeModal.tsx
 * Modal overlay presenting deep diagnostic analysis, KaTeX formula, and blackboard solver trigger.
 */
import React from "react";
import { Sparkles } from "lucide-react";
import katex from "katex";
import { PrerequisiteNode } from "./prerequisiteTypes";

interface PrerequisiteNodeModalProps {
  node: PrerequisiteNode | null;
  onClose: () => void;
  isEng: boolean;
  onDiscussWithCherry?: (params: {
    topic: string;
    subject: string;
    conceptTested?: string;
    hint?: string;
    question?: string;
  }) => void;
  onEnterClassroom?: () => void;
}

export const PrerequisiteNodeModal: React.FC<PrerequisiteNodeModalProps> = ({
  node,
  onClose,
  isEng,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  if (!node) return null;

  const renderFormula = (formula?: string) => {
    if (!formula) return null;
    try {
      return (
        <span
          dangerouslySetInnerHTML={{
            __html: katex.renderToString(formula, { displayMode: false, throwOnError: false }),
          }}
        />
      );
    } catch {
      return <span>{formula}</span>;
    }
  };

  const handleSolveOnChalkboard = () => {
    onClose();
    if (onDiscussWithCherry) {
      onDiscussWithCherry({
        topic: node.title,
        subject: node.subject,
        conceptTested: node.title,
        hint: (!isEng && node.hindiCommonTrap) ? node.hindiCommonTrap : node.commonTrap,
        question: `Cherry Ma'am, please explain "${node.title}" on the digital blackboard and help me overcome the trap: "${node.commonTrap}"!`,
      });
    } else if (onEnterClassroom) {
      onEnterClassroom();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="bg-white border border-slate-200/80 rounded-2xl max-w-lg w-full p-4 sm:p-5 text-slate-900 shadow-2xl space-y-3.5 text-left max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-[10px] font-mono font-bold bg-indigo-50 text-[#796AEF] px-2.5 py-1 rounded-md border border-indigo-200 uppercase shadow-2xs">
            {isEng
              ? `Prerequisite Node • Class ${node.gradeLevel}`
              : `प्रिरिक्विज़िट नोड • कक्षा ${node.gradeLevel}`}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-slate-700 font-mono text-xs cursor-pointer rounded-lg hover:bg-slate-100 transition-colors"
          >
            {isEng ? "✕ Close" : "✕ बंद करें"}
          </button>
        </div>

        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-900">
            {!isEng && node.hindiTitle
              ? `${node.hindiTitle} (${node.title})`
              : node.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
            {(isEng ? node.description : node.hindiDescription) || node.description}
          </p>
        </div>

        {node.keyFormula && (
          <div className="p-2.5 bg-amber-50/80 border border-amber-200/70 text-amber-900 rounded-xl font-mono text-xs text-center shadow-2xs overflow-x-auto">
            {renderFormula(node.keyFormula)}
          </div>
        )}

        {node.detectedTraps && node.detectedTraps.length > 0 && (
          <div className="p-2.5 bg-amber-50/80 border border-amber-200/70 rounded-xl space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1">
              <span>⚠️</span>
              <span>{isEng ? "Active Quiz Traps:" : "क्विज़ में ट्रिगर हुआ ट्रैप:"}</span>
            </span>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {node.detectedTraps.map((tr, tIdx) => (
                <span
                  key={tIdx}
                  className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300"
                >
                  {tr}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="p-3 bg-rose-50/80 border border-rose-200/80 rounded-xl space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-700 block">
              {isEng ? "🚨 Common Exam Trap:" : "🚨 परीक्षा ट्रैप:"}
            </span>
            {typeof node.accuracyPercent === "number" && (
              <span className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-200">
                {node.accuracyPercent}% Acc ({node.questionsTestedCount || 0} Qs)
              </span>
            )}
          </div>
          <p className="text-xs text-rose-800 leading-relaxed font-medium">
            {(isEng ? node.commonTrap : node.hindiCommonTrap) || node.commonTrap}
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-1.5 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-mono font-bold text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
          >
            {isEng ? "Cancel" : "रद्द करें"}
          </button>
          <button
            type="button"
            onClick={handleSolveOnChalkboard}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#796AEF] hover:bg-indigo-700 text-white text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-white shrink-0" />
            <span>{isEng ? "Solve on Blackboard 🚀" : "ब्लैकबोर्ड पर हल करें 🚀"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
