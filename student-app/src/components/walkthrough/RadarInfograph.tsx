import React from "react";
import { motion } from "motion/react";
import { Trophy, Zap, Award } from "lucide-react";

export const RadarInfograph: React.FC = () => {
  return (
    <div className="w-full max-w-[340px] h-[235px] sm:h-[260px] relative mx-auto flex items-center justify-center select-none">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-8 -left-8 w-44 h-44 rounded-full bg-emerald-400/25 blur-2xl"
        />
        <motion.div
          animate={{ scale: [1.15, 0.95, 1.15], opacity: [0.15, 0.28, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-8 -right-8 w-44 h-44 rounded-full bg-amber-400/25 blur-2xl"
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
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-[9.5px] font-bold tracking-wider uppercase">Blindspot Radar</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-600 shadow-xs">
            <Trophy className="w-3 h-3 text-amber-500 fill-amber-500" />
            <span className="text-[10px] font-extrabold tracking-tight">10-Yr CBSE PYQs</span>
          </div>
        </div>

        {/* CENTER STAGE: Split View (Radar Trajectory Roadmap + Celebrating Achiever) */}
        <div className="flex items-center gap-2.5 my-auto z-10">
          
          {/* LEFT: Radar Scanner Trajectory Map */}
          <div className="flex-1 h-[142px] sm:h-[155px] rounded-2xl bg-slate-950 border border-slate-800 shadow-md p-2 flex flex-col justify-between relative overflow-hidden select-none">
            {/* Top Radar Coordinates */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-1">
              <span className="text-[8px] font-mono font-bold text-amber-400 uppercase">
                Radar Scan • Board Prep
              </span>
              <span className="text-[8px] font-mono font-bold text-emerald-400">
                98% Mastery
              </span>
            </div>

            {/* Curving Trajectory SVG with Active Ping Radar Waves */}
            <div className="w-full h-[78px] sm:h-[85px] relative my-auto">
              <svg className="w-full h-full" viewBox="0 0 160 80" fill="none">
                {/* Dotted Trajectory Path */}
                <motion.path
                  d="M 15 65 C 50 65, 45 40, 85 40 C 115 40, 110 18, 140 18"
                  stroke="#796AEF"
                  strokeWidth="2.5"
                  strokeDasharray="5,5"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ strokeDashoffset: [0, -20] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />

                {/* Waypoint 1: Start Point */}
                <circle cx="15" cy="65" r="5" fill="#1E293B" stroke="#796AEF" strokeWidth="2" />
                <circle cx="15" cy="65" r="2" fill="#FFFFFF" />

                {/* Waypoint 2: Mid Milestone (Formula Gaps) */}
                <circle cx="85" cy="40" r="5" fill="#1E293B" stroke="#06B6D4" strokeWidth="2" />
                <motion.circle
                  cx="85" cy="40" r="8" fill="none" stroke="#06B6D4" strokeWidth="1"
                  animate={{ r: [5, 12], opacity: [0.8, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                />
                <circle cx="85" cy="40" r="2.5" fill="#06B6D4" />

                {/* Waypoint 3: Target Peak with Live Expanding Radar Rings */}
                <motion.circle
                  cx="140" cy="18" r="6" fill="none" stroke="#F43F5E" strokeWidth="1.5"
                  animate={{ r: [6, 16], opacity: [0.8, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                />
                <motion.circle
                  cx="140" cy="18" r="6" fill="none" stroke="#F43F5E" strokeWidth="1"
                  animate={{ r: [6, 22], opacity: [0.6, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                />
                <circle cx="140" cy="18" r="5" fill="#F43F5E" />
                <circle cx="140" cy="18" r="2" fill="#FFFFFF" />
              </svg>
            </div>

            {/* Bottom Target Goal Pill */}
            <div className="w-full py-1 rounded-md bg-emerald-500/20 border border-emerald-500/30 text-center">
              <span className="text-[8px] font-mono font-bold text-emerald-300">Target: 95%+ Board Exam 🎯</span>
            </div>
          </div>

          {/* RIGHT: Celebratory Achiever & 10-Yr PYQ Bank Card */}
          <div className="w-[105px] sm:w-[115px] h-[142px] sm:h-[155px] flex flex-col items-center justify-between relative py-1">
            
            {/* 10-Yr PYQ Bank Gold Card */}
            <motion.div
              animate={{ y: [-2, 2, -2] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-full"
            >
              <div className="bg-amber-50 border border-amber-200/90 p-1.5 rounded-xl shadow-xs text-center">
                <div className="flex items-center justify-center gap-1">
                  <Trophy className="w-3 h-3 text-amber-500" />
                  <span className="text-[8.5px] font-bold text-slate-800">10-Yr PYQs</span>
                </div>
                <span className="text-[7.5px] font-bold text-emerald-600 block mt-0.5">✓ 100% Solved</span>
              </div>
            </motion.div>

            {/* Celebratory Student Avatar */}
            <motion.div
              animate={{ y: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-full flex items-center justify-center relative my-auto"
            >
              <svg className="w-[85px] h-[95px] select-none" viewBox="0 0 90 100" fill="none">
                {/* Torso in Cyan */}
                <path d="M22 100 C22 72 68 72 68 100 Z" fill="#06B6D4" />
                
                {/* Head & Neck */}
                <rect x="40" y="58" width="10" height="10" rx="3" fill="#FCD34D" />
                <circle cx="45" cy="46" r="16" fill="#FDE68A" />
                
                {/* Student Blue Cap */}
                <ellipse cx="45" cy="38" rx="17" ry="5" fill="#3B82F6" />
                <path d="M31 38 C31 26 59 26 59 38 Z" fill="#2563EB" />

                {/* Happy Face */}
                <ellipse cx="40" cy="48" rx="1.6" ry="1.6" fill="#1E293B" />
                <ellipse cx="50" cy="48" rx="1.6" ry="1.6" fill="#1E293B" />
                <path d="M42 53 Q45 56 48 53" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" fill="none" />

                {/* Right Arm raised holding smartphone */}
                <path d="M64 80 C78 70 75 58 84 54" stroke="#06B6D4" strokeWidth="5" strokeLinecap="round" fill="none" />
                <circle cx="85" cy="53" r="3.5" fill="#FDE68A" />
                
                {/* Glowing Smartphone */}
                <rect x="83" y="42" width="10" height="16" rx="2.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="0.8" />
                <motion.rect
                  x="85" y="44" width="6" height="10" rx="1" fill="#38BDF8"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </svg>
            </motion.div>

            {/* Score Pill */}
            <div className="flex items-center gap-1 text-[8.5px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
              <Award className="w-2.5 h-2.5 text-amber-500" />
              <span>95+ Percentile</span>
            </div>

          </div>

        </div>

        {/* BOTTOM FEATURE PILLS BAR */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 z-10">
          <div className="flex items-center gap-1 text-[9px] font-bold text-slate-600">
            <Zap className="w-3 h-3 text-emerald-500 fill-emerald-500" />
            <span>AI Weakness Spotting</span>
          </div>

          <div className="flex items-center gap-1.5 text-[9px] font-bold text-indigo-600">
            <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100">
              Board PYQs
            </span>
            <span className="text-slate-300">•</span>
            <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100">
              Chapter Maps
            </span>
          </div>
        </div>

      </motion.div>
    </div>
  );
};
