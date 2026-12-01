import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export const SplashProgressFooter: React.FC = () => {
  return (
    <footer className="w-full flex flex-col items-center z-10 pb-3 space-y-2.5">
      <motion.div
        animate={{ x: [0, 4, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="text-[11.5px] font-sans font-bold text-slate-600 tracking-wide flex items-center gap-1.5"
      >
        <span>Tap anywhere to continue</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#796AEF]" />
      </motion.div>

      {/* Premium Dynamic Progress Loader Track */}
      <div className="w-44 h-1.5 bg-slate-200/80 rounded-full overflow-hidden relative shadow-inner">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 3.2, ease: "easeInOut" }}
          className="h-full bg-gradient-to-r from-[#796AEF] via-indigo-500 to-[#796AEF] rounded-full relative"
        >
          {/* Leading Glow Pip */}
          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-xs" />
        </motion.div>
      </div>
    </footer>
  );
};
