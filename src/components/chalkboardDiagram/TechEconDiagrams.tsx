import React from "react";
import { CsGateType } from "./types";

interface CsLogicDiagramProps {
  csGateType: CsGateType;
  csInputA: 0 | 1;
  csInputB: 0 | 1;
}

export const CsLogicDiagram: React.FC<CsLogicDiagramProps> = ({
  csGateType,
  csInputA,
  csInputB,
}) => {
  const outVal =
    csGateType === "AND"
      ? csInputA && csInputB ? 1 : 0
      : csGateType === "OR"
      ? csInputA || csInputB ? 1 : 0
      : csGateType === "XOR"
      ? csInputA !== csInputB ? 1 : 0
      : !(csInputA && csInputB) ? 1 : 0; // NAND

  return (
    <svg className="w-full max-w-[320px] h-[200px]" viewBox="0 0 320 200">
      <g filter="url(#chalk-roughness)">
        {/* Inputs on the left */}
        <g>
          <circle cx="45" cy="70" r="12" fill="none" stroke={csInputA ? "#34d399" : "#a1a1aa"} strokeWidth="2" />
          <text x="41" y="74" fill={csInputA ? "#34d399" : "#a1a1aa"} className="font-mono text-[10px] font-bold">{csInputA}</text>
          <text x="20" y="73" fill="rgba(255,255,255,0.6)" className="font-mono text-[8px] font-bold">In A</text>

          <circle cx="45" cy="130" r="12" fill="none" stroke={csInputB ? "#34d399" : "#a1a1aa"} strokeWidth="2" />
          <text x="41" y="134" fill={csInputB ? "#34d399" : "#a1a1aa"} className="font-mono text-[10px] font-bold">{csInputB}</text>
          <text x="20" y="133" fill="rgba(255,255,255,0.6)" className="font-mono text-[8px] font-bold">In B</text>
        </g>

        {/* Wire Connections to Gate */}
        <g>
          <path d="M 57 70 L 120 70" fill="none" stroke={csInputA ? "#34d399" : "#52525b"} strokeWidth="2" />
          <path d="M 57 130 L 120 130" fill="none" stroke={csInputB ? "#34d399" : "#52525b"} strokeWidth="2" />
        </g>

        {/* Gate Symbols */}
        <g transform="translate(10, 0)">
          {csGateType === "AND" && (
            <path d="M 110 55 L 145 55 A 45 45 0 0 1 145 145 L 110 145 Z" fill="none" stroke="#f6e05e" strokeWidth="2.5" />
          )}
          {csGateType === "OR" && (
            <path d="M 100 55 Q 120 100 100 145 Q 145 145 185 100 Q 145 55 100 55 Z" fill="none" stroke="#f6e56e" strokeWidth="2.5" />
          )}
          {csGateType === "XOR" && (
            <>
              <path d="M 105 55 Q 125 100 105 145 Q 150 145 190 100 Q 150 55 105 55 Z" fill="none" stroke="#f6e55e" strokeWidth="2.5" />
              <path d="M 97 55 Q 117 100 97 145" fill="none" stroke="#f6e55e" strokeWidth="1.8" />
            </>
          )}
          {csGateType === "NAND" && (
            <>
              <path d="M 110 55 L 145 55 A 40 40 0 0 1 145 135 L 110 135 Z" fill="none" stroke="#f6e55e" strokeWidth="2.5" />
              <circle cx="190" cy="95" r="5" fill="none" stroke="#f6e55e" strokeWidth="2" />
            </>
          )}
          <text x="122" y="104" fill="#f6e55e" className="font-mono text-[9px] font-bold uppercase tracking-wider">{csGateType}</text>
        </g>

        {/* Output Wire Connection */}
        <path
          d={csGateType === "NAND" ? "M 205 95 L 255 95" : "M 195 100 L 255 100"}
          fill="none"
          stroke={outVal ? "#34d399" : "#52525b"}
          strokeWidth="2.5"
        />

        {/* Final Output Circle */}
        <g>
          <circle cx="270" cy="100" r="14" fill="none" stroke={outVal ? "#34d399" : "#a1a1aa"} strokeWidth="2.5" />
          <text x="266" y="104" fill={outVal ? "#34d399" : "#a1a1aa"} className="font-mono text-[10px] font-bold">{outVal}</text>
          <text x="257" y="125" fill="rgba(255,255,255,0.7)" className="font-mono text-[8px] font-bold uppercase">Out Y</text>
        </g>

        {/* Equation chalk description below */}
        <text x="40" y="185" fill="#fde047" className="font-mono text-[8px]">
          Boolean Formula: Y = {csGateType === "AND" && "A • B"}
          {csGateType === "OR" && "A + B"}
          {csGateType === "XOR" && "A ⊕ B"}
          {csGateType === "NAND" && "!(A • B)"}
        </text>
      </g>
    </svg>
  );
};

