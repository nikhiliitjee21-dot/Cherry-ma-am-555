/**
 * BootcampFullPageContainer.tsx
 * Ultra-Clean, Mobile-First Full-Screen Immersive Portal for EDURACT 5-Day Maths Bootcamp.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Complete zero-distraction fullscreen layout with top bar, day stepper, 3-step daily workflow.
 */
import React, { useState, useEffect, useMemo } from "react";
import {
  ArrowLeft,
  Flame,
  Award,
  Sparkles,
  ChevronRight,
  Calendar,
  X,
  CheckCircle2,
} from "lucide-react";
import {
  BootcampStudentState,
  BootcampStudentLevel,
  BootcampDayProgress,
  isBootcampEligible,
} from "../../types/bootcampTypes";
import {
  loadLocalBootcampState,
  saveLocalBootcampState,
  loadTargetExamDate,
  hasCompletedBootcampOnboarding,
  hasCompletedBootcampOrientation,
  saveBootcampOrientationCompleted,
} from "../../features/bootcamp/bootcampStorage";
import { calculateDynamicGpsPlan } from "../../utils/dynamicGpsEngine";
import { isDayFullyComplete } from "../../utils/bootcampProgressionEngine";
import { BOOTCAMP_DAYS_DATA, getDayPlan, getAllDayPlans } from "../../data/bootcampDaysData";
import { BootcampDayStepper } from "./BootcampDayStepper";
import { BootcampDayCard } from "./BootcampDayCard";
import { BootcampProofMasterclass } from "./BootcampProofMasterclass";
import { BootcampQuestionDeck } from "./BootcampQuestionDeck";
import { BootcampMarksMeter } from "./BootcampMarksMeter";
import { BootcampSpeedSprint } from "./BootcampSpeedSprint";
import { BootcampMasteryCard } from "./BootcampMasteryCard";
import { BootcampCaseStudyModal } from "./BootcampCaseStudyModal";
import { BootcampSecAMcqArena } from "./BootcampSecAMcqArena";
import { BootcampOnboardingModal } from "./BootcampOnboardingModal";
import { BootcampPoojaOrientationModal } from "./orientation/BootcampPoojaOrientationModal";
import { PoojaFloatingCopilot } from "./PoojaFloatingCopilot";
import { getQuestionsForDay } from "../../data/bootcampQuestionsData";
import { getCaseStudyForDay } from "../../data/bootcampCaseStudiesData";
import { getSecADrillForDay } from "../../data/bootcampSecAMcqData";
import { initBootcampCloudLiveSync } from "../../services/bootcampFirestoreSyncService";

export interface BootcampFullPageContainerProps {
  onClose: () => void;
  studentName?: string;
  grade?: string;
  board?: string;
  onEnterClassroom?: (topic?: string) => void;
}

