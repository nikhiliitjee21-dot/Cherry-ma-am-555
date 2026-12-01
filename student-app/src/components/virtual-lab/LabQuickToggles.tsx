import React from "react";
import { LabExperiment } from "./labTypes";

interface LabQuickTogglesProps {
  activeExp: LabExperiment;
  params: Record<string, number>;
  onParamChange: (key: string, val: number) => void;
}

export const LabQuickToggles: React.FC<LabQuickTogglesProps> = ({
  activeExp,
  params,
  onParamChange,
}) => {
  if (activeExp?.id === "optics-lens") {
    return (
      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={() => onParamChange("lensType", 1)}
          className={`py-2 px-3 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
            (params.lensType ?? 1) === 1
              ? "bg-[#796AEF] text-white shadow-xs ring-2 ring-[#796AEF]/20"
              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          <span>🔍</span>
          <span>Convex Lens (F &gt; 0)</span>
        </button>
        <button
          type="button"
          onClick={() => onParamChange("lensType", 0)}
          className={`py-2 px-3 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
            (params.lensType ?? 1) === 0
              ? "bg-[#796AEF] text-white shadow-xs ring-2 ring-[#796AEF]/20"
              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          <span>🔍</span>
          <span>Concave Lens (F &lt; 0)</span>
        </button>
      </div>
    );
  }

  if (activeExp?.id === "ohms-law") {
    return (
      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={() => onParamChange("switchState", (params.switchState ?? 1) === 1 ? 0 : 1)}
          className={`py-2 px-3 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
            (params.switchState ?? 1) === 1
              ? "bg-emerald-600 text-white shadow-xs"
              : "bg-amber-600 text-white shadow-xs"
          }`}
        >
          <span>{(params.switchState ?? 1) === 1 ? "⚡ Key CLOSED (On)" : "⚪ Key OPEN (Off)"}</span>
        </button>
        <button
          type="button"
          onClick={() => onParamChange("resistance", 10)}
          className="py-2 px-3 rounded-xl text-xs font-bold bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer active:scale-95"
        >
          <span>Standard 10 Ω Resistor</span>
        </button>
      </div>
    );
  }

  if (activeExp?.id === "acid-base-ph" || activeExp?.id === "acid-base-titration") {
    return (
      <div className="grid grid-cols-3 gap-2 pt-1">
        <button
          type="button"
          onClick={() => onParamChange("titrantVolume", 0)}
          className="py-1.5 px-2 rounded-xl text-[11px] font-bold bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer active:scale-95"
        >
          <span>0 mL Reset</span>
        </button>
        <button
          type="button"
          onClick={() => onParamChange("titrantVolume", 25.0)}
          className="py-1.5 px-2 rounded-xl text-[11px] font-bold bg-indigo-50 border border-indigo-200 text-[#796AEF] hover:bg-indigo-100 cursor-pointer active:scale-95"
        >
          <span>25 mL End Point</span>
        </button>
        <button
          type="button"
          onClick={() => onParamChange("dripRate", (params.dripRate ?? 0) === 0 ? 1 : 0)}
          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold cursor-pointer active:scale-95 ${
            (params.dripRate ?? 0) > 0
              ? "bg-[#796AEF] text-white"
              : "bg-slate-50 border border-slate-200 text-slate-700"
          }`}
        >
          <span>{(params.dripRate ?? 0) > 0 ? "💧 Drip Active" : "💧 Auto Drip"}</span>
        </button>
      </div>
    );
  }

  if (activeExp?.id === "pendulum-motion" || activeExp?.id === "pendulum-shm") {
    return (
      <div className="grid grid-cols-3 gap-2 pt-1">
        <button
          type="button"
          onClick={() => onParamChange("gravity", 9.8)}
          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold cursor-pointer active:scale-95 ${
            params.gravity === 9.8 ? "bg-[#796AEF] text-white" : "bg-slate-50 border border-slate-200 text-slate-700"
          }`}
        >
          <span>🌍 Earth (9.8)</span>
        </button>
        <button
          type="button"
          onClick={() => onParamChange("gravity", 1.6)}
          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold cursor-pointer active:scale-95 ${
            params.gravity === 1.6 ? "bg-[#796AEF] text-white" : "bg-slate-50 border border-slate-200 text-slate-700"
          }`}
        >
          <span>🌕 Moon (1.6)</span>
        </button>
        <button
          type="button"
          onClick={() => onParamChange("gravity", 24.8)}
          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold cursor-pointer active:scale-95 ${
            params.gravity === 24.8 ? "bg-[#796AEF] text-white" : "bg-slate-50 border border-slate-200 text-slate-700"
          }`}
        >
          <span>🪐 Jupiter (24.8)</span>
        </button>
      </div>
    );
  }

  if (activeExp?.id === "cell-microscope") {
    return (
      <div className="grid grid-cols-3 gap-2 pt-1">
        {[40, 100, 400].map((mag) => (
          <button
            key={mag}
            type="button"
            onClick={() => {
              onParamChange("magnification", mag);
              onParamChange("objectiveMagnification", mag / 10);
            }}
            className={`py-1.5 px-2 rounded-xl text-[11px] font-bold cursor-pointer active:scale-95 ${
              (params.magnification || params.objectiveMagnification || 100) === mag
                ? "bg-[#796AEF] text-white shadow-xs"
                : "bg-slate-50 border border-slate-200 text-slate-700"
            }`}
          >
            <span>🔬 {mag}x</span>
          </button>
        ))}
      </div>
    );
  }

  if (activeExp?.id === "trig-unit-circle" || activeExp?.id === "trig-circle") {
    return (
      <div className="grid grid-cols-4 gap-1.5 pt-1">
        {[30, 45, 60, 90].map((deg) => (
          <button
            key={deg}
            type="button"
            onClick={() => {
              onParamChange("thetaDeg", deg);
              onParamChange("angleDegrees", deg);
            }}
            className={`py-1 px-1.5 rounded-xl text-[11px] font-bold cursor-pointer active:scale-95 ${
              (params.thetaDeg ?? params.angleDegrees ?? 45) === deg
                ? "bg-[#796AEF] text-white shadow-xs"
                : "bg-slate-50 border border-slate-200 text-slate-700"
            }`}
          >
            <span>{deg}°</span>
          </button>
        ))}
      </div>
    );
  }

  return null;
};

export default LabQuickToggles;
