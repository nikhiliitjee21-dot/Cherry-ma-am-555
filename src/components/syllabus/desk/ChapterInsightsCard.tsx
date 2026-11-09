import React, { useState } from "react";
import {
  Brain,
  Sigma,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ArrowRight,
  Palette,
  Layers,
  BookOpen,
  HelpCircle,
  ShieldAlert,
} from "lucide-react";
import { ExtractedChapterInsights, ConceptInfographicData } from "../../../types";
import { InsightsTabPanels, InsightsTabType } from "./chapterInsights/InsightsTabPanels";

export interface ChapterInsightsCardProps {
  insights: ExtractedChapterInsights;
  infographicData?: ConceptInfographicData | null;
  onOpenInfographic?: (topic: string, rawText?: string, options?: any) => void;
}

export const ChapterInsightsCard: React.FC<ChapterInsightsCardProps> = ({
  insights,
  infographicData,
  onOpenInfographic,
}) => {
  const [activeTab, setActiveTab] = useState<InsightsTabType>(
    insights.blueprint ? "blueprint" : "frameworks"
  );
  const [isExpanded, setIsExpanded] = useState(true);

  if (!insights) return null;

  const handleOpenPoster = () => {
    if (onOpenInfographic) {
      onOpenInfographic(insights.chapterTitle, undefined, {
        infographicData: infographicData || undefined,
      });
    }
  };

  return (
    <div className="bg-white border-2 border-indigo-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-xs text-left space-y-3.5 animate-fade-in select-none">
      {/* Header Banner */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 text-[#796AEF] flex items-center justify-center shrink-0 shadow-2xs">
            <Brain className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-[#796AEF] bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                2-Stage AI Document Intelligence
              </span>
              <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                {insights.subject} • {insights.grade}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-1 truncate">
              {insights.chapterTitle}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          aria-label={isExpanded ? "Collapse" : "Expand"}
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Persona Badge from Stage 1 */}
      {insights.adoptedPersona && (
        <div className="p-2.5 bg-gradient-to-r from-indigo-50/90 to-purple-50/70 border border-indigo-100 rounded-xl text-xs flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
          <span className="text-slate-700 truncate">
            <strong className="text-indigo-900">{insights.adoptedPersona}</strong>
          </span>
        </div>
      )}

      {/* Chapter High-Yield Summary & Core Thesis */}
      <div className="space-y-1.5 bg-slate-50/80 p-2.5 rounded-xl border border-slate-200/80 text-xs">
        {insights.coreThesis && (
          <p className="font-semibold text-slate-800 leading-snug">
            <strong className="text-[#796AEF]">Core Thesis:</strong> {insights.coreThesis}
          </p>
        )}
        <p className="text-slate-600 leading-relaxed">{insights.summary}</p>
      </div>

      {/* Quick Metrics Bar */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="bg-indigo-50/60 border border-indigo-100/80 p-2 rounded-xl">
          <span className="block text-[10px] text-slate-500 font-medium">Frameworks</span>
          <span className="font-bold text-[#796AEF] text-sm">
            {insights.detailedFrameworks?.length || insights.coreConcepts?.length || 0}
          </span>
        </div>
        <div className="bg-rose-50/60 border border-rose-100/80 p-2 rounded-xl">
          <span className="block text-[10px] text-slate-500 font-medium">Exam Traps</span>
          <span className="font-bold text-rose-600 text-sm">{insights.examTraps?.length || 0}</span>
        </div>
        <div className="bg-emerald-50/60 border border-emerald-100/80 p-2 rounded-xl">
          <span className="block text-[10px] text-slate-500 font-medium">Blueprint Ready</span>
          <span className="font-bold text-emerald-600 text-sm">
            {insights.blueprint ? "100% HD" : "Ready"}
          </span>
        </div>
      </div>

      {/* Detailed Insights Tabs (Collapsible) */}
      {isExpanded && (
        <div className="space-y-2 pt-1">
          <div className="flex items-center gap-1 overflow-x-auto pb-1.5 scrollbar-none border-b border-slate-100">
            {insights.blueprint && (
              <button
                type="button"
                onClick={() => setActiveTab("blueprint")}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer ${
                  activeTab === "blueprint"
                    ? "bg-[#796AEF] text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <Palette className="w-3 h-3" />
                <span>Blueprint</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setActiveTab("frameworks")}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer ${
                activeTab === "frameworks"
                  ? "bg-[#796AEF] text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>Frameworks</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("formulas")}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer ${
                activeTab === "formulas"
                  ? "bg-[#796AEF] text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Sigma className="w-3 h-3" />
              <span>Formulas</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("jargon")}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer ${
                activeTab === "jargon"
                  ? "bg-[#796AEF] text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <BookOpen className="w-3 h-3" />
              <span>Jargon</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("analysis")}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer ${
                activeTab === "analysis"
                  ? "bg-[#796AEF] text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <ShieldAlert className="w-3 h-3" />
              <span>Analysis</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("recall")}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer ${
                activeTab === "recall"
                  ? "bg-[#796AEF] text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <HelpCircle className="w-3 h-3" />
              <span>Recall Qs</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("traps")}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer ${
                activeTab === "traps"
                  ? "bg-[#796AEF] text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <AlertTriangle className="w-3 h-3" />
              <span>Traps</span>
            </button>
          </div>

          <InsightsTabPanels activeTab={activeTab} insights={insights} />
        </div>
      )}

      {/* Primary Conversion CTA to 1-Sheet Infographic Poster */}
      <button
        type="button"
        onClick={handleOpenPoster}
        className="w-full py-3 px-4 rounded-xl bg-[#796AEF] hover:bg-[#6858e0] active:scale-98 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-amber-300" />
        <span>Open 1-Sheet Visual Infographic Poster</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
