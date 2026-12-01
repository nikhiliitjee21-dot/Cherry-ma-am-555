import React from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  Volume2,
  CheckCircle2,
  Zap,
} from "lucide-react";

export const TeacherInfograph: React.FC = () => {
  return (
    <div className="w-full max-w-[340px] h-[235px] sm:h-[260px] relative mx-auto flex items-center justify-center select-none">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-8 -left-8 w-44 h-44 rounded-full bg-[#796AEF]/30 blur-2xl"
        />
        <motion.div
          animate={{ scale: [1.15, 0.95, 1.15], opacity: [0.15, 0.28, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-8 -right-8 w-44 h-44 rounded-full bg-cyan-400/25 blur-2xl"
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

        {/* TOP STATUS BAR: Live Session Indicator & Multilingual Voice Wave Badge */}
        <div className="flex items-center justify-between z-10">
          {/* Left: Live Socratic AI Badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 text-white shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[9.5px] font-bold tracking-wider uppercase">Live AI Teacher</span>
          </div>

          {/* Right: Multilingual Voice Badge with Animated 4-Bar Equalizer */}
          <motion.div
            animate={{ y: [-1, 1, -1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-100/90 text-[#796AEF] shadow-xs"
          >
            <Volume2 className="w-3 h-3 text-[#796AEF] stroke-[2.5px]" />
            <span className="text-[10px] font-extrabold tracking-tight">Multilingual 🎙️</span>
            {/* Live Animated Soundwave Bars */}
            <div className="flex items-center gap-[2px] ml-0.5 h-3">
              <motion.div
                animate={{ height: ["4px", "12px", "4px"] }}
                transition={{ duration: 0.65, repeat: Infinity, ease: "easeInOut" }}
                className="w-[2px] bg-[#796AEF] rounded-full"
              />
              <motion.div
                animate={{ height: ["8px", "14px", "6px"] }}
                transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
                className="w-[2px] bg-[#796AEF] rounded-full"
              />
              <motion.div
                animate={{ height: ["12px", "5px", "13px"] }}
                transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="w-[2px] bg-[#796AEF] rounded-full"
              />
              <motion.div
                animate={{ height: ["5px", "11px", "4px"] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
                className="w-[2px] bg-[#796AEF] rounded-full"
              />
            </div>
          </motion.div>
        </div>

        {/* CENTER STAGE: Balanced Split View (Chalkboard + AI Teacher Character) */}
        <div className="flex items-center gap-2.5 my-auto z-10">
          
          {/* LEFT: Deep Emerald Socratic Blackboard */}
          <div className="flex-1 h-[142px] sm:h-[155px] rounded-2xl bg-[#0A1B16] border border-emerald-950/80 shadow-md p-2.5 flex flex-col justify-between relative overflow-hidden select-none">
            {/* Window Dots & Subject Label */}
            <div className="flex items-center justify-between border-b border-emerald-900/40 pb-1">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              </div>
              <span className="text-[8px] font-mono font-bold tracking-wider text-emerald-400/90 uppercase">
                Physics • Step-by-Step
              </span>
            </div>

            {/* Blackboard Chalk Math Equations */}
            <div className="space-y-1 my-auto">
              <div className="text-[8.5px] font-mono font-medium text-amber-300 flex items-center gap-1">
                <span>✦</span>
                <span>Energy & Momentum:</span>
              </div>

              {/* Glowing Chalk Formula 1 */}
              <motion.div 
                animate={{ opacity: [0.9, 1, 0.9] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[11px] sm:text-xs font-mono font-black text-white tracking-wide flex items-center gap-1"
              >
                <span className="text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.4)]">
                  E = h·ν = mc²
                </span>
              </motion.div>

              {/* Formula 2 in Mint Chalk */}
              <div className="text-[9.5px] font-mono font-bold text-emerald-400 flex items-center gap-1">
                <span>λ = h / p</span>
                <span className="text-[7.5px] text-emerald-400/70 font-sans">(de Broglie)</span>
              </div>

              {/* Animated Wave SVG with Sliding Photon Energy Packet */}
              <div className="w-full h-4 relative mt-0.5">
                <svg className="w-full h-full" viewBox="0 0 120 16" fill="none">
                  {/* Sine Wave Curve */}
                  <path
                    d="M 2 8 Q 17 0, 32 8 T 62 8 T 92 8 T 118 8"
                    stroke="#10B981"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.8"
                  />
                  {/* Sliding Photon Particle */}
                  <motion.circle
                    r="2.5"
                    fill="#FDE047"
                    filter="drop-shadow(0 0 3px #FACC15)"
                    animate={{
                      cx: [6, 114, 6],
                      cy: [8, 8, 8],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </svg>
              </div>
            </div>

            {/* Bottom Chalkboard Clarity Badge */}
            <div className="flex items-center justify-between pt-1 border-t border-emerald-900/40">
              <span className="text-[8px] font-mono font-semibold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 stroke-[2.5px]" />
                <span>Concept Clarity 100%</span>
              </span>
              <span className="text-[7.5px] font-mono text-slate-400">02:45s</span>
            </div>
          </div>

          {/* RIGHT: AI Teacher Character Avatar with Headset & Speech Bubble */}
          <div className="w-[105px] sm:w-[115px] h-[142px] sm:h-[155px] flex flex-col items-center justify-end relative">
            
            {/* Floating Speech Bubble Above Teacher */}
            <motion.div
              animate={{ y: [-2, 2, -2] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 z-20"
            >
              <div className="bg-gradient-to-r from-violet-600 to-[#796AEF] text-white text-[8.5px] font-black px-2 py-1 rounded-xl shadow-md flex items-center gap-1 whitespace-nowrap">
                <Sparkles className="w-2.5 h-2.5 text-amber-300" />
                <span>Doubt clear! 💡</span>
              </div>
              {/* Little speech tail */}
              <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-[#796AEF] ml-3" />
            </motion.div>

            {/* Teacher Avatar Vector Graphic */}
            <motion.div
              animate={{ y: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="w-full flex items-center justify-center relative"
            >
              <svg className="w-[95px] h-[115px] select-none" viewBox="0 0 100 120" fill="none">
                {/* Torso / Blazer in Brand Indigo */}
                <path d="M22 120 C22 86 78 86 78 120 Z" fill="#796AEF" />
                
                {/* White Shirt Collar & Golden Brooch */}
                <path d="M42 90 L50 104 L58 90 Z" fill="#FFFFFF" />
                <circle cx="50" cy="103" r="2.5" fill="#FBBF24" />

                {/* Neck & Head */}
                <rect x="45" y="74" width="10" height="12" rx="3" fill="#FCD34D" />
                <circle cx="50" cy="58" r="19" fill="#FDE68A" />

                {/* Neat Hair with Brand Cyan Highlights */}
                <path d="M31 55 C31 34 69 34 69 55 C69 66 65 76 65 76 C58 74 60 61 50 61 C40 61 42 74 35 76 C35 76 31 66 31 55 Z" fill="#1E293B" />
                <circle cx="50" cy="38" r="4.5" fill="#06B6D4" />

                {/* Eyes & Friendly Smile */}
                <ellipse cx="44" cy="60" rx="1.8" ry="2.2" fill="#1E293B" />
                <ellipse cx="56" cy="60" rx="1.8" ry="2.2" fill="#1E293B" />
                <path d="M47 67 Q50 71 53 67" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                {/* Cute Cheeks Blush */}
                <circle cx="41" cy="63" r="2.5" fill="#FDA4AF" opacity="0.65" />
                <circle cx="59" cy="63" r="2.5" fill="#FDA4AF" opacity="0.65" />

                {/* Modern Wireless Headset & Boom Mic */}
                <path d="M31 56 C28 42 72 42 69 56" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <rect x="28" y="52" width="4" height="10" rx="2" fill="#06B6D4" />
                <rect x="68" y="52" width="4" height="10" rx="2" fill="#06B6D4" />
                {/* Boom Mic */}
                <path d="M32 60 L38 68 L44 68" stroke="#06B6D4" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                <circle cx="45" cy="68" r="1.8" fill="#38BDF8" />

                {/* Left Arm pointing with Stylus Wand toward Blackboard */}
                <path d="M26 102 C15 95 18 78 6 70" stroke="#796AEF" strokeWidth="6" strokeLinecap="round" fill="none" />
                <circle cx="5" cy="69" r="4" fill="#FDE68A" />
                
                {/* Golden Stylus Wand with Sparkling Star */}
                <line x1="4" y1="67" x2="-8" y2="48" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
                <motion.circle
                  cx="-8" cy="48" r="3" fill="#FBBF24"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>
          </div>

        </div>

        {/* BOTTOM FEATURE PILLS BAR */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 z-10">
          <div className="flex items-center gap-1 text-[9px] font-bold text-slate-600">
            <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
            <span>Instant Voice Q&A</span>
          </div>

          <div className="flex items-center gap-1.5 text-[9px] font-bold text-indigo-600">
            <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100">
              Hindi
            </span>
            <span className="text-slate-300">•</span>
            <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100">
              English
            </span>
            <span className="text-slate-300">•</span>
            <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100">
              Hinglish
            </span>
          </div>
        </div>

      </motion.div>
    </div>
  );
};
