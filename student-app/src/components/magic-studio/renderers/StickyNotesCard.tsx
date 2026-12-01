/**
 * StickyNotesCard.tsx
 * High-yield colorful sticky notes board with KaTeX math and pin aesthetics.
 * Strict < 300 LOC cap and mobile-first ergonomics.
 */
import React from "react";
import { StickyNoteItem } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface StickyNotesCardProps {
  notes?: StickyNoteItem[];
  fallbackText?: string;
}

const COLOR_CLASSES: Record<string, { bg: string; border: string; text: string; pin: string }> = {
  amber: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-900", pin: "text-amber-500" },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-900", pin: "text-emerald-500" },
  rose: { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-900", pin: "text-rose-500" },
  indigo: { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-900", pin: "text-indigo-500" },
  cyan: { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-900", pin: "text-cyan-500" },
};

export const StickyNotesCard: React.FC<StickyNotesCardProps> = ({ notes = [], fallbackText }) => {
  if (notes.length === 0 && fallbackText) {
    return (
      <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl text-slate-800 text-xs leading-relaxed">
        <MathRenderer text={fallbackText} isLightBg={true} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
      {notes.map((note, idx) => {
        const theme = COLOR_CLASSES[note.color] || COLOR_CLASSES.amber;
        return (
          <div
            key={note.id || idx}
            className={`relative p-3.5 rounded-2xl border ${theme.bg} ${theme.border} shadow-2xs text-left transition-all hover:shadow-xs`}
          >
            {/* Pin indicator */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold flex items-center gap-1.5 text-slate-800">
                <span className="text-sm">📌</span>
                {note.title}
              </span>
              {note.tag && (
                <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/80 border border-slate-200/60 text-slate-600 uppercase tracking-wider">
                  {note.tag}
                </span>
              )}
            </div>

            <div className={`text-xs ${theme.text} leading-relaxed font-sans`}>
              <MathRenderer text={note.content} isLightBg={true} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StickyNotesCard;
