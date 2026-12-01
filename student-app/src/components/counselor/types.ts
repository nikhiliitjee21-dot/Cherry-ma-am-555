export interface PerformanceAnalytics {
  conceptClarity: number;
  theoreticalCore: number;
  calculationPrecision: number;
  formulaRecall: number;
  socraticStamina: number;
  strengths: { concept: string; category: string }[];
  growths: { concept: string; category: string; explanation?: string }[];
  totalQuizzes?: number;
  classesCompleted?: number;
  snapshotsSaved?: number;
  lowestMetric?: any;
  [key: string]: any;
}

export interface SentimentInfo {
  mood: "anxious" | "frustrated" | "fatigued" | "motivated" | "calm";
  stressLevel: "low" | "moderate" | "high";
  frustrationLevel: "low" | "moderate" | "high";
  moodLabel: string;
  requiresBreathing: boolean;
  actionTip: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "kiara";
  text: string;
  timestamp: string;
  category?: "strategy" | "mindset" | "mnemonic" | "routine";
  sentiment?: SentimentInfo;
}

export interface KiaraCounselorProps {
  studentName: string;
  grade: string;
  subject: string;
  board?: string;
  mediumOfLearning?: string;
  analytics?: PerformanceAnalytics;
  onNavigateToClassroom?: () => void;
  onStartVoiceCall?: (initialTopic?: string) => void;
  onClose?: () => void;
  defaultFullScreen?: boolean;
}
