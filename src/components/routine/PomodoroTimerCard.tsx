import React from "react";
import { Play, Pause, RotateCcw, Volume2, BookOpen } from "lucide-react";

export interface PomodoroTimerCardProps {
  isTimerRunning: boolean;
  activeTaskTitle: string;
  pomodoroMode: "work" | "short_break" | "long_break";
  timeLeftSec: number;
  ambientSound: "none" | "alpha_wave" | "lofi_crackle" | "gentle_tick";
  onSetPomodoroMode: (mode: "work" | "short_break" | "long_break") => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onSetAmbientSound: (snd: "none" | "alpha_wave" | "gentle_tick") => void;
  onNavigateToClassroom?: () => void;
}

export const PomodoroTimerCard: React.FC<PomodoroTimerCardProps> = ({
  isTimerRunning,
  activeTaskTitle,
  pomodoroMode,
  timeLeftSec,
  ambientSound,
  onSetPomodoroMode,
  onToggleTimer,
  onResetTimer,
  onSetAmbientSound,
  onNavigateToClassroom,
}) => {
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 via-[#1E1B4B] to-slate-900 border border-indigo-700/80 rounded-3xl p-5 sm:p-6 text-white shadow-xl space-y-4 relative overflow-hidden text-left">
      {/* Header & Modes */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-sm">
            ⏱️
          </span>
          <div>
            <h5 className="text-xs sm:text-sm font-black text-white flex items-center gap-1.5">
              <span>Kiara's Socratic Pomodoro Focus Engine</span>
              {isTimerRunning && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              )}
            </h5>
            <p className="text-[11px] text-indigo-200 font-mono truncate max-w-[280px] sm:max-w-md">
              Task: <span className="text-amber-300 font-bold">{activeTaskTitle}</span>
            </p>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="flex items-center gap-1 bg-white/10 p-1 rounded-2xl border border-white/15">
          {[
            { mode: "work" as const, label: "Work (25m)" },
            { mode: "short_break" as const, label: "Short Break (5m)" },
            { mode: "long_break" as const, label: "Long Break (15m)" },
          ].map((tab) => (
            <button
              key={tab.mode}
              type="button"
              onClick={() => onSetPomodoroMode(tab.mode)}
              className={`text-[10.5px] sm:text-[11.5px] font-bold px-2.5 py-1 rounded-xl transition-all cursor-pointer ${
                pomodoroMode === tab.mode
                  ? "bg-[#796AEF] text-white shadow-xs font-black"
                  : "text-indigo-200 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Center Big Countdown Display */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2 border-y border-white/10">
        <div className="flex items-baseline gap-2">
          <span className="text-5xl sm:text-6xl font-black font-mono tracking-tight text-white drop-shadow-sm">
            {formatTime(timeLeftSec)}
          </span>
          <span className="text-xs font-mono font-bold text-indigo-300 uppercase">
            {pomodoroMode === "work" ? "Focus Sprint" : "Relax Break"}
          </span>
        </div>

        {/* Play / Pause / Reset Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTimer}
            className={`px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer shadow-md active:scale-95 ${
              isTimerRunning
                ? "bg-amber-500 hover:bg-amber-600 text-slate-950 font-black"
                : "bg-[#796AEF] hover:bg-indigo-600 text-white"
            }`}
          >
            {isTimerRunning ? (
              <>
                <Pause className="w-4 h-4" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Start Focus</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onResetTimer}
            className="w-10 h-10 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-all cursor-pointer"
            title="Reset Timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Controls: Ambient Sound & Direct Classroom Launch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        {/* Synthetic Audio Selector */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11.5px] text-indigo-300 font-bold flex items-center gap-1">
            <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>Ambient Audio:</span>
          </span>

          <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-xl border border-white/10">
            {[
              { id: "alpha_wave" as const, label: "🧘 432Hz Alpha" },
              { id: "gentle_tick" as const, label: "⏱️ Gentle Tick" },
              { id: "none" as const, label: "Mute" },
            ].map((snd) => (
              <button
                key={snd.id}
                type="button"
                onClick={() => onSetAmbientSound(snd.id)}
                className={`text-[10px] font-bold px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                  ambientSound === snd.id
                    ? "bg-white text-slate-950 font-black shadow-2xs"
                    : "text-indigo-200 hover:text-white"
                }`}
              >
                {snd.label}
              </button>
            ))}
          </div>
        </div>

        {/* Jump to Live Classroom CTA */}
        {onNavigateToClassroom && (
          <button
            type="button"
            onClick={onNavigateToClassroom}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-xs"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Open Interactive Classroom</span>
          </button>
        )}
      </div>
    </div>
  );
};
