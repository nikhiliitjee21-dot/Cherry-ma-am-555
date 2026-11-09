import React from "react";
import { DiagramType, LewisMolecule, CsGateType, AtomDetail } from "./types";

interface ChemistryTechEconControlsProps {
  diagramType: DiagramType;
  // Bohr Atom
  atom: AtomDetail;
  atomNumber: number;
  setAtomNumber: (v: number) => void;
  // Lewis
  selectedLewisMolecule: LewisMolecule;
  setSelectedLewisMolecule: (v: LewisMolecule) => void;
  setAngle: (v: number) => void;
  // CS Logic
  csInputA: 0 | 1;
  setCsInputA: (v: 0 | 1) => void;
  csInputB: 0 | 1;
  setCsInputB: (v: 0 | 1) => void;
  csGateType: CsGateType;
  setCsGateType: (v: CsGateType) => void;
  // Econ
  econDemandShift: number;
  setEconDemandShift: (v: number) => void;
  econSupplyShift: number;
  setEconSupplyShift: (v: number) => void;
}

export const ChemistryTechEconControls: React.FC<ChemistryTechEconControlsProps> = ({
  diagramType,
  atom,
  atomNumber,
  setAtomNumber,
  selectedLewisMolecule,
  setSelectedLewisMolecule,
  setAngle,
  csInputA,
  setCsInputA,
  csInputB,
  setCsInputB,
  csGateType,
  setCsGateType,
  econDemandShift,
  setEconDemandShift,
  econSupplyShift,
  setEconSupplyShift,
}) => {
  return (
    <>
      {/* 5. Chemistry Bohr Orbit Knobs */}
      {diagramType === "chemistry_bohr" && (
        <div className="space-y-2 max-w-md">
          <div className="flex justify-between items-center">
            <span className="text-stone-300">Select Atomic Element (Atomic Number):</span>
            <span className="text-yellow-300 font-bold text-xs font-mono">{atom.name} ({atom.sym}) (Z={atomNumber})</span>
          </div>
          <div className="flex items-center space-x-3">
            <input 
              type="range" min="1" max="10" value={atomNumber} 
              onChange={(e) => setAtomNumber(parseInt(e.target.value))}
              className="flex-1 h-1.5 bg-zinc-800 rounded appearance-none cursor-pointer accent-emerald-500"
            />
            <span className="text-[8px] text-zinc-500 uppercase">Limit: H (1) to Ne (10)</span>
          </div>
        </div>
      )}

      {/* 6. Molecular Bonds Knobs */}
      {diagramType === "chemistry_lewis" && (
        <div className="space-y-1">
          <span className="text-zinc-400 block mb-1">Select molecular skeletal structures detected on board:</span>
          <div className="flex space-x-2">
            {[
              { label: "Water H₂O", key: "h2o" as const },
              { label: "Carbon Dioxide CO₂", key: "co2" as const },
              { label: "Methane CH₄", key: "ch4" as const }
            ].map((mol) => (
              <button
                key={mol.label}
                onClick={() => {
                  setSelectedLewisMolecule(mol.key);
                  if (mol.key === "co2") {
                    setAngle(90);
                  } else {
                    setAngle(45);
                  }
                }}
                className={`px-2.5 py-1 border rounded cursor-pointer transition-colors text-[9px] font-mono font-bold ${
                  selectedLewisMolecule === mol.key
                    ? "bg-emerald-900/60 border-emerald-500 text-emerald-200"
                    : "bg-zinc-950 border-zinc-850 hover:border-zinc-750 text-stone-300"
                }`}
              >
                {mol.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 8. CS Logic Circuits Gates Sim */}
      {diagramType === "cs_logic" && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-4 border-b border-zinc-850 pb-2">
            <div className="space-y-1">
              <span className="text-zinc-400 block font-mono text-[8.5px] uppercase">Toggle Inputs:</span>
              <div className="flex space-x-1.5">
                <button
                  onClick={() => setCsInputA(csInputA === 1 ? 0 : 1)}
                  className={`px-2.5 py-1 text-[9px] font-mono font-black border rounded cursor-pointer ${
                    csInputA ? "bg-emerald-950 border-emerald-500 text-emerald-300" : "bg-zinc-950 border-zinc-850 text-zinc-500"
                  }`}
                >
                  Input A = {csInputA}
                </button>
                <button
                  onClick={() => setCsInputB(csInputB === 1 ? 0 : 1)}
                  className={`px-2.5 py-1 text-[9px] font-mono font-black border rounded cursor-pointer ${
                    csInputB ? "bg-emerald-950 border-emerald-500 text-emerald-300" : "bg-zinc-950 border-zinc-850 text-zinc-500"
                  }`}
                >
                  Input B = {csInputB}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-zinc-400 block font-mono text-[8.5px] uppercase">Select Logic Operator Gate:</span>
              <div className="flex space-x-1">
                {(["AND", "OR", "XOR", "NAND"] as const).map((gate) => (
                  <button
                    key={gate}
                    onClick={() => setCsGateType(gate)}
                    className={`px-2 py-1 text-[9px] font-mono font-bold rounded border transition-colors cursor-pointer ${
                      csGateType === gate
                        ? "bg-yellow-950/40 border-yellow-500 text-yellow-300"
                        : "bg-zinc-950 border-zinc-850 hover:border-zinc-750 text-zinc-400"
                    }`}
                  >
                    {gate}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 9. Economic Equilibrium Curve Shifts */}
      {diagramType === "econ_supply" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <span className="text-zinc-400 flex justify-between">
              <span>Demand Shift (D₁):</span>
              <span className="text-pink-400 font-bold font-mono">
                {econDemandShift === 0 ? "No Shift" : econDemandShift > 0 ? `+${(econDemandShift * 0.5).toFixed(0)}% Right` : `${(econDemandShift * 0.5).toFixed(0)}% Left`}
              </span>
            </span>
            <input
              type="range"
              min="-40"
              max="40"
              step="5"
              value={econDemandShift}
              onChange={(e) => setEconDemandShift(parseInt(e.target.value))}
              className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-pink-500"
            />
          </div>

          <div className="space-y-1">
            <span className="text-zinc-400 flex justify-between">
              <span>Supply Shift (S₁):</span>
              <span className="text-blue-400 font-bold font-mono">
                {econSupplyShift === 0 ? "No Shift" : econSupplyShift > 0 ? `+${(econSupplyShift * 0.5).toFixed(0)}% Right` : `${(econSupplyShift * 0.5).toFixed(0)}% Left`}
              </span>
            </span>
            <input
              type="range"
              min="-40"
              max="40"
              step="5"
              value={econSupplyShift}
              onChange={(e) => setEconSupplyShift(parseInt(e.target.value))}
              className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-blue-400"
            />
          </div>
        </div>
      )}
    </>
  );
};