interface EconSupplyDiagramProps {
  econDemandShift: number;
  econSupplyShift: number;
}

export const EconSupplyDiagram: React.FC<EconSupplyDiagramProps> = ({
  econDemandShift,
  econSupplyShift,
}) => {
  const yOrigin = 160;
  const xOrigin = 40;
  
  const xE = 150 + (econDemandShift + econSupplyShift) / 2;
  const yE = 100 + (econDemandShift - econSupplyShift) / 2;

  return (
    <svg className="w-full max-w-[320px] h-[200px]" viewBox="0 0 320 200">
      <g filter="url(#chalk-roughness)">
        {/* Axis lines */}
        <line x1={xOrigin} y1="20" x2={xOrigin} y2={yOrigin} stroke="rgba(255,255,255,0.4)" strokeWidth="1.8" />
        <line x1={xOrigin} y1={yOrigin} x2="290" y2={yOrigin} stroke="rgba(255,255,255,0.4)" strokeWidth="1.8" />
        
        <text x="25" y="25" fill="rgba(255,255,255,0.5)" className="font-mono text-[7px]">Price (P)</text>
        <text x="260" y="174" fill="rgba(255,255,255,0.5)" className="font-mono text-[7px]">Quant (Q)</text>

        {/* Reference baseline D0 and S0 */}
        <line x1="50" y1="45" x2="250" y2="155" stroke="rgba(244, 114, 182, 0.25)" strokeWidth="1.2" strokeDasharray="3,3" />
        <line x1="50" y1="155" x2="250" y2="45" stroke="rgba(96, 165, 250, 0.25)" strokeWidth="1.2" strokeDasharray="3,3" />
        <text x="250" y="152" fill="rgba(244, 114, 182, 0.3)" className="font-mono text-[7px]">D₀</text>
        <text x="250" y="52" fill="rgba(96, 165, 250, 0.3)" className="font-mono text-[7px]">S₀</text>

        {/* Active Demand Curve D1 (Pink) */}
        <line
          x1={50 + econDemandShift}
          y1="45"
          x2={250 + econDemandShift}
          y2="155"
          stroke="#f472b6"
          strokeWidth="2.5"
        />
        <text x={252 + econDemandShift} y="152" fill="#f472b6" className="font-mono text-[8px] font-bold">D₁</text>

        {/* Active Supply Curve S1 (Blue) */}
        <line
          x1={50 + econSupplyShift}
          y1="155"
          x2={250 + econSupplyShift}
          y2="45"
          stroke="#60a5fa"
          strokeWidth="2.5"
        />
        <text x={252 + econSupplyShift} y="52" fill="#60a5fa" className="font-mono text-[8px] font-bold">S₁</text>

        {/* Equilibrium Intersection point Projection lines */}
        <line x1={xOrigin} y1={yE} x2={xE} y2={yE} stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
        <line x1={xE} y1={yOrigin} x2={xE} y2={yE} stroke="#fde047" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />

        {/* Intersection spot */}
        <circle cx={xE} cy={yE} r="4.5" fill="#fde047" stroke="#061210" strokeWidth="1" />
        
        {/* P* and Q* markers */}
        <text x="18" y={yE + 3} fill="#fde047" className="font-mono text-[8px] font-bold">P*</text>
        <text x={xE - 5} y="173" fill="#fde047" className="font-mono text-[8px] font-bold">Q*</text>

        {/* Equilibrium Label text */}
        <text x="14" y="193" fill="rgba(253, 224, 71, 0.95)" className="font-mono text-[8px]">
          Equilibrium: Price shift = {((100 - yE) * 0.5).toFixed(1)}% | Qty shift = {((xE - 150) * 0.5).toFixed(1)}%
        </text>
      </g>
    </svg>
  );
};
