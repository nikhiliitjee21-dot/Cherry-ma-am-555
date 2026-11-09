import React from "react";
import { Sliders } from "lucide-react";
import {
  DiagramType,
  BioSubTopic,
  BioFocus,
  LewisMolecule,
  CsGateType,
  AtomDetail,
} from "./types";
import { MathPhysicsControls } from "./MathPhysicsControls";
import { ChemistryTechEconControls } from "./ChemistryTechEconControls";
import { BiologyControls } from "./BiologyControls";

interface DiagramControlsBarProps {
  diagramType: DiagramType;
  // Math
  mathA: number;
  setMathA: (v: number) => void;
  mathB: number;
  setMathB: (v: number) => void;
  mathC: number;
  setMathC: (v: number) => void;
  // Trig & Ramp
  angle: number;
  setAngle: (v: number) => void;
  // Wave
  waveAmpli: number;
  setWaveAmpli: (v: number) => void;
  waveFreq: number;
  setWaveFreq: (v: number) => void;
  // Bohr Atom
  atom: AtomDetail;
  atomNumber: number;
  setAtomNumber: (v: number) => void;
  // Lewis
  selectedLewisMolecule: LewisMolecule;
  setSelectedLewisMolecule: (v: LewisMolecule) => void;
  // Bio
  bioSubTopic: BioSubTopic;
  bioFocus: BioFocus;
  setBioFocus: (v: BioFocus) => void;
  dnaUnwind: number;
  setDnaUnwind: (v: number) => void;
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

export const DiagramControlsBar: React.FC<DiagramControlsBarProps> = ({
  diagramType,
  mathA,
  setMathA,
  mathB,
  setMathB,
  mathC,
  setMathC,
  angle,
  setAngle,
  waveAmpli,
  setWaveAmpli,
  waveFreq,
  setWaveFreq,
  atom,
  atomNumber,
  setAtomNumber,
  selectedLewisMolecule,
  setSelectedLewisMolecule,
  bioSubTopic,
  bioFocus,
  setBioFocus,
  dnaUnwind,
  setDnaUnwind,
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
    <div className="p-3 bg-zinc-900/60 border border-zinc-900 rounded-lg space-y-3 font-mono text-[10px]">
      <div className="flex items-center space-x-2 text-stone-300 font-bold uppercase tracking-wider text-[9px] border-b border-zinc-850 pb-1.5">
        <Sliders className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span>Interactive Variable Controls (Manipulate values live!):</span>
      </div>

      <MathPhysicsControls
        diagramType={diagramType}
        mathA={mathA}
        setMathA={setMathA}
        mathB={mathB}
        setMathB={setMathB}
        mathC={mathC}
        setMathC={setMathC}
        angle={angle}
        setAngle={setAngle}
        waveAmpli={waveAmpli}
        setWaveAmpli={setWaveAmpli}
        waveFreq={waveFreq}
        setWaveFreq={setWaveFreq}
      />

      <ChemistryTechEconControls
        diagramType={diagramType}
        atom={atom}
        atomNumber={atomNumber}
        setAtomNumber={setAtomNumber}
        selectedLewisMolecule={selectedLewisMolecule}
        setSelectedLewisMolecule={setSelectedLewisMolecule}
        setAngle={setAngle}
        csInputA={csInputA}
        setCsInputA={setCsInputA}
        csInputB={csInputB}
        setCsInputB={setCsInputB}
        csGateType={csGateType}
        setCsGateType={setCsGateType}
        econDemandShift={econDemandShift}
        setEconDemandShift={setEconDemandShift}
        econSupplyShift={econSupplyShift}
        setEconSupplyShift={setEconSupplyShift}
      />

      {diagramType === "bio_cell" && (
        <BiologyControls
          bioSubTopic={bioSubTopic}
          bioFocus={bioFocus}
          setBioFocus={setBioFocus}
          dnaUnwind={dnaUnwind}
          setDnaUnwind={setDnaUnwind}
        />
      )}
    </div>
  );
};
