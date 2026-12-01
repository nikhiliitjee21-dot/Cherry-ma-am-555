/**
 * types.ts
 * Unified Type Definitions for Student Study Tools & Visual Lab Domain
 */
import type { ConceptInfographicData } from "../../../types";

export type { ConceptInfographicData };

export interface ConceptInfographicPosterProps {
  data: ConceptInfographicData;
  onAskCherry?: (topicName: string, sectionContext: string) => void;
  onRegenerate?: () => void;
  onClose?: () => void;
  onStartLecture?: (topicName: string) => void;
  className?: string;
}

export interface PostLessonSessionData {
  topic: string;
  subject?: string;
  grade?: string;
  customBoardContent?: string;
  sessionId?: string;
}

export interface PostLessonAudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionData: PostLessonSessionData | null;
  mediumOfLearning?: string;
  onGoToRevisionHub?: () => void;
  onToast?: (message: string, type: "success" | "info" | "warning" | "error") => void;
}

export type { MnemonicStudioProps, MnemonicItem } from "../../../components/mnemonic/types";
export type { RoutineSlot, RoutineProfile, SmartAdaptiveRoutineProps } from "../../../components/routine/types";
export type { InAppBookReaderModalProps } from "../../../components/account/reader/readerTypes";
export type { AudioOverviewStudioProps } from "../../../components/podcast/studio/studioTypes";
export type { AudioPodcastPlayerModalProps } from "../../../components/podcast/podcastPlayerTypes";
export type { CurriculumBlindspotTrackerProps } from "../../../components/curriculum/curriculumTypes";
export type { PrerequisiteGapFinderProps, PrerequisiteNode, ConceptDependencyChain } from "../../../components/prerequisites/prerequisiteTypes";
