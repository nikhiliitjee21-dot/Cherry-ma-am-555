import React from "react";
import { motion } from "motion/react";
import { Zap, Sliders } from "lucide-react";

export const LabInfograph: React.FC = () => {
  return (
    <div className="w-full max-w-[340px] h-[235px] sm:h-[260px] relative mx-auto flex items-center justify-center select-none">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-8 -right-8 w-44 h-44 rounded-full bg-cyan-400/25 blur-2xl"
        />
        <motion.div
          animate={{ scale: [1.15, 0.95, 1.15], opacity: [0.15, 0.28, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-8 -left-8 w-44 h-44 rounded-full bg-[#796AEF]/25 blur-2xl"
        />
      </div>

      {/* Main Glassmorphic Stage Card */}
      <motion.div
        initial={{ y: 6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full h-full rounded-3xl bg-white/95 border border-slate-200/90 shadow-xl shadow-indigo-500/8 p-3 flex flex-col justify-between relative overflow-hidden backdrop-blur-sm"
      >
        {/* Subtle Background Pattern Dots */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#1E293B 1px, transparent 1px)",
            backgroundSize: "16px 16px"
          }}
        />

        {/* TOP STATUS BAR */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 text-white shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-[9.5px] font-bold tracking-wider uppercase">Virtual STEM Lab</span>
          </div>

          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 shadow-xs">
            <Zap className="w-3 h-3 text-emerald-600 fill-emerald-600" />
            <span className="text-[10px] font-extrabold tracking-tight">60 FPS Physics</span>
          </div>
        </div>

        {/* CENTER STAGE: Split View (Ray Optics Interactive Phone Screen + Chemistry Flask) */}
        <div className="flex items-center gap-2.5 my-auto z-10">
          
          {/* LEFT: Interactive Smartphone Lab Simulation Canvas */}
          <div className="flex-1 h-[142px] sm:h-[155px] rounded-2xl bg-slate-950 border border-slate-800 shadow-md p-2 flex flex-col justify-between relative overflow-hidden select-none">
            {/* Simulation Canvas Viewport */}
            <div className="w-full h-[62px] sm:h-[68px] rounded-xl bg-slate-900 border border-slate-800 relative overflow-hidden flex items-center justify-center">
              {/* Axis Line */}
              <div className="absolute w-full h-[1px] bg-slate-700/60" />
              
              {/* Convex Lens Graphic */}
              <div className="w-2.5 h-12 rounded-full bg-cyan-400/40 border border-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)] z-10" />

              {/* Laser Beam with Moving Photon Particles */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 160 68" fill="none">
                {/* Ray from left to lens */}
                <line x1="10" y1="20" x2="80" y2="20" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
                <motion.line
                  x1="10" y1="20" x2="80" y2="20"
                  stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round"
                  strokeDasharray="4,4"
                  animate={{ strokeDashoffset: [0, -16] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Refracted Ray converging to Focal Point */}
                <line x1="80" y1="20" x2="135" y2="48" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
                <motion.line
                  x1="80" y1="20" x2="135" y2="48"
                  stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round"
                  strokeDasharray="4,4"
                  animate={{ strokeDashoffset: [0, -16] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />

                {/* Central Ray */}
                <line x1="10" y1="34" x2="150" y2="34" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="2,2" />

                {/* Focal Point Indicator */}
                <circle cx="135" cy="48" r="3" fill="#F43F5E" />
                <text x="135" y="62" fill="#F43F5E" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">F</text>
              </svg>
            </div>

            {/* Interactive Sliders */}
            <div className="space-y-1">
              {/* Slider 1: Focal Length */}
              <div className="flex items-center justify-between bg-slate-900/90 rounded-lg px-2 py-1 border border-slate-800">
                <span className="text-[7.5px] font-mono font-bold text-sky-400">f = 15 cm</span>
                <div className="w-16 h-1.5 bg-slate-800 rounded-full relative overflow-hidden">
                  <motion.div
                    className="absolute top-0 bottom-0 bg-sky-500 rounded-full"
                    animate={{ width: ["30%", "75%", "30%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              </div>

              {/* Slider 2: Resistance */}
              <div className="flex items-center justify-between bg-slate-900/90 rounded-lg px-2 py-1 border border-slate-800">
                <span className="text-[7.5px] font-mono font-bold text-emerald-400">R = 10 Ω</span>
                <div className="w-16 h-1.5 bg-slate-800 rounded-full relative overflow-hidden">
                  <motion.div
                    className="absolute top-0 bottom-0 bg-emerald-500 rounded-full"
                    animate={{ width: ["60%", "25%", "60%"] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  />
                </div>
              </div>
            </div>

            {/* Simulate 60 FPS CTA Bar */}
            <div className="w-full py-1 rounded-md bg-cyan-500/20 border border-cyan-500/30 text-center">
              <span className="text-[8px] font-mono font-bold text-cyan-300">Simulate 60 FPS ⚡</span>
            </div>
          </div>

          {/* RIGHT: Chemistry Reaction & Live Lab Tools */}
          <div className="w-[105px] sm:w-[115px] h-[142px] sm:h-[155px] flex flex-col items-center justify-between relative py-1">
            
            {/* Chemistry Reaction Chip */}
            <motion.div
              animate={{ y: [-2, 2, -2] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-full"
            >
              <div className="bg-indigo-50 border border-indigo-100/90 text-indigo-700 text-[8px] font-mono font-black p-1.5 rounded-xl shadow-xs text-center">
                <span>2H₂ + O₂ → 2H₂O</span>
              </div>
            </motion.div>

            {/* Chemistry Flask Graphic with Animated Rising Bubbles */}
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative my-auto"
            >
              <svg className="w-16 h-20 select-none" viewBox="0 0 60 70" fill="none">
                {/* Flask Body */}
                <path d="M25 10 L25 24 L10 54 C7 58 10 63 15 63 L45 63 C50 63 53 58 50 54 L35 24 L35 10 Z" fill="#FFFFFF" stroke="#796AEF" strokeWidth="2.5" />
                <rect x="22" y="8" width="16" height="4" rx="2" fill="#796AEF" />
                
                {/* Liquid Inside */}
                <path d="M12 50 C18 48 22 52 28 50 C34 48 40 52 48 50 L48 56 C48 60 45 60 42 60 L18 60 C15 60 12 60 12 56 Z" fill="#A855F7" fillOpacity="0.8" />
                
                {/* Rising Chemical Bubbles */}
                <motion.circle
                  cx="22" r="2.5" fill="#C084FC"
                  animate={{ cy: [52, 28, 52], opacity: [0.2, 0.95, 0.2] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="34" r="3" fill="#C084FC"
                  animate={{ cy: [48, 22, 48], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                />
              </svg>
            </motion.div>

            {/* Smooth 60 FPS Badge */}
            <div className="flex items-center gap-1 text-[8.5px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
              <Sliders className="w-2.5 h-2.5 text-emerald-600" />
              <span>Real-Time</span>
            </div>

          </div>

        </div>

        {/* BOTTOM FEATURE PILLS BAR */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 z-10">
          <div className="flex items-center gap-1 text-[9px] font-bold text-slate-600">
            <Sliders className="w-3 h-3 text-cyan-500 stroke-[2.5px]" />
            <span>Interactive Sliders</span>
          </div>

          <div className="flex items-center gap-1.5 text-[9px] font-bold text-indigo-600">
            <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100">
              Physics
            </span>
            <span className="text-slate-300">•</span>
            <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100">
              Chemistry
            </span>
            <span className="text-slate-300">•</span>
            <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100">
              Biology
            </span>
          </div>
        </div>

      </motion.div>
    </div>
  );
};
