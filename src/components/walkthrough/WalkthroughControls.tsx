import React from "react";
import { ArrowRight } from "lucide-react";
import { IntroSlideData } from "./walkthroughTypes";

export interface WalkthroughControlsProps {
  isLastSlide: boolean;
  currentSlideIndex: number;
  slides: IntroSlideData[];
  onSkip: () => void;
  onNext: () => void;
  onSelectSlide: (index: number) => void;
  skipLabel: string;
  nextLabel: string;
  getStartedLabel: string;
}

export const WalkthroughControls: React.FC<WalkthroughControlsProps> = ({
  isLastSlide,
  currentSlideIndex,
  slides,
  onSkip,
  onNext,
  onSelectSlide,
  skipLabel,
  nextLabel,
  getStartedLabel,
}) => {
  return (
    <footer className="pt-4 shrink-0">
      {!isLastSlide ? (
        /* SLIDE 1 & 2: SKIP (left) --- PAGINATION PILLS (center) --- NEXT (right) */
        <div className="flex items-center justify-between">
          {/* Skip Button */}
          <button
            type="button"
            onClick={onSkip}
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-[#1E293B] py-2 px-3 transition-colors cursor-pointer"
            id="intro-skip-btn"
          >
            {skipLabel}
          </button>

          {/* Centered Pagination Pill Indicator */}
          <div className="flex items-center gap-1.5">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="p-1 -m-1 focus:outline-none cursor-pointer"
              >
                <div
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentSlideIndex
                      ? "w-8 bg-[#796AEF] shadow-xs shadow-[#796AEF]/30"
                      : "w-2 bg-slate-300/80 hover:bg-slate-400/80"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={onNext}
            className="py-2.5 px-6 rounded-xl font-extrabold text-xs uppercase tracking-wider bg-[#796AEF] hover:bg-[#6857e6] text-white shadow-md shadow-[#796AEF]/25 active:scale-95 transition-all cursor-pointer"
            id="intro-next-action-btn"
          >
            {nextLabel}
          </button>
        </div>
      ) : (
        /* SLIDE 3: FULL-WIDTH PRIMARY "GET STARTED" BUTTON */
        <div className="w-full space-y-3">
          {/* Centered Dots for Last Slide */}
          <div className="flex items-center justify-center gap-1.5 mb-1">
            {slides.map((s, idx) => (
              <div
                key={s.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentSlideIndex
                    ? "w-8 bg-[#796AEF] shadow-xs shadow-[#796AEF]/30"
                    : "w-2 bg-slate-300/80"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={onNext}
            className="w-full py-3.5 px-6 rounded-2xl font-extrabold text-sm uppercase tracking-wider bg-[#796AEF] hover:bg-[#6857e6] text-white shadow-lg shadow-[#796AEF]/25 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
            id="intro-get-started-btn"
          >
            <span>{getStartedLabel}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
          </button>
        </div>
      )}
    </footer>
  );
};
