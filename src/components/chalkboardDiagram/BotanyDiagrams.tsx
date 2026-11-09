import React from "react";
import { BioFocus } from "./types";

interface BotanyDiagramsProps {
  bioSubTopic: "plant_cell" | "photosynthesis";
  bioFocus: BioFocus;
}

export const BotanyDiagrams: React.FC<BotanyDiagramsProps> = ({
  bioSubTopic,
  bioFocus,
}) => {
  if (bioSubTopic === "photosynthesis") {
    return (
      <g filter="url(#chalk-roughness)">
        {/* Solar illumination */}
        <g stroke="#fde047" fill="none" strokeWidth="1.5">
          <circle cx="50" cy="45" r="12" />
          <line x1="50" y1="25" x2="50" y2="15" />
          <line x1="50" y1="65" x2="50" y2="75" />
          <line x1="30" y1="45" x2="20" y2="45" />
          <line x1="70" y1="45" x2="80" y2="45" />
          <line x1="36" y1="31" x2="28" y2="23" />
          <line x1="64" y1="59" x2="72" y2="67" />
          <line x1="64" y1="31" x2="72" y2="23" />
          <line x1="36" y1="59" x2="28" y2="67" />
          <text x="32" y="90" fill="#fde047" className="font-mono text-[8px] font-black">Sunlight (hν)</text>
        </g>

        {/* Leaf structure */}
        <path
          d="M 120,110 C 130,55 240,55 270,110 C 240,165 130,165 120,110 Z"
          fill="none"
          stroke="#10b981"
          strokeWidth="2.5"
        />
        <path
          d="M 100,110 C 140,110 210,110 270,110"
          fill="none"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="3,3"
        />

        {/* H2O Water Input */}
        <g stroke="#38bdf8" strokeWidth="2" fill="none">
          <path d="M 40,150 Q 80,155 110,130" />
          <polygon points="110,130 102,130 108,137" fill="#38bdf8" />
          <text x="35" y="170" fill="#38bdf8" className="font-mono text-[8px] font-bold">H₂O Water In</text>
        </g>

        {/* CO2 Gas Input */}
        <g stroke="#a78bfa" strokeWidth="2" fill="none">
          <path d="M 140,30 Q 170,45 185,75" />
          <polygon points="185,75 178,71 187,68" fill="#a78bfa" />
          <text x="145" y="24" fill="#a78bfa" className="font-mono text-[8px] font-bold">CO₂ Gas In</text>
        </g>

        {/* O2 Gas Output */}
        <g stroke="#f43f5e" strokeWidth="2" fill="none">
          <path d="M 230,120 Q 275,130 300,105" />
          <polygon points="300,105 292,107 296,100" fill="#f43f5e" />
          <text x="270" y="94" fill="#f43f5e" className="font-mono text-[8px] font-bold">O₂ Gas Out ↑</text>
        </g>

        <rect x="55" y="180" width="230" height="20" rx="6" fill="#0b282d" stroke="rgba(253, 224, 71, 0.3)" strokeWidth="1" />
        <text x="65" y="193" fill="#fde047" className="font-mono text-[7px] font-black tracking-wide">
          Equation: 6CO₂ + 6H₂O + light ───→ C₆H₁₂O₆ + 6O₂
        </text>
      </g>
    );
  }

  // Plant Cell
  return (
    <g filter="url(#chalk-roughness)">
      <polygon
        points="45,20 295,20 315,50 315,150 295,180 45,180 25,150 25,50"
        fill="none"
        stroke="#10b981"
        strokeWidth="2.5"
      />
      <polygon
        points="50,25 290,25 308,52 308,148 290,175 50,175 32,148 32,52"
        fill="none"
        stroke="rgba(16, 185, 129, 0.5)"
        strokeWidth="1.2"
        strokeDasharray="3,3"
      />
      <path
        d="M 150,75 Q 180,60 220,75 T 240,120 Q 220,150 170,145 T 140,100 Z"
        fill="none"
        stroke={bioFocus === "vacuole" ? "#fde047" : "#38bdf8"}
        strokeWidth={bioFocus === "vacuole" ? "3" : "1.8"}
      />
      <text x="165" y="110" fill="#38bdf8" opacity="0.6" className="font-mono text-[7px] font-bold">Vacuole (Botany)</text>

      <g>
        <circle
          cx="90"
          cy="110"
          r="22"
          fill="none"
          stroke={bioFocus === "nucleus" ? "#fde047" : "#c084fc"}
          strokeWidth={bioFocus === "nucleus" ? "3" : "1.8"}
        />
        <circle cx="85" cy="105" r="7" fill="none" stroke="#c084fc" strokeWidth="1" />
        <text x="80" y="142" fill="#c084fc" opacity="0.8" className="font-mono text-[7px] font-bold">Nucleus</text>
      </g>

      <g stroke="#10b981" fill="none">
        <ellipse
          cx="265"
          cy="60"
          rx="13"
          ry="7"
          transform="rotate(25 265 60)"
          strokeWidth={bioFocus === "chloroplast" ? "2.5" : "1.5"}
          stroke={bioFocus === "chloroplast" ? "#fde047" : "#10b981"}
        />
        <ellipse
          cx="255"
          cy="145"
          rx="13"
          ry="7"
          transform="rotate(-35 255 145)"
          strokeWidth={bioFocus === "chloroplast" ? "2.5" : "1.5"}
          stroke={bioFocus === "chloroplast" ? "#fde047" : "#10b981"}
        />
      </g>

      <g stroke="#f97316" fill="none">
        <ellipse
          cx="65"
          cy="55"
          rx="13"
          ry="6"
          transform="rotate(-15 65 55)"
          strokeWidth={bioFocus === "mitochondria" ? "2.5" : "1.5"}
          stroke={bioFocus === "mitochondria" ? "#fde047" : "#f97316"}
        />
        <ellipse
          cx="205"
          cy="50"
          rx="13"
          ry="6"
          transform="rotate(45 205 50)"
          strokeWidth={bioFocus === "mitochondria" ? "2.5" : "1.5"}
          stroke={bioFocus === "mitochondria" ? "#fde047" : "#f97316"}
        />
      </g>

      {bioFocus !== "all" && (
        <g>
          {bioFocus === "nucleus" && <circle cx="90" cy="110" r="30" fill="none" stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" />}
          {bioFocus === "vacuole" && <circle cx="185" cy="110" r="50" fill="none" stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" />}
          {bioFocus === "mitochondria" && (
            <>
              <circle cx="65" cy="55" r="20" fill="none" stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" />
              <circle cx="205" cy="50" r="20" fill="none" stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" />
            </>
          )}
          {bioFocus === "chloroplast" && (
            <>
              <circle cx="265" cy="60" r="20" fill="none" stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" />
              <circle cx="255" cy="145" r="20" fill="none" stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" />
            </>
          )}
        </g>
      )}

      <text x="35" y="198" fill="#fde047" className="font-mono text-[7.5px]">
        {bioFocus === "all" && "🌿 Plant Cell Model: Rigged with rigid Cell Wall & Chloroplasts (Botany)"}
        {bioFocus === "nucleus" && "🧠 Nucleus: Core chromosomal DNA containment unit."}
        {bioFocus === "vacuole" && "💧 Central Vacuole: High turgor pressure maintenance."}
        {bioFocus === "mitochondria" && "⚡ Mitochondria: Double-membrane powerhouse generating cellular ATP."}
        {bioFocus === "chloroplast" && "☀️ Chloroplast: Site of light-harvesting Thylakoids & Calvin Cycle."}
      </text>
    </g>
  );
};
