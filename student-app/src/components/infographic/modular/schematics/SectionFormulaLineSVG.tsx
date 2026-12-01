import React, { useState } from "react";
import { SchematicTooltipBadge } from "./SchematicTooltipBadge";

export interface SectionFormulaLineSVGProps {
  mode?: "internal_division" | "trisection" | "both";
}

/**
 * Precision Mathematical SVG Diagram matching Reference 2:
 * 1. Internal Division: A(x1, y1) --- m1 parts (green) --- P(x, y) (red) --- m2 parts (purple) --- B(x2, y2)
 * 2. Trisection: A(x1, y1) --- P (1:2) --- Q (2:1) --- B(x2, y2)
 */
export const SectionFormulaLineSVG: React.FC<SectionFormulaLineSVGProps> = ({
  mode = "both",
}) => {
  const [hoverInfo, setHoverInfo] = useState<{ label: string; detail: string } | null>(null);

  const inspect = (label: string, detail: string) => {
    setHoverInfo({ label, detail });
  };

  const clearInspect = () => {
    setHoverInfo(null);
  };

  return (
    <div className="w-full bg-slate-50/70 border border-slate-200/90 rounded-xl p-2.5 sm:p-3 my-1.5 space-y-2.5 select-none">
      {/* 1. Internal Division Setup */}
      {(mode === "internal_division" || mode === "both") && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase text-slate-500">
            <span>Visual Setup (Internal Division)</span>
            <span className="text-[#1E8449] font-bold">m₁ : m₂ Ratio Target</span>
          </div>

          <svg
            viewBox="0 0 460 72"
            className="w-full h-auto max-h-[85px] cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            onMouseLeave={clearInspect}
          >
            <rect x="2" y="2" width="456" height="68" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

            {/* Segment Ratio Labels above line */}
            <text
              x="130"
              y="22"
              fill="#1E8449"
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
              fontStyle="italic"
              onMouseEnter={() => inspect("m₁ parts", "Proportional distance weight for segment AP from left endpoint A.")}
              onClick={() => inspect("m₁ parts", "Proportional distance weight for segment AP from left endpoint A.")}
            >
              m₁ parts
            </text>
            <text
              x="315"
              y="22"
              fill="#5B2C6F"
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
              fontStyle="italic"
              onMouseEnter={() => inspect("m₂ parts", "Proportional distance weight for segment PB to right endpoint B.")}
              onClick={() => inspect("m₂ parts", "Proportional distance weight for segment PB to right endpoint B.")}
            >
              m₂ parts
            </text>

            {/* Main Connecting Line Segment AB */}
            <line x1="50" y1="36" x2="410" y2="36" stroke="#0B2545" strokeWidth="2.5" strokeLinecap="round" />

            {/* Sub-division color accents */}
            <line x1="50" y1="36" x2="220" y2="36" stroke="#1E8449" strokeWidth="3" strokeLinecap="round" />
            <line x1="220" y1="36" x2="410" y2="36" stroke="#5B2C6F" strokeWidth="3" strokeLinecap="round" />

            {/* Left Endpoint A(x1, y1) */}
            <g
              onMouseEnter={() => inspect("Endpoint A(x₁, y₁)", "First fixed line endpoint with initial coordinates.")}
              onClick={() => inspect("Endpoint A(x₁, y₁)", "First fixed line endpoint with initial coordinates.")}
            >
              <circle cx="50" cy="36" r="5" fill="#0B2545" />
              <text x="50" y="56" fill="#0B2545" fontSize="12" fontWeight="bold" textAnchor="middle">
                A(x₁, y₁)
              </text>
            </g>

            {/* Internal Dividing Point P(x, y) */}
            <g
              onMouseEnter={() => inspect("Dividing Point P(x, y)", "P = ((m₁x₂ + m₂x₁)/(m₁+m₂), (m₁y₂ + m₂y₁)/(m₁+m₂)). Weight cross-multiplies!")}
              onClick={() => inspect("Dividing Point P(x, y)", "P = ((m₁x₂ + m₂x₁)/(m₁+m₂), (m₁y₂ + m₂y₁)/(m₁+m₂)). Weight cross-multiplies!")}
            >
              <circle cx="220" cy="36" r="6" fill="#DC2626" />
              <circle cx="220" cy="36" r="9" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeOpacity="0.4" />
              <text x="220" y="20" fill="#DC2626" fontSize="12" fontWeight="black" textAnchor="middle">
                P(x, y)
              </text>
            </g>

            {/* Right Endpoint B(x2, y2) */}
            <g
              onMouseEnter={() => inspect("Endpoint B(x₂, y₂)", "Second fixed line endpoint with terminal coordinates.")}
              onClick={() => inspect("Endpoint B(x₂, y₂)", "Second fixed line endpoint with terminal coordinates.")}
            >
              <circle cx="410" cy="36" r="5" fill="#0B2545" />
              <text x="410" y="56" fill="#0B2545" fontSize="12" fontWeight="bold" textAnchor="middle">
                B(x₂, y₂)
              </text>
            </g>
          </svg>
        </div>
      )}

      {/* 2. Trisection Model (1:2 and 2:1 points) */}
      {(mode === "trisection" || mode === "both") && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase text-slate-500">
            <span>Points of Trisection Model (AP = PQ = QB)</span>
            <span className="text-purple-700 font-bold">1 : 2 and 2 : 1 Sub-divisions</span>
          </div>

          <svg
            viewBox="0 0 460 72"
            className="w-full h-auto max-h-[85px] cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            onMouseLeave={clearInspect}
          >
            <rect x="2" y="2" width="456" height="68" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

            <line x1="50" y1="36" x2="410" y2="36" stroke="#0B2545" strokeWidth="2.5" strokeLinecap="round" />

            {/* Ticks */}
            <line x1="170" y1="28" x2="170" y2="44" stroke="#16A34A" strokeWidth="2" />
            <line x1="290" y1="28" x2="290" y2="44" stroke="#16A34A" strokeWidth="2" />

            {/* Endpoint A */}
            <circle cx="50" cy="36" r="5" fill="#0B2545" />
            <text x="50" y="56" fill="#0B2545" fontSize="12" fontWeight="bold" textAnchor="middle">A(x₁, y₁)</text>

            {/* Point P (1:2) */}
            <g
              onMouseEnter={() => inspect("Point P (Ratio 1 : 2)", "First trisection marker: AP = 1 part, PB = 2 parts. P = ((x₂ + 2x₁)/3, (y₂ + 2y₁)/3).")}
              onClick={() => inspect("Point P (Ratio 1 : 2)", "First trisection marker: AP = 1 part, PB = 2 parts. P = ((x₂ + 2x₁)/3, (y₂ + 2y₁)/3).")}
            >
              <circle cx="170" cy="36" r="6" fill="#DC2626" />
              <text x="170" y="20" fill="#DC2626" fontSize="12" fontWeight="black" textAnchor="middle">P (1:2)</text>
            </g>

            {/* Point Q (2:1) */}
            <g
              onMouseEnter={() => inspect("Point Q (Ratio 2 : 1)", "Second trisection marker: AQ = 2 parts, QB = 1 part. Q = ((2x₂ + x₁)/3, (2y₂ + y₁)/3).")}
              onClick={() => inspect("Point Q (Ratio 2 : 1)", "Second trisection marker: AQ = 2 parts, QB = 1 part. Q = ((2x₂ + x₁)/3, (2y₂ + y₁)/3).")}
            >
              <circle cx="290" cy="36" r="6" fill="#DC2626" />
              <text x="290" y="20" fill="#DC2626" fontSize="12" fontWeight="black" textAnchor="middle">Q (2:1)</text>
            </g>

            {/* Endpoint B */}
            <circle cx="410" cy="36" r="5" fill="#0B2545" />
            <text x="410" y="56" fill="#0B2545" fontSize="12" fontWeight="bold" textAnchor="middle">B(x₂, y₂)</text>
          </svg>
        </div>
      )}

      {/* Interactive Micro Inspector Tooltip */}
      <SchematicTooltipBadge label={hoverInfo?.label || null} detail={hoverInfo?.detail || null} />
    </div>
  );
};
