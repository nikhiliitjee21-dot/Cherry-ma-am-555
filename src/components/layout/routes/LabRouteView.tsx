/**
 * LabRouteView.tsx
 * Ultra-Lean Orchestrator for the STEM Virtual Lab.
 * Manages Hub Command Center vs Dedicated Fresh Sub-Mode Pages.
 * Mobile-first native UI, strict < 150 LOC.
 */
import React, { useState } from "react";
import { FlaskConical, Home, ArrowLeft, Sparkles, Calculator, Atom } from "lucide-react";
import { VirtualLabStudio } from "../../VirtualLabStudio";
import { LabHubLandingView } from "../../virtual-lab/hub/LabHubLandingView";
import { LabMode } from "../../virtual-lab/hub/labHubTypes";

export interface LabRouteViewProps {
  studentGrade?: string;
  studentSubject?: string;
  mediumOfLearning?: string;
  onOpenClassroomWithTopic: (topicTitle: string, experimentDetails?: any) => void;
  onNavigateHome: () => void;
  addToast?: (msg: string, type: "info" | "success" | "error") => void;
}

export const LabRouteView: React.FC<LabRouteViewProps> = ({
  studentGrade = "Class 10",
  studentSubject = "Science",
  mediumOfLearning = "hinglish",
  onOpenClassroomWithTopic,
  onNavigateHome,
  addToast,
}) => {
  const [viewMode, setViewMode] = useState<LabMode>("hub");

  const handleBackToHub = () => {
    setViewMode("hub");
  };

  return (
    <div className="flex-1 flex flex-col w-full h-full min-h-0 bg-[#F6F7FB] relative overflow-hidden select-none">
      {/* 56px Native Header: Hub has STEM Lab brand; subpages have dedicated mode headers with Back to Hub */}
      <div className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 flex items-center justify-between bg-white border-b border-slate-200/80 shrink-0 shadow-2xs z-20">
        {viewMode === "hub" ? (
          <>
            {/* Left Corner: Squircle Flask Icon + Page Name "STEM LAB" + 60 FPS Badge */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/90 text-[#796AEF] flex items-center justify-center shadow-xs shrink-0">
                <FlaskConical className="w-4.5 h-4.5 text-[#796AEF]" />
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <h3 className="text-sm sm:text-base font-sans font-black tracking-wide uppercase text-slate-900 truncate">
                  STEM Lab
                </h3>
                <span className="text-[10.5px] font-mono font-bold bg-emerald-50 text-emerald-600 px-2.5 py-0.5 rounded-full border border-emerald-200/80 shrink-0">
                  60 FPS
                </span>
              </div>
            </div>

            {/* Right Corner: Rounded Squircle Home Button */}
            <button
              type="button"
              onClick={onNavigateHome}
              className="w-10 h-10 rounded-2xl bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-700 flex items-center justify-center cursor-pointer active:scale-95 transition-all shadow-xs shrink-0"
              title="Back to Study Desk"
              aria-label="Back to Study Desk"
            >
              <Home className="w-4.5 h-4.5 text-[#796AEF]" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handleBackToHub}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 hover:text-slate-900 rounded-xl cursor-pointer active:scale-95 transition-all text-xs font-bold shadow-2xs shrink-0 min-h-[38px]"
              title="Return to STEM Hub"
            >
              <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
              <span>Back to Hub</span>
            </button>

            <div className="flex items-center gap-1.5 min-w-0">
              <h3 className="text-xs sm:text-sm font-sans font-extrabold text-slate-900 truncate">
                {viewMode === "ready" && "Ready Experiments"}
                {viewMode === "custom_ai" && "AI Sim Studio"}
                {viewMode === "visualiser" && "AI Visualiser"}
              </h3>
              {viewMode === "ready" && (
                <span className="text-[9.5px] font-mono font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200/80 shrink-0">
                  🧪 Curated
                </span>
              )}
              {viewMode === "custom_ai" && (
                <span className="text-[9.5px] font-mono font-bold bg-[#796AEF]/10 text-[#796AEF] px-2 py-0.5 rounded-full border border-[#796AEF]/20 shrink-0">
                  ⚡ AI Generator
                </span>
              )}
              {viewMode === "visualiser" && (
                <span className="text-[9.5px] font-mono font-bold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200/80 shrink-0">
                  📐 NCERT / JEE
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-700 rounded-full cursor-pointer active:scale-95 transition-all text-[11px] font-bold shadow-2xs shrink-0"
              title="Back to Study Desk"
            >
              <Home className="w-3.5 h-3.5 text-[#796AEF]" />
              <span className="hidden xs:inline text-[10.5px]">Desk</span>
            </button>
          </>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F6F7FB] p-3 xs:p-4 pb-36 sm:pb-28 md:pb-8 overscroll-contain">
        <div className="max-w-md mx-auto w-full">
          {viewMode === "hub" ? (
            <LabHubLandingView
              onSelectMode={(mode) => setViewMode(mode)}
              studentGrade={studentGrade}
              studentSubject={studentSubject}
            />
          ) : (
            <VirtualLabStudio
              studentGrade={studentGrade}
              studentSubject={studentSubject}
              mediumOfLearning={mediumOfLearning}
              onOpenClassroomWithTopic={onOpenClassroomWithTopic}
              initialMode={viewMode}
              onBackToHub={handleBackToHub}
              hideHeader={true}
              openVisualiserDirectly={viewMode === "visualiser"}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default LabRouteView;
