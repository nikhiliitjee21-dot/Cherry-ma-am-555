import React from "react";

export interface ChemistryDiagramSVGProps {
  isAcidBaseOrFountain: boolean;
  isAmmoniaOrPyramidal: boolean;
}

export const ChemistryDiagramSVG: React.FC<ChemistryDiagramSVGProps> = ({
  isAcidBaseOrFountain,
  isAmmoniaOrPyramidal,
}) => {
  if (isAcidBaseOrFountain) {
    return (
      <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="210" cy="55" r="42" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" opacity="0.6" />
        <rect x="202" y="90" width="16" height="24" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
        <line x1="210" y1="105" x2="210" y2="45" stroke="#64748b" strokeWidth="2.5" />
        <path d="M 210 45 Q 195 25 185 45 M 210 45 Q 225 25 235 45 M 210 45 Q 210 20 210 32" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
        <circle cx="185" cy="45" r="3" fill="#ec4899" />
        <circle cx="235" cy="45" r="3" fill="#ec4899" />
        <circle cx="210" cy="30" r="3.5" fill="#ec4899" />
        <rect x="35" y="32" width="105" height="34" rx="6" fill="#fdf2f8" stroke="#fbcfe8" />
        <text x="87" y="46" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#be185d">Fountain Effect</text>
        <text x="87" y="58" textAnchor="middle" fontSize="7.5" fill="#9d174d">High Solubility (1:702 vol)</text>
        <rect x="285" y="32" width="105" height="34" rx="6" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="337" y="46" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#15803d">Basic Nature</text>
        <text x="337" y="58" textAnchor="middle" fontSize="7.5" fill="#166534">Turns Red Litmus Blue</text>
      </svg>
    );
  }

  if (isAmmoniaOrPyramidal) {
    return (
      <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(210, 34)">
          <path d="M -13 -5 C -18 -25, 18 -25, 13 -5 Z" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1.5" opacity="0.9" />
          <circle cx="-4" cy="-14" r="2.5" fill="#4338ca" />
          <circle cx="4" cy="-14" r="2.5" fill="#4338ca" />
          <text x="0" y="-26" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#4338ca">Lone Pair (2e⁻)</text>
        </g>
        <circle cx="210" cy="48" r="18" fill="#1e40af" stroke="#1d4ed8" strokeWidth="2" />
        <text x="210" y="53" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#ffffff">N</text>
        <line x1="196" y1="56" x2="135" y2="86" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="125" cy="92" r="13" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
        <text x="125" y="96" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">H</text>
        <polygon points="207,62 213,62 216,90 204,90" fill="#0f172a" opacity="0.85" />
        <circle cx="210" cy="98" r="13" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2" />
        <text x="210" y="102" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">H</text>
        <line x1="224" y1="56" x2="285" y2="86" stroke="#64748b" strokeWidth="3" strokeDasharray="3,3" strokeLinecap="round" />
        <circle cx="295" cy="92" r="13" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
        <text x="295" y="96" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">H</text>
        <path d="M 175 73 A 25 25 0 0 1 200 78" stroke="#d97706" strokeWidth="1.5" fill="none" />
        <text x="162" y="94" fontSize="8.5" fontWeight="bold" fill="#d97706">107.5°</text>
        <rect x="25" y="38" width="84" height="24" rx="6" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="67" y="53" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#1d4ed8">sp³ Hybridized</text>
        <rect x="312" y="38" width="88" height="24" rx="6" fill="#fef2f2" stroke="#fecaca" />
        <text x="356" y="53" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#dc2626">Trigonal Pyramidal</text>
      </svg>
    );
  }

  return (
    <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(90, 60)">
        <polygon points="0,-24 20,-12 20,12 0,24 -20,12 -20,-12" stroke="#0284c7" strokeWidth="2" fill="#e0f2fe" />
        <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0284c7">Reactants</text>
      </g>
      <g transform="translate(160, 60)">
        <line x1="0" y1="-5" x2="90" y2="-5" stroke="#059669" strokeWidth="2" />
        <polygon points="90,-8 98,-5 90,-2" fill="#059669" />
        <line x1="90" y1="5" x2="0" y2="5" stroke="#dc2626" strokeWidth="2" />
        <polygon points="0,8 -8,5 0,2" fill="#dc2626" />
        <text x="45" y="-14" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#059669">Dynamic Equilibrium ⇌</text>
      </g>
      <g transform="translate(320, 60)">
        <polygon points="0,-24 20,-12 20,12 0,24 -20,12 -20,-12" stroke="#dc2626" strokeWidth="2" fill="#fee2e2" />
        <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#dc2626">Products</text>
      </g>
    </svg>
  );
};
