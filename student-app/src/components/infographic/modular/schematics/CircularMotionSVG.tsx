import React from "react";
import { SvgLeaderAnnotation } from "./SvgLeaderAnnotation";

/**
 * Authentic Physics Circular Motion Vector Schematic:
 * Renders:
 * - Orbit circle with radius vector r, center O, arc displacement s = rθ
 * - Tangential velocity vector v (Sky blue)
 * - Inward centripetal force Fc and acceleration ac (Crimson red)
 * - Orthogonality right-angle marker proving Zero Work (Fc ⊥ v)
 * - Incline banking of road inset (tan θ = v²/rg)
 * - 45° professional leader lines with color-coded pin dots (◉)
 * Strict < 200 LOC, 100% modular.
 */
export const CircularMotionSVG: React.FC = () => {
  return (
    <svg
      viewBox="0 0 390 152"
      className="w-full h-auto max-h-[150px] select-none cursor-pointer"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Particle Glow Radial Gradient */}
        <radialGradient id="particleGlow" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="40%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </radialGradient>

        {/* Orbit Path Gradient */}
        <linearGradient id="orbitFade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>

        {/* Marker Arrowheads */}
        <marker id="arrowCyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <polygon points="0 0, 6 3, 0 6" fill="#0284c7" />
        </marker>
        <marker id="arrowRed" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
        </marker>
      </defs>

      {/* 1. Orbit Trajectory Circle */}
      <circle
        cx="180"
        cy="76"
        r="48"
        fill="#f8fafc"
        stroke="url(#orbitFade)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />

      {/* Center of Circle (Origin O) */}
      <circle cx="180" cy="76" r="3" fill="#0f172a" />
      <text x="175" y="87" fontSize="8" fontWeight="bold" fill="#64748b">O</text>

      {/* Horizontal Reference Axis */}
      <line x1="180" y1="76" x2="228" y2="76" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />

      {/* Angular Displacement Arc (θ) */}
      <path
        d="M 200,76 A 20 20 0 0 0 196,62"
        fill="none"
        stroke="#7c3aed"
        strokeWidth="1.4"
      />
      <text x="202" y="70" fontSize="8" fontWeight="bold" fill="#7c3aed">θ</text>

      {/* Radius Vector Line (r) */}
      <line x1="180" y1="76" x2="219" y2="48" stroke="#64748b" strokeWidth="1.5" />
      <text x="194" y="58" fontSize="8" fontWeight="bold" fill="#475569">r</text>

      {/* 2. Inward Centripetal Force Vector (Fc) */}
      <line
        x1="219"
        y1="48"
        x2="190"
        y2="69"
        stroke="#dc2626"
        strokeWidth="2.4"
        markerEnd="url(#arrowRed)"
      />

      {/* 3. Tangential Velocity Vector (v) */}
      <line
        x1="219"
        y1="48"
        x2="242"
        y2="16"
        stroke="#0284c7"
        strokeWidth="2.4"
        markerEnd="url(#arrowCyan)"
      />

      {/* Orthogonality Right-Angle Box (Fc ⊥ v ➔ Work = 0) */}
      <path
        d="M 213,44 L 217,39 L 223,43"
        fill="none"
        stroke="#d97706"
        strokeWidth="1.2"
      />

      {/* Moving Particle (Mass m) */}
      <circle cx="219" cy="48" r="6" fill="url(#particleGlow)" stroke="#ffffff" strokeWidth="1.5" />
      <text x="228" y="52" fontSize="7" fontWeight="bold" fill="#1e3a8a">m</text>

      {/* 4. Mini Banking of Road Inset (Bottom Left) */}
      <g id="bankingInset" transform="translate(18, 92)">
        <polygon points="0,32 58,32 58,14" fill="#ede9fe" stroke="#a78bfa" strokeWidth="1" />
        <path d="M 12,32 A 12 12 0 0 1 11,28" fill="none" stroke="#796aef" strokeWidth="1" />
        <text x="14" y="30" fontSize="6.5" fontWeight="bold" fill="#6d28d9">θ</text>
        {/* Vehicle block on banked road */}
        <rect x="26" y="16" width="16" height="8" rx="1.5" fill="#3b82f6" transform="rotate(-17 26 16)" />
        <text x="4" y="12" fontSize="7" fontWeight="bold" fill="#047857">Banking Angle</text>
        <text x="4" y="20" fontSize="6.2" fill="#64748b">tan θ = v²/rg</text>
      </g>

      {/* ================= 45° PROFESSIONAL LEADER ANNOTATIONS (◉) ================= */}
      {/* 1. Tangential Velocity (v = rω) */}
      <SvgLeaderAnnotation
        pinX={236}
        pinY={24}
        kneeX={254}
        kneeY={10}
        shelfEndX={330}
        color="#0284C7"
        title="Tangential Velocity"
        subtitle="(v = rω, Changes Direction)"
        titleColor="#0369A1"
      />

      {/* 2. Centripetal Force (Fc = mv²/r) */}
      <SvgLeaderAnnotation
        pinX={200}
        pinY={62}
        kneeX={220}
        kneeY={82}
        shelfEndX={300}
        color="#DC2626"
        title="Centripetal Force"
        subtitle="(Fc = mv²/r, Inward Pull)"
        titleColor="#B91C1C"
      />

      {/* 3. Work Done is Zero (Fc ⊥ v) */}
      <SvgLeaderAnnotation
        pinX={215}
        pinY={41}
        kneeX={233}
        kneeY={23}
        shelfEndX={300}
        color="#D97706"
        title="Work Done = 0 J"
        subtitle="(Fc ⊥ v, cos 90° = 0)"
        titleColor="#B45309"
      />

      {/* 4. Angular Speed & Period */}
      <SvgLeaderAnnotation
        pinX={180}
        pinY={76}
        kneeX={162}
        kneeY={58}
        shelfEndX={90}
        color="#7C3AED"
        title="Angular Velocity"
        subtitle="(ω = 2π/T = 2πf)"
        titleColor="#6D28D9"
      />

      {/* 5. Safe Turn Banking */}
      <SvgLeaderAnnotation
        pinX={52}
        pinY={112}
        kneeX={70}
        kneeY={130}
        shelfEndX={130}
        color="#059669"
        title="Safe Turn Radius"
        subtitle="(v_safe = √(μrg))"
        titleColor="#047857"
      />
    </svg>
  );
};
