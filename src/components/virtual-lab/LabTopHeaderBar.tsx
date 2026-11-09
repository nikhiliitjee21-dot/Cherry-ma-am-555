/**
 * LabTopHeaderBar.tsx
 * Ultra-clean, mobile-first header bar for STEM Virtual Lab.
 * Features: Full branding (no truncation), live 60 FPS badge, and 3-way native segmented buttons
 * [ Ready (30) | AI Sim (0) | AI Visualiser ].
 * Strict < 110 LOC.
 */
import React, { useState } from "react";
import { FlaskConical, Layers, Wand2, Sparkles } from "lucide-react";
import { LabVisualiserQuickMenu } from "./numerical/LabVisualiserQuickMenu";

export type LabMainTab = "ready" | "custom_ai";

interface LabTopHeaderBarProps {
  activeTab: LabMainTab;
  onTabChange: (tab: LabMainTab) => void;
  readyCount?: number;
  aiSimCount?: number;
  fps?: number;
  onOpenVisualiser?: () => void;
  hasActiveSolution?: boolean;
  onViewDerivation?: () => void;
  scenarioName?: string;
  isDerivationOpen?: boolean;
}

export const LabTopHeaderBar: React.FC<LabTopHeaderBarProps> = ({
  activeTab,
  onTabChange,
  readyCount = 30,
  aiSimCount = 0,
  fps = 60,
  onOpenVisualiser,
  hasActiveSolution = false,
  onViewDerivation,
  scenarioName,
  isDerivationOpen = false,
}) => {
  const [isQuickMenuOpen, setIsQuickMenuOpen] = useState(false);

  const handleClickVisualiser = () => {
    if (hasActiveSolution) {
      setIsQuickMenuOpen((prev) => !prev);
    } else {
      onOpenVisualiser?.();
    }
  };

  return (
    <div className="w-full bg-white border border-slate-200/90 rounded-2xl p-3 shadow-2xs select-none shrink-0 space-y-2.5 text-left">
      {/* Top Row: Brand Icon, Full Title & Real-Time FPS Badge */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8.5 h-8.5 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#796AEF] shadow-3xs shrink-0">
            <FlaskConical className="w-4.5 h-4.5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight leading-none">
                STEM Virtual Lab
              </h1>

              {/* Real-time Engine FPS Indicator */}
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 text-[9.5px] font-mono font-bold shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{fps} FPS</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-500 font-medium truncate mt-0.5">
              Interactive 2D Science & Physics Simulations
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Row: Native 3-Way Segmented Switcher [ Ready | AI Sim | AI Visualiser ] */}
      <div className="w-full bg-slate-100/80 p-1 rounded-xl flex items-center gap-1 border border-slate-200/70">
        {/* Tab 1: Ready Labs */}
        <button
          type="button"
          onClick={() => onTabChange("ready")}
          className={`flex-1 py-1.5 px-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 active:scale-[0.98] ${
            activeTab === "ready"
              ? "bg-white text-[#796AEF] shadow-xs border border-slate-200/60"
              : "text-slate-600 hover:text-slate-900 font-semibold"
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Ready ({readyCount})</span>
        </button>

        {/* Tab 2: AI Sim Generator */}
        <button
          type="button"
          onClick={() => onTabChange("custom_ai")}
          className={`flex-1 py-1.5 px-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 active:scale-[0.98] ${
            activeTab === "custom_ai"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 font-semibold"
          }`}
        >
          <Wand2 className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">AI Sim ({aiSimCount})</span>
        </button>

        {/* Tab 3: AI Visualiser with Dual-Action Popover when Solution is Active */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={handleClickVisualiser}
            className={`w-full py-1.5 px-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 active:scale-[0.98] ${
              hasActiveSolution
                ? "bg-amber-500/10 text-amber-700 border border-amber-300/60 hover:bg-amber-500/20"
                : "bg-indigo-50/70 text-[#796AEF] border border-indigo-200/60 hover:bg-indigo-100/80"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#796AEF]" />
            <span className="truncate">AI Visualiser</span>
            {hasActiveSolution && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            )}
          </button>

          {hasActiveSolution && (
            <LabVisualiserQuickMenu
              isOpen={isQuickMenuOpen}
              onClose={() => setIsQuickMenuOpen(false)}
              onViewDerivation={() => {
                onViewDerivation?.();
                setIsQuickMenuOpen(false);
              }}
              onSolveNewProblem={() => {
                onOpenVisualiser?.();
                setIsQuickMenuOpen(false);
              }}
              scenarioName={scenarioName}
              isDerivationOpen={isDerivationOpen}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default LabTopHeaderBar;
