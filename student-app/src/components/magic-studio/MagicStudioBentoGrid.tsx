/**
 * MagicStudioBentoGrid.tsx
 * 2-Column Bento Card Grid for Magic Studio transformations.
 * Styled identically to My Hub, STEM Lab & Battle Arena command centers.
 * Mobile-First native ergonomics, strict < 200 LOC.
 */
import React from "react";
import {
  Pin,
  BookOpen,
  Target,
  Zap,
  ArrowRight,
  Sparkles,
  Check,
} from "lucide-react";
import {
  DEFAULT_MAGIC_PRESETS,
  MagicStudioPresetId,
  MagicStudioResult,
} from "../../types/magicStudio";

interface MagicStudioBentoGridProps {
  activePreset: MagicStudioPresetId;
  onSelectPreset: (id: MagicStudioPresetId) => void;
  resultsMap?: Record<string, MagicStudioResult>;
  isGenerating?: boolean;
}

interface FlagshipBentoDef {
  id: MagicStudioPresetId;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBg: string;
  arrowBg: string;
  activeBorder: string;
  sparkle?: boolean;
}

const FLAGSHIP_BENTOS: FlagshipBentoDef[] = [
  {
    id: "sticky",
    title: "Sticky Notes",
    subtitle: "Key formulas & high-yield facts",
    icon: <Pin className="w-5 h-5 text-emerald-600" />,
    iconBg: "bg-emerald-50 border-emerald-100/90",
    arrowBg: "bg-[#059669] hover:bg-[#047857]",
    activeBorder: "border-emerald-400 ring-2 ring-emerald-500/20",
    sparkle: true,
  },
  {
    id: "topper",
    title: "Topper's Sheet",
    subtitle: "Handwritten theory summaries",
    icon: <BookOpen className="w-5 h-5 text-amber-600" />,
    iconBg: "bg-amber-50 border-amber-100/90",
    arrowBg: "bg-[#D97706] hover:bg-[#B45309]",
    activeBorder: "border-amber-400 ring-2 ring-amber-500/20",
  },
  {
    id: "board5marker",
    title: "Board 5-Marker",
    subtitle: "Step-by-step model answers",
    icon: <Target className="w-5 h-5 text-rose-600" />,
    iconBg: "bg-rose-50 border-rose-100/90",
    arrowBg: "bg-[#E11D48] hover:bg-[#BE123C]",
    activeBorder: "border-rose-400 ring-2 ring-rose-500/20",
  },
  {
    id: "formula",
    title: "Formula Deck",
    subtitle: "Equations & SI unit cards",
    icon: <Zap className="w-5 h-5 text-[#5540E8]" />,
    iconBg: "bg-indigo-50 border-indigo-100/90",
    arrowBg: "bg-[#4F3BE0] hover:bg-[#432FD0]",
    activeBorder: "border-indigo-400 ring-2 ring-indigo-500/20",
    sparkle: true,
  },
];

export const MagicStudioBentoGrid: React.FC<MagicStudioBentoGridProps> = ({
  activePreset,
  onSelectPreset,
  resultsMap = {},
  isGenerating = false,
}) => {
  const otherPresets = DEFAULT_MAGIC_PRESETS.filter(
    (p) => !FLAGSHIP_BENTOS.some((b) => b.id === p.id)
  );

  return (
    <div className="space-y-3.5">
      {/* Flagship 2-Column Bento Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
        {FLAGSHIP_BENTOS.map((bento) => {
          const isActive = activePreset === bento.id;
          const isCached = Boolean(resultsMap[bento.id]);

          return (
            <div
              key={bento.id}
              onClick={() => !isGenerating && onSelectPreset(bento.id)}
              className={`group relative bg-white border rounded-3xl p-4 sm:p-4.5 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer active:scale-[0.97] min-h-[160px] overflow-hidden ${
                isActive
                  ? `${bento.activeBorder} shadow-xs`
                  : "border-slate-200/90 hover:border-indigo-300"
              }`}
            >
              {/* Top Row: Squircle Pastel Icon + Circular Action Arrow */}
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`w-11 h-11 rounded-2xl ${bento.iconBg} border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                >
                  {bento.icon}
                </div>

                <div
                  className={`w-9.5 h-9.5 rounded-full ${bento.arrowBg} text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
                >
                  {isCached ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
                  )}
                </div>
              </div>

              {/* Bottom Content: Bold Title + Activity Subtitle */}
              <div className="mt-3.5 space-y-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm sm:text-[14.5px] font-black text-slate-900 tracking-tight leading-snug group-hover:text-[#5540E8] transition-colors line-clamp-1">
                    {bento.title}
                  </h4>
                  {bento.sparkle && (
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  )}
                </div>
                <p className="text-[11px] font-medium text-slate-500 leading-tight line-clamp-2">
                  {bento.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Secondary Horizontal Chip Strip for remaining 10 Presets */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-slate-700">
            More Smart Formats
          </span>
          <span className="text-[10px] font-bold text-[#5540E8] bg-[#EEF0FE] px-2 py-0.5 rounded-full">
            10 More
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1 px-0.5">
          {otherPresets.map((preset) => {
            const isActive = activePreset === preset.id;
            const isCached = Boolean(resultsMap[preset.id]);

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset.id)}
                disabled={isGenerating}
                className={`shrink-0 py-2 px-3 rounded-2xl flex items-center gap-2 border transition-all duration-200 cursor-pointer select-none active:scale-95 ${
                  isActive
                    ? "bg-[#5540E8] text-white border-[#5540E8] shadow-xs font-bold ring-2 ring-[#5540E8]/20"
                    : isCached
                    ? "bg-indigo-50/80 border-indigo-200 text-slate-800 font-semibold"
                    : "bg-white border-slate-200/90 text-slate-700 font-medium hover:border-slate-300 shadow-2xs"
                }`}
              >
                <span className="text-base">{preset.icon}</span>
                <span className="text-xs font-bold whitespace-nowrap">
                  {preset.label}
                </span>
                {isCached && !isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MagicStudioBentoGrid;
