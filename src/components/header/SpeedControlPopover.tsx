import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gauge } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export interface SpeedControlPopoverProps {
  speechSpeed: number;
  setSpeechSpeed: (speed: number) => void;
  addToast: (message: string, type: "info" | "success" | "error") => void;
}

export const SpeedControlPopover: React.FC<SpeedControlPopoverProps> = ({
  speechSpeed,
  setSpeechSpeed,
  addToast,
}) => {
  const { t: translate } = useLanguage();
  const [showSpeedControl, setShowSpeedControl] = useState(false);
  const speedPopoverRef = useRef<HTMLDivElement | null>(null);

  const SPEED_PRESETS = [
    { spd: 0.75, label: `0.75x ${translate("speedSlow") || "Slow"} 🐢` },
    { spd: 1.0, label: `1.0x ${translate("speedNormal") || "Normal"} 🎯` },
    { spd: 1.25, label: `1.25x ${translate("speedFast") || "Fast"} ⚡` },
    { spd: 1.5, label: `1.5x Turbo 🚀` },
    { spd: 1.75, label: `1.75x Rapid 💨` },
    { spd: 2.0, label: `2.0x Max 🔥` },
  ];

  useEffect(() => {
    const handleClickOutside = (e: Event) => {
      if (speedPopoverRef.current && !speedPopoverRef.current.contains(e.target as Node)) {
        setShowSpeedControl(false);
      }
    };
    if (showSpeedControl) {
      document.addEventListener("pointerdown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [showSpeedControl]);

  return (
    <div
      className="relative shrink-0 flex items-center bg-white border border-[#EFF1F5] rounded-xl shadow-2xs p-0.5"
      ref={speedPopoverRef}
    >
      {/* Step Slower Button (Desktop / Tablet) */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          const presets = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
          const lower = [...presets].reverse().find((p) => p < speechSpeed - 0.01) ?? 0.5;
          setSpeechSpeed(lower);
          addToast(`Teaching speed slowed to ${lower}x 🐢`, "info");
        }}
        disabled={speechSpeed <= 0.5}
        className="hidden sm:flex w-6 h-7 xs:w-6.5 xs:h-7.5 sm:w-7.5 sm:h-8.5 rounded-lg text-[#4A4E5A] hover:text-[#1E293B] hover:bg-[#F6F7FB] active:scale-90 disabled:opacity-30 disabled:pointer-events-none cursor-pointer items-center justify-center transition-all font-mono font-black text-xs"
        title="Slow Down Teaching Speed (Dheema)"
      >
        -
      </button>

      {/* Main Speed Indicator & Popover Toggle */}
      <button
        onClick={() => setShowSpeedControl(!showSpeedControl)}
        className={`h-7 xs:h-7.5 sm:h-8.5 px-1.5 xs:px-2 rounded-lg text-[#1E293B] hover:bg-[#F6F7FB] active:scale-95 cursor-pointer transition-all duration-200 flex items-center gap-1 font-mono text-[10.5px] xs:text-[11px] font-black ${
          speechSpeed !== 1.0 ? "text-[#796AEF] bg-[#796AEF]/10 font-black" : ""
        }`}
        title="Cherry Ma'am Teaching Speed (Fast / Slow) - Click for all controls"
      >
        <Gauge className={`w-3.5 h-3.5 ${speechSpeed !== 1.0 ? "text-[#796AEF]" : "text-[#4A4E5A]"}`} />
        <span className="leading-none">{speechSpeed}x</span>
      </button>

      {/* Step Faster Button (Desktop / Tablet) */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          const presets = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
          const higher = presets.find((p) => p > speechSpeed + 0.01) ?? 2.0;
          setSpeechSpeed(higher);
          addToast(`Teaching speed increased to ${higher}x ⚡`, "info");
        }}
        disabled={speechSpeed >= 2.0}
        className="hidden sm:flex w-6 h-7 xs:w-6.5 xs:h-7.5 sm:w-7.5 sm:h-8.5 rounded-lg text-[#4A4E5A] hover:text-[#1E293B] hover:bg-[#F6F7FB] active:scale-90 disabled:opacity-30 disabled:pointer-events-none cursor-pointer items-center justify-center transition-all font-mono font-black text-xs"
        title="Speed Up Teaching Speed (Tez)"
      >
        +
      </button>

      <AnimatePresence>
        {showSpeedControl && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="fixed sm:absolute right-2 sm:right-0 top-14 sm:top-12 z-[100] bg-white rounded-2xl p-4 shadow-xl border border-[#EFF1F5] w-[calc(100vw-1rem)] sm:w-80 text-left space-y-3.5 max-w-[340px] pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#EFF1F5]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E293B]">
                <Gauge className="w-4 h-4 text-[#796AEF]" />
                <span>{translate("teachingSpeedTitle") || "Teaching & Voice Speed"}</span>
              </div>
              <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-full bg-[#796AEF] text-white shadow-2xs">
                {speechSpeed}x {speechSpeed < 0.9 ? `🐢 ${translate("speedSlow") || "Slow"}` : speechSpeed > 1.2 ? `⚡ ${translate("speedFast") || "Fast"}` : `🎯 ${translate("speedNormal") || "Normal"}`}
              </span>
            </div>

            {/* Slider Control with Step Adjusters */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const next = Math.max(0.5, Number((speechSpeed - 0.1).toFixed(2)));
                    setSpeechSpeed(next);
                  }}
                  className="px-2 py-1 bg-[#F6F7FB] hover:bg-slate-200 text-[#1E293B] rounded-lg text-[10px] font-mono font-bold cursor-pointer transition-all active:scale-95 border border-[#EFF1F5]"
                  title="Decrease by 0.1x"
                >
                  -0.1x
                </button>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.05"
                  value={speechSpeed}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setSpeechSpeed(val);
                  }}
                  className="w-full h-2 bg-[#EFF1F5] rounded-lg appearance-none cursor-pointer accent-[#796AEF]"
                />
                <button
                  onClick={() => {
                    const next = Math.min(2.0, Number((speechSpeed + 0.1).toFixed(2)));
                    setSpeechSpeed(next);
                  }}
                  className="px-2 py-1 bg-[#F6F7FB] hover:bg-slate-200 text-[#1E293B] rounded-lg text-[10px] font-mono font-bold cursor-pointer transition-all active:scale-95 border border-[#EFF1F5]"
                  title="Increase by 0.1x"
                >
                  +0.1x
                </button>
              </div>
              <div className="flex justify-between text-[9.5px] font-mono text-[#4A4E5A] font-bold px-0.5">
                <span>0.5x ({translate("speedSlow") || "Slow"})</span>
                <span>1.0x ({translate("speedNormal") || "Normal"})</span>
                <span>1.5x ({translate("speedFast") || "Fast"})</span>
                <span>2.0x (Max)</span>
              </div>
            </div>

            {/* Quick Preset Buttons */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4A4E5A]">
                Quick Presets:
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {SPEED_PRESETS.map(({ spd, label }) => (
                  <button
                    key={spd}
                    onClick={() => {
                      setSpeechSpeed(spd);
                      addToast(`Teaching speed set to ${spd}x 🎙️⚡`, "info");
                    }}
                    className={`px-2 py-1.5 rounded-xl text-[10px] font-mono font-bold transition-all cursor-pointer text-center ${
                      speechSpeed === spd
                        ? "bg-[#796AEF] text-white shadow-xs font-black"
                        : "bg-[#F6F7FB] text-[#4A4E5A] hover:bg-slate-100 hover:text-[#1E293B] border border-[#EFF1F5] active:scale-95"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-2 rounded-xl bg-[#F6F7FB] border border-[#EFF1F5] text-[9.5px] text-[#1E293B] font-mono leading-relaxed">
              💡 <strong>Live Synchronized:</strong> Cherry Ma'am ki voice speed aur chalkboard handwriting typing dono live update hoti hain.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
