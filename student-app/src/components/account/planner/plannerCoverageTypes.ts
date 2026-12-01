/**
 * plannerCoverageTypes.ts
 * Data contracts and models for the 4-Bucket Syllabus Coverage & Dual-Engine Study Planner.
 * Supports:
 * 1. 4 Coverage Statuses: Mastered, Revision Due (Decay), Active Gap (Quiz Trap), Untouched
 * 2. Student Custom Planned Tasks (Subject -> Chapter -> Topic -> Goal Type)
 * 3. AI Suggested Tasks from Learning Analytics & Ebbinghaus Spaced Repetition
 */

export type PlannerCoverageStatus =
  | "mastered"
  | "revision_due"
  | "active_gap"
  | "untouched";

export type PlannerGoalType =
  | "learn"
  | "practice"
  | "revision"
  | "exam_prep";

export interface PlannerCoverageTopic {
  id: string;
  name: string;
  chapter: string;
  subject: string;
  grade: number;
  status: PlannerCoverageStatus;
  statusLabel: string;
  statusColor: string;
  accuracy?: number;
  retentionPercent?: number;
  daysSinceStudied?: number;
  trapTags?: string[];
  reason: string;
  recommendedAction: "cherry_board" | "flashcard" | "speed_sprint" | "read_chapter";
  recommendedActionLabel: string;
  coreFormula?: string;
  keyTakeaway?: string;
}

export interface ChapterCoverageItem {
  chapter: string;
  subject: string;
  total: number;
  mastered: number;
  revisionDue: number;
  activeGap: number;
  untouched: number;
  completionPercent: number;
}

export interface PlannerCoverageSummary {
  masteredCount: number;
  revisionDueCount: number;
  activeGapCount: number;
  untouchedCount: number;
  totalTopics: number;
  coveragePercent: number; // % of syllabus attempted or mastered
  masteryPercent: number;  // % of syllabus solid/cleared
  topicsByStatus: Record<PlannerCoverageStatus, PlannerCoverageTopic[]>;
  chaptersList: ChapterCoverageItem[];
  isRealTelemetry: boolean;
  totalQuestionsAnalyzed: number;
}

export interface StudentCustomTask {
  id: string;
  subject: string;
  chapter: string;
  topic: string;
  targetDay: number; // 0 = Monday, ..., 6 = Sunday
  goalType: PlannerGoalType;
  isDone: boolean;
  source: "student_custom" | "ai_suggested" | "curriculum_default" | "quiz_remedial";
  createdAt: string;
  notes?: string;
  trapTag?: string;
  completedViaQuiz?: boolean;
  formula?: string;
  contextPayload?: {
    topic: string;
    subject?: string;
    question?: string;
    answer?: string;
    hint?: string;
  };
}

export interface AiPlanRecommendation {
  id: string;
  topicName: string;
  chapter: string;
  subject: string;
  urgency: "critical" | "high" | "moderate";
  category: "blindspot_remedy" | "ebbinghaus_revision" | "speed_drill" | "prerequisite_fix";
  reason: string;
  suggestedDay: number; // 0-6
  trapTag?: string;
  retentionScore?: number;
  goalType: PlannerGoalType;
  actionPayload?: {
    topic: string;
    subject?: string;
    question?: string;
    answer?: string;
    hint?: string;
  };
}
