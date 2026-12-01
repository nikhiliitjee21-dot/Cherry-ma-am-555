/**
 * useLandscapeCinema.ts
 * Dedicated custom hook for managing Horizontal Landscape Cinema Mode (75% Canvas + 25% Control Rail).
 * Detects device orientation and coordinates full-screen theater state.
 * Strict < 120 LOC.
 */
import { useState, useEffect, useCallback } from "react";

export function useLandscapeCinema() {
  const [isCinemaOpen, setIsCinemaOpen] = useState(false);
  const [isLandscapeDevice, setIsLandscapeDevice] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      const isLandscape =
        window.innerWidth > window.innerHeight && window.innerWidth >= 500;
      setIsLandscapeDevice(isLandscape);
    };

    checkOrientation();
    window.addEventListener("resize", checkOrientation);
    window.addEventListener("orientationchange", checkOrientation);

    return () => {
      window.removeEventListener("resize", checkOrientation);
      window.removeEventListener("orientationchange", checkOrientation);
    };
  }, []);

  const openCinema = useCallback(() => {
    setIsCinemaOpen(true);
    // Request full screen if available on mobile
    if (typeof document !== "undefined") {
      const el = document.documentElement;
      if (el.requestFullscreen && !document.fullscreenElement) {
        el.requestFullscreen().catch(() => {});
      }
    }
  }, []);

  const closeCinema = useCallback(() => {
    setIsCinemaOpen(false);
    if (typeof document !== "undefined" && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const toggleCinema = useCallback(() => {
    if (isCinemaOpen) {
      closeCinema();
    } else {
      openCinema();
    }
  }, [isCinemaOpen, openCinema, closeCinema]);

  return {
    isCinemaOpen,
    isLandscapeDevice,
    openCinema,
    closeCinema,
    toggleCinema,
  };
}
