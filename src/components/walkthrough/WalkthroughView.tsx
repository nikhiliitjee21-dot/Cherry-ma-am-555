import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getTranslations } from "../../utils/i18n";
import { IntroSlideData, INTRO_SLIDES, IntroWalkthroughScreenProps } from "./walkthroughTypes";
import { TeacherInfograph } from "./TeacherInfograph";
import { LabInfograph } from "./LabInfograph";
import { RadarInfograph } from "./RadarInfograph";
import { WalkthroughControls } from "./WalkthroughControls";

export const WalkthroughView: React.FC<IntroWalkthroughScreenProps> = ({
  onComplete,
  onSkip,
  mediumOfLearning,
}) => {
  const t = getTranslations(mediumOfLearning);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const localizedSlides: IntroSlideData[] = [
    {
      id: "live-teacher",
      stepNumber: 1,
      title: t.walkthrough1Title,
      subtitle: t.walkthrough1Subtitle,
    },
    {
      id: "stem-lab",
      stepNumber: 2,
      title: t.walkthrough2Title,
      subtitle: t.walkthrough2Subtitle,
    },
    {
      id: "pyq-radar",
      stepNumber: 3,
      title: t.walkthrough3Title,
      subtitle: t.walkthrough3Subtitle,
    },
  ];

  const slide = localizedSlides[currentSlideIndex] || INTRO_SLIDES[currentSlideIndex];
  const isLastSlide = currentSlideIndex === localizedSlides.length - 1;

  const handleNext = () => {
    if (isLastSlide) {
      onComplete();
    } else {
      setCurrentSlideIndex((prev) => prev + 1);
    }
  };

  return (
    <div
      id="intro-walkthrough-screen"
      className="w-full h-full min-h-full flex-1 bg-[#F8FAFC] text-[#1E293B] flex flex-col justify-between relative overflow-hidden select-none"
    >
      {/* Dynamic Ambient Background Aura Rings matching active slide theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          key={`ambient-glow-${currentSlideIndex}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: [0.15, 0.28, 0.15],
            scale: [1, 1.18, 1],
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full blur-3xl ${
            currentSlideIndex === 0
              ? "bg-[#796AEF]"
              : currentSlideIndex === 1
              ? "bg-cyan-500"
              : "bg-emerald-500"
          }`}
        />
        {/* Subtle Ambient Dot Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(#1E293B 1px, transparent 1px)",
            backgroundSize: "24px 24px"
          }}
        />
      </div>

      {/* Centered Mobile App Container */}
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-between px-5 pt-4 pb-6 z-10 relative">
        
        {/* MAIN SLIDE INFOGRAPH + MINIMAL TEXT CONTENT */}
        <div className="flex-1 flex flex-col justify-center my-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="space-y-4"
            >
              {/* TOP ~55% AREA: RICH INFOGRAPH ARTWORK */}
              <div className="w-full flex items-center justify-center">
                {currentSlideIndex === 0 && <TeacherInfograph />}
                {currentSlideIndex === 1 && <LabInfograph />}
                {currentSlideIndex === 2 && <RadarInfograph />}
              </div>

              {/* MIDDLE AREA: CLEAN, BOLD TITLE + CONCISE 1-2 LINE SUBTITLE */}
              <div className="text-center px-2 space-y-2 pt-1">
                <h2 className="text-xl sm:text-2xl font-black text-[#1E293B] tracking-tight leading-tight">
                  {slide.title}
                </h2>
                <p className="text-xs sm:text-sm font-medium leading-relaxed text-[#4A4E5A] max-w-[310px] mx-auto">
                  {slide.subtitle}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BOTTOM NAVIGATION BAR */}
        <WalkthroughControls
          isLastSlide={isLastSlide}
          currentSlideIndex={currentSlideIndex}
          slides={localizedSlides}
          onSkip={onSkip}
          onNext={handleNext}
          onSelectSlide={setCurrentSlideIndex}
          skipLabel={t.skip}
          nextLabel={t.next}
          getStartedLabel={t.getStarted}
        />

      </div>
    </div>
  );
};
