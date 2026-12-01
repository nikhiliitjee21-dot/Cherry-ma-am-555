/**
 * BootcampOnboardingModal.tsx
 * Ultra-Clean Mobile-First Student Diagnostic Intake Form for EDURACT 5-Day Maths Bootcamp.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Captures:
 * 1. Target First Exam Date & Remaining Days (BootcampDaysCounterField)
 * 2. Current Student Preparation Level (BootcampLevelSelectorField)
 * 3. Live 2-Stage Plan Personalization (BootcampPlanPreviewCard)
 * Strictly required before granting entry to Day 1.
 */
import React, { useState, useEffect } from "react";
import { ArrowLeft, ShieldCheck, ChevronRight } from "lucide-react";
import { BootcampStudentLevel } from "../../types/bootcampTypes";
import {
  loadTargetExamDate,
  saveBootcampOnboardingProfile,
  loadBootcampOnboardingProfile,
} from "../../features/bootcamp/bootcampStorage";
import { BootcampDaysCounterField } from "./onboarding/BootcampDaysCounterField";
import { BootcampLevelSelectorField } from "./onboarding/BootcampLevelSelectorField";
import { BootcampPlanPreviewCard } from "./onboarding/BootcampPlanPreviewCard";

interface BootcampOnboardingModalProps {
  initialLevel?: BootcampStudentLevel;
  studentName?: string;
  onClose: () => void;
  onCompleteOnboarding: (
    examDate: string,
    level: BootcampStudentLevel,
    remainingDays: number
  ) => void;
}

export const BootcampOnboardingModal: React.FC<BootcampOnboardingModalProps> = ({
  initialLevel = "booster",
  studentName = "Student",
  onClose,
  onCompleteOnboarding,
}) => {
  // Load initial profile or defaults
  const savedProfile = loadBootcampOnboardingProfile();

  const [examDate, setExamDate] = useState<string>(() => {
    return savedProfile?.examDate || loadTargetExamDate();
  });

  const [remainingDays, setRemainingDays] = useState<number>(() => {
    return savedProfile?.remainingDays || 30;
  });

  const [selectedLevel, setSelectedLevel] = useState<BootcampStudentLevel>(() => {
    return savedProfile?.studentLevel || initialLevel;
  });

  // Calculate days difference from today to examDate
  const calculateDaysFromDate = (dateStr: string): number => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const target = new Date(dateStr);
      target.setHours(0, 0, 0, 0);
      const diffMs = target.getTime() - today.getTime();
      const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      return Math.max(1, days);
    } catch {
      return 30;
    }
  };

  // Convert days offset from today into YYYY-MM-DD
  const calculateDateFromDays = (days: number): string => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
  };

  // On mount: sync days from current saved examDate if not preset
  useEffect(() => {
    if (!savedProfile?.remainingDays) {
      const days = calculateDaysFromDate(examDate);
      setRemainingDays(days);
    }
  }, [examDate, savedProfile]);

  // When user changes date picker
  const handleDateChange = (newDateStr: string) => {
    if (!newDateStr) return;
    setExamDate(newDateStr);
    setRemainingDays(calculateDaysFromDate(newDateStr));
  };

  // When user changes remaining days input or quick preset
  const handleDaysChange = (days: number) => {
    const safeDays = Math.max(1, Math.min(180, days));
    setRemainingDays(safeDays);
    setExamDate(calculateDateFromDays(safeDays));
  };

  const handleSubmit = () => {
    saveBootcampOnboardingProfile({
      examDate,
      remainingDays,
      studentLevel: selectedLevel,
      completedAt: new Date().toISOString(),
    });
    onCompleteOnboarding(examDate, selectedLevel, remainingDays);
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#F6F7FB] flex flex-col overflow-hidden select-none text-slate-900 animate-fade-in font-sans md:rounded-[44px]">
      {/* 1. Header (56px Mobile Native) */}
      <div className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shrink-0 shadow-2xs z-30 flex items-center md:rounded-t-[44px]">
        <div className="max-w-md sm:max-w-xl mx-auto w-full flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 active:scale-95 transition-all text-xs font-bold shadow-2xs cursor-pointer min-h-[36px]"
          >
            <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
            <span>Back</span>
          </button>

          <div className="text-center min-w-0">
            <h1 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight leading-none">
              Bootcamp Mission Setup
            </h1>
            <span className="text-[10px] font-bold text-[#796AEF] block mt-0.5">
              Class 10 Maths (Code 041)
            </span>
          </div>

          <span className="text-[10px] font-black text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full shrink-0">
            Target 70+
          </span>
        </div>
      </div>

      {/* 2. Scrollable Intake Form Body */}
      <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-3 sm:p-4 space-y-2.5 max-w-md sm:max-w-xl mx-auto w-full pb-20 sm:pb-24 text-left">
        {/* Minimalist Mission Strip (Ultra-Clean, Zero Fluff) */}
        <div className="px-3.5 py-2 rounded-2xl bg-gradient-to-r from-[#796AEF]/10 via-purple-500/10 to-indigo-500/10 border border-[#796AEF]/20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-5 h-5 rounded-lg bg-[#796AEF] text-white flex items-center justify-center shrink-0 shadow-2xs text-[11px] font-black">
              🎯
            </span>
            <div className="min-w-0">
              <span className="text-xs font-black text-slate-900 block leading-tight truncate">
                Set Your Exam Goal & Timeline
              </span>
              <span className="text-[10px] font-medium text-slate-600 block leading-tight truncate">
                2 quick questions to personalize your 5-day plan
              </span>
            </div>
          </div>
          <span className="text-[9.5px] font-black text-[#5545D6] bg-white px-2 py-0.5 rounded-md border border-[#796AEF]/20 shrink-0 shadow-2xs">
            1 Min
          </span>
        </div>

        {/* Question 1: Days Counter & Date Picker */}
        <BootcampDaysCounterField
          remainingDays={remainingDays}
          examDate={examDate}
          onChangeDays={handleDaysChange}
          onChangeDate={handleDateChange}
        />

        {/* Question 2: Preparation Level Selector */}
        <BootcampLevelSelectorField
          selectedLevel={selectedLevel}
          onSelectLevel={setSelectedLevel}
        />

        {/* Dynamic Plan Preview Card */}
        <BootcampPlanPreviewCard
          remainingDays={remainingDays}
          selectedLevel={selectedLevel}
          studentName={studentName}
        />

        {/* Subtle Reassurance Trust Strip */}
        <div className="flex items-center justify-center gap-1.5 py-1 text-[11px] font-bold text-slate-500 text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Daily 75 Mins = +16 Marks · Day 1 Unlocks Instantly</span>
        </div>
      </div>

      {/* 3. Sticky Bottom Action Bar with Streamlined CTA */}
      <div className="absolute bottom-0 left-0 right-0 px-3.5 sm:px-5 py-2.5 sm:py-3 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-30 md:rounded-b-[44px]">
        <div className="max-w-md sm:max-w-xl mx-auto w-full">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full h-11 sm:h-12 min-h-[44px] px-4 rounded-2xl bg-gradient-to-r from-[#796AEF] via-[#6857DE] to-[#5545D6] hover:from-[#6D5EE5] hover:to-[#4C3DC8] active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-[#796AEF]/25 flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-200"
          >
            <span>Lock Target & Start Day 1 Mission</span>
            <ChevronRight className="w-4 h-4 text-white stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BootcampOnboardingModal;
