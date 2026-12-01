import React, { useState } from "react";
import { SchematicTooltipBadge } from "./SchematicTooltipBadge";
import { SvgLeaderAnnotation } from "./SvgLeaderAnnotation";

export interface ChemistryApparatusHaberSVGProps {
  mode?: "apparatus" | "haber_flowchart" | "both";
}

/**
 * Precision Chemical Apparatus & Flowchart SVG Diagram:
 * 1. Lab Apparatus: Slanting round-bottom flask, Bunsen burner, drying tube with CaO, gas jar collecting NH3.
 * 2. Haber Industrial Process Flowchart: N2/H2 -> Purification -> Mixing -> Reactor -> Condenser -> Liquefied NH3 + Recycle.
 * 3. Professional 45° leader lines with color-coded pin dots (◉).
 */
export const ChemistryApparatusHaberSVG: React.FC<ChemistryApparatusHaberSVGProps> = ({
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
      {/* 1. Laboratory Preparation Apparatus */}
      {(mode === "apparatus" || mode === "both") && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase text-slate-500">
            <span>Laboratory Setup (Ammonia Synthesis)</span>
            <span className="text-blue-700 font-bold">2NH₄Cl + Ca(OH)₂ ➔ 2NH₃ + CaCl₂ + 2H₂O</span>
          </div>

          <svg
            viewBox="0 0 470 152"
            className="w-full h-auto max-h-[148px] cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            onMouseLeave={clearInspect}
          >
            <rect x="2" y="2" width="466" height="148" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

            {/* Stand & Bunsen Burner */}
            <g onMouseEnter={() => inspect("Bunsen Burner", "Provides gentle heat to drive endothermic gas generation.")} onClick={() => inspect("Bunsen Burner", "Provides gentle heat to drive endothermic gas generation.")}>
              <rect x="50" y="132" width="45" height="6" rx="2" fill="#475569" />
              <rect x="70" y="102" width="5" height="30" fill="#64748B" />
              <polygon points="72,102 68,89 76,89" fill="#F59E0B" />
              <polygon points="72,100 70,93 74,93" fill="#EF4444" />
            </g>

            {/* Slanting Round Bottom Flask */}
            <g
              transform="translate(65, 42) rotate(-25)"
              onMouseEnter={() => inspect("Slanting Flask", "Tilted downward so condensed water vapor does not trickle back and crack hot glass.")}
              onClick={() => inspect("Slanting Flask", "Tilted downward so condensed water vapor does not trickle back and crack hot glass.")}
            >
              <circle cx="35" cy="35" r="22" fill="#E2E8F0" stroke="#334155" strokeWidth="1.8" />
              <rect x="45" y="28" width="30" height="14" fill="#E2E8F0" stroke="#334155" strokeWidth="1.8" />
              <ellipse cx="25" cy="42" rx="12" ry="6" fill="#94A3B8" />
            </g>

            {/* Connecting Delivery Tube */}
            <path d="M 125 65 L 180 65" fill="none" stroke="#0284C7" strokeWidth="3.5" />

            {/* Horizontal Drying Tube with CaO Lumps */}
            <g
              onMouseEnter={() => inspect("Quicklime Drying Tube (CaO)", "Basic oxide that removes water vapor without reacting chemically with basic ammonia.")}
              onClick={() => inspect("Quicklime Drying Tube (CaO)", "Basic oxide that removes water vapor without reacting chemically with basic ammonia.")}
            >
              <rect x="180" y="55" width="90" height="20" rx="4" fill="#F1F5F9" stroke="#334155" strokeWidth="1.8" />
              <circle cx="195" cy="65" r="4" fill="#CBD5E1" />
              <circle cx="210" cy="62" r="4.5" fill="#94A3B8" />
              <circle cx="225" cy="67" r="4" fill="#CBD5E1" />
              <circle cx="240" cy="63" r="4.5" fill="#94A3B8" />
              <circle cx="255" cy="65" r="4" fill="#CBD5E1" />
            </g>

            {/* Connecting Tube from Dryer to Inverted Gas Jar */}
            <path d="M 270 65 L 340 65 L 340 105" fill="none" stroke="#0284C7" strokeWidth="3" />

            {/* Inverted Gas Jar collecting NH3 by downward displacement */}
            <g
              onMouseEnter={() => inspect("Inverted Gas Jar", "Collected by downward displacement of air (lighter than air, highly soluble in water).")}
              onClick={() => inspect("Inverted Gas Jar", "Collected by downward displacement of air (lighter than air, highly soluble in water).")}
            >
              <rect x="315" y="66" width="50" height="70" rx="4" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
              <rect x="310" y="134" width="60" height="5" fill="#0284C7" />
              <text x="340" y="108" fill="#0369A1" fontSize="12" fontWeight="black" textAnchor="middle">NH₃</text>
            </g>

            {/* Downward Air Displacement Indicator Arrow */}
            <path d="M 390 82 L 390 120" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 3" />
            <polygon points="390,123 386,115 394,115" fill="#DC2626" />
            <text x="400" y="104" fill="#DC2626" fontSize="8" fontWeight="bold">Air Out</text>

            {/* ================= 45° PROFESSIONAL LEADER ANNOTATIONS (◉) ================= */}
            {/* 1. Slanting Flask */}
            <SvgLeaderAnnotation
              pinX={80}
              pinY={50}
              kneeX={60}
              kneeY={30}
              shelfEndX={8}
              color="#2563EB"
              title="Slanting Flask"
              subtitle="(Prevents Glass Cracking)"
              titleColor="#1E40AF"
              onClick={() => inspect("Slanting Flask", "Tilted downward so condensed water vapor does not crack hot glass.")}
            />

            {/* 2. Drying Tube (CaO Quicklime) */}
            <SvgLeaderAnnotation
              pinX={225}
              pinY={55}
              kneeX={245}
              kneeY={35}
              shelfEndX={330}
              color="#0284C7"
              title="Drying Tube (CaO)"
              subtitle="(Basic Quicklime Lumps)"
              titleColor="#0369A1"
              onClick={() => inspect("Quicklime Drying Tube (CaO)", "Basic oxide that absorbs water without reacting with basic NH3.")}
            />

            {/* 3. Inverted Gas Jar */}
            <SvgLeaderAnnotation
              pinX={340}
              pinY={70}
              kneeX={362}
              kneeY={48}
              shelfEndX={450}
              color="#7C3AED"
              title="Inverted Gas Jar"
              subtitle="(Downward Air Displacement)"
              titleColor="#6D28D9"
              onClick={() => inspect("Inverted Gas Jar", "Collected by downward displacement of air (lighter than air).")}
            />
          </svg>
        </div>
      )}

      {/* 2. Haber's Industrial Process Flowchart */}
      {(mode === "haber_flowchart" || mode === "both") && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase text-slate-500">
            <span>Haber Process Industrial Circuit</span>
            <span className="text-amber-700 font-bold">N₂ + 3H₂ ⇌ 2NH₃ (Exothermic)</span>
          </div>

          <svg
            viewBox="0 0 460 120"
            className="w-full h-auto max-h-[120px] cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            onMouseLeave={clearInspect}
          >
            <rect x="2" y="2" width="456" height="116" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

            {/* Reactant Feed Boxes */}
            <g onMouseEnter={() => inspect("Feed: N₂ & H₂", "Liquid air nitrogen and Bosch-process hydrogen mixed in 1:3 volume ratio.")}>
              <rect x="15" y="15" width="45" height="35" rx="4" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.5" />
              <text x="37" y="32" fill="#15803D" fontSize="11" fontWeight="bold" textAnchor="middle">N₂</text>
              <text x="37" y="44" fill="#166534" fontSize="7.5" textAnchor="middle">1 Vol</text>

              <rect x="15" y="60" width="45" height="35" rx="4" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.5" />
              <text x="37" y="77" fill="#15803D" fontSize="11" fontWeight="bold" textAnchor="middle">H₂</text>
              <text x="37" y="89" fill="#166534" fontSize="7.5" textAnchor="middle">3 Vol</text>
            </g>

            {/* Purification & Compression */}
            <g onMouseEnter={() => inspect("Purifier & Compressor", "Removes catalyst poisons (CO, CO₂, H₂S) and compresses gases to >200 atm.")}>
              <line x1="60" y1="32" x2="85" y2="48" stroke="#475569" strokeWidth="1.5" />
              <line x1="60" y1="77" x2="85" y2="60" stroke="#475569" strokeWidth="1.5" />
              <rect x="85" y="38" width="70" height="34" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <text x="120" y="52" fill="#92400E" fontSize="9" fontWeight="bold" textAnchor="middle">Purification &</text>
              <text x="120" y="64" fill="#92400E" fontSize="8.5" textAnchor="middle">Compression</text>
            </g>

            {/* Catalytic Reactor */}
            <g onMouseEnter={() => inspect("Catalytic Reactor (450°-500°C, 250 atm)", "Finely divided Fe catalyst + Mo promoter facilitates reversible exothermic synthesis.")}>
              <line x1="155" y1="55" x2="185" y2="55" stroke="#475569" strokeWidth="1.8" />
              <polygon points="185,55 178,51 178,59" fill="#475569" />
              <rect x="185" y="25" width="85" height="60" rx="6" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
              <text x="227" y="42" fill="#0F172A" fontSize="9.5" fontWeight="black" textAnchor="middle">Catalytic Reactor</text>
              <text x="227" y="55" fill="#DC2626" fontSize="8.5" fontWeight="bold" textAnchor="middle">450°C - 500°C</text>
              <text x="227" y="66" fill="#0369A1" fontSize="8" fontWeight="bold" textAnchor="middle">200-250 atm</text>
              <text x="227" y="77" fill="#475569" fontSize="7.5" textAnchor="middle">Fe + Mo Promoter</text>
            </g>

            {/* Cooling Condenser */}
            <g onMouseEnter={() => inspect("Cooling Condenser", "Cooled to -33°C to liquefy ammonia while unreacted N₂ and H₂ stay gaseous.")}>
              <line x1="270" y1="55" x2="300" y2="55" stroke="#475569" strokeWidth="1.8" />
              <polygon points="300,55 293,51 293,59" fill="#475569" />
              <rect x="300" y="32" width="65" height="46" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
              <text x="332" y="50" fill="#1E40AF" fontSize="9" fontWeight="bold" textAnchor="middle">Cooling</text>
              <text x="332" y="62" fill="#1E40AF" fontSize="8.5" textAnchor="middle">Condenser</text>
              <text x="332" y="72" fill="#3B82F6" fontSize="7.5" textAnchor="middle">(-33°C)</text>
            </g>

            {/* Liquid Ammonia Product */}
            <g onMouseEnter={() => inspect("Liquid Ammonia Output", "Collected in liquid state; sent for fertilizers, nitric acid, and refrigeration.")}>
              <line x1="365" y1="55" x2="395" y2="55" stroke="#16A34A" strokeWidth="2" />
              <polygon points="395,55 388,51 388,59" fill="#16A34A" />
              <rect x="395" y="35" width="55" height="40" rx="4" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
              <text x="422" y="52" fill="#15803D" fontSize="10" fontWeight="black" textAnchor="middle">NH₃</text>
              <text x="422" y="65" fill="#166534" fontSize="8" fontWeight="bold" textAnchor="middle">(Liquefied)</text>
            </g>

            {/* Recirculation Loop */}
            <g onMouseEnter={() => inspect("Recirculation Loop", "Unreacted 85% N₂ and H₂ pumped back into reactor for >98% overall efficiency.")}>
              <path d="M 332 78 L 332 102 L 120 102 L 120 72" fill="none" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="3 3" />
              <polygon points="120,72 116,80 124,80" fill="#7C3AED" />
              <text x="227" y="112" fill="#6D28D9" fontSize="8" fontWeight="bold" textAnchor="middle">
                Recycle Unreacted N₂ + H₂
              </text>
            </g>
          </svg>
        </div>
      )}

      {/* Interactive Micro Inspector Tooltip */}
      <SchematicTooltipBadge label={hoverInfo?.label || null} detail={hoverInfo?.detail || null} />
    </div>
  );
};
