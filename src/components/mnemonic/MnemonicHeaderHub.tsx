import React from "react";
import { Lightbulb, Sparkles, Search } from "lucide-react";

export interface MnemonicHeaderHubProps {
  masteredCount: number;
  totalCount: number;
  masteryPercentage: number;
  savedVaultCount: number;
  selectedSubject: string;
  onSelectSubject: (sub: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  showGeneratorDrawer: boolean;
  onToggleGeneratorDrawer: () => void;
}

const SUBJECT_TABS = [
  { id: "All", label: "🌟 All Tricks" },
  { id: "Physics", label: "⚡ Physics" },
  { id: "Chemistry", label: "🧪 Chemistry" },
  { id: "Mathematics", label: "📐 Mathematics" },
  { id: "Biology", label: "🧬 Biology" },
];

export const MnemonicHeaderHub: React.FC<MnemonicHeaderHubProps> = ({
  masteredCount,
  totalCount,
  masteryPercentage,
  savedVaultCount,
  selectedSubject,
  onSelectSubject,
  searchQuery,
  onSearchChange,
  showGeneratorDrawer,
  onToggleGeneratorDrawer,
}) => {
  return (
    <div className="space-y-4 text-left">
      {/* Hero Card */}
      <div className="bg-white border border-indigo-200/90 rounded-3xl p-4 sm:p-5 shadow-xs text-left relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-500 fill-amber-400" />
                Interactive AI Mnemonic Studio & Memory Vault
              </h4>
              <span className="text-[10.5px] font-mono font-bold text-indigo-900 bg-indigo-100 border border-indigo-200 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                3D Flip Cards & Voice
              </span>
            </div>
            <p className="text-[13px] text-slate-600 mt-1 font-medium leading-relaxed">
              Tap any card to <strong>Flip & Reveal</strong> Bollywood dialogues, catchy rhymes, and Mind Palace visual tricks that make exam formulas unforgettable!
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleGeneratorDrawer}
              className="bg-[#796AEF] hover:bg-indigo-700 text-white text-xs font-bold px-3.5 py-2 rounded-2xl transition-all cursor-pointer flex items-center gap-1.5 shadow-xs active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{showGeneratorDrawer ? "Close Generator" : "Invent New Mnemonic ✨"}</span>
            </button>
          </div>
        </div>

        {/* Active Recall Mastery Progress Bar */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between text-[11.5px] font-bold text-slate-600">
              <span>Formula Retention Mastery: {masteredCount} of {totalCount} Mastered</span>
              <span className="text-emerald-700 font-mono font-black">{masteryPercentage}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div
                style={{ width: `${masteryPercentage}%` }}
                className="h-full bg-gradient-to-r from-[#796AEF] to-emerald-500 rounded-full transition-all duration-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-2xl text-[11.5px] font-bold text-amber-900 shrink-0">
            <span>⭐ Vault:</span>
            <span className="font-mono font-black bg-white px-1.5 py-0.5 rounded-lg border border-amber-200">
              {savedVaultCount} Saved
            </span>
          </div>
        </div>
      </div>

      {/* Filter Chips & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {SUBJECT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectSubject(tab.id)}
              className={`shrink-0 text-[11.5px] sm:text-[12px] font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                selectedSubject === tab.id
                  ? "bg-[#796AEF] text-white border-indigo-700 shadow-xs font-black"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onSelectSubject("Vault")}
            className={`shrink-0 text-[11.5px] sm:text-[12px] font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
              selectedSubject === "Vault"
                ? "bg-[#796AEF] text-white border-indigo-700 shadow-xs font-black"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            ⭐ Vault ({savedVaultCount})
          </button>
        </div>

        <div className="relative shrink-0 sm:w-60">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search trick or formula..."
            className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF]"
          />
        </div>
      </div>
    </div>
  );
};
