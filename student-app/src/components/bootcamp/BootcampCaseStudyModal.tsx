/**
 * BootcampCaseStudyModal.tsx
 * Ultra-Clean Mobile-First Section E Case Study Lab Modal for EDURACT 5-Day Maths Bootcamp.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Fits seamlessly within the phone frame (absolute inset-0 md:rounded-[44px]).
 */
import React, { useState } from "react";
import {
  ArrowLeft,
  X,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  HelpCircle,
  FileText,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  CheckSquare,
  Square,
} from "lucide-react";
import { BootcampCaseStudy } from "../../types/bootcampTypes";
import { renderTextWithKatex } from "../infographic/katexUtils";
import { BootcampDiagramViewer } from "./BootcampDiagramViewer";
import { PoojaFloatingCopilot } from "./PoojaFloatingCopilot";

interface BootcampCaseStudyModalProps {
  caseStudy: BootcampCaseStudy;
  isCompleted: boolean;
  studentName?: string;
  onClose: () => void;
  onCompleteCaseStudy: () => void;
  onProceedNext?: () => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const BootcampCaseStudyModal: React.FC<BootcampCaseStudyModalProps> = ({
  caseStudy,
  isCompleted,
  studentName = "Beta",
  onClose,
  onCompleteCaseStudy,
  onProceedNext,
}) => {
  const [selectedSubQIndex, setSelectedSubQIndex] = useState<number>(0);
  const [useOrChoice, setUseOrChoice] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [markedDone, setMarkedDone] = useState<boolean>(isCompleted);

  // Sub-questions: filter between regular part (iii) and (iii) [OR]
  const regularSubQuestions = caseStudy.subQuestions.filter((q) => !q.partLabel.includes("[OR]"));
  const orQuestion = caseStudy.subQuestions.find((q) => q.partLabel.includes("[OR]"));

  const activeQuestion =
    selectedSubQIndex === 2 && useOrChoice && orQuestion
      ? orQuestion
      : regularSubQuestions[selectedSubQIndex] || regularSubQuestions[0];

  const handleToggleDone = () => {
    setMarkedDone(true);
    onCompleteCaseStudy();
  };

  const handleContinue = () => {
    if (onProceedNext) {
      onProceedNext();
    } else {
      onClose();
    }
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#F6F7FB] flex flex-col overflow-hidden select-none text-slate-900 animate-fade-in font-sans md:rounded-[44px]">
      {/* 1. Top Bar (Mobile Native 56px) */}
      <div className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 flex items-center justify-between bg-white border-b border-slate-200/90 shrink-0 shadow-2xs z-30 md:rounded-t-[44px]">
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 active:scale-95 transition-all text-xs font-bold shadow-2xs cursor-pointer min-h-[38px]"
        >
          <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1E1B4B] to-[#796AEF] text-amber-300 flex items-center justify-center shrink-0 border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          </div>
          <div className="text-left min-w-0">
            <span className="text-[9.5px] sm:text-[10px] font-black uppercase text-[#796AEF] tracking-wide block leading-none">
              Day {caseStudy.day} · Section E
            </span>
            <span className="text-xs sm:text-[13px] font-black text-slate-900 truncate block">
              Case Study Lab (4 Marks)
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer active:scale-95 transition-all shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Scrollable Body Content */}
      <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-3.5 sm:p-5 space-y-3.5 sm:space-y-4 max-w-md sm:max-w-xl mx-auto w-full pb-28 sm:pb-32 text-left">
        {/* A. Real-Life Case Study Story Card */}
        <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] text-[10px] font-black uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Section E Blueprint · 4 Marks</span>
            </span>
            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
              {caseStudy.cbseSourceTag}
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight leading-snug">
              {caseStudy.title}
            </h2>
            <div className="text-[10.5px] font-bold text-[#796AEF]">
              Chapter: {caseStudy.chapter}
            </div>
          </div>

          <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium">
            <MathSpan text={caseStudy.contextStory} />
          </div>

          {/* Visual Diagram / Figure for Case Study */}
          {(caseStudy.diagramSvg || caseStudy.diagramUrl) && (
            <div className="pt-1 flex flex-col items-center">
              <BootcampDiagramViewer
                diagramSvg={caseStudy.diagramSvg}
                diagramUrl={caseStudy.diagramUrl}
                diagramCaption={caseStudy.diagramCaption}
              />
            </div>
          )}

