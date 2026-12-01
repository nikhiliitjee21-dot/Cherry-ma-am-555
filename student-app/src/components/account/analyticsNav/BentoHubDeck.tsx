/**
 * BentoHubDeck.tsx
 * Layout 3: Compact 7-Module Bento Hub Deck (Collapsible Grid)
 * Settles all 7 analytical tools into a neat, 2-row structured card with #796AEF active highlight
 * and instant Next/Prev module steppers.
 */
import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";
import { ANALYTICS_SUITE_TABS } from "../accountTypes";

interface BentoHubDeckProps {
  currentTab: string;
  onSelectTab: (tabId: string) => void;
  isEnglish: boolean;
}

export const BentoHubDeck: React.FC<BentoHubDeckProps> = ({
  currentTab,
  onSelectTab,
  isEnglish,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const currentIndex = Math.max(
    0,
    ANALYTICS_SUITE_TABS.findIndex((t) => t.id === currentTab)
  );
  const activeTabConfig = ANALYTICS_SUITE_TABS[currentIndex] || ANALYTICS_SUITE_TABS[0];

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
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden text-left transition-all">
      {/* Deck Header Bar */}
      <div className="p-3 sm:p-4 border-b border-slate-100 flex items-center justify-between gap-2.5 bg-slate-50/50">
        <div className="space-y-0.5 min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#796AEF] shrink-0" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 font-sans">
              Analytics Hub Deck
            </h3>
            <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
              · 7 Structured Modules
            </span>
          </div>

          {/* Active View Indicator */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <span className="font-semibold text-[#796AEF]">
              Module {activeTabConfig.num} of 7:
            </span>
            <span className="truncate text-slate-800 font-bold">
              {activeTabConfig.label}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-400 truncate text-[11px]">
              {isEnglish
                ? activeTabConfig.subtitleEn || activeTabConfig.subtitle
                : activeTabConfig.subtitle}
            </span>
          </div>
        </div>

        {/* Stepper Controls & Collapsible Button (44px touch targets) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Quick Prev / Next Module Stepper */}
          <div className="flex items-center bg-white border border-slate-200/90 rounded-xl p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={handlePrev}
              className="w-8 h-8 rounded-lg hover:bg-slate-100 active:bg-slate-200/80 text-slate-600 hover:text-[#796AEF] flex items-center justify-center transition-colors cursor-pointer"
              title="Previous Module"
              aria-label="Previous analytical module"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono font-bold text-slate-500 px-1 select-none">
              {currentIndex + 1}/7
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="w-8 h-8 rounded-lg hover:bg-slate-100 active:bg-slate-200/80 text-slate-600 hover:text-[#796AEF] flex items-center justify-center transition-colors cursor-pointer"
              title="Next Module"
              aria-label="Next analytical module"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Toggle Deck View Button */}
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white hover:bg-[#796AEF]/10 hover:border-[#796AEF]/30 active:bg-[#796AEF]/20 border border-slate-200/90 text-slate-700 hover:text-[#796AEF] font-sans text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
            aria-expanded={isExpanded}
            aria-label={isExpanded ? "Collapse 7-Module Deck" : "Expand 7-Module Deck"}
          >
            <Layers className="w-3.5 h-3.5 text-[#796AEF]" />
            <span className="hidden xs:inline">
              {isExpanded ? "Collapse" : "Grid"}
            </span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsed State: Single Compact Interactive Bar */}
      {!isExpanded && (
        <div
          onClick={() => setIsExpanded(true)}
          className="p-3 flex items-center justify-between gap-3 cursor-pointer bg-white hover:bg-[#796AEF]/5 transition-colors"
          title="Click to expand full 7-module deck"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-[#796AEF] text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs">
              {activeTabConfig.num}
            </span>
            <div className="min-w-0">
              <span className="text-xs sm:text-sm font-bold text-slate-900 block truncate">
                {activeTabConfig.label}
              </span>
              <p className="text-[11px] text-slate-500 truncate">
                {isEnglish ? activeTabConfig.descEn || activeTabConfig.desc : activeTabConfig.desc}
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-[#796AEF] shrink-0 hover:underline">
            Open 7 Views ▾
          </span>
        </div>
      )}

      {/* Expanded State: 2-Row Structured Bento Grid (Zero Horizontal Scrolling) */}
      {isExpanded && (
        <div className="p-3 sm:p-3.5 space-y-2 animate-fade-in">
          {/* Structured Grid: 2 columns on mobile, 4 columns on sm/md screens */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {ANALYTICS_SUITE_TABS.map((tab, idx) => {
              const isActive = currentTab === tab.id;
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`min-h-[58px] p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer select-none ${
                    isActive
                      ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs ring-1 ring-[#796AEF]/30"
                      : "bg-white hover:bg-[#796AEF]/[0.02] hover:border-[#796AEF]/40 text-slate-700 hover:text-slate-900 border-slate-200/80"
                  } ${idx === 6 ? "col-span-2 sm:col-span-2 md:col-span-1" : ""}`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono font-bold shrink-0 ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF]"
                      }`}
                    >
                      {tab.num}
                    </span>
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? "text-white" : "text-[#796AEF]"
                      }`}
                    />
                  </div>

                  <div className="mt-1.5 leading-tight">
                    <span
                      className={`text-xs block font-bold truncate ${
                        isActive ? "text-white" : "text-slate-800"
                      }`}
                    >
                      {tab.label}
                    </span>
                    <span
                      className={`text-[9.5px] block truncate mt-0.5 ${
                        isActive ? "text-indigo-100" : "text-slate-400"
                      }`}
                    >
                      {isEnglish
                        ? tab.subtitleEn || tab.subtitle
                        : tab.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 1-Line Quiet Subtitle Explainer */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium px-1">
            <p className="truncate">
              {isEnglish
                ? activeTabConfig.descEn || activeTabConfig.desc
                : activeTabConfig.desc}
            </p>
            <span className="text-[10px] text-slate-400 shrink-0 ml-2 hidden sm:inline">
              1-Tap Switch or Use &lt; &gt; Stepper
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
