import React from "react";

export interface CoordinateGeometrySVGProps {
  labelA?: string;
  labelB?: string;
}

export const CoordinateGeometrySVG: React.FC<CoordinateGeometrySVGProps> = ({
  labelA = "X-intercept (a, 0)",
  labelB = "Y-intercept (0, c)",
}) => {
  return (
    <div className="w-full flex items-center justify-center p-3 bg-slate-50/60 rounded-xl border border-slate-200/80">
      <svg
        viewBox="0 0 320 180"
        className="w-full max-w-[340px] h-auto select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="coord-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#64748B" />
          </marker>
        </defs>

        {/* Coordinate Grid Background */}
        <line x1="20" y1="30" x2="300" y2="30" stroke="#E2E8F0" strokeDasharray="3 3" />
        <line x1="20" y1="80" x2="300" y2="80" stroke="#E2E8F0" strokeDasharray="3 3" />
        <line x1="20" y1="130" x2="300" y2="130" stroke="#E2E8F0" strokeDasharray="3 3" />
        <line x1="90" y1="10" x2="90" y2="160" stroke="#E2E8F0" strokeDasharray="3 3" />
        <line x1="170" y1="10" x2="170" y2="160" stroke="#E2E8F0" strokeDasharray="3 3" />
        <line x1="250" y1="10" x2="250" y2="160" stroke="#E2E8F0" strokeDasharray="3 3" />

        {/* X and Y Axes */}
        <line
          x1="50"
          y1="140"
          x2="290"
          y2="140"
          stroke="#475569"
          strokeWidth="2"
          markerEnd="url(#coord-arrow)"
        />
        <line
          x1="80"
          y1="160"
          x2="80"
          y2="20"
          stroke="#475569"
          strokeWidth="2"
          markerEnd="url(#coord-arrow)"
        />

        <text x="295" y="144" fill="#334155" fontSize="11" fontWeight="bold">X</text>
        <text x="76" y="15" fill="#334155" fontSize="11" fontWeight="bold">Y</text>
        <text x="68" y="152" fill="#64748B" fontSize="10" fontWeight="bold">O</text>

        {/* Line y = mx + c */}
        <line x1="60" y1="150" x2="260" y2="30" stroke="#796AEF" strokeWidth="2.5" />

        {/* Y-Intercept Point B(0, c) */}
        <circle cx="80" cy="138" r="4" fill="#BE123C" />
        <circle cx="80" cy="138" r="7" fill="none" stroke="#BE123C" strokeWidth="1" strokeOpacity="0.4" />
        <text x="90" y="132" fill="#BE123C" fontSize="10" fontWeight="bold">
          B (0, c)
        </text>

        {/* X-Intercept Point A(a, 0) */}
        <circle cx="210" cy="60" r="4" fill="#047857" />
        <circle cx="210" cy="60" r="7" fill="none" stroke="#047857" strokeWidth="1" strokeOpacity="0.4" />
        <text x="218" y="65" fill="#047857" fontSize="10" fontWeight="bold">
          A (a, 0)
        </text>

        {/* Angle Indicator (45°) */}
        <path d="M 120 104 A 15 15 0 0 0 133 96" fill="none" stroke="#D97706" strokeWidth="1.5" />
        <text x="136" y="106" fill="#D97706" fontSize="9.5" fontWeight="bold">θ (tan θ = m)</text>

        {/* Equation Badge */}
        <rect x="180" y="24" width="90" height="22" rx="5" fill="#EEF2FF" stroke="#C7D2FE" />
        <text x="225" y="39" fill="#4338CA" fontSize="10.5" fontWeight="bold" textAnchor="middle">
          y = mx + c
        </text>
      </svg>
    </div>
  );
};
