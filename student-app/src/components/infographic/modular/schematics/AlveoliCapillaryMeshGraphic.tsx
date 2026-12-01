import React from "react";

/**
 * 3D Grape-like Alveolar Sac Cluster with Interlacing Capillary Network:
 * Renders:
 * - 3D spherical alveoli clusters with radial specular highlights
 * - Deoxygenated Pulmonary Arteriole (Cyan/Blue) wrapping around the spheres
 * - Interlacing capillary exchange mesh with purple anastomoses
 * - Oxygenated Pulmonary Venule (Red/Crimson) exiting the alveoli
 * - O₂ and CO₂ diffusion gas exchange particles across 0.2 µm membrane
 * Strict < 150 LOC, 100% modular.
 */
export const AlveoliCapillaryMeshGraphic: React.FC = () => {
  return (
    <g id="alveoliClusterLoupe" transform="translate(305, 8)">
      {/* 1. Zoom Loupe Inspection Glass Frame */}
      <circle
        cx="106"
        cy="56"
        r="54"
        fill="#fafaf9"
        stroke="#cbd5e1"
        strokeWidth="1.6"
        filter="url(#shadow3D)"
      />
      <circle
        cx="106"
        cy="56"
        r="52"
        fill="#fff7ed"
        stroke="#fdba74"
        strokeWidth="1"
        strokeDasharray="3,2"
      />

      {/* 2. Terminal Bronchiole Feeding the Sac */}
      <path
        d="M 38,24 Q 68,34 88,44"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M 38,24 Q 68,34 88,44"
        fill="none"
        stroke="#fed7aa"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* 3. 3D Grape-like Alveolar Sac Spheres (Multi-stop Radial Lighting) */}
      {/* Background Layer Spheres */}
      <circle cx="84" cy="48" r="13" fill="url(#alveolusSphere)" filter="url(#shadow3D)" />
      <circle cx="106" cy="38" r="14" fill="url(#alveolusSphere)" filter="url(#shadow3D)" />
      <circle cx="127" cy="44" r="13" fill="url(#alveolusSphere)" filter="url(#shadow3D)" />
      <circle cx="96" cy="70" r="14" fill="url(#alveolusSphere)" filter="url(#shadow3D)" />
      <circle cx="121" cy="68" r="15" fill="url(#alveolusSphere)" filter="url(#shadow3D)" />
      {/* Foreground Spheres with Specular Shine */}
      <circle cx="109" cy="54" r="15" fill="url(#alveolusGlow)" filter="url(#shadow3D)" />
      <ellipse cx="104" cy="48" rx="4" ry="2" fill="#ffffff" opacity="0.6" transform="rotate(-20 104 48)" />
      <ellipse cx="118" cy="62" rx="3.5" ry="1.8" fill="#ffffff" opacity="0.5" transform="rotate(-15 118 62)" />

      {/* 4. Pulmonary Microvascular Capillary Bed (Blue Deoxygenated + Red Oxygenated) */}
      {/* Deoxygenated Arteriole (Blue) wrapping around sac */}
      <path
        d="M 66,46 Q 80,30 98,32 Q 112,34 122,28"
        fill="none"
        stroke="url(#pulmonaryArtery)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 72,62 Q 88,52 104,50"
        fill="none"
        stroke="url(#pulmonaryArtery)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M 80,74 Q 92,62 106,66"
        fill="none"
        stroke="url(#pulmonaryArtery)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Anastomotic Capillary Exchange Cross-Mesh (Purple/Violet Diffusion Zone) */}
      <path d="M 98,32 Q 104,40 108,50" fill="none" stroke="#a855f7" strokeWidth="1.6" strokeDasharray="2,1" />
      <path d="M 104,50 Q 110,58 116,64" fill="none" stroke="#a855f7" strokeWidth="1.6" strokeDasharray="2,1" />
      <path d="M 94,62 Q 102,68 112,74" fill="none" stroke="#a855f7" strokeWidth="1.4" strokeDasharray="2,1" />

      {/* Oxygenated Venule (Red/Crimson) collecting refreshed blood */}
      <path
        d="M 108,50 Q 124,54 138,46 Q 148,40 156,52"
        fill="none"
        stroke="url(#pulmonaryVein)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 116,64 Q 128,72 144,68"
        fill="none"
        stroke="url(#pulmonaryVein)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M 112,74 Q 126,80 140,78"
        fill="none"
        stroke="url(#pulmonaryVein)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* 5. Active Gas Exchange Particles */}
      <g transform="translate(101, 50)">
        {/* O₂ particle diffusing across 0.2 µm barrier into RBC capillary */}
        <circle cx="0" cy="0" r="2.4" fill="#0284c7" />
        <path d="M -4,-4 L 3,3" stroke="#0284c7" strokeWidth="1" />
        <text x="-8" y="-5" fontSize="7" fontWeight="black" fill="#0284c7">O₂</text>

        {/* CO₂ particle diffusing out into alveolus lumen */}
        <circle cx="16" cy="12" r="2.4" fill="#dc2626" />
        <path d="M 19,15 L 13,9" stroke="#dc2626" strokeWidth="1" />
        <text x="21" y="16" fontSize="7" fontWeight="black" fill="#dc2626">CO₂</text>
      </g>
    </g>
  );
};
