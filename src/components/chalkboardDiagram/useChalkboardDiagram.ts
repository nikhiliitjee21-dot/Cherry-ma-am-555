import { useState, useEffect } from "react";
import { DiagramType, BioSubTopic, BioFocus, LewisMolecule, CsGateType } from "./types";
import { classifySpeechText, getAtomDetails } from "./diagramClassifier";

export function useChalkboardDiagram(speechText: string) {
  const [diagramType, setDiagramType] = useState<DiagramType>("physics_wave");
  const [isDrawHidden, setIsDrawHidden] = useState(false);

  // Multi-discipline Knobs / Interactive Sliders state
  const [selectedLewisMolecule, setSelectedLewisMolecule] = useState<LewisMolecule>("h2o");
  const [mathA, setMathA] = useState(1);
  const [mathB, setMathB] = useState(-4);
  const [mathC, setMathC] = useState(3);
  
  const [angle, setAngle] = useState(35);
  
  const [waveAmpli, setWaveAmpli] = useState(40);
  const [waveFreq, setWaveFreq] = useState(2);
  const [waveTime, setWaveTime] = useState(0);

  const [atomNumber, setAtomNumber] = useState(6);

  const [bioFocus, setBioFocus] = useState<BioFocus>("all");
  const [bioSubTopic, setBioSubTopic] = useState<BioSubTopic>("plant_cell");
  const [dnaUnwind, setDnaUnwind] = useState(20);
  const [csInputA, setCsInputA] = useState<0 | 1>(1);
  const [csInputB, setCsInputB] = useState<0 | 1>(0);
  const [csGateType, setCsGateType] = useState<CsGateType>("AND");
  const [econDemandShift, setEconDemandShift] = useState(0);
  const [econSupplyShift, setEconSupplyShift] = useState(0);

  // Auto-classify lecture speech
  useEffect(() => {
    const classification = classifySpeechText(speechText);
    if (!classification) return;
    if (classification.diagramType) setDiagramType(classification.diagramType);
    if (classification.lewisMolecule) setSelectedLewisMolecule(classification.lewisMolecule);
    if (classification.bioSubTopic) setBioSubTopic(classification.bioSubTopic);
  }, [speechText]);

  // Request wave animation interval ticker
  useEffect(() => {
    if (diagramType !== "physics_wave" && (diagramType !== "bio_cell" || bioSubTopic !== "neuron")) return;
    let frameId: number;
    const tick = () => {
      setWaveTime((prev) => (prev + 0.08) % (Math.PI * 4));
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [diagramType, bioSubTopic]);

  const atom = getAtomDetails(atomNumber);

  return {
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
  };
}
