import React from "react";
import { Activity } from "lucide-react";
import { ChalkboardDiagramProps } from "./chalkboardDiagram/types";
import { useChalkboardDiagram } from "./chalkboardDiagram/useChalkboardDiagram";
import { DiagramHeader } from "./chalkboardDiagram/DiagramHeader";
import { DiagramCanvasStage } from "./chalkboardDiagram/DiagramCanvasStage";
import { DiagramControlsBar } from "./chalkboardDiagram/DiagramControlsBar";

export const ChalkboardDiagram: React.FC<ChalkboardDiagramProps> = ({ speechText }) => {
  const {
    diagramType,
    setDiagramType,
    isDrawHidden,
    setIsDrawHidden,
    selectedLewisMolecule,
    setSelectedLewisMolecule,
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
    waveTime,
    atomNumber,
    setAtomNumber,
    atom,
    bioFocus,
    setBioFocus,
    bioSubTopic,
    setBioSubTopic,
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
  } = useChalkboardDiagram(speechText);

  if (isDrawHidden) {
    return (
      <div className="my-2 p-2.5 border border-dashed border-emerald-900/30 bg-zinc-950/45 rounded-lg flex items-center justify-between font-mono text-[9px]">
        <span className="text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
          <Activity className="w-3 h-3 text-zinc-600 animate-pulse" />
          Interactive Chalkboard Sketchpad is Minimized
        </span>
        <button
          onClick={() => setIsDrawHidden(false)}
          className="px-2 py-0.5 bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 font-bold rounded transition-colors cursor-pointer"
        >
          📝 Show Sketchpad
        </button>
      </div>
    );
  }

  return (
    <div
      className="my-4 p-4 border border-emerald-950/40 bg-zinc-950/60 rounded-xl space-y-4 shadow-xl select-none max-w-full overflow-hidden animate-chalk-fade"
      id="interactive-chalk-workspace-block"
    >
      {/* SVG hand-drawn filter declarations crucial for realistic chalkboard look */}
      <svg className="absolute w-0 h-0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="chalk-roughness" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <DiagramHeader
        diagramType={diagramType}
        setDiagramType={setDiagramType}
        bioSubTopic={bioSubTopic}
        onMinimize={() => setIsDrawHidden(true)}
      />

      <DiagramCanvasStage
        diagramType={diagramType}
        mathA={mathA}
        mathB={mathB}
        mathC={mathC}
        angle={angle}
        waveAmpli={waveAmpli}
        waveFreq={waveFreq}
        waveTime={waveTime}
        atom={atom}
        atomNumber={atomNumber}
        selectedLewisMolecule={selectedLewisMolecule}
        bioSubTopic={bioSubTopic}
        setBioSubTopic={setBioSubTopic}
        bioFocus={bioFocus}
        dnaUnwind={dnaUnwind}
        csGateType={csGateType}
        csInputA={csInputA}
        csInputB={csInputB}
        econDemandShift={econDemandShift}
        econSupplyShift={econSupplyShift}
      />

      <DiagramControlsBar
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
        atom={atom}
        atomNumber={atomNumber}
        setAtomNumber={setAtomNumber}
        selectedLewisMolecule={selectedLewisMolecule}
        setSelectedLewisMolecule={setSelectedLewisMolecule}
        bioSubTopic={bioSubTopic}
        bioFocus={bioFocus}
        setBioFocus={setBioFocus}
        dnaUnwind={dnaUnwind}
        setDnaUnwind={setDnaUnwind}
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
    </div>
  );
};
export default ChalkboardDiagram;
