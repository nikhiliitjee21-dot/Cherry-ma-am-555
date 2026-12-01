/**
 * AdminMobileQuestionPreviewModal.tsx
 * Realistic 390px Mobile Phone Frame Simulator for Admin Question & Diagram Studio.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * 
 * Supports Multi-Format Student Experience:
 * 1. Blueprint Mother Questions (Sections B, C, D) with BootcampQuestionCard & 1-Tap Zoom
 * 2. Section E Case Study Labs (4 Marks) with Context Story, Diagram Viewer & Sub-Questions
 * 3. Section A 20-Question MCQs & Assertion-Reasoning with Interactive Option Tapping & Silly Trap Reveals
 */
import React, { useState } from "react";
import {
  X,
  Smartphone,
  Edit3,
  Wifi,
  Battery,
  Signal,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  Clock,
  BookOpen,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  RotateCcw,
  Layers,
  FileCheck,
} from "lucide-react";
import {
  AdminQuestionItem,
  AdminCaseStudyItem,
  AdminSecAMcqItem,
} from "../../../services/adminQuestionBankService";
import { BootcampQuestionCard } from "../../bootcamp/BootcampQuestionCard";
import { BootcampDiagramViewer } from "../../bootcamp/BootcampDiagramViewer";
import { renderTextWithKatex } from "../../infographic/katexUtils";

