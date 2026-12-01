import React from "react";
import { BookOpen, GraduationCap, Brain, FlaskConical, User } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export interface AppBottomNavProps {
  currentScreen: any;
  setCurrentScreen: any;
  showStudentAccountHub: boolean;
  setShowStudentAccountHub: (val: boolean) => void;
  isQuizFullScreenOpen: boolean;
  setIsQuizFullScreenOpen: (val: boolean) => void;
  isFullScreenBoard: boolean;
  user: any;
  studentName?: string;
  setShowLoginModal: (val: boolean) => void;
  setShowOnboarding: (val: boolean) => void;
  addToast: (message: string, type: "info" | "success" | "error") => void;
  t: any;
  uploadMode?: string;
}

export const AppBottomNav: React.FC<AppBottomNavProps> = ({
  currentScreen,
  setCurrentScreen,
  showStudentAccountHub,
  setShowStudentAccountHub,
  isQuizFullScreenOpen,
  setIsQuizFullScreenOpen,
  isFullScreenBoard,
  user,
  studentName,
  setShowLoginModal,
  setShowOnboarding,
  addToast,
  t,
  uploadMode,
}) => {
  const { t: translate } = useLanguage();

  if (currentScreen === "home" || currentScreen === "admin") {
    return null;
  }

  // When Guide (Socratic Problem Guide) or Home Work Maker is active in Study Desk, suppress bottom nav for true full-page experience
  if (currentScreen === "syllabus" && (uploadMode === "guide" || uploadMode === "socratic" || uploadMode === "homework")) {
    return null;
  }

  return (
    <div
      className={`w-full max-w-full overflow-x-clip px-3.5 sm:px-4 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-1 bg-[#F6F7FB] shrink-0 z-40 select-none ${
        isFullScreenBoard ? "hidden" : "landscape:hidden"
      }`}
    >
      <div className="h-[54px] bg-white border border-slate-200/90 rounded-2xl px-1 sm:px-2 flex items-center justify-between shadow-2xs relative">
        {/* 1st Tab: Desk (Default Landing Page) */}
      <button
        id="nav-tab-desk"
        onClick={() => {
          if (!user) {
            setShowLoginModal(true);
            addToast("Please login/register to access Study Desk!", "info");
          } else if (!studentName) {
            setShowOnboarding(true);
            addToast("Please complete your profile first!", "info");
          } else {
            setCurrentScreen("syllabus");
            setShowStudentAccountHub(false);
            setIsQuizFullScreenOpen(false);
          }
        }}
        className={`flex-1 flex flex-col items-center justify-center py-1 transition-all duration-300 relative ${
          currentScreen === "syllabus" && !showStudentAccountHub && !isQuizFullScreenOpen
            ? "text-[#796AEF] scale-105"
            : "text-[#4A4E5A]/70 hover:text-[#1E293B]"
        }`}
      >
        <BookOpen
          className={`w-4.5 h-4.5 transition-all ${
            currentScreen === "syllabus" && !showStudentAccountHub && !isQuizFullScreenOpen
              ? "stroke-[2.5px] text-[#796AEF]"
              : "stroke-[2px]"
          }`}
        />
        <span className="text-[10px] sm:text-[10.5px] font-bold mt-1 tracking-tight leading-none truncate max-w-[76px]">
          {translate("navDesk") || t?.navSyllabus || "Desk"}
        </span>
      </button>

      {/* 2nd Tab: Class */}
      <button
        id="nav-tab-class"
        onClick={() => {
          if (!user) {
            setShowLoginModal(true);
            addToast("Please login/register to join the classroom!", "info");
          } else if (!studentName) {
            setShowOnboarding(true);
            addToast("Please complete your profile first!", "info");
          } else {
            setCurrentScreen("classroom");
            setShowStudentAccountHub(false);
            setIsQuizFullScreenOpen(false);
          }
        }}
        className={`flex-1 flex flex-col items-center justify-center py-1 transition-all duration-300 relative ${
          currentScreen === "classroom" && !showStudentAccountHub && !isQuizFullScreenOpen
            ? "text-[#796AEF] scale-105"
            : "text-[#4A4E5A]/70 hover:text-[#1E293B]"
        }`}
      >
        <GraduationCap
          className={`w-4.5 h-4.5 transition-all ${
            currentScreen === "classroom" && !showStudentAccountHub && !isQuizFullScreenOpen
              ? "stroke-[2.5px] text-[#796AEF]"
              : "stroke-[2px]"
          }`}
        />
        <span className="text-[10px] sm:text-[10.5px] font-bold mt-1 tracking-tight leading-none truncate max-w-[76px]">
          {translate("navClassroom") || t?.navClassroom || "Class"}
        </span>
      </button>

      {/* 3rd Tab: Quiz (Central Action Button) */}
      <div className="flex-1 flex flex-col items-center justify-center -translate-y-2 relative">
        <div className="absolute -inset-1.5 bg-[#796AEF]/20 rounded-full blur-md opacity-80 animate-pulse" />
        <button
          id="nav-tab-quiz"
          onClick={() => {
            if (!user) {
              setShowLoginModal(true);
              addToast("Please login/register to play Quick Quiz!", "info");
            } else {
              setCurrentScreen("quiz");
              setShowStudentAccountHub(false);
              setIsQuizFullScreenOpen(false);
            }
          }}
          className={`relative w-11 h-11 bg-gradient-to-tr border rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-sm active:scale-90 ${
            currentScreen === "quiz" || isQuizFullScreenOpen
              ? "from-[#796AEF] to-[#5540E8] border-[#796AEF] text-white"
              : "from-[#796AEF] to-[#5540E8] border-[#796AEF]/40 hover:border-[#796AEF] text-white"
          }`}
          title="Start Quick Quiz"
        >
          <Brain className="w-5 h-5 font-black text-white" />
        </button>
        <span className="text-[10px] sm:text-[10.5px] font-black mt-1 text-[#1E293B] leading-none truncate max-w-[76px]">
          {translate("navBattle") || "Battle Arena"}
        </span>
      </div>

      {/* 4th Tab: STEM Virtual Lab */}
      <button
        id="nav-tab-lab"
        onClick={() => {
          setCurrentScreen("lab");
          setShowStudentAccountHub(false);
          setIsQuizFullScreenOpen(false);
        }}
        className={`flex-1 flex flex-col items-center justify-center py-1 transition-all duration-300 relative ${
          currentScreen === "lab" && !showStudentAccountHub && !isQuizFullScreenOpen
            ? "text-[#796AEF] scale-105"
            : "text-[#4A4E5A]/70 hover:text-[#1E293B]"
        }`}
      >
        <FlaskConical
          className={`w-4.5 h-4.5 transition-all ${
            currentScreen === "lab" && !showStudentAccountHub && !isQuizFullScreenOpen
              ? "stroke-[2.5px] text-[#796AEF]"
              : "stroke-[2px]"
          }`}
        />
        <span className="text-[10px] sm:text-[10.5px] font-bold mt-1 tracking-tight leading-none truncate max-w-[76px]">
          {translate("navStemLab") || "STEM Lab"}
        </span>
      </button>

      {/* 5th Tab: My Hub (Profile) */}
      <button
        id="nav-tab-profile"
        onClick={() => {
          setCurrentScreen("profile");
          setShowStudentAccountHub(false);
          setIsQuizFullScreenOpen(false);
        }}
        className={`flex-1 flex flex-col items-center justify-center py-1 transition-all duration-300 relative ${
          (currentScreen === "profile" || showStudentAccountHub) && !isQuizFullScreenOpen
            ? "text-[#796AEF] scale-105"
            : "text-[#4A4E5A]/70 hover:text-[#1E293B]"
        }`}
      >
        <User
          className={`w-4.5 h-4.5 transition-all ${
            (currentScreen === "profile" || showStudentAccountHub) && !isQuizFullScreenOpen
              ? "stroke-[2.5px] text-[#796AEF]"
              : "stroke-[2px]"
          }`}
        />
        <span className="text-[10px] sm:text-[10.5px] font-bold mt-1 tracking-tight leading-none truncate max-w-[76px]">
          {translate("navProfile") || "My Hub"}
        </span>
      </button>
      </div>
    </div>
  );
};
