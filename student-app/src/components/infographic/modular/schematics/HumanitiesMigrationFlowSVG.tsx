import React from "react";

export const HumanitiesMigrationFlowSVG: React.FC = () => {
  return (
    <div className="w-full flex items-center justify-center p-3 bg-slate-50/60 rounded-xl border border-slate-200/80">
      <svg
        viewBox="0 0 340 150"
        className="w-full max-w-[360px] h-auto select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#BE123C" />
            <stop offset="50%" stopColor="#796AEF" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <marker
            id="flow-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#047857" />
          </marker>
        </defs>

        {/* Source Country Box (Push Factors) */}
        <rect x="20" y="30" width="90" height="90" rx="10" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.5" />
        <text x="65" y="50" fill="#9F1239" fontSize="9.5" fontWeight="bold" textAnchor="middle">
          ORIGIN COUNTRY
        </text>
        <text x="65" y="70" fill="#BE123C" fontSize="11" fontWeight="extrabold" textAnchor="middle">
          PUSH FACTORS
        </text>
        <text x="65" y="88" fill="#64748B" fontSize="8.5" textAnchor="middle">
          Low Wages • Poverty
        </text>
        <text x="65" y="102" fill="#64748B" fontSize="8.5" textAnchor="middle">
          Instability • Scarcity
        </text>

        {/* Dynamic Curved Flow Vector */}
        <path
          d="M 115 75 C 160 30, 180 30, 225 75"
          fill="none"
          stroke="url(#flow-grad)"
          strokeWidth="4"
          markerEnd="url(#flow-arrow)"
        />

        {/* Center Human Capital & Remittance vectors */}
        <rect x="135" y="80" width="70" height="24" rx="6" fill="#EEF2FF" stroke="#C7D2FE" />
        <text x="170" y="96" fill="#4338CA" fontSize="8.5" fontWeight="bold" textAnchor="middle">
          MIGRATION VECTOR
        </text>

        {/* Reverse Remittances flow arrow */}
        <path
          d="M 225 110 C 180 135, 160 135, 115 110"
          fill="none"
          stroke="#D97706"
          strokeWidth="2"
          strokeDasharray="4 2"
        />
        <text x="170" y="132" fill="#B45309" fontSize="8" fontWeight="bold" textAnchor="middle">
          ⇄ Financial Remittances
        </text>

        {/* Destination Country Box (Pull Factors) */}
        <rect x="230" y="30" width="90" height="90" rx="10" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.5" />
        <text x="275" y="50" fill="#166534" fontSize="9.5" fontWeight="bold" textAnchor="middle">
          DESTINATION
        </text>
        <text x="275" y="70" fill="#047857" fontSize="11" fontWeight="extrabold" textAnchor="middle">
          PULL FACTORS
        </text>
        <text x="275" y="88" fill="#64748B" fontSize="8.5" textAnchor="middle">
          Higher Wages • Safety
        </text>
        <text x="275" y="102" fill="#64748B" fontSize="8.5" textAnchor="middle">
          Education • Healthcare
        </text>
      </svg>
    </div>
  );
};
