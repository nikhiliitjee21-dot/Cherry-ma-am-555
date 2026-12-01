import React from "react";
import { Play, Pause, PhoneOff } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export interface LiveControlsIslandProps {
  state: "disconnected" | "connecting" | "connected";
  handlePowerToggle: () => void;
  isPaused: boolean;
  togglePauseTeaching: () => void;
  t: any;
  onEndSession?: () => void;
}

export const LiveControlsIsland: React.FC<LiveControlsIslandProps> = ({
  state,
  handlePowerToggle,
  isPaused,
  togglePauseTeaching,
  t,
  onEndSession,
}) => {
  const { t: translate } = useLanguage();

  const handleEndClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onEndSession) {
      onEndSession();
    } else {
      handlePowerToggle();
    }
  };

  return (
    <div className="flex-shrink-0 flex items-center justify-center px-0.5 sm:px-1 gap-1.5 xs:gap-2">
      {/* 1. Live Session Status & Power Button */}
      {state === "disconnected" ? (
        <button
          onClick={handlePowerToggle}
          className="relative overflow-hidden px-2.5 py-1 xs:px-3 sm:px-3.5 sm:py-1.5 rounded-full transition-all duration-300 active:scale-95 shadow-2xs bg-[#796AEF] hover:bg-[#6858e0] text-white flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
          title={translate("startClass") || "Start Class"}
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
          </span>
          <span className="text-[10px] sm:text-[11px] font-sans font-black tracking-wider text-white uppercase leading-none whitespace-nowrap">
            {translate("startClass") || t?.startClass || "Start Class"}
          </span>
        </button>
      ) : (
        <div
          className={`px-2 py-1 xs:px-2.5 xs:py-1 sm:px-3 sm:py-1 rounded-full border flex items-center gap-1.5 shadow-2xs transition-all duration-300 flex-shrink-0 ${
            isPaused
              ? "border-amber-300/80 bg-amber-50/90 text-amber-900"
              : "border-[#EFF1F5] bg-[#F6F7FB] text-[#1E293B]"
          }`}
        >
          {isPaused ? (
            <span className="flex items-center gap-1 shrink-0">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-[10px] sm:text-[10.5px] font-mono tracking-widest uppercase font-black text-amber-800 whitespace-nowrap">
                {translate("paused") || "PAUSED"}
              </span>
            </span>
          ) : (
            <span className="flex items-center gap-1 shrink-0">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-[#796AEF]" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#796AEF]" />
              </span>
              <span className="text-[10px] sm:text-[10.5px] font-mono tracking-widest uppercase font-black text-[#1E293B] whitespace-nowrap">
                {state === "connecting" ? (translate("connecting") || t?.connecting || "Connecting...") : (translate("liveBadge") || "LIVE")}
              </span>
            </span>
          )}

          <div className="h-3 w-[1px] bg-slate-300" />

          {/* End Class Session Action Button */}
          <button
            type="button"
            onClick={handleEndClick}
            className="flex items-center gap-1 px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-rose-600 hover:text-white bg-rose-50 hover:bg-rose-600 border border-rose-200/90 hover:border-rose-600 transition-all duration-200 active:scale-95 cursor-pointer shrink-0 shadow-2xs font-sans text-[10px] sm:text-[10.5px] font-black uppercase"
            title={translate("endClass") || "End / Halt Class Session"}
            aria-label={translate("endClass") || "End Class Session"}
          >
            <PhoneOff className="w-3 h-3 xs:w-3.5 xs:h-3.5 shrink-0" />
            <span className="font-extrabold tracking-tight">
              {translate("endClass") || "End Session"}
            </span>
          </button>

        </div>
      )}

      {/* 2. Pause / Resume Button - Rendered only when live class is active or connecting */}
      {state !== "disconnected" && (
        <button
          onClick={togglePauseTeaching}
          disabled={state === "connecting"}
          className={`h-6.5 sm:h-7 px-2 xs:px-2.5 sm:px-3 rounded-full font-sans text-[10px] sm:text-[10.5px] font-black uppercase flex items-center gap-1 transition-all duration-200 active:scale-90 shrink-0 shadow-2xs border ${
            state === "connecting" ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
          } ${
            isPaused
              ? "bg-[#796AEF] hover:bg-[#6858e0] text-white border-[#796AEF] shadow-xs"
              : "bg-white hover:bg-amber-50 text-slate-800 border-slate-200/90 hover:border-amber-300"
          }`}
          title={isPaused ? (translate("resume") || "Resume Live Teaching") : (translate("pause") || "Pause Live Teaching")}
        >
          {isPaused ? (
            <>
              <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-white text-white" />
              <span className="font-extrabold tracking-wide">{translate("resume") || "RESUME"}</span>
            </>
          ) : (
            <>
              <Pause className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-600 fill-amber-600" />
              <span className="font-extrabold tracking-wide">{translate("pause") || "PAUSE"}</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};
