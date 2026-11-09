import React from "react";

export interface DetectedSentiment {
  mood: "calm" | "anxious" | "frustrated" | "fatigued" | "motivated";
  label: string;
  emoji: string;
  stressLevel: "low" | "moderate" | "high";
  stressScore: number;
  color: string;
}

export interface VoiceEmotionSensorCardProps {
  detectedSentiment: DetectedSentiment;
  onOpenBreathingModal: () => void;
}

export const VoiceEmotionSensorCard: React.FC<VoiceEmotionSensorCardProps> = ({
  detectedSentiment,
  onOpenBreathingModal,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl px-3.5 py-2 flex items-center justify-between text-left shadow-xs">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-sm shrink-0">{detectedSentiment.emoji}</span>
        <div className="min-w-0 flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider shrink-0">
            Emotion Sensor:
          </span>
          <span className="text-xs font-bold truncate" style={{ color: detectedSentiment.color }}>
            {detectedSentiment.label}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="hidden xs:flex items-center gap-1 text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
          <span>Stress:</span>
          <span
            className={`font-black ${
              detectedSentiment.stressLevel === "high"
                ? "text-rose-600 font-extrabold"
                : detectedSentiment.stressLevel === "moderate"
                ? "text-amber-600"
                : "text-emerald-600"
            }`}
          >
            {detectedSentiment.stressScore}%
          </span>
        </div>

        {/* 1-Min Calming Breath Trigger */}
        <button
          type="button"
          onClick={onOpenBreathingModal}
          className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-xl transition-all cursor-pointer flex items-center gap-1 shadow-2xs active:scale-95 border ${
            detectedSentiment.stressLevel === "high"
              ? "bg-rose-50 border-rose-200 text-rose-700 animate-pulse font-extrabold"
              : "bg-indigo-50 border-indigo-200 text-[#796AEF] hover:bg-indigo-100"
          }`}
          title="Open Guided 1-Minute Box Breathing"
        >
          <span>🧘</span>
          <span>1-Min Calmer</span>
        </button>
      </div>
    </div>
  );
};
