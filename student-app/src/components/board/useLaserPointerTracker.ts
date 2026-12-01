/**
 * useLaserPointerTracker.ts
 * Speech-Synchronized Laser Pointer Visibility & Smooth Entrance/Fade Hook
 *
 * Implements vocal jitter smoothing:
 * - Keeps laser pointer visible during brief syllable/breath pauses (600ms grace window).
 * - Smoothly fades pointer out during extended silence or when speech finishes.
 *
 * Strict < 65 LOC, 100% modular.
 */
import { useState, useEffect, useRef } from "react";

export interface LaserPointerTrackerOptions {
  isCherrySpeaking?: boolean;
  cherryVolume?: number;
  silenceGraceMs?: number;
}

export function useLaserPointerTracker({
  isCherrySpeaking = true,
  cherryVolume = 0.05,
  silenceGraceMs = 700,
}: LaserPointerTrackerOptions = {}) {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const fadeTimerRef = useRef<NodeJS.Timeout | null>(null);

  const hasVocalEnergy = isCherrySpeaking || cherryVolume >= 0.003;

  useEffect(() => {
    if (hasVocalEnergy) {
      if (fadeTimerRef.current) {
        clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      setIsVisible(true);
    } else {
      // Teacher paused or stopped speaking; wait for grace period before fading
      if (!fadeTimerRef.current) {
        fadeTimerRef.current = setTimeout(() => {
          setIsVisible(false);
          fadeTimerRef.current = null;
        }, silenceGraceMs);
      }
    }

    return () => {
      if (fadeTimerRef.current) {
        clearTimeout(fadeTimerRef.current);
      }
    };
  }, [hasVocalEnergy, silenceGraceMs]);

  return {
    isVisible,
    visibilityClass: isVisible
      ? "opacity-100 scale-100 transition-all duration-300"
      : "opacity-0 scale-90 pointer-events-none transition-all duration-500",
  };
}

export default useLaserPointerTracker;
