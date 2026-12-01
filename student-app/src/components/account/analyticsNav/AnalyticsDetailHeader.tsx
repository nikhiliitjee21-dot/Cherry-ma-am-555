/**
 * AnalyticsDetailHeader.tsx
 * Clean top bar for the fresh dedicated module detail page.
 * Includes [← Back to Analytics Hub] button, Module title, and [< 1/7 >] stepper.
 */
import React from "react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { ANALYTICS_SUITE_TABS } from "../accountTypes";

interface AnalyticsDetailHeaderProps {
  currentTab: string;
  onSelectTab: (tabId: string) => void;
  onBackToHubMenu: () => void;
  isEnglish: boolean;
}

export const AnalyticsDetailHeader: React.FC<AnalyticsDetailHeaderProps> = ({
  currentTab,
  onSelectTab,
  onBackToHubMenu,
  isEnglish,
}) => {
  const currentIndex = Math.max(
    0,
    ANALYTICS_SUITE_TABS.findIndex((t) => t.id === currentTab)
  );
  const activeTabConfig =
    ANALYTICS_SUITE_TABS[currentIndex] || ANALYTICS_SUITE_TABS[0];
  const ActiveIcon = activeTabConfig.icon;

  const handlePrev = () => {
    const prevIdx =
      (currentIndex - 1 + ANALYTICS_SUITE_TABS.length) %
      ANALYTICS_SUITE_TABS.length;
    onSelectTab(ANALYTICS_SUITE_TABS[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % ANALYTICS_SUITE_TABS.length;
    onSelectTab(ANALYTICS_SUITE_TABS[nextIdx].id);
  };

  return (
    <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/80 p-2.5 sm:p-3.5 shadow-xs flex items-center justify-between gap-2 text-left transition-all">
      {/* 1. Back to 7-Card Hub Button */}
      <button
        type="button"
        onClick={onBackToHubMenu}
        className="min-h-[44px] px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-[#796AEF]/10 hover:border-[#796AEF]/30 active:bg-[#796AEF]/20 text-slate-700 hover:text-[#796AEF] font-sans text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border border-slate-200/80 shrink-0 shadow-2xs"
        title="Return to 7-Cards Analytics Hub"
        aria-label="Back to 7-Cards Analytics Hub"
      >
        <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
        <span className="hidden xs:inline">
          {isEnglish ? "All 7 Tools" : "सभी 7 टूल्स"}
        </span>
      </button>

      {/* 2. Active Module Title & Number (e.g. Module 1 of 7 · Macro Overview) */}
      <div className="flex items-center gap-2 min-w-0 flex-1 justify-center px-1">
        <span className="w-6 h-6 rounded-lg bg-[#796AEF] text-white flex items-center justify-center text-xs font-mono font-bold shrink-0 shadow-2xs">
          {activeTabConfig.num}
        </span>
        <div className="min-w-0 text-left">
          <div className="flex items-center gap-1 text-[10px] font-bold text-[#796AEF] font-mono leading-none">
            <span>Module {activeTabConfig.num} of 7</span>
            <span className="text-slate-300 hidden sm:inline">·</span>
            <span className="text-slate-400 font-sans font-medium truncate hidden sm:inline">
              {isEnglish ? activeTabConfig.subtitleEn || activeTabConfig.subtitle : activeTabConfig.subtitle}
            </span>
          </div>
          <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-sans truncate mt-0.5">
            {activeTabConfig.label}
          </h4>
        </div>
      </div>

      {/* 3. Stepper Buttons [< 1/7 >] with comfortable touch hitboxes */}
      <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-xl p-0.5 shadow-2xs shrink-0">
        <button
          type="button"
          onClick={handlePrev}
          className="min-h-[40px] min-w-[36px] rounded-lg hover:bg-white active:bg-slate-200/80 text-slate-600 hover:text-[#796AEF] flex items-center justify-center transition-colors cursor-pointer"
          title="Previous Tool"
          aria-label="Previous analytical tool"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-[11px] font-mono font-bold text-slate-600 px-1.5 select-none">
          {currentIndex + 1}/7
        </span>
        <button
          type="button"
          onClick={handleNext}
          className="min-h-[40px] min-w-[36px] rounded-lg hover:bg-white active:bg-slate-200/80 text-slate-600 hover:text-[#796AEF] flex items-center justify-center transition-colors cursor-pointer"
          title="Next Tool"
          aria-label="Next analytical tool"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
