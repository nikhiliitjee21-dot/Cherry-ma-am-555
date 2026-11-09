/**
 * QuizTabHeader.tsx
 * Professional, Mobile-First Unified Navigation for Solo Practice, Battle Arena & Leaderboard
 * Strict < 120 LOC, 100% modular.
 */
import React from "react";
import { User, Swords, Trophy, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

interface QuizTabHeaderProps {
  quizHubMode: "solo" | "battle";
  setQuizHubMode: (mode: "solo" | "battle") => void;
  activeTab: "quiz" | "leaderboard";
  setActiveTab: (tab: "quiz" | "leaderboard") => void;
  t?: any;
}

export const QuizTabHeader: React.FC<QuizTabHeaderProps> = ({
  quizHubMode,
  setQuizHubMode,
  activeTab,
  setActiveTab,
  t
}) => {
  const { t: translate } = useLanguage();

  const currentSelection: "solo" | "battle" | "leaderboard" =
    activeTab === "leaderboard" ? "leaderboard" : quizHubMode === "battle" ? "battle" : "solo";

  const handleSelectTab = (tab: "solo" | "battle" | "leaderboard") => {
    if (tab === "leaderboard") {
      setActiveTab("leaderboard");
    } else if (tab === "battle") {
      setActiveTab("quiz");
      setQuizHubMode("battle");
    } else {
      setActiveTab("quiz");
      setQuizHubMode("solo");
    }
  };

  return (
    <div className="w-full p-3 sm:p-4 bg-white border-b border-slate-100/90 space-y-2 select-none text-left">
      {/* Unified 3-Segment Control */}
      <div className="w-full bg-[#F6F7FB] p-1 sm:p-1.5 rounded-2xl border border-slate-200/80 grid grid-cols-3 gap-1 shadow-2xs">
        {/* Tab 1: Solo Practice */}
        <button
          type="button"
          onClick={() => handleSelectTab("solo")}
          className={`min-h-[42px] px-2 py-2 rounded-xl text-xs sm:text-[13px] font-bold tracking-tight transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98] ${
            currentSelection === "solo"
              ? "bg-[#796AEF] text-white shadow-xs font-black"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
          }`}
        >
          <User className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {translate("soloMode") || t?.quizTabSolo || "Solo Practice"}
          </span>
        </button>

        {/* Tab 2: Battle Arena */}
        <button
          type="button"
          onClick={() => handleSelectTab("battle")}
          className={`min-h-[42px] px-2 py-2 rounded-xl text-xs sm:text-[13px] font-bold tracking-tight transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98] ${
            currentSelection === "battle"
              ? "bg-[#796AEF] text-white shadow-xs font-black"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
          }`}
        >
          <Swords className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {translate("battleMode") || t?.quizTabBattle || "Battle Arena"}
          </span>
          <span
            className={`hidden sm:inline-block w-1.5 h-1.5 rounded-full ${
              currentSelection === "battle" ? "bg-amber-300" : "bg-emerald-500 animate-pulse"
            }`}
          />
        </button>

        {/* Tab 3: Leaderboard */}
        <button
          type="button"
          onClick={() => handleSelectTab("leaderboard")}
          className={`min-h-[42px] px-2 py-2 rounded-xl text-xs sm:text-[13px] font-bold tracking-tight transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98] ${
            currentSelection === "leaderboard"
              ? "bg-[#796AEF] text-white shadow-xs font-black"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
          }`}
        >
          <Trophy
            className={`w-3.5 h-3.5 shrink-0 ${
              currentSelection === "leaderboard" ? "text-amber-300" : "text-amber-500"
            }`}
          />
          <span className="truncate">
            {translate("leaderboardTab") || t?.leaderboard || "Leaderboard"}
          </span>
        </button>
      </div>

      {/* Contextual Sub-Status Indicator */}
      <div className="flex items-center justify-between px-1 text-[11px] font-medium text-slate-500">
        <div className="flex items-center gap-1.5 truncate">
          {currentSelection === "solo" && (
            <>
              <Sparkles className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
              <span className="truncate">Solo AI Quiz • Personalized to your syllabus topics</span>
            </>
          )}
          {currentSelection === "battle" && (
            <>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
              <span className="truncate">Live Peer Battle • Host room or challenge with join code</span>
            </>
          )}
          {currentSelection === "leaderboard" && (
            <>
              <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="truncate">Hall of Fame • Weekly XP rankings and top streaks</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizTabHeader;
