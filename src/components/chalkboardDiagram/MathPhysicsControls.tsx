import React from "react";
import { DiagramType } from "./types";

interface MathPhysicsControlsProps {
  diagramType: DiagramType;
  // Math
  mathA: number;
  setMathA: (v: number) => void;
  mathB: number;
  setMathB: (v: number) => void;
  mathC: number;
  setMathC: (v: number) => void;
  // Trig & Ramp
  angle: number;
  setAngle: (v: number) => void;
  // Wave
  waveAmpli: number;
  setWaveAmpli: (v: number) => void;
  waveFreq: number;
  setWaveFreq: (v: number) => void;
}

export const MathPhysicsControls: React.FC<MathPhysicsControlsProps> = ({
  diagramType,
  mathA,
  setMathA,
  mathB,
  setMathB,
  mathC,
  setMathC,
  angle,
  setAngle,
  waveAmpli,
  setWaveAmpli,
  waveFreq,
  setWaveFreq,
}) => {
  return (
    <>
      {/* 1. Quadratic Math Knobs */}
      {diagramType === "math_quad" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <span className="text-zinc-400 flex justify-between">
              <span>Value a (x² coefficient):</span>
              <span className="text-emerald-400 font-bold">{mathA.toFixed(1)}</span>
            </span>
            <input 
              type="range" min="-2.5" max="2.5" step="0.1" value={mathA} 
              onChange={(e) => setMathA(parseFloat(e.target.value))}
              className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
          <div className="space-y-1">
            <span className="text-zinc-400 flex justify-between">
              <span>Value b (x coefficient):</span>
              <span className="text-[#fde047] font-bold">{mathB.toFixed(1)}</span>
            </span>
            <input 
              type="range" min="-8" max="8" step="0.2" value={mathB} 
              onChange={(e) => setMathB(parseFloat(e.target.value))}
              className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-[#fde047]"
            />
          </div>
          <div className="space-y-1">
            <span className="text-zinc-400 flex justify-between">
              <span>Value c (Y-intercept):</span>
              <span className="text-fuchsia-400 font-bold">{mathC.toFixed(1)}</span>
            </span>
            <input 
              type="range" min="-8" max="8" step="0.2" value={mathC} 
              onChange={(e) => setMathC(parseFloat(e.target.value))}
              className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-fuchsia-400"
            />
          </div>
        </div>
      )}

      {/* 2. Right triangle Knobs */}
      {diagramType === "math_trig" && (
        <div className="space-y-2 max-w-sm">
          <div className="flex justify-between items-center">
            <span className="text-zinc-400">Angle Tilt (θ degrees):</span>
            <span className="text-emerald-400 font-bold font-mono text-xs">{angle}°</span>
          </div>
          <input 
            type="range" min="5" max="55" value={angle} 
            onChange={(e) => setAngle(parseInt(e.target.value))}
            className="w-full h-1.5 bg-zinc-800 rounded appearance-none cursor-pointer accent-amber-500"
          />
        </div>
      )}

      {/* 3. Ramp Physics Angle Tilt */}
      {diagramType === "physics_ramp" && (
        <div className="space-y-2 max-w-sm">
          <div className="flex justify-between items-center">
            <span className="text-zinc-400">Ramp Angle Tilt (θ):</span>
            <span className="text-[#60a5fa] font-bold font-mono text-xs">{angle}°</span>
          </div>
          <input 
            type="range" min="10" max="60" value={angle} 
            onChange={(e) => setAngle(parseInt(e.target.value))}
            className="w-full h-1.5 bg-zinc-800 rounded appearance-none cursor-pointer accent-[#60a5fa]"
          />
        </div>
      )}

      {/* 4. Wave Harmonics Knobs */}
      {diagramType === "physics_wave" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <span className="text-zinc-400 flex justify-between">
              <span>Transverse Wave Amplitude (A):</span>
              <span className="text-yellow-400 font-bold">{waveAmpli}px</span>
            </span>
            <input 
              type="range" min="10" max="75" value={waveAmpli} 
              onChange={(e) => setWaveAmpli(parseInt(e.target.value))}
              className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-yellow-400"
            />
          </div>
          <div className="space-y-1">
            <span className="text-zinc-400 flex justify-between">
              <span>Sine Frequency Harmonics (k):</span>
              <span className="text-rose-400 font-bold">{waveFreq} Hz</span>
            </span>
            <input 
              type="range" min="1" max="5" step="0.5" value={waveFreq} 
              onChange={(e) => setWaveFreq(parseFloat(e.target.value))}
              className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-rose-400"
            />
          </div>
        </div>
      )}
    </>
  );
};
