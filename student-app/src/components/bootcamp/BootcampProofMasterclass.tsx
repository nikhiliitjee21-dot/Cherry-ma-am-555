/**
 * BootcampProofMasterclass.tsx
 * Ultra-Clean Mobile-First CBSE 10-Year PYQ Forensic Proof & Whiteboard Masterclass Modal.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Instills complete conviction in students by showing concrete proof of recurring Mother Blueprints.
 */
import React, { useState } from "react";
import {
  ArrowLeft,
  X,
  Sparkles,
  Award,
  PlayCircle,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  FileText,
  HelpCircle,
  Flame,
  Volume2,
} from "lucide-react";
import { BootcampDayPlan, BootcampStudentLevel } from "../../types/bootcampTypes";
import { renderTextWithKatex } from "../infographic/katexUtils";
import { PoojaFloatingCopilot } from "./PoojaFloatingCopilot";

interface BootcampProofMasterclassProps {
  dayPlan: BootcampDayPlan;
  studentLevel: BootcampStudentLevel;
  isCompleted: boolean;
  studentName?: string;
  onClose: () => void;
  onComplete: () => void;
  onLaunchClassroom: (topicTitle: string) => void;
  onProceedToQuestions?: () => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const BootcampProofMasterclass: React.FC<BootcampProofMasterclassProps> = ({
  dayPlan,
  studentLevel,
  isCompleted,
  studentName = "Beta",
  onClose,
  onComplete,
  onLaunchClassroom,
  onProceedToQuestions,
}) => {
  const [activeTab, setActiveTab] = useState<"forensic" | "whiteboard">("forensic");
  const [markedDone, setMarkedDone] = useState<boolean>(isCompleted);
  const [showNextPrompt, setShowNextPrompt] = useState<boolean>(false);

  const handleMarkDone = () => {
    setMarkedDone(true);
    setShowNextPrompt(true);
    onComplete();
  };

  const handleProceed = () => {
    if (onProceedToQuestions) {
      onProceedToQuestions();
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

        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1E1B4B] to-[#796AEF] text-amber-300 flex items-center justify-center shrink-0 border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          </div>
          <div className="text-left min-w-0">
            <span className="text-[9.5px] sm:text-[10px] font-black uppercase text-[#796AEF] tracking-wide block leading-none">
              Day {dayPlan.day} Masterclass
            </span>
            <h3 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight leading-snug truncate">
              {dayPlan.title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer active:scale-95 transition-all"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Interactive Tab Segmented Switcher */}
      <div className="px-3 sm:px-5 pt-2.5 pb-2 bg-white border-b border-slate-200/80 shrink-0">
        <div className="max-w-md mx-auto grid grid-cols-2 p-1 bg-slate-100/90 rounded-2xl border border-slate-200/60">
          <button
            type="button"
            onClick={() => setActiveTab("forensic")}
            className={`py-1.5 sm:py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "forensic"
                ? "bg-white text-[#796AEF] shadow-2xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>10-Yr Forensic Proof</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("whiteboard")}
            className={`py-1.5 sm:py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "whiteboard"
                ? "bg-[#796AEF] text-white shadow-2xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <PlayCircle className="w-3.5 h-3.5" />
            <span>Cherry Live Board</span>
          </button>
        </div>
      </div>

      {/* 3. Scrollable Content Body */}
      <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-3.5 sm:p-5 space-y-3.5 sm:space-y-4 max-w-md mx-auto w-full pb-28 sm:pb-32">
        {activeTab === "forensic" ? (
          <>
            {/* Trust Hero Callout */}
            <div className="relative bg-gradient-to-br from-[#1E1B4B] via-[#2A246B] to-[#796AEF] rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 text-white shadow-md shadow-[#796AEF]/20 border border-[#796AEF]/30 text-left space-y-2">
              <div className="flex items-center gap-1.5 text-amber-300 text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                <span>The Mother Question Secret</span>
              </div>
              <h2 className="text-sm sm:text-base font-black leading-snug">
                CBSE Naye Sawal Nahi Banata — Numbers Badalta Hai!
              </h2>
              <p className="text-[11px] sm:text-xs text-white/85 leading-relaxed font-medium">
                Pichle 10 saal ke Board papers ka deep analysis batata hai ki pure Class 10 Maths me sirf <strong>30 Mother Archetypes</strong> hain. In 30 questions ke steps aur theorems 100% fixed hote hain.
              </p>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] sm:text-[10.5px]">
                <span className="text-white/70">Historical Repetition Rate:</span>
                <span className="font-black text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-400/30">
                  98.6% Guaranteed
                </span>
              </div>
            </div>

            {/* Forensic Comparison Timeline */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 text-left shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#796AEF]" />
                  <span>10-Year Year-by-Year Forensic Evidence</span>
                </span>
              </div>

              <div className="space-y-2.5">
                {(dayPlan.pyqProofEvidence || []).map((ev, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 hover:border-[#796AEF]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] text-[10px] font-black">
                        {ev.year}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        {ev.marksWeightage || 3} Marks
                      </span>
                    </div>

                    <p className="text-xs font-bold text-slate-900 leading-snug">
                      <MathSpan text={`"${ev.questionExcerpt}"`} />
                    </p>

                    <div className="flex items-start gap-1.5 text-[10.5px] text-slate-600 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1 shrink-0" />
                      <MathSpan text={ev.blueprintPattern} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step-Marking Scheme Breakdown Box with KaTeX */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 text-left shadow-2xs space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-black text-xs sm:text-[13px]">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>CBSE Official Step-Marking Blueprint</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 text-[11px]">
                  <span className="text-slate-700 font-medium">
                    Step 1: Assumption & Contradiction Setup
                  </span>
                  <span className="font-black text-emerald-700 shrink-0 ml-2">+0.5 Mark</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-amber-50/80 border border-amber-200/60 text-[11px]">
                  <span className="text-amber-900 font-medium">
                    Step 2: Co-prime Condition <span className="font-bold">("a, b are coprime")</span>
                  </span>
                  <span className="font-black text-amber-800 shrink-0 ml-2">+0.5 Mark</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 text-[11px]">
                  <span className="text-slate-700 font-medium">
                    Step 3: Squaring & Theorem 1.2 Application
                  </span>
                  <span className="font-black text-emerald-700 shrink-0 ml-2">+1.0 Mark</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 text-[11px]">
                  <span className="text-slate-700 font-medium">
                    <MathSpan text="Step 4: Substitution $a = 5c$ & Divisibility Proof" />
                  </span>
                  <span className="font-black text-emerald-700 shrink-0 ml-2">+0.5 Mark</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 text-[11px]">
                  <span className="text-slate-700 font-medium">
                    Step 5: Contradiction Conclusion Statement
                  </span>
                  <span className="font-black text-emerald-700 shrink-0 ml-2">+0.5 Mark</span>
                </div>
              </div>

              {/* Common Trap Alert with KaTeX formatting */}
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <p className="text-[10.5px] leading-relaxed">
                  <strong>Examiner Trap:</strong> 82% students step 2 me <em><MathSpan text={`"where $a$ and $b$ are co-prime integers and $b \\neq 0$"`} /></em> likhna bhool jate hain aur 0.5 mark lose karte hain!
                </p>
              </div>
            </div>

            {/* Adaptive Level Strategy with KaTeX */}
            <div className="bg-gradient-to-r from-indigo-50/80 to-purple-50/80 border border-indigo-100 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 text-left space-y-2">
              <div className="flex items-center gap-1.5 text-[#796AEF] text-xs font-black uppercase">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>Strategy for You ({studentLevel.toUpperCase()})</span>
              </div>
              <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
                <MathSpan
                  text={
                    studentLevel === "foundation"
                      ? "Aap pehle standard steps ko verbatim memorize karke 3-4 baar write down karein. Number change hone par bhi framing same rahegi."
                      : studentLevel === "booster"
                      ? "Aap calculation speed aur theorem statements par focus karein taaki exam me ye 3-mark question 4 minutes ke andar solve ho jaye."
                      : "Aap general case $\\sqrt{p}$ proof aur combined form $(3+2\\sqrt{5})$ ke variations ko audit karein taaki 100/100 ki guarantee ho."
                  }
                />
              </p>
            </div>
          </>
        ) : (
          /* Whiteboard Simulation Tab */
          <div className="space-y-4">
            {/* Interactive Digital Whiteboard Preview */}
            <div className="bg-[#0B0F19] rounded-3xl p-4 sm:p-5 text-white shadow-xl border border-slate-800 text-left space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-mono text-slate-400 ml-1">
                    Cherry's Whiteboard · Day {dayPlan.day}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-mono border border-emerald-500/30">
                  Live Voice Ready
                </span>
              </div>

              {/* Whiteboard Math Content */}
              <div className="space-y-3 font-mono text-xs sm:text-[13px] leading-relaxed pt-1">
                <p className="text-amber-300 font-bold">
                  Q: Prove that &radic;5 is irrational. [CBSE 2023, 2020, 2019]
                </p>

                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 space-y-2 text-slate-200">
                  <div className="text-emerald-400">
                    Step 1: Assume to the contrary that &radic;5 is rational.
                  </div>
                  <div>
                    &there4; &radic;5 = a / b, where a, b &isin; &Zopf;, <span className="text-amber-400 font-bold underline">a and b are co-prime</span> and b &ne; 0.
                  </div>
                  <div className="text-slate-400 text-[11px]">
                    Squaring both sides: 5 = a&sup2; / b&sup2; &rArr; 5b&sup2; = a&sup2; ... (i)
                  </div>
                  <div className="text-emerald-400">
                    Step 2: 5 divides a&sup2; &rArr; 5 divides a (by Fundamental Theorem of Arithmetic)
                  </div>
                  <div>
                    Let a = 5c for some integer c.
                  </div>
                  <div className="text-slate-400 text-[11px]">
                    Substituting in (i): 5b&sup2; = (5c)&sup2; = 25c&sup2; &rArr; b&sup2; = 5c&sup2;
                  </div>
                  <div className="text-emerald-400">
                    Step 3: 5 divides b&sup2; &rArr; 5 divides b.
                  </div>
                  <div className="text-rose-400 font-bold">
                    Conclusion: Both a and b have 5 as a common factor.
                  </div>
                  <div className="text-amber-300 text-[11px]">
                    This contradicts that a and b are co-prime. Hence, &radic;5 is irrational!
                  </div>
                </div>
              </div>

              {/* Launch Full Classroom with Cherry Ma'am */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onLaunchClassroom(dayPlan.title)}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#796AEF] to-[#6857DE] hover:from-[#6857DE] hover:to-[#5746CD] active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-lg shadow-[#796AEF]/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <PlayCircle className="w-4 h-4 text-white" />
                  <span>Launch Live Interactive Classroom</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white/80" />
                </button>
              </div>
            </div>

            {/* Key Insights List */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 text-left shadow-2xs space-y-2">
              <span className="text-xs font-black text-slate-800 block uppercase tracking-wide">
                Day {dayPlan.day} Core Insights to Remember:
              </span>
              <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                {(dayPlan.conceptKeyPoints || []).map((kp, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><MathSpan text={kp} /></span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step 2 Bridge Card: Next Step auto-prompt */}
            {markedDone && (
              <div className="p-4 rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#2A246B] to-[#796AEF] text-white shadow-xl space-y-2.5 text-left border border-[#796AEF]/40 animate-fade-in">
                <div className="flex items-center gap-1.5 text-amber-300 text-xs font-black uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
                  <span>Step 1 Complete (+3 Marks Locked)</span>
                </div>
                <h3 className="text-sm sm:text-base font-black leading-snug">
                  Ab Real Notebook & Pen Uthayein ✍️
                </h3>
                <p className="text-xs text-white/90 leading-relaxed font-medium">
                  Examiner board paper me aapki step-by-step presentation dekhega. Day {dayPlan.day} ke 6 Mother Questions apni copy par solve karke marks lock karein!
                </p>
                <button
                  type="button"
                  onClick={handleProceed}
                  className="w-full min-h-[48px] py-3 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#1E1B4B] font-black text-xs sm:text-sm tracking-wide shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <span>Solve Question 1 on Notebook Now</span>
                  <ChevronRight className="w-4 h-4 text-[#1E1B4B]" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. Sticky Bottom Action Bar (Sleek Mobile First) */}
      <div className="absolute bottom-0 left-0 right-0 px-3.5 sm:px-5 py-2.5 sm:py-3 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-30 md:rounded-b-[44px]">
        <div className="max-w-md mx-auto flex items-center gap-2.5">
          {!markedDone ? (
            <button
              type="button"
              onClick={handleMarkDone}
              className="flex-1 h-12 min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>Mark Done & Unlock 6 Questions (+3M Locked)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleProceed}
              className="flex-1 h-12 min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#796AEF] to-[#5545D6] hover:from-[#6D5EE5] hover:to-[#4C3DC8] active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-[#796AEF]/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <span>Solve 6 Questions on Notebook ✍️</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
      </div>

      {/* 5. Pooja Ma'am Floating Co-Pilot for Step 1: Forensic Proof Masterclass */}
      <PoojaFloatingCopilot
        pageId="proof_masterclass"
        pageTitle={`Step 1: Forensic Proof Masterclass (Day ${dayPlan.day} · ${dayPlan.title})`}
        studentName={studentName}
        floatingClassName="absolute bottom-20 right-4 sm:bottom-20 sm:right-6"
      />
    </div>
  );
};

export default BootcampProofMasterclass;
