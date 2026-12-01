/**
 * BootcampQuestionCard.tsx
 * Ultra-Clean Mobile-First High-Yield Mother Question Workspace Card.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Features:
 *  - KaTeX math rendering for LaTeX formulas ($...$ and $$...$$)
 *  - Crisp SVG diagram rendering
 *  - Socratic hint accordion by Cherry Ma'am
 *  - Examiner Pitfall / Trap alert
 *  - Full CBSE step-by-step model solution toggle
 *  - 3-point interactive Self-Audit checklist
 *  - Mark Question Mastered action button
 */
import React, { useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  FileCheck,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Camera,
} from "lucide-react";
import { BootcampQuestion } from "../../types/bootcampTypes";
import { renderTextWithKatex } from "../infographic/katexUtils";
import { BootcampDiagramViewer } from "./BootcampDiagramViewer";

interface BootcampQuestionCardProps {
  question: BootcampQuestion;
  isSolved: boolean;
  onToggleSolve: (questionId: string) => void;
  onOpenStepAudit?: () => void;
  onAskCherry?: (questionText: string) => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const BootcampQuestionCard: React.FC<BootcampQuestionCardProps> = ({
  question,
  isSolved,
  onToggleSolve,
  onOpenStepAudit,
}) => {
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [auditChecked, setAuditChecked] = useState<boolean[]>([false, false, false]);

  const toggleAudit = (index: number) => {
    setAuditChecked((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 text-left shadow-2xs space-y-3.5 sm:space-y-4 select-none">
      {/* 1. Header Badges: Year Tag + Marks Chip */}
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#796AEF] bg-[#796AEF]/10 px-2 py-0.5 rounded-full border border-[#796AEF]/20">
              Mother Question #{question.questionNumber}
            </span>
            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              {question.chapter}
            </span>
          </div>
          <span className="text-[11px] font-black text-amber-700 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-lg inline-block">
            {question.cbseYearTag}
          </span>
        </div>

        <div className="text-right shrink-0 bg-emerald-50 border border-emerald-200/80 rounded-2xl px-2.5 py-1.5 shadow-2xs">
          <span className="text-[9.5px] font-bold text-emerald-700 block uppercase">
            Weightage
          </span>
          <span className="text-xs sm:text-sm font-black text-emerald-800">
            +{question.marks} Marks
          </span>
        </div>
      </div>

      {/* 2. Question Statement Prompt with KaTeX */}
      <div className="bg-slate-50/90 border border-slate-200/80 rounded-2xl p-3 sm:p-4 space-y-2">
        <div className="text-xs sm:text-[13.5px] font-bold text-slate-900 leading-relaxed font-sans">
          <MathSpan text={question.statement} />
        </div>

        {/* Universal Diagram & Image Viewer (SVG or Image URL with Tap-to-Zoom) */}
        {question.hasDiagram && (
          <div className="pt-2">
            <BootcampDiagramViewer
              diagramSvg={question.diagramSvg}
              diagramUrl={question.diagramUrl}
              diagramCaption={question.diagramCaption}
            />
          </div>
        )}
      </div>

      {/* 3. Examiner Pitfall / Trap Alert */}
      <div className="p-3 rounded-2xl bg-rose-50/90 border border-rose-200/80 text-rose-900 flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
        <div className="text-[11px] sm:text-xs leading-relaxed">
          <span className="font-black text-rose-800">Examiner Trap: </span>
          <MathSpan text={question.examTrapAlert} />
        </div>
      </div>

      {/* 4. Socratic Step Hint Accordion */}
      <div className="border border-indigo-100 rounded-2xl overflow-hidden bg-indigo-50/40">
        <button
          type="button"
          onClick={() => setShowHint(!showHint)}
          className="w-full min-h-[44px] p-2.5 px-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-indigo-100/50 active:bg-indigo-100/70 transition-colors"
        >
          <div className="flex items-center gap-2 text-xs font-black text-[#796AEF]">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Cherry Ma'am's Step Hint</span>
          </div>
          {showHint ? (
            <ChevronUp className="w-4 h-4 text-[#796AEF]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#796AEF]" />
          )}
        </button>

        {showHint && (
          <div className="p-3.5 pt-1.5 border-t border-indigo-100 text-xs text-slate-700 leading-relaxed font-medium bg-white/70">
            <MathSpan text={question.cherryStepHint} />
          </div>
        )}
      </div>

      {/* 5. 3-Point Interactive Self-Audit Checklist */}
      <div className="bg-slate-50/90 border border-slate-200/90 rounded-2xl p-3 sm:p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10.5px] font-black uppercase tracking-wider text-slate-700">
            3-Step Self-Audit Verification:
          </span>
          <span className="text-[10px] font-bold text-slate-500">
            {auditChecked.filter(Boolean).length}/{(question.selfAuditChecklist?.length || 3)} Checked
          </span>
        </div>
        <div className="space-y-1.5">
          {(question.selfAuditChecklist || []).map((checkItem, idx) => (
            <label
              key={idx}
              className={`flex items-start gap-2.5 p-2 rounded-xl border transition-all cursor-pointer ${
                auditChecked[idx]
                  ? "bg-emerald-50/70 border-emerald-200 text-emerald-900"
                  : "bg-white border-slate-200/70 text-slate-700 hover:border-slate-300"
              }`}
            >
              <input
                type="checkbox"
                checked={auditChecked[idx] || false}
                onChange={() => toggleAudit(idx)}
                className="mt-0.5 w-4 h-4 rounded text-[#796AEF] focus:ring-[#796AEF] accent-[#796AEF] cursor-pointer shrink-0"
              />
              <span className="text-[11px] font-medium leading-relaxed">
                <MathSpan text={checkItem} />
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 6. CBSE Model Rubric Solution Toggle */}
      <div className="border border-slate-200/90 rounded-2xl overflow-hidden bg-slate-50/60">
        <button
          type="button"
          onClick={() => setShowSolution(!showSolution)}
          className="w-full min-h-[44px] p-2.5 px-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-slate-100 active:bg-slate-200/60 transition-colors"
        >
          <div className="flex items-center gap-2 text-xs font-black text-slate-800">
            <FileCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>CBSE Step-by-Step Model Solution</span>
          </div>
          {showSolution ? (
            <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold px-2 py-0.5 rounded-lg bg-slate-200/60">
              <EyeOff className="w-3.5 h-3.5" />
              <span>Hide</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-[10px] text-[#796AEF] font-bold px-2 py-0.5 rounded-lg bg-[#796AEF]/10">
              <Eye className="w-3.5 h-3.5" />
              <span>Reveal</span>
            </div>
          )}
        </button>

        {showSolution && (
          <div className="p-3.5 pt-2.5 border-t border-slate-200/80 space-y-2.5 bg-white">
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/60 text-emerald-900 text-xs font-bold flex items-start gap-1.5">
              <span className="text-emerald-700 shrink-0 font-black">Final Answer:</span>
              <MathSpan text={question.correctAnswer} />
            </div>
            <div className="space-y-2 text-xs text-slate-700 font-sans leading-relaxed">
              {(question.modelSolutionSteps || []).map((step, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-100 leading-relaxed">
                  <MathSpan text={step} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 7. Action Buttons: Step-Auditor Scan + Mark Mastered */}
      <div className="pt-1 space-y-2">
        {onOpenStepAudit && (
          <button
            type="button"
            onClick={onOpenStepAudit}
            className="w-full min-h-[46px] py-2.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-50 via-purple-50 to-indigo-50 border border-indigo-200 hover:border-indigo-300 active:scale-[0.98] text-[#5545D6] font-black text-xs sm:text-sm tracking-wide shadow-2xs flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Camera className="w-4 h-4 text-[#796AEF]" />
            <span>Audit My Notebook (Zero-Leakage Step Check) 📷</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onToggleSolve(question.id)}
          className={`w-full min-h-[48px] py-3 px-4 rounded-2xl font-black text-xs sm:text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
            isSolved
              ? "bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100/70"
              : "bg-[#796AEF] hover:bg-[#6857DE] text-white shadow-[#796AEF]/25 active:scale-[0.98]"
          }`}
        >
          <CheckCircle2 className={`w-4 h-4 ${isSolved ? "text-emerald-600" : "text-white"}`} />
          <span>
            {isSolved
              ? `Mastered! (+${question.marks} Marks Locked)`
              : `I Solved This! Lock +${question.marks} Marks`}
          </span>
        </button>
      </div>
    </div>
  );
};

export default BootcampQuestionCard;
