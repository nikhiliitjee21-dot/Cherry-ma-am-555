/**
 * types.ts
 * Unified Type Definitions for AI Companions & Mentors Domain
 */
import type React from "react";

export type {
  PerformanceAnalytics,
  SentimentInfo,
  ChatMessage,
  KiaraCounselorProps,
} from "../../../components/counselor/types";

export type { ProblemGuideChatProps } from "../../../components/guide/types";

export interface KiaraLiveVoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName?: string;
  grade?: string;
  board?: string;
  subject?: string;
  lowestMetric?: { name: string; score: number; icon: string };
  performanceData?: {
    conceptClarity?: number;
    theoreticalCore?: number;
    calculationPrecision?: number;
    formulaRecall?: number;
    socraticStamina?: number;
    strengths?: Array<{ concept: string; category: string }>;
    growths?: Array<{ concept: string; category: string; explanation?: string }>;
    totalQuizzes?: number;
    classesCompleted?: number;
    snapshotsSaved?: number;
    lowestMetric?: { name: string; score: number; icon: string };
  };
  initialDiscussionTopic?: string;
  autoStart?: boolean;
  onDiscussWithCherry?: (topic: any) => void;
}

export interface TaraGuideVoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName?: string;
  grade?: string;
  board?: string;
  subject?: string;
  problemText?: string;
  replyContext?: string;
  autoStart?: boolean;
}

export interface QuickDoubtWidgetProps {
  state: string;
  onInjectPrompt: (text: string) => void;
  onToast: (message: string, type: "success" | "info" | "warning" | "error") => void;
  setDialogueHistory?: React.Dispatch<React.SetStateAction<Array<{ id?: string; sender: "user" | "cherry" | "system"; text: string }>>>;
  isVisible?: boolean;
  onClose?: () => void;
  mediumOfLearning?: string;
  teachingPhase?: string;
  activeDocumentMode?: string;
}
