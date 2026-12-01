export interface UseStudentAnalyticsProps {
  quizAttempts: any[];
  subject: string;
  pastSessions: any[];
  snapshots: any[];
  masteredCards?: Record<string, boolean>;
  studentName?: string;
  grade?: any;
  board?: string;
  mediumOfLearning?: string;
  totalSessionsCount?: number;
  allBooksLength?: number;
  allSnapshotsLength?: number;
}

export interface StrengthItem {
  concept: string;
  category: string;
}

export interface GrowthItem {
  concept: string;
  category: string;
  explanation: string;
}

export interface StudentDashboardStats {
  conceptClarity: number;
  theoreticalCore: number;
  calculationPrecision: number;
  formulaRecall: number;
  socraticStamina: number;
  strengths: StrengthItem[];
  growths: GrowthItem[];
  subjectAttempts: any[];
  totalQuestionsAnalyzed?: number;
  isRealTelemetry?: boolean;
  confidenceScore?: number;
}

export interface CognitiveMetric {
  name: string;
  score: number;
  icon: string;
}

export interface StudentReportCardData {
  studentName: string;
  grade: string;
  subject: string;
  board: string;
  mediumOfLearning: string;
  totalSessionsCount: number;
  totalSnapshotsCount: number;
  totalQuizzesCount: number;
  masteryScore: number;
  conceptClarity: number;
  theoreticalCore: number;
  calculationPrecision: number;
  formulaRecall: number;
  socraticStamina: number;
  strengths: StrengthItem[];
  growths: GrowthItem[];
  recentQuizAccuracy: number;
  studyStreakDays: number;
  retentionCriticalCount: number;
  retentionMasteredCount: number;
}
