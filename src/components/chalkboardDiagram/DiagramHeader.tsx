import React from "react";
import { Activity } from "lucide-react";
import { DiagramType, BioSubTopic } from "./types";

interface DiagramHeaderProps {
  diagramType: DiagramType;
  setDiagramType: (dt: DiagramType) => void;
  bioSubTopic: BioSubTopic;
  onMinimize: () => void;
}

const CATEGORIES: { id: DiagramType; label: string }[] = [
  { id: "math_quad", label: "📈 Parabola" },
  { id: "math_trig", label: "📐 Trigonometry" },
  { id: "physics_wave", label: "〰️ Wave Harmonics" },
  { id: "physics_ramp", label: "⏹️ Ramp Force" },
  { id: "chemistry_bohr", label: "⚛️ Bohr Atom" },
  { id: "chemistry_lewis", label: "🧪 Lewis Molecule" },
  { id: "bio_cell", label: "🌿 Biology Engine" },
  { id: "cs_logic", label: "💻 Logic Circuit" },
  { id: "econ_supply", label: "📊 Supply & Demand" },
];

export const DiagramHeader: React.FC<DiagramHeaderProps> = ({
  diagramType,
  setDiagramType,
  bioSubTopic,
  onMinimize,
}) => {
  return (
    <>
      {/* Manual Drawing Category Selector */}
      <div className="flex flex-wrap gap-1 border-b border-zinc-900 pb-3" id="discipline-tab-bar">
        {CATEGORIES.map((item) => (
          <button
            key={item.id}
            onClick={() => setDiagramType(item.id)}
            className={`px-2 py-1 text-[9px] font-mono font-bold rounded transition-colors cursor-pointer ${
              diagramType === item.id
                ? "bg-emerald-900/80 text-emerald-200 border border-emerald-700/80"
                : "bg-zinc-950 hover:bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-850"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Diagram Header */}
      <div className="flex items-center justify-between border-b border-zinc-900/60 pb-1.5">
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-[10px] font-mono font-bold tracking-wider text-amber-300 uppercase">
            {diagramType === "math_quad" && "📐 Math: Parabolas & Axes Graph"}
            {diagramType === "math_trig" && "📐 Math: Right Triangle Trigonometry"}
            {diagramType === "physics_ramp" && "⚛️ Physics: Free Body Ramp Forces"}
            {diagramType === "physics_wave" && "⚛️ Physics: Interactive Wave Harmonics"}
            {diagramType === "chemistry_bohr" && "🧬 Sci: Bohr Shell Atomic Simulator"}
            {diagramType === "chemistry_lewis" && "🧬 Sci: Molecular Covalent Skeletal Bonds"}
            {diagramType === "bio_cell" && `🌿 Bio: Botany & Zoology Diagram Engine (${bioSubTopic === "plant_cell" ? "Plant Cell" : bioSubTopic === "animal_cell" ? "Animal Cell" : bioSubTopic === "photosynthesis" ? "Photosynthesis" : bioSubTopic === "dna" ? "DNA Helix" : "Neuron"})`}
            {diagramType === "cs_logic" && "💻 CS: Digital Logic Gate Combinations"}
            {diagramType === "econ_supply" && "📊 Econ: Supply and Demand Equilibrium Curve"}
          </span>
        </div>
        <div className="flex items-center space-x-2 font-mono text-[9px] text-zinc-500">
          <span>VECTOR CHALK ART</span>
          <button 
            onClick={onMinimize} 
            className="text-stone-400 hover:text-pink-400 underline font-semibold transition-colors cursor-pointer"
          >
            Minimize
          </button>
        </div>
      </div>
    </>
  );
};
