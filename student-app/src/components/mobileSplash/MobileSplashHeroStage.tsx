import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2 } from "lucide-react";
import {
  HIGHLIGHT_CAROUSEL,
  GRADE_PRESETS,
  HighlightCarouselItem,
} from "./mobileSplashData";

export interface MobileSplashHeroStageProps {
  currentHighlight: HighlightCarouselItem;
  activeSlide: number;
  setActiveSlide: (idx: number) => void;
  selectedGrade: string;
  setSelectedGrade: (grade: string) => void;
  setIsHovered: (hovered: boolean) => void;
}

export const MobileSplashHeroStage: React.FC<MobileSplashHeroStageProps> = ({
  currentHighlight,
  activeSlide,
  setActiveSlide,
  selectedGrade,
  setSelectedGrade,
  setIsHovered,
}) => {
  return (
    <main
      className="my-auto py-2 flex flex-col items-center text-center space-y-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated Teacher Avatar / Badge Halo */}
      <div className="relative">
        <motion.div
          animate={{
            scale: [1, 1.04, 1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-20 h-20 sm:w-22 sm:h-22 rounded-3xl bg-white p-1 border border-[#EFF1F5] shadow-sm flex items-center justify-center relative"
        >
          <div className="w-full h-full rounded-[20px] bg-[#F6F7FB] flex flex-col items-center justify-center relative overflow-hidden">
            <span className="text-3xl sm:text-4xl">👩‍🏫</span>
            <span className="text-[8.5px] font-sans font-bold text-[#796AEF] uppercase tracking-wider mt-0.5">
              Cherry Ma'am
            </span>
          </div>
        </motion.div>

        {/* Floating live voice badge */}
        <div className="absolute -bottom-2 -right-2 bg-white text-[#796AEF] px-2.5 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-1 shadow-xs border border-[#EFF1F5]">
          <Volume2 className="w-2.5 h-2.5 text-[#796AEF]" />
          <span>Hinglish 🎙️</span>
        </div>
      </div>

      {/* Sassy Headline & Socratic Mission */}
      <div className="space-y-1.5 max-w-xs sm:max-w-sm">
        <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#1E293B] leading-tight">
          Padhai Jo Sach Me <span className="text-[#796AEF]">Samajh Aaye</span>
        </h1>
        <p className="text-xs text-[#4A4E5A] font-medium leading-relaxed px-1">
          Your 1-on-1 AI Teacher who writes live on a digital chalkboard & solves doubts in real-time voice.
        </p>
      </div>

      {/* DYNAMIC SWIPEABLE / ANIMATED 3-CARD CAROUSEL */}
      <div className="w-full bg-white border border-[#EFF1F5] rounded-2xl p-3.5 shadow-sm text-left">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHighlight.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.3 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F6F7FB] text-[#796AEF] text-[9px] font-sans font-bold uppercase tracking-wider border border-[#EFF1F5]">
                <currentHighlight.icon className="w-3 h-3 text-[#796AEF]" />
                {currentHighlight.tag}
              </span>
              <span className="text-[9px] font-sans text-[#4A4E5A] font-semibold">
                0{activeSlide + 1} / 0{HIGHLIGHT_CAROUSEL.length}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#1E293B] tracking-tight flex items-center gap-1.5">
                {currentHighlight.title}
              </h3>
              <p className="text-xs text-[#4A4E5A] leading-relaxed mt-1 line-clamp-2">
                {currentHighlight.subtitle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Dot Indicators */}
        <div className="flex items-center justify-center gap-1.5 mt-3 pt-2.5 border-t border-[#EFF1F5]">
          {HIGHLIGHT_CAROUSEL.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === idx
                  ? "w-6 bg-[#796AEF]"
                  : "w-1.5 bg-[#EFF1F5] hover:bg-[#796AEF]/30"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 1-TAP CLASS SELECTOR CHIPS */}
      <div className="w-full space-y-1.5">
        <div className="flex items-center justify-between px-1">
          <span className="text-[9.5px] font-sans font-bold uppercase tracking-wider text-[#4A4E5A]">
            Choose Target Grade
          </span>
          <span className="text-[9.5px] font-sans text-[#796AEF] font-bold">
            {selectedGrade}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {GRADE_PRESETS.map((preset) => {
            const isSelected = selectedGrade === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedGrade(preset.id)}
                className={`py-2 px-1 rounded-xl text-center flex flex-col items-center justify-center transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-[#796AEF] text-white font-bold border-[#796AEF] shadow-xs scale-102"
                    : "bg-white text-[#4A4E5A] border-[#EFF1F5] hover:bg-slate-50 font-semibold"
                }`}
              >
                <span className="text-[10px] font-bold leading-none">
                  {preset.label.replace("Class ", "Cls ")}
                </span>
                <span
                  className={`text-[7.5px] font-sans mt-0.5 leading-none ${
                    isSelected ? "text-white/80" : "text-[#4A4E5A]/70"
                  }`}
                >
                  {preset.sub}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
};
