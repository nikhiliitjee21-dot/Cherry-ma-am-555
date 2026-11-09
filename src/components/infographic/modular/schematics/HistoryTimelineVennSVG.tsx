import React, { useState } from "react";
import { SchematicTooltipBadge } from "./SchematicTooltipBadge";

export interface HistoryTimelineVennSVGProps {
  mode?: "timeline" | "venn" | "both";
}

/**
 * Precision Social Science Timeline & Venn Diagram SVG matching Reference 4:
 * 1. Chapter in One Chain: 1789 (Cockade) -> Sovereignty -> Identity -> Napoleon -> 1848 -> Unification.
 * 2. 3-Circle Venn: Liberalism + Nationalism + Economic Unity -> Nation-States.
 */
export const HistoryTimelineVennSVG: React.FC<HistoryTimelineVennSVGProps> = ({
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
      {/* 1. The Entire Chapter in One Chain Timeline */}
      {(mode === "timeline" || mode === "both") && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase text-slate-500">
            <span>Historical Chronology (Chapter in One Chain)</span>
            <span className="text-[#922B21] font-bold">1789 ➔ 1848 ➔ 1871</span>
          </div>

          <svg
            viewBox="0 0 460 75"
            className="w-full h-auto max-h-[85px] cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            onMouseLeave={clearInspect}
          >
            <rect x="2" y="2" width="456" height="71" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

            <line x1="35" y1="36" x2="425" y2="36" stroke="#CBD5E1" strokeWidth="2.5" />

            {/* Milestone 1: 1789 French Revolution */}
            <g
              onMouseEnter={() => inspect("1789 French Revolution", "Sovereignty transferred from absolute monarch to the collective citizen body.")}
              onClick={() => inspect("1789 French Revolution", "Sovereignty transferred from absolute monarch to the collective citizen body.")}
            >
              <circle cx="45" cy="36" r="14" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" />
              <text x="45" y="40" fill="#991B1B" fontSize="9" fontWeight="black" textAnchor="middle">1789</text>
              <text x="45" y="62" fill="#475569" fontSize="7.5" textAnchor="middle">French Rev.</text>
            </g>

            <polygon points="85,36 78,32 78,40" fill="#94A3B8" />

            {/* Milestone 2: Sovereignty to Citizens */}
            <g
              onMouseEnter={() => inspect("Citizen Sovereignty", "La patrie (fatherland) and Le citoyen (citizen) established equal civic rights under law.")}
              onClick={() => inspect("Citizen Sovereignty", "La patrie (fatherland) and Le citoyen (citizen) established equal civic rights under law.")}
            >
              <circle cx="110" cy="36" r="14" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="110" y="39" fill="#92400E" fontSize="8" fontWeight="bold" textAnchor="middle">Citizens</text>
              <text x="110" y="62" fill="#475569" fontSize="7.5" textAnchor="middle">Sovereignty</text>
            </g>

            <polygon points="150,36 143,32 143,40" fill="#94A3B8" />

            {/* Milestone 3: Napoleon Era */}
            <g
              onMouseEnter={() => inspect("Napoleonic Reforms (1804)", "Civil Code abolished feudal privileges, but French domination sparked European resistance.")}
              onClick={() => inspect("Napoleonic Reforms (1804)", "Civil Code abolished feudal privileges, but French domination sparked European resistance.")}
            >
              <circle cx="175" cy="36" r="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
              <text x="175" y="39" fill="#0369A1" fontSize="8" fontWeight="bold" textAnchor="middle">Civil Code</text>
              <text x="175" y="62" fill="#475569" fontSize="7.5" textAnchor="middle">Napoleon</text>
            </g>

            <polygon points="215,36 208,32 208,40" fill="#94A3B8" />

            {/* Milestone 4: Liberalism & Zollverein */}
            <g
              onMouseEnter={() => inspect("Zollverein Customs Union (1834)", "Abolished tariff barriers and reduced currencies, binding economic interests with national unity.")}
              onClick={() => inspect("Zollverein Customs Union (1834)", "Abolished tariff barriers and reduced currencies, binding economic interests with national unity.")}
            >
              <circle cx="240" cy="36" r="14" fill="#F3E8FF" stroke="#A855F7" strokeWidth="1.5" />
              <text x="240" y="39" fill="#7E22CE" fontSize="8" fontWeight="bold" textAnchor="middle">Zollverein</text>
              <text x="240" y="62" fill="#475569" fontSize="7.5" textAnchor="middle">1834</text>
            </g>

            <polygon points="280,36 273,32 273,40" fill="#94A3B8" />

            {/* Milestone 5: 1848 Revolutions */}
            <g
              onMouseEnter={() => inspect("1848 Revolutions", "Educated middle classes demanded constitutional liberty, national unification, and parliament.")}
              onClick={() => inspect("1848 Revolutions", "Educated middle classes demanded constitutional liberty, national unification, and parliament.")}
            >
              <circle cx="305" cy="36" r="14" fill="#FCE7F3" stroke="#EC4899" strokeWidth="1.5" />
              <text x="305" y="39" fill="#BE185D" fontSize="8" fontWeight="black" textAnchor="middle">1848</text>
              <text x="305" y="62" fill="#475569" fontSize="7.5" textAnchor="middle">Revolutions</text>
            </g>

            <polygon points="345,36 338,32 338,40" fill="#94A3B8" />

            {/* Milestone 6: Nation-State Unification */}
            <g
              onMouseEnter={() => inspect("Unification of Italy & Germany", "Nationalism becomes state power: Italy unified in 1861 and German Empire proclaimed in 1871.")}
              onClick={() => inspect("Unification of Italy & Germany", "Nationalism becomes state power: Italy unified in 1861 and German Empire proclaimed in 1871.")}
            >
              <circle cx="370" cy="36" r="14" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
              <text x="370" y="39" fill="#15803D" fontSize="8" fontWeight="bold" textAnchor="middle">Unification</text>
              <text x="370" y="62" fill="#475569" fontSize="7.5" textAnchor="middle">1861 / 1871</text>
            </g>

            <polygon points="410,36 403,32 403,40" fill="#94A3B8" />

            {/* Terminal: Modern Nation-States */}
            <g onMouseEnter={() => inspect("Sovereign Nation-State", "Modern European political system of centralized sovereign states.")}>
              <circle cx="430" cy="36" r="12" fill="#0F172A" />
              <text x="430" y="40" fill="#FFFFFF" fontSize="8" fontWeight="bold" textAnchor="middle">State</text>
            </g>
          </svg>
        </div>
      )}

      {/* 2. Three Interacting Forces Venn Diagram */}
      {(mode === "venn" || mode === "both") && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase text-slate-500">
            <span>The 3 Interacting Forces (Formation of Nation-States)</span>
            <span className="text-teal-700 font-bold">Synthesis ➔ Nation-States</span>
          </div>

          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[340px] mx-auto h-auto cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            onMouseLeave={clearInspect}
          >
            <rect x="2" y="2" width="316" height="176" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

            {/* Circle 1: Liberalism (Top-Left, Blue) */}
            <circle
              cx="120"
              cy="75"
              r="55"
              fill="#DBEAFE"
              fillOpacity="0.65"
              stroke="#2563EB"
              strokeWidth="2"
              onMouseEnter={() => inspect("Liberalism", "Demands political freedom, constitutional government, and equality before law.")}
              onClick={() => inspect("Liberalism", "Demands political freedom, constitutional government, and equality before law.")}
            />
            <text x="95" y="55" fill="#1E40AF" fontSize="10" fontWeight="black" textAnchor="middle">LIBERALISM</text>
            <text x="95" y="68" fill="#1E40AF" fontSize="7.5" textAnchor="middle">• Political freedom</text>
            <text x="95" y="78" fill="#1E40AF" fontSize="7.5" textAnchor="middle">• Constitution</text>
            <text x="95" y="88" fill="#1E40AF" fontSize="7.5" textAnchor="middle">• Rule of law</text>

            {/* Circle 2: Nationalism (Top-Right, Red/Coral) */}
            <circle
              cx="200"
              cy="75"
              r="55"
              fill="#FEE2E2"
              fillOpacity="0.65"
              stroke="#DC2626"
              strokeWidth="2"
              onMouseEnter={() => inspect("Nationalism", "Shared historical collective descent, common culture, and homeland.")}
              onClick={() => inspect("Nationalism", "Shared historical collective descent, common culture, and homeland.")}
            />
            <text x="225" y="55" fill="#991B1B" fontSize="10" fontWeight="black" textAnchor="middle">NATIONALISM</text>
            <text x="225" y="68" fill="#991B1B" fontSize="7.5" textAnchor="middle">• Common identity</text>
            <text x="225" y="78" fill="#991B1B" fontSize="7.5" textAnchor="middle">• Shared history</text>
            <text x="225" y="88" fill="#991B1B" fontSize="7.5" textAnchor="middle">• Fraternity</text>

            {/* Circle 3: Economic Unity (Bottom-Center, Emerald) */}
            <circle
              cx="160"
              cy="125"
              r="48"
              fill="#DCFCE7"
              fillOpacity="0.65"
              stroke="#16A34A"
              strokeWidth="2"
              onMouseEnter={() => inspect("Economic Unity", "Removal of internal barriers (Zollverein), common currency, market mobility.")}
              onClick={() => inspect("Economic Unity", "Removal of internal barriers (Zollverein), common currency, market mobility.")}
            />
            <text x="160" y="145" fill="#166534" fontSize="9" fontWeight="black" textAnchor="middle">ECONOMIC UNITY</text>
            <text x="160" y="156" fill="#166534" fontSize="7.5" textAnchor="middle">Free goods & capital mobility</text>

            {/* Center Intersection: Nation-States */}
            <g
              onMouseEnter={() => inspect("Converging Forces", "When these three forces combine, irresistible pressure for unified nation-states is created.")}
              onClick={() => inspect("Converging Forces", "When these three forces combine, irresistible pressure for unified nation-states is created.")}
            >
              <ellipse cx="160" cy="85" rx="20" ry="14" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
              <text x="160" y="84" fill="#854D0E" fontSize="7.5" fontWeight="black" textAnchor="middle">NATION</text>
              <text x="160" y="93" fill="#854D0E" fontSize="7" fontWeight="black" textAnchor="middle">STATES</text>
            </g>
          </svg>
        </div>
      )}

      {/* Interactive Micro Inspector Tooltip */}
      <SchematicTooltipBadge label={hoverInfo?.label || null} detail={hoverInfo?.detail || null} defaultHint="Tap or hover timeline milestones & Venn circles to inspect historical causes" />
    </div>
  );
};
