import React from "react";
import { Sparkles } from "lucide-react";

export interface MnemonicGeneratorDrawerProps {
  customTopic: string;
  setCustomTopic: (t: string) => void;
  generatorSubject: "Physics" | "Chemistry" | "Mathematics" | "Biology";
  setGeneratorSubject: (s: "Physics" | "Chemistry" | "Mathematics" | "Biology") => void;
  generatorStyle: "all" | "bollywood" | "acronym" | "visual_story";
  setGeneratorStyle: (st: "bollywood" | "acronym" | "visual_story") => void;
  isGenerating: boolean;
  onGenerate: (topic?: string) => void;
  onClose: () => void;
}

const INSPIRATION_CHIPS = [
  "Snell's Law of Refraction",
  "Trigonometric values 0° to 90°",
  "Convex vs Concave Sign Convention",
  "Kinetic Energy vs Momentum",
  "Digestive Enzymes in Humans",
];

export const MnemonicGeneratorDrawer: React.FC<MnemonicGeneratorDrawerProps> = ({
  customTopic,
  setCustomTopic,
  generatorSubject,
  setGeneratorSubject,
  generatorStyle,
  setGeneratorStyle,
  isGenerating,
  onGenerate,
  onClose,
}) => {
  return (
    <div className="bg-white border border-indigo-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3 overflow-hidden text-left">
      <div className="flex items-center justify-between">
        <h5 className="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#796AEF]" />
          Invent Custom Mnemonic for Any Formula or Topic
        </h5>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
        >
          Close ✕
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="sm:col-span-2 space-y-1">
          <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            Formula, Chapter, or Concept Name:
          </label>
          <input
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onGenerate();
            }}
            placeholder="e.g., Trigonometry standard angles, Snell's law, Mitosis phases..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#796AEF]"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            Subject Category:
          </label>
          <select
            value={generatorSubject}
            onChange={(e) =>
              setGeneratorSubject(
                e.target.value as "Physics" | "Chemistry" | "Mathematics" | "Biology"
              )
            }
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#796AEF]"
          >
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Biology">Biology</option>
          </select>
        </div>
      </div>

      {/* Quick Inspiration Chips */}
      <div className="space-y-1 pt-1">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
          Quick Inspiration Ideas:
        </span>
        <div className="flex items-center gap-1.5 flex-wrap">
          {INSPIRATION_CHIPS.map((chip, cIdx) => (
            <button
              key={cIdx}
              type="button"
              onClick={() => {
                setCustomTopic(chip);
                onGenerate(chip);
              }}
              className="bg-indigo-50/80 hover:bg-indigo-100 border border-indigo-200 text-[#796AEF] text-[11px] font-bold px-2.5 py-1 rounded-full transition-all cursor-pointer active:scale-95"
            >
              + {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Style Selector & Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <span className="text-[11.5px] font-bold text-slate-600">Style:</span>
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200">
            {[
              { id: "bollywood" as const, label: "🎭 Bollywood Rhyme" },
              { id: "acronym" as const, label: "🔤 Acronym" },
              { id: "visual_story" as const, label: "🧠 Mind Palace" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setGeneratorStyle(s.id)}
                className={`text-[10.5px] sm:text-[11px] font-bold px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                  generatorStyle === s.id
                    ? "bg-[#796AEF] text-white font-black"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={isGenerating || !customTopic.trim()}
          onClick={() => onGenerate()}
          className="bg-[#796AEF] hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold px-5 py-2 rounded-xl transition-all cursor-pointer shadow-xs active:scale-95 flex items-center justify-center gap-1.5"
        >
          {isGenerating ? (
            <>
              <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Inventing Memory Trick...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Generate Mnemonic Card ✨</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
