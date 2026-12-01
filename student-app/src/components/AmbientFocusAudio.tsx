import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Headphones } from "lucide-react";
import { AmbientFocusAudioProps, SoundtrackType } from "./audio/types";
import { useProceduralAudio } from "./audio/useProceduralAudio";
import { AudioPopoverPanel } from "./audio/AudioPopoverPanel";

export type { AmbientFocusAudioProps, SoundtrackType };

export default function AmbientFocusAudio({
  accentColor,
  compact = false,
}: AmbientFocusAudioProps) {
  const [isOpen, setIsOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const {
    soundtrack,
    setSoundtrack,
    focusWaveActive,
    setFocusWaveActive,
    musicVolume,
    setMusicVolume,
    waveVolume,
    setWaveVolume,
    isPlaying,
    setIsPlaying,
    resumeContext,
    togglePlay,
  } = useProceduralAudio(accentColor, canvasRef);

  const hasActiveSound = isPlaying && (focusWaveActive || soundtrack !== "none");

  return (
    <div className="relative inline-block" id="ambient-focus-audio-widget">
      {/* Headphones Activation Button */}
      <button
        onClick={() => {
          resumeContext();
          setIsOpen(!isOpen);
        }}
        className={`${
          compact
            ? "w-8 h-8 xs:w-8.5 xs:h-8.5 sm:w-10 sm:h-10 rounded-xl bg-white border border-slate-200/90 shadow-2xs"
            : "p-2 rounded-xl bg-white border border-slate-200"
        } active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center relative shrink-0 ${
          isOpen
            ? "bg-slate-100 text-[#0a3641] border-slate-300 ring-2 ring-[#0a3641]/10"
            : hasActiveSound
            ? "bg-emerald-50 text-emerald-700 font-bold border-emerald-300"
            : "text-slate-700 hover:bg-slate-100 hover:text-[#0a3641]"
        }`}
        title="Study Focus & Background Sounds 🎧"
      >
        <Headphones
          className={`${
            compact
              ? "w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-4.5 sm:h-4.5"
              : "w-4.5 h-4.5"
          } ${hasActiveSound ? "animate-bounce-short" : ""}`}
        />
        {hasActiveSound && (
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
        )}
      </button>

      {/* Popover Floating Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
            >
              <AudioPopoverPanel
                isPlaying={isPlaying}
                onTogglePlay={togglePlay}
                soundtrack={soundtrack}
                onSelectSoundtrack={(st) => {
                  resumeContext();
                  setSoundtrack(st);
                  if (!isPlaying) setIsPlaying(true);
                }}
                musicVolume={musicVolume}
                onChangeMusicVolume={setMusicVolume}
                focusWaveActive={focusWaveActive}
                onToggleFocusWave={() => {
                  resumeContext();
                  setFocusWaveActive(!focusWaveActive);
                  if (!isPlaying) setIsPlaying(true);
                }}
                waveVolume={waveVolume}
                onChangeWaveVolume={setWaveVolume}
                canvasRef={canvasRef}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
