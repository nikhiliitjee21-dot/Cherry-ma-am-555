import React from "react";

export const OrganicMoleculeSkeletonsSVG: React.FC = () => {
  return (
    <div className="w-full flex items-center justify-center p-3 bg-slate-50/60 rounded-xl border border-slate-200/80">
      <svg
        viewBox="0 0 320 150"
        className="w-full max-w-[340px] h-auto select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Title Tag */}
        <text x="160" y="20" fill="#4338CA" fontSize="10.5" fontWeight="bold" textAnchor="middle">
          2-bromo-4-methylpent-1-ene (C₆H₁₁Br)
        </text>

        {/* Carbon Backbone line coordinates: C1(50, 80) = C2(100, 80) - C3(150, 80) - C4(200, 80) - C5(250, 80) */}
        {/* Double bond between C1 and C2 */}
        <line x1="55" y1="76" x2="95" y2="76" stroke="#0F172A" strokeWidth="2.5" />
        <line x1="55" y1="84" x2="95" y2="84" stroke="#0F172A" strokeWidth="2.5" />

        {/* Single bonds C2-C3-C4-C5 */}
        <line x1="105" y1="80" x2="145" y2="80" stroke="#0F172A" strokeWidth="2" />
        <line x1="155" y1="80" x2="195" y2="80" stroke="#0F172A" strokeWidth="2" />
        <line x1="205" y1="80" x2="245" y2="80" stroke="#0F172A" strokeWidth="2" />

        {/* Carbon Nodes with numbers */}
        {/* C1 */}
        <circle cx="50" cy="80" r="14" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
        <text x="50" y="84" fill="#312E81" fontSize="10" fontWeight="bold" textAnchor="middle">C₁</text>

        {/* C2 */}
        <circle cx="100" cy="80" r="14" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
        <text x="100" y="84" fill="#312E81" fontSize="10" fontWeight="bold" textAnchor="middle">C₂</text>

        {/* C3 */}
        <circle cx="150" cy="80" r="14" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
        <text x="150" y="84" fill="#312E81" fontSize="10" fontWeight="bold" textAnchor="middle">C₃</text>

        {/* C4 */}
        <circle cx="200" cy="80" r="14" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
        <text x="200" y="84" fill="#312E81" fontSize="10" fontWeight="bold" textAnchor="middle">C₄</text>

        {/* C5 */}
        <circle cx="250" cy="80" r="14" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
        <text x="250" y="84" fill="#312E81" fontSize="10" fontWeight="bold" textAnchor="middle">C₅</text>

        {/* Substituent at C2: -Br (downward) */}
        <line x1="100" y1="94" x2="100" y2="118" stroke="#BE123C" strokeWidth="2" />
        <rect x="88" y="118" width="24" height="18" rx="4" fill="#FFE4E6" stroke="#FDA4AF" />
        <text x="100" y="131" fill="#9F1239" fontSize="10" fontWeight="bold" textAnchor="middle">-Br</text>

        {/* Substituent at C4: -CH3 (upward) */}
        <line x1="200" y1="66" x2="200" y2="42" stroke="#047857" strokeWidth="2" />
        <rect x="186" y="24" width="28" height="18" rx="4" fill="#D1FAE5" stroke="#6EE7B7" />
        <text x="200" y="37" fill="#065F46" fontSize="9.5" fontWeight="bold" textAnchor="middle">-CH₃</text>

        {/* Hydrogens notation */}
        <text x="50" y="108" fill="#64748B" fontSize="8.5" fontWeight="semibold" textAnchor="middle">(=CH₂)</text>
        <text x="150" y="108" fill="#64748B" fontSize="8.5" fontWeight="semibold" textAnchor="middle">(-CH₂-)</text>
        <text x="250" y="108" fill="#64748B" fontSize="8.5" fontWeight="semibold" textAnchor="middle">(-CH₃)</text>
      </svg>
    </div>
  );
};
