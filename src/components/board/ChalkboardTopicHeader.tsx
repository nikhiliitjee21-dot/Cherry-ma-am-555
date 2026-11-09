import React from "react";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export interface ChalkboardTopicHeaderProps {
  idx: number;
  isCurrent: boolean;
  cleanTitle: string;
  isLightBg?: boolean;
  isNotebook?: boolean;
  accentColor?: string;
  teachingPhase?: string;
  isPaused?: boolean;
  onTogglePause?: () => void;
  isMistakeMode?: boolean;
  isPYQMode?: boolean;
  totalChunks?: number;
  onPrevTopic?: () => void;
  onNextTopic?: () => void;
  choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk";
  onToggleChoreographyStyle?: () => void;
}

export const ChalkboardTopicHeader: React.FC<ChalkboardTopicHeaderProps> = ({
  idx,
  isCurrent,
  cleanTitle,
  isLightBg,
  isNotebook,
  accentColor = "#34d399",
  teachingPhase,
  isPaused,
  onTogglePause,
  isMistakeMode,
  isPYQMode,
  totalChunks,
  onPrevTopic,
  onNextTopic,
  choreographyStyle = "write_then_read",
  onToggleChoreographyStyle,
}) => {
  const { t: translate } = useLanguage();

  return (
    <div
      className={`flex flex-wrap items-center justify-between border-b ${
        isNotebook ? "border-amber-900/10" : isLightBg ? "border-[#EFF1F5]" : "border-white/10"
      } pb-2.5 mb-3 gap-2`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 ${
            isCurrent
              ? isMistakeMode
                ? "bg-rose-500 text-white shadow-xs"
                : isNotebook
                ? "bg-[#1e3a8a] text-white shadow-xs"
                : isLightBg
                ? "bg-[#796AEF] text-white shadow-xs"
                : "shadow-xs border bg-emerald-500/20 text-emerald-300 border-emerald-400/30"
              : isNotebook
              ? "bg-blue-50 text-[#1e3a8a] border border-blue-200/60"
              : isLightBg
              ? "bg-[#F6F7FB] text-[#4A4E5A] border border-[#EFF1F5]"
              : "bg-white/10 text-zinc-300 border border-white/10"
          }`}
          style={
            isCurrent && !isLightBg && !isMistakeMode
              ? { backgroundColor: `${accentColor}22`, borderColor: `${accentColor}66`, color: accentColor }
              : undefined
          }
        >
          {isCurrent ? (
            <span>
              {isMistakeMode
                ? "🔍 DIAGNOSTIC REVIEW"
                : isPYQMode
                ? `🏆 BOARD PYQ ${idx + 1}`
                : totalChunks && totalChunks > 1
                ? `SECTION ${idx + 1} OF ${totalChunks}`
                : `${(translate("topicWord") || "TOPIC").toUpperCase()} ${idx + 1}`}
            </span>
          ) : (
            <>
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              <span>
                {isMistakeMode
                  ? "DIAGNOSIS COMPLETED"
                  : isPYQMode
                  ? `BOARD PYQ ${idx + 1} • SOLVED ✅`
                  : totalChunks && totalChunks > 1
                  ? `SECTION ${idx + 1} OF ${totalChunks}`
                  : `TOPIC ${idx + 1}`}
              </span>
            </>
          )}
        </span>

        <h4 className={`text-base md:text-lg font-sans font-black tracking-wide ${
          isNotebook ? "text-[#1e3a8a]" : isLightBg ? "text-[#1E293B]" : "text-white"
        }`}>
          {cleanTitle}
        </h4>
      </div>

      <div className="flex items-center gap-2">
        {!isCurrent ? (
          <span className={`px-2 py-0.5 rounded text-[10px] sm:text-[10.5px] font-mono tracking-wider font-bold ${
            isLightBg ? "bg-[#F6F7FB] text-[#796AEF] border border-[#EFF1F5]" : "bg-white/10 text-amber-300 border border-white/15"
          }`}>
            PAST NOTE 📚
          </span>
        ) : (
          <>
            {totalChunks && totalChunks > 1 && (
              <div className="flex items-center gap-1.5">
                {idx > 0 && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onPrevTopic?.(); }}
                    className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1 cursor-pointer transition-all hover:scale-105 active:scale-95 bg-white/10 text-zinc-300 border border-white/15"
                    title="Previous Section"
                  >
                    <ChevronLeft className="w-3 h-3" />
                    <span>PREV</span>
                  </button>
                )}
                {idx + 1 < totalChunks && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onNextTopic?.(); }}
                    className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1 cursor-pointer transition-all hover:scale-105 active:scale-95 bg-emerald-600 hover:bg-emerald-500 text-white"
                    title="Next Section"
                  >
                    <span>NEXT</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            {teachingPhase && (
              isPaused ? (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onTogglePause?.(); }}
                  className="text-[10px] md:text-[10.5px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-700 flex items-center gap-1.5 shadow-2xs cursor-pointer"
                  title="Resume Live Teaching"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  <span>{(translate("paused") || "PAUSED").toUpperCase()} • RESUME</span>
                </button>
              ) : (
                <span className="text-[10px] md:text-[10.5px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full animate-ping bg-emerald-400" />
                  <span>LIVE: {teachingPhase.toUpperCase()}</span>
                </span>
              )
            )}

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onToggleChoreographyStyle?.(); }}
              className="text-[9.5px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1 cursor-pointer transition-all hover:scale-105 active:scale-95 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
            >
              <span>{choreographyStyle === "simultaneous_chalk_and_talk" ? "CHALK & TALK ✍️🎙️" : "WRITE & READ 📖"}</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};
