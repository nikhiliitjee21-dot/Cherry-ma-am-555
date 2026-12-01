/**
 * boardTypes.ts
 * Type definitions & static collections for ClassroomBoard
 */
import React from "react";

export interface ClassroomBoardProps {
  latestSpeech: string;
  state: string;
  primaryColor: string;
  accentColor: string;
  onClearBoard?: () => void;
  onSelectPrompt?: (promptText: string) => void;
  overrideBlank?: boolean;
  activeDocumentText?: string;
  hasActiveDocument?: boolean;
  studentAskedForWritingOrDrawing?: boolean;
  isFullScreen?: boolean;
  onToggleFullScreen?: () => void;
  cherryVolume?: number;
  userVolume?: number;
  onOpenSyllabus?: () => void;
  onWakeUp?: () => void;
  teachingPhase?: string;
  customBoardContent?: string;
  onSaveSnapshot?: () => void;
  topics?: string[];
  activeTopicIndex?: number;
  topicBoardsContent?: Record<number, string>;
  onSyncBoardContent?: (topicIndex: number, content: string) => void;
  detectedSubject?: string;
  onCanvasRef?: (canvas: HTMLCanvasElement | null) => void;
  lessonTitle?: string;
  isPaused?: boolean;
  onTogglePause?: () => void;
  pauseTeaching?: () => void;
  resumeTeaching?: () => void;
  speechSpeed?: number;
  mediumOfLearning?: string;
  isOpenBoard?: boolean;
  activeDocumentMode?: string;
  onOpenPYQReports?: () => void;
  onPrevTopic?: () => void;
  onNextTopic?: (targetIndex?: number) => void;
  isNotebook?: boolean;
  choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk";
  onToggleChoreographyStyle?: () => void;
  getAudioClock?: () => any;
}

export interface ChalkboardTopicBlockProps {
  idx: number;
  isCurrent: boolean;
  topicText: string;
  detectedSubject?: string;
  blockContent: string;
  accentColor: string;
  teachingPhase: string;
  lessonTitle?: string;
  customBoardContent?: string;
  state: string;
  cherryVolume: number;
  latestSpeech?: string;
  isPaused: boolean;
  onTogglePause?: () => void;
  speechSpeed?: number;
  activeBlockRef?: React.Ref<HTMLDivElement> | null;
  isLightBg?: boolean;
  isNotebook?: boolean;
  activeDocumentMode?: string;
  onPrevTopic?: () => void;
  onNextTopic?: (targetIndex?: number) => void;
  totalChunks?: number;
  choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk";
  onToggleChoreographyStyle?: () => void;
  getAudioClock?: () => any;
}

export interface AutoSavedDraft {
  id: string;
  timestamp: string;
  topicTitle: string;
  blobUrl: string;
  filename: string;
}

import {
  LocalizedMotivationalThought,
  MOTIVATIONAL_THOUGHTS_DATA,
} from "./hub/motivationalThoughtsData";

export type MotivationalThought = LocalizedMotivationalThought;
export const DAILY_MOTIVATIONAL_THOUGHTS = MOTIVATIONAL_THOUGHTS_DATA;

export function getDetectedSubject(text: string) {
  if (!text) return { name: "Classroom Introduction", icon: "🎒", theme: "text-[#796AEF] border-[#796AEF]/20 bg-[#796AEF]/10" };
  const norm = text.toLowerCase();
  if (norm.match(/\\frac|\\sum|\\prod|\\int|equation|quadratic|theorem|trigonometr|algebra|math|matrix|calculus|derive|coefficient|proof/)) {
    return { name: "Mathematics", icon: "📐", theme: "text-[#796AEF] border-[#796AEF]/20 bg-[#796AEF]/10" };
  }
  if (norm.match(/physics|gravity|mass|velocity|acceleration|quantum|photon|relativity|energy|force|newton|joule|einstein|thermodynamic|numerical/)) {
    return { name: "Physics", icon: "⚛️", theme: "text-[#796AEF] border-[#796AEF]/20 bg-[#796AEF]/10" };
  }
  if (norm.match(/biology|botany|zoology|cell|mitochondria|photosynthesis|dna|neuron|organism|organelle|plant|animal|chloroplast|genetics|evolution|anatomy/)) {
    return { name: "Biology (Botany + Zoology)", icon: "🌿", theme: "text-[#796AEF] border-[#796AEF]/20 bg-[#796AEF]/10" };
  }
  if (norm.match(/chemistry|molecule|atom|bond|reaction|covalent|periodic|element|carbon|acid|base|h_2|h2o|co2|catalyst|molecular/)) {
    return { name: "Sci / Chemistry", icon: "🧬", theme: "text-[#796AEF] border-[#796AEF]/20 bg-[#796AEF]/10" };
  }
  if (norm.match(/poetry|poem|literature|classic|shakespeare|sonnet|epic|rhyme|strophe|verse|metaphor|playwright/)) {
    return { name: "Literature & Art", icon: "📖", theme: "text-[#796AEF] border-[#796AEF]/20 bg-[#796AEF]/10" };
  }
  return { name: "Cherry's Class Lecture", icon: "📚", theme: "text-[#796AEF] border-[#796AEF]/20 bg-[#796AEF]/10" };
}
