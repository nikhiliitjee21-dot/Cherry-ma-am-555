/**
 * LabVisualiserPageView.tsx
 * Dedicated fresh page for AI Numerical Visualiser in STEM Lab.
 * Combines problem input, popular templates, step-by-step KaTeX derivation,
 * and synchronized interactive simulation canvas in one seamless screen.
 * Mobile-first native UI, strict < 250 LOC.
 */
import React, { useState } from "react";
import { Sparkles, Calculator, Loader2, AlertCircle, BookOpen, Layers } from "lucide-react";
import { PopularTemplatesDeck } from "../numerical/PopularTemplatesDeck";
import { PopularNumericalTemplate } from "../numerical/popularTemplatesData";
import { LabNumericalSolutionDrawer } from "../numerical/LabNumericalSolutionDrawer";
import { LabCanvasStage } from "../LabCanvasStage";
import { LabParameterDeck } from "../LabParameterDeck";
import { LabClassroomBridgeCTA } from "../LabClassroomBridgeCTA";
import { ParsedNumericalResult } from "../../../types/numericalParserTypes";
import { AISimulationSpec, LabExperiment } from "../labTypes";
import { formatStandardGrade, extractGradeNumber } from "../gradeFilterHelper";

export interface LabVisualiserPageViewProps {
  studentGrade?: string;
  problemInput: string;
  onChangeInput: (text: string) => void;
  onSubmit: (text?: string, template?: PopularNumericalTemplate) => Promise<void>;
  isSolving: boolean;
  errorMsg: string | null;
  parsedResult: ParsedNumericalResult | null;
  isSolutionOpen: boolean;
  onToggleSolution: () => void;
  onDismissSolution: () => void;
  activeAISim: AISimulationSpec | null;
  activeExp: LabExperiment;
  params: Record<string, number>;
  onParamChange: (key: string, value: number) => void;
  isLive: boolean;
  onToggleLive: () => void;
  onStepForward: () => void;
  onReset: () => void;
  simTime: number;
  onOpenCinema: () => void;
  onExplainOnWhiteboard: () => void;
  onOpenClassroomWithTopic?: (topicTitle: string, experimentDetails?: any) => void;
}

export const LabVisualiserPageView: React.FC<LabVisualiserPageViewProps> = ({
  studentGrade = "Class 10",
  problemInput,
  onChangeInput,
  onSubmit,
  isSolving,
  errorMsg,
  parsedResult,
  isSolutionOpen,
  onToggleSolution,
  onDismissSolution,
  activeAISim,
  activeExp,
  params,
  onParamChange,
  isLive,
  onToggleLive,
  onStepForward,
  onReset,
  simTime,
  onOpenCinema,
  onExplainOnWhiteboard,
  onOpenClassroomWithTopic,
}) => {
  const displayGrade = formatStandardGrade(studentGrade);
  const gradeNum = extractGradeNumber(studentGrade);
  const isMiddleSchool = gradeNum !== null && gradeNum <= 8;

  const placeholderText = isMiddleSchool
    ? "e.g. A cyclist travels at a constant speed of 6 m/s. Calculate distance in 20 seconds, or find the resistance of a 3V torch bulb drawing 0.5A current..."
    : "e.g. A projectile is launched with velocity 20 m/s at an angle of 45°. Calculate maximum height, time of flight, and horizontal range...";

  const handleSelectTemplate = (template: PopularNumericalTemplate) => {
    onChangeInput(template.problemText);
    onSubmit(template.problemText, template);
  };

  return (
    <div className="flex flex-col gap-3.5 w-full select-none text-left">
      {/* 1. Problem Input & Solver Card */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/20 flex items-center justify-center shrink-0">
              <Calculator className="w-4 h-4 text-[#796AEF]" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 tracking-tight">
                AI Numerical Problem Solver
              </h2>
              <p className="text-[10.5px] text-slate-500 font-medium">
                Converts textbook problems into live simulations & KaTeX derivations
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono font-bold bg-[#796AEF]/10 text-[#796AEF] px-2 py-0.5 rounded-full border border-[#796AEF]/20 shrink-0">
            {displayGrade}
          </span>
        </div>

        {/* Textarea Input */}
        <div className="relative">
          <textarea
            value={problemInput}
            onChange={(e) => onChangeInput(e.target.value)}
            placeholder={placeholderText}
            rows={3}
            disabled={isSolving}
            className="w-full text-xs font-sans p-3 bg-slate-50/80 border border-slate-200/90 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 focus:border-[#796AEF] transition-all resize-none text-slate-800 placeholder:text-slate-400"
          />
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10.5px] text-slate-400 flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-[#796AEF]" />
            <span>NCERT, HC Verma & PYQ</span>
          </span>

          <div className="flex items-center gap-2">
            {problemInput && (
              <button
                type="button"
                onClick={() => onChangeInput("")}
                disabled={isSolving}
                className="px-2.5 py-1.5 text-xs text-slate-500 hover:text-slate-700 transition-colors"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => onSubmit(problemInput)}
              disabled={isSolving || !problemInput.trim()}
              className="py-2 px-4 rounded-xl bg-[#796AEF] hover:bg-[#6857DE] text-white text-xs font-bold transition-all disabled:opacity-50 flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
            >
              {isSolving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Solving...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Solve & Visualise</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* 2. Step-by-Step KaTeX Derivation Card (if solved) */}
      {parsedResult && (
        <LabNumericalSolutionDrawer
          parsedResult={parsedResult}
          isOpen={isSolutionOpen}
          onToggle={onToggleSolution}
          onDismiss={onDismissSolution}
          onOpenClassroomWithTopic={onOpenClassroomWithTopic}
        />
      )}

      {/* 3. Live Synchronized Simulation Theater (if a simulation is loaded) */}
      {(activeAISim || (activeExp && activeExp.isCustomAISim)) && (
        <>
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#796AEF]" />
              <span>Problem Simulation & Live Vectors</span>
            </span>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Interactive 60 FPS
            </span>
          </div>

          <LabCanvasStage
            activeExp={activeExp}
            activeAISim={activeAISim}
            params={params}
            onParamChange={onParamChange}
            isLive={isLive}
            onToggleLive={onToggleLive}
            onStepForward={onStepForward}
            onReset={onReset}
            simTime={simTime}
            isAISimMode={true}
            onOpenCinema={onOpenCinema}
          />

          <LabParameterDeck
            activeExp={activeExp}
            activeAISim={activeAISim}
            params={params}
            onParamChange={onParamChange}
            onReset={onReset}
            isAISimMode={true}
          />

          <LabClassroomBridgeCTA onExplainOnWhiteboard={onExplainOnWhiteboard} />
        </>
      )}

      {/* 4. Popular Numerical Templates Deck */}
      <PopularTemplatesDeck
        studentGrade={studentGrade}
        selectedTemplateId={null}
        onSelectTemplate={handleSelectTemplate}
      />
    </div>
  );
};
