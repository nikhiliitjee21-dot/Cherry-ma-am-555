/**
 * ReadyLabsPageView.tsx
 * Dedicated fresh page for Curated Ready Experiments in STEM Lab.
 * Mobile-first native UI, strict < 200 LOC.
 */
import React from "react";
import { LabSubjectFilterBar } from "../LabSubjectFilterBar";
import { LabCanvasStage } from "../LabCanvasStage";
import { LabParameterDeck } from "../LabParameterDeck";
import { LabBottomPracticalTabs } from "../LabBottomPracticalTabs";
import { LabClassroomBridgeCTA } from "../LabClassroomBridgeCTA";
import { LabNumericalSolutionDrawer } from "../numerical/LabNumericalSolutionDrawer";
import { LabSubject, LabExperiment } from "../labTypes";

export interface ReadyLabsPageViewProps {
  studentGrade?: string;
  selectedSubject: LabSubject;
  onSelectSubject: (s: LabSubject) => void;
  experiments: LabExperiment[];
  activeExp: LabExperiment;
  onSelectExperiment: (exp: LabExperiment) => void;
  onDeleteCustomExperiment?: (id: string) => void;
  params: Record<string, number>;
  onParamChange: (key: string, value: number) => void;
  isLive: boolean;
  onToggleLive: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onLogReading: (label: string, value: string) => void;
  logRecords: Array<{ id: string; timestamp: string; label: string; value: string }>;
  onClearLogs: () => void;
  onScrollToSliders: () => void;
  simTime: number;
  onOpenCinema: () => void;
  onExplainOnWhiteboard: () => void;
  isMatchingNumericalSim?: boolean;
  parsedNumericalResult?: any;
  isNumericalSolutionOpen?: boolean;
  setIsNumericalSolutionOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  onDismissSolution?: () => void;
  onOpenClassroomWithTopic?: (topicTitle: string, experimentDetails?: any) => void;
}

export const ReadyLabsPageView: React.FC<ReadyLabsPageViewProps> = ({
  studentGrade = "Class 10",
  selectedSubject,
  onSelectSubject,
  experiments,
  activeExp,
  onSelectExperiment,
  onDeleteCustomExperiment,
  params,
  onParamChange,
  isLive,
  onToggleLive,
  onStepForward,
  onReset,
  onLogReading,
  logRecords,
  onClearLogs,
  onScrollToSliders,
  simTime,
  onOpenCinema,
  onExplainOnWhiteboard,
  isMatchingNumericalSim = false,
  parsedNumericalResult,
  isNumericalSolutionOpen = false,
  setIsNumericalSolutionOpen,
  onDismissSolution,
  onOpenClassroomWithTopic,
}) => {
  return (
    <div className="flex flex-col gap-3.5 w-full select-none">
      {/* 1. Subject Filters Strip & Horizontal Experiment Carousel */}
      <LabSubjectFilterBar
        studentGrade={studentGrade}
        selectedSubject={selectedSubject}
        onSelectSubject={onSelectSubject}
        experiments={experiments}
        activeExpId={activeExp?.id}
        onSelectExperiment={onSelectExperiment}
        onDeleteCustomExperiment={onDeleteCustomExperiment}
      />

      {/* 2. The Simulation Theater (HTML5 Canvas & Controls HUD) */}
      <LabCanvasStage
        activeExp={activeExp}
        params={params}
        onParamChange={onParamChange}
        isLive={isLive}
        onToggleLive={onToggleLive}
        onStepForward={onStepForward}
        onReset={onReset}
        onLogReading={onLogReading}
        logCount={logRecords.length}
        onScrollToSliders={onScrollToSliders}
        simTime={simTime}
        isAISimMode={false}
        onOpenCinema={onOpenCinema}
      />

      {/* 3. Parameter Controller Deck (Sliders & State Toggles) */}
      <LabParameterDeck
        activeExp={activeExp}
        params={params}
        onParamChange={onParamChange}
        onReset={onReset}
        isAISimMode={false}
      />

      {/* 4. Contextual Numerical Solution (if problem was launched from visualiser) */}
      {isMatchingNumericalSim && parsedNumericalResult && setIsNumericalSolutionOpen && onDismissSolution && (
        <LabNumericalSolutionDrawer
          parsedResult={parsedNumericalResult}
          isOpen={isNumericalSolutionOpen}
          onToggle={() => setIsNumericalSolutionOpen((v) => !v)}
          onDismiss={onDismissSolution}
          onOpenClassroomWithTopic={onOpenClassroomWithTopic}
        />
      )}

      {/* 5. Practical Records, Lab Manual, Viva-Voce & Socratic Observation Card */}
      <LabBottomPracticalTabs
        activeExp={activeExp}
        params={params}
        logRecords={logRecords}
        onClearLogs={onClearLogs}
        isAISimMode={false}
      />

      {/* 6. Persistent Bottom Action: Ask Cherry Ma'am to Explain on Whiteboard */}
      <LabClassroomBridgeCTA onExplainOnWhiteboard={onExplainOnWhiteboard} />
    </div>
  );
};
