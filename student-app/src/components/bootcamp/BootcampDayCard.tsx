/**
 * BootcampDayCard.tsx
 * Ultra-Clean Mobile-First Day Card for EDURACT Bootcamp.
 * Implements Strict Linear Quest & Progressive Disclosure (One Section at a Time).
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 */
import React from "react";
import {
  PlayCircle,
  Target,
  Zap,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  FileText,
  Lock,
  ArrowRight,
  Check,
  Award,
  Clock,
  Trophy,
} from "lucide-react";
import { BootcampDayPlan, BootcampDayProgress } from "../../types/bootcampTypes";
import {
  getDailySectionsProgression,
  getCurrentActiveSectionNumber,
} from "../../utils/bootcampProgressionEngine";

interface BootcampDayCardProps {
  dayPlan: BootcampDayPlan;
  dayProgress: BootcampDayProgress;
  onStartMasterclass: () => void;
  onOpenQuestions: () => void;
  onStartSprint: () => void;
  onOpenCaseStudy: () => void;
  onOpenSecADrill: () => void;
  onProceedNextDay?: () => void;
  onOpenRoadmap?: () => void;
}

export const BootcampDayCard: React.FC<BootcampDayCardProps> = ({
  dayPlan,
  dayProgress,
  onStartMasterclass,
  onOpenQuestions,
  onStartSprint,
  onOpenCaseStudy,
  onOpenSecADrill,
  onProceedNextDay,
  onOpenRoadmap,
}) => {
  const sections = getDailySectionsProgression(
    dayPlan.day,
    dayProgress,
    dayPlan.questionsCount
  );
  const activeSectionNumber = getCurrentActiveSectionNumber(
    dayProgress,
    dayPlan.questionsCount
  );

  const handlers = {
    masterclass: onStartMasterclass,
    questions: onOpenQuestions,
    sprint: onStartSprint,
    case_study: onOpenCaseStudy,
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 text-left shadow-2xs space-y-3 sm:space-y-3.5 select-none transition-all">
      {/* 1. Unified Bento Mission Header */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-50/90 via-purple-50/20 to-slate-50/60 border border-slate-200/80 p-3 sm:p-4 space-y-2.5">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#796AEF] bg-purple-100/90 border border-purple-200/80 px-2.5 py-0.5 rounded-full shadow-2xs">
              Day {dayPlan.day} Mission
            </span>
            <span className="text-[10px] font-extrabold text-slate-600 bg-white/90 px-2.5 py-0.5 rounded-full border border-slate-200/80 shadow-2xs flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>{dayPlan.durationMins} Mins</span>
            </span>
          </div>

          <div className="h-7 px-2.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-[11px] font-black flex items-center gap-1 shadow-2xs shrink-0">
            <Award className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>+{dayPlan.targetMarks} Marks</span>
          </div>
        </div>

        {/* Hero Title & Subtopics */}
        <div className="space-y-1.5">
          <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug">
            {dayPlan.title}
          </h3>

          <div className="flex items-center gap-1.5 flex-wrap">
            {dayPlan.subtitle.split(/[•·]/).map((topic, i) => (
              <span
                key={i}
                className="text-[9.5px] font-bold text-slate-600 bg-white/90 border border-slate-200/70 px-2 py-0.5 rounded-full shadow-2xs flex items-center gap-1"
              >
                <span className="w-1 h-1 rounded-full bg-indigo-400" />
                <span>{topic.trim()}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Integrated 10-Yr CBSE Blueprint Callout */}
        <div className="bg-white/95 border border-purple-200/80 rounded-xl p-2.5 flex items-center justify-between gap-2 shadow-2xs">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#796AEF] to-[#5545D6] text-white flex items-center justify-center shrink-0 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0 text-left">
              <span className="text-[8.5px] font-black uppercase tracking-wider text-[#796AEF] block leading-none">
                10-Yr CBSE Blueprint
              </span>
              <span className="text-[11px] sm:text-xs font-black text-slate-800 block truncate mt-0.5">
                {dayPlan.day === 1
                  ? "Contradiction Proof (√5 Irrationality)"
                  : dayPlan.day === 2
                  ? "Speed-Distance Quadratic & AP Summation"
                  : dayPlan.day === 3
                  ? "BPT Theorem & Heights & Distances"
                  : dayPlan.day === 4
                  ? "Tangent Theorems & Surface Volumes"
                  : "Mean/Median & Card/Dice Probability"}
              </span>
            </div>
          </div>
          <span className="text-[9px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full shrink-0 shadow-2xs">
            Fixed 100%
          </span>
        </div>
      </div>

      {/* 3. Progressive Quest Sections (One Active Task at a Time) */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 px-0.5">
          <div className="flex items-center gap-2">
            <span className="font-black text-slate-900 tracking-tight">Today's 4 Steps</span>
            {/* 4 Micro Progress Dots */}
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4].map((step) => (
                <span
                  key={step}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    step < activeSectionNumber
                      ? "bg-emerald-500"
                      : step === activeSectionNumber
                      ? "bg-[#796AEF] ring-2 ring-[#796AEF]/30"
                      : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>
          <span className="text-[10px] font-black text-[#796AEF] bg-violet-50 px-2 py-0.5 rounded-full border border-violet-200/60 shadow-2xs">
            {activeSectionNumber <= 4 ? `Step ${activeSectionNumber} of 4` : "Done 🎉"}
          </span>
        </div>

        {/* If All 4 Steps Completed, show Grand Day Victory Card */}
        {activeSectionNumber === 5 ? (
          <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md text-left space-y-3 animate-fade-in">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-white shrink-0">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-100 block">
                  Day {dayPlan.day} Conquered!
                </span>
                <h4 className="text-sm sm:text-base font-black text-white">
                  +{dayPlan.targetMarks} Marks 100% Secured 🎓
                </h4>
              </div>
            </div>
            <p className="text-xs text-white/90 font-medium leading-relaxed">
              Aapne Day {dayPlan.day} ke charo steps successfully master kar liye hain. Agla din ab unlocked hai!
            </p>
            {dayPlan.day < 5 ? (
              onProceedNextDay && (
                <button
                  type="button"
                  onClick={onProceedNextDay}
                  className="w-full min-h-[48px] py-3 px-4 rounded-xl sm:rounded-2xl bg-white hover:bg-emerald-50 active:scale-[0.98] text-emerald-800 font-black text-xs sm:text-sm tracking-wide shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <span>Proceed to Day {dayPlan.day + 1} Mission ➔</span>
                </button>
              )
            ) : (
              onOpenRoadmap && (
                <button
                  type="button"
                  onClick={onOpenRoadmap}
                  className="w-full min-h-[48px] py-3 px-4 rounded-xl sm:rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#1E1B4B] font-black text-xs sm:text-sm tracking-wide shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Sparkles className="w-4 h-4 text-[#1E1B4B] fill-[#1E1B4B]" />
                  <span>Launch 55-Day GPS Roadmap & 3 Mocks ➔</span>
                </button>
              )
            )}
          </div>
        ) : null}

        {/* Connected Vertical Stepper Rail linking all 4 daily steps */}
        <div className="space-y-2.5 pt-1">
          {sections.map((sec, index) => {
            const isLast = index === sections.length - 1;

            return (
              <div key={sec.sectionId} className="relative flex items-start gap-2.5">
                {/* Stepper Node & Vertical Spine */}
                <div className="flex flex-col items-center self-stretch shrink-0 pt-2.5">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] z-10 transition-all ${
                      sec.isCompleted
                        ? "bg-emerald-500 text-white ring-4 ring-emerald-100 shadow-xs"
                        : sec.isActive
                        ? "bg-gradient-to-br from-[#796AEF] to-[#5545D6] text-white ring-4 ring-purple-100 shadow-sm"
                        : "bg-slate-100 border border-slate-300/80 text-slate-400"
                    }`}
                  >
                    {sec.isCompleted ? (
                      <Check className="w-3 h-3 stroke-[3]" />
                    ) : sec.isActive ? (
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    ) : (
                      <Lock className="w-2.5 h-2.5 text-slate-400" />
                    )}
                  </div>
                  {!isLast && (
                    <div
                      className={`w-0.5 flex-1 my-1.5 rounded-full transition-all ${
                        sec.isCompleted ? "bg-emerald-400" : "bg-slate-200/80"
                      }`}
                    />
                  )}
                </div>

                {/* Step Card Content */}
                <div className="flex-1 min-w-0">
                  {/* A. COMPLETED STEP */}
                  {sec.isCompleted && !sec.isActive && (
                    <div
                      onClick={handlers[sec.sectionId]}
                      className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/60 flex items-center justify-between gap-2 cursor-pointer hover:bg-emerald-100/60 active:scale-[0.99] transition-all text-left min-h-[44px]"
                    >
                      <div className="min-w-0">
                        <span className="text-[9.5px] font-black text-emerald-800 block leading-none">
                          Step {sec.sectionNumber} Completed
                        </span>
                        <h5 className="text-[11.5px] font-bold text-slate-800 truncate mt-0.5">
                          {sec.title}
                        </h5>
                      </div>
                      <span className="text-[10px] font-black text-emerald-700 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200/80 shadow-2xs shrink-0">
                        Done ✓
                      </span>
                    </div>
                  )}

                  {/* B. ACTIVE STEP */}
                  {sec.isActive && (
                    <div className="relative p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-purple-50/90 via-white to-indigo-50/30 border-2 border-[#796AEF] shadow-lg shadow-purple-500/10 text-left space-y-3 overflow-hidden animate-fade-in transition-all">
                      {/* Subtle Ambient Radial Glow */}
                      <div className="absolute -top-10 -right-10 w-28 h-28 bg-purple-400/15 rounded-full blur-xl pointer-events-none" />

                      <div className="flex items-center justify-between gap-2 relative z-10">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#5545D6] bg-purple-100/90 border border-purple-200 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shadow-2xs">
                          <Sparkles className="w-3 h-3 text-[#796AEF] fill-[#796AEF]/30" />
                          Active Mission
                        </span>
                        <span className="text-[10px] font-black text-slate-700 bg-white/95 px-2.5 py-0.5 rounded-full border border-slate-200/90 shadow-2xs flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          <span>{sec.durationLabel}</span>
                        </span>
                      </div>

                      <div className="space-y-0.5 relative z-10">
                        <h4 className="text-[14.5px] sm:text-base font-black text-slate-900 tracking-tight leading-snug">
                          {sec.title}
                        </h4>
                        <p className="text-[11.5px] text-slate-500 font-semibold leading-normal">
                          {sec.subtitle}
                        </p>
                      </div>

                      {/* Visual Segmented Pip Progress for Question Deck */}
                      {sec.sectionId === "questions" && (
                        <div className="space-y-1 relative z-10">
                          <div className="bg-slate-100/90 p-1 rounded-full border border-slate-200/80 flex items-center gap-1">
                            {Array.from({ length: dayPlan.questionsCount }).map((_, idx) => (
                              <div
                                key={idx}
                                className={`h-2 flex-1 rounded-full transition-all duration-500 ${
                                  idx < (dayProgress.solvedQuestionIds?.length || 0)
                                    ? "bg-gradient-to-r from-emerald-400 to-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]"
                                    : "bg-white/80"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Micro-Badge for Speed Sprint */}
                      {sec.sectionId === "sprint" && (
                        <div className="flex items-center gap-2 pt-0.5 relative z-10">
                          <span className="text-[10px] font-black text-amber-700 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md flex items-center gap-1 shadow-2xs">
                            <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                            5 Rapid MCQs
                          </span>
                          <span className="text-[10px] font-bold text-slate-500">
                            2 Mins per Question · Countdown Active
                          </span>
                        </div>
                      )}

                      {/* Primary Action Button */}
                      <button
                        type="button"
                        onClick={handlers[sec.sectionId]}
                        className="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#796AEF] via-[#6857DE] to-[#5545D6] hover:from-[#6D5EE5] hover:to-[#4C3DC8] active:scale-[0.98] text-white font-black text-xs sm:text-[13px] tracking-wide shadow-md shadow-[#796AEF]/30 ring-1 ring-white/20 flex items-center justify-center gap-2 cursor-pointer transition-all relative z-10"
                      >
                        <span>
                          {sec.sectionId === "masterclass"
                            ? "Start Masterclass"
                            : sec.sectionId === "questions"
                            ? "Solve Question Deck"
                            : sec.sectionId === "sprint"
                            ? "Start Speed Sprint"
                            : "Start Case Study Lab"}
                        </span>
                        <ArrowRight className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  )}

                  {/* C. LOCKED UPCOMING STEP */}
                  {!sec.isCompleted && !sec.isActive && (
                    <div className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-200/60 flex items-center justify-between gap-2 text-left min-h-[44px]">
                      <div className="min-w-0">
                        <span className="text-[9px] font-bold text-slate-400 block leading-none">
                          Step {sec.sectionNumber} · Locked
                        </span>
                        <h5 className="text-[11.5px] font-semibold text-slate-500 truncate mt-0.5">
                          {sec.title}
                        </h5>
                      </div>
                      <span className="text-[9.5px] font-bold text-slate-400 bg-white/80 border border-slate-200/70 px-2 py-0.5 rounded-full shrink-0 shadow-2xs">
                        Step {sec.sectionNumber - 1} Required
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Golden Trophy Bonus Section Pod */}
      {(() => {
        const isDayComplete = activeSectionNumber === 5;
        return (
          <div
            onClick={isDayComplete ? onOpenSecADrill : undefined}
            className={`p-3 rounded-2xl transition-all flex items-center justify-between gap-2.5 min-h-[50px] ${
              isDayComplete
                ? "bg-gradient-to-r from-amber-500/15 via-amber-400/10 to-yellow-500/15 border-2 border-amber-300 shadow-md shadow-amber-500/10 hover:border-amber-400 cursor-pointer group active:scale-[0.99]"
                : "bg-gradient-to-r from-amber-50/40 via-slate-50/60 to-amber-50/30 border border-amber-200/60 cursor-not-allowed shadow-2xs"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 shadow-2xs transition-transform ${
                  isDayComplete
                    ? "bg-gradient-to-br from-amber-400 to-amber-600 text-white group-hover:scale-105 shadow-amber-500/20"
                    : "bg-amber-100/80 border border-amber-200/60 text-amber-700"
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 text-left">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className={`text-[9.5px] font-black uppercase tracking-wider ${isDayComplete ? "text-amber-800" : "text-amber-700"}`}>
                    Bonus Section A
                  </span>
                  <span className="bg-amber-100/90 text-amber-900 border border-amber-200/80 px-2 py-0.2 rounded-full font-black text-[8px] uppercase shadow-2xs">
                    20 MCQs
                  </span>
                </div>
                <h4 className={`text-[12px] font-black mt-0.5 leading-snug truncate ${isDayComplete ? "text-slate-900" : "text-slate-700"}`}>
                  Board MCQs & Assertion Drill
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {isDayComplete ? (
                dayProgress.secADrillCompleted ? (
                  <span className="flex items-center gap-1 text-[10px] font-black text-emerald-800 bg-white px-2.5 py-1 rounded-full border border-emerald-200 shadow-2xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {dayProgress.secAScore || 0}/20
                  </span>
                ) : (
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-[11px] font-black shadow-sm group-hover:scale-105 transition-all">
                    <span>Start Drill</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                )
              ) : (
                <span className="text-[9.5px] font-extrabold text-amber-800/80 bg-white/95 border border-amber-200/80 px-2.5 py-1 rounded-full shrink-0 shadow-2xs flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5 text-amber-600" />
                  <span>4 Steps Required</span>
                </span>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default BootcampDayCard;
