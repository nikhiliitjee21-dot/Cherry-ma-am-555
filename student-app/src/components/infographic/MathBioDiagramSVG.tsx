import React from "react";

export interface MathBioDiagramSVGProps {
  type: "math" | "bio" | "cs" | "generic";
}

export const MathBioDiagramSVG: React.FC<MathBioDiagramSVGProps> = ({ type }) => {
  if (type === "math") {
    return (
      <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="40" y1="100" x2="380" y2="100" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="210" y1="15" x2="210" y2="110" stroke="#94a3b8" strokeWidth="1.5" />
        <polygon points="380,97 387,100 380,103" fill="#94a3b8" />
        <polygon points="207,15 210,8 213,15" fill="#94a3b8" />
        <text x="390" y="104" fontSize="10" fontWeight="bold" fill="#64748b">X</text>
        <text x="215" y="14" fontSize="10" fontWeight="bold" fill="#64748b">Y</text>
        <path d="M 80 90 Q 210 10 340 90" stroke="#0284c7" strokeWidth="2.5" fill="none" />
        <circle cx="140" cy="55" r="4" fill="#0284c7" />
        <text x="110" y="45" fontSize="10" fontWeight="bold" fill="#0284c7">A (x₁)</text>
        <circle cx="280" cy="55" r="4" fill="#dc2626" />
        <text x="288" y="45" fontSize="10" fontWeight="bold" fill="#dc2626">B (x₂)</text>
        <line x1="90" y1="35" x2="190" y2="75" stroke="#059669" strokeWidth="1.5" strokeDasharray="3,3" />
        <text x="215" y="65" fontSize="9" fontWeight="bold" fill="#059669">f'(x) = 0</text>
      </svg>
    );
  }

  if (type === "bio") {
    return (
      <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="110" cy="60" rx="45" ry="30" stroke="#0284c7" strokeWidth="2" fill="#e0f2fe" opacity="0.8" />
        <circle cx="100" cy="55" r="10" fill="#0284c7" />
        <text x="110" y="64" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ffffff">Substrate</text>
        <path d="M 165 60 C 205 35, 225 85, 260 60" stroke="#059669" strokeWidth="2.5" fill="none" />
        <polygon points="260,55 270,60 260,65" fill="#059669" />
        <text x="215" y="40" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#059669">Biochemical Pathway</text>
        <ellipse cx="320" cy="60" rx="45" ry="30" stroke="#dc2626" strokeWidth="2" fill="#fee2e2" opacity="0.8" />
        <circle cx="330" cy="65" r="10" fill="#dc2626" />
        <text x="320" y="64" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ffffff">Product</text>
      </svg>
    );
  }

  if (type === "cs") {
    return (
      <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="70" y="40" width="80" height="40" rx="8" stroke="#0284c7" strokeWidth="2" fill="#e0f2fe" />
        <text x="110" y="64" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0284c7">Input A</text>
        <line x1="160" y1="60" x2="250" y2="60" stroke="#059669" strokeWidth="2.5" />
        <polygon points="250,55 260,60 250,65" fill="#059669" />
        <text x="205" y="50" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#059669">Transform O(n)</text>
        <rect x="270" y="40" width="80" height="40" rx="8" stroke="#dc2626" strokeWidth="2" fill="#fee2e2" />
        <text x="310" y="64" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#dc2626">Output B</text>
      </svg>
    );
  }

  return (
    <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="75" x2="390" y2="75" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
      <g transform="translate(80, 50)">
        <circle cx="20" cy="25" r="18" fill="#0284c7" />
        <text x="20" y="29" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">State 1</text>
      </g>
      <g transform="translate(130, 75)">
        <line x1="0" y1="0" x2="55" y2="0" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="55,-4 62,0 55,4" fill="#0284c7" />
      </g>
      <g transform="translate(205, 55)">
        <rect x="0" y="0" width="20" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="10" y="14" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#475569">➔</text>
      </g>
      <g transform="translate(280, 50)">
        <circle cx="20" cy="25" r="18" fill="#dc2626" />
        <text x="20" y="29" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">State 2</text>
      </g>
      <g transform="translate(330, 75)">
        <line x1="0" y1="0" x2="55" y2="0" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="55,-4 62,0 55,4" fill="#dc2626" />
      </g>
    </svg>
  );
};
