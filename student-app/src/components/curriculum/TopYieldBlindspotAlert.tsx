/**
 * TopYieldBlindspotAlert.tsx
 * High-priority action banner recommending the most impactful blindspot to eliminate next.
 */
import React from "react";
import { AlertTriangle, Sparkles } from "lucide-react";
import { TopYieldBlindspot } from "./curriculumTypes";

interface TopYieldBlindspotAlertProps {
  topYieldBlindspot: TopYieldBlindspot;
  isEng: boolean;
  onDiscussWithCherry?: (params: {
    topic: string;
    subject: string;
    conceptTested?: string;
    hint?: string;
    question?: string;
  }) => void;
  onEnterClassroom?: () => void;
}

export const TopYieldBlindspotAlert: React.FC<TopYieldBlindspotAlertProps> = ({
  topYieldBlindspot,
  isEng,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  const { chapter, subtopic } = topYieldBlindspot;

  const handleLaunch = () => {
    if (onDiscussWithCherry) {
      onDiscussWithCherry({
        topic: subtopic.title,
        subject: chapter.subject,
        conceptTested: subtopic.title,
        hint: subtopic.coreTakeaway,
        question: `Cherry Ma'am, let's cover this crucial board exam blindspot: "${subtopic.title}" from ${chapter.title} step-by-step on the blackboard!`,
      });
    } else if (onEnterClassroom) {
      onEnterClassroom();
    }
  };

  return (
    <div className="bg-white border-2 border-rose-200/90 rounded-2xl p-4 sm:p-5 text-slate-900 shadow-2xs space-y-3 relative overflow-hidden text-left">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider bg-rose-50 text-rose-800 px-2.5 py-1 rounded-lg border border-rose-200/90 flex items-center gap-1.5 shadow-2xs">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
            <span>{isEng ? "Priority 1 Blindspot" : "सर्वोच्च प्राथमिकता ब्लाइंडस्पॉट"}</span>
          </span>
          <span className="text-[10.5px] font-mono font-bold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 shadow-2xs">
            {isEng
              ? `+${chapter.boardWeightageMarks} Board Marks`
              : `+${chapter.boardWeightageMarks} संभावित बोर्ड अंक`}
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
          <span>{chapter.title}</span>
          {!isEng && chapter.hindiTitle ? <span className="text-slate-500 font-normal"> ({chapter.hindiTitle})</span> : null}
          <span className="text-[#796AEF] ml-1.5 font-bold">
            • {subtopic.title}
          </span>
        </h4>
        <div className="p-2.5 bg-slate-50/80 border border-slate-200/70 rounded-xl text-xs text-slate-700 leading-relaxed font-sans">
          {(isEng ? subtopic.coreTakeaway : subtopic.hindiCoreTakeaway) || subtopic.coreTakeaway}
        </div>
      </div>

      <button
        type="button"
        onClick={handleLaunch}
        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
        <span>{isEng ? "Eliminate Blindspot with Cherry 🚀" : "ब्लाइंडस्पॉट दूर करें 🚀"}</span>
      </button>
    </div>
  );
};
