import React from "react";
import { TrendingUp, Shuffle, Target } from "lucide-react";
import { ExaminerRadarTab } from "./types";

interface ExaminerRadarNavBarProps {
  activeTab: ExaminerRadarTab;
  onTabChange: (tab: ExaminerRadarTab) => void;
  mutationsCount: number;
  twistsCount: number;
  nextGenCount: number;
}

export const ExaminerRadarNavBar: React.FC<ExaminerRadarNavBarProps> = ({
  activeTab,
  onTabChange,
  mutationsCount,
  twistsCount,
  nextGenCount,
}) => {
  const tabs = [
    {
      id: "mutations" as ExaminerRadarTab,
      label: "10-Yr Concept Mutations",
      count: mutationsCount,
      icon: TrendingUp,
      desc: "2015 → 2020 → 2026+ Evolution",
    },
    {
      id: "twists" as ExaminerRadarTab,
      label: "Examiner Twist Patterns",
      count: twistsCount,
      icon: Shuffle,
      desc: "Top 5 CBSE Question Twists",
    },
    {
      id: "next_gen" as ExaminerRadarTab,
      label: "Next-Gen Expected Questions",
      count: nextGenCount,
      icon: Target,
      desc: "10 Predicted High-Probability Problems",
    },
  ];

  return (
    <div className="flex border-b border-slate-700/80 bg-slate-900/60 px-5 pt-2 overflow-x-auto no-scrollbar gap-2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-t-xl text-xs font-semibold tracking-wide border-t-2 border-x transition-all whitespace-nowrap cursor-pointer ${
              isActive
                ? "bg-slate-800/90 text-amber-300 border-t-amber-400 border-x-slate-700/80 shadow-sm"
                : "text-slate-400 border-t-transparent border-x-transparent hover:text-slate-200 hover:bg-slate-800/40"
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive ? "text-amber-400" : "text-slate-500"}`} />
            <span>{tab.label}</span>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                isActive
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                  : "bg-slate-800 text-slate-500 border border-slate-700"
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
