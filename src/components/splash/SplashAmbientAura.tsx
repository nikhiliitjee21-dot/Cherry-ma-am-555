import React from "react";
import { motion } from "motion/react";

export const SplashAmbientAura: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Primary Violet Aura Glow */}
      <motion.div
        animate={{
          scale: [1, 1.22, 1],
          opacity: [0.18, 0.32, 0.18],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-[#796AEF] blur-3xl"
      />

      {/* Soft Golden Amber Secondary Accent Glow */}
      <motion.div
        animate={{
          scale: [1.1, 0.95, 1.1],
          opacity: [0.12, 0.22, 0.12],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-amber-400 blur-3xl"
      />

      {/* Ambient Subtle Grid Dots */}
      <div 
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(#1E293B 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      />

      {/* Floating Twinkle Particle Nodes */}
      <motion.div
        animate={{
          y: [-10, 10, -10],
          opacity: [0.3, 0.9, 0.3],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 left-10 w-2 h-2 rounded-full bg-[#796AEF]/60 blur-[0.5px]"
      />
      <motion.div
        animate={{
          y: [12, -12, 12],
          opacity: [0.4, 0.95, 0.4],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-36 right-12 w-2.5 h-2.5 rounded-full bg-amber-400/70 blur-[0.5px]"
      />
      <motion.div
        animate={{
          y: [-8, 8, -8],
          opacity: [0.25, 0.8, 0.25],
        }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-32 left-16 w-1.5 h-1.5 rounded-full bg-emerald-400/80"
      />
      <motion.div
        animate={{
          y: [10, -10, 10],
          opacity: [0.3, 0.85, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-40 right-14 w-2 h-2 rounded-full bg-[#796AEF]/50"
      />
    </div>
  );
};
