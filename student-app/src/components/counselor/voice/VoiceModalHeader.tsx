import React from "react";
import { X } from "lucide-react";

export interface VoiceModalHeaderProps {
  studentName?: string;
  grade?: string;
  board?: string;
  lowestMetric?: { name: string; score: number; icon: string };
  onClose: () => void;
}

export const VoiceModalHeader: React.FC<VoiceModalHeaderProps> = ({
  studentName = "",
  grade = "Class 10",
  board = "CBSE",
  lowestMetric = { name: "Accuracy", score: 45, icon: "🎯" },
  onClose,
}) => {
  return (
    <div className="bg-gradient-to-r from-indigo-600 via-[#796AEF] to-indigo-700 px-4 py-3.5 flex items-center justify-between gap-3 shrink-0 shadow-sm z-20 relative text-white border-b border-indigo-500/30">
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative shrink-0">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-xl shadow-xs border border-white/40">
            👩‍🎓
          </div>
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-indigo-700 rounded-full flex items-center justify-center shadow-xs">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
          </span>
        </div>

        <div className="text-left min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm sm:text-base font-extrabold text-white tracking-wide truncate">
              Kiara AI Counselor 👩‍🎓
            </h3>
            <span className="text-[9px] font-mono font-black px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 uppercase tracking-wider shrink-0 shadow-xs">
              LIVE VOICE
            </span>
          </div>
          <p className="text-xs text-indigo-100 truncate flex items-center gap-1.5 font-sans font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>
              Online • {studentName || "Student"} • {grade} ({board})
            </span>
          </p>
        </div>
      </div>

      {/* Priority Focus Badge & Close Button */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="hidden sm:flex items-center gap-1.5 bg-white/15 border border-white/25 rounded-xl px-2.5 py-1 text-left shadow-xs">
          <span className="text-[10px] font-bold text-amber-200 font-mono flex items-center gap-1">
            <span>{lowestMetric.icon}</span>
            <span>{lowestMetric.name}:</span>
            <span className="text-white font-extrabold">{lowestMetric.score}%</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-8.5 h-8.5 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer active:scale-90 border border-white/25 shadow-xs"
          title="Close Kiara Live Counselor"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>
    </div>
  );
};
