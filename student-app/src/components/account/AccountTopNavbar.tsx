import React from "react";
import { Home, BarChart3, Sparkles, BookOpen, User, Calendar } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export interface AccountTopNavbarProps {
  grade?: any;
  onClose: () => void;
  activeMobileSubTab: string;
  setActiveMobileSubTab: (tab: any) => void;
  activeDesktopTab: string;
  setActiveDesktopTab: (tab: any) => void;
  isKiaraFullScreenOpen: boolean;
  setIsKiaraFullScreenOpen: (open: boolean) => void;
  t: any;
  mobileKiaraLabel: string;
  mobileAnalyticsLabel: string;
  mobileBooksLabel: string;
}

export const AccountTopNavbar: React.FC<AccountTopNavbarProps> = ({
  grade,
  onClose,
  activeMobileSubTab,
  setActiveMobileSubTab,
  activeDesktopTab,
  setActiveDesktopTab,
  isKiaraFullScreenOpen,
  setIsKiaraFullScreenOpen,
  t,
  mobileKiaraLabel,
  mobileAnalyticsLabel,
  mobileBooksLabel,
}) => {
  const { language, t: translate } = useLanguage();

  const PROFILE_LABELS: Record<string, string> = {
    en: "Profile",
    hi: "प्रोफ़ाइल",
    bn: "প্রোফাইল",
    or: "ପ୍ରୋଫାଇଲ୍",
    mr: "प्रोफाइल",
  };
  const PLANNER_LABELS: Record<string, string> = {
    en: "Plan",
    hi: "प्लान",
    bn: "প্ল্যান",
    or: "ପ୍ଲାନ",
    mr: "प्लॅन",
  };
  const mobileProfileLabel = translate("profile") || PROFILE_LABELS[language] || "Profile";
  const mobilePlannerLabel = PLANNER_LABELS[language] || "Plan";
  const displayGrade = typeof grade === "string" ? grade.replace(/^Class\s*/i, `${translate("classPrefix") || "Class"} `) : grade;

  return (
    <>
      {/* 1. 52px Native Top Bar (Matches Battle Arena & STEM Lab Design System) */}
      <div className="w-full h-[52px] min-h-[52px] max-h-[52px] px-3.5 sm:px-5 flex items-center justify-between border-b border-slate-200/80 bg-white shrink-0 shadow-2xs z-20">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-white border border-slate-200/90 text-[#796AEF] flex items-center justify-center shadow-xs shrink-0">
            <User className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <h3 className="text-xs sm:text-sm font-sans font-extrabold uppercase tracking-wide text-slate-900 truncate">
              {translate("studentHub") || "My Hub"}
            </h3>
            <span className="text-[9.5px] font-mono font-bold bg-indigo-50 text-[#796AEF] px-2 py-0.5 rounded-full border border-indigo-100/80 shrink-0">
              {displayGrade || "Class 10"}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-700 rounded-full cursor-pointer active:scale-95 transition-all text-[11px] font-bold shadow-2xs shrink-0"
            title="Back to Study Desk"
          >
            <Home className="w-3.5 h-3.5 text-[#796AEF]" />
            <span className="hidden xs:inline text-[10.5px]">
              {translate("backToDesk") || "Desk"}
            </span>
          </button>
        </div>
      </div>

      {/* 2. Modern Segmented Tab Pills Bar */}
      <div className="border-b border-slate-200/80 bg-white shrink-0 select-none shadow-2xs p-1.5">
        {/* Mobile View: 4 High-Contrast Segmented Buttons */}
        <div className="flex items-center gap-1 md:hidden max-w-md mx-auto">
          <button
            type="button"
            onClick={() => {
              setActiveMobileSubTab("profile");
              setIsKiaraFullScreenOpen(false);
            }}
            className={`flex-1 py-1.5 px-1 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer active:scale-95 ${
              activeMobileSubTab === "profile" && !isKiaraFullScreenOpen
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent"
            }`}
          >
            <User className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{mobileProfileLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMobileSubTab("planner");
              setActiveDesktopTab("planner");
              setIsKiaraFullScreenOpen(false);
            }}
            className={`flex-1 py-1.5 px-1 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer active:scale-95 ${
              activeMobileSubTab === "planner" && !isKiaraFullScreenOpen
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent"
            }`}
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{mobilePlannerLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsKiaraFullScreenOpen(true);
              setActiveMobileSubTab("counselor");
              setActiveDesktopTab("counselor");
            }}
            className={`flex-1 py-1.5 px-1 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer active:scale-95 ${
              activeMobileSubTab === "counselor" || isKiaraFullScreenOpen
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0 text-amber-300" />
            <span className="truncate">{mobileKiaraLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMobileSubTab("stats");
              setActiveDesktopTab("stats");
              setIsKiaraFullScreenOpen(false);
            }}
            className={`flex-1 py-1.5 px-1 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer active:scale-95 ${
              activeMobileSubTab === "stats" && !isKiaraFullScreenOpen
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{mobileAnalyticsLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMobileSubTab("books");
              setActiveDesktopTab("books");
              setIsKiaraFullScreenOpen(false);
            }}
            className={`flex-1 py-1.5 px-1 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer active:scale-95 ${
              activeMobileSubTab === "books" && !isKiaraFullScreenOpen
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{mobileBooksLabel}</span>
          </button>
        </div>

        {/* Desktop View: Elevated Workspace Tabs */}
        <div className="hidden md:flex justify-end px-4 py-1 gap-2 bg-transparent">
          <div className="text-xs font-sans font-bold text-slate-500 flex items-center mr-auto">
            Classroom Hub Workspaces:
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveMobileSubTab("profile");
              setActiveDesktopTab("profile");
              setIsKiaraFullScreenOpen(false);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
              activeDesktopTab === "profile"
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200/80"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{mobileProfileLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMobileSubTab("planner");
              setActiveDesktopTab("planner");
              setIsKiaraFullScreenOpen(false);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
              activeDesktopTab === "planner" && !isKiaraFullScreenOpen
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200/80"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{mobilePlannerLabel === "Plan" ? "Study Plan" : mobilePlannerLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMobileSubTab("stats");
              setActiveDesktopTab("stats");
              setIsKiaraFullScreenOpen(false);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
              activeDesktopTab === "stats"
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200/80"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>{mobileAnalyticsLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsKiaraFullScreenOpen(true);
              setActiveMobileSubTab("counselor");
              setActiveDesktopTab("counselor");
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
              (activeDesktopTab === "counselor" || isKiaraFullScreenOpen) &&
              activeMobileSubTab !== "profile"
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-[#796AEF] bg-white hover:bg-slate-50 border border-slate-200/80"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>{mobileKiaraLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMobileSubTab("books");
              setActiveDesktopTab("books");
              setIsKiaraFullScreenOpen(false);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
              activeDesktopTab === "books" && activeMobileSubTab !== "profile"
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200/80"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{mobileBooksLabel}</span>
          </button>
        </div>
      </div>
    </>
  );
};
