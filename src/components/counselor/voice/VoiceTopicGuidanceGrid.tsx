import React from "react";
import { Zap, Brain, Calendar, ShieldCheck } from "lucide-react";

export interface VoiceTopicGuidanceGridProps {
  isActive: boolean;
  performanceData?: {
    conceptClarity?: number;
    calculationPrecision?: number;
    formulaRecall?: number;
    [key: string]: any;
  };
  lowestMetric: { name: string; score: number; icon: string };
  grade: string;
  subject: string;
  onSendTopicPrompt: (prompt: string) => void;
}

export const VoiceTopicGuidanceGrid: React.FC<VoiceTopicGuidanceGridProps> = ({
  isActive,
  performanceData,
  lowestMetric,
  grade,
  subject,
  onSendTopicPrompt,
}) => {
  return (
    <div className="space-y-2 text-left">
      <span className="text-[10px] font-mono font-black uppercase text-slate-600 tracking-wider flex items-center justify-between">
        <span>Quick Performance Guidance (Tap during call):</span>
        <span className="text-[9px] text-[#796AEF] font-sans font-extrabold bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md">
          Full Data Access 📊
        </span>
      </span>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          type="button"
          disabled={!isActive}
          onClick={() =>
            onSendTopicPrompt(
              `Kiara, mere Performance Hub me mera concept clarity ${performanceData?.conceptClarity ?? 75}%, calculation precision ${performanceData?.calculationPrecision ?? 60}%, aur formula recall ${performanceData?.formulaRecall ?? 65}% hai. Mujhe complete performance analysis aur guidance do!`
            )
          }
          className="bg-amber-50 hover:bg-amber-100 border border-amber-200 disabled:opacity-40 text-amber-900 font-bold text-[11px] py-2.5 px-3 rounded-xl shadow-2xs cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5 truncate"
        >
          <Zap className="w-3.5 h-3.5 shrink-0 text-amber-600" />
          <span className="truncate">Performance Analysis</span>
        </button>

        <button
          type="button"
          disabled={!isActive}
          onClick={() =>
            onSendTopicPrompt(
              `Kiara, mera lowest metric ${lowestMetric.name} (${lowestMetric.score}%) hai. Ise improve karne ka custom step-by-step plan batao!`
            )
          }
          className="bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 disabled:opacity-40 text-emerald-900 font-bold text-[11px] py-2.5 px-3 rounded-xl shadow-2xs cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5 truncate"
        >
          <Brain className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
          <span className="truncate">Fix Weak Metric</span>
        </button>

        <button
          type="button"
          disabled={!isActive}
          onClick={() =>
            onSendTopicPrompt(
              `Kiara, mere Class ${grade} ${subject} ke liye exact 24-hour custom study timetable aur routine batao.`
            )
          }
          className="bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 disabled:opacity-40 text-indigo-900 font-bold text-[11px] py-2.5 px-3 rounded-xl shadow-2xs cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5 truncate"
        >
          <Calendar className="w-3.5 h-3.5 shrink-0 text-indigo-600" />
          <span className="truncate">Study Routine</span>
        </button>

        <button
          type="button"
          disabled={!isActive}
          onClick={() =>
            onSendTopicPrompt(
              "Kiara, mujhe exam stress aur phobia se deal karne ke liye instant relaxation tips aur guidance do!"
            )
          }
          className="bg-purple-50 hover:bg-purple-100 border border-purple-200 disabled:opacity-40 text-purple-900 font-bold text-[11px] py-2.5 px-3 rounded-xl shadow-2xs cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5 truncate"
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-purple-600" />
          <span className="truncate">Exam Stress</span>
        </button>
      </div>
    </div>
  );
};
