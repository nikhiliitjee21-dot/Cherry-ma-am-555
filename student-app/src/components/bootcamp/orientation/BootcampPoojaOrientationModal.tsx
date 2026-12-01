/**
 * BootcampPoojaOrientationModal.tsx
 * Ultra-Clean Mobile-First Master Orientation Class Container for EDURACT Maths Bootcamp.
 * Featuring Pooja Ma'am's voice briefing, dynamic acoustic equalizer, teleprompter,
 * synchronized visual story cards, and interactive doubt Q&A pod.
 * Built with UI Pro Max "voice-first-multimodal" and "dimensional-layering" standards.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 */
import React, { useEffect } from "react";
import { ArrowLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { usePoojaMaamVoice } from "../../../hooks/usePoojaMaamVoice";
import { BOOTCAMP_ORIENTATION_CHAPTERS, POOJA_MAAM_PROFILE } from "../../../data/bootcampTeacherManifesto";
import { PoojaVoiceEqualizer } from "./PoojaVoiceEqualizer";
import { PoojaOrientationSlideCanvas } from "./PoojaOrientationSlideCanvas";
import { PoojaOrientationStoryCards } from "./PoojaOrientationStoryCards";
import { PoojaOrientationQnAPod } from "./PoojaOrientationQnAPod";

interface BootcampPoojaOrientationModalProps {
  onClose: () => void;
  onStartDay1: () => void;
  studentName?: string;
}

export const BootcampPoojaOrientationModal: React.FC<BootcampPoojaOrientationModalProps> = ({
  onClose,
  onStartDay1,
  studentName = "Student",
}) => {
  const voice = usePoojaMaamVoice();

  // Auto-play briefing on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      voice.playChapter(0);
    }, 400);

    return () => {
      clearTimeout(timer);
      voice.stop();
    };
  }, []);

  const handleFinishOrientation = () => {
    voice.stop();
    onStartDay1();
  };

  const handleClose = () => {
    voice.stop();
    onClose();
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#F6F7FB] flex flex-col overflow-hidden select-none text-slate-900 animate-fade-in font-sans md:rounded-[44px]">
      {/* 1. Slim Header (44px Compact Mobile Native) */}
      <div className="w-full h-11 min-h-[44px] max-h-[44px] px-3 sm:px-4 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shrink-0 shadow-2xs z-30 flex items-center md:rounded-t-[44px]">
        <div className="max-w-md sm:max-w-xl mx-auto w-full flex items-center justify-between gap-2">
          {/* Left: Back / Close Button */}
          <button
            type="button"
            onClick={handleClose}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 active:scale-95 transition-all text-[11px] font-bold shadow-2xs cursor-pointer min-h-[30px]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>Back</span>
          </button>

          {/* Center: Title & Mentor Badge */}
          <div className="text-center min-w-0">
            <h1 className="text-xs sm:text-[13px] font-black text-slate-900 tracking-tight leading-none flex items-center justify-center gap-1">
              <span>Bootcamp Orientation</span>
              <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
            </h1>
            <span className="text-[9.5px] font-bold text-[#796AEF] block mt-0.5">
              With {POOJA_MAAM_PROFILE.name} · Class 10 Maths
            </span>
          </div>

          {/* Right: Skip Orientation (User Freedom Rule) */}
          <button
            type="button"
            onClick={handleFinishOrientation}
            className="text-[10px] font-black text-[#5545D6] hover:text-[#4534CA] bg-purple-50 hover:bg-purple-100 border border-purple-200/80 px-2 py-1 rounded-lg transition-all cursor-pointer shrink-0 active:scale-95 min-h-[30px]"
          >
            Skip ➔
          </button>
        </div>
      </div>

      {/* 2. Scrollable Body Content with Tighter Spacing */}
      <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-2.5 sm:p-3 space-y-2 max-w-md sm:max-w-xl mx-auto w-full pb-20 sm:pb-24 text-left">
        {/* A. Animated Acoustic Equalizer & Avatar Pod */}
        <PoojaVoiceEqualizer
          isPlaying={voice.isPlaying}
          isPaused={voice.isPaused}
          currentChapter={voice.currentChapter}
          currentChapterIndex={voice.currentChapterIndex}
          totalChapters={BOOTCAMP_ORIENTATION_CHAPTERS.length}
          waveformValues={voice.waveformValues}
          progressPercent={voice.progressPercent}
          isMuted={voice.isMuted}
          onToggleMute={voice.toggleMute}
          onAvatarClick={voice.togglePlay}
        />

        {/* B. Presentation Slide Screen & Audio Transport Controls */}
        <PoojaOrientationSlideCanvas
          currentChapterIndex={voice.currentChapterIndex}
          totalChapters={BOOTCAMP_ORIENTATION_CHAPTERS.length}
          isPlaying={voice.isPlaying}
          isPaused={voice.isPaused}
          isLoadingAudio={voice.isLoadingAudio}
          isCustomSpeaking={voice.isCustomSpeaking}
          playbackSpeed={voice.playbackSpeed}
          currentSpokenText={voice.currentSpokenText}
          onTogglePlay={voice.togglePlay}
          onNextChapter={voice.nextChapter}
          onPrevChapter={voice.prevChapter}
          onSetSpeed={voice.setSpeed}
          onSelectChapter={voice.playChapter}
        />

        {/* C. 3 Synchronized Floating Story Cards */}
        <PoojaOrientationStoryCards
          currentChapterIndex={voice.currentChapterIndex}
          onSelectChapter={voice.playChapter}
        />

        {/* D. Interactive Student Doubt Q&A Pod */}
        <PoojaOrientationQnAPod
          onSpeakAnswer={voice.speakCustomText}
          isSpeaking={voice.isPlaying && voice.isCustomSpeaking}
          isLoadingAudio={voice.isLoadingAudio}
        />
      </div>

      {/* 3. Sticky Bottom Action Bar with Compact Kickoff CTA */}
      <div className="absolute bottom-0 left-0 right-0 px-3 sm:px-4 py-2 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] z-30 md:rounded-b-[44px]">
        <div className="max-w-md sm:max-w-xl mx-auto w-full">
          <button
            type="button"
            onClick={handleFinishOrientation}
            className="w-full h-11 min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#796AEF] via-[#6857DE] to-[#5545D6] hover:from-[#6D5EE5] hover:to-[#4C3DC8] active:scale-[0.98] text-white font-black text-xs sm:text-[13px] tracking-wide shadow-md shadow-[#796AEF]/25 flex items-center justify-center gap-2 cursor-pointer transition-all duration-200"
          >
            <span>Main Samjh Gaya! Day 1 Shuru Karein</span>
            <ChevronRight className="w-4 h-4 text-white stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BootcampPoojaOrientationModal;
