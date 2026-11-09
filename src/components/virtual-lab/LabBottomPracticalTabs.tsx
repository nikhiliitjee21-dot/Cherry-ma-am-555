import React, { useState } from "react";
import { ClipboardList, BookOpen, HelpCircle } from "lucide-react";
import { LabExperiment, AISimulationSpec } from "./labTypes";
import { CherrySimObservationCard } from "./CherrySimObservationCard";
import { resolveExperimentObservation } from "./observation/experimentObservationResolver";
import { synthesizeAISimManual } from "./synthesizeAISimManual";
import { LabManualSection } from "./LabManualSection";
import { LabVivaSection } from "./LabVivaSection";
import { LabObservationLogSection } from "./LabObservationLogSection";

interface LabBottomPracticalTabsProps {
  activeExp: LabExperiment;
  activeAISim: AISimulationSpec | null;
  params: Record<string, number>;
  logRecords: any[];
  onClearLogs: () => void;
  isAISimMode?: boolean;
}

export const LabBottomPracticalTabs: React.FC<LabBottomPracticalTabsProps> = ({
  activeExp,
  activeAISim,
  params,
  logRecords,
  onClearLogs,
  isAISimMode = false,
}) => {
  const [activeTab, setActiveTab] = useState<"log" | "manual" | "viva">("manual");

  const isCustomExp = activeExp?.isCustomAISim;
  const currentAISim = isAISimMode ? activeAISim : (isCustomExp ? activeExp.aiSimSpec : null);

  // Intelligently resolve authentic Cherry observations without raw LaTeX or hardcoded lens data
  const observationData = resolveExperimentObservation(
    activeExp,
    currentAISim,
    isAISimMode || Boolean(isCustomExp)
  );

  const activeTopic = isAISimMode
    ? activeAISim?.title || "AI Simulation Studio"
    : activeExp.title;

  // Synthesize or extract manual data
  const aiManual = isAISimMode || isCustomExp ? synthesizeAISimManual(currentAISim) : null;
  const aim = aiManual ? aiManual.aim : activeExp.aim || activeExp.description;
  const apparatus = aiManual ? aiManual.apparatus : activeExp.apparatus || [];
  const procedure = aiManual ? aiManual.procedure : activeExp.procedure || [];
  const precautions = aiManual ? aiManual.precautions : activeExp.precautions || [];
  const vivaQuestions = aiManual ? aiManual.vivaQuestions : activeExp.vivaQuestions || [];

  return (
    <div className="w-full space-y-3.5 select-none text-left">
      {/* 1. CHERRY MA'AM'S SOCRATIC OBSERVATION CARD */}
      <CherrySimObservationCard
        observation={observationData}
        activeTopic={activeTopic}
        activeParams={params}
      />

      {/* 2. THREE PRACTICAL SUB-TABS SELECTOR */}
      <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-xs space-y-3.5">
        <div className="flex items-center gap-1.5 p-1 bg-slate-50 rounded-xl border border-slate-200/80 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab("log")}
            className={`flex-1 min-w-[100px] py-1.5 px-3 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-95 ${
              activeTab === "log"
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 font-semibold"
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Observation Log ({logRecords.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("manual")}
            className={`flex-1 min-w-[100px] py-1.5 px-3 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-95 ${
              activeTab === "manual"
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 font-semibold"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Lab Manual</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("viva")}
            className={`flex-1 min-w-[100px] py-1.5 px-3 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-95 ${
              activeTab === "viva"
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 font-semibold"
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Viva-Voce</span>
          </button>
        </div>

        {/* TAB 1: LOG RECORDS */}
        {activeTab === "log" && (
          <LabObservationLogSection
            logRecords={logRecords}
            onClearLogs={onClearLogs}
          />
        )}

        {/* TAB 2: LAB MANUAL & PROCEDURE */}
        {activeTab === "manual" && (
          <LabManualSection
            aim={aim}
            apparatus={apparatus}
            procedure={procedure}
            precautions={precautions}
          />
        )}

        {/* TAB 3: VIVA-VOCE ACCORDION */}
        {activeTab === "viva" && (
          <LabVivaSection vivaQuestions={vivaQuestions} />
        )}
      </div>
    </div>
  );
};

export default LabBottomPracticalTabs;
