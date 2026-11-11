/**
 * MyHubLandingView.tsx
 * Ultra-clean Command Center for "My Hub" tab matching the Battle Arena & STEM Lab aesthetic.
 * Cohesive Bento Card architecture with distinct workspaces, dynamic badges & zero pre-opened panels.
 * Mobile-First native ergonomics, strict < 240 LOC.
 */
import React from "react";
import {
  User,
  Calendar,
  BarChart3,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { KiaraHeroCard } from "./KiaraHeroCard";

export type HubSectionMode = "profile" | "planner" | "counselor" | "stats" | "books";

export interface MyHubLandingViewProps {
  studentName?: string;
  grade?: string;
  subject?: string;
  board?: string;
  onSelectMode: (mode: HubSectionMode) => void;
  totalSnapshots?: number;
  totalSessions?: number;
}

interface BentoCardItem {
  id: HubSectionMode;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBg: string;
  btnBg: string;
  hoverBorder: string;
  hoverTitle: string;
}

export const MyHubLandingView: React.FC<MyHubLandingViewProps> = ({
  studentName = "Student",
  grade = "Class 10",
  board = "CBSE",
  onSelectMode,
  totalSnapshots = 0,
  totalSessions = 0,
}) => {
  // Sanitize board name to prevent duplicate "Board Board"
  const cleanBoardName = React.useMemo(() => {
    const raw = (board || "CBSE").replace(/\bboard\b/gi, "").trim();
    return raw ? `${raw} Board` : "CBSE Board";
  }, [board]);

  // 4 Secondary Workspaces in the exact order of the mockup (2x2 Grid)
  const bentoGridCards: BentoCardItem[] = [
    {
      id: "planner",
      title: "7–Day AI Study Plan",
      subtitle: "Smart Timetable · Daily Goals",
      icon: <Calendar className="w-5 h-5 text-emerald-600" />,
      iconBg: "bg-emerald-50 border-emerald-100/90",
      btnBg: "bg-[#067A5B] hover:bg-[#056E52]",
      hoverBorder: "hover:border-emerald-300",
      hoverTitle: "group-hover:text-emerald-700",
    },
    {
      id: "stats",
      title: "Learning Analytics",
      subtitle: "Cognitive Radar · Topic Mastery",
      icon: <BarChart3 className="w-5 h-5 text-amber-700" />,
      iconBg: "bg-amber-50 border-amber-100/90",
      btnBg: "bg-[#B45309] hover:bg-[#9A3412]",
      hoverBorder: "hover:border-amber-300",
      hoverTitle: "group-hover:text-amber-800",
    },
    {
      id: "books",
      title: "Books & Notes Library",
      subtitle: totalSnapshots > 0 ? `${totalSnapshots} Screenshots · Podcasts` : "Blackboard Screenshots · Audio Podcasts",
      icon: <BookOpen className="w-5 h-5 text-sky-600" />,
      iconBg: "bg-sky-50 border-sky-100/90",
      btnBg: "bg-[#0369A1] hover:bg-[#0284C7]",
      hoverBorder: "hover:border-sky-300",
      hoverTitle: "group-hover:text-sky-700",
    },
    {
      id: "profile",
      title: "Profile & Settings",
      subtitle: "Academic Credentials · API Key",
      icon: <User className="w-5 h-5 text-[#5540E8]" />,
      iconBg: "bg-indigo-50 border-indigo-100/90",
      btnBg: "bg-[#4F3BE0] hover:bg-[#432FD0]",
      hoverBorder: "hover:border-indigo-300",
      hoverTitle: "group-hover:text-[#4F3BE0]",
    },
  ];

  return (
    <div className="space-y-3.5 py-1 animate-fade-in text-left select-none max-w-md mx-auto">
      {/* 1. Workspace Section Header */}
      <div className="px-1 flex items-center justify-between">
        <h3 className="text-base font-black text-slate-900 tracking-tight">
          Student Workspaces
        </h3>
        <span className="text-xs font-bold text-[#5540E8] bg-[#EEF0FE] border border-indigo-100/80 px-3 py-1 rounded-full shrink-0">
          {cleanBoardName}
        </span>
      </div>

      {/* 3. Hero Bento Card: Kiara AI Counselor (VIP Top Showcase) */}
      <KiaraHeroCard onSelect={() => onSelectMode("counselor")} />

      {/* 4. 2x2 Bento Grid Workspaces (Mockup Matched) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
        {bentoGridCards.map((card) => (
          <div
            key={card.id}
            onClick={() => onSelectMode(card.id)}
            className={`group relative bg-white border border-slate-200/90 ${card.hoverBorder} rounded-3xl p-3.5 sm:p-4 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer active:scale-[0.97] min-h-[142px] sm:min-h-[152px] overflow-hidden`}
          >
            {/* Top Row: Squircle Icon + Circular Action Arrow */}
            <div className="flex items-center justify-between gap-2">
              <div
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl ${card.iconBg} border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
              >
                {card.icon}
              </div>

              <div
                className={`w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full ${card.btnBg} text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
              >
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>

            {/* Bottom Content: Bold Title + Subtitle */}
            <div className="mt-3 space-y-1">
              <h4
                className={`text-[13.5px] sm:text-[14px] font-black text-slate-900 tracking-tight leading-snug ${card.hoverTitle} transition-colors line-clamp-2`}
              >
                {card.title}
              </h4>
              <p className="text-[10.5px] sm:text-[11px] font-medium text-slate-500 leading-tight line-clamp-2">
                {card.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyHubLandingView;
