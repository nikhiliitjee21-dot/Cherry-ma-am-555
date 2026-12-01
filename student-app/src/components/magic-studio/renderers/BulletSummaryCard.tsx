/**
 * BulletSummaryCard.tsx
 * 10 crisp high-yield revision bullet points for rapid memorization.
 * Strict < 300 LOC cap and clean presentation layout.
 */
import React from "react";
import { BulletItem } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface BulletSummaryCardProps {
  bullets?: BulletItem[];
  fallbackMarkdown?: string;
}

export const BulletSummaryCard: React.FC<BulletSummaryCardProps> = ({ bullets = [], fallbackMarkdown }) => {
  if (bullets.length === 0) {
    return (
      <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-slate-800 text-xs leading-relaxed text-left">
        <MathRenderer text={fallbackMarkdown || "No summary bullets"} isLightBg={true} />
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 text-left">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="text-base">📝</span>
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            10-Bullet Rapid Revision
          </h4>
        </div>
        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold px-2 py-0.5 rounded-full">
          {bullets.length} Key Takeaways
        </span>
      </div>

      <div className="space-y-2">
        {bullets.map((b, idx) => (
          <div
            key={b.id || idx}
            className="flex items-start gap-2.5 p-3 bg-white border border-slate-200/90 rounded-2xl shadow-2xs hover:border-emerald-300 transition-colors"
          >
            <span className="shrink-0 w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center justify-center mt-0.5">
              {idx + 1}
            </span>
            <div className="flex-1 text-xs text-slate-800 leading-relaxed font-sans">
              <MathRenderer text={b.text} isLightBg={true} />
            </div>
            {b.tag && (
              <span className="shrink-0 text-[9px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200/80">
                {b.tag}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BulletSummaryCard;
