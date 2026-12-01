/**
 * TimelineCard.tsx
 * Chronological stage & process timeline card with milestone connectors.
 * Strict < 300 LOC cap and clean presentation layout.
 */
import React from "react";
import { TimelineItem } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface TimelineCardProps {
  timeline?: TimelineItem[];
  fallbackMarkdown?: string;
}

export const TimelineCard: React.FC<TimelineCardProps> = ({ timeline = [], fallbackMarkdown }) => {
  if (timeline.length === 0) {
    return (
      <div className="p-4 bg-purple-50/70 border border-purple-200 rounded-2xl text-slate-800 text-xs leading-relaxed text-left">
        <MathRenderer text={fallbackMarkdown || "No timeline data"} isLightBg={true} />
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 text-left">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="text-base">⏳</span>
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            Process Timeline & Sequence
          </h4>
        </div>
        <span className="text-[10px] bg-purple-50 text-purple-700 border border-purple-200 font-bold px-2 py-0.5 rounded-full">
          {timeline.length} Stages
        </span>
      </div>

      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-purple-200">
        {timeline.map((step, idx) => (
          <div key={idx} className="relative group">
            {/* Dot Indicator */}
            <span className="absolute -left-[19px] top-1.5 w-4 h-4 rounded-full bg-purple-600 text-white font-bold text-[9px] flex items-center justify-center ring-4 ring-white shadow-2xs">
              {step.order || idx + 1}
            </span>

            <div className="p-3 bg-white border border-slate-200/90 rounded-2xl shadow-2xs hover:border-purple-300 transition-all space-y-1">
              <div className="flex items-center justify-between">
                <h5 className="text-xs font-bold text-slate-900">
                  {step.label}
                </h5>
                {step.periodOrStage && (
                  <span className="text-[9.5px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100">
                    {step.periodOrStage}
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-700 leading-relaxed font-sans">
                <MathRenderer text={step.description} isLightBg={true} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimelineCard;