interface AdminMobileQuestionPreviewModalProps {
  isOpen: boolean;
  question?: AdminQuestionItem | null;
  caseStudy?: AdminCaseStudyItem | null;
  mcq?: AdminSecAMcqItem | null;
  onClose: () => void;
  onEdit?: (question: AdminQuestionItem) => void;
  onEditCaseStudy?: (caseStudy: AdminCaseStudyItem) => void;
  onEditSecAMcq?: (mcq: AdminSecAMcqItem) => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const AdminMobileQuestionPreviewModal: React.FC<AdminMobileQuestionPreviewModalProps> = ({
  isOpen,
  question,
  caseStudy,
  mcq,
  onClose,
  onEdit,
  onEditCaseStudy,
  onEditSecAMcq,
}) => {
  // Blueprint Question State
  const [isQuestionSolved, setIsQuestionSolved] = useState<boolean>(false);

  // Case Study Simulator State
  const [activeSubIndex, setActiveSubIndex] = useState<number>(0);
  const [useOrChoice, setUseOrChoice] = useState<boolean>(false);
  const [showSubHint, setShowSubHint] = useState<boolean>(false);
  const [showSubSolution, setShowSubSolution] = useState<boolean>(false);

  // MCQ Simulator State
  const [selectedMcqOption, setSelectedMcqOption] = useState<"A" | "B" | "C" | "D" | null>(null);

  if (!isOpen || (!question && !caseStudy && !mcq)) return null;

  // Header Title & Meta based on active format
  let headerTitle = "Student Mobile Simulator";
  let headerSubtitle = "390px Viewport";
  let hasEditAction = false;

  if (caseStudy) {
    headerTitle = "Section E Case Study Lab";
    headerSubtitle = `Day ${caseStudy.day} · 4 Marks · ${caseStudy.chapter}`;
    hasEditAction = !!onEditCaseStudy;
  } else if (mcq) {
    headerTitle = mcq.type === "assertion_reason" ? "Assertion-Reasoning (Q19/Q20)" : "Section A Board MCQ";
    headerSubtitle = `Day ${mcq.day} · Q${mcq.qNumber} · 1 Mark · ${mcq.chapter}`;
    hasEditAction = !!onEditSecAMcq;
  } else if (question) {
    headerTitle = "Blueprint Question Card";
    headerSubtitle = `Day ${question.day} · Q${question.questionNumber} · ${question.marks}M`;
    hasEditAction = !!onEdit;
  }

  // Handle Edit Shortcut
  const handleEditShortcut = () => {
    onClose();
    if (caseStudy && onEditCaseStudy) {
      onEditCaseStudy(caseStudy);
    } else if (mcq && onEditSecAMcq) {
      onEditSecAMcq(mcq);
    } else if (question && onEdit) {
      onEdit(question);
    }
  };

  // Sub-question logic for Case Studies
  const regularSubQuestions = caseStudy?.subQuestions?.filter((q) => !q.partLabel.includes("[OR]")) || [];
  const orQuestion = caseStudy?.subQuestions?.find((q) => q.partLabel.includes("[OR]"));
  const activeSubQ =
    activeSubIndex === 2 && useOrChoice && orQuestion
      ? orQuestion
      : regularSubQuestions[activeSubIndex] || regularSubQuestions[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fade-in font-sans select-none"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col items-center max-h-[96vh] w-full max-w-sm sm:max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar for Admin */}
        <div className="w-full flex items-center justify-between text-white pb-3 px-1">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
              <Smartphone className="w-4 h-4 text-emerald-300" />
            </span>
            <div>
              <span className="text-xs font-black uppercase tracking-wider block">
                {headerTitle}
              </span>
              <span className="text-[10px] text-white/70 block">
                {headerSubtitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasEditAction && (
              <button
                type="button"
                onClick={handleEditShortcut}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold active:scale-95 transition-all cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Adaptive Realistic Phone Frame (Full-comfort on Mobile, Titanium Bezel on Desktop) */}
        <div className="relative w-full max-w-[390px] bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 rounded-3xl sm:rounded-[48px] p-2 sm:p-3 shadow-2xl border-2 sm:border-4 border-slate-700/80 ring-1 ring-white/15 flex flex-col overflow-hidden max-h-[88vh]">
          {/* Phone Speaker & Dynamic Island */}
          <div className="w-full pt-1 pb-1.5 sm:pt-1.5 sm:pb-2 px-4 sm:px-6 flex items-center justify-between text-white shrink-0">
            <span className="text-[11px] font-black tracking-tight">9:41</span>
            <div className="w-20 sm:w-24 h-4 sm:h-4.5 bg-black rounded-full flex items-center justify-center gap-1.5 ring-1 ring-white/10 shadow-inner">
              <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-slate-900 ring-1 ring-slate-800" />
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="flex items-center gap-1.5 text-white/80">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Student Viewport Scroll Area */}
          <div className="w-full flex-1 bg-[#F6F7FB] rounded-2xl sm:rounded-[34px] overflow-y-auto no-scrollbar p-2.5 sm:p-3 space-y-3 text-left">
            {/* Simulation Header Badge */}
            <div className="flex items-center justify-between px-1 pt-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                  CBSE Maths Mission 70+
                </span>
              </div>
              <span className="text-[10px] font-black uppercase text-[#796AEF] bg-violet-100/70 px-2 py-0.5 rounded-full">
                Live Simulator
              </span>
            </div>

            {/* FORMAT 1: 30 Blueprint Mother Questions */}
            {question && (
              <>
                <BootcampQuestionCard
                  question={question}
                  isSolved={isQuestionSolved}
                  onToggleSolve={() => setIsQuestionSolved(!isQuestionSolved)}
                />
                <div className="text-center pt-2 pb-4 text-[10px] text-slate-400 font-medium">
                  Tap the diagram above to test 1-Tap Zoom lightbox
                </div>
              </>
            )}

            {/* FORMAT 2: Section E Case Study Lab */}
            {caseStudy && (
              <div className="space-y-3">
                {/* Case Study Card */}
                <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#796AEF] bg-violet-50 px-2 py-0.5 rounded-md">
                      Section E · 4 Marks
                    </span>
                    <span className="text-[10px] font-bold text-slate-500">
                      Day {caseStudy.day} · {caseStudy.chapter}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-[13px] font-black text-slate-900 leading-snug">
                    {caseStudy.title}
                  </h3>

                  {/* Context Story */}
                  <div className="p-3 bg-violet-50/40 rounded-xl border border-violet-100/80 text-[11.5px] text-slate-800 leading-relaxed font-serif">
                    <MathSpan text={caseStudy.contextStory} />
                  </div>

                  {/* Diagram Viewer if attached */}
                  {(caseStudy.diagramSvg || caseStudy.diagramUrl) && (
                    <div className="pt-1">
                      <BootcampDiagramViewer
                        svgMarkup={caseStudy.diagramSvg}
                        imageUrl={caseStudy.diagramUrl}
                        caption={caseStudy.diagramCaption}
                        altText={caseStudy.title}
                      />
                    </div>
                  )}
                </div>

                {/* Sub-Questions Interactive Tabs */}
                <div className="bg-white border border-slate-200/90 rounded-2xl p-3 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-[10.5px] font-black uppercase text-slate-400 tracking-wider">
                      Sub-Questions
                    </span>

                    {/* OR toggle for question (iii) */}
                    {activeSubIndex === 2 && orQuestion && (
                      <button
                        type="button"
                        onClick={() => setUseOrChoice(!useOrChoice)}
                        className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
                          useOrChoice
                            ? "bg-[#796AEF] text-white border-[#796AEF]"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        {useOrChoice ? "Internal OR Selected" : "Switch to [OR] Option"}
                      </button>
                    )}
                  </div>

                  {/* Sub tabs */}
                  <div className="flex items-center gap-1.5">
                    {regularSubQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setActiveSubIndex(idx);
                          setShowSubHint(false);
                          setShowSubSolution(false);
                        }}
                        className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          activeSubIndex === idx
                            ? "bg-[#796AEF] text-white shadow-2xs"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        <span>{q.partLabel}</span>
                        <span className="text-[9.5px] opacity-80 ml-1">({q.marks}M)</span>
                      </button>
                    ))}
                  </div>

