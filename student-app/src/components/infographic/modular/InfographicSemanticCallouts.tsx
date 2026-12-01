import React from "react";
import { AlertCircle, Lightbulb, Target, Star, XCircle, CheckCircle2 } from "lucide-react";
import { renderKatexNode } from "../katexUtils";

export interface SemanticBoxProps {
  title?: string;
  content: string | React.ReactNode;
  subtitle?: string;
  points?: string[];
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

/**
 * ❌ Red Danger / Trap Callout Box
 * Used for common misconceptions, unsuitable reagents, negative reactions, and exam pitfalls.
 */
export const InfographicTrapBox: React.FC<SemanticBoxProps> = ({
  title = "EXAM PITFALL & MISCONCEPTION",
  content,
  points,
  renderKatex = renderKatexNode,
}) => {
  return (
    <div className="w-full bg-rose-50/70 border border-rose-200/90 rounded-xl p-2.5 sm:p-3 text-left space-y-1.5 shadow-2xs">
      <div className="flex items-center gap-1.5 text-rose-700">
        <XCircle className="w-4 h-4 fill-rose-600 text-white shrink-0" />
        <span className="text-[11px] font-black uppercase tracking-wider font-sans">
          {title}
        </span>
      </div>
      <div className="text-[11px] text-rose-950/90 leading-relaxed font-medium pl-5">
        {typeof content === "string" ? renderKatex(content) : content}
      </div>
      {points && points.length > 0 && (
        <ul className="space-y-1 pl-5 pt-0.5">
          {points.map((pt, i) => (
            <li key={i} className="text-[10.5px] text-rose-900 flex items-start gap-1.5">
              <span className="text-rose-500 font-bold shrink-0">✕</span>
              <span>{typeof pt === "string" ? renderKatex(pt) : pt}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/**
 * 💡 Amber / Yellow Note & Special Case Callout Box
 * Used for special cases (mid-points), constraints, assumptions, and critical properties.
 */
export const InfographicNoteBox: React.FC<SemanticBoxProps> = ({
  title = "NOTES & SPECIAL CASES",
  content,
  points,
  renderKatex = renderKatexNode,
}) => {
  return (
    <div className="w-full bg-amber-50/70 border border-amber-200/90 rounded-xl p-2.5 sm:p-3 text-left space-y-1.5 shadow-2xs">
      <div className="flex items-center gap-1.5 text-amber-800">
        <Lightbulb className="w-4 h-4 fill-amber-400 text-amber-700 shrink-0" />
        <span className="text-[11px] font-black uppercase tracking-wider font-sans">
          {title}
        </span>
      </div>
      <div className="text-[11px] text-amber-950/90 leading-relaxed font-medium pl-5">
        {typeof content === "string" ? renderKatex(content) : content}
      </div>
      {points && points.length > 0 && (
        <ul className="space-y-1 pl-5 pt-0.5">
          {points.map((pt, i) => (
            <li key={i} className="text-[10.5px] text-amber-900 flex items-start gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1 shrink-0" />
              <span>{typeof pt === "string" ? renderKatex(pt) : pt}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/**
 * 🎯 Emerald Key Takeaway Callout Box
 * Used for governing rules, parameter substitution shortcuts, and core conclusions.
 */
export const InfographicTakeawayBox: React.FC<SemanticBoxProps> = ({
  title = "KEY TAKEAWAY",
  content,
  points,
  renderKatex = renderKatexNode,
}) => {
  return (
    <div className="w-full bg-emerald-50/70 border border-emerald-200/90 rounded-xl p-2.5 sm:p-3 text-left space-y-1.5 shadow-2xs">
      <div className="flex items-center gap-1.5 text-emerald-800">
        <Target className="w-4 h-4 text-emerald-600 shrink-0" />
        <span className="text-[11px] font-black uppercase tracking-wider font-sans">
          {title}
        </span>
      </div>
      <div className="text-[11px] text-emerald-950/90 leading-relaxed font-medium pl-5">
        {typeof content === "string" ? renderKatex(content) : content}
      </div>
      {points && points.length > 0 && (
        <ul className="space-y-1 pl-5 pt-0.5">
          {points.map((pt, i) => (
            <li key={i} className="text-[10.5px] text-emerald-900 flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>{typeof pt === "string" ? renderKatex(pt) : pt}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/**
 * ⭐ Gold / Navy NCERT & Exam Insight Callout Box
 * Used for exam pattern insights, curriculum themes, and high-frequency scoring cues.
 */
export const InfographicExamInsightBox: React.FC<SemanticBoxProps> = ({
  title = "EXAM INSIGHT",
  content,
  renderKatex = renderKatexNode,
}) => {
  return (
    <div className="w-full bg-indigo-50/60 border border-indigo-200/80 rounded-xl p-2 sm:p-2.5 text-left flex items-start gap-2 shadow-2xs">
      <div className="p-1 rounded-lg bg-amber-100 text-amber-700 shrink-0 border border-amber-200">
        <Star className="w-3.5 h-3.5 fill-amber-400" />
      </div>
      <div className="text-[11px] text-slate-800 leading-relaxed">
        <strong className="text-indigo-900 uppercase font-black mr-1.5">
          {title}:
        </strong>
        {typeof content === "string" ? renderKatex(content) : content}
      </div>
    </div>
  );
};
