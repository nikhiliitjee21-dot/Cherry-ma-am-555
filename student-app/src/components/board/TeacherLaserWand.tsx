/**
 * TeacherLaserWand.tsx
 * Standalone animated glowing laser dot & teacher chalk pointer wand.
 * Visually directs the student's eyes directly to the active formula or spoken line.
 *
 * Strict < 70 LOC, 100% modular.
 */
import React from "react";
import { useLaserPointerTracker } from "./useLaserPointerTracker";

export interface TeacherLaserWandProps {
  label?: string;
  isLightBg?: boolean;
  compact?: boolean;
  isCherrySpeaking?: boolean;
  cherryVolume?: number;
  enableSpeechSync?: boolean;
}

export const TeacherLaserWand: React.FC<TeacherLaserWandProps> = React.memo(({
  label = "Active Focus",
  isLightBg = false,
  compact = false,
  isCherrySpeaking = true,
  cherryVolume = 0.05,
  enableSpeechSync = false,
}) => {
  const { visibilityClass } = useLaserPointerTracker({
    isCherrySpeaking: enableSpeechSync ? isCherrySpeaking : true,
    cherryVolume: enableSpeechSync ? cherryVolume : 0.05,
  });

  return (
    <span
      className={`inline-flex items-center gap-1.5 select-none pointer-events-none transition-all duration-300 ${visibilityClass}`}
      aria-label="Teacher laser pointer"
    >
      {/* Glowing Dual-Ring Laser Core */}
      <span className="relative flex items-center justify-center w-4 h-4">
        {/* Pulsing Outer Halo */}
        <span
          className={`absolute w-3.5 h-3.5 rounded-full animate-ping opacity-75 ${
            isLightBg ? "bg-amber-500" : "bg-[#FCD34D]"
          }`}
        />
        {/* Laser Radiance Aura */}
        <span
          className={`absolute w-3 h-3 rounded-full blur-[2px] ${
            isLightBg ? "bg-amber-400/80" : "bg-[#FCD34D]/90 shadow-[0_0_10px_#FCD34D]"
          }`}
        />
        {/* Core Laser Dot */}
        <span
          className={`relative w-2 h-2 rounded-full border border-white/80 ${
            isLightBg ? "bg-amber-600" : "bg-white shadow-[0_0_6px_#ffffff]"
          }`}
        />
      </span>

      {/* Optional Compact Teacher Wand Badge */}
      {!compact && (
        <span
          className={`text-[9.5px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm transition-all duration-300 ${
            isLightBg
              ? "bg-amber-100 text-amber-900 border border-amber-300/80 shadow-xs"
              : "bg-amber-400/20 text-[#FCD34D] border border-amber-400/40 shadow-xs backdrop-blur-xs"
          }`}
        >
          👉 {label}
        </span>
      )}
    </span>
  );
});

export default TeacherLaserWand;
