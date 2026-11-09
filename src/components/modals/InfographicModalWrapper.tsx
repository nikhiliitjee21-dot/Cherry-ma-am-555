import React, { useEffect } from "react";
import { ConceptInfographicData } from "../../types";
import { ConceptInfographicPoster } from "../ConceptInfographicPoster";
import { InfographicStudioLoadingPage } from "../infographic/modular/InfographicStudioLoadingPage";
import { DistillationStep } from "../../hooks/useVisualCheatSheet";

export interface InfographicModalWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  data: ConceptInfographicData | null;
  isLoading?: boolean;
  loadingTopic?: string;
  distillationStep?: DistillationStep;
  error?: string | null;
  sources?: any[];
  onRegenerate?: () => void;
  onStartLecture?: (topicName: string) => void;
  studentSubject?: string;
  studentGrade?: string;
}

export const InfographicModalWrapper: React.FC<InfographicModalWrapperProps> = ({
  isOpen,
  onClose,
  data,
  isLoading = false,
  loadingTopic = "",
  distillationStep = "idle",
  error = null,
  sources = [],
  onRegenerate,
  onStartLecture,
  studentSubject,
  studentGrade,
}) => {
  // Listen for Escape key to cleanly dismiss
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // 1. Dedicated Full-Screen Fresh Loading Page
  if (isLoading || (!data && !error)) {
    return (
      <InfographicStudioLoadingPage
        topic={loadingTopic}
        subject={studentSubject}
        grade={studentGrade}
        distillationStep={distillationStep}
        sources={sources}
        onClose={onClose}
        onRegenerate={onRegenerate}
      />
    );
  }

  // 2. Full-Screen Error Recovery Page
  if (error && !data) {
    return (
      <InfographicStudioLoadingPage
        topic={loadingTopic}
        subject={studentSubject}
        grade={studentGrade}
        error={error}
        sources={sources}
        onClose={onClose}
        onRegenerate={onRegenerate}
      />
    );
  }

  // 3. Render Dedicated Full-Screen Poster Page (ConceptInfographicPoster manages its own portal)
  return (
    <ConceptInfographicPoster
      data={data}
      onClose={onClose}
      onStartLecture={onStartLecture}
      onRegenerate={onRegenerate}
    />
  );
};

export default InfographicModalWrapper;
