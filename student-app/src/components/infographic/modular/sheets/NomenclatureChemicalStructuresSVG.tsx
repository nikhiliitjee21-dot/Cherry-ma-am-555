import React from "react";

export const CyclopropaneSVG: React.FC = () => (
  <svg viewBox="0 0 50 45" className="w-10 h-9 mx-auto">
    <polygon points="25,5 5,40 45,40" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

export const CyclobutaneSVG: React.FC = () => (
  <svg viewBox="0 0 45 45" className="w-9 h-9 mx-auto">
    <rect x="7" y="7" width="31" height="31" rx="1" fill="none" stroke="#0F172A" strokeWidth="2.5" />
  </svg>
);

export const CyclohexaneSVG: React.FC = () => (
  <svg viewBox="0 0 50 50" className="w-10 h-10 mx-auto">
    <polygon points="25,4 46,15 46,37 25,48 4,37 4,15" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

export const CyclopenteneSVG: React.FC = () => (
  <svg viewBox="0 0 50 50" className="w-10 h-10 mx-auto">
    <polygon points="25,4 47,20 38,46 12,46 3,20" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
    <line x1="34" y1="42" x2="16" y2="42" stroke="#0F172A" strokeWidth="2" />
  </svg>
);

export const CyclohexeneSVG: React.FC = () => (
  <svg viewBox="0 0 50 50" className="w-10 h-10 mx-auto">
    <polygon points="25,4 46,15 46,37 25,48 4,37 4,15" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
    <line x1="42" y1="18" x2="42" y2="34" stroke="#0F172A" strokeWidth="2" />
  </svg>
);

export const BenzeneSVG: React.FC = () => (
  <svg viewBox="0 0 50 55" className="w-10 h-11 mx-auto">
    <polygon points="25,6 46,17 46,39 25,50 4,39 4,17" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="25" cy="28" r="13" fill="none" stroke="#0F172A" strokeWidth="1.8" />
  </svg>
);

export const TolueneSVG: React.FC = () => (
  <svg viewBox="0 0 65 65" className="w-12 h-12 mx-auto">
    <polygon points="32,20 52,31 52,51 32,62 12,51 12,31" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="32" cy="41" r="11" fill="none" stroke="#0F172A" strokeWidth="1.8" />
    <line x1="32" y1="20" x2="32" y2="10" stroke="#0F172A" strokeWidth="2.2" />
    <text x="32" y="8" fill="#0F172A" fontSize="9" fontWeight="bold" textAnchor="middle">CH₃</text>
  </svg>
);

export const XyleneSVG: React.FC = () => (
  <svg viewBox="0 0 75 65" className="w-14 h-12 mx-auto">
    <polygon points="32,20 52,31 52,51 32,62 12,51 12,31" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="32" cy="41" r="11" fill="none" stroke="#0F172A" strokeWidth="1.8" />
    <line x1="32" y1="20" x2="32" y2="10" stroke="#0F172A" strokeWidth="2.2" />
    <text x="32" y="8" fill="#0F172A" fontSize="9" fontWeight="bold" textAnchor="middle">CH₃</text>
    <line x1="52" y1="31" x2="62" y2="25" stroke="#0F172A" strokeWidth="2.2" />
    <text x="65" y="24" fill="#0F172A" fontSize="9" fontWeight="bold" textAnchor="start">CH₃</text>
  </svg>
);
