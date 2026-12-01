/**
 * LabVisualiserQuickMenu.tsx
 * Clean, mobile-first quick action popover when an AI numerical solution is active.
 * Provides Dual-Action:
 * 1. 📖 View Derivation & FBD (opens & focuses solution drawer)
 * 2. ➕ Solve New Problem (opens numerical input modal)
 * Strict < 120 LOC, 100% modular.
 */
import React, { useEffect, useRef } from "react";
import { BookOpen, PlusCircle, CheckCircle2 } from "lucide-react";

interface LabVisualiserQuickMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onViewDerivation: () => void;
  onSolveNewProblem: () => void;
  scenarioName?: string;
  isDerivationOpen?: boolean;
}

export const LabVisualiserQuickMenu: React.FC<LabVisualiserQuickMenuProps> = ({
  isOpen,
  onClose,
  onViewDerivation,
  onSolveNewProblem,
  scenarioName,
  isDerivationOpen = false,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* 1. Backdrop overlay for click-outside dismissal */}
      <div
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[0.5px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 2. Floating Popover Card */}
      <div
        ref={menuRef}
        role="dialog"
        aria-label="AI Visualiser Actions"
        className="absolute top-full right-0 mt-2 z-50 w-72 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-xl border border-slate-200/90 p-2 text-left select-none animate-in fade-in zoom-in-95 duration-150"
      >
        {scenarioName && (
          <div className="px-2.5 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between gap-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Active Solution
            </span>
            <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-200/60 truncate max-w-[150px]">
              <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
              <span className="truncate">{scenarioName}</span>
            </div>
          </div>
        )}

        <div className="space-y-1">
          {/* Action 1: View Derivation & FBD */}
          <button
            type="button"
            onClick={() => {
              onViewDerivation();
              onClose();
            }}
            className="w-full flex items-start gap-2.5 p-2 rounded-xl hover:bg-indigo-50/70 text-slate-800 transition-colors cursor-pointer group text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#796AEF] shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-bold text-slate-900 group-hover:text-[#796AEF] transition-colors">
                  View Derivation & FBD
                </span>
                <span className="text-[9.5px] font-medium text-slate-400">
                  {isDerivationOpen ? "Expanded" : "Closed"}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 leading-tight mt-0.5">
                Check step-by-step LaTeX math, forces and givens
              </p>
            </div>
          </button>

          {/* Action 2: Solve New Problem */}
          <button
            type="button"
            onClick={() => {
              onSolveNewProblem();
              onClose();
            }}
            className="w-full flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 text-slate-800 transition-colors cursor-pointer group text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
              <PlusCircle className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors block">
                Solve New Problem
              </span>
              <p className="text-[10px] text-slate-500 leading-tight mt-0.5">
                Paste question from HC Verma, Irodov or choose preset
              </p>
            </div>
          </button>
        </div>
      </div>
    </>
  );
};

export default LabVisualiserQuickMenu;
