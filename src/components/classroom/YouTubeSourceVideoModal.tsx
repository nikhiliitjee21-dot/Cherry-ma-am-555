import React from "react";
import { Youtube, X } from "lucide-react";

interface YouTubeSourceVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string | null;
}

export const YouTubeSourceVideoModal: React.FC<YouTubeSourceVideoModalProps> = ({
  isOpen,
  onClose,
  videoId,
}) => {
  if (!isOpen || !videoId) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl space-y-2 p-3 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5 text-red-500 text-xs font-mono font-bold uppercase tracking-wider">
            <Youtube className="w-4 h-4" />
            <span>Source Video Reference</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Close video reference"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black shadow-inner">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title="Source Video Lecture"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
