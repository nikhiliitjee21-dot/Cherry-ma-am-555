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
    <div className="bg-slate-50/95 backdrop-blur-xs border-b border-slate-200/70 px-3 py-1 shadow-2xs shrink-0 select-none">
      <div className="flex items-center justify-between gap-2 max-w-4xl mx-auto">
        {/* Stages Strip */}
        <div className="flex-1 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5">
          {stages.map((stage, idx) => {
            const isCompleted = currentPhase > stage.num;
            const isActive = currentPhase === stage.num;

            return (
              <React.Fragment key={stage.num}>
                <div
                  className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md transition-all shrink-0 text-[10.5px] ${
                    isActive
                      ? "bg-indigo-100/80 text-indigo-900 font-bold border border-indigo-200/90 shadow-2xs"
                      : isCompleted
                      ? "text-emerald-700 font-semibold"
                      : "text-slate-400 opacity-60"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : isActive ? (
                    <span className="w-2 h-2 rounded-full bg-[#796AEF] animate-pulse shrink-0" />
                  ) : (
                    <span className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 text-[9px] font-mono font-bold flex items-center justify-center shrink-0">
                      {stage.num}
                    </span>
                  )}
                  <span>{stage.label}</span>
                </div>

                {idx < stages.length - 1 && (
                  <div
                    className={`h-0.5 w-3 sm:w-5 rounded-full shrink-0 ${
                      currentPhase > stage.num ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Phase Badge */}
        <div className="shrink-0 flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200/80 text-slate-600 shadow-2xs">
          <span>{currentPhase}/4</span>
        </div>
      </div>
    </div>
  );
};
