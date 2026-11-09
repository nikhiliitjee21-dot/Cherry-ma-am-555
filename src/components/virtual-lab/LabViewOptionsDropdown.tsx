/**
 * LabViewOptionsDropdown.tsx
 * Consolidated view mode menu (Zen Mode, 75% Cinema, Fullscreen) for STEM Lab.
 * Replaces 3 cluttered top buttons with a sleek glassmorphic popover.
 *
 * Strict < 80 LOC, 100% modular.
 */
import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Tv, Maximize2, Minimize2, MoreVertical, LayoutGrid } from "lucide-react";

interface LabViewOptionsDropdownProps {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenCinema?: () => void;
  isZenMode?: boolean;
  onToggleZenMode?: () => void;
}

export const LabViewOptionsDropdown: React.FC<LabViewOptionsDropdownProps> = ({
  isFullscreen,
  onToggleFullscreen,
  onOpenCinema,
  isZenMode = false,
  onToggleZenMode,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="p-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer border border-slate-700/60 active:scale-95 flex items-center gap-1"
        title="Lab View Modes"
        aria-label="Lab View Modes"
      >
        <LayoutGrid className="w-3.5 h-3.5" />
        <span className="text-[10px] font-bold text-slate-300 hidden sm:inline">View</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1.5 w-44 rounded-xl bg-slate-900/95 backdrop-blur-md border border-slate-700/80 shadow-2xl p-1.5 z-50 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150">
          {onToggleZenMode && (
            <button
              type="button"
              onClick={() => {
                onToggleZenMode();
                setIsOpen(false);
              }}
              className="w-full px-2.5 py-1.5 rounded-lg text-left text-xs font-semibold text-slate-200 hover:bg-indigo-600/30 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#796AEF]" />
              <span>Zen Focus Mode</span>
            </button>
          )}

          {onOpenCinema && (
            <button
              type="button"
              onClick={() => {
                onOpenCinema();
                setIsOpen(false);
              }}
              className="w-full px-2.5 py-1.5 rounded-lg text-left text-xs font-semibold text-slate-200 hover:bg-indigo-600/30 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Tv className="w-3.5 h-3.5 text-cyan-400" />
              <span>75% Cinema Lab</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onToggleFullscreen();
              setIsOpen(false);
            }}
            className="w-full px-2.5 py-1.5 rounded-lg text-left text-xs font-semibold text-slate-200 hover:bg-slate-800 hover:text-white transition-colors flex items-center gap-2 cursor-pointer border-t border-slate-800/80 pt-1.5 mt-0.5"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Fullscreen</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
