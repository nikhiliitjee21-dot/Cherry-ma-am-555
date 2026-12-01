import React from "react";

/**
 * Anatomical Lung Silhouette Graphic:
 * Renders realistic organic biological silhouettes of the human respiratory tract:
 * - Right Lung with 3 lobes (Superior, Middle, Inferior) and horizontal/oblique fissures.
 * - Left Lung with 2 lobes (Superior, Inferior) and anatomical cardiac notch indent for the heart.
 * - Basal Diaphragm dome curve supporting thoracic breathing mechanics.
 * Strict < 120 LOC, 100% modular.
 */
export const LungSilhouetteGraphic: React.FC = () => {
  return (
    <g id="anatomicalLungSilhouette" className="select-none pointer-events-none opacity-90">
      <defs>
        {/* Soft Organic Lung Tissue Gradient */}
        <linearGradient id="lungTissueRight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.85" />
          <stop offset="40%" stopColor="#ede9fe" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="lungTissueLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#ede9fe" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ddd6fe" stopOpacity="0.75" />
        </linearGradient>
      </defs>

      {/* 1. Right Lung (3 Lobes: Superior, Middle, Inferior) */}
      <g id="rightLung">
        <path
          d="M 188,40 
             C 198,34 212,38 218,50 
             C 228,68 232,88 228,106 
             C 225,118 212,124 195,123 
             C 178,122 170,116 166,105 
             C 162,90 166,65 176,48 
             Z"
          fill="url(#lungTissueRight)"
          stroke="#cbd5e1"
          strokeWidth="1.2"
        />
        {/* Horizontal Fissure (dividing Superior & Middle lobes) */}
        <path
          d="M 172,72 C 185,73 205,74 228,78"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="0.8"
          strokeDasharray="2,2"
          opacity="0.85"
        />
        {/* Oblique Fissure (dividing Middle & Inferior lobes) */}
        <path
          d="M 194,52 C 196,75 190,95 180,121"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="0.8"
          strokeDasharray="2,2"
          opacity="0.85"
        />
      </g>

      {/* 2. Left Lung (2 Lobes with Anatomical Cardiac Notch for Heart) */}
      <g id="leftLung">
        <path
          d="M 238,42 
             C 246,36 260,38 266,48 
             C 278,66 280,88 274,106 
             C 270,118 258,124 242,123 
             C 230,122 225,115 224,106 
             C 222,96 215,92 216,80 
             C 217,70 225,64 228,52 
             Z"
          fill="url(#lungTissueLeft)"
          stroke="#cbd5e1"
          strokeWidth="1.2"
        />
        {/* Cardiac Notch Indicator Label / Heart Space */}
        <path
          d="M 216,74 C 213,82 214,88 223,94"
          fill="none"
          stroke="#f43f5e"
          strokeWidth="1"
          strokeDasharray="2,1.5"
          opacity="0.7"
        />
        {/* Left Oblique Fissure (dividing Superior & Inferior lobes) */}
        <path
          d="M 248,50 C 255,75 252,95 244,120"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="0.8"
          strokeDasharray="2,2"
          opacity="0.85"
        />
      </g>

      {/* 3. Muscular Diaphragm Dome Base */}
      <path
        d="M 152,126 Q 195,116 232,120 Q 256,116 288,126"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Downward Diaphragm Inhalation Vector arrows */}
      <path d="M 195,123 L 195,130" stroke="#796aef" strokeWidth="1" />
      <polygon points="193,129 195,133 197,129" fill="#796aef" />
      <path d="M 245,123 L 245,130" stroke="#796aef" strokeWidth="1" />
      <polygon points="243,129 245,133 247,129" fill="#796aef" />
    </g>
  );
};
