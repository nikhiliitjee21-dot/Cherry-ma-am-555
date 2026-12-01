import React, { useState } from "react";
import { Brain, Swords, Home, ArrowLeft } from "lucide-react";
import { QuickQuizView } from "../../QuickQuizView";
import { StudentDetailsType } from "../AppViewRouter";

export interface QuizRouteViewProps {
  studentDetails: StudentDetailsType;
  state: any;
  injectPromptText: (text: string) => void;
  addToast: (msg: string, type: "info" | "success" | "error") => void;
  topics: any[];
  activeTopicIndex: number;
  customBoardContent: string;
  topicBoardsContent: Record<number, string>;
  sessionId: string;
  onNavigateHome: () => void;
}

export const QuizRouteView: React.FC<QuizRouteViewProps> = ({
  studentDetails,
  state,
  injectPromptText,
  addToast,
  topics,
  activeTopicIndex,
  customBoardContent,
  topicBoardsContent,
  sessionId,
  onNavigateHome,
}) => {
  const [viewMode, setViewMode] = useState<"hub" | "solo" | "battle" | "leaderboard">("hub");
  const [backToHubTrigger, setBackToHubTrigger] = useState(0);

  const handleBackToHub = () => {
    setBackToHubTrigger((prev) => prev + 1);
  };

  return (
    <div className="flex-1 flex flex-col w-full h-full min-h-0 bg-[#F6F7FB] relative overflow-hidden select-none">
      {/* 56px Native Header: Hub has Battle Arena brand; subpages have dedicated mode headers */}
      <div className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 flex items-center justify-between bg-white border-b border-slate-200/80 shrink-0 shadow-2xs z-20">
        {viewMode === "hub" ? (
          <>
            {/* Left Corner: Squircle Swords Icon + Page Name "BATTLE ARENA" + Live XP Badge */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/90 text-[#796AEF] flex items-center justify-center shadow-xs shrink-0">
                <Swords className="w-4.5 h-4.5 text-[#796AEF]" />
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <h3 className="text-sm sm:text-base font-sans font-black tracking-wide uppercase text-slate-900 truncate">
                  Battle Arena
                </h3>
                <span className="text-[10.5px] font-mono font-bold bg-[#EEF0FE] text-[#5540E8] px-2.5 py-0.5 rounded-full border border-indigo-100/80 shrink-0">
                  Live XP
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
              title="Return to Arena Hub"
            >
              <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
              <span>Back to Hub</span>
            </button>

            <div className="flex items-center gap-1.5 min-w-0">
              <h3 className="text-xs sm:text-sm font-sans font-extrabold text-slate-900 truncate">
                {viewMode === "solo" && "Solo Practice"}
                {viewMode === "battle" && "Battle Arena"}
                {viewMode === "leaderboard" && "Hall of Fame"}
              </h3>
              {viewMode === "solo" && (
                <span className="text-[9.5px] font-mono font-bold bg-[#796AEF]/10 text-[#796AEF] px-2 py-0.5 rounded-full border border-[#796AEF]/20 shrink-0">
                  {studentDetails.grade}
                </span>
              )}
              {viewMode === "battle" && (
                <span className="text-[9.5px] font-mono font-bold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200/80 shrink-0">
                  ⚔️ Live PvP
                </span>
              )}
              {viewMode === "leaderboard" && (
                <span className="text-[9.5px] font-mono font-bold bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full border border-amber-200/80 shrink-0">
                  🏆 Top Ranks
                </span>
              )}
            </div>
          </>
        )}
      </div>

      {/* Quiz Body */}
      <div className="flex-1 p-3 xs:p-4 overflow-y-auto no-scrollbar bg-[#F6F7FB] pb-28 sm:pb-24 md:pb-6 overscroll-contain">
        <div className="max-w-md mx-auto w-full">
          <QuickQuizView
            subject={studentDetails.subject}
            grade={studentDetails.grade}
            state={state}
            onInjectPrompt={injectPromptText}
            onToast={addToast}
            topics={topics}
            activeTopicIndex={activeTopicIndex}
            customBoardContent={customBoardContent}
            topicBoardsContent={topicBoardsContent}
            sessionId={sessionId}
            mediumOfLearning={studentDetails.mediumOfLearning}
            onViewModeChange={setViewMode}
            backToHubTrigger={backToHubTrigger}
          />
        </div>
      </div>
    </div>
  );
};
