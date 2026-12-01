import React from "react";

export interface SvgLeaderAnnotationProps {
  pinX: number;
  pinY: number;
  kneeX: number;
  kneeY: number;
  shelfEndX: number;
  color?: string;
  title: string;
  subtitle?: string;
  textAnchor?: "start" | "end" | "middle";
  titleColor?: string;
  subtitleColor?: string;
  dotRadius?: number;
  onClick?: () => void;
  className?: string;
}

/**
 * Professional Leader Lines with Pin Dots (◉) for Medical & Engineering Schematics.
 * Renders:
 * 1. Small color-coded target pin dot (◉) at (pinX, pinY)
 * 2. Sharp 45° diagonal leader line transitioning into a horizontal shelf line (0.75px slate-400)
 * 3. Clear, legible external annotation typography outside the diagram body
 */
export const SvgLeaderAnnotation: React.FC<SvgLeaderAnnotationProps> = ({
  pinX,
  pinY,
  kneeX,
  kneeY,
  shelfEndX,
  color = "#796AEF",
  title,
  subtitle,
  textAnchor,
  titleColor = "#0F172A",
  subtitleColor = "#64748B",
  dotRadius = 2,
  onClick,
  className = "",
}) => {
  const isRightSide = shelfEndX >= kneeX;
  const resolvedAnchor = textAnchor || (isRightSide ? "start" : "end");
  const textX = isRightSide ? kneeX + 2 : kneeX - 2;
  const titleY = kneeY - 3;
  const subtitleY = kneeY + 6.5;

  return (
    <g
      className={`leader-annotation select-none ${onClick ? "cursor-pointer" : ""} ${className}`}
      onClick={onClick}
    >
      {/* 1. Target Pin Dot (◉) at Anchor Point */}
      <circle
        cx={pinX}
        cy={pinY}
        r={dotRadius + 1.8}
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="0.9"
        opacity="0.95"
      />
      <circle
        cx={pinX}
        cy={pinY}
        r={dotRadius}
        fill={color}
      />

      {/* 2. Sharp 45° Leader Line + Horizontal Shelf Line (0.75px slate-400) */}
      <path
        d={`M ${pinX} ${pinY} L ${kneeX} ${kneeY} H ${shelfEndX}`}
        fill="none"
        stroke="#94A3B8"
        strokeWidth="0.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle Terminal Tick or Accent Dot on shelf line */}
      <circle
        cx={shelfEndX}
        cy={kneeY}
        r="1"
        fill="#94A3B8"
      />

      {/* 3. External Clean Typography Labels */}
      <text
        x={textX}
        y={titleY}
        textAnchor={resolvedAnchor}
        fontSize="7.5"
        fontWeight="700"
        fill={titleColor}
        className="font-sans tracking-tight"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={textX}
          y={subtitleY}
          textAnchor={resolvedAnchor}
          fontSize="6.2"
          fontWeight="500"
          fill={subtitleColor}
          className="font-sans"
        >
          {subtitle}
        </text>
      )}
    </g>
  );
};
