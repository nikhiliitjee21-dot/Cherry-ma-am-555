/**
 * BootcampMasteryCard.tsx
 * Ultra-Clean Mobile-First 55-Day GPS Battle Roadmap & 70+ Readiness Audit Card for EDURACT Bootcamp.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Translates the 5-day bootcamp launchpad into an unstoppable 55-day GPS mission until Board 2027.
 */
import React, { useState, useMemo } from "react";
import {
  Calendar,
  CheckCircle2,
  FileText,
  ChevronRight,
  Flame,
  ShieldCheck,
  Camera,
  Clock,
  Sparkles,
  ShieldAlert,
} from "lucide-react";
import { BootcampStudentLevel } from "../../types/bootcampTypes";
import { loadTargetExamDate, saveTargetExamDate } from "../../features/bootcamp/bootcampStorage";
import {
  calculateDynamicGpsPlan,
  toLocalDateStr,
  formatCalendarDate,
  parseDateInput,
} from "../../utils/dynamicGpsEngine";

interface BootcampMasteryCardProps {
  totalLockedMarks: number;
  studentLevel: BootcampStudentLevel;
  studentName?: string;
  onOpenMockTest?: (mockNumber: number) => void;
}

export const BootcampMasteryCard: React.FC<BootcampMasteryCardProps> = ({
  totalLockedMarks,
  studentLevel,
  onOpenMockTest,
}) => {
  const [activeTab, setActiveTab] = useState<"roadmap" | "mocks">("roadmap");
  const [examDate, setExamDate] = useState<string>(() => loadTargetExamDate());

  // Dynamically calculate the personalized study plan whenever exam date changes
  const dynamicPlan = useMemo(() => calculateDynamicGpsPlan(examDate), [examDate]);

  // Earliest date student can pick is tomorrow
  const tomorrowStr = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return toLocalDateStr(tomorrow);
  }, []);

  const handleExamDateChange = (newDateStr: string) => {
    if (!newDateStr) return;
    setExamDate(newDateStr);
    saveTargetExamDate(newDateStr);
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 text-left shadow-2xs space-y-3.5 sm:space-y-4 select-none">
      {/* 0. Interactive Exam Date Selector Bar (100% Mobile-First) */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-3 sm:p-3.5 space-y-2 text-left">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="exam-date-input" className="flex items-center gap-1.5 text-xs font-black text-slate-800">
            <Calendar className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>Your First Board Exam Start Date</span>
          </label>
          <span className="text-[10px] font-bold text-[#796AEF] bg-[#796AEF]/10 px-2 py-0.5 rounded-full border border-[#796AEF]/20">
            Personalized GPS
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            id="exam-date-input"
            type="date"
            min={tomorrowStr}
            value={examDate}
            onChange={(e) => handleExamDateChange(e.target.value)}
            className="h-11 min-h-[44px] w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF] shadow-2xs cursor-pointer"
          />
        </div>

        {/* 1-Day Pre-Exam Buffer Notice */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-950 text-[10px] sm:text-[11px] font-semibold leading-tight">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>
            <strong>1-Day Pre-Exam Buffer Active:</strong> {formatCalendarDate(parseDateInput(dynamicPlan.bufferDateStr), true)} is reserved exclusively for Exam 1 prep.
          </span>
        </div>
      </div>

      {/* 1. Grand Finale Hero Readiness Certificate */}
      <div className="relative bg-gradient-to-br from-[#1E1B4B] via-[#2A246B] to-[#796AEF] rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 text-white shadow-md shadow-[#796AEF]/20 border border-[#796AEF]/30 overflow-hidden text-left space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-[10px] font-black uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
            <span>Personalized GPS Blueprint</span>
          </span>
          <span className="text-[10px] font-black text-amber-300 bg-black/30 px-2.5 py-0.5 rounded-full border border-white/10 uppercase">
            Level: {studentLevel}
          </span>
        </div>

        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-black tracking-tight text-white leading-snug">
            {dynamicPlan.availableStudyDays}-Day Personalized GPS Board Battle Roadmap
          </h2>
          <p className="text-[11px] sm:text-xs text-white/85 leading-relaxed font-medium">
            Aapke pehle exam ({formatCalendarDate(parseDateInput(dynamicPlan.firstExamDateStr))}) se pehle 1-day buffer chhodkar Maths ke liye <strong>{dynamicPlan.availableStudyDays} din bache hain</strong>. Daily {dynamicPlan.dailyMinutes} mins ({dynamicPlan.questionsPerDay} Q/day) spaced review se 70+ marks pakke!
          </p>
        </div>

        {/* Dynamic Metric Badges */}
        <div className="grid grid-cols-3 gap-1.5 pt-1 text-center">
          <div className="bg-white/10 border border-white/15 rounded-xl py-1.5 px-1">
            <div className="text-[11px] font-black text-white">{dynamicPlan.availableStudyDays} Days</div>
            <div className="text-[9px] text-white/70 font-semibold uppercase">Maths Time</div>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-xl py-1.5 px-1">
            <div className="text-[11px] font-black text-amber-300">{dynamicPlan.dailyMinutes} Mins/Day</div>
            <div className="text-[9px] text-white/70 font-semibold uppercase">{dynamicPlan.questionsPerDay} Q / Day</div>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-xl py-1.5 px-1">
            <div className="text-[11px] font-black text-emerald-300">30 Blueprints</div>
            <div className="text-[9px] text-white/70 font-semibold uppercase">Guaranteed</div>
          </div>
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
          <span className="text-white/70">Current Bootcamp Marks:</span>
          <span className="font-black text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
            {totalLockedMarks}/80 Marks Locked
          </span>
        </div>
      </div>

      {/* 2. Segmented Switcher: Dynamic Calendar vs Paper Mocks */}
      <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl border border-slate-200/70">
        <button
          type="button"
          onClick={() => setActiveTab("roadmap")}
          className={`h-10 min-h-[40px] px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 ${
            activeTab === "roadmap"
              ? "bg-white text-[#796AEF] shadow-2xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{dynamicPlan.availableStudyDays}-Day GPS Calendar</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("mocks")}
          className={`h-10 min-h-[40px] px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 ${
            activeTab === "mocks"
              ? "bg-[#796AEF] text-white shadow-2xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>{dynamicPlan.scheduledMocks.length} Paper Mock Tests</span>
        </button>
      </div>

      {/* 3. Tab Content */}
      {activeTab === "roadmap" ? (
        /* Dynamic Personalized Phases Stream */
        <div className="space-y-2.5">
          <div className="px-1 flex items-center justify-between text-xs font-bold text-slate-700">
            <span>4 Strategic Mastery Phases</span>
            <span className="text-[10px] text-[#796AEF] font-bold">
              {dynamicPlan.dailyMinutes} Mins/Day · {dynamicPlan.questionsPerDay} Q/Day
            </span>
          </div>

          {dynamicPlan.phases.map((phase) => (
            <div
              key={phase.phaseNumber}
              className="p-3 sm:p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 hover:border-[#796AEF]/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[10px] font-black uppercase text-[#796AEF] bg-[#796AEF]/10 px-2 py-0.5 rounded-md border border-[#796AEF]/20">
                  Phase {phase.phaseNumber} · {phase.startDateFormatted} – {phase.endDateFormatted} ({phase.durationDays}d)
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 shrink-0">
                  {phase.targetMarks}
                </span>
              </div>

              <h4 className="text-xs sm:text-[13px] font-black text-slate-900 leading-snug">
                {phase.title}
              </h4>

              <div className="text-[10px] font-bold text-indigo-900 bg-indigo-50/80 px-2 py-1 rounded-lg border border-indigo-100/80">
                Focus: {phase.focusTopics}
              </div>

              <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                {phase.description}
              </p>

              <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 font-bold border-t border-slate-200/60">
                <div className="flex items-center gap-1.5 text-emerald-600">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{phase.badge}</span>
                </div>
                <span className="text-[#796AEF]">
                  {phase.archetypesCount} Blueprints · {phase.dailyQuestions} Q/Day
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Dynamic Hybrid Mock Tests Stream */
        <div className="space-y-3">
          <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-2.5 text-indigo-900 text-xs font-medium leading-relaxed">
            <Camera className="w-4 h-4 text-[#796AEF] shrink-0 mt-0.5" />
            <div>
              <strong>Hybrid AI Evaluation:</strong> Download paper PDF, solve on real notebook with pen, snap photos with your camera, and Cherry Ma'am AI will evaluate step-by-step marking in seconds!
            </div>
          </div>

          {dynamicPlan.scheduledMocks.map((mock) => (
            <div
              key={mock.number}
              className="p-3 sm:p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2 hover:border-[#796AEF]/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-black uppercase text-[#796AEF] bg-[#796AEF]/10 px-2 py-0.5 rounded-md border border-[#796AEF]/20">
                      Mock #{mock.number}
                    </span>
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      ⏳ {mock.daysBeforeFirstExam} Days Before Exam 1
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-[13px] font-black text-slate-900 mt-1">
                    {mock.name}
                  </h4>
                  <span className="text-[10px] text-slate-500 font-medium">
                    Scheduled: {mock.scheduledDateFormatted} · {mock.duration}
                  </span>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200">
                    {mock.totalMarks} Marks
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                {mock.description}
              </p>

              <button
                type="button"
                onClick={() => onOpenMockTest?.(mock.number)}
                className="w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-[#796AEF] hover:bg-[#6857DE] active:scale-[0.98] text-white font-black text-xs tracking-wide shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-white" />
                <span>Start Mock Test #{mock.number} (80 Marks)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 4. Assurance Guarantee Footer Box */}
      <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-950 flex items-start gap-2.5 text-left">
        <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed font-medium">
          <strong>Cherry Ma'am's Assurance:</strong> Chahe aapne session kisi bhi level se shuru kiya ho, in 30 Mother Questions aur {dynamicPlan.availableStudyDays}-Day Personalized GPS blueprint ko follow karne ke baad CBSE Class 10 Board Exam me <strong>70+ Marks 100% Guaranteed</strong> hain!
        </p>
      </div>
    </div>
  );
};

export default BootcampMasteryCard;
