/**
 * studyPlanQuizEventBus.ts
 * Real-time Typed Event Bus connecting Study Plan ⇄ Solo Quiz ⇄ Analytics.
 * Enables zero-friction single-wire communication across disparate router branches.
 */

export interface StudyPlanLaunchQuizPayload {
  subject: string;
  topic: string;
  taskTitle?: string;
  chapter?: string;
  difficulty?: "Easy" | "Medium" | "Hard";
  autoStart?: boolean;
  trapTag?: string;
  sourceCategory?: "study_plan" | "remedial_gap";
}

export interface QuizRemedialAddedPayload {
  subject: string;
  tasksCount: number;
  concepts: string[];
}

export interface QuizCompletedTaskSyncPayload {
  subject: string;
  topic: string;
  accuracy: number;
  passed: boolean;
  score?: number;
  totalQuestions?: number;
  concepts?: string[];
}

export const STUDY_PLAN_EVENT_NAMES = {
  LAUNCH_QUIZ: "CHERRY_STUDY_PLAN_LAUNCH_QUIZ",
  REMEDIAL_ADDED: "CHERRY_QUIZ_REMEDIAL_ADDED",
  QUIZ_COMPLETED: "CHERRY_QUIZ_COMPLETED_TASK_SYNC",
  NAVIGATE_TO_PLAN: "CHERRY_NAVIGATE_TO_STUDY_PLAN",
} as const;

let pendingLaunchPayload: StudyPlanLaunchQuizPayload | null = null;

// 1. Dispatchers
export function dispatchStudyPlanLaunchQuiz(payload: StudyPlanLaunchQuizPayload): void {
  pendingLaunchPayload = payload;
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(STUDY_PLAN_EVENT_NAMES.LAUNCH_QUIZ, { detail: payload })
  );
}

export function getPendingStudyPlanLaunchQuiz(): StudyPlanLaunchQuizPayload | null {
  return pendingLaunchPayload;
}

export function consumePendingStudyPlanLaunchQuiz(): StudyPlanLaunchQuizPayload | null {
  const current = pendingLaunchPayload;
  pendingLaunchPayload = null;
  return current;
}

export function dispatchQuizRemedialAdded(payload: QuizRemedialAddedPayload): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(STUDY_PLAN_EVENT_NAMES.REMEDIAL_ADDED, { detail: payload })
  );
}

export function dispatchQuizCompletedTaskSync(payload: QuizCompletedTaskSyncPayload): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(STUDY_PLAN_EVENT_NAMES.QUIZ_COMPLETED, { detail: payload })
  );
}

// 2. Subscriptions
export function subscribeToStudyPlanLaunchQuiz(
  callback: (payload: StudyPlanLaunchQuizPayload) => void
): () => void {
  if (typeof window === "undefined") return () => {};

  const handler = (event: Event) => {
    const customEvt = event as CustomEvent<StudyPlanLaunchQuizPayload>;
    if (customEvt.detail) {
      callback(customEvt.detail);
    }
  };

  window.addEventListener(STUDY_PLAN_EVENT_NAMES.LAUNCH_QUIZ, handler);
  return () => {
    window.removeEventListener(STUDY_PLAN_EVENT_NAMES.LAUNCH_QUIZ, handler);
  };
}

export function subscribeToQuizRemedialAdded(
  callback: (payload: QuizRemedialAddedPayload) => void
): () => void {
  if (typeof window === "undefined") return () => {};

  const handler = (event: Event) => {
    const customEvt = event as CustomEvent<QuizRemedialAddedPayload>;
    if (customEvt.detail) {
      callback(customEvt.detail);
    }
  };

  window.addEventListener(STUDY_PLAN_EVENT_NAMES.REMEDIAL_ADDED, handler);
  return () => {
    window.removeEventListener(STUDY_PLAN_EVENT_NAMES.REMEDIAL_ADDED, handler);
  };
}

export function subscribeToQuizCompletedTaskSync(
  callback: (payload: QuizCompletedTaskSyncPayload) => void
): () => void {
  if (typeof window === "undefined") return () => {};

  const handler = (event: Event) => {
    const customEvt = event as CustomEvent<QuizCompletedTaskSyncPayload>;
    if (customEvt.detail) {
      callback(customEvt.detail);
    }
  };

  window.addEventListener(STUDY_PLAN_EVENT_NAMES.QUIZ_COMPLETED, handler);
  return () => {
    window.removeEventListener(STUDY_PLAN_EVENT_NAMES.QUIZ_COMPLETED, handler);
  };
}

export function dispatchNavigateToStudyPlan(subject?: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(STUDY_PLAN_EVENT_NAMES.NAVIGATE_TO_PLAN, { detail: { subject } })
  );
}

export function subscribeToNavigateToStudyPlan(
  callback: (payload?: { subject?: string }) => void
): () => void {
  if (typeof window === "undefined") return () => {};

  const handler = (event: Event) => {
    const customEvt = event as CustomEvent<{ subject?: string }>;
    callback(customEvt.detail);
  };

  window.addEventListener(STUDY_PLAN_EVENT_NAMES.NAVIGATE_TO_PLAN, handler);
  return () => {
    window.removeEventListener(STUDY_PLAN_EVENT_NAMES.NAVIGATE_TO_PLAN, handler);
  };
}
