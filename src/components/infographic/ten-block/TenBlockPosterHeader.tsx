import React from "react";
import { Lightbulb } from "lucide-react";

export interface TenBlockPosterHeaderProps {
  title: string;
  subtitleBar?: string;
  tagline?: string;
  subject?: string;
  grade?: string;
}

export const TenBlockPosterHeader: React.FC<TenBlockPosterHeaderProps> = ({
  title,
  subtitleBar,
  tagline = "Small Concepts... Big Ideas!",
  subject = "PHYSICS",
  grade = "CLASS 8",
}) => {
  const displaySubtitle =
    subtitleBar || `${subject} – ${grade} | Chapter: ${title}`;

  return (
    <header className="w-full flex flex-col rounded-t-2xl overflow-hidden shadow-xs">
      {/* 1. Main Dark Navy Banner */}
      <div className="w-full bg-[#082142] text-white px-4 py-2.5 sm:px-6 sm:py-3.5 flex items-center justify-between border-b-2 border-amber-400">
        {/* Left: INSIGHT Bulb + Bold Main Title */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-400/20 border border-amber-300/40 text-amber-300 font-black text-[11px] tracking-wider shrink-0 uppercase">
            <Lightbulb className="w-3.5 h-3.5 fill-amber-300 text-amber-400" />
            <span>INSIGHT</span>
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white uppercase font-sans truncate drop-shadow-xs">
            {title}
          </h1>
        </div>

        {/* Right: Golden Handwritten Tagline */}
        <div className="shrink-0 pl-3">
          <span className="font-serif italic text-amber-300 text-xs sm:text-sm md:text-base font-bold tracking-wide">
            {tagline}
          </span>
        </div>
      </div>

      {/* 2. Subtitle Ribbon Bar */}
      <div className="w-full bg-[#0e3564] text-sky-100 px-4 py-1 sm:px-6 sm:py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide flex items-center justify-between border-b border-sky-300/20">
        <span className="truncate">{displaySubtitle}</span>
        <span className="text-[10px] uppercase font-bold text-sky-200/90 tracking-wider hidden md:inline">
          High-Yield Revision Poster • 1-Sheet Masterclass
        </span>
      </div>
    </header>
  );
};
