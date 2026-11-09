import React from "react";
import {
  DiagramType,
  BioSubTopic,
  BioFocus,
  LewisMolecule,
  CsGateType,
  AtomDetail,
} from "./types";
import { QuadraticDiagram, TrigDiagram } from "./MathDiagrams";
import { PhysicsRampDiagram, PhysicsWaveDiagram } from "./PhysicsDiagrams";
import { ChemistryBohrDiagram, ChemistryLewisDiagram } from "./ChemistryDiagrams";
import { BiologyDiagrams } from "./BiologyDiagrams";
import { CsLogicDiagram, EconSupplyDiagram } from "./TechEconDiagrams";

interface DiagramCanvasStageProps {
  diagramType: DiagramType;
  // Math
  mathA: number;
  mathB: number;
  mathC: number;
  angle: number;
  // Wave
  waveAmpli: number;
  waveFreq: number;
  waveTime: number;
  // Bohr & Lewis
  atom: AtomDetail;
  atomNumber: number;
  selectedLewisMolecule: LewisMolecule;
  // Bio
  bioSubTopic: BioSubTopic;
  setBioSubTopic: (topic: BioSubTopic) => void;
  bioFocus: BioFocus;
  dnaUnwind: number;
  // CS Logic
  csGateType: CsGateType;
  csInputA: 0 | 1;
  csInputB: 0 | 1;
  // Econ
  econDemandShift: number;
  econSupplyShift: number;
}

export const DiagramCanvasStage: React.FC<DiagramCanvasStageProps> = ({
  diagramType,
  mathA,
  mathB,
  mathC,
  angle,
  waveAmpli,
  waveFreq,
  waveTime,
  atom,
  atomNumber,
  selectedLewisMolecule,
  bioSubTopic,
  setBioSubTopic,
  bioFocus,
  dnaUnwind,
  csGateType,
  csInputA,
  csInputB,
  econDemandShift,
  econSupplyShift,
}) => {
  return (
    <div className="relative bg-[#061210] border border-emerald-900/10 rounded-lg p-2 flex items-center justify-center min-h-[180px] sm:min-h-[220px]">
      {/* Subtle coordinate dot grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {diagramType === "math_quad" && (
        <QuadraticDiagram mathA={mathA} mathB={mathB} mathC={mathC} />
      )}

      {diagramType === "math_trig" && (
        <TrigDiagram angle={angle} />
      )}

      {diagramType === "physics_ramp" && (
        <PhysicsRampDiagram angle={angle} />
      )}

      {diagramType === "physics_wave" && (
        <PhysicsWaveDiagram waveAmpli={waveAmpli} waveFreq={waveFreq} waveTime={waveTime} />
      )}

      {diagramType === "chemistry_bohr" && (
        <ChemistryBohrDiagram atom={atom} atomNumber={atomNumber} />
      )}

      {diagramType === "chemistry_lewis" && (
        <ChemistryLewisDiagram selectedLewisMolecule={selectedLewisMolecule} />
      )}

      {diagramType === "bio_cell" && (
        <BiologyDiagrams
          bioSubTopic={bioSubTopic}
          setBioSubTopic={setBioSubTopic}
          bioFocus={bioFocus}
          dnaUnwind={dnaUnwind}
          waveTime={waveTime}
        />
      )}

      {diagramType === "cs_logic" && (
        <CsLogicDiagram
          csGateType={csGateType}
          csInputA={csInputA}
          csInputB={csInputB}
        />
      )}

      {diagramType === "econ_supply" && (
        <EconSupplyDiagram
          econDemandShift={econDemandShift}
          econSupplyShift={econSupplyShift}
        />
      )}
    </div>
  );
};
