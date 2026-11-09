/**
 * ToppersNotesCard.tsx
 * Authentic ruled notebook page renderer for Topper's handwritten-style notes.
 * Strict < 300 LOC cap and clean styling.
 */
import React from "react";
import { MathRenderer } from "../../MathRenderer";

interface ToppersNotesCardProps {
  title: string;
  markdownContent: string;
  subtitle?: string;
}

export const ToppersNotesCard: React.FC<ToppersNotesCardProps> = ({
  title,
  markdownContent,
  subtitle
}) => {
  return (
    <div className="relative w-full bg-[#FCFBF7] border border-amber-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xs text-left overflow-hidden">
      {/* Notebook red margin line */}
      <div className="absolute top-0 bottom-0 left-6 sm:left-10 w-[1.5px] bg-rose-300/70 pointer-events-none" />

      {/* Header Stamp */}
      <div className="pl-6 sm:pl-8 pb-3 border-b border-indigo-100 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm">✍️</span>
            <span className="text-[10px] font-bold tracking-widest text-[#796AEF] uppercase">
              TOPPER'S REVISION NOTEBOOK
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight mt-0.5">
            {title}
          </h3>
          {subtitle && (
            <p className="text-[11px] text-slate-500 font-medium">{subtitle}</p>
          )}
        </div>
        <span className="shrink-0 text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full font-bold">
          ⭐ 100/100 Yield
        </span>
      </div>

      {/* Ruled Paper Body */}
      <div
        className="pl-6 sm:pl-8 pt-4 space-y-3 font-sans text-xs sm:text-[13px] text-slate-800 leading-relaxed"
        style={{
          backgroundImage: "linear-gradient(to bottom, transparent 96%, rgba(203, 213, 225, 0.45) 98%)",
          backgroundSize: "100% 1.85rem",
          lineHeight: "1.85rem",
        }}
      >
        <MathRenderer text={markdownContent} isLightBg={true} />
      </div>

      {/* Bottom Pro Tip Callout */}
      <div className="ml-6 sm:ml-8 mt-4 p-2.5 bg-indigo-50/80 rounded-xl border border-indigo-100/80 flex items-center gap-2 text-[11px] text-[#796AEF]">
        <span className="font-bold">💡 Pro Tip:</span>
        <span className="text-slate-700">
          Underline key laws in blue ballpoint and box formulas with a pencil during exams.
        </span>
      </div>
    </div>
  );
};

export default ToppersNotesCard;