                  {/* Active Sub-Question Card */}
                  {activeSubQ && (
                    <div className="space-y-2.5 pt-1">
                      <p className="text-xs font-semibold text-slate-900 leading-relaxed">
                        <MathSpan text={activeSubQ.statement} />
                      </p>

                      {/* Hint Accordion */}
                      {activeSubQ.hint && (
                        <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setShowSubHint(!showSubHint)}
                            className="w-full px-2.5 py-1.5 flex items-center justify-between text-xs font-bold text-amber-900 cursor-pointer"
                          >
                            <span className="flex items-center gap-1.5">
                              <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                              <span>Socratic Hint</span>
                            </span>
                            {showSubHint ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                          {showSubHint && (
                            <div className="px-2.5 pb-2 text-[11px] text-amber-950 font-medium">
                              <MathSpan text={activeSubQ.hint} />
                            </div>
                          )}
                        </div>
                      )}

                      {/* Model Answer Toggle */}
                      <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setShowSubSolution(!showSubSolution)}
                          className="w-full px-2.5 py-1.5 flex items-center justify-between text-xs font-bold text-emerald-900 cursor-pointer"
                        >
                          <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>CBSE Model Answer & Steps</span>
                          </span>
                          {showSubSolution ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {showSubSolution && (
                          <div className="px-2.5 pb-2.5 space-y-1.5 text-xs text-emerald-950 border-t border-emerald-100 pt-1.5">
                            <div className="font-black text-[11px] text-emerald-800">
                              Final Answer: <span className="text-emerald-900">{activeSubQ.modelAnswer}</span>
                            </div>
                            <div className="space-y-1">
                              {activeSubQ.markingBreakdown?.map((line, bIdx) => (
                                <div key={bIdx} className="text-[10.5px] font-medium text-emerald-900 flex items-start gap-1">
                                  <span className="text-emerald-500 font-bold">•</span>
                                  <MathSpan text={line} />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="text-center pt-1 pb-4 text-[10px] text-slate-400 font-medium">
                  Section E Simulator · 4 Marks CBSE Standard
                </div>
              </div>
            )}

            {/* FORMAT 3: Section A 20-MCQ & Assertion-Reasoning Player */}
            {mcq && (
              <div className="space-y-3">
                <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 shadow-2xs space-y-3">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-black uppercase text-[#796AEF] bg-violet-50 px-2 py-0.5 rounded-md">
                        Day {mcq.day} · Q{mcq.qNumber}
                      </span>
                      <span className="text-[9.5px] font-bold text-slate-500">
                        {mcq.type === "assertion_reason" ? "A-R (Q19/Q20)" : "1 Mark"}
                      </span>
                    </div>

                    <span className="text-[10px] font-bold text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{mcq.timeTargetSeconds}s target</span>
                    </span>
                  </div>

                  {/* Question Statement */}
                  <div className="text-xs sm:text-[13px] font-semibold text-slate-900 leading-relaxed">
                    <MathSpan text={mcq.questionText} />
                  </div>

                  {/* Assertion & Reason Callouts if AR */}
                  {mcq.type === "assertion_reason" && (
                    <div className="space-y-2 bg-amber-50/60 border border-amber-200/70 rounded-xl p-2.5 text-xs">
                      {mcq.assertionText && (
                        <div className="p-2 bg-white rounded-lg border border-amber-200 text-slate-900 font-medium">
                          <span className="text-amber-800 font-black mr-1">Assertion (A):</span>
                          <MathSpan text={mcq.assertionText.replace(/^Assertion \(A\):\s*/i, "")} />
                        </div>
                      )}
                      {mcq.reasonText && (
                        <div className="p-2 bg-white rounded-lg border border-amber-200 text-slate-900 font-medium">
                          <span className="text-amber-800 font-black mr-1">Reason (R):</span>
                          <MathSpan text={mcq.reasonText.replace(/^Reason \(R\):\s*/i, "")} />
                        </div>
                      )}
                    </div>
                  )}

                  {/* 4 Interactive Options */}
                  <div className="space-y-2 pt-1">
                    {mcq.options.map((opt) => {
                      const isSelected = selectedMcqOption === opt.label;
                      const isCorrect = mcq.correctOption === opt.label;

                      let btnStyle = "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100";
                      let badgeStyle = "bg-slate-200 text-slate-700";

                      if (selectedMcqOption) {
                        if (isCorrect) {
                          btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-950 font-bold ring-1 ring-emerald-500/30";
                          badgeStyle = "bg-emerald-600 text-white";
                        } else if (isSelected) {
                          btnStyle = "bg-rose-50 border-rose-300 text-rose-950 font-medium";
                          badgeStyle = "bg-rose-600 text-white";
                        } else {
                          btnStyle = "bg-slate-50/60 border-slate-200 text-slate-400 opacity-60";
                        }
                      }

                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setSelectedMcqOption(opt.label)}
                          className={`w-full p-2.5 rounded-xl border text-xs text-left transition-all flex items-start gap-2.5 cursor-pointer ${btnStyle}`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg font-black text-xs flex items-center justify-center shrink-0 ${badgeStyle}`}
                          >
                            {opt.label}
                          </span>
                          <span className="flex-1 mt-0.5 leading-snug">
                            <MathSpan text={opt.text} />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Result & Trap Warning Reveal after selection */}
                  {selectedMcqOption && (
                    <div className="space-y-2 pt-2 border-t border-slate-100 animate-in fade-in">
                      {/* Feedback banner */}
                      <div
                        className={`p-2.5 rounded-xl flex items-center justify-between text-xs font-bold ${
                          selectedMcqOption === mcq.correctOption
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-rose-100 text-rose-900"
                        }`}
                      >
                        <span>
                          {selectedMcqOption === mcq.correctOption
                            ? "🎯 Excellent! Correct Option (" + mcq.correctOption + ")"
                            : "⚠️ Distractor Trapped! Correct is (" + mcq.correctOption + ")"}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedMcqOption(null)}
                          className="text-[10.5px] underline flex items-center gap-1 cursor-pointer font-bold"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Try Again
                        </button>
                      </div>

                      {/* Trap Warning */}
                      {mcq.sillyTrapWarning && (
                        <div className="p-2.5 bg-rose-50 border border-rose-200/70 rounded-xl text-xs space-y-0.5 text-rose-900">
                          <span className="text-[10px] font-black uppercase text-rose-700 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-rose-500" />
                            CBSE Silly Trap Warning
                          </span>
                          <p className="text-[11px] leading-relaxed">
                            <MathSpan text={mcq.sillyTrapWarning} />
                          </p>
                        </div>
                      )}

                      {/* Detailed Explanation */}
                      {mcq.explanation && (
                        <div className="p-2.5 bg-violet-50/50 border border-violet-100 rounded-xl text-xs space-y-0.5 text-slate-800">
                          <span className="text-[10px] font-black uppercase text-[#796AEF] block">
                            Model Explanation
                          </span>
                          <p className="text-[11px] font-serif leading-relaxed">
                            <MathSpan text={mcq.explanation} />
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="text-center pt-1 pb-4 text-[10px] text-slate-400 font-medium">
                  Tap any option above to test interactive student diagnostics
                </div>
              </div>
            )}
          </div>

          {/* Phone Bottom Home Indicator Bar */}
          <div className="w-full py-1.5 flex items-center justify-center shrink-0">
            <div className="w-28 h-1 bg-white/40 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
