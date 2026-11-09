/**
 * TrapAlertCard.tsx
 * Crimson warning card shielding students from negative marking and tricky exam traps.
 * Strict < 300 LOC cap and high-contrast alert design.
 */
import React from "react";
import { TrapItem } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface TrapAlertCardProps {
  traps?: TrapItem[];
  fallbackMarkdown?: string;
}

export const TrapAlertCard: React.FC<TrapAlertCardProps> = ({ traps = [], fallbackMarkdown }) => {
  if (traps.length === 0 && fallbackMarkdown) {
    return (
      <div className="p-4 bg-rose-50/70 border border-rose-200 rounded-2xl text-slate-800 text-xs leading-relaxed text-left">
        <MathRenderer text={fallbackMarkdown} isLightBg={true} />
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 text-left">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="text-base">⚠️</span>
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            Examiner Traps & Negative-Marking Shield
          </h4>
        </div>
        <span className="text-[10px] bg-rose-50 text-rose-700 border border-rose-200 font-bold px-2 py-0.5 rounded-full">
          Avoid -1 Trap
        </span>
      </div>

      <div className="space-y-3">
        {traps.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 bg-white border border-rose-200 rounded-2xl shadow-2xs space-y-2.5"
          >
            <div className="flex items-center gap-2 pb-1 border-b border-rose-100">
              <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 font-bold text-[10px] flex items-center justify-center">
                #{idx + 1}
              </span>
              <h5 className="text-xs font-bold text-rose-900">
                {item.trapTitle}
              </h5>
            </div>

            {/* Common blunder */}
            <div className="p-2.5 bg-rose-50/70 rounded-xl border border-rose-100 text-xs text-rose-900 leading-relaxed">
              <span className="font-bold text-rose-700 mr-1">❌ Common Blunder:</span>
              <MathRenderer text={item.studentBlunder} isLightBg={true} />
            </div>

            {/* Examiner Trick */}
            {item.examinerTrick && (
              <div className="p-2.5 bg-amber-50/70 rounded-xl border border-amber-200/80 text-xs text-amber-900 leading-relaxed">
                <span className="font-bold text-amber-700 mr-1">⚡ Examiner Trap:</span>
                <MathRenderer text={item.examinerTrick} isLightBg={true} />
              </div>
            )}

            {/* Correct Method */}
            <div className="p-2.5 bg-emerald-50/70 rounded-xl border border-emerald-200 text-xs text-emerald-900 leading-relaxed">
              <span className="font-bold text-emerald-700 mr-1">✅ Pro Correction:</span>
              <MathRenderer text={item.correctMethod} isLightBg={true} />
            </div>

            {/* Pro tip */}
            {item.proTip && (
              <div className="text-[11px] text-slate-600 pl-1 font-medium">
                💡 <span className="text-slate-800 font-bold">Rule:</span> {item.proTip}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrapAlertCard;
