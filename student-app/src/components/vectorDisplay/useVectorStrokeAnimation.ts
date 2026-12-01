import React, { useEffect, useRef, useCallback, useState } from "react";

interface UseVectorStrokeAnimationOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
  animationKey: number;
  rawSvg: string;
  isComplete?: boolean;
}

/**
 * Calculates accurate path/stroke length for diverse SVG geometry primitives
 */
function getGeometryLength(el: SVGGeometryElement): number {
  try {
    if (typeof el.getTotalLength === "function") {
      const len = el.getTotalLength();
      if (len > 0) return len;
    }
  } catch (_) {
    // Some browsers might throw in synthetic environments
  }

  const tag = el.tagName.toLowerCase();
  if (tag === "circle") {
    const r = parseFloat(el.getAttribute("r") || "0");
    return 2 * Math.PI * (r || 20);
  }
  if (tag === "ellipse") {
    const rx = parseFloat(el.getAttribute("rx") || "0");
    const ry = parseFloat(el.getAttribute("ry") || "0");
    return Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry))) || 100;
  }
  if (tag === "line") {
    const x1 = parseFloat(el.getAttribute("x1") || "0");
    const y1 = parseFloat(el.getAttribute("y1") || "0");
    const x2 = parseFloat(el.getAttribute("x2") || "0");
    const y2 = parseFloat(el.getAttribute("y2") || "0");
    return Math.hypot(x2 - x1, y2 - y1) || 120;
  }
  if (tag === "rect") {
    const w = parseFloat(el.getAttribute("width") || "0");
    const h = parseFloat(el.getAttribute("height") || "0");
    return 2 * ((w || 50) + (h || 50));
  }
  if (tag === "polyline" || tag === "polygon") {
    const pts = (el.getAttribute("points") || "").trim().split(/[\s,]+/);
    let total = 0;
    for (let i = 0; i < pts.length - 2; i += 2) {
      const px1 = parseFloat(pts[i]);
      const py1 = parseFloat(pts[i + 1]);
      const px2 = parseFloat(pts[i + 2]);
      const py2 = parseFloat(pts[i + 3]);
      if (!isNaN(px1) && !isNaN(px2)) {
        total += Math.hypot(px2 - px1, py2 - py1);
      }
    }
    return total > 0 ? total : 150;
  }
  return 180;
}

/**
 * useVectorStrokeAnimation
 * Progressive chalk vector drawing hook.
 * Animate SVG geometry strokes using stroke-dasharray and dashoffset with natural chalk cadence.
 * Fades in annotations/labels gracefully after lines finish.
 * Supports prefers-reduced-motion and tap-to-complete instant reveal.
 */
export function useVectorStrokeAnimation({
  containerRef,
  animationKey,
  rawSvg,
  isComplete = true,
}: UseVectorStrokeAnimationOptions) {
  const [isDrawingAnimation, setIsDrawingAnimation] = useState(false);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const completeDrawingNow = useCallback(() => {
    clearTimers();
    setIsDrawingAnimation(false);
    const container = containerRef.current;
    if (!container) return;
    const svg = container.querySelector("svg");
    if (!svg) return;

    const shapes = svg.querySelectorAll<SVGGeometryElement>(
      "path, line, circle, rect, ellipse, polyline, polygon"
    );
    shapes.forEach((shape) => {
      shape.style.strokeDasharray = "";
      shape.style.strokeDashoffset = "";
      shape.style.transition = "";
      shape.style.opacity = "1";
    });

    const texts = svg.querySelectorAll<SVGElement>("text, tspan, textPath");
    texts.forEach((text) => {
      text.style.opacity = "1";
      text.style.transition = "";
    });
  }, [clearTimers, containerRef]);

  useEffect(() => {
    clearTimers();

    const container = containerRef.current;
    if (!container) return;

    // Check accessibility prefers-reduced-motion
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      completeDrawingNow();
      return;
    }

    const svg = container.querySelector("svg");
    if (!svg) {
      // SVG might still be parsing or mounting in innerHTML, retry once after next frame
      const retryTimer = window.setTimeout(() => {
        runStrokeAnimation();
      }, 40);
      timersRef.current.push(retryTimer);
      return;
    }

    runStrokeAnimation();

    function runStrokeAnimation() {
      const currentContainer = containerRef.current;
      if (!currentContainer) return;
      const currentSvg = currentContainer.querySelector("svg");
      if (!currentSvg) return;

      const shapes: SVGGeometryElement[] = Array.from(
        currentSvg.querySelectorAll<SVGGeometryElement>(
          "path, line, circle, rect, ellipse, polyline, polygon"
        )
      );

      const texts: SVGElement[] = Array.from(
        currentSvg.querySelectorAll<SVGElement>("text, tspan, textPath")
      );

      // If no shapes exist (e.g. text-only diagram), make all texts visible immediately
      if (shapes.length === 0) {
        texts.forEach((t) => {
          t.style.opacity = "1";
        });
        setIsDrawingAnimation(false);
        return;
      }

      setIsDrawingAnimation(true);

      // Step 1: Initialize initial hidden/dash state
      const shapeLengths = shapes.map((shape) => {
        const len = Math.ceil(getGeometryLength(shape));
        shape.style.strokeDasharray = `${len} ${len}`;
        shape.style.strokeDashoffset = `${len}`;
        shape.style.transition = "none";
        return len;
      });

      // Initially hide text labels
      texts.forEach((t) => {
        t.style.opacity = "0";
        t.style.transition = "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
      });

      // Step 2: Trigger progressive draw in next animation frame
      rafRef.current = requestAnimationFrame(() => {
        let maxDurationMs = 0;

        shapes.forEach((shape, idx) => {
          const len = shapeLengths[idx];
          // Stagger each stroke naturally (max 1.2s start delay)
          const startDelaySec = Math.min(1.2, idx * 0.1);
          // Drawing duration proportional to path length: between 0.4s and 1.2s
          const durationSec = Math.min(1.2, Math.max(0.4, len / 220));
          const totalTimeMs = (startDelaySec + durationSec) * 1000;

          if (totalTimeMs > maxDurationMs) {
            maxDurationMs = totalTimeMs;
          }

          shape.style.transition = `stroke-dashoffset ${durationSec}s cubic-bezier(0.25, 1, 0.5, 1) ${startDelaySec}s, stroke 0.3s ease`;
          shape.style.strokeDashoffset = "0";
        });

        // Step 3: Graceful label fade-in once strokes are drawn
        const labelRevealDelay = Math.max(300, maxDurationMs * 0.7);
        const labelTimer = window.setTimeout(() => {
          texts.forEach((t, tIdx) => {
            const staggerTimer = window.setTimeout(() => {
              t.style.opacity = "1";
            }, tIdx * 45);
            timersRef.current.push(staggerTimer);
          });

          // Animation complete flag
          const finishTimer = window.setTimeout(() => {
            setIsDrawingAnimation(false);
          }, texts.length * 45 + 300);
          timersRef.current.push(finishTimer);
        }, labelRevealDelay);

        timersRef.current.push(labelTimer);
      });
    }

    return () => {
      clearTimers();
    };
  }, [rawSvg, animationKey, isComplete, completeDrawingNow, clearTimers, containerRef]);

  return {
    isDrawingAnimation,
    completeDrawingNow,
  };
}
