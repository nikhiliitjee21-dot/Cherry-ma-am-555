import React from "react";
import { BioSubTopic, BioFocus } from "./types";
import { BotanyDiagrams } from "./BotanyDiagrams";
import { ZoologyDnaDiagrams } from "./ZoologyDnaDiagrams";

interface BiologyDiagramsProps {
  bioSubTopic: BioSubTopic;
  setBioSubTopic: (topic: BioSubTopic) => void;
  bioFocus: BioFocus;
  dnaUnwind: number;
  waveTime: number;
}

const BIO_SUB_TOPICS: { id: BioSubTopic; label: string }[] = [
  { id: "plant_cell", label: "🌿 Botany: Plant Cell" },
  { id: "photosynthesis", label: "☀️ Botany: Photosynthesis" },
  { id: "dna", label: "🧬 Genetics: DNA Helix" },
  { id: "animal_cell", label: "🐾 Zoology: Animal Cell" },
  { id: "neuron", label: "🧠 Zoology: Nerve Cell" },
];

export const BiologyDiagrams: React.FC<BiologyDiagramsProps> = ({
  bioSubTopic,
  setBioSubTopic,
  bioFocus,
  dnaUnwind,
  waveTime,
}) => {
  return (
    <div className="flex flex-col items-center w-full space-y-3" id="biology-chalkboard-wrapper">
      {/* Biology Sub-topic Tabs */}
      <div className="flex flex-wrap justify-center gap-1 w-full bg-zinc-950/80 p-1.5 rounded-lg border border-zinc-900/60 shadow-inner">
        {BIO_SUB_TOPICS.map((sub) => (
          <button
            key={sub.id}
            onClick={() => setBioSubTopic(sub.id)}
            className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded-md transition-all cursor-pointer ${
              bioSubTopic === sub.id
                ? "bg-emerald-900/80 text-emerald-200 border border-emerald-600"
                : "bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-white border border-transparent"
            }`}
          >
            {sub.label}
          </button>
        ))}
      </div>

      <svg className="w-full max-w-[340px] h-[210px] bg-emerald-950/5 rounded-lg border border-emerald-950/20" viewBox="0 0 340 210">
        {(bioSubTopic === "plant_cell" || bioSubTopic === "photosynthesis") && (
          <BotanyDiagrams bioSubTopic={bioSubTopic} bioFocus={bioFocus} />
        )}
        {(bioSubTopic === "dna" || bioSubTopic === "animal_cell" || bioSubTopic === "neuron") && (
          <ZoologyDnaDiagrams
            bioSubTopic={bioSubTopic}
            bioFocus={bioFocus}
            dnaUnwind={dnaUnwind}
            waveTime={waveTime}
          />
        )}
      </svg>
    </div>
  );
};
