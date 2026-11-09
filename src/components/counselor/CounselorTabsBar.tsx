import React from "react";
import { MessageSquare, Calendar, Lightbulb, Heart } from "lucide-react";

export type CounselorTabType = "chat" | "routine" | "mnemonics" | "mindset";

export interface CounselorTabsBarProps {
  activeQuickTab: CounselorTabType;
  setActiveQuickTab: (tab: CounselorTabType) => void;
}

const TABS: Array<{ id: CounselorTabType; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "chat", label: "Counseling & Chat", icon: MessageSquare },
  { id: "routine", label: "Smart Routine & Pomodoro", icon: Calendar },
  { id: "mnemonics", label: "Mnemonic Studio ✨", icon: Lightbulb },
  { id: "mindset", label: "Exam Anxiety Shield", icon: Heart },
];

export const CounselorTabsBar: React.FC<CounselorTabsBarProps> = ({
  activeQuickTab,
  setActiveQuickTab,
}) => {
  return (
    <div className="bg-white border-b border-slate-200/90 px-3 sm:px-6 py-1.5 flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto no-scrollbar shrink-0 z-20 text-left shadow-2xs">
      <div className="max-w-4xl w-full mx-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {TABS.map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeQuickTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveQuickTab(tab.id)}
              className={`py-1.5 px-3 text-[10.5px] sm:text-[11px] font-sans font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-95 ${
                isActive
                  ? "bg-[#EEF2FF] text-[#796AEF] shadow-2xs border border-indigo-200"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200/80"
              }`}
            >
              <IconComp className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
