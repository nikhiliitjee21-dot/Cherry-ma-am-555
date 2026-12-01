import React, { useState } from "react";
import { SchematicTooltipBadge } from "./SchematicTooltipBadge";

export interface PrismRefractionSVGProps {
  showCharacteristicCurve?: boolean;
}

/**
 * Precision Optical Physics SVG Diagram matching Reference 3:
 * 1. Ray Diagram: Prism ABC, apex angle A, normals N1/N2, angles i1, r1, r2, i2, and total deviation delta.
 * 2. i - delta Characteristic Parabolic Curve showing minimum deviation delta_min.
 */
export const PrismRefractionSVG: React.FC<PrismRefractionSVGProps> = ({
  showCharacteristicCurve = true,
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
        {/* 1. Ray Diagram & Terminology */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase text-slate-500">
            <span>Ray Diagram & Terminology</span>
            <span className="text-[#0B2545] font-bold">r₁ + r₂ = A</span>
          </div>

          <svg
            viewBox="0 0 280 200"
            className="w-full h-auto max-h-[190px] cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            onMouseLeave={clearInspect}
          >
            <rect x="2" y="2" width="276" height="196" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

            {/* Prism ABC Triangle */}
            <polygon
              points="140,25 40,165 240,165"
              fill="#F8FAFC"
              stroke="#0B2545"
              strokeWidth="2.5"
              onMouseEnter={() => inspect("Prism ABC", "Transparent medium bounded by inclined plane faces.")}
            />
            <text x="140" y="20" fill="#0B2545" fontSize="12" fontWeight="black" textAnchor="middle" onMouseEnter={() => inspect("Angle A", "Apex angle of the prism; r₁ + r₂ = A.")}>A</text>
            <text x="32" y="172" fill="#0B2545" fontSize="12" fontWeight="bold">B</text>
            <text x="244" y="172" fill="#0B2545" fontSize="12" fontWeight="bold">C</text>

            {/* Normal N1 (dotted line) */}
            <line x1="45" y1="55" x2="160" y2="135" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="40" y="52" fill="#64748B" fontSize="10" fontWeight="bold" onMouseEnter={() => inspect("Normal N₁", "Perpendicular to first refracting face AB.")}>N₁</text>

            {/* Normal N2 (dotted line) */}
            <line x1="235" y1="55" x2="120" y2="135" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="238" y="52" fill="#64748B" fontSize="10" fontWeight="bold" onMouseEnter={() => inspect("Normal N₂", "Perpendicular to second refracting face AC.")}>N₂</text>

            {/* Normals Intersection Point N */}
            <circle cx="140" cy="120" r="3" fill="#0B2545" onMouseEnter={() => inspect("Point N", "Inside normal vertex: ∠PNQ = 180° - A.")} />
            <text x="140" y="133" fill="#0B2545" fontSize="10" fontWeight="bold" textAnchor="middle">N</text>

            {/* Incident Ray OP */}
            <g onMouseEnter={() => inspect("Incident Ray OP", "Enters face AB at angle of incidence i₁.")} onClick={() => inspect("Incident Ray OP", "Enters face AB at angle of incidence i₁.")}>
              <line x1="25" y1="120" x2="95" y2="88" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
              <polygon points="62,102 55,108 67,105" fill="#DC2626" />
              <text x="18" y="125" fill="#DC2626" fontSize="10.5" fontWeight="bold">O</text>
              <text x="88" y="80" fill="#0B2545" fontSize="10" fontWeight="bold">P</text>
            </g>

            {/* Refracted Ray PQ inside prism */}
            <g onMouseEnter={() => inspect("Refracted Ray PQ", "Bends toward normal inside glass; parallel to base BC at δ_min.")} onClick={() => inspect("Refracted Ray PQ", "Bends toward normal inside glass; parallel to base BC at δ_min.")}>
              <line x1="95" y1="88" x2="185" y2="88" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
              <polygon points="142,88 135,84 135,92" fill="#2563EB" />
              <text x="192" y="80" fill="#0B2545" fontSize="10" fontWeight="bold">Q</text>
            </g>

            {/* Emergent Ray QR */}
            <g onMouseEnter={() => inspect("Emergent Ray QR", "Bends away from normal into air at angle i₂.")} onClick={() => inspect("Emergent Ray QR", "Bends away from normal into air at angle i₂.")}>
              <line x1="185" y1="88" x2="255" y2="120" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
              <polygon points="225,105 215,102 222,110" fill="#DC2626" />
              <text x="260" y="125" fill="#DC2626" fontSize="10.5" fontWeight="bold">R</text>
            </g>

            {/* Extended lines showing Deviation delta */}
            <g onMouseEnter={() => inspect("Angle of Deviation δ", "Net angle between incident ray OP and emergent ray QR: δ = i₁ + i₂ - A.")} onClick={() => inspect("Angle of Deviation δ", "Net angle between incident ray OP and emergent ray QR: δ = i₁ + i₂ - A.")}>
              <line x1="95" y1="88" x2="200" y2="40" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="185" y1="88" x2="155" y2="60" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 2" />
              <text x="188" y="65" fill="#1D4ED8" fontSize="13" fontWeight="black">δ</text>
            </g>

            {/* Angles Labels */}
            <text x="75" y="96" fill="#DC2626" fontSize="9.5" fontWeight="bold" onMouseEnter={() => inspect("Angle i₁", "Angle of incidence at first face.")}>i₁</text>
            <text x="108" y="98" fill="#1D4ED8" fontSize="9.5" fontWeight="bold" onMouseEnter={() => inspect("Angle r₁", "Angle of refraction inside face AB.")}>r₁</text>
            <text x="170" y="98" fill="#1D4ED8" fontSize="9.5" fontWeight="bold" onMouseEnter={() => inspect("Angle r₂", "Angle of incidence on inner face AC.")}>r₂</text>
            <text x="202" y="96" fill="#DC2626" fontSize="9.5" fontWeight="bold" onMouseEnter={() => inspect("Angle i₂", "Angle of emergence from face AC.")}>i₂</text>
          </svg>
        </div>

        {/* 2. i - delta Characteristic Parabolic Curve */}
        {showCharacteristicCurve && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase text-slate-500">
              <span>i - δ Characteristic Curve</span>
              <span className="text-[#BE123C] font-bold">δ = i₁ + i₂ - A</span>
            </div>

            <svg
              viewBox="0 0 280 200"
              className="w-full h-auto max-h-[190px] cursor-pointer"
              xmlns="http://www.w3.org/2000/svg"
              onMouseLeave={clearInspect}
            >
              <rect x="2" y="2" width="276" height="196" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

              {/* Axes */}
              <line x1="45" y1="165" x2="260" y2="165" stroke="#334155" strokeWidth="2" />
              <line x1="45" y1="165" x2="45" y2="25" stroke="#334155" strokeWidth="2" />

              <polygon points="260,165 252,161 252,169" fill="#334155" />
              <polygon points="45,25 41,33 49,33" fill="#334155" />

              <text x="260" y="180" fill="#334155" fontSize="11" fontWeight="bold" textAnchor="end">i (Angle of Incidence)</text>
              <text x="35" y="22" fill="#334155" fontSize="11" fontWeight="bold">δ (Deviation)</text>
              <text x="35" y="178" fill="#64748B" fontSize="10">O</text>

              {/* Parabolic Curve */}
              <path
                d="M 65 55 Q 145 155 240 65"
                fill="none"
                stroke="#BE123C"
                strokeWidth="2.8"
                strokeLinecap="round"
                onMouseEnter={() => inspect("i-δ Characteristic Curve", "Deviation first decreases to minimum, then increases again.")}
              />

              {/* Minimum Point (delta_min at i_min) */}
              <g onMouseEnter={() => inspect("Minimum Deviation Point δ_min", "Unique condition where ray traverses prism symmetrically: i₁ = i₂ and r₁ = r₂.")} onClick={() => inspect("Minimum Deviation Point δ_min", "Unique condition where ray traverses prism symmetrically: i₁ = i₂ and r₁ = r₂.")}>
                <circle cx="145" cy="115" r="5" fill="#BE123C" />
                <circle cx="145" cy="115" r="8" fill="none" stroke="#BE123C" strokeWidth="1.5" strokeOpacity="0.4" />
              </g>

              {/* Dotted lines to axes */}
              <line x1="45" y1="115" x2="145" y2="115" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1="145" y1="115" x2="145" y2="165" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />

              <text x="18" y="119" fill="#BE123C" fontSize="11" fontWeight="black">δ_min</text>
              <text x="145" y="180" fill="#BE123C" fontSize="11" fontWeight="bold" textAnchor="middle">i_min</text>

              <rect x="70" y="128" width="150" height="20" rx="4" fill="#FEE2E2" stroke="#FECACA" />
              <text x="145" y="142" fill="#991B1B" fontSize="9.5" fontWeight="bold" textAnchor="middle">
                At δ_min: r₁ = r₂ = A/2 and i₁ = i₂
              </text>
            </svg>
          </div>
        )}
      </div>

      {/* Interactive Micro Inspector Tooltip */}
      <SchematicTooltipBadge label={hoverInfo?.label || null} detail={hoverInfo?.detail || null} />
    </div>
  );
};
