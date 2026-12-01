/**
 * Types & Data Contracts for EDURACT 5-Day Maths Bootcamp (Mission 70+)
 * Targeted for CBSE Class 10 Mathematics Standard (Code 041) & ICSE
 */

export type BootcampStudentLevel = 'foundation' | 'booster' | 'pro';

export type BootcampBoard = 'CBSE' | 'ICSE';

export interface BootcampQuestionOption {
  label: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface BootcampQuestion {
  id: string;                          // e.g. "q-day1-01"
  day: number;                         // 1 to 5
  questionNumber: number;              // 1 to 30
  chapter: string;                     // e.g. "Real Numbers"
  topic: string;                       // e.g. "Irrationality Proof"
  marks: number;                       // 2, 3, 4, 5 marks
  cbseYearTag: string;                 // e.g. "CBSE 2023 Standard", "CBSE 2020"
  statement: string;                   // Complete question prompt with LaTeX
  hasDiagram: boolean;
  diagramSvg?: string;                 // High-res crisp SVG diagram
  diagramUrl?: string;                 // Image fallback URL if any
  diagramCaption?: string;
  options?: BootcampQuestionOption[];  // MCQs if applicable
  correctAnswer?: string;              // Model final answer
  examTrapAlert: string;               // Pitfall to avoid (e.g. "Missing units")
  cherryStepHint: string;              // Socratic step hint from Cherry Ma'am
  modelSolutionSteps: string[];        // Step-by-step CBSE rubric steps
  selfAuditChecklist: string[];        // 3 checkboxes for student self-audit
}

export interface BootcampPyqEvidence {
  year: string;
  questionExcerpt: string;
  blueprintPattern: string;
  marksWeightage?: number;
}

export interface BootcampDayPlan {
  day: number;                         // 1 to 5
  title: string;                       // e.g. "Number Systems & High-Yield Algebra"
  subtitle: string;                    // Short description
  chapters: string[];                  // e.g. ["Real Numbers", "Polynomials", "Linear Equations"]
  targetMarks: number;                 // e.g. 16, 14, 15, 18, 21
  durationMins: number;                // 60
  themeAccent: string;                 // Color token
  pyqProofTitle: string;
  pyqProofEvidence: BootcampPyqEvidence[];
  conceptKeyPoints: string[];
  questionsCount: number;              // 6
}

export interface CaseStudySubQuestion {
  partLabel: "(i)" | "(ii)" | "(iii)" | "(iii) [OR]";
  marks: 1 | 2;
  statement: string;
  hint?: string;
  modelAnswer: string;
  markingBreakdown: string[];
}

export interface BootcampCaseStudy {
  id: string;
  day: number;
  chapter: string;
  title: string;
  cbseSourceTag: string; // e.g. "CBSE 2023 Standard Set 1"
  contextStory: string;
  diagramSvg?: string;
  diagramUrl?: string;
  diagramCaption?: string;
  subQuestions: CaseStudySubQuestion[];
  examinerTips: string[];
}

export interface BootcampDayProgress {
  masterclassCompleted: boolean;
  solvedQuestionIds: string[];
  sprintScore?: number;
  sprintCompleted: boolean;
  caseStudyCompleted?: boolean;
  secADrillCompleted?: boolean;
  secAScore?: number;
  lockedMarks: number;
}

export type BootcampDailySectionId = "masterclass" | "questions" | "sprint" | "case_study";

export interface BootcampSectionState {
  sectionId: BootcampDailySectionId;
  sectionNumber: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  durationLabel: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  isActive: boolean;
  unlockRequirementText: string;
}

export interface BootcampSecAMcqQuestion {
  id: string;
  day: number;
  qNumber: number;                     // 1 to 20
  type: "mcq" | "assertion_reason";
  chapter: string;
  questionText: string;
  assertionText?: string;             // For Q19/Q20 Assertion-Reasoning
  reasonText?: string;                // For Q19/Q20 Assertion-Reasoning
  options: { label: "A" | "B" | "C" | "D"; text: string }[];
  correctOption: "A" | "B" | "C" | "D";
  sillyTrapWarning: string;            // Why students pick the wrong option
  explanation: string;
  timeTargetSeconds: number;           // Target time (e.g. 60s or 90s)
}

export interface BootcampSecADrill {
  day: number;
  title: string;
  chapterFocus: string;
  totalQuestions: number;              // 20
  questions: BootcampSecAMcqQuestion[];
}

export interface NotebookStepAuditStep {
  stepNumber: number;
  label: string;
  marks: number;
  examinerExpectation: string;
  mandatoryKeywords: string[];
  leakagePenalty: number;
  penaltyReason: string;
  remediationSnippet: string;
}

export interface NotebookStepAuditData {
  questionId: string;
  totalMarks: number;
  steps: NotebookStepAuditStep[];
  examinerProTip: string;
}

export interface BootcampOnboardingProfile {
  examDate: string;                    // YYYY-MM-DD
  remainingDays: number;               // Days count until first exam
  studentLevel: BootcampStudentLevel;  // 'foundation' | 'booster' | 'pro'
  completedAt: string;                 // ISO string timestamp
}

export interface BootcampStudentState {
  enrolled: boolean;
  enrolledAt?: string;
  board: BootcampBoard;
  studentLevel: BootcampStudentLevel;
  currentActiveDay: number;            // 1 to 5
  unlockedDays: number[];              // e.g. [1, 2]
  completedDays: number[];             // e.g. [1]
  totalLockedMarks: number;            // Sum of locked marks (up to 80)
  dayProgress: Record<number, BootcampDayProgress>;
  weakTopics: string[];
  firstExamDate?: string;              // YYYY-MM-DD of first board exam
  onboardingCompleted?: boolean;
  onboardingProfile?: BootcampOnboardingProfile;
  lastActiveTimestamp: number;
}

export interface DynamicGpsPhase {
  phaseNumber: 1 | 2 | 3 | 4;
  title: string;
  focusTopics: string;
  targetMarks: string;
  startDay: number;
  endDay: number;
  durationDays: number;
  startDateFormatted: string;          // e.g. "18 Jan"
  endDateFormatted: string;            // e.g. "24 Jan"
  archetypesCount: number;             // e.g. 8 Archetypes
  dailyQuestions: number;              // e.g. 1 or 2
  badge: string;                       // e.g. "Foundation Locked"
  description: string;
}

export interface DynamicGpsMock {
  number: number;
  name: string;
  scheduledDateFormatted: string;      // e.g. "2 Feb 2027"
  daysBeforeFirstExam: number;          // e.g. 13
  totalMarks: number;                  // 80
  duration: string;                    // "3 Hours"
  description: string;
}

export interface DynamicGpsPlan {
  firstExamDateStr: string;            // "YYYY-MM-DD"
  bufferDateStr: string;               // "YYYY-MM-DD"
  totalCalendarDays: number;
  availableStudyDays: number;          // Total days allocated to Maths
  dailyMinutes: number;                // e.g. 20, 30, 45
  questionsPerDay: number;             // e.g. 1, 2, 3
  phases: DynamicGpsPhase[];
  scheduledMocks: DynamicGpsMock[];
}

/**
 * Helper to check whether a student's enrolled grade is eligible for the Class 10 Bootcamp.
 * Returns true for Class 10 variants ("Class 10", "10", "10th", "Class 10 (Board Exam Focus)").
 * Returns false for Class 9, Class 11, Class 12, Class 8, etc.
 */
export const isBootcampEligible = (grade?: string): boolean => {
  if (!grade) return true; // Default fallback in this app is Class 10
  const normalized = grade.trim().toLowerCase();
  // Exclude non-10 grades explicitly
  if (
    normalized.includes("class 9") ||
    normalized.includes("class 8") ||
    normalized.includes("class 7") ||
    normalized.includes("class 11") ||
    normalized.includes("class 12") ||
    normalized === "9" ||
    normalized === "9th" ||
    normalized === "11" ||
    normalized === "11th" ||
    normalized === "12" ||
    normalized === "12th"
  ) {
    return false;
  }
  return (
    normalized.includes("10") ||
    normalized === "class 10" ||
    normalized === "10th"
  );
};
