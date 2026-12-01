/**
 * BoardLedgeBar.tsx
 * Ledge bottom bar showing chalk sticks on blackboard or ballpoint pens on ruled notebook paper.
 * Domain: Student Classroom / Board
 */
import React from "react";

interface BoardLedgeBarProps {
  isNotebook: boolean;
}

export const BoardLedgeBar: React.FC<BoardLedgeBarProps> = React.memo(({ isNotebook }) => {
  return (
    <div
      className={`absolute bottom-0 inset-x-0 h-2.5 z-10 flex items-center shadow-xs pointer-events-none select-none ${
        isNotebook ? "bg-[#EDE8DE] border-t border-[#DFD7C7]" : "bg-[#06150F] border-t border-emerald-900/40"
      }`}
    >
      {isNotebook ? (
        <>
          <div
            className="w-14 h-1.5 bg-[#1e3a8a] rounded-full ml-6 sm:ml-8 shadow-xs border border-blue-900/20"
            title="Blue Ballpoint Pen"
          />
          <div
            className="w-10 h-1.5 bg-rose-600 rounded-full ml-3 shadow-xs border border-rose-900/20"
            title="Red Correction Pen"
          />
        </>
      ) : (
        <>
          <div className="w-12 h-1.5 bg-white/70 rounded-full ml-8 shadow-xs" title="White chalk stick" />
          <div className="w-8 h-1.5 bg-[#34d399]/70 rounded-full ml-3 shadow-xs" title="Mint chalk stick" />
        </>
      )}
    </div>
  );
});

BoardLedgeBar.displayName = "BoardLedgeBar";
