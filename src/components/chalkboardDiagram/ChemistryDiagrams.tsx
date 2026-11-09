import React from "react";
import { AtomDetail, LewisMolecule } from "./types";

interface ChemistryBohrDiagramProps {
  atom: AtomDetail;
  atomNumber: number;
}

export const ChemistryBohrDiagram: React.FC<ChemistryBohrDiagramProps> = ({
  atom,
  atomNumber,
}) => {
  return (
    <svg className="w-full max-w-[320px] h-[200px]" viewBox="0 0 320 200">
      <g filter="url(#chalk-roughness)">
        {/* Central Nucleus cluster */}
        <circle cx="160" cy="100" r="18" fill="rgba(239, 68, 68, 0.25)" stroke="#ef4444" strokeWidth="2.5" />
        <text x="146" y="103" fill="rgba(255,255,255,0.95)" className="font-mono text-[9px] font-bold uppercase tracking-wider text-center select-all">
          {atom.sym} ({atomNumber})
        </text>
        <text x="142" y="117" fill="rgba(255,255,255,0.4)" className="font-mono text-[7px]" />

        {/* Bohr electron shells orbits */}
        {atom.shells.map((electronsCount, index) => {
          const radius = 38 + index * 26;
          return (
            <g key={index}>
              {/* Ring orbit */}
              <circle cx="160" cy="100" r={radius} fill="none" stroke="rgba(255, 255, 255, 0.24)" strokeWidth="1.2" strokeDasharray="4,3" />
              
              {/* Orbit shell indicators */}
              <text x={160 + radius + 4} y="96" fill="rgba(255,255,255,0.3)" className="font-mono text-[7px]">n={index + 1}</text>

              {/* Electron dots spaced evenly on circumference */}
              {Array.from({ length: electronsCount }).map((_, eIdx) => {
                const angleRad = (eIdx / electronsCount) * Math.PI * 2 + (index * 0.4);
                const ex = 160 + radius * Math.cos(angleRad);
                const ey = 100 + radius * Math.sin(angleRad);
                return (
                  <g key={eIdx}>
                    <circle cx={ex} cy={ey} r="4.2" fill={atom.color} stroke="#061210" strokeWidth="1" />
                    <circle cx={ex} cy={ey} r="1.5" fill="#000000" />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Atomic name banner */}
        <text x="20" y="32" fill={atom.color} className="font-mono text-[10px] uppercase font-bold tracking-widest chalk-font">
          {atom.name} ({atom.sym}) Bohr structure
        </text>
        <text x="20" y="47" fill="rgba(255,255,255,0.6)" className="font-mono text-[9px]">
          Config: {atom.shells.join("-")} • Total e⁻: {atomNumber}
        </text>
      </g>
    </svg>
  );
};

interface ChemistryLewisDiagramProps {
  selectedLewisMolecule: LewisMolecule;
}

export const ChemistryLewisDiagram: React.FC<ChemistryLewisDiagramProps> = ({
  selectedLewisMolecule,
}) => {
  let molecularName = "Water Molecule";
  let formula = "H₂O";
  
  if (selectedLewisMolecule === "co2") {
    molecularName = "Carbon Dioxide";
    formula = "CO₂";
  } else if (selectedLewisMolecule === "ch4") {
    molecularName = "Methane";
    formula = "CH₄";
  }

  return (
    <svg className="w-full max-w-[320px] h-[200px]" viewBox="0 0 320 200">
      <g filter="url(#chalk-roughness)">
        {/* Title labels */}
        <text x="20" y="32" fill="#34d399" className="font-mono text-[10px] font-bold uppercase tracking-widest chalk-font">
          {molecularName} Skeletal Lewis Model
        </text>
        <text x="20" y="47" fill="rgba(255,255,255,0.6)" className="font-mono text-[9px]">
          Formula: {formula} • Covalent bonds shared electrons
        </text>

        {formula === "CO₂" ? (
          <g transform="translate(40, 20)">
            <circle cx="120" cy="90" r="15" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
            <text x="114" y="94" fill="#60a5fa" className="font-mono text-xs font-bold">C</text>
            
            <circle cx="50" cy="90" r="15" fill="none" stroke="#f43f5e" strokeWidth="2.5" />
            <text x="44" y="94" fill="#f43f5e" className="font-mono text-xs font-bold">O</text>

            <circle cx="190" cy="90" r="15" fill="none" stroke="#f43f5e" strokeWidth="2.5" />
            <text x="184" y="94" fill="#f43f5e" className="font-mono text-xs font-bold">O</text>

            <line x1="68" y1="85" x2="102" y2="85" stroke="rgba(255,255,255,0.8)" strokeWidth="2.2" />
            <line x1="68" y1="95" x2="102" y2="95" stroke="rgba(255,255,255,0.8)" strokeWidth="2.2" />

            <line x1="138" y1="85" x2="172" y2="85" stroke="rgba(255,255,255,0.8)" strokeWidth="2.2" />
            <line x1="138" y1="95" x2="172" y2="95" stroke="rgba(255,255,255,0.8)" strokeWidth="2.2" />

            {/* Lone pairs */}
            <circle cx="40" cy="68" r="2.2" fill="#f43f5e" />
            <circle cx="48" cy="68" r="2.2" fill="#f43f5e" />
            <circle cx="40" cy="112" r="2.2" fill="#f43f5e" />
            <circle cx="48" cy="112" r="2.2" fill="#f43f5e" />

            <circle cx="192" cy="68" r="2.2" fill="#f43f5e" />
            <circle cx="200" cy="68" r="2.2" fill="#f43f5e" />
            <circle cx="192" cy="112" r="2.2" fill="#f43f5e" />
            <circle cx="200" cy="112" r="2.2" fill="#f43f5e" />
          </g>
        ) : formula === "CH₄" ? (
          <g transform="translate(40, 10)">
            <circle cx="120" cy="90" r="15" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
            <text x="114" y="94" fill="#60a5fa" className="font-mono text-xs font-bold">C</text>

            <circle cx="120" cy="30" r="11" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
            <text x="116" y="34" fill="rgba(255,255,255,0.85)" className="font-mono text-[9px] font-bold">H</text>

            <circle cx="120" cy="150" r="11" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
            <text x="116" y="154" fill="rgba(255,255,255,0.85)" className="font-mono text-[9px] font-bold">H</text>

            <circle cx="60" cy="90" r="11" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
            <text x="56" y="94" fill="rgba(255,255,255,0.85)" className="font-mono text-[9px] font-bold">H</text>

            <circle cx="180" cy="90" r="11" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
            <text x="176" y="94" fill="rgba(255,255,255,0.85)" className="font-mono text-[9px] font-bold">H</text>

            <line x1="120" y1="44" x2="120" y2="72" stroke="white" strokeWidth="2" />
            <line x1="120" y1="108" x2="120" y2="136" stroke="white" strokeWidth="2" />
            <line x1="74" y1="90" x2="102" y2="90" stroke="white" strokeWidth="2" />
            <line x1="138" y1="90" x2="166" y2="90" stroke="white" strokeWidth="2" />
          </g>
        ) : (
          /* Default: H2O */
          <g transform="translate(40, 15)">
            <circle cx="120" cy="70" r="15" fill="none" stroke="#f43f5e" strokeWidth="2.5" />
            <text x="114" y="74" fill="#f43f5e" className="font-mono text-xs font-bold">O</text>

            <circle cx="110" cy="46" r="2.2" fill="#f43f5e" />
            <circle cx="116" cy="42" r="2.2" fill="#f43f5e" />
            <circle cx="130" cy="46" r="2.2" fill="#f43f5e" />
            <circle cx="124" cy="42" r="2.2" fill="#f43f5e" />

            <circle cx="70" cy="120" r="11" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
            <text x="66" y="124" fill="rgba(255,255,255,0.85)" className="font-mono text-[9px] font-bold">H</text>

            <circle cx="170" cy="120" r="11" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
            <text x="166" y="124" fill="rgba(255,255,255,0.85)" className="font-mono text-[9px] font-bold">H</text>

            <line x1="108" y1="82" x2="82" y2="108" stroke="white" strokeWidth="2" />
            <line x1="132" y1="82" x2="158" y2="108" stroke="white" strokeWidth="2" />

            <text x="100" y="135" fill="rgba(255,255,255,0.4)" className="font-mono text-[8px]">Angle: 104.5°</text>
          </g>
        )}
      </g>
    </svg>
  );
};
