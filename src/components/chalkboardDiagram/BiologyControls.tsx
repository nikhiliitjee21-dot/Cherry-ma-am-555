import React from "react";
import { BioSubTopic, BioFocus } from "./types";

interface BiologyControlsProps {
  bioSubTopic: BioSubTopic;
  bioFocus: BioFocus;
  setBioFocus: (f: BioFocus) => void;
  dnaUnwind: number;
  setDnaUnwind: (u: number) => void;
}

export const BiologyControls: React.FC<BiologyControlsProps> = ({
  bioSubTopic,
  bioFocus,
  setBioFocus,
  dnaUnwind,
  setDnaUnwind,
}) => {
  return (
    <div className="space-y-3 p-3 bg-zinc-900/30 rounded-lg border border-zinc-900/50">
      {(bioSubTopic === "plant_cell" || bioSubTopic === "animal_cell") && (
        <div className="space-y-1.5">
          <span className="text-zinc-400 block font-mono text-[9px] uppercase tracking-wider">
            Highlight {bioSubTopic === "plant_cell" ? "Plant" : "Animal"} Organelle:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all" as const, label: "🔍 Show All Structure" },
              { id: "nucleus" as const, label: "🧠 Focus Nucleus" },
              { id: "mitochondria" as const, label: "⚡ Focus Mitochondria" },
              ...(bioSubTopic === "plant_cell" ? [
                { id: "vacuole" as const, label: "💧 Focus Vacuole" },
                { id: "chloroplast" as const, label: "☀️ Focus Chloroplast" }
              ] : [])
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setBioFocus(opt.id)}
                className={`px-2 py-1 text-[9px] font-mono font-bold rounded border transition-colors cursor-pointer ${
                  bioFocus === opt.id
                    ? "bg-emerald-900/60 border-emerald-500 text-emerald-200"
                    : "bg-zinc-950 border-zinc-850 hover:border-zinc-750 text-zinc-400 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {bioSubTopic === "dna" && (
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-zinc-400 font-mono text-[9px] uppercase tracking-wider">
            <span>DNA Double Helix Unwinding Torsion:</span>
            <span className="text-emerald-400 font-bold">{dnaUnwind}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="2"
            value={dnaUnwind}
            onChange={(e) => setDnaUnwind(parseInt(e.target.value))}
            className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-emerald-500"
          />
          <span className="text-[8px] text-zinc-500 font-mono block">
            * Move slider to rotate or wind/unwind the base-paired strands.
          </span>
        </div>
      )}

      {bioSubTopic === "photosynthesis" && (
        <div className="space-y-1.5 text-[10px] font-mono leading-relaxed text-zinc-300">
          <span className="text-zinc-400 block font-mono text-[9px] uppercase tracking-wider">
            🌿 Botany Photosynthesis Reaction Mechanics:
          </span>
          <p>
            Chlorophyll pigments inside Thylakoid membranes absorb <strong className="text-yellow-300">Sunlight (hν)</strong>, triggering photolysis of <strong className="text-sky-300">H₂O</strong> (releasing oxygen byproduct) and driving the synthesis of ATP and NADPH to fix <strong className="text-purple-300">CO₂</strong> into energy-rich sugars.
          </p>
        </div>
      )}

      {bioSubTopic === "neuron" && (
        <div className="space-y-1 text-[10px] font-mono text-zinc-300">
          <span className="text-zinc-400 block font-mono text-[9px] uppercase tracking-wider">
            🧠 Zoology Neural Transmission (Action Potential):
          </span>
          <p className="leading-normal">
            The electrical impulse (Action Potential) travels down the <strong className="text-pink-300">Axon</strong>. The insulated <strong className="text-yellow-300">Myelin Sheaths</strong> force the signal to jump from node to node (Saltatory Conduction), maximizing velocity!
          </p>
        </div>
      )}
    </div>
  );
};
