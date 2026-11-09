import React from "react";
import { BioFocus } from "./types";

interface ZoologyDnaDiagramsProps {
  bioSubTopic: "dna" | "animal_cell" | "neuron";
  bioFocus: BioFocus;
  dnaUnwind: number;
  waveTime: number;
}

export const ZoologyDnaDiagrams: React.FC<ZoologyDnaDiagramsProps> = ({
  bioSubTopic,
  bioFocus,
  dnaUnwind,
  waveTime,
}) => {
  if (bioSubTopic === "dna") {
    const points: number[] = Array.from({ length: 15 }, (_, i) => i);
    return (
      <g filter="url(#chalk-roughness)">
        {/* Ribbon A */}
        <path
          d={`M 40,${100 + 40 * Math.sin(0)} ` + points.map(i => {
            const x = 40 + i * 18;
            const y = 100 + 40 * Math.sin((x + dnaUnwind * 1.5) * 0.03);
            return `L ${x},${y}`;
          }).join(" ")}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
        />

        {/* Ribbon B */}
        <path
          d={`M 40,${100 - 40 * Math.sin(0)} ` + points.map(i => {
            const x = 40 + i * 18;
            const y = 100 - 40 * Math.sin((x + dnaUnwind * 1.5) * 0.03);
            return `L ${x},${y}`;
          }).join(" ")}
          fill="none"
          stroke="#c084fc"
          strokeWidth="2.5"
        />

        {points.map((i) => {
          const x = 40 + i * 18;
          const phase = (x + dnaUnwind * 1.5) * 0.03;
          const y1 = 100 + 40 * Math.sin(phase);
          const y2 = 100 - 40 * Math.sin(phase);
          const strokeColor = i % 2 === 0 ? "#fde047" : "#10b981";
          const baseLabel = i % 4 === 0 ? "A-T" : i % 4 === 1 ? "T-A" : i % 4 === 2 ? "G-C" : "C-G";
          
          return (
            <g key={i}>
              <line
                x1={x}
                y1={y1}
                x2={x}
                y2={y2}
                stroke={strokeColor}
                strokeWidth="1.8"
                strokeDasharray="2,2"
              />
              <circle cx={x} cy={y1} r="3.5" fill="#38bdf8" />
              <circle cx={x} cy={y2} r="3.5" fill="#c084fc" />
              {i % 2 === 0 && Math.abs(y1 - y2) > 30 && (
                <text x={x - 4} y="103" fill={strokeColor} className="font-mono text-[5px] font-black">{baseLabel}</text>
              )}
            </g>
          );
        })}

        <text x="35" y="195" fill="#fde047" className="font-mono text-[7px]">
          🧬 Watson-Crick DNA Model: Double Helix with Watson-Crick Complementary Base Pairs
        </text>
        <text x="35" y="206" fill="rgba(255, 255, 255, 0.4)" className="font-mono text-[6.5px]">
          * Adenine (A) pairs with Thymine (T) | Guanine (G) pairs with Cytosine (C)
        </text>
      </g>
    );
  }

  if (bioSubTopic === "animal_cell") {
    return (
      <g filter="url(#chalk-roughness)">
        <circle
          cx="170"
          cy="100"
          r="82"
          fill="none"
          stroke="#fb7185"
          strokeWidth="2.5"
        />
        <circle
          cx="170"
          cy="100"
          r="77"
          fill="none"
          stroke="rgba(251, 113, 133, 0.5)"
          strokeWidth="1.2"
          strokeDasharray="2,2"
        />

        <g>
          <circle
            cx="140"
            cy="100"
            r="22"
            fill="none"
            stroke={bioFocus === "nucleus" ? "#fde047" : "#c084fc"}
            strokeWidth={bioFocus === "nucleus" ? "3" : "1.8"}
          />
          <circle cx="135" cy="95" r="7" fill="none" stroke="#c084fc" strokeWidth="1" />
          <text x="130" y="132" fill="#c084fc" opacity="0.8" className="font-mono text-[7px] font-bold">Nucleus</text>
        </g>

        <g stroke="#38bdf8" fill="none" strokeWidth="1.6">
          <path d="M 195,65 Q 215,70 230,62" />
          <path d="M 197,71 Q 217,76 228,68" />
          <path d="M 199,77 Q 219,82 226,74" />
          <text x="218" y="52" fill="#38bdf8" opacity="0.8" className="font-mono text-[7px] font-bold">Golgi</text>
        </g>

        <g stroke="#fde047" strokeWidth="2.5">
          <line x1="105" y1="65" x2="117" y2="65" />
          <line x1="111" y1="59" x2="111" y2="71" />
          <text x="92" y="52" fill="#fde047" opacity="0.8" className="font-mono text-[7px] font-bold">Centrosome</text>
        </g>

        <g stroke="#f43f5e" fill="none" strokeWidth="1.5">
          <circle cx="105" cy="135" r="6" />
          <line x1="103" y1="135" x2="107" y2="135" />
          <circle cx="215" cy="130" r="6" />
          <line x1="213" y1="130" x2="217" y2="130" />
          <text x="85" y="152" fill="#f43f5e" opacity="0.8" className="font-mono text-[7px] font-bold">Lysosomes</text>
        </g>

        <g stroke="#f97316" fill="none">
          <ellipse
            cx="175"
            cy="145"
            rx="13"
            ry="6"
            transform="rotate(-25 175 145)"
            strokeWidth={bioFocus === "mitochondria" ? "2.5" : "1.5"}
            stroke={bioFocus === "mitochondria" ? "#fde047" : "#f97316"}
          />
        </g>

        {bioFocus !== "all" && (
          <g>
            {bioFocus === "nucleus" && <circle cx="140" cy="100" r="30" fill="none" stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" />}
            {bioFocus === "mitochondria" && <circle cx="175" cy="145" r="20" fill="none" stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" />}
          </g>
        )}

        <text x="35" y="198" fill="#fde047" className="font-mono text-[7.5px]">
          {bioFocus === "all" && "🐾 Animal Cell Model: Lacks rigid Cell Wall, contains Lysosomes & Centrioles (Zoology)"}
          {bioFocus === "nucleus" && "🧠 Nucleus: Governs the cell's genetic processes & nuclear division."}
          {bioFocus === "mitochondria" && "⚡ Mitochondria: Generates ATP through oxidative phosphorylation."}
        </text>
      </g>
    );
  }

  // Neuron
  const normalizedTime = waveTime / (Math.PI * 4);
  const signalX = 110 + normalizedTime * 140;

  return (
    <g filter="url(#chalk-roughness)">
      <path
        d="M 60,110 C 50,90 60,70 80,80 C 95,65 115,85 110,110 C 120,125 100,145 80,135 C 60,140 45,125 60,110"
        fill="none"
        stroke="#fb7185"
        strokeWidth="2"
      />
      <g stroke="#fb7185" strokeWidth="1.5" fill="none">
        <path d="M 55,90 L 35,80 Q 25,90 15,80" />
        <path d="M 80,75 L 75,55 Q 85,45 80,35" />
        <path d="M 105,85 L 125,70 Q 135,70 145,60" />
        <path d="M 105,130 L 125,145 Q 125,155 135,165" />
        <path d="M 60,130 L 40,145 Q 30,145 20,155" />
      </g>

      <circle cx="85" cy="110" r="10" fill="none" stroke="#c084fc" strokeWidth="1.5" />
      <circle cx="82" cy="107" r="3.5" fill="none" stroke="#c084fc" strokeWidth="1" />
      <text x="73" y="128" fill="#c084fc" opacity="0.85" className="font-mono text-[6.5px] font-black">Soma</text>

      <line x1="110" y1="110" x2="250" y2="110" stroke="#fb7185" strokeWidth="2" />
      
      <g stroke="#fde047" strokeWidth="1.2" fill="none">
        <rect x="122" y="102" width="22" height="16" rx="4" />
        <rect x="154" y="102" width="22" height="16" rx="4" />
        <rect x="186" y="102" width="22" height="16" rx="4" />
        <rect x="218" y="102" width="22" height="16" rx="4" />
      </g>
      <text x="155" y="94" fill="#fde047" opacity="0.85" className="font-mono text-[6.5px] font-black">Myelin Sheath</text>

      <g stroke="#fb7185" strokeWidth="1.5" fill="none">
        <path d="M 250,110 Q 265,95 285,90" />
        <circle cx="285" cy="90" r="3" fill="#fb7185" />
        <path d="M 250,110 L 290,110" />
        <circle cx="290" cy="110" r="3" fill="#fb7185" />
        <path d="M 250,110 Q 265,125 285,130" />
        <circle cx="285" cy="130" r="3" fill="#fb7185" />
      </g>
      <text x="260" y="80" fill="#fb7185" opacity="0.85" className="font-mono text-[6.5px] font-black">Terminals</text>

      <g>
        <circle cx={signalX} cy="110" r="5" fill="#fde047" opacity="0.8" className="animate-pulse" />
        <circle cx={signalX} cy="110" r="3" fill="#fde047" />
        <text x={signalX - 15} y="125" fill="#fde047" className="font-mono text-[6px] font-extrabold uppercase">Impulse</text>
      </g>

      <text x="35" y="195" fill="#fde047" className="font-mono text-[7px]">
        ⚡ Nerve Cell (Neuron): Transmitting active Action Potential impulses down myelinated Axon (Zoology)
      </text>
      <text x="35" y="206" fill="rgba(255, 255, 255, 0.4)" className="font-mono text-[6.5px]">
        * Signal propagates saltatorily across Nodes of Ranvier at high velocities
      </text>
    </g>
  );
};
