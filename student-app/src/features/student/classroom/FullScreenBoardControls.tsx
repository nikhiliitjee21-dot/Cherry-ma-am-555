import React from "react";
import { Minimize2, Play, Pause } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

interface FullScreenBoardControlsProps {
  showExitButton: boolean;
  isPaused: boolean;
  onTogglePause?: () => void;
  onToggleFullScreen: () => void;
}

export const FullScreenBoardControls: React.FC<FullScreenBoardControlsProps> = ({
  showExitButton,
  isPaused,
  onTogglePause,
  onToggleFullScreen,
}) => {
  const { t: translate } = useLanguage();

  return (
    <div
      className={`absolute top-4 right-4 z-50 flex items-center gap-2 transition-all duration-300 ${
        showExitButton
          ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
          : "opacity-0 scale-75 -translate-y-2 pointer-events-none"
      }`}
    >
      {onTogglePause && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onTogglePause();
          }}
          className={`px-3 py-2 rounded-full border shadow-md flex items-center gap-1.5 text-xs font-bold transition-all duration-200 cursor-pointer active:scale-90 ${
            isPaused
              ? "bg-[#796AEF] text-white border-[#796AEF]"
              : "bg-white hover:bg-[#F6F7FB] text-[#1E293B] border-[#EFF1F5]"
          }`}
          title={isPaused ? (translate("resume") || "Resume Live Teaching") : (translate("pause") || "Pause Live Teaching")}
        >
          {isPaused ? (
            <Play className="w-3.5 h-3.5 fill-white text-white" />
          ) : (
            <Pause className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
          )}
          <span className="font-sans uppercase tracking-wider text-[11px]">
            {isPaused ? (translate("resume") || "Resume") : (translate("pause") || "Pause")}
          </span>
        </button>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFullScreen();
        }}
        className="px-4 py-2 bg-white hover:bg-[#F6F7FB] text-[#1E293B] rounded-full border border-[#EFF1F5] shadow-md flex items-center gap-2 text-xs font-bold transition-all duration-200 cursor-pointer active:scale-90"
        title={translate("closeBtn") || "Exit Full Screen Mode"}
      >
        <Minimize2 className="w-4 h-4 text-[#796AEF]" />
        <span className="font-sans uppercase tracking-wider text-[11px]">
          {translate("closeBtn") || "Exit"}
        </span>
      </button>
    </div>
  );
};

export default FullScreenBoardControls;
