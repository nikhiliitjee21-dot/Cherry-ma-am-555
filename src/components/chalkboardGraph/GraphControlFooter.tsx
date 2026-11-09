import React from "react";

interface GraphControlFooterProps {
  isAnimating: boolean;
  onTogglePlayPause: () => void;
}

export const GraphControlFooter: React.FC<GraphControlFooterProps> = ({
  isAnimating,
  onTogglePlayPause,
}) => {
  return (
    <div className="flex items-center justify-between text-[11px] px-1 font-sans">
      <span className="text-[#486a73] font-medium">
        💡 Drag cursor on actual Study Desk to test more integration limits.
      </span>
      <button
        type="button"
        onClick={onTogglePlayPause}
        className="text-emerald-400 px-3 py-1 bg-[#102320] border border-emerald-500/10 hover:border-emerald-500/30 rounded-lg transition-colors font-mono font-bold cursor-pointer hover:bg-[#142d2a]"
      >
        {isAnimating ? "⏸ Pause Sync" : "▶ Play Sync"}
      </button>
    </div>
  );
};
