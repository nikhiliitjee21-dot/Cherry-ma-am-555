import React from "react";
import { Star, Atom, Eye, Compass, Globe, Lightbulb, Sparkles } from "lucide-react";
import { UnifiedHeroHeader } from "../../../types/unifiedInfographicTypes";

export interface InfographicHeroBannerProps {
  header: UnifiedHeroHeader;
  coreThesis?: string;
  oneSentenceSummary?: string;
}

export const InfographicHeroBanner: React.FC<InfographicHeroBannerProps> = ({
  header,
  coreThesis,
  oneSentenceSummary,
}) => {
  const renderEmblem = () => {
    switch (header.badgeIcon) {
      case "molecule":
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-800">
            <Atom className="w-5 h-5 text-sky-600 animate-spin-slow" />
            <div className="text-left">
              <span className="block text-[10px] font-black uppercase tracking-wider text-sky-900">Molecular</span>
              <span className="block text-[9px] text-sky-600 font-medium">Symmetry</span>
            </div>
          </div>
        );
      case "geometry":
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800">
            <Compass className="w-5 h-5 text-amber-600" />
            <div className="text-left">
              <span className="block text-[10px] font-black uppercase tracking-wider text-amber-900">Cartesian</span>
              <span className="block text-[9px] text-amber-600 font-medium">Geometry</span>
            </div>
          </div>
        );
      case "eye":
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-800">
            <Eye className="w-5 h-5 text-cyan-600" />
            <div className="text-left">
              <span className="block text-[10px] font-black uppercase tracking-wider text-cyan-900">Anatomical</span>
              <span className="block text-[9px] text-cyan-600 font-medium">Optics</span>
            </div>
          </div>
        );
      case "globe":
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800">
            <Globe className="w-5 h-5 text-emerald-600" />
            <div className="text-left">
              <span className="block text-[10px] font-black uppercase tracking-wider text-emerald-900">Historical</span>
              <span className="block text-[9px] text-emerald-600 font-medium">Chronology</span>
            </div>
          </div>
        );
      case "lightbulb":
      default:
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800">
            <Sparkles className="w-5 h-5 text-[#796AEF]" />
            <div className="text-left">
              <span className="block text-[10px] font-black uppercase tracking-wider text-indigo-900">Axiomatic</span>
              <span className="block text-[9px] text-indigo-600 font-medium">Principles</span>
            </div>
          </div>
        );
    }
  };

  const executiveSummary =
    oneSentenceSummary ||
    header.subtitle ||
    coreThesis ||
    "Fundamental governing axioms, quantitative frameworks, and examination traps distilled for rapid academic mastery.";

  return (
    <div className="w-full space-y-2 text-left">
      {/* 1. Main Reference-Style Top Brand Banner */}
      <div className="w-full bg-[#0B2545] rounded-xl sm:rounded-2xl p-3 sm:py-3 sm:px-5 text-white shadow-sm flex items-center justify-between gap-3 border border-slate-900">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="p-1.5 rounded-lg bg-amber-400/20 text-amber-300 border border-amber-300/40 shrink-0">
            <Star className="w-4 h-4 fill-amber-300" />
          </span>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base md:text-lg font-black tracking-wide uppercase font-sans truncate text-white">
              {header.title}
            </h1>
            <p className="text-[10px] sm:text-[11px] font-mono tracking-wider text-sky-200/90 uppercase font-bold">
              COMPLETE REVISION CHEAT SHEET • HIGH-YIELD AXIOMS
            </p>
          </div>
        </div>

        {/* Right Badge */}
        {header.stickyNote && (
          <span className="hidden sm:inline-block text-[10px] font-bold text-amber-900 bg-amber-200 border border-amber-300 px-3 py-1 rounded-full shrink-0 shadow-2xs">
            {header.stickyNote}
          </span>
        )}
      </div>

      {/* 2. One-Sentence Core Hook & Visual Emblem Box */}
      <div className="w-full bg-amber-50/50 border border-amber-200/90 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-start gap-2 flex-1 min-w-0">
          <span className="p-1 rounded-md bg-amber-100 text-amber-700 shrink-0 mt-0.5">
            <Lightbulb className="w-3.5 h-3.5 fill-amber-400" />
          </span>
          <p className="text-[11px] sm:text-xs text-slate-800 font-medium leading-relaxed">
            {executiveSummary}
          </p>
        </div>

        {/* Right Chapter Emblem */}
        <div className="shrink-0 self-end sm:self-center">
          {renderEmblem()}
        </div>
      </div>
    </div>
  );
};
