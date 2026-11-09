import React, { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, Compass, Lightbulb, Footprints, Trophy } from "lucide-react";
import { ChatMessage } from "./types";

interface SocraticHintLadderProps {
  messages: ChatMessage[];
}

export const SocraticHintLadder: React.FC<SocraticHintLadderProps> = ({ messages }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Compute active phase dynamically from conversation text
  const computeActivePhase = (): number => {
    if (!messages || messages.length <= 1) return 1;

    const allText = messages.map((m) => m.text.toLowerCase()).join(" ");

    // Check Phase 4 (Final answer solved)
    if (
      allText.includes("boxed{") ||
      allText.includes("congratulat") ||
      allText.includes("badhai") ||
      allText.includes("shabash") ||
      allText.includes("solved") ||
      allText.includes("final answer")
    ) {
      return 4;
    }

    // Check Phase 3 (Step-by-step guidance ongoing)
    if (
      allText.includes("step 2") ||
      allText.includes("step 3") ||
      allText.includes("calculation") ||
      allText.includes("values put") ||
      allText.includes("retry")
    ) {
      return 3;
    }

    // Check Phase 2 (Formula hint given / student attempting)
    if (
      allText.includes("step 1") ||
      allText.includes("formula") ||
      allText.includes("core concept") ||
      allText.includes("खुद से हल") ||
      allText.includes("प्रयास करें")
    ) {
      return 2;
    }

    return 1;
  };

  const currentPhase = computeActivePhase();

  const stages = [
    { num: 1, label: "Deconstruct", sub: "Given & To Find", icon: Compass },
    { num: 2, label: "Formula", sub: "Core Concept", icon: Lightbulb },
    { num: 3, label: "Scaffold", sub: "Step-by-Step", icon: Footprints },
    { num: 4, label: "Mastery", sub: "Exam Pro-Tips", icon: Trophy },
  ];

  return (
    <div className="bg-white/95 backdrop-blur-xs border-b border-slate-200/90 px-3 py-1.5 shadow-2xs shrink-0 select-none">
      <div className="flex items-center justify-between gap-2 max-w-4xl mx-auto">
        {/* Stages Strip */}
        <div className="flex-1 flex items-center justify-between gap-1 overflow-x-auto no-scrollbar py-0.5">
          {stages.map((stage, idx) => {
            const isCompleted = currentPhase > stage.num;
            const isActive = currentPhase === stage.num;
            const Icon = stage.icon;

            return (
              <React.Fragment key={stage.num}>
                <div
                  className={`flex items-center gap-1.5 px-2 py-1 rounded-xl transition-all ${
                    isActive
                      ? "bg-indigo-50 border border-indigo-200 text-[#796AEF] shadow-2xs"
                      : isCompleted
                      ? "text-emerald-700 bg-emerald-50/60"
                      : "text-slate-400 opacity-60"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold font-mono shrink-0 ${
                      isActive
                        ? "bg-[#796AEF] text-white shadow-xs animate-pulse"
                        : isCompleted
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : stage.num}
                  </div>
                  <div className="text-left hidden sm:block">
                    <span className="text-[11px] font-bold block leading-tight">
                      {stage.label}
                    </span>
                    {!isCollapsed && (
                      <span className="text-[9px] text-slate-500 font-sans block leading-none">
                        {stage.sub}
                      </span>
                    )}
                  </div>
                </div>

                {idx < stages.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 min-w-[8px] max-w-[32px] rounded-full ${
                      currentPhase > stage.num ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Phase Badge */}
        <div className="shrink-0 flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
          <span>Phase {currentPhase}/4</span>
        </div>
      </div>
    </div>
  );
};
