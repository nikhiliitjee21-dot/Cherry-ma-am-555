import React, { useState } from "react";
import { Search, Wand2, RefreshCw, Trash2, Sparkles } from "lucide-react";
import { AISimulationSpec } from "./labTypes";
import { CURATED_CUSTOM_SIMULATIONS } from "./customSimPresets";

interface LabAISimGeneratorBarProps {
  onGenerateSim: (topic: string) => Promise<void>;
  isGenerating: boolean;
  userCustomSims: AISimulationSpec[];
  activeSimId: string | null;
  onSelectSim: (sim: AISimulationSpec) => void;
  onDeleteSim: (id: string) => void;
  currentInputTopic?: string;
}

const INSPIRATION_CHIPS = [
  { label: "Atwood's Machine (FBD)", icon: "⚖️" },
  { label: "Newton's Laws (F=ma)", icon: "🚀" },
  { label: "Bernoulli's Principle", icon: "✈️" },
  { label: "Photoelectric Effect", icon: "💡" },
  { label: "DNA Replication", icon: "🧬" },
  { label: "Carnot Heat Engine", icon: "🔥" },
  { label: "Doppler Effect", icon: "🌊" },
  { label: "Ideal Gas Law", icon: "🎈" },
];

export const LabAISimGeneratorBar: React.FC<LabAISimGeneratorBarProps> = ({
  onGenerateSim,
  isGenerating,
  userCustomSims,
  activeSimId,
  onSelectSim,
  onDeleteSim,
}) => {
  const [topicInput, setTopicInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicInput.trim() || isGenerating) return;
    onGenerateSim(topicInput.trim());
  };

  const handleChipClick = (label: string) => {
    setTopicInput(label);
    onGenerateSim(label);
  };

  return (
    <div className="w-full space-y-2.5 select-none text-left">
      {/* Search Input Box */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder='Type any topic (e.g. "Bernoulli Principle", "DNA Replication")...'
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 focus:border-[#796AEF] transition-all shadow-3xs"
          />
        </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={isGenerating || !topicInput.trim()}
          className="w-full py-2.5 px-4 bg-[#796AEF] hover:bg-[#6857DE] disabled:opacity-50 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer active:scale-95"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Generating AI Lab Simulation...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-3.5 h-3.5" />
              <span>✨ Generate AI Sim</span>
            </>
          )}
        </button>
      </form>

      {/* Inspiration Topics Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
        <span className="text-[11px] font-bold text-slate-700 shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#796AEF]" />
          <span>Inspiration Topics:</span>
        </span>

        {INSPIRATION_CHIPS.map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => handleChipClick(chip.label)}
            className="px-2.5 py-1 rounded-xl bg-white border border-slate-200/80 hover:border-[#796AEF] hover:text-[#796AEF] text-slate-700 text-xs font-semibold shrink-0 transition-all flex items-center gap-1 cursor-pointer active:scale-95 shadow-3xs"
          >
            <span>{chip.icon}</span>
            <span>{chip.label}</span>
          </button>
        ))}
      </div>

      {/* My Generated Labs Carousel (if any exist) */}
      {userCustomSims.length > 0 && (
        <div className="space-y-1.5 pt-1 border-t border-slate-200/60">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            My Generated Labs ({userCustomSims.length})
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
            {userCustomSims.map((sim) => {
              const isSelected = activeSimId === sim.id;
              return (
                <div
                  key={sim.id}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    isSelected
                      ? "bg-[#796AEF] text-white shadow-xs"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-indigo-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectSim(sim)}
                    className="truncate max-w-[140px] text-left"
                  >
                    {sim.title}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSim(sim.id);
                    }}
                    className="p-1 hover:text-red-400 transition-colors"
                    title="Delete simulation"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default LabAISimGeneratorBar;
