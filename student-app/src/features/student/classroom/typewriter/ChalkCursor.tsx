import React from "react";
import { motion } from "motion/react";

export const ChalkCursor: React.FC = () => {
  return (
    <span className="relative inline-block" style={{ verticalAlign: "middle" }}>
      <motion.span
        initial={{ rotate: -15, scale: 0.9 }}
        animate={{
          rotate: [-15, -5, -25, -15],
          y: [0, -1.5, 1.5, -0.5, 0],
          x: [0, 0.5, -0.5, 0.5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.18,
          ease: "linear",
        }}
        className="inline-block w-1.5 h-4 ml-1 rounded-sm bg-zinc-100/90 border border-zinc-200/50 shadow-sm origin-bottom-left"
        style={{
          boxShadow: "0 0 6px rgba(228, 228, 231, 0.7), inset 0 1px 1px rgba(255, 255, 255, 0.9)",
        }}
      />
    </span>
  );
};

export default ChalkCursor;
