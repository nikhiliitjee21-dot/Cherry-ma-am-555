import React from "react";
import { SubjectChapterItem } from "./syllabusDeskTypes";

export interface CheatSheetChapterChipsProps {
  chapters?: SubjectChapterItem[];
  selectedTopic?: string;
  onSelectTopic?: (topic: string) => void;
  onQuickGenerate?: (topic: string) => void;
  isGenerating?: boolean;
}

/**
 * 1-Tap Syllabus Chapter suggestions (removed per user request)
 */
export const CheatSheetChapterChips: React.FC<CheatSheetChapterChipsProps> = () => {
  return null;
};
