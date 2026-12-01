/**
 * CurriculumMotivationFooter.tsx
 * Educational callout explaining why blueprint-synchronized blindspot tracking ensures board exam success.
 */
import React from "react";
import { Award } from "lucide-react";

interface CurriculumMotivationFooterProps {
  isEng: boolean;
}

export const CurriculumMotivationFooter: React.FC<CurriculumMotivationFooterProps> = ({ isEng }) => {
  return (
    <div className="bg-slate-50/80 border border-slate-200/70 p-3 sm:p-3.5 rounded-xl flex items-start gap-2.5 text-left text-slate-700 text-xs shadow-2xs">
      <Award className="w-4 h-4 text-[#796AEF] shrink-0 mt-0.5" />
      <div className="space-y-0.5">
        <span className="font-bold text-slate-900 block uppercase tracking-wider text-[10px]">
          {isEng ? "Board Blueprint Strategy" : "बोर्ड ब्लूप्रिंट रणनीति"}
        </span>
        <p className="text-slate-600 text-[11.5px] leading-relaxed">
          {isEng
            ? "Targeting 80/20 high-yield blindspots first locks maximum marks before open revision."
            : "उच्च वेटेज वाले छूटे हुए चैप्टर्स को पहले पूरा करने से कम समय में अधिकतम अंक पक्के होते हैं।"}
        </p>
      </div>
    </div>
  );
};
