/**
 * bootcampProgressionEngine.ts
 * Central Gatekeeper Engine for Strict Linear Quest & Progressive Disclosure.
 * Enforces:
 * 1. Inside a Day: Section 1 (Masterclass) -> Section 2 (6 Questions) -> Section 3 (Sprint) -> Section 4 (Case Study).
 * 2. Between Days: Day X+1 unlocks ONLY after Day X is 100% completed across all 4 sections.
 */
import {
  BootcampDayProgress,
  BootcampSectionState,
} from "../types/bootcampTypes";

export function isMasterclassComplete(progress?: BootcampDayProgress): boolean {
  return !!progress?.masterclassCompleted;
}

export function isQuestionsComplete(
  progress?: BootcampDayProgress,
  questionsCount: number = 6
): boolean {
  return (progress?.solvedQuestionIds?.length || 0) >= questionsCount;
}

export function isSprintComplete(progress?: BootcampDayProgress): boolean {
  return !!progress?.sprintCompleted;
}

export function isCaseStudyComplete(progress?: BootcampDayProgress): boolean {
  return !!progress?.caseStudyCompleted;
}

/**
 * Checks if a Day is 100% complete across ALL 4 mandatory sections.
 */
export function isDayFullyComplete(
  progress?: BootcampDayProgress,
  questionsCount: number = 6
): boolean {
  if (!progress) return false;
  return (
    isMasterclassComplete(progress) &&
    isQuestionsComplete(progress, questionsCount) &&
    isSprintComplete(progress) &&
    isCaseStudyComplete(progress)
  );
}

/**
 * Returns the currently active section number (1 to 4), or 5 if all are complete.
 */
export function getCurrentActiveSectionNumber(
  progress?: BootcampDayProgress,
  questionsCount: number = 6
): 1 | 2 | 3 | 4 | 5 {
  if (!isMasterclassComplete(progress)) return 1;
  if (!isQuestionsComplete(progress, questionsCount)) return 2;
  if (!isSprintComplete(progress)) return 3;
  if (!isCaseStudyComplete(progress)) return 4;
  return 5;
}

/**
 * Validates if Day X is unlocked.
 * Rule: Day 1 is always unlocked.
 * Day X (2 to 5) is unlocked ONLY if Day X-1 is fully completed.
 */
export function isDayUnlocked(
  day: number,
  unlockedDays: number[],
  dayProgressMap: Record<number, BootcampDayProgress>,
  questionsCountForPrevDay: number = 6
): boolean {
  if (day <= 1) return true;
  const prevDayProgress = dayProgressMap[day - 1];
  const isPrevDayComplete = isDayFullyComplete(prevDayProgress, questionsCountForPrevDay);
  return isPrevDayComplete && unlockedDays.includes(day);
}

/**
 * Builds the 4-step progressive state for a day.
 * Ensures only the single active section is highlighted,
 * completed sections are marked, and future sections are locked with requirement cues.
 */
export function getDailySectionsProgression(
  day: number,
  progress: BootcampDayProgress,
  questionsCount: number = 6
): BootcampSectionState[] {
  const activeSectionNumber = getCurrentActiveSectionNumber(progress, questionsCount);
  const mDone = isMasterclassComplete(progress);
  const qDone = isQuestionsComplete(progress, questionsCount);
  const sDone = isSprintComplete(progress);
  const cDone = isCaseStudyComplete(progress);

  const solvedCount = progress?.solvedQuestionIds?.length || 0;

  return [
    {
      sectionId: "masterclass",
      sectionNumber: 1,
      title: "PYQ Proof Masterclass",
      subtitle: "10-Yr Blueprint Proof & Step Presentation",
      durationLabel: "15 Mins",
      isUnlocked: true, // Always first
      isCompleted: mDone,
      isActive: activeSectionNumber === 1,
      unlockRequirementText: "Start here to build core concept foundation",
    },
    {
      sectionId: "questions",
      sectionNumber: 2,
      title: "30 Mother Blueprints Deck",
      subtitle: `${solvedCount}/${questionsCount} Solved · AI Step-Auditor Active`,
      durationLabel: "35 Mins",
      isUnlocked: mDone,
      isCompleted: qDone,
      isActive: activeSectionNumber === 2,
      unlockRequirementText: "Complete Step 1 Masterclass to unlock",
    },
    {
      sectionId: "sprint",
      sectionNumber: 3,
      title: "10-Min Speed Sprint",
      subtitle: sDone
        ? "Sprint Mastered · Exam-Ready Speed"
        : "5 Rapid Formula Drills · Calculation Polish",
      durationLabel: "10 Mins",
      isUnlocked: qDone,
      isCompleted: sDone,
      isActive: activeSectionNumber === 3,
      unlockRequirementText: "Solve all 6 Questions to unlock",
    },
    {
      sectionId: "case_study",
      sectionNumber: 4,
      title: "Section E: Case Study Lab",
      subtitle: cDone
        ? "Case Study Mastered · 4 Marks Locked"
        : "3-Part Context · 4 Marks Guaranteed Blueprint",
      durationLabel: "15 Mins",
      isUnlocked: sDone,
      isCompleted: cDone,
      isActive: activeSectionNumber === 4,
      unlockRequirementText: "Complete Speed Sprint to unlock",
    },
  ];
}
