/**
 * PrerequisiteRationaleCard.tsx
 * Educational callout explaining the pedagogical value of upstream foundation recovery.
 */
import React from "react";
import { Award } from "lucide-react";

interface PrerequisiteRationaleCardProps {
  isEng: boolean;
}

export const PrerequisiteRationaleCard: React.FC<PrerequisiteRationaleCardProps> = ({ isEng }) => {
  return (
    <div className="bg-slate-50 border border-slate-200/80 p-3 sm:p-3.5 rounded-xl flex items-center gap-3 text-left text-xs shadow-2xs">
      <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
        <Award className="w-4 h-4 text-[#796AEF]" />
      </div>
      <p className="text-slate-600 text-xs leading-normal">
        <span className="font-bold text-slate-800">
          {isEng ? "Root-Cause Strategy: " : "मूल-कारण रणनीति: "}
        </span>
        {isEng
          ? "Fixing broken upstream foundations resolves confusion across the entire downstream chapter."
          : "मूल अवधारणा (Foundation) मजबूत करने से पूरे अध्याय के जटिल सवाल सरल हो जाते हैं।"}
      </p>
    </div>
  );
};
