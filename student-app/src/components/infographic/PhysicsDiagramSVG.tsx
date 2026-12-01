import React from "react";

export interface PhysicsDiagramSVGProps {
  type: "optics" | "electricity" | "kinematics";
}

export const PhysicsDiagramSVG: React.FC<PhysicsDiagramSVGProps> = ({ type }) => {
  if (type === "optics") {
    return (
      <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="20" y1="60" x2="400" y2="60" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
        <path d="M 210 15 C 225 35, 225 85, 210 105 C 195 85, 195 35, 210 15 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" opacity="0.85" />
        <line x1="90" y1="60" x2="90" y2="25" stroke="#059669" strokeWidth="2.5" />
        <polygon points="86,25 90,16 94,25" fill="#059669" />
        <text x="75" y="45" fontSize="10" fontWeight="bold" fill="#059669">Object (u)</text>
        <line x1="90" y1="25" x2="210" y2="25" stroke="#f59e0b" strokeWidth="2" />
        <line x1="210" y1="25" x2="330" y2="95" stroke="#f59e0b" strokeWidth="2" />
        <line x1="90" y1="25" x2="330" y2="95" stroke="#dc2626" strokeWidth="2" />
        <line x1="330" y1="60" x2="330" y2="95" stroke="#dc2626" strokeWidth="2.5" />
        <polygon points="326,95 330,104 334,95" fill="#dc2626" />
        <text x="340" y="85" fontSize="10" fontWeight="bold" fill="#dc2626">Image (v)</text>
        <circle cx="270" cy="60" r="3" fill="#0284c7" />
        <text x="267" y="73" fontSize="9" fontWeight="bold" fill="#0284c7">F</text>
        <circle cx="150" cy="60" r="3" fill="#0284c7" />
        <text x="147" y="73" fontSize="9" fontWeight="bold" fill="#0284c7">F</text>
      </svg>
    );
  }

  if (type === "electricity") {
    return (
      <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="50" y="20" width="320" height="80" rx="8" stroke="#0284c7" strokeWidth="2" fill="none" />
        <g transform="translate(210, 20)">
          <rect x="-15" y="-6" width="30" height="12" fill="#ffffff" />
          <line x1="-12" y1="-8" x2="-12" y2="8" stroke="#059669" strokeWidth="3" />
          <line x1="12" y1="-14" x2="12" y2="14" stroke="#dc2626" strokeWidth="3" />
          <text x="-25" y="-12" fontSize="9" fontWeight="bold" fill="#059669">-</text>
          <text x="18" y="-12" fontSize="9" fontWeight="bold" fill="#dc2626">+</text>
          <text x="0" y="22" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369a1">Voltage Source (V)</text>
        </g>
        <g transform="translate(80, 100)">
          <rect x="-20" y="-8" width="40" height="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2" rx="3" />
          <text x="0" y="4" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#92400e">R₁ (Ω)</text>
        </g>
        <g transform="translate(340, 100)">
          <rect x="-20" y="-8" width="40" height="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2" rx="3" />
          <text x="0" y="4" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#92400e">R₂ (Ω)</text>
        </g>
        <g transform="translate(210, 100)">
          <line x1="-40" y1="0" x2="40" y2="0" stroke="#dc2626" strokeWidth="2.5" />
          <polygon points="40,-4 48,0 40,4" fill="#dc2626" />
          <text x="0" y="-8" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">Current I = V / R_eq ➔</text>
        </g>
      </svg>
    );
  }

  // Kinematics
  return (
    <svg className="w-full h-28" viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="85" x2="390" y2="85" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,4" />
      <g transform="translate(60, 52)">
        <rect x="0" y="0" width="50" height="26" rx="4" fill="#0284c7" />
        <text x="25" y="17" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">Body A</text>
      </g>
      <g transform="translate(115, 65)">
        <line x1="0" y1="0" x2="45" y2="0" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="45,-4 52,0 45,4" fill="#0284c7" />
        <text x="20" y="-8" fill="#0369a1" fontSize="11" fontWeight="bold" fontFamily="serif">v_A →</text>
      </g>
      <g transform="translate(250, 52)">
        <rect x="0" y="0" width="50" height="26" rx="4" fill="#dc2626" />
        <text x="25" y="17" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">Body B</text>
      </g>
      <g transform="translate(305, 65)">
        <line x1="0" y1="0" x2="45" y2="0" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="45,-4 52,0 45,4" fill="#dc2626" />
        <text x="20" y="-8" fill="#b91c1c" fontSize="11" fontWeight="bold" fontFamily="serif">v_B →</text>
      </g>
    </svg>
  );
};
