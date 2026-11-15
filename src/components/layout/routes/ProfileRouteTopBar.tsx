/**
 * ProfileRouteTopBar.tsx
 * Ultra-Lean Modular Header for the Student Hub & Cognitive Analytics.
 * Enforces strict < 120 LOC and Single Source of Truth for Navigation.
 */
import React from "react";
import { User, Home, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { HubSectionMode } from "../../account/hub/MyHubLandingView";
import { ANALYTICS_SUITE_TABS } from "../../account/accountTypes";

interface ProfileRouteTopBarProps {
  viewMode: "hub" | HubSectionMode;
  studentGrade: string;
  activeAnalyticsModule: string | null;
  onBackToHub: () => void;
  onBackToDesk: () => void;
  onSelectAnalyticsModule: (moduleId: string | null) => void;
}

export const ProfileRouteTopBar: React.FC<ProfileRouteTopBarProps> = ({
  viewMode,
  studentGrade,
  activeAnalyticsModule,
  onBackToHub,
  onBackToDesk,
  onSelectAnalyticsModule,
}) => {
  // 1. Hub Landing View Header (Left Corner Page Title Aligned with Other Pages)
  if (viewMode === "hub") {
    return (
      <div className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 flex items-center justify-between bg-white border-b border-slate-200/80 shrink-0 shadow-2xs z-20">
        {/* Left Corner: Avatar + Page Name "My Hub" + Grade Badge */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/90 text-[#796AEF] flex items-center justify-center shadow-xs shrink-0">
            <User className="w-4.5 h-4.5 text-[#796AEF]" />
          </div>

          <div className="flex items-center gap-2 min-w-0">
            <h3 className="text-sm sm:text-base font-sans font-black tracking-wide uppercase text-slate-900 truncate">
              My Hub
            </h3>
            <span className="text-[11px] font-sans font-bold bg-[#796AEF]/10 text-[#796AEF] px-2.5 py-0.5 rounded-full border border-[#796AEF]/20 shrink-0">
              {studentGrade}
            </span>
          </div>
        </div>

        {/* Right Corner: Rounded Squircle Home Button */}
        <button
          type="button"
          onClick={onBackToDesk}
          className="w-10 h-10 rounded-2xl bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-700 flex items-center justify-center cursor-pointer active:scale-95 transition-all shadow-xs shrink-0"
          title="Back to Study Desk"
          aria-label="Back to Study Desk"
        >
          <Home className="w-4.5 h-4.5 text-[#796AEF]" />
        </button>
      </div>
    );
  }

  // 2. Dedicated Single Header for Active Cognitive Analytics Module (1 of 7)
  if (viewMode === "stats" && activeAnalyticsModule !== null) {
    const currentIdx = Math.max(0, ANALYTICS_SUITE_TABS.findIndex((t) => t.id === activeAnalyticsModule));
    const activeTab = ANALYTICS_SUITE_TABS[currentIdx] || ANALYTICS_SUITE_TABS[0];

    const handlePrev = () => {
      const prevIdx = (currentIdx - 1 + ANALYTICS_SUITE_TABS.length) % ANALYTICS_SUITE_TABS.length;
      onSelectAnalyticsModule(ANALYTICS_SUITE_TABS[prevIdx].id);
    };

    const handleNext = () => {
      const nextIdx = (currentIdx + 1) % ANALYTICS_SUITE_TABS.length;
      onSelectAnalyticsModule(ANALYTICS_SUITE_TABS[nextIdx].id);
    };

    return (
      <div className="w-full h-[52px] min-h-[52px] max-h-[52px] px-3.5 sm:px-5 flex items-center justify-between bg-white border-b border-slate-200/80 shrink-0 shadow-2xs z-20">
        {/* Single Back Button to 7-Cards Menu Deck */}
        <button
          type="button"
          onClick={() => onSelectAnalyticsModule(null)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 hover:text-slate-900 rounded-xl cursor-pointer active:scale-95 transition-all text-xs font-bold shadow-2xs shrink-0 min-h-[38px]"
          title="Return to 7-Cards Menu Deck"
          aria-label="Return to 7-Cards Menu Deck"
        >
          <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
          <span>7 Tools</span>
        </button>

        {/* Center: Module Number & Active Name */}
        <div className="flex items-center gap-1.5 min-w-0 flex-1 justify-center px-1">
          <span className="w-5 h-5 rounded-md bg-[#796AEF] text-white flex items-center justify-center text-[10.5px] font-mono font-bold shrink-0 shadow-2xs">
            {activeTab.num}
          </span>
          <h3 className="text-xs sm:text-sm font-sans font-extrabold text-slate-900 truncate">
            {activeTab.label}
          </h3>
        </div>

        {/* Right: Quick Stepper [< 1/7 >] integrated directly into Top Bar */}
        <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-xl p-0.5 shadow-2xs shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white text-slate-600 hover:text-[#796AEF] transition-all cursor-pointer active:scale-90"
            title="Previous Module"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-[10px] font-mono font-bold text-slate-700 px-1 select-none">
            {activeTab.num}/7
          </span>
          <button
            type="button"
            onClick={handleNext}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white text-slate-600 hover:text-[#796AEF] transition-all cursor-pointer active:scale-90"
            title="Next Module"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  // 3. Standard Hub Sub-Page Header (7-Cards Deck, Profile, Planner, Counselor, Books)
  return (
    <div className="w-full max-w-full overflow-hidden h-[52px] min-h-[52px] max-h-[52px] px-3 sm:px-5 flex items-center justify-between bg-white border-b border-slate-200/80 shrink-0 shadow-2xs z-20">
      <button
        type="button"
        onClick={onBackToHub}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 hover:text-slate-900 rounded-xl cursor-pointer active:scale-95 transition-all text-xs font-bold shadow-2xs shrink-0 min-h-[38px]"
        title="Return to My Hub"
      >
        <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
        <span>Back to Hub</span>
      </button>

      <div className="flex items-center gap-1.5 min-w-0">
        <h3 className="text-xs sm:text-sm font-sans font-extrabold text-slate-900 truncate">
          {viewMode === "profile" && "Student Profile"}
          {viewMode === "planner" && "7-Day Study Plan"}
          {viewMode === "counselor" && "Kiara AI Counselor"}
          {viewMode === "stats" && "Cognitive Analytics"}
          {viewMode === "books" && "Books & Notes"}
        </h3>
        {viewMode === "planner" && (
          <span className="text-[9.5px] font-mono font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200/80 shrink-0">
            Adaptive
          </span>
        )}
        {viewMode === "counselor" && (
          <span className="text-[9.5px] font-mono font-bold bg-violet-50 text-violet-700 px-2 py-0.5 rounded-full border border-violet-200/80 shrink-0">
            Voice & Chat
          </span>
        )}
        {viewMode === "stats" && (
          <span className="text-[9.5px] font-mono font-bold bg-[#796AEF]/10 text-[#796AEF] px-2 py-0.5 rounded-full border border-[#796AEF]/20 shrink-0">
            Radar
          </span>
        )}
        {viewMode === "books" && (
          <span className="text-[9.5px] font-mono font-bold bg-sky-50 text-sky-700 px-2 py-0.5 rounded-full border border-sky-200/80 shrink-0">
            Library
          </span>
        )}
        {viewMode === "profile" && (
          <span className="text-[9.5px] font-mono font-bold bg-[#796AEF]/10 text-[#796AEF] px-2 py-0.5 rounded-full border border-[#796AEF]/20 shrink-0">
            Settings
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onBackToDesk}
        className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-700 rounded-full cursor-pointer active:scale-95 transition-all text-[11px] font-bold shadow-2xs shrink-0"
        title="Back to Study Desk"
      >
        <Home className="w-3.5 h-3.5 text-[#796AEF]" />
        <span className="hidden xs:inline text-[10.5px]">Desk</span>
      </button>
    </div>
  );
};