          {/* Examiner Strategy Callout */}
          <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-950 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-black text-amber-900 uppercase">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Examiner Step Strategy (Section E):</span>
            </div>
            <ul className="space-y-1 text-[11px] text-amber-900 font-medium">
              {(caseStudy.examinerTips || []).map((tip, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-amber-600 font-black">•</span>
                  <span><MathSpan text={tip} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* B. Sub-Questions Navigator Pills */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-2 shadow-2xs space-y-2">
          <div className="flex items-center justify-between px-1 text-xs font-bold text-slate-700">
            <span>3 Sub-Questions to Solve:</span>
            <span className="text-[10px] text-[#796AEF] font-black">Total 4 Marks</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {regularSubQuestions.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelectedSubQIndex(idx);
                  setShowHint(false);
                  setShowSolution(false);
                }}
                className={`py-2 px-1 rounded-xl text-xs font-black transition-all flex flex-col items-center justify-center cursor-pointer active:scale-95 ${
                  selectedSubQIndex === idx
                    ? "bg-[#796AEF] text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <span>Part {q.partLabel}</span>
                <span className={`text-[9.5px] font-bold ${selectedSubQIndex === idx ? "text-amber-300" : "text-slate-400"}`}>
                  {q.marks} {q.marks === 1 ? "Mark" : "Marks"}
                </span>
              </button>
            ))}
          </div>

          {/* If Part (iii) is selected and has internal OR choice */}
          {selectedSubQIndex === 2 && orQuestion && (
            <div className="pt-1 flex items-center justify-center gap-2">
              <span className="text-[10px] font-bold text-slate-500">Choice:</span>
              <button
                type="button"
                onClick={() => setUseOrChoice(false)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                  !useOrChoice
                    ? "bg-slate-800 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Question (iii) Standard
              </button>
              <button
                type="button"
                onClick={() => setUseOrChoice(true)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                  useOrChoice
                    ? "bg-slate-800 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Question (iii) [OR] Option
              </button>
            </div>
          )}
        </div>

        {/* C. Active Sub-Question Workspace */}
        <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-black uppercase text-[#796AEF] bg-[#796AEF]/10 px-2.5 py-0.5 rounded-md border border-[#796AEF]/20">
              Sub-Question {activeQuestion.partLabel}
            </span>
            <span className="text-xs font-black text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
              {activeQuestion.marks} {activeQuestion.marks === 1 ? "Mark" : "Marks"}
            </span>
          </div>

          <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
            <MathSpan text={activeQuestion.statement} />
          </div>

          {/* Socratic Hint Accordion */}
          {activeQuestion.hint && (
            <div className="border border-indigo-100 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className="w-full p-2.5 bg-indigo-50/60 hover:bg-indigo-50 flex items-center justify-between text-xs font-bold text-[#796AEF] cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-[#796AEF]" />
                  <span>Need a Hint / Clue?</span>
                </div>
                {showHint ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
              {showHint && (
                <div className="p-3 bg-white text-xs text-slate-700 leading-relaxed font-medium border-t border-indigo-100 animate-fade-in">
                  <MathSpan text={activeQuestion.hint} />
                </div>
              )}
            </div>
          )}

          {/* Model Answer & Step-Marking Scheme Accordion */}
          <div className="border border-emerald-200 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowSolution(!showSolution)}
              className="w-full p-2.5 bg-emerald-50/60 hover:bg-emerald-50 flex items-center justify-between text-xs font-bold text-emerald-800 cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-emerald-600" />
                <span>Examiner Model Answer & Rubric</span>
              </div>
              {showSolution ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
            {showSolution && (
              <div className="p-3 bg-white space-y-2 border-t border-emerald-100 text-xs text-left animate-fade-in">
                <div className="font-black text-slate-900">
                  Target Answer: <span className="text-emerald-700">{activeQuestion.modelAnswer}</span>
                </div>
                <div className="space-y-1 pt-1 border-t border-slate-100">
                  <span className="text-[10px] font-black text-slate-500 uppercase">
                    Step-Marking Breakdown:
                  </span>
                  <ul className="space-y-1 text-slate-700 font-medium">
                    {(activeQuestion.markingBreakdown || []).map((mb, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span><MathSpan text={mb} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* D. Verification & Lock Status Card */}
        <div
          onClick={handleToggleDone}
          className={`p-4 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
            markedDone
              ? "bg-emerald-50 border-emerald-200 text-emerald-950"
              : "bg-white border-slate-200 hover:border-[#796AEF]/50 text-slate-800 shadow-2xs"
          }`}
        >
          {markedDone ? (
            <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1 min-w-0">
            <h4 className="text-xs sm:text-sm font-black leading-snug">
              {markedDone
                ? "Case Study Solved on Real Notebook! (+4 Marks Locked)"
                : "I have solved all 3 sub-questions on my Notebook"}
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
              Tap here to verify your written notebook solution and lock 4 marks for Section E.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Sticky Bottom Action Bar (Sleek Mobile First) */}
      <div className="absolute bottom-0 left-0 right-0 px-3.5 sm:px-5 py-2.5 sm:py-3 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-30 md:rounded-b-[44px]">
        <div className="max-w-md mx-auto flex items-center gap-2.5">
          {!markedDone ? (
            <button
              type="button"
              onClick={handleToggleDone}
              className="flex-1 h-12 min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>Lock 4 Case Study Marks (+4M)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleContinue}
              className="flex-1 h-12 min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#796AEF] to-[#5545D6] hover:from-[#6D5EE5] hover:to-[#4C3DC8] active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-[#796AEF]/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <span>Case Study Completed! Continue ➔</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
      </div>

      {/* 4. Pooja Ma'am Floating Co-Pilot for Step 4: Section E Case Study Lab */}
      <PoojaFloatingCopilot
        pageId="case_study"
        pageTitle={`Step 4: Section E Case Study Lab (Day ${caseStudy.day} · ${caseStudy.title})`}
        studentName={studentName}
        floatingClassName="absolute bottom-20 right-4 sm:bottom-20 sm:right-6"
      />
    </div>
  );
};

export default BootcampCaseStudyModal;
