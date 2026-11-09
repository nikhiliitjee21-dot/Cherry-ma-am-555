/**
 * types.ts
 * Unified Type Definitions for Student Practice & Exam Arena Domain
 */
import type { BattleRoomData } from "../../../services/battleRoomService";

export type { BattleRoomData };

export type {
  QuizQuestion,
  QuizAnswerHistoryItem,
  QuizBlindspot,
  RankedBattleParticipant,
  CognitiveCategoryData,
  ExtractedTopicItem,
  QuickQuizViewProps,
} from "../../../components/quiz/quizTypes";

export type { BattleRoomLobbyModalProps } from "../../../components/battleLobby/types";

export type {
  ExamSpeedSprintSimulatorProps,
  SpeedQuestion,
  ExamPacingProfile,
  SevenDayBoosterDay,
} from "../../../components/sprint/sprintTypes";

export type { PYQ8020ReportModalProps } from "../../../components/pyq8020/types";
export type { AIPredictedPaperModalProps } from "../../../components/aiPredictedPaper/types";
export type { PYQWeightageHeatmapModalProps } from "../../../components/pyqHeatmap/types";

export interface PYQUploadStudioProps {
  studentDetails: {
    name: string;
    grade: string;
    subject: string;
    board: string;
  };
  uploadedPYQName: string;
  isUploading: boolean;
  onUploadFile: (file: File) => void;
  onOpenReportsHub?: () => void;
  addToast: (msg: string, type?: "success" | "error" | "info") => void;
}
