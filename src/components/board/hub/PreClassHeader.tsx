/**
 * PreClassHeader.tsx
 * Majestic Pre-Class Interactive Header with localized title, subtitle, synth audio & subject widget.
 * Strict < 300 LOC.
 */

import React from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { getPreClassText } from "./preClassLocalization";

interface PreClassHeaderProps {
  detectedSubject?: string;
  isSynthPlaying?: boolean;
  toggleSynth?: () => void;
  isLightBg?: boolean;
}

export const PreClassHeader: React.FC<PreClassHeaderProps> = ({
  isLightBg = false,
}) => {
  const { t: translate, language } = useLanguage();
  const preClassText = getPreClassText(language);

  return (
    <div
      className={`flex flex-col lg:flex-row lg:items-center justify-between border-b pb-5 gap-4 relative ${
        isLightBg ? "border-[#EFF1F5]" : "border-white/10"
      }`}
    >
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#796AEF]/10 border border-[#796AEF]/20 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#796AEF]/60 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#796AEF]"></span>
          </span>
          <span className="text-[10.5px] sm:text-[11px] font-mono tracking-wider font-black text-[#796AEF] uppercase">
            {translate("classroomHubActive") || "CLASSROOM HUB ACTIVE"}
          </span>
        </div>

        <h3
          className={`text-2xl font-sans font-black tracking-tight uppercase leading-none ${
            isLightBg ? "text-[#1E293B]" : "text-white"
          }`}
        >
          {preClassText.classroomTitlePrefix}{" "}
          <span className="text-[#796AEF]">
            {preClassText.classroomTitleHighlight}
          </span>
        </h3>

        <p
          className={`text-[13px] font-sans font-medium leading-relaxed max-w-2xl ${
            isLightBg ? "text-[#4A4E5A]" : "text-zinc-300"
          }`}
        >
          {translate("classroomHubSubtitle") ||
            "Digital chalkboard ready. Practice scribbling or check preparation before class starts."}
        </p>
      </div>
    </div>
  );
};
