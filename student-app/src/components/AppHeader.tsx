import React from "react";
import { GraduationCap, Minimize2, Maximize2, Youtube } from "lucide-react";
import AmbientFocusAudio from "./AmbientFocusAudio";
import { ThemeType } from "../types";
import { LiveControlsIsland } from "./header/LiveControlsIsland";
import { ThemeSelectorPopover } from "./header/ThemeSelectorPopover";
import { SpeedControlPopover } from "./header/SpeedControlPopover";
import { LanguageSwitchPill } from "./header/LanguageSwitchPill";
import { useLanguage } from "../context/LanguageContext";

export interface AppHeaderProps {
  isFullScreenBoard: boolean;
  setIsFullScreenBoard: (val: boolean) => void;
  currentScreen: string;
  studentSubject?: string;
  studentGrade?: string;
  state: "disconnected" | "connecting" | "connected";
  handlePowerToggle: () => void;
  onEndSession?: () => void;
  isPaused: boolean;
  togglePauseTeaching: () => void;
  t: any;
  theme: ThemeType;
  handleThemeChange: (newTheme: ThemeType) => void;
  THEME_CONFIGS: Record<ThemeType, any>;
  speechSpeed: number;
  setSpeechSpeed: (speed: number) => void;
  activeColors: { primary: string; accent: string };
  activeDocument: { filename: string; mimeType: string; markdown: string; mode?: string; detectedSubject?: string } | null;
  showMobileYtPlayer: boolean;
  setShowMobileYtPlayer: (val: boolean) => void;
  addToast: (message: string, type: "info" | "success" | "error") => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  isFullScreenBoard,
  setIsFullScreenBoard,
  currentScreen,
  studentSubject,
  studentGrade,
  state,
  handlePowerToggle,
  onEndSession,
  isPaused,
  togglePauseTeaching,
  t,
  theme,
  handleThemeChange,
  THEME_CONFIGS,
  speechSpeed,
  setSpeechSpeed,
  activeColors,
  activeDocument,
  showMobileYtPlayer,
  setShowMobileYtPlayer,
  addToast,
}) => {
  const { t: translate } = useLanguage();
  const triggerEndOrExit = onEndSession || handlePowerToggle;

  return (
    <header
      className={`w-full h-[52px] min-h-[52px] max-h-[52px] bg-white border-b border-slate-200/80 px-2 xs:px-3 sm:px-5 flex items-center justify-between gap-1 sm:gap-4 z-20 shrink-0 font-sans select-none transition-all duration-300 shadow-2xs ${
        isFullScreenBoard || currentScreen === "home" ? "hidden" : "landscape:hidden"
      }`}
    >
      {/* Desktop Left: Class Info Header */}
      <div className="hidden sm:flex flex-shrink min-w-0 items-center gap-2 justify-start">
        <div className="w-8 h-8 rounded-xl items-center justify-center border border-slate-200/90 bg-white text-[#796AEF] flex-shrink-0 shadow-xs flex">
          <GraduationCap className="w-4 h-4" />
        </div>

        <div className="flex flex-col min-w-0 text-left">
          <span className="text-xs sm:text-sm font-sans font-extrabold tracking-wide text-slate-900 uppercase truncate max-w-[130px] sm:max-w-[240px]">
            {studentSubject || translate("studyDesk") || "Study Session"}
          </span>
          <span className="text-[10px] sm:text-[10.5px] font-mono tracking-wider uppercase font-bold text-slate-500 truncate">
            {studentGrade
              ? studentGrade.replace(/^class\s*/i, `${translate("classPrefix") || "Class"} `).replace(/^grade\s*/i, `${translate("classPrefix") || "Class"} `)
              : `${translate("classPrefix") || "Class"} 10`}
          </span>
        </div>
      </div>

      {/* Center on Desktop / Left on Mobile: Live Control Center / Dynamic Island */}
      <div className="flex items-center shrink-0">
        <LiveControlsIsland
          state={state}
          handlePowerToggle={handlePowerToggle}
          onEndSession={triggerEndOrExit}
          isPaused={isPaused}
          togglePauseTeaching={togglePauseTeaching}
          t={t}
        />
      </div>

      {/* Right: Glass Quick Actions Panel with Safe Touch Targets */}
      <div className="flex-shrink-0 flex items-center justify-end">
        <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2 p-1 xs:p-1 sm:p-1.5 rounded-2xl border border-[#EFF1F5] bg-[#F6F7FB] shadow-2xs flex-shrink-0">
          {/* Quick UI Language & Script Switcher */}
          <LanguageSwitchPill compact={true} />

          {/* Blackboard Theme Selector Popover & Quick Color Dots */}
          <ThemeSelectorPopover
            theme={theme}
            handleThemeChange={handleThemeChange}
            THEME_CONFIGS={THEME_CONFIGS}
          />

          {/* Voice Playback & Blackboard Writing Speed Control Group */}
          <SpeedControlPopover
            speechSpeed={speechSpeed}
            setSpeechSpeed={setSpeechSpeed}
            addToast={addToast}
          />

          {/* Ambient Focus Headphones Audio Button */}
          <div className="shrink-0 flex items-center justify-center">
            <AmbientFocusAudio primaryColor={activeColors.primary} accentColor={activeColors.accent} compact={true} />
          </div>

          {/* Full Screen Mode Toggle Button */}
          <button
            onClick={() => {
              setIsFullScreenBoard(!isFullScreenBoard);
              addToast(
                `Blackboard Full Fit ${!isFullScreenBoard ? "Enabled" : "Disabled"}`,
                "info"
              );
            }}
            className="w-8 h-8 xs:w-8.5 xs:h-8.5 sm:w-10 sm:h-10 rounded-xl text-[#1E293B] hover:bg-white active:scale-95 cursor-pointer transition-all duration-200 flex items-center justify-center bg-white border border-[#EFF1F5] shadow-2xs shrink-0"
            title="Toggle Full Screen Fit Mode"
          >
            {isFullScreenBoard ? (
              <Minimize2 className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-4.5 sm:h-4.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-4.5 sm:h-4.5" />
            )}
          </button>

          {/* YouTube Video Source Toggle Button */}
          {activeDocument && activeDocument.mimeType === "video/youtube" && (
            <button
              onClick={() => setShowMobileYtPlayer(!showMobileYtPlayer)}
              className={`w-8 h-8 xs:w-8.5 xs:h-8.5 sm:w-10 sm:h-10 rounded-xl transition-all duration-200 flex items-center justify-center active:scale-95 cursor-pointer border shadow-2xs shrink-0 ${
                showMobileYtPlayer ? "bg-red-50 text-red-600 border-red-200 font-bold" : "bg-white text-[#1E293B] border-[#EFF1F5] hover:bg-[#F6F7FB]"
              }`}
              title="Watch YouTube Source Video"
            >
              <Youtube className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-4.5 sm:h-4.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
