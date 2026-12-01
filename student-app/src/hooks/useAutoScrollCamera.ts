import { useRef, useCallback, useEffect } from 'react';
import { UkelBoardItem } from '../types/ukelBoard';

export interface UseAutoScrollCameraOptions {
  viewportHeight: number;
  items: UkelBoardItem[];
  currentMaxY: number;
  scrollY: number;
  setScrollY: (y: number) => void;
  isWriting?: boolean;
  userImmunityDurationMs?: number; // default: 5000ms
  scrollDurationMs?: number;       // default: 350ms
}

/**
 * Smart Bounding-Box Auto-Follow Camera Hook
 * Replicates exact Ukel algorithm (nj function) from Chunk 3379:
 * - 5s User touch immunity
 * - 75% Viewport trigger
 * - Tall diagram protection
 * - 350ms Cubic ease-out animation
 */
export function useAutoScrollCamera({
  viewportHeight,
  items,
  currentMaxY,
  scrollY,
  setScrollY,
  isWriting = false,
  userImmunityDurationMs = 5000,
  scrollDurationMs = 350,
}: UseAutoScrollCameraOptions) {
  const lastUserInteractionTime = useRef<number>(0);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const targetScrollYRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Glitch 2 Phase 1: Dedicated RAF lerp loop for smooth 60fps/120fps stream tracking
  const streamTargetYRef = useRef<number | null>(null);
  const streamAnimFrameRef = useRef<number | null>(null);

  // Glitch 3 Phase 1: Track active stroke state to lock out premature post-block settles
  const isWritingRef = useRef<boolean>(isWriting);
  isWritingRef.current = isWriting;

  // Glitch 3 Phase 2: Explicit camera lifecycle state machine ('idle' | 'streaming' | 'settling')
  const cameraModeRef = useRef<'idle' | 'streaming' | 'settling'>('idle');

  const scrollYRef = useRef<number>(scrollY);
  scrollYRef.current = scrollY;

  const currentMaxYRef = useRef<number>(currentMaxY);
  currentMaxYRef.current = currentMaxY;

  const viewportHeightRef = useRef<number>(viewportHeight);
  viewportHeightRef.current = viewportHeight;

  const itemsRef = useRef<UkelBoardItem[]>(items);
  itemsRef.current = items;

  /**
   * Continuous RAF step for live stream following at native display refresh rates
   */
  const runStreamFollowStep = useCallback(() => {
    // 1. Immunity check
    if (Date.now() - lastUserInteractionTime.current < userImmunityDurationMs) {
      streamTargetYRef.current = null;
      streamAnimFrameRef.current = null;
      cameraModeRef.current = 'idle';
      return;
    }

    if (streamTargetYRef.current === null) {
      streamAnimFrameRef.current = null;
      cameraModeRef.current = 'idle';
      return;
    }

    const currentY = scrollYRef.current;
    const targetY = streamTargetYRef.current;
    const diff = targetY - currentY;

    // Sub-pixel snapping
    if (Math.abs(diff) <= 0.5) {
      scrollYRef.current = targetY;
      setScrollY(targetY);
      streamTargetYRef.current = null;
      streamAnimFrameRef.current = null;
      cameraModeRef.current = 'idle';
      return;
    }

    // Exponential smoothing / lerp at native refresh rate (60Hz / 120Hz)
    // 0.14 lerp factor delivers fluid follow without lag or jitter
    const nextY = currentY + diff * 0.14;
    scrollYRef.current = nextY;
    setScrollY(nextY);

    streamAnimFrameRef.current = requestAnimationFrame(runStreamFollowStep);
  }, [setScrollY, userImmunityDurationMs]);

  /**
   * Call whenever user touches or drags the whiteboard
   */
  const notifyUserInteraction = useCallback(() => {
    lastUserInteractionTime.current = Date.now();
    targetScrollYRef.current = null;
    streamTargetYRef.current = null;
    cameraModeRef.current = 'idle';
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (streamAnimFrameRef.current) {
      cancelAnimationFrame(streamAnimFrameRef.current);
      streamAnimFrameRef.current = null;
    }
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
      debounceTimer.current = null;
    }
  }, []);

  /**
   * Clears user immunity (e.g. on new topic switch or board reset)
   */
  const resetImmunity = useCallback(() => {
    lastUserInteractionTime.current = 0;
  }, []);

  /**
   * Channel 1: Real-time non-blocking stream follow during live typing.
   * Feeds target coordinates into the native RAF interpolation loop.
   */
  const followActiveStream = useCallback(
    (cursorY: number) => {
      // 1. Immunity check
      if (Date.now() - lastUserInteractionTime.current < userImmunityDurationMs) {
        return;
      }

      // Glitch 3 Phase 1: Always clear any lingering debounceTimer from a previously completed item!
      // This stops any delayed post-block settle from suddenly firing midway through active typing.
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
        debounceTimer.current = null;
      }

      const vh = viewportHeightRef.current;
      if (cursorY <= 60 || vh <= 0) return;

      const currentScroll = scrollYRef.current;
      // Soft trigger boundary: 72% of visible screen
      const lowerThreshold = currentScroll + 0.72 * vh;

      if (cursorY > lowerThreshold) {
        cameraModeRef.current = 'streaming';

        // Handshake: If Channel 2 post-block settle is animating, smoothly cancel it
        // so stream follow takes over seamlessly from exact current scroll position
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
          animationFrameRef.current = null;
          targetScrollYRef.current = null;
        }

        // Target: keep cursor at 70% of viewport height (30% above bottom)
        const targetY = Math.max(0, cursorY - 0.70 * vh);

        // Only scroll downward if new target exceeds current scroll
        if (targetY > currentScroll + 2) {
          streamTargetYRef.current = Math.max(streamTargetYRef.current ?? currentScroll, targetY);

          if (streamAnimFrameRef.current === null) {
            streamAnimFrameRef.current = requestAnimationFrame(runStreamFollowStep);
          }
        }
      }
    },
    [runStreamFollowStep, userImmunityDurationMs]
  );

  /**
   * Channel 2: Ukel's exact nj post-stroke / post-block settlement algorithm.
   * Runs 150ms after typing/diagram placement pauses.
   */
  const settleAutoScroll = useCallback(
    (overrideMaxY?: number) => {
      // 1. Immunity check: If student recently touched the board, don't interrupt them
      if (Date.now() - lastUserInteractionTime.current < userImmunityDurationMs) {
        return;
      }

      // Glitch 3 Phase 1: If writing is actively in progress and no explicit overrideMaxY was provided,
      // let the active stream follow handle camera tracking and don't schedule premature settle.
      if (isWritingRef.current && overrideMaxY === undefined) {
        return;
      }

      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }

      debounceTimer.current = setTimeout(() => {
        const maxY = overrideMaxY !== undefined ? overrideMaxY : currentMaxYRef.current;
        const vh = viewportHeightRef.current;
        if (maxY <= 60 || vh <= 0) return;

        // Handshake: Stop Channel 1 stream follow if still running to prevent dual-animation fighting
        if (streamAnimFrameRef.current) {
          cancelAnimationFrame(streamAnimFrameRef.current);
          streamAnimFrameRef.current = null;
          streamTargetYRef.current = null;
        }

        const currentScroll = scrollYRef.current;

        // 2. Trigger condition: If active writing reaches beyond 75% of viewport
        if (maxY > currentScroll + 0.75 * vh) {
          // Target: keep active line at roughly 30% above bottom
          let targetY = maxY - 0.3 * vh;

          // 3. Tall item protection (e.g. diagrams or long derivations)
          const tallThreshold = 0.25 * vh;
          const lowerBound = maxY - 0.5 * vh;
          let tallItemTopY: number | null = null;

          for (const item of itemsRef.current) {
            const itemBottom = item.y + item.height;
            if (item.height > tallThreshold && itemBottom > lowerBound) {
              tallItemTopY = tallItemTopY === null ? item.y : Math.min(tallItemTopY, item.y);
            }
          }

          if (tallItemTopY !== null) {
            targetY = Math.min(targetY, tallItemTopY - 40);
          }

          const startY = scrollYRef.current;
          const endY = Math.max(0, targetY);

          // If delta is negligible, snap cleanly and return to idle without redundant animation
          if (Math.abs(endY - startY) < 5) {
            if (endY !== startY) {
              scrollYRef.current = endY;
              setScrollY(endY);
            }
            cameraModeRef.current = 'idle';
            return;
          }

          cameraModeRef.current = 'settling';
          targetScrollYRef.current = endY;
          const startTime = performance.now();

          if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
          }

          // 4. Smooth cubic ease-out animation: 1 - Math.pow(1 - progress, 3)
          const animate = (now: number) => {
            const progress = Math.min(1, (now - startTime) / scrollDurationMs);
            const eased = 1 - Math.pow(1 - progress, 3);
            const newScroll = startY + (endY - startY) * eased;

            scrollYRef.current = newScroll;
            setScrollY(newScroll);

            if (progress < 1) {
              animationFrameRef.current = requestAnimationFrame(animate);
            } else {
              targetScrollYRef.current = null;
              animationFrameRef.current = null;
              cameraModeRef.current = 'idle';
            }
          };

          animationFrameRef.current = requestAnimationFrame(animate);
        } else {
          cameraModeRef.current = 'idle';
        }
      }, 150);
    },
    [scrollDurationMs, setScrollY, userImmunityDurationMs]
  );

  // Clean up on unmount
  useEffect(() => {
    return () => {
      cameraModeRef.current = 'idle';
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (streamAnimFrameRef.current) cancelAnimationFrame(streamAnimFrameRef.current);
    };
  }, []);

  return {
    triggerAutoScroll: settleAutoScroll,
    settleAutoScroll,
    followActiveStream,
    notifyUserInteraction,
    resetImmunity,
    getCameraMode: () => cameraModeRef.current,
  };
}
