/**
 * SprintPedagogyRationale.tsx
 * Scientific & pedagogical rationale card for exam time pacing and rapid drills.
 */
import React from "react";
import { Award } from "lucide-react";

interface SprintPedagogyRationaleProps {
  isEng: boolean;
}

export const SprintPedagogyRationale: React.FC<SprintPedagogyRationaleProps> = ({ isEng }) => {
  return (
    <div className="bg-slate-50 border border-slate-200/80 p-3 sm:p-3.5 rounded-xl flex items-center gap-3 text-left text-xs shadow-2xs">
      <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
        <Award className="w-4 h-4 text-[#796AEF]" />
      </div>
      <p className="text-slate-600 text-xs leading-normal">
        <span className="font-bold text-slate-800">
          {isEng ? "Time-Pacing Strategy: " : "टाइम-पेसिंग रणनीति: "}
        </span>
        {isEng
          ? "15 minutes of daily high-yield speed drills banks 25+ surplus minutes in the board exam."
          : "प्रतिदिन 15 मिनट की रैपिड प्रैक्टिस से मुख्य बोर्ड परीक्षा में 25+ मिनट का बफ़र समय मिलता है।"}
      </p>
    </div>
  );
};
