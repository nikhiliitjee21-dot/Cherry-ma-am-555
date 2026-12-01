/**
 * PrerequisiteChainSelector.tsx
 * Subject filtering pills, search input, and interactive cards for selecting dependency chains.
 */
import React from "react";
import { Search, Link, Unlink } from "lucide-react";
import { DiagnosedChain } from "./prerequisiteTypes";

interface PrerequisiteChainSelectorProps {
  isEng: boolean;
  selectedSubject: string;
  onSelectSubject: (subj: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  filteredChains: DiagnosedChain[];
  selectedChainId: string;
  onSelectChainId: (id: string) => void;
}

export const PrerequisiteChainSelector: React.FC<PrerequisiteChainSelectorProps> = ({
  isEng,
  selectedSubject,
  onSelectSubject,
  searchQuery,
  onSearchChange,
  filteredChains,
  selectedChainId,
  onSelectChainId,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-3.5 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        {/* Subject Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: "all", label: isEng ? "🌐 All" : "🌐 सभी" },
            { id: "Mathematics", label: isEng ? "📐 Maths" : "📐 गणित" },
            { id: "Physics", label: isEng ? "⚡ Physics" : "⚡ भौतिकी" },
            { id: "Chemistry", label: isEng ? "🧪 Chemistry" : "🧪 रसायन" },
            { id: "Biology", label: isEng ? "🧬 Biology" : "🧬 जीव विज्ञान" },
          ].map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => onSelectSubject(subj.id)}
              className={`min-h-[40px] sm:min-h-[34px] px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shrink-0 border flex items-center gap-1.5 ${
                selectedSubject === subj.id
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs font-bold"
                  : "bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <span>{subj.label}</span>
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={isEng ? "Search concept or gap..." : "कॉन्सेप्ट या गैप खोजें..."}
            className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 focus:border-[#796AEF] text-slate-900 font-medium placeholder:text-slate-400 transition-all"
          />
        </div>
      </div>

      {/* Chain Picker Carousel / Grid */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              {isEng ? "Concept Chains" : "कॉन्सेप्ट चेन्स"}
            </span>
            <span className="text-[10px] font-mono font-bold bg-indigo-50 text-[#796AEF] px-1.5 py-0.5 rounded-md border border-indigo-200/70">
              {filteredChains.length}
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {isEng ? "Tap to inspect" : "जांचने के लिए चुनें"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredChains.length === 0 ? (
            <div className="col-span-full py-8 px-4 text-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center gap-2.5">
              <p className="text-xs font-semibold text-slate-600">
                {isEng
                  ? "No prerequisite chains match your filter"
                  : "आपके फ़िल्टर से कोई प्रिरिक्विज़िट चेन नहीं मिली"}
              </p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  onSelectSubject("All");
                }}
                className="min-h-[44px] px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-[#796AEF] hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer active:scale-95"
              >
                {isEng ? "Reset Search & Filters" : "फ़िल्टर रीसेट करें"}
              </button>
            </div>
          ) : (
            filteredChains.map((chain) => {
              const isSelected = selectedChainId === chain.id;

              return (
                <button
                  key={chain.id}
                  type="button"
                  onClick={() => onSelectChainId(chain.id)}
                  className={`min-h-[104px] p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? "bg-indigo-50/80 text-slate-900 border-[#796AEF] shadow-xs ring-2 ring-[#796AEF]/20"
                      : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200/80 hover:border-indigo-300 shadow-2xs"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-md ${
                          isSelected
                            ? "bg-[#796AEF] text-white"
                            : "bg-slate-100 text-slate-700 border border-slate-200/70"
                        }`}
                      >
                        {chain.subject} • Class {chain.grade}
                      </span>

                      {chain.hasBrokenLink ? (
                        <span className="text-[9.5px] font-mono font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Unlink className="w-3 h-3 text-rose-600 shrink-0" />
                          <span>{isEng ? "Root Gap" : "रूट गैप"}</span>
                        </span>
                      ) : (
                        <span className="text-[9.5px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Link className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span>{isEng ? "Stable" : "स्थिर"}</span>
                        </span>
                      )}
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug line-clamp-1">
                      {!isEng && chain.hindiTargetConcept ? `${chain.hindiTargetConcept}` : chain.targetConcept}
                    </h4>

                    <p className="text-[11px] font-medium text-slate-500 line-clamp-1">
                      {isEng
                        ? `Ch: ${chain.chapterName}`
                        : `अध्याय: ${chain.hindiChapterName || chain.chapterName}`}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10.5px] font-mono pt-1.5 border-t border-slate-100">
                    <span className="text-amber-800 font-bold flex items-center gap-1">
                      🎯 {chain.boardMarksAtRisk} {isEng ? "Marks at Risk" : "अंक दांव पर"}
                    </span>
                    <span className={isSelected ? "text-[#796AEF] font-bold" : "text-slate-400"}>
                      {chain.nodes.length} {isEng ? "Links →" : "कड़ियाँ →"}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