export const BootcampFullPageContainer: React.FC<BootcampFullPageContainerProps> = ({
  onClose,
  studentName = "Student",
  grade = "Class 10",
  board = "CBSE",
  onEnterClassroom,
}) => {
  // Grade guard: EDURACT Bootcamp is strictly exclusive to Class 10 students
  useEffect(() => {
    if (grade && !isBootcampEligible(grade)) {
      onClose();
    }
  }, [grade, onClose]);
  const [bootcampState, setBootcampState] = useState<BootcampStudentState>(() =>
    loadLocalBootcampState()
  );
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    return !hasCompletedBootcampOnboarding() || !bootcampState.onboardingCompleted;
  });
  const [showOrientation, setShowOrientation] = useState<boolean>(() => {
    return (
      hasCompletedBootcampOnboarding() &&
      !hasCompletedBootcampOrientation()
    );
  });
  const [selectedDay, setSelectedDay] = useState<number>(bootcampState.currentActiveDay || 1);
  const [selectedLevel, setSelectedLevel] = useState<BootcampStudentLevel>(
    bootcampState.studentLevel || "booster"
  );

  // Sync state changes
  useEffect(() => {
    saveLocalBootcampState(bootcampState);
  }, [bootcampState]);

  // Prevent background scroll while full-page portal is active
  useEffect(() => {
    if (typeof document === "undefined") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Reactive subscription to Admin Question Bank updates (Edit / Delete / Add) & Multi-Device Cloud Sync
  const [questionsVersion, setQuestionsVersion] = useState<number>(0);
  useEffect(() => {
    const handleQuestionsUpdate = () => {
      setQuestionsVersion((v) => v + 1);
    };
    window.addEventListener("eduract_bootcamp_questions_changed", handleQuestionsUpdate);
    window.addEventListener("storage", handleQuestionsUpdate);

    // Real-time multi-device cloud listener
    const stopCloudSync = initBootcampCloudLiveSync();

    return () => {
      window.removeEventListener("eduract_bootcamp_questions_changed", handleQuestionsUpdate);
      window.removeEventListener("storage", handleQuestionsUpdate);
      stopCloudSync();
    };
  }, []);

  const allDayPlans = useMemo(() => getAllDayPlans(), [questionsVersion]);
  const currentDayPlan = useMemo(() => getDayPlan(selectedDay), [selectedDay, questionsVersion]);

  const dayProgress = bootcampState.dayProgress[selectedDay] || {
    masterclassCompleted: false,
    solvedQuestionIds: [],
    sprintCompleted: false,
    caseStudyCompleted: false,
    secADrillCompleted: false,
    lockedMarks: 0,
  };

  const [isMasterclassOpen, setIsMasterclassOpen] = useState<boolean>(false);
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState<boolean>(false);
  const [isSecADrillOpen, setIsSecADrillOpen] = useState<boolean>(false);

  const handleLevelChange = (lvl: BootcampStudentLevel) => {
    setSelectedLevel(lvl);
    setBootcampState((prev) => ({
      ...prev,
      studentLevel: lvl,
    }));
  };

  const handleCompleteSecADrill = (score: number) => {
    setBootcampState((prev) => {
      const existingDayProgress = prev.dayProgress[selectedDay] || {
        masterclassCompleted: false,
        solvedQuestionIds: [],
        sprintCompleted: false,
        caseStudyCompleted: false,
        secADrillCompleted: false,
        lockedMarks: 0,
      };
      if (existingDayProgress.secADrillCompleted) return prev;
      const updatedDayProgress = {
        ...existingDayProgress,
        secADrillCompleted: true,
        secAScore: score,
        lockedMarks: Math.min(
          currentDayPlan.targetMarks,
          existingDayProgress.lockedMarks + (score >= 15 ? 4 : 2)
        ),
      };
      const newDayProgress = {
        ...prev.dayProgress,
        [selectedDay]: updatedDayProgress,
      };
      const totalMarks = (Object.values(newDayProgress) as BootcampDayProgress[]).reduce(
        (acc: number, curr: BootcampDayProgress) => acc + (curr.lockedMarks || 0),
        0
      );
      return {
        ...prev,
        dayProgress: newDayProgress,
        totalLockedMarks: Math.min(80, totalMarks),
      };
    });
  };

  const [dayVictoryModal, setDayVictoryModal] = useState<number | null>(null);

  const handleCompleteCaseStudy = (day: number) => {
    setBootcampState((prev) => {
      const existingDayProgress = prev.dayProgress[day] || {
        masterclassCompleted: false,
        solvedQuestionIds: [],
        sprintCompleted: false,
        caseStudyCompleted: false,
        lockedMarks: 0,
      };
      if (existingDayProgress.caseStudyCompleted) return prev;
      const updatedDayProgress = {
        ...existingDayProgress,
        caseStudyCompleted: true,
        lockedMarks: Math.min(
          currentDayPlan.targetMarks,
          existingDayProgress.lockedMarks + 4
        ),
      };
      const newDayProgress = {
        ...prev.dayProgress,
        [day]: updatedDayProgress,
      };
      const totalMarks = (Object.values(newDayProgress) as BootcampDayProgress[]).reduce(
        (acc: number, curr: BootcampDayProgress) => acc + (curr.lockedMarks || 0),
        0
      );

      const isComplete = isDayFullyComplete(updatedDayProgress, currentDayPlan.questionsCount);
      const nextDay = day + 1;
      const newUnlockedDays =
        isComplete && nextDay <= 5 && !prev.unlockedDays.includes(nextDay)
          ? [...prev.unlockedDays, nextDay]
          : prev.unlockedDays;

      const newCompletedDays =
        isComplete && !prev.completedDays.includes(day)
          ? [...prev.completedDays, day]
          : prev.completedDays;

      return {
        ...prev,
        unlockedDays: newUnlockedDays,
        completedDays: newCompletedDays,
        dayProgress: newDayProgress,
        totalLockedMarks: Math.min(80, totalMarks),
      };
    });
  };

  const handleCompleteMasterclass = (day: number) => {
    setBootcampState((prev) => {
      const existingDayProgress = prev.dayProgress[day] || {
        masterclassCompleted: false,
        solvedQuestionIds: [],
        sprintCompleted: false,
        lockedMarks: 0,
      };
      if (existingDayProgress.masterclassCompleted) return prev;
      const updatedDayProgress = {
        ...existingDayProgress,
        masterclassCompleted: true,
        lockedMarks: Math.min(
          currentDayPlan.targetMarks,
          existingDayProgress.lockedMarks + 3
        ),
      };
      const newDayProgress = {
        ...prev.dayProgress,
        [day]: updatedDayProgress,
      };
      const totalMarks = (Object.values(newDayProgress) as BootcampDayProgress[]).reduce(
        (acc: number, curr: BootcampDayProgress) => acc + (curr.lockedMarks || 0),
        0
      );
      return {
        ...prev,
        dayProgress: newDayProgress,
        totalLockedMarks: Math.min(80, totalMarks),
      };
    });
  };

  const [isQuestionDeckOpen, setIsQuestionDeckOpen] = useState<boolean>(false);

  const handleToggleSolveQuestion = (questionId: string, marks: number) => {
    setBootcampState((prev) => {
      const existingDayProgress = prev.dayProgress[selectedDay] || {
        masterclassCompleted: false,
        solvedQuestionIds: [],
        sprintCompleted: false,
        lockedMarks: 0,
      };

      const isAlreadySolved = existingDayProgress.solvedQuestionIds.includes(questionId);
      const newSolvedIds = isAlreadySolved
        ? existingDayProgress.solvedQuestionIds.filter((id) => id !== questionId)
        : [...existingDayProgress.solvedQuestionIds, questionId];

      const marksDelta = isAlreadySolved ? -marks : marks;
      const newDayMarks = Math.max(0, existingDayProgress.lockedMarks + marksDelta);

      const updatedDayProgress = {
        ...existingDayProgress,
        solvedQuestionIds: newSolvedIds,
        lockedMarks: newDayMarks,
      };

      const newDayProgressMap = {
        ...prev.dayProgress,
        [selectedDay]: updatedDayProgress,
      };

      const totalMarks = (Object.values(newDayProgressMap) as BootcampDayProgress[]).reduce(
        (acc: number, curr: BootcampDayProgress) => acc + (curr.lockedMarks || 0),
        0
      );

      return {
        ...prev,
        dayProgress: newDayProgressMap,
        totalLockedMarks: Math.min(80, totalMarks),
      };
    });
  };

  const [isSprintOpen, setIsSprintOpen] = useState<boolean>(false);

  const handleCompleteSprint = (score: number, bonusMarks: number) => {
    setBootcampState((prev) => {
      const existingDayProgress = prev.dayProgress[selectedDay] || {
        masterclassCompleted: false,
        solvedQuestionIds: [],
        sprintCompleted: false,
        lockedMarks: 0,
      };
      if (existingDayProgress.sprintCompleted) return prev;

      const updatedDayProgress = {
        ...existingDayProgress,
        sprintCompleted: true,
        sprintScore: score,
        lockedMarks: Math.min(
          currentDayPlan.targetMarks,
          existingDayProgress.lockedMarks + bonusMarks
        ),
      };

      const newDayProgressMap = {
        ...prev.dayProgress,
        [selectedDay]: updatedDayProgress,
      };

      const totalMarks = (Object.values(newDayProgressMap) as BootcampDayProgress[]).reduce(
        (acc: number, curr: BootcampDayProgress) => acc + (curr.lockedMarks || 0),
        0
      );

      const isComplete = isDayFullyComplete(updatedDayProgress, currentDayPlan.questionsCount);
      const nextDay = selectedDay + 1;
      const newUnlockedDays =
        isComplete && nextDay <= 5 && !prev.unlockedDays.includes(nextDay)
          ? [...prev.unlockedDays, nextDay]
          : prev.unlockedDays;

      const newCompletedDays =
        isComplete && !prev.completedDays.includes(selectedDay)
          ? [...prev.completedDays, selectedDay]
          : prev.completedDays;

      return {
        ...prev,
        unlockedDays: newUnlockedDays,
        completedDays: newCompletedDays,
        dayProgress: newDayProgressMap,
        totalLockedMarks: Math.min(80, totalMarks),
      };
    });
  };

  const [showRoadmapModal, setShowRoadmapModal] = useState<boolean>(false);
  const currentExamDate = useMemo(() => loadTargetExamDate(), [showRoadmapModal]);
  const currentGpsPlan = useMemo(() => calculateDynamicGpsPlan(currentExamDate), [currentExamDate]);

  // Next Step Determination for Smart Dashboard CTA
  const questionsForDay = useMemo(() => getQuestionsForDay(selectedDay), [selectedDay, questionsVersion]);
  const currentCaseStudy = useMemo(() => getCaseStudyForDay(selectedDay), [selectedDay, questionsVersion]);
  const currentSecADrill = useMemo(() => getSecADrillForDay(selectedDay), [selectedDay, questionsVersion]);

  const solvedCount = dayProgress.solvedQuestionIds.filter((id) =>
    questionsForDay.some((q) => q.id === id)
  ).length;
  const isMasterclassDone = dayProgress.masterclassCompleted;
  const isQuestionsDone = solvedCount >= questionsForDay.length;
  const isSprintDone = dayProgress.sprintCompleted;
  const isCaseStudyDone = !!dayProgress.caseStudyCompleted;

  const smartNextAction = useMemo(() => {
    if (!isMasterclassDone) {
      return {
        label: `Start Day ${selectedDay} Masterclass (15 Mins)`,
        stepTag: `Step 1 of 4`,
        gradient: "from-[#796AEF] to-[#5545D6] shadow-[#796AEF]/25",
        onClick: () => setIsMasterclassOpen(true),
      };
    }
    if (!isQuestionsDone) {
      return {
        label: `Solve 6 Mother Questions (${solvedCount}/6 Done) ✍️`,
        stepTag: `Step 2 of 4 (${solvedCount}/6)`,
        gradient: "from-emerald-500 to-emerald-600 shadow-emerald-500/25",
        onClick: () => setIsQuestionDeckOpen(true),
      };
    }
    if (!isSprintDone) {
      return {
        label: `Take 10-Min Formula Speed Sprint ⚡`,
        stepTag: `Step 3 of 4`,
        gradient: "from-amber-500 to-amber-600 shadow-amber-500/25",
        onClick: () => setIsSprintOpen(true),
      };
    }
    if (!isCaseStudyDone) {
      return {
        label: `Master Section E Case Study Lab (4 Marks) 📖`,
        stepTag: `Step 4 of 4`,
        gradient: "from-purple-600 to-[#796AEF] shadow-purple-600/25",
        onClick: () => setIsCaseStudyOpen(true),
      };
    }
    if (selectedDay < 5) {
      return {
        label: `Day ${selectedDay} Conquered! Enter Day ${selectedDay + 1} ➔`,
        stepTag: `Day Conquered 🎉`,
        gradient: "from-emerald-500 to-[#796AEF] shadow-emerald-500/25",
        onClick: () => setSelectedDay(selectedDay + 1),
      };
    }
    return {
      label: `80 Marks Locked! View GPS Roadmap 🗺️ ➔`,
      stepTag: "Mission Done 🎓",
      gradient: "from-[#1E1B4B] via-[#2A246B] to-[#796AEF] shadow-[#796AEF]/30",
      onClick: () => setShowRoadmapModal(true),
    };
  }, [
    selectedDay,
    isMasterclassDone,
    isQuestionsDone,
    isSprintDone,
    isCaseStudyDone,
    solvedCount,
  ]);

  const activeLevelMeta = {
    foundation: {
      icon: "🥉",
      label: "Basic",
      target: "50-60 Marks",
      missionBadge: "Target 50-60M in 5 Days",
      headline: "30 Core Blueprints for 50-60 Marks",
      subtitle: "CBSE recurring questions, direct formulas, aur fixed presentation steps.",
    },
    booster: {
      icon: "🥈",
      label: "Standard",
      target: "70+ Marks",
      missionBadge: "Target 70+ in 5 Days",
      headline: "30 Questions That Bring 70+ Marks",
      subtitle: "Pichle 10 saal ke CBSE papers ke 30 fixed Mother Blueprints. Master 70+ marks with confidence.",
    },
    pro: {
      icon: "🥇",
      label: "Exemplar",
      target: "80/80 Marks",
      missionBadge: "Target 80/80 in 5 Days",
      headline: "30 Mastery Blueprints for Centum (80/80)",
      subtitle: "Section E Case Studies, tricky assertions, aur zero step-leakage board mastery.",
    },
  }[selectedLevel] || {
    icon: "🥈",
    label: "Standard",
    target: "70+ Marks",
    missionBadge: "Target 70+ in 5 Days",
    headline: "30 Questions That Bring 70+ Marks",
    subtitle: "Pichle 10 saal ke CBSE papers ke 30 fixed Mother Blueprints. Master 70+ marks with confidence.",
  };

  const handleCloseOnboarding = () => {
    if (bootcampState.onboardingCompleted) {
      setShowOnboarding(false);
    } else {
      onClose();
    }
  };

  // If student hasn't completed onboarding, show onboarding setup modal first
  if (showOnboarding) {
    return (
      <BootcampOnboardingModal
        initialLevel={selectedLevel}
        studentName={studentName}
        onClose={handleCloseOnboarding}
        onCompleteOnboarding={(examDate, level, remainingDays) => {
          setSelectedLevel(level);
          setBootcampState((prev) => ({
            ...prev,
            studentLevel: level,
            firstExamDate: examDate,
            onboardingCompleted: true,
            onboardingProfile: {
              examDate,
              remainingDays,
              studentLevel: level,
              completedAt: new Date().toISOString(),
            },
          }));
          setShowOnboarding(false);
          if (!hasCompletedBootcampOrientation()) {
            setShowOrientation(true);
          }
        }}
      />
    );
  }

  // If student hasn't seen the orientation briefing or triggered it manually, show Pooja Ma'am orientation
  if (showOrientation) {
    return (
      <BootcampPoojaOrientationModal
        studentName={studentName}
        onClose={() => {
          saveBootcampOrientationCompleted();
          setShowOrientation(false);
        }}
        onStartDay1={() => {
          saveBootcampOrientationCompleted();
          setShowOrientation(false);
        }}
      />
    );
  }

  return (
    <div className="absolute inset-0 z-50 bg-[#F6F7FB] flex flex-col overflow-hidden select-none text-slate-900 animate-fade-in font-sans md:rounded-[44px]">
      {/* 1. Top Navigation Bar (52px Ultra-Clean Mobile Native) */}
      <header className="w-full h-[52px] min-h-[52px] px-3 sm:px-4 bg-white/90 backdrop-blur-md border-b border-slate-100 shrink-0 z-30 flex items-center md:rounded-t-[44px]">
        <div className="max-w-md sm:max-w-xl mx-auto w-full flex items-center justify-between gap-2.5">
          {/* Left: Modern Round Back Button */}
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100/90 hover:bg-slate-200/80 active:scale-90 flex items-center justify-center text-slate-700 transition-all border border-slate-200/50 shadow-2xs shrink-0 cursor-pointer"
            title="Return to Hub"
          >
            <ArrowLeft className="w-4 h-4 text-slate-700" />
          </button>

          {/* Center: EDURACT Brand Logo & Minimal Sub-Tag */}
          <div className="flex items-center gap-2 min-w-0 flex-1 justify-center">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#796AEF] to-[#5545D6] text-amber-300 flex items-center justify-center shrink-0 shadow-xs border border-white/20">
              <Flame className="w-4 h-4 text-amber-300 fill-amber-300/40" />
            </div>
            <div className="text-left min-w-0">
              <h1 className="text-[13px] sm:text-sm font-black text-slate-900 tracking-tight leading-none truncate">
                EDURACT BOOTCAMP
              </h1>
              <span className="text-[10px] font-bold text-slate-400 leading-tight block truncate mt-0.5">
                Class 10 · Maths 041
              </span>
            </div>
          </div>

          {/* Right: Pooja Ma'am Shortcut + Marks Locked Micro-Badge */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowOrientation(true)}
              className="h-8 px-2.5 rounded-full bg-violet-50 hover:bg-violet-100/80 border border-violet-200/70 text-[#5545D6] text-[11px] font-black shadow-2xs cursor-pointer active:scale-95 transition-all flex items-center gap-1"
              title="Open Pooja Ma'am's Orientation Briefing"
            >
              <span>👩‍🏫</span>
              <span className="hidden xs:inline">Briefing</span>
            </button>
            <div className="h-8 px-2.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 shadow-2xs flex items-center gap-1 shrink-0">
              <Award className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="text-[11px] font-black tracking-tight whitespace-nowrap">
                {bootcampState.totalLockedMarks}/80 M
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Scrollable Body Content */}
      <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-3.5 sm:p-5 space-y-3 max-w-md sm:max-w-xl mx-auto w-full pb-12">
        {/* A. Hero Banner Card with 70+ Mission Hook - Ultra-Clean Mobile First */}
        <div className="relative bg-gradient-to-br from-[#796AEF] via-[#6857DE] to-[#5545D6] rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 text-white shadow-md shadow-[#796AEF]/20 border border-white/10 overflow-hidden text-left space-y-3">
          {/* Subtle Ambient Decorative Glow matching Kiara */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />

          {/* Top Row: Mission Badge + Roadmap Shortcut */}
          <div className="flex items-center justify-between gap-2 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full bg-white/20 border border-white/25 text-white text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider backdrop-blur-xs">
              <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
              <span>{activeLevelMeta.missionBadge}</span>
            </span>
            <button
              type="button"
              onClick={() => setShowRoadmapModal(true)}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white hover:bg-slate-50 text-[#5545D6] text-[10px] sm:text-[10.5px] font-black shadow-xs cursor-pointer active:scale-95 transition-all shrink-0"
            >
              <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#5545D6]" />
              <span>{currentGpsPlan.availableStudyDays}-Day Roadmap</span>
            </button>
          </div>

          {/* Core 3-Stat Metric Row (Zero Paragraph Fluff) */}
          <div className="relative z-10 grid grid-cols-3 gap-2 py-0.5">
            <div className="bg-white/15 backdrop-blur-xs border border-white/20 rounded-xl p-2 text-center shadow-2xs">
              <span className="text-base sm:text-lg font-black text-white leading-none block">30</span>
              <span className="text-[9.5px] font-bold text-white/80 block mt-1 tracking-tight">Blueprints</span>
            </div>
            <div className="bg-white/15 backdrop-blur-xs border border-white/20 rounded-xl p-2 text-center shadow-2xs">
              <span className="text-base sm:text-lg font-black text-amber-300 leading-none block">5</span>
              <span className="text-[9.5px] font-bold text-white/80 block mt-1 tracking-tight">Daily Days</span>
            </div>
            <div className="bg-white/15 backdrop-blur-xs border border-white/20 rounded-xl p-2 text-center shadow-2xs">
              <span className="text-base sm:text-lg font-black text-emerald-300 leading-none block">{activeLevelMeta.target}</span>
              <span className="text-[9.5px] font-bold text-white/80 block mt-1 tracking-tight">Board Target</span>
            </div>
          </div>

          {/* Live Next Action Interactive Pill */}
          <button
            type="button"
            onClick={smartNextAction.onClick}
            className="w-full relative z-10 flex items-center justify-between px-3 py-2 rounded-xl bg-white/15 hover:bg-white/20 border border-white/25 backdrop-blur-xs text-white text-[11px] font-bold transition-all active:scale-[0.98] cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="truncate">{smartNextAction.label}</span>
            </div>
            <span className="text-[9.5px] font-black uppercase px-2 py-0.5 rounded-md bg-white/25 text-white shrink-0 ml-2">
              {smartNextAction.stepTag}
            </span>
          </button>

          {/* Bottom Bar: Goal Selector Pill & Orientation Link */}
          <div className="pt-2 border-t border-white/15 flex items-center justify-between gap-2 relative z-10">
            <button
              type="button"
              onClick={() => setShowOnboarding(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-[10.5px] font-black transition-all cursor-pointer active:scale-95"
              title="Click to change target goal"
            >
              <span>{activeLevelMeta.icon}</span>
              <span>{activeLevelMeta.label} ({activeLevelMeta.target})</span>
              <span className="text-white/60 text-[9px] ml-0.5">▼</span>
            </button>

            <button
              type="button"
              onClick={() => setShowOrientation(true)}
              className="inline-flex items-center gap-1 text-[10.5px] font-bold text-white/90 hover:text-white transition-colors cursor-pointer"
              title="Open Pooja Ma'am's Orientation Briefing"
            >
              <span>👩‍🏫 Briefing</span>
            </button>
          </div>
        </div>

        {/* B. Live Marks Lock Meter (Phase 7) */}
        <BootcampMarksMeter totalLockedMarks={bootcampState.totalLockedMarks} />

        {/* C. 5-Day Horizontal Timeline / Stepper */}
        <BootcampDayStepper
          days={allDayPlans}
          selectedDay={selectedDay}
          unlockedDays={bootcampState.unlockedDays}
          completedDays={bootcampState.completedDays}
          onSelectDay={(day) => {
            if (bootcampState.unlockedDays.includes(day)) {
              setSelectedDay(day);
            }
          }}
        />

        {/* D. Selected Day Active Workspace Header & 4-Step Workflow */}
        <BootcampDayCard
          dayPlan={currentDayPlan}
          dayProgress={dayProgress}
          onStartMasterclass={() => setIsMasterclassOpen(true)}
          onOpenQuestions={() => setIsQuestionDeckOpen(true)}
          onStartSprint={() => setIsSprintOpen(true)}
          onOpenCaseStudy={() => setIsCaseStudyOpen(true)}
          onOpenSecADrill={() => setIsSecADrillOpen(true)}
          onProceedNextDay={() => {
            if (selectedDay < 5) {
              setSelectedDay(selectedDay + 1);
            }
          }}
          onOpenRoadmap={() => setShowRoadmapModal(true)}
        />

        {/* Day 5 Grand Finale: 55-Day GPS Roadmap & 3 Mock Tests */}
        {selectedDay === 5 && (
          <BootcampMasteryCard
            totalLockedMarks={bootcampState.totalLockedMarks}
            studentLevel={selectedLevel}
            studentName={studentName}
            onOpenMockTest={(mockNum) =>
              onEnterClassroom?.(`CBSE Standard Maths Mock Rehearsal #${mockNum}`)
            }
          />
        )}
      </div>

      {/* 4. Phase 5: CBSE 10-Yr Forensic Proof & Whiteboard Masterclass Modal */}
      {isMasterclassOpen && (
        <BootcampProofMasterclass
          dayPlan={currentDayPlan}
          studentLevel={selectedLevel}
          isCompleted={dayProgress.masterclassCompleted}
          studentName={studentName}
          onClose={() => setIsMasterclassOpen(false)}
          onComplete={() => handleCompleteMasterclass(selectedDay)}
          onProceedToQuestions={() => {
            setIsMasterclassOpen(false);
            setIsQuestionDeckOpen(true);
          }}
          onLaunchClassroom={(topicTitle) => {
            setIsMasterclassOpen(false);
            onEnterClassroom?.(topicTitle);
          }}
        />
      )}

      {/* 5. Phase 6: 6 Golden Mother Questions Deck Modal */}
      {isQuestionDeckOpen && (
        <BootcampQuestionDeck
          dayPlan={currentDayPlan}
          questions={questionsForDay}
          solvedQuestionIds={dayProgress.solvedQuestionIds}
          studentName={studentName}
          onToggleSolveQuestion={handleToggleSolveQuestion}
          onClose={() => setIsQuestionDeckOpen(false)}
          onOpenSpeedSprint={() => {
            setIsQuestionDeckOpen(false);
            setIsSprintOpen(true);
          }}
        />
      )}

      {/* 6. Phase 7: 10-Minute Formula Speed Sprint Modal */}
      {isSprintOpen && (
        <BootcampSpeedSprint
          dayPlan={currentDayPlan}
          studentName={studentName}
          onClose={() => setIsSprintOpen(false)}
          onCompleteSprint={handleCompleteSprint}
          onProceedToCaseStudy={() => {
            setIsSprintOpen(false);
            setIsCaseStudyOpen(true);
          }}
          onProceedToNextDay={(nextDay) => {
            setIsSprintOpen(false);
            if (!isCaseStudyDone) {
              setIsCaseStudyOpen(true);
            } else {
              setSelectedDay(nextDay);
            }
          }}
          onOpenRoadmap={() => {
            setIsSprintOpen(false);
            if (!isCaseStudyDone) {
              setIsCaseStudyOpen(true);
            } else {
              setShowRoadmapModal(true);
            }
          }}
        />
      )}

      {/* 7. Section E: Case Study Blueprint Lab Modal (12 Marks Guaranteed) */}
      {isCaseStudyOpen && (
        <BootcampCaseStudyModal
          caseStudy={currentCaseStudy}
          isCompleted={!!dayProgress.caseStudyCompleted}
          studentName={studentName}
          onClose={() => setIsCaseStudyOpen(false)}
          onCompleteCaseStudy={() => handleCompleteCaseStudy(selectedDay)}
          onProceedNext={() => {
            setIsCaseStudyOpen(false);
            setDayVictoryModal(selectedDay);
          }}
        />
      )}

      {/* 8. Section A: 20-MCQ Board Drill Arena Modal (20 Marks Guaranteed) */}
      {isSecADrillOpen && (
        <BootcampSecAMcqArena
          drill={currentSecADrill}
          isCompleted={!!dayProgress.secADrillCompleted}
          studentName={studentName}
          onClose={() => setIsSecADrillOpen(false)}
          onCompleteDrill={(score) => handleCompleteSecADrill(score)}
        />
      )}

      {/* 9. Phase 5: Day Victory & Next Day Unlock Celebration Modal */}
      {dayVictoryModal !== null && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in md:rounded-[44px]">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 sm:p-6 text-center shadow-2xl border border-slate-100 space-y-4 animate-scale-up">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
              <Sparkles className="w-8 h-8 text-white fill-white" />
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {dayVictoryModal < 5
                  ? `Day ${dayVictoryModal} 100% Conquered! 🎉`
                  : "All 5 Days Conquered! 🎓"}
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                +{BOOTCAMP_DAYS_DATA[dayVictoryModal - 1]?.targetMarks || 16} Marks Secured!
              </h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                {dayVictoryModal < 5
                  ? `Aapne Day ${dayVictoryModal} ke charo steps complete karke marks secure kar liye hain. Day ${dayVictoryModal + 1} ab officially UNLOCKED hai!`
                  : "Shandar! Aapne bootcamp ke pure 80 marks ka syllabus conquer kar liya hai. Ab samay hai apne personalized GPS roadmap par aage badhne ka!"}
              </p>
            </div>

            {/* Total Locked Marks Progress Bar */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-left space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Total Board Marks Locked:</span>
                <span className="text-emerald-700 font-black">
                  {bootcampState.totalLockedMarks} / 80 Marks
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-500"
                  style={{ width: `${(bootcampState.totalLockedMarks / 80) * 100}%` }}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-1">
              {dayVictoryModal < 5 ? (
                <button
                  type="button"
                  onClick={() => {
                    const next = dayVictoryModal + 1;
                    setDayVictoryModal(null);
                    setSelectedDay(next);
                  }}
                  className="w-full min-h-[48px] py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Enter Day {dayVictoryModal + 1} Mission ➔</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setDayVictoryModal(null);
                    setShowRoadmapModal(true);
                  }}
                  className="w-full min-h-[48px] py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#796AEF] to-[#5545D6] hover:from-[#6D5EE5] hover:to-[#4C3DC8] active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-[#796AEF]/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Sparkles className="w-4 h-4 text-white fill-white" />
                  <span>Launch 55-Day GPS Roadmap 🗺️ ➔</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setDayVictoryModal(null)}
                className="w-full min-h-[42px] py-2 px-3 rounded-xl text-slate-500 hover:text-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                Review Day {dayVictoryModal} Tasks
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. 55-Day GPS Battle Roadmap & Mock Exams Full Modal */}
      {showRoadmapModal && (
        <div className="absolute inset-0 z-50 bg-[#F6F7FB] flex flex-col overflow-hidden select-none text-slate-900 animate-fade-in font-sans md:rounded-[44px]">
          <div className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 bg-white border-b border-slate-200/90 shrink-0 shadow-2xs z-30 flex items-center md:rounded-t-[44px]">
            <div className="max-w-md sm:max-w-xl mx-auto w-full flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowRoadmapModal(false)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 active:scale-95 transition-all text-xs font-bold shadow-2xs cursor-pointer min-h-[38px]"
              >
                <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
                <span>Back</span>
              </button>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#796AEF]" />
                <h3 className="text-xs sm:text-sm font-black text-slate-900">{currentGpsPlan.availableStudyDays}-Day GPS Battle Roadmap</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowRoadmapModal(false)}
                className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer active:scale-95 transition-all shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-3.5 sm:p-5 max-w-md sm:max-w-xl mx-auto w-full pb-28 sm:pb-32">
            <BootcampMasteryCard
              totalLockedMarks={bootcampState.totalLockedMarks}
              studentLevel={selectedLevel}
              studentName={studentName}
              onOpenMockTest={(mockNum) => {
                setShowRoadmapModal(false);
                onEnterClassroom?.(`CBSE Standard Maths Mock Rehearsal #${mockNum}`);
              }}
            />
          </div>

          {/* Phase 7: Pooja Ma'am Floating Co-Pilot for GPS Battle Roadmap & Mock Test Hub */}
          <PoojaFloatingCopilot
            pageId="gps_roadmap"
            pageTitle="55-Day GPS Battle Roadmap & Mock Test Hub"
            studentName={studentName}
            floatingClassName="absolute bottom-6 right-4 sm:bottom-6 sm:right-6"
          />
        </div>
      )}

      {/* Phase 1: Pooja Ma'am Floating Co-Pilot for Bootcamp Main Mission Dashboard */}
      {!isMasterclassOpen &&
        !isQuestionDeckOpen &&
        !isSprintOpen &&
        !isCaseStudyOpen &&
        !isSecADrillOpen &&
        !showRoadmapModal &&
        !showOnboarding &&
        !showOrientation &&
        dayVictoryModal === null && (
          <PoojaFloatingCopilot
            pageId="bootcamp_dashboard"
            pageTitle="Bootcamp Main Mission Dashboard"
            studentName={studentName}
            floatingClassName="absolute bottom-6 right-4 sm:bottom-6 sm:right-5"
          />
        )}
    </div>
  );
};

export default BootcampFullPageContainer;
