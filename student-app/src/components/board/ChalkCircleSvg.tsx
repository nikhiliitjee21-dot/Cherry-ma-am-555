/**
 * ChalkCircleSvg.tsx
 * Authentic hand-drawn chalk circle, box, and underline SVG annotation.
 * Dynamically wraps around circled variables, formula terms, or keywords on the blackboard.
 *
 * Strict < 150 LOC, 100% modular architecture.
 */
import React from "react";
import { ChalkAnnotationColor, ChalkAnnotationShape } from "../../types/chalkAnnotationTypes";

export interface ChalkCircleSvgProps {
  children?: React.ReactNode;
  term?: string;
  color?: ChalkAnnotationColor;
  shape?: ChalkAnnotationShape;
  label?: string;
  isLightBg?: boolean;
}

const COLOR_MAP: Record<ChalkAnnotationColor, { stroke: string; glow: string; text: string; bg: string }> = {
  amber: { stroke: "#FCD34D", glow: "rgba(252, 211, 77, 0.45)", text: "text-amber-300", bg: "bg-amber-400/20 text-amber-200 border-amber-300/40" },
  emerald: { stroke: "#34D399", glow: "rgba(52, 211, 153, 0.45)", text: "text-emerald-400", bg: "bg-emerald-400/20 text-emerald-200 border-emerald-300/40" },
  rose: { stroke: "#FB7185", glow: "rgba(251, 113, 133, 0.45)", text: "text-rose-400", bg: "bg-rose-400/20 text-rose-200 border-rose-300/40" },
  sky: { stroke: "#BAE6FD", glow: "rgba(186, 230, 253, 0.45)", text: "text-sky-300", bg: "bg-sky-400/20 text-sky-200 border-sky-300/40" },
};

export const ChalkCircleSvg: React.FC<ChalkCircleSvgProps> = React.memo(({
  children,
  color = "amber",
  shape = "circle",
  label,
  isLightBg = false,
}) => {
  const theme = COLOR_MAP[color] || COLOR_MAP.amber;
  const strokeColor = isLightBg ? (color === "amber" ? "#D97706" : theme.stroke) : theme.stroke;

  return (
    <span className="relative inline-flex items-center justify-center mx-1 my-0.5 group select-none transition-all duration-300">
      {/* Optional Floating Chalk Callout Label */}
      {label && (
        <span
          className={`absolute -top-3.5 right-0 transform translate-x-1/4 px-1.5 py-0.2 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase border backdrop-blur-xs z-30 shadow-2xs pointer-events-none select-none animate-fade-in ${
            isLightBg ? "bg-amber-100 text-amber-900 border-amber-300" : theme.bg
          }`}
        >
          {label}
        </span>
      )}

      {/* Dynamic Animated Chalk SVG Frame with Authentic Dual-Stroke Chalk Texture */}
      <svg
        className="absolute -inset-1.5 sm:-inset-2 w-[calc(100%+12px)] sm:w-[calc(100%+16px)] h-[calc(100%+12px)] sm:h-[calc(100%+16px)] pointer-events-none overflow-visible z-10"
        viewBox="0 0 100 60"
        preserveAspectRatio="none"
      >
        {shape === "circle" && (
          <>
            {/* Primary Hand-Drawn Chalk Loop */}
            <path
              d="M 10,30 C 10,12 35,6 60,6 C 85,6 94,18 94,32 C 94,48 70,54 45,54 C 20,54 6,42 8,28 C 9,18 25,10 40,8"
              fill="none"
              stroke={strokeColor}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="260"
              strokeDashoffset="0"
              className="animate-pulse"
              style={{
                filter: isLightBg ? "drop-shadow(0 1px 2px rgba(0,0,0,0.1))" : `drop-shadow(0 0 4px ${theme.glow})`,
              }}
            />
            {/* Secondary Organic Jitter Chalk Stroke */}
            <path
              d="M 12,32 C 14,15 38,8 62,8 C 83,8 92,20 91,33 C 90,47 68,52 44,52 C 22,52 9,40 10,27"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="4 2"
              opacity={0.75}
            />
          </>
        )}

        {shape === "box" && (
          <>
            {/* Primary Chalk Box with Corner Overshoot */}
            <rect
              x="4"
              y="4"
              width="92"
              height="52"
              rx="6"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.8"
              strokeDasharray="280"
              style={{ filter: isLightBg ? "none" : `drop-shadow(0 0 4px ${theme.glow})` }}
            />
            {/* Chalk Texture Dust Dash Overlay */}
            <rect
              x="5"
              y="5"
              width="90"
              height="50"
              rx="5"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity={0.65}
            />
          </>
        )}

        {shape === "underline" && (
          <>
            {/* Dynamic Hand-Sketched Underline */}
            <path
              d="M 5,52 Q 50,57 95,51"
              fill="none"
              stroke={strokeColor}
              strokeWidth="3.2"
              strokeLinecap="round"
              style={{ filter: isLightBg ? "none" : `drop-shadow(0 0 4px ${theme.glow})` }}
            />
            <path
              d="M 8,55 Q 52,59 92,54"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity={0.7}
            />
          </>
        )}
      </svg>

      {/* Target Content (Formula Symbol or Keyword) */}
      <span className="relative z-20 font-bold px-1 transition-colors duration-200">{children}</span>
    </span>
  );
});

export default ChalkCircleSvg;
