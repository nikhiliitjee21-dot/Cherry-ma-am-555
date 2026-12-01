/**
 * LabCanvasTouchHint.tsx
 * Subtle auto-fading touch affordance cue for interactive simulations.
 * Informs the student that the canvas or objects can be touched/dragged directly.
 *
 * Strict < 75 LOC, 100% modular.
 */
import React, { useState, useEffect } from "react";
import { Hand, MoveHorizontal } from "lucide-react";

interface LabCanvasTouchHintProps {
  activeExpId?: string;
  isAISimMode?: boolean;
}

export const LabCanvasTouchHint: React.FC<LabCanvasTouchHintProps> = ({
  activeExpId,
  isAISimMode = false,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show hint on interactive experiments
    const isInteractive =
      activeExpId === "optics-lens" ||
      activeExpId?.includes("pendulum") ||
      activeExpId?.includes("spring") ||
      activeExpId?.includes("incline");

    if (isInteractive) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
      }, 3400);
      return () => clearTimeout(timer);
    } else {
      setVisible(false);
    }
  }, [activeExpId]);

  if (!visible) return null;

  const hintText =
    activeExpId === "optics-lens"
      ? "Drag object arrow left/right to adjust distance"
      : "Touch & drag canvas to interact with model";

  return (
    <div
      onClick={() => setVisible(false)}
      className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-auto cursor-pointer animate-in fade-in slide-in-from-bottom-2 duration-300 select-none"
    >
      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-indigo-500/40 text-indigo-200 text-[11px] font-medium shadow-xl hover:bg-slate-900 transition-all">
        <Hand className="w-3 h-3 text-[#796AEF] animate-bounce" />
        <span>{hintText}</span>
        <MoveHorizontal className="w-3 h-3 text-slate-400" />
      </div>
    </div>
  );
};

export default LabCanvasTouchHint;
