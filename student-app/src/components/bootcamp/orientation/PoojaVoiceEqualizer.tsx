/**
 * PoojaVoiceEqualizer.tsx
 * 100% Ultra-Clean, Slim Single-Row Voice Equalizer & Mentor Pod for Bootcamp Orientation.
 * Reduces vertical height by >60% (~50px total) to ensure presentation slides fit mobile viewports without scrolling.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 */
import React from "react";
import { Volume2, VolumeX, Sparkles, GraduationCap } from "lucide-react";
import {
  POOJA_MAAM_PROFILE,
  OrientationChapter,
} from "../../../data/bootcampTeacherManifesto";

interface PoojaVoiceEqualizerProps {
  isPlaying: boolean;
  isPaused: boolean;
  currentChapter: OrientationChapter;
  currentChapterIndex: number;
  totalChapters: number;
  waveformValues: number[];
  progressPercent: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onAvatarClick?: () => void;
  className?: string;
}

export const PoojaVoiceEqualizer: React.FC<PoojaVoiceEqualizerProps> = ({
  isPlaying,
  isPaused,
  currentChapter,
  currentChapterIndex,
  totalChapters,
  waveformValues,
  progressPercent,
  isMuted,
  onToggleMute,
  onAvatarClick,
  className = "",
}) => {
  return (
    <div
      className={`relative bg-gradient-to-r from-[#1B1746]/95 via-[#251F58]/95 to-[#1B1746]/95 rounded-2xl border border-[#796AEF]/30 text-white shadow-sm shadow-[#1B1746]/25 backdrop-blur-xl overflow-hidden text-left select-none transition-all ${className}`}
    >
      {/* Ambient Micro Glow */}
      <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#796AEF]/20 rounded-full blur-xl pointer-events-none" />

      {/* Main Single-Row Pod: ~48px-50px height */}
      <div className="px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center justify-between gap-2 relative z-10 min-h-[46px] sm:min-h-[48px]">
        {/* Left: Avatar (32px) + Teacher Name & Chapter inlined */}
        <div
          onClick={onAvatarClick}
          className="flex items-center gap-2 min-w-0 cursor-pointer select-none group shrink"
          title="Tap to play/pause Pooja Ma'am's voice"
        >
          {/* Avatar with speaking pulse */}
          <div className="relative shrink-0">
            {isPlaying && (
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#796AEF] via-purple-400 to-emerald-400 opacity-75 blur-xs animate-pulse" />
            )}
            <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-[#796AEF] via-[#6857DE] to-[#5545D6] border border-white/40 flex items-center justify-center shadow-xs text-white">
              <GraduationCap className="w-4 h-4 text-white" />
              {/* Online status indicator dot */}
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#1E1B4B] ${
                  isPlaying ? "bg-emerald-400" : isPaused ? "bg-amber-400" : "bg-slate-400"
                }`}
              />
            </div>
          </div>

          {/* Teacher Name & Chapter Inlined Meta */}
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="text-[11.5px] sm:text-xs font-black text-white tracking-tight truncate leading-tight">
                {POOJA_MAAM_PROFILE.name}
              </h4>
              <span className="text-[9px] font-bold text-amber-300 bg-amber-400/15 border border-amber-400/25 px-1.5 py-0.2 rounded-full truncate leading-tight flex items-center gap-0.5">
                <Sparkles className="w-2.5 h-2.5 text-amber-400 shrink-0" />
                <span>Ch {currentChapterIndex + 1}/{totalChapters}</span>
              </span>
            </div>
            <p className="text-[9.5px] font-semibold text-white/70 truncate leading-tight mt-0.5">
              {isPlaying
                ? "🎙️ Live Speaking..."
                : isPaused
                ? "⏸️ Paused · Tap to resume"
                : "✨ Ready · Tap to listen"}
            </p>
          </div>
        </div>

        {/* Right Section: Compact Equalizer Bars + Micro Mute Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* 5-Bar Micro Acoustic Frequency Equalizer */}
          <div className="flex items-end justify-end gap-0.5 h-5 px-1.5 py-0.5 rounded-lg bg-black/25 border border-white/10 shrink-0">
            {waveformValues.slice(0, 5).map((heightVal, idx) => {
              const barHeightPx = Math.max(3, Math.round(heightVal * 16));
              return (
                <span
                  key={idx}
                  style={{ height: `${barHeightPx}px` }}
                  className={`w-1 rounded-full transition-all duration-100 ease-out ${
                    isPlaying
                      ? "bg-gradient-to-t from-[#796AEF] via-purple-300 to-amber-300 shadow-xs shadow-purple-500/50"
                      : isPaused
                      ? "bg-amber-400/60"
                      : "bg-white/20"
                  }`}
                />
              );
            })}
          </div>

          {/* Micro Mute/Unmute Pill */}
          <button
            type="button"
            onClick={onToggleMute}
            className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
              isMuted
                ? "bg-red-500/20 border-red-400/40 text-red-300"
                : "bg-white/10 hover:bg-white/15 border-white/15 text-white/90"
            }`}
            title={isMuted ? "Unmute Voice" : "Mute Voice"}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-emerald-300" />
            )}
          </button>
        </div>
      </div>

      {/* Flush Hairline Progress Rail (0 extra vertical height, flush at bottom edge) */}
      <div className="w-full h-[2px] bg-white/10 overflow-hidden">
        <div
          style={{ width: `${progressPercent}%` }}
          className="h-full bg-gradient-to-r from-[#796AEF] via-purple-300 to-emerald-400 transition-all duration-200"
        />
      </div>
    </div>
  );
};

export default PoojaVoiceEqualizer;
