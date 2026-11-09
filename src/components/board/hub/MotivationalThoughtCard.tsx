/**
 * MotivationalThoughtCard.tsx
 * Daily Motivational Thought card with strict script synchronization.
 * Renders purely in the active language script (Bengali, Hindi, Odia, Marathi, or English).
 * Strict < 300 LOC.
 */

import React from "react";
import { RefreshCw } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import {
  LocalizedMotivationalThought,
  getLocalizedThought,
} from "./motivationalThoughtsData";
import { getPreClassText } from "./preClassLocalization";

interface MotivationalThoughtCardProps {
  currentThought: LocalizedMotivationalThought;
  onNextThought: (e: React.MouseEvent) => void;
  detectedSubject?: string;
  onSelectPrompt?: (promptText: string) => void;
  isLightBg?: boolean;
}

export const MotivationalThoughtCard: React.FC<MotivationalThoughtCardProps> = ({
  currentThought,
  onNextThought,
  onSelectPrompt,
  isLightBg = false,
}) => {
  const { t: translate, language } = useLanguage();
  const preClassText = getPreClassText(language);
  const localizedData = getLocalizedThought(currentThought, language);

  return (
    <div
      className={`border rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-sm relative overflow-hidden group min-h-[200px] ${
        isLightBg ? "bg-white border-[#EFF1F5]" : "bg-black/30 border-white/15 backdrop-blur-md"
      }`}
    >
      <div className="space-y-6 z-10 flex-1 flex flex-col justify-between">
        {/* Thought Header */}
        <div
          className={`flex flex-wrap items-center justify-between border-b pb-4 gap-3 ${
            isLightBg ? "border-[#EFF1F5]" : "border-white/10"
          }`}
        >
          <div className="space-y-1 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#796AEF]/10 border border-[#796AEF]/20 backdrop-blur-md">
              <span className="text-[#796AEF] text-xs">🌟</span>
              <span className="text-[10.5px] sm:text-[11px] font-mono tracking-wider font-black text-[#796AEF] uppercase">
                {translate("dailyMotivationalTitle") || "DAILY MOTIVATIONAL THOUGHT"}
              </span>
            </div>
            <h4
              className={`text-lg font-sans font-black tracking-tight uppercase flex items-center gap-2 mt-1 ${
                isLightBg ? "text-[#1E293B]" : "text-white"
              }`}
            >
              {preClassText.thoughtHeading} {currentThought.icon}
            </h4>
          </div>

          <button
            type="button"
            onClick={onNextThought}
            className={`flex items-center gap-2 px-4 py-2 border text-xs font-mono font-bold rounded-xl transition-all duration-200 cursor-pointer active:scale-95 shadow-xs ${
              isLightBg
                ? "bg-[#F6F7FB] hover:bg-[#EFF1F5] border-[#EFF1F5] text-[#796AEF] hover:text-[#5d4edb]"
                : "bg-white/10 hover:bg-white/15 border-white/15 text-indigo-300 hover:text-white"
            }`}
            title={preClassText.nextThoughtTooltip}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{translate("nextThoughtBtn") || "Next Thought"}</span>
          </button>
        </div>

        {/* Thought Body - 100% Native Script Guaranteed */}
        <div
          className={`border rounded-xl p-6 sm:p-7 relative text-left space-y-4 shadow-inner ${
            isLightBg ? "bg-[#F6F7FB] border-[#EFF1F5]" : "bg-white/[0.04] border-white/10"
          }`}
        >
          <span className="absolute -top-3 left-6 text-6xl text-[#796AEF]/15 font-serif leading-none select-none pointer-events-auto">
            “
          </span>
          <p
            className={`text-lg sm:text-xl font-sans font-bold leading-relaxed tracking-wide pt-2 ${
              isLightBg ? "text-[#1E293B]" : "text-amber-100"
            }`}
          >
            &quot;{localizedData.text}&quot;
          </p>

          <div
            className={`flex flex-wrap items-center justify-between pt-3 border-t gap-3 ${
              isLightBg ? "border-[#EFF1F5]" : "border-white/10"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm">✒️</span>
              <span
                className={`text-xs sm:text-sm font-sans font-black tracking-wide ${
                  isLightBg ? "text-[#796AEF]" : "text-indigo-400"
                }`}
              >
                — {localizedData.author}
              </span>
            </div>
            <span
              className={`text-[10.5px] sm:text-[11px] font-sans font-bold px-3 py-1 rounded-md border uppercase tracking-wider ${
                isLightBg ? "bg-white border-[#EFF1F5] text-[#4A4E5A]" : "bg-white/10 border-white/15 text-zinc-300"
              }`}
            >
              🏷️ {localizedData.tag}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
