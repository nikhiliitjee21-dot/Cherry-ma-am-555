import React from "react";
import { Check, X, ArrowRight, Smile, Meh, Frown, ShieldAlert, Award } from "lucide-react";

export interface PatternStep {
  label: string;
  iconName?: "smile" | "meh" | "frown" | "alert" | "award";
}

export interface InfographicPositiveNegativeGridProps {
  positiveTitle?: string;
  positivePoints: string[];
  negativeTitle?: string;
  negativePoints: string[];
  patternTitle?: string;
  patternSteps?: PatternStep[];
  patternFooterNote?: string;
}

export const InfographicPositiveNegativeGrid: React.FC<InfographicPositiveNegativeGridProps> = ({
  positiveTitle = "Positive Reforms",
  positivePoints,
  negativeTitle = "Negative Reaction",
  negativePoints,
  patternTitle = "THE PATTERN",
  patternSteps,
  patternFooterNote,
}) => {
  const renderPatternIcon = (iconName?: string) => {
    switch (iconName) {
      case "smile":
        return <Smile className="w-3.5 h-3.5 text-amber-500" />;
      case "meh":
        return <Meh className="w-3.5 h-3.5 text-amber-600" />;
      case "frown":
        return <Frown className="w-3.5 h-3.5 text-rose-500" />;
      case "alert":
        return <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />;
      case "award":
      default:
        return <Award className="w-3.5 h-3.5 text-emerald-600" />;
    }
  };

  return (
    <div className="space-y-2.5 text-left text-xs">
      {/* 1. Two-Column Check vs Cross Split Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-stretch">
        {/* Left Column: Positive */}
        <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/90 space-y-1.5 flex flex-col justify-start">
          <div className="flex items-center gap-1.5 pb-1 border-b border-emerald-200">
            <span className="w-5 h-5 rounded-md bg-emerald-600 text-white flex items-center justify-center font-bold">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
            <span className="font-bold text-emerald-950 text-xs tracking-wide">
              {positiveTitle}
            </span>
          </div>
          <ul className="space-y-1.5 pt-0.5 text-[11px] text-emerald-950">
            {positivePoints.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0 stroke-[2.5]" />
                <span className="leading-snug">{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Negative */}
        <div className="p-3 rounded-xl bg-rose-50/50 border border-rose-200/90 space-y-1.5 flex flex-col justify-start">
          <div className="flex items-center gap-1.5 pb-1 border-b border-rose-200">
            <span className="w-5 h-5 rounded-md bg-rose-600 text-white flex items-center justify-center font-bold">
              <X className="w-3.5 h-3.5 stroke-[3]" />
            </span>
            <span className="font-bold text-rose-950 text-xs tracking-wide">
              {negativeTitle}
            </span>
          </div>
          <ul className="space-y-1.5 pt-0.5 text-[11px] text-rose-950">
            {negativePoints.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <X className="w-3.5 h-3.5 text-rose-600 mt-0.5 shrink-0 stroke-[2.5]" />
                <span className="leading-snug">{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 2. The Pattern Cause-and-Effect Chain Ribbon */}
      {patternSteps && patternSteps.length > 0 && (
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
          <span className="text-[10px] font-black uppercase text-slate-800 tracking-wider block text-center">
            {patternTitle}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
            {patternSteps.map((step, idx) => (
              <React.Fragment key={idx}>
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200 shadow-3xs text-[10.5px] font-semibold text-slate-800">
                  {renderPatternIcon(step.iconName)}
                  <span>{step.label}</span>
                </div>
                {idx < patternSteps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
          {patternFooterNote && (
            <p className="text-[9.5px] text-slate-500 text-center italic pt-0.5">
              {patternFooterNote}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
