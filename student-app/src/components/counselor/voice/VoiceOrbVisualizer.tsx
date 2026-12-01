import React from "react";
import { Mic, Volume2, Sparkles } from "lucide-react";

export interface VoiceOrbVisualizerProps {
  state: "disconnected" | "connecting" | "idle" | "listening" | "speaking" | "error";
  isActive: boolean;
  userVolScale: number;
  kiaraVolScale: number;
}

export const VoiceOrbVisualizer: React.FC<VoiceOrbVisualizerProps> = ({
  state,
  isActive,
  userVolScale,
  kiaraVolScale,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 flex flex-col items-center justify-center min-h-[210px] relative select-none overflow-hidden shadow-xs">
      {/* Background Subtle Aura */}
      <div className="absolute -top-12 -left-12 w-48 h-48 bg-indigo-100/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-violet-100/60 rounded-full blur-3xl pointer-events-none" />

      {state === "disconnected" && (
        <div className="text-center space-y-3 max-w-sm my-auto animate-fade-in relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-200 text-[#796AEF] flex items-center justify-center mx-auto shadow-xs">
            <Mic className="w-8 h-8 stroke-[1.75]" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-slate-900 tracking-wide">
              Live Voice Mindset Counseling
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
              Talk directly with Kiara AI in natural Hinglish or English about exam stress, study timetables, mnemonics, or subject guidance!
            </p>
          </div>
        </div>
      )}

      {state === "connecting" && (
        <div className="text-center space-y-3.5 my-auto relative z-10">
          <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-[#796AEF] border-t-transparent animate-spin" />
            <Sparkles className="w-7 h-7 text-[#796AEF]" />
          </div>
          <h5 className="text-xs font-bold text-slate-800 font-mono uppercase tracking-widest animate-pulse">
            Connecting with Kiara AI...
          </h5>
        </div>
      )}

      {isActive && (
        <div className="w-full flex flex-col items-center justify-between space-y-4 my-auto relative z-10">
          <div className="flex items-center justify-center space-x-6 sm:space-x-10 w-full py-2">
            {/* User Mic Orbit */}
            <div className="flex flex-col items-center space-y-2">
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-indigo-400 bg-indigo-50 flex items-center justify-center transition-all duration-75 relative shadow-md shadow-indigo-100"
                style={{ transform: `scale(${userVolScale})` }}
              >
                <Mic className={`w-7 h-7 ${state === "listening" ? "text-indigo-600" : "text-slate-500"}`} />
                {state === "listening" && (
                  <div className="absolute inset-0 rounded-full border-2 border-indigo-500 animate-ping opacity-75" />
                )}
              </div>
              <span className="text-[10px] font-mono text-indigo-700 uppercase font-black tracking-wider">
                Your Mic
              </span>
            </div>

            {/* Beam Connection */}
            <div className="h-[2px] bg-gradient-to-r from-indigo-200 via-[#796AEF] to-indigo-200 w-12 sm:w-16 relative">
              <div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#796AEF] ${
                  state === "speaking" || state === "listening" ? "animate-ping" : ""
                }`}
              />
            </div>

            {/* Kiara Voice Orb */}
            <div className="flex flex-col items-center space-y-2">
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-indigo-300 bg-gradient-to-tr from-indigo-600 to-[#796AEF] flex items-center justify-center transition-all duration-75 relative shadow-md shadow-indigo-300 text-white"
                style={{ transform: `scale(${kiaraVolScale})` }}
              >
                <Volume2 className="w-7 h-7 text-white" />
                {state === "speaking" && (
                  <div className="absolute inset-0 rounded-full border-2 border-[#796AEF] animate-ping opacity-75" />
                )}
              </div>
              <span className="text-[10px] font-mono text-indigo-700 uppercase font-black tracking-wider">
                Kiara Voice
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
