/**
 * motherQuestionTypes.ts
 * Data contracts for Tool 3: 'Mother Questions' Synthesizer (Master Blueprint Questions).
 */

export interface MotherQuestionSolutionStep {
  stepNumber: number;
  stepTitle: string;
  stepDetail: string;
  mathExpression?: string;
}

export interface UnlockedPYQType {
  pyqTitle: string;
  typicalMarks: string;
  frequency: string;
  howCovered: string;
}

export interface StuckPointAlert {
  stepNumber: number;
  stuckTrapTitle: string;
  trapDescription: string;
  proTipToAvoid: string;
}

export interface MotherQuestionItem {
  id: string;
  chapterName: string;
  category: string;
  questionNumber: number; // 1, 2, or 3 for that chapter
  title: string;
  marksTypical: string; // e.g., "4M" or "5M"
  triggerPhrase?: string;
  questionText: string;
  conceptsCombined: string[];
  stepByStepSolution: MotherQuestionSolutionStep[];
  unlockedPYQs: UnlockedPYQType[];
  stuckPoint: StuckPointAlert;
  examinerFavoriteAngle?: string;
}

export interface MotherQuestionsReport {
  subject: string;
  grade: string;
  board: string;
  academicYear?: string;
  yearsSpan?: string;
  pedagogicalRationale: string;
  totalMotherQuestionsCount: number;
  chaptersCoveredCount: number;
  chapters: string[];
  questions: MotherQuestionItem[];
}
