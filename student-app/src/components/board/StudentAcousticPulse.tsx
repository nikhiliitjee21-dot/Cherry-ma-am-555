/**
 * StudentAcousticPulse.tsx
 * Subtle visual acoustic feedback indicator rendered on the digital blackboard canvas.
 *
 * Visualizes:
 * 1. Live student voice activity (RMS volume) with responsive mint-chalk waveform bars.
 * 2. 800ms turn-taking silence buffer ("Thinking / Processing...") so the student has
 *    instant feedback that their voice registered and Cherry Ma'am is preparing her response.
 *
 * Strict < 120 LOC, 100% modular architecture.
 */

import React, { useState, useEffect, useRef } from "react";
import { Mic, Sparkles } from "lucide-react";

interface StudentAcousticPulseProps {
  userVolume?: number;
  state: string;
  isNotebook?: boolean;
  isPaused?: boolean;
}

export const StudentAcousticPulse: React.FC<StudentAcousticPulseProps> = React.memo(({
  userVolume = 0,
  state,
  isNotebook = false,
  isPaused = false,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inSilenceBuffer, setInSilenceBuffer] = useState(false);
  const silenceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (state === "disconnected" || state === "error" || isPaused) {
      setIsSpeaking(false);
      setInSilenceBuffer(false);
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      return;
    }

    if (userVolume > 0.025) {
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }
      setIsSpeaking(true);
      setInSilenceBuffer(false);
    } else if (isSpeaking) {
      setIsSpeaking(false);
      setInSilenceBuffer(true);
      silenceTimerRef.current = setTimeout(() => {
        setInSilenceBuffer(false);
        silenceTimerRef.current = null;
      }, 850);
    }
  }, [userVolume, state, isPaused, isSpeaking]);

  useEffect(() => {
    return () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };
  }, []);

  const isVisible = isSpeaking || inSilenceBuffer;

  if (!isVisible) return null;

  // Compute 4 normalized bar heights based on current audio level
  const baseScale = Math.min(1, Math.max(0.15, userVolume * 4));
  const barHeights = [
    Math.round(baseScale * 14 + 4),
    Math.round(baseScale * 20 + 6),
    Math.round(baseScale * 18 + 5),
    Math.round(baseScale * 12 + 4),
  ];

  return (
    <div
      className={`absolute bottom-3.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none select-none transition-all duration-300 ease-out transform ${
        isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2"
      }`}
    >
      <div
        className={`flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border shadow-lg backdrop-blur-md transition-colors ${
          isNotebook
            ? "bg-white/95 border-[#796AEF]/30 text-[#796AEF] shadow-[#796AEF]/10"
            : "bg-[#06150F]/90 border-[#34D399]/40 text-[#34D399] shadow-[0_4px_20px_rgba(52,211,153,0.18)]"
        }`}
      >
        {isSpeaking ? (
          <>
            <Mic className="w-3.5 h-3.5 animate-pulse shrink-0" />
            <div className="flex items-center gap-0.75 h-5 px-0.5">
              {barHeights.map((h, i) => (
                <span
                  key={i}
                  className={`w-0.75 rounded-full transition-all duration-75 ${
                    isNotebook ? "bg-[#796AEF]" : "bg-[#34D399]"
                  }`}
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold tracking-wide font-mono">
              Listening to you...
            </span>
          </>
        ) : (
          <>
            <Sparkles className="w-3.5 h-3.5 animate-spin shrink-0 text-amber-300" style={{ animationDuration: "3s" }} />
            <span className="text-[11px] font-medium tracking-wide font-mono opacity-90">
              Cherry Ma&apos;am is thinking...
            </span>
          </>
        )}
      </div>
    </div>
  );
});

StudentAcousticPulse.displayName = "StudentAcousticPulse";
