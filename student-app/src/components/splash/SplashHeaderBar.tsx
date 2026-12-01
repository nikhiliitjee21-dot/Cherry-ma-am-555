import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export interface SplashHeaderBarProps {
  onSkip: () => void;
}

export const SplashHeaderBar: React.FC<SplashHeaderBarProps> = ({ onSkip }) => {
  return (
    <header className="w-full flex items-center justify-between z-10 pt-1">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs text-[10.5px] font-sans font-bold text-slate-800"
      >
        {/* Live pulsing radar dot */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span>Socratic AI Classroom</span>
        <span className="text-[8.5px] font-black tracking-wider text-[#796AEF] bg-indigo-50 border border-indigo-100/80 px-1.5 py-0.2 rounded-md">
          LIVE
        </span>
      </motion.div>

      {/* Skip button */}
      <motion.button
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSkip();
        }}
        className="text-[11px] font-sans font-bold text-slate-600 hover:text-slate-900 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer hover:border-indigo-200 group"
      >
        <span>Skip</span>
        <ArrowRight className="w-3 h-3 text-[#796AEF] group-hover:translate-x-0.5 transition-transform" />
      </motion.button>
    </header>
  );
};
