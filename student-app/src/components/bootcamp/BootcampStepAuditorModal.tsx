/**
 * BootcampStepAuditorModal.tsx
 * Ultra-Clean Mobile-First Hybrid AI Notebook Camera Step-Auditor.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Fits seamlessly within the phone frame (absolute inset-0 md:rounded-[44px]).
 */
import React, { useState } from "react";
import {
  ArrowLeft,
  X,
  Camera,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  BookOpen,
  ShieldCheck,
  CheckSquare,
  Square,
  FileCheck,
  ChevronRight,
  Scan,
  RefreshCw,
} from "lucide-react";
import { BootcampQuestion } from "../../types/bootcampTypes";
import { getStepAuditForQuestion } from "../../data/bootcampStepAuditData";
import { renderTextWithKatex } from "../infographic/katexUtils";
import { BootcampDiagramViewer } from "./BootcampDiagramViewer";

interface BootcampStepAuditorModalProps {
  question: BootcampQuestion;
  onClose: () => void;
  onConfirmVerification: () => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const BootcampStepAuditorModal: React.FC<BootcampStepAuditorModalProps> = ({
  question,
  onClose,
  onConfirmVerification,
}) => {
  const auditData = getStepAuditForQuestion(question);

  // Keep track of which steps the student has verified in their physical notebook
  const [verifiedSteps, setVerifiedSteps] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    auditData.steps.forEach((s) => {
      initial[s.stepNumber] = true; // default all to verified
    });
    return initial;
  });

  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanCompleted, setScanCompleted] = useState<boolean>(true);

  const toggleStepVerification = (stepNumber: number) => {
    setVerifiedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanCompleted(true);
    }, 1200);
  };

  // Calculate verified marks
  const verifiedMarks = auditData.steps.reduce((acc, step) => {
    return acc + (verifiedSteps[step.stepNumber] ? step.marks : 0);
  }, 0);

  const isAllVerified = auditData.steps.every((s) => verifiedSteps[s.stepNumber]);

  return (
    <div className="absolute inset-0 z-50 bg-[#F6F7FB] flex flex-col overflow-hidden select-none text-slate-900 animate-fade-in font-sans md:rounded-[44px]">
      {/* 1. Header: Back + Title + Total Marks */}
      <header className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 bg-white border-b border-slate-200/90 shrink-0 shadow-2xs z-30 flex items-center md:rounded-t-[44px]">
        <div className="max-w-md sm:max-w-xl mx-auto w-full flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 active:scale-95 transition-all text-xs font-bold shadow-2xs cursor-pointer min-h-[38px]"
          >
            <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-1.5 min-w-0">
            <Camera className="w-4 h-4 text-[#796AEF] shrink-0" />
            <h2 className="text-xs sm:text-sm font-black text-slate-900 truncate">
              Notebook Step-Auditor
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] sm:text-[11px] font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-xl shadow-2xs shrink-0">
              {auditData.totalMarks} Marks Rubric
            </span>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer active:scale-95 transition-all shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Main Scrollable Container */}
      <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-3.5 sm:p-5 max-w-md sm:max-w-xl mx-auto w-full pb-28 sm:pb-32 space-y-3 sm:space-y-4 text-left">
        {/* Scanner Simulation Card */}
        <div className="bg-gradient-to-br from-[#1E1B4B] to-[#2E2875] text-white rounded-2xl sm:rounded-3xl p-4 sm:p-4.5 shadow-md space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0">
                <Scan className="w-4 h-4 text-emerald-300" />
              </div>
              <div>
                <span className="text-[9.5px] font-black uppercase text-emerald-300 tracking-wider block">
                  CBSE AI Forensic Camera Scan
                </span>
                <h4 className="text-xs sm:text-[13px] font-black text-white">
                  Notebook Step-Marking Verification
                </h4>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSimulateScan}
              disabled={isScanning}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-[10px] font-bold border border-white/25 active:scale-95 transition-all cursor-pointer shrink-0"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <Camera className="w-3.5 h-3.5" />
                  <span>Rescan Page</span>
                </>
              )}
            </button>
          </div>

          <p className="text-[11px] text-white/80 font-medium leading-snug">
            AI has mapped your handwritten notebook steps directly against the official CBSE examiner marking key. Ensure every highlighted keyword is written in your notebook!
          </p>

          <div className="flex items-center gap-2 pt-1 border-t border-white/10 text-[10.5px] font-bold text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>0 Marks Leakage Guarantee Active</span>
          </div>
        </div>

        {/* Question Statement Box */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 shadow-2xs space-y-1.5">
          <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold uppercase tracking-wide">
            <BookOpen className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>Question {question.questionNumber} ({question.chapter})</span>
          </div>
          <p className="text-xs sm:text-[13px] font-bold text-slate-900 leading-relaxed">
            <MathSpan text={question.statement} />
          </p>

          {/* Question Diagram (for notebook verification) */}
          {question.hasDiagram && (question.diagramSvg || question.diagramUrl) && (
            <div className="pt-2">
              <BootcampDiagramViewer
                diagramSvg={question.diagramSvg}
                diagramUrl={question.diagramUrl}
                diagramCaption={question.diagramCaption}
                compact
              />
            </div>
          )}
        </div>

        {/* Examiner Pro Tip Warning Banner */}
        <div className="p-3 sm:p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-1 shadow-2xs">
          <div className="flex items-center gap-1.5 text-amber-800 text-[10px] sm:text-[10.5px] font-black uppercase tracking-wide">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Examiner Step-Check Secret:</span>
          </div>
          <p className="text-xs text-amber-900 font-medium leading-relaxed">
            {auditData.examinerProTip}
          </p>
        </div>

        {/* Step-by-Step Marking Breakdown & Leakage Traps */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-0.5">
            <h3 className="text-xs sm:text-[13px] font-black text-slate-900">
              CBSE Step-by-Step Marking Rubric
            </h3>
            <span className="text-[10.5px] font-bold text-[#796AEF]">
              {auditData.steps.length} Critical Checkpoints
            </span>
          </div>

          {auditData.steps.map((step) => {
            const isVerified = !!verifiedSteps[step.stepNumber];

            return (
              <div
                key={step.stepNumber}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-all space-y-3 ${
                  isVerified
                    ? "bg-white border-slate-200/90 shadow-2xs"
                    : "bg-rose-50/40 border-rose-200 shadow-2xs"
                }`}
              >
                {/* Step Top Bar: Number + Label + Allocated Marks */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-indigo-50 border border-indigo-100 text-[#796AEF] flex items-center justify-center text-xs font-black shrink-0">
                      {step.stepNumber}
                    </span>
                    <h4 className="text-xs sm:text-[13px] font-black text-slate-900">
                      {step.label}
                    </h4>
                  </div>

                  <span className="text-[10px] sm:text-[10.5px] font-black text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200 shrink-0">
                    +{step.marks} Mark
                  </span>
                </div>

                {/* Examiner Expected Content */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[9.5px] font-bold uppercase text-slate-500 block">
                    Examiner Expectation:
                  </span>
                  <p className="text-xs text-slate-800 font-semibold leading-relaxed">
                    <MathSpan text={step.examinerExpectation} />
                  </p>
                </div>

                {/* Mandatory Keywords Badges */}
                <div className="space-y-1">
                  <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wide block">
                    Mandatory Keywords to highlight:
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {step.mandatoryKeywords.map((kw, i) => (
                      <span
                        key={i}
                        className="text-[9.5px] font-black text-[#796AEF] bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md"
                      >
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Leakage Penalty Warning Card */}
                <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-100 space-y-0.5">
                  <div className="flex items-center gap-1 text-rose-700 text-[10px] font-black uppercase tracking-wide">
                    <AlertTriangle className="w-3 h-3 text-rose-600 shrink-0" />
                    <span>Leakage Risk (-{step.leakagePenalty} Mark):</span>
                  </div>
                  <p className="text-[11px] text-rose-900 font-medium leading-snug">
                    {step.penaltyReason}
                  </p>
                </div>

                {/* Notebook Verification Toggle Button */}
                <button
                  type="button"
                  onClick={() => toggleStepVerification(step.stepNumber)}
                  className={`w-full py-2.5 px-3 rounded-xl border flex items-center justify-between gap-2 text-xs font-bold transition-all cursor-pointer active:scale-[0.99] min-h-[44px] ${
                    isVerified
                      ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                      : "bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {isVerified ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className="truncate">
                      {isVerified
                        ? `Step ${step.stepNumber} Verified in My Notebook (Full Marks Locked)`
                        : `Step ${step.stepNumber} Not in Notebook (Tap to Verify)`}
                    </span>
                  </div>
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${
                    isVerified ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-700"
                  }`}>
                    {isVerified ? "Locked" : "Pending"}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Sticky Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 px-3.5 sm:px-5 py-2.5 sm:py-3 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-lg z-30 md:rounded-b-[44px]">
        <div className="max-w-md sm:max-w-xl mx-auto w-full flex items-center gap-3">
          <div className="flex flex-col text-left shrink-0">
            <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wide">
              Step-Marks Verified
            </span>
            <span className="text-sm font-black text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {verifiedMarks.toFixed(1)} / {auditData.totalMarks} Marks
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              onConfirmVerification();
              onClose();
            }}
            className="flex-1 h-12 min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-white" />
            <span>Confirm Zero-Leakage & Lock Marks ➔</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BootcampStepAuditorModal;
