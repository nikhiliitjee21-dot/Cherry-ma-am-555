/**
 * AISimStudioPageView.tsx
 * Dedicated fresh page for AI-Generated Custom Simulations in STEM Lab.
 * Mobile-first native UI, strict < 200 LOC.
 */
import React from "react";
import { LabAISimGeneratorBar } from "../LabAISimGeneratorBar";
import { LabCanvasStage } from "../LabCanvasStage";
import { LabParameterDeck } from "../LabParameterDeck";
import { LabBottomPracticalTabs } from "../LabBottomPracticalTabs";
import { LabClassroomBridgeCTA } from "../LabClassroomBridgeCTA";
import { LabNumericalSolutionDrawer } from "../numerical/LabNumericalSolutionDrawer";
import { AISimulationSpec } from "../labTypes";

export interface AISimStudioPageViewProps {
  onGenerateSim: (topicPrompt: string) => Promise<void>;
  isGeneratingSim: boolean;
  generatingTopic: string;
  userCustomSims: AISimulationSpec[];
  activeAISim: AISimulationSpec | null;
  onSelectSim: (sim: AISimulationSpec) => void;
  onDeleteSim: (simId: string) => void;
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

export const AISimStudioPageView: React.FC<AISimStudioPageViewProps> = ({
  onGenerateSim,
  isGeneratingSim,
  generatingTopic,
  userCustomSims,
  activeAISim,
  onSelectSim,
  onDeleteSim,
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
      {/* 1. AI Sim Generator Bar & Custom Sims Shelf */}
      <LabAISimGeneratorBar
        onGenerateSim={onGenerateSim}
        isGenerating={isGeneratingSim}
        userCustomSims={userCustomSims}
        activeSimId={activeAISim?.id || null}
        onSelectSim={onSelectSim}
        onDeleteSim={onDeleteSim}
      />

      {/* 2. The Simulation Theater (HTML5 Canvas & Inspiration HUD) */}
      <LabCanvasStage
        activeAISim={activeAISim}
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
        isAISimMode={true}
        onSelectInspiration={onGenerateSim}
        isGeneratingSim={isGeneratingSim}
        generatingTopic={generatingTopic}
        onOpenCinema={onOpenCinema}
      />

      {/* 3. Parameter Controller Deck (Sliders & State Toggles) */}
      <LabParameterDeck
        activeAISim={activeAISim}
        params={params}
        onParamChange={onParamChange}
        onReset={onReset}
        isAISimMode={true}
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
        activeAISim={activeAISim}
        params={params}
        logRecords={logRecords}
        onClearLogs={onClearLogs}
        isAISimMode={true}
      />

      {/* 6. Persistent Bottom Action: Ask Cherry Ma'am to Explain on Whiteboard */}
      <LabClassroomBridgeCTA onExplainOnWhiteboard={onExplainOnWhiteboard} />
    </div>
  );
};
