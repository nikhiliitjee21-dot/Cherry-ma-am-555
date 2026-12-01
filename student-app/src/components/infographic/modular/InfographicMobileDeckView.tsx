import React, { useState, useMemo } from "react";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { InfographicHeroBanner } from "./InfographicHeroBanner";
import { InfographicModuleCard } from "./InfographicModuleCard";
import { InfographicExamChainFooter } from "./InfographicExamChainFooter";
import { InfographicReferenceTable } from "./InfographicReferenceTable";
import { buildReferenceTableForPoster } from "./referenceTableDataBuilder";
import { Sparkles, Layers } from "lucide-react";
import { renderKatexNode } from "../katexUtils";

export interface InfographicMobileDeckViewProps {
  data: UnifiedPosterData;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
  onToast?: (msg: string) => void;
  onStartLecture?: (topic: string) => void;
}

export const InfographicMobileDeckView: React.FC<InfographicMobileDeckViewProps> = ({
  data,
  renderKatex = renderKatexNode,
  onToast,
  onStartLecture,
}) => {
  const [activeModuleId, setActiveModuleId] = useState<string>("all");
  const referenceTable = useMemo(() => buildReferenceTableForPoster(data), [data]);

  const scrollToModule = (modId: string) => {
    setActiveModuleId(modId);
    if (modId === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(`mobile-mod-${modId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-3 font-sans pb-24">
      {/* Sticky Quick-Jump Navigation Chips */}
      <div className="sticky top-0 z-30 bg-[#0C201A]/95 backdrop-blur-md py-2 px-1 border-b border-emerald-900/50 -mx-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => scrollToModule("all")}
          className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1 ${
            activeModuleId === "all"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "bg-white/10 text-slate-300 hover:text-white"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Overview</span>
        </button>
        {data.modules.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => scrollToModule(m.id)}
            className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
              activeModuleId === m.id
                ? "bg-[#796AEF] text-white shadow-xs"
                : "bg-white/10 text-slate-300 hover:text-white"
            }`}
          >
            M{m.number}: {m.title.length > 14 ? `${m.title.slice(0, 13)}…` : m.title}
          </button>
        ))}
        {referenceTable && (
          <button
            type="button"
            onClick={() => scrollToModule("ref-table")}
            className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1 ${
              activeModuleId === "ref-table"
                ? "bg-[#796AEF] text-white shadow-xs"
                : "bg-white/10 text-slate-300 hover:text-white"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Table</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => scrollToModule("exam-chain")}
          className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
            activeModuleId === "exam-chain"
              ? "bg-amber-400 text-slate-950 shadow-xs"
              : "bg-white/10 text-slate-300 hover:text-white"
          }`}
        >
          ⭐ Exam Chain
        </button>
      </div>

      {/* 1. Hero Sticky Note Banner */}
      <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-slate-200">
        <InfographicHeroBanner header={data.heroHeader} />
      </div>

      {/* 2. Mobile Pedagogical Cards */}
      <div className="flex flex-col gap-3">
        {data.modules.map((mod, idx) => (
          <div
            key={mod.id}
            id={`mobile-mod-${mod.id}`}
            className="transition-all relative"
          >
            <InfographicModuleCard
              mod={mod}
              idx={idx}
              domain={data.domain}
              chapterTitle={data.heroHeader.title}
              renderKatex={renderKatex}
              onStartLecture={onStartLecture}
            />
          </div>
        ))}
      </div>

      {/* 3. Reference Summary Table on Mobile */}
      {referenceTable && (
        <div id="mobile-mod-ref-table" className="bg-white rounded-2xl border border-slate-200 p-2.5 shadow-xs overflow-x-auto">
          <InfographicReferenceTable
            sectionNumber={data.modules.length + 1}
            title={referenceTable.title}
            headers={referenceTable.headers}
            rows={referenceTable.rows}
            quickTips={referenceTable.quickTips}
            renderKatex={renderKatex}
          />
        </div>
      )}

      {/* 4. Bottom Exam Memory Chain */}
      <div id="mobile-mod-exam-chain" className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm">
        <InfographicExamChainFooter bottomBar={data.bottomBar} />
      </div>
    </div>
  );
};
