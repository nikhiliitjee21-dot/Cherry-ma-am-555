import React, { RefObject } from "react";
import { Brain, Sparkles, Music, Activity } from "lucide-react";
import { SoundtrackType } from "./types";

export interface AudioPopoverPanelProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  soundtrack: SoundtrackType;
  onSelectSoundtrack: (st: SoundtrackType) => void;
  musicVolume: number;
  onChangeMusicVolume: (v: number) => void;
  focusWaveActive: boolean;
  onToggleFocusWave: () => void;
  waveVolume: number;
  onChangeWaveVolume: (v: number) => void;
  canvasRef: RefObject<HTMLCanvasElement | null>;
}

const SOUNDTRACK_ITEMS: Array<{ id: SoundtrackType; label: string; desc: string }> = [
  { id: "none", label: "Silence 🤫", desc: "No Background" },
  { id: "lofi", label: "Study Lofi 🎧", desc: "Cozy Tape Chords" },
  { id: "piano", label: "Calm Piano 🎹", desc: "Slow Pentatonic" },
  { id: "nature", label: "Nature Conc. 🍃", desc: "Procedural Breeze" },
];

export const AudioPopoverPanel: React.FC<AudioPopoverPanelProps> = ({
  isPlaying,
  onTogglePlay,
  soundtrack,
  onSelectSoundtrack,
  musicVolume,
  onChangeMusicVolume,
  focusWaveActive,
  onToggleFocusWave,
  waveVolume,
  onChangeWaveVolume,
  canvasRef,
}) => {
  return (
    <div
      className="absolute right-0 mt-2.5 w-76 bg-white border border-slate-200 rounded-2xl shadow-xl p-4.5 z-50 text-left font-sans text-slate-800"
      style={{
        boxShadow: "0 10px 30px rgba(10, 54, 65, 0.12), 0 1px 3px rgba(0, 0, 0, 0.02)",
      }}
    >
      {/* Header Title with status */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-[#0a3641]/5 text-[#0a3641]">
            <Brain className="w-4 h-4 text-[#0a3641]" />
          </div>
          <div>
            <h4 className="text-xs font-black text-[#0a3641] uppercase tracking-wide">
              Study Focus Audio
            </h4>
            <p className="text-[7.5px] font-mono text-slate-400 uppercase tracking-widest mt-0.5 font-bold">
              Procedural Synthesizers
            </p>
          </div>
        </div>

        {/* Main Audio Toggle Button */}
        <button
          onClick={onTogglePlay}
          className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase transition-all tracking-wider active:scale-95 cursor-pointer flex items-center gap-1 ${
            isPlaying
              ? "bg-rose-50 text-rose-600 border border-rose-200"
              : "bg-[#0a3641] text-[#c4f505] shadow-sm"
          }`}
        >
          {isPlaying ? (
            <>
              <span className="w-1 h-1 rounded-full bg-rose-500 animate-ping" />
              <span>Pause</span>
            </>
          ) : (
            <span>Play</span>
          )}
        </button>
      </div>

      {/* Informative Note */}
      <p className="text-[9px] text-[#486a73] leading-relaxed mb-3 flex items-start gap-1 font-medium bg-slate-50 p-2 rounded-lg border border-slate-100/50">
        <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
        <span>
          Cherry Ma'am ke lecture ke samay focus badhane ke liye{" "}
          <strong>40 Hz Monaural wave (Gamma frequency)</strong> background sound ke sath play
          karein!
        </span>
      </p>

      {/* Soundtrack Selector */}
      <div className="space-y-1.5 mb-3.5">
        <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
          1. Focus Soundtrack
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {SOUNDTRACK_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectSoundtrack(item.id)}
              className={`p-1.5 text-left rounded-xl border transition-all cursor-pointer ${
                soundtrack === item.id
                  ? "border-[#0a3641] bg-[#0a3641]/5 text-[#0a3641] font-bold"
                  : "border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-600"
              }`}
            >
              <div className="text-[10px] leading-tight font-sans">{item.label}</div>
              <div className="text-[7.5px] font-mono text-slate-400 font-semibold mt-0.5 leading-none">
                {item.desc}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Soundtrack volume slider */}
      {soundtrack !== "none" && (
        <div className="space-y-1 mb-3.5 bg-[#0a3641]/2.5 p-2 rounded-xl border border-slate-100">
          <div className="flex items-center justify-between text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wide">
            <span className="flex items-center gap-1">
              <Music className="w-3 h-3 text-[#0a3641]" /> Sound Volume
            </span>
            <span>{Math.round(musicVolume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={musicVolume}
            onChange={(e) => onChangeMusicVolume(parseFloat(e.target.value))}
            className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#0a3641]"
          />
        </div>
      )}

      {/* 40Hz Monaural Wave Controller */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-[9.5px] font-sans font-black text-[#0a3641] uppercase tracking-wide flex items-center gap-1">
              <Brain className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              40 Hz Focus Wave
            </label>
            <p className="text-[7.5px] font-mono text-slate-400 uppercase tracking-widest mt-0.5 font-bold">
              Gamma Concentration Beat
            </p>
          </div>

          <button
            onClick={onToggleFocusWave}
            className={`w-8.5 h-5 rounded-full p-0.5 transition-colors cursor-pointer duration-200 focus:outline-none ${
              focusWaveActive ? "bg-emerald-500" : "bg-slate-200"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                focusWaveActive ? "translate-x-3.5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Wave Volume Slider */}
        {focusWaveActive && (
          <div className="space-y-1 bg-emerald-50/50 p-2 rounded-xl border border-emerald-100/40">
            <div className="flex items-center justify-between text-[9px] font-mono font-bold text-emerald-700 uppercase tracking-wide">
              <span className="flex items-center gap-1">
                <Activity className="w-3 h-3 text-emerald-500" /> Wave Strength
              </span>
              <span>{Math.round(waveVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={waveVolume}
              onChange={(e) => onChangeWaveVolume(parseFloat(e.target.value))}
              className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        )}
      </div>

      {/* Wave Animated Visualizer mini-box */}
      <div className="mt-3.5 h-6 bg-slate-950 rounded-xl overflow-hidden relative flex items-center justify-between px-3 border border-slate-900 shadow-inner">
        <span className="text-[8px] font-mono text-slate-400 font-bold uppercase tracking-widest">
          {isPlaying
            ? focusWaveActive
              ? "40Hz Gamma Beat Active ⚡"
              : soundtrack !== "none"
              ? "Ambient Stream Active 🎧"
              : "Focus Engine Ready 🤫"
            : "Engine Standby 😴"}
        </span>
        <canvas ref={canvasRef} width="100" height="24" className="w-20 h-full opacity-90" />
      </div>
    </div>
  );
};
