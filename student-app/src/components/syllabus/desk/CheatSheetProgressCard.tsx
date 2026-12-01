import React from "react";
import { Sparkles, Brain, Sigma, AlertTriangle, CheckCircle2 } from "lucide-react";
import { DistillationStep } from "../../../hooks/useVisualCheatSheet";

interface CheatSheetProgressCardProps {
  step: DistillationStep;
  topic: string;
}

const STEP_DETAILS: Record<DistillationStep, { title: string; subtitle: string; icon: any; percent: number }> = {
  idle: {
    title: "Preparing...",
    subtitle: "Setting up study material",
    icon: Sparkles,
    percent: 10,
  },
  analyzing: {
    title: "Analyzing concepts...",
    subtitle: "Extracting key topics and principles",
    icon: Brain,
    percent: 35,
  },
  latex_synthesis: {
    title: "Formulating key rules...",
    subtitle: "Extracting governing equations & definitions",
    icon: Sigma,
    percent: 65,
  },
  traps_mnemonics: {
    title: "Organizing exam tips...",
    subtitle: "Reviewing common pitfalls & memory cues",
    icon: AlertTriangle,
    percent: 85,
  },
  finalizing: {
    title: "Finalizing cheat sheet...",
    subtitle: "Assembling your 1-page visual revision",
    icon: CheckCircle2,
    percent: 98,
  },
};

export const CheatSheetProgressCard: React.FC<CheatSheetProgressCardProps> = ({ step, topic }) => {
  const current = STEP_DETAILS[step] || STEP_DETAILS.analyzing;
  const Icon = current.icon;

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-xs text-left space-y-3.5 animate-pulse-subtle">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#796AEF] shrink-0">
            <Icon className="w-4 h-4 animate-spin-slow" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              {topic ? `Synthesizing "${topic}"` : "Distilling Study Notes..."}
            </h4>
            <p className="text-[11px] text-slate-500 truncate">
              {current.subtitle}
            </p>
          </div>
        </div>
        <span className="text-xs font-mono font-bold text-[#796AEF] shrink-0">
          {current.percent}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-[#796AEF] h-1.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${current.percent}%` }}
        />
      </div>

      {/* Step Checklist */}
      <div className="grid grid-cols-3 gap-2 pt-0.5 text-[10px] font-medium text-slate-500">
        <div className={`flex items-center gap-1 ${step !== "idle" ? "text-indigo-600 font-bold" : ""}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          <span>Core Concepts</span>
        </div>
        <div className={`flex items-center gap-1 ${step === "latex_synthesis" || step === "traps_mnemonics" || step === "finalizing" ? "text-indigo-600 font-bold" : ""}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          <span>Formulas</span>
        </div>
        <div className={`flex items-center gap-1 ${step === "traps_mnemonics" || step === "finalizing" ? "text-indigo-600 font-bold" : ""}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          <span>Exam Traps</span>
        </div>
      </div>
    </div>
  );
};
