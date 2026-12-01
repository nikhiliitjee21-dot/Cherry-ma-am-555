import React from "react";
import { ArrowLeft, Sparkles, Radio, X } from "lucide-react";
import { SentimentInfo } from "./types";

export interface CounselorHeaderProps {
  studentName: string;
  grade: string;
  board: string;
  currentMood: SentimentInfo;
  onOpenBreathingModal: () => void;
  onStartVoiceCall?: (initialTopic?: string) => void;
  onClose?: () => void;
}

export const CounselorHeader: React.FC<CounselorHeaderProps> = ({
  grade,
  board,
  currentMood,
  onOpenBreathingModal,
  onStartVoiceCall,
  onClose,
}) => {
  return (
    <div className="bg-[#796AEF] text-white px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2 shrink-0 shadow-xs z-30 relative pt-[max(10px,env(safe-area-inset-top))] border-b border-[#6858e0]">
      {/* Left Contact Info & Back Button */}
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 -ml-1 hover:bg-white/15 active:bg-white/25 rounded-full text-white transition-colors cursor-pointer shrink-0 flex items-center justify-center"
            title="Back to Study Desk / Profile"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
        )}

        <div className="relative shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 flex items-center justify-center text-lg sm:text-xl shadow-inner border border-white/40">
            👩‍🎓
          </div>
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-300 border-2 border-[#796AEF] rounded-full flex items-center justify-center">
            <span className="w-1 h-1 bg-white rounded-full animate-pulse" />
          </span>
        </div>

        <div className="text-left min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide truncate flex items-center gap-1">
              <span>Kiara AI Counselor</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300 shrink-0" />
            </h3>
            <span className="text-[8.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-full bg-white/20 text-white border border-white/30 uppercase tracking-wider shrink-0 hidden xs:inline">
              Mentor
            </span>
          </div>
          <p className="text-[10px] sm:text-[11px] text-indigo-100 truncate flex items-center gap-1 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse shrink-0" />
            <span>online • Class {grade} ({board})</span>
          </p>
        </div>
      </div>

      {/* Right Action Buttons */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Emotion Sensor Pill */}
        <button
          type="button"
          onClick={onOpenBreathingModal}
          className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-white text-[10px] sm:text-[11px] font-bold border transition-all cursor-pointer active:scale-95 ${
            currentMood.stressLevel === "high" || currentMood.requiresBreathing
              ? "bg-rose-500/80 border-rose-300 text-white animate-pulse"
              : currentMood.stressLevel === "moderate"
              ? "bg-amber-500/80 border-amber-300 text-white"
              : "bg-white/15 border-white/25 text-white hover:bg-white/25"
          }`}
          title="Emotion Sensor • Tap for 1-Min Calmer"
        >
          <span className="text-xs">🧠</span>
          <span className="truncate max-w-[60px] xs:max-w-[85px] sm:max-w-none">
            {currentMood.moodLabel}
          </span>
        </button>

        {onStartVoiceCall && (
          <button
            type="button"
            onClick={() => onStartVoiceCall()}
            className="bg-white hover:bg-indigo-50 text-[#796AEF] font-bold text-[10.5px] sm:text-[11.5px] uppercase tracking-wider px-2 sm:px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all shadow-xs cursor-pointer active:scale-95 border border-white shrink-0"
            title="Start Live Voice Call with Kiara AI"
          >
            <Radio className="w-3.5 h-3.5 text-[#796AEF] stroke-[2.5] animate-pulse" />
            <span className="hidden sm:inline">Voice Call 🎙️</span>
          </button>
        )}

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-white/15 active:bg-white/25 rounded-full text-white transition-all cursor-pointer flex items-center justify-center border border-white/20 shadow-2xs"
            title="Close / Exit Kiara"
          >
            <X className="w-4.5 h-4.5 stroke-[2.5]" />
          </button>
        )}
      </div>
    </div>
  );
};
