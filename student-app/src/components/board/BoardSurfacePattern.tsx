/**
 * BoardSurfacePattern.tsx
 * Authentic visual texture & margin patterns for digital blackboard and ruled notebook paper.
 * Domain: Student Classroom / Board
 */
import React from "react";

interface BoardSurfacePatternProps {
  isNotebook: boolean;
  isLightBg: boolean;
}

export const BoardSurfacePattern: React.FC<BoardSurfacePatternProps> = React.memo(({
  isNotebook,
}) => {
  if (isNotebook) {
    return (
      <div 
        className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0" 
        aria-hidden="true"
      >
        {/* Top Notebook Paper Header strip with Date & Page indicators */}
        <div className="absolute top-0 inset-x-0 h-10 border-b border-rose-300/40 bg-[#FAF7EE]/60 flex items-center justify-between px-4 sm:px-8 text-[10px] font-mono tracking-widest text-slate-500/70">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-rose-500/70">CHERRY NOTEBOOK</span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="hidden sm:inline">CLASS NOTES</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-rose-50 border border-rose-200/60 text-rose-600/80 px-2 py-0.5 rounded text-[9.5px]">
              DATE: {new Date().toLocaleDateString(undefined, { day: "2-digit", month: "short" })}
            </span>
          </div>
        </div>

        {/* Vertical Left Margin Rule (Classic School Double/Single Coral Line) */}
        <div className="absolute top-10 bottom-0 left-5 sm:left-7 w-[1.5px] bg-rose-400/35" />
        <div className="hidden sm:block absolute top-10 bottom-0 left-[26px] sm:left-[36px] w-[1px] bg-rose-400/20" />

        {/* Soft paper binding punch holes on far left edge */}
        <div className="absolute left-1.5 sm:left-2 top-20 flex flex-col gap-16 opacity-30">
          <div className="w-2 h-2 rounded-full bg-slate-300 shadow-inner border border-slate-400/30" />
          <div className="w-2 h-2 rounded-full bg-slate-300 shadow-inner border border-slate-400/30" />
          <div className="w-2 h-2 rounded-full bg-slate-300 shadow-inner border border-slate-400/30" />
        </div>
      </div>
    );
  }

  // Socratic Emerald Canvas - Authentic slate chalkboard subtle dust & frame vignette
  return (
    <div 
      className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0 opacity-40" 
      aria-hidden="true"
    >
      {/* Chalkboard Slate Vignette & Corner Texture */}
      <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/40" />
    </div>
  );
});

BoardSurfacePattern.displayName = "BoardSurfacePattern";
