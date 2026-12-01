import { useEffect, type MutableRefObject } from "react";

/**
 * useAudioLifecycle
 * Monitors user interactions (touch, click, keydown) and mobile tab visibility
 * to unlock and seamlessly resume suspended AudioContexts so live classroom audio never freezes.
 */
export function useAudioLifecycle(
  playbackCtxRef: MutableRefObject<AudioContext | null>,
  micCtxRef: MutableRefObject<AudioContext | null>
): void {
  useEffect(() => {
    const resumeAllContexts = () => {
      if (playbackCtxRef.current && playbackCtxRef.current.state === "suspended") {
        playbackCtxRef.current.resume().catch(() => {});
      }
      if (micCtxRef.current && micCtxRef.current.state === "suspended") {
        micCtxRef.current.resume().catch(() => {});
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        resumeAllContexts();
      }
    };

    // Global user-gesture listeners to guarantee browser autoplay audio unlock
    window.addEventListener("click", resumeAllContexts, { passive: true });
    window.addEventListener("touchstart", resumeAllContexts, { passive: true });
    window.addEventListener("keydown", resumeAllContexts, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("click", resumeAllContexts);
      window.removeEventListener("touchstart", resumeAllContexts);
      window.removeEventListener("keydown", resumeAllContexts);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [playbackCtxRef, micCtxRef]);
}
