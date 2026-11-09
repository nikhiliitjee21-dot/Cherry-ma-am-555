/**
 * MagicStudioComingSoonModal.tsx
 * Mobile-first native modal dialog shown when clicking "Upload Page" in Magic Studio.
 * Follows brand design guidelines (#796AEF, slate palette, touch ergonomics >= 44px).
 * Strict < 300 LOC cap.
 */
import React, { useEffect } from "react";
import { Sparkles, Rocket, X, CheckCircle2, Clock } from "lucide-react";

interface MagicStudioComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreOther?: () => void;
}

export const MagicStudioComingSoonModal: React.FC<MagicStudioComingSoonModalProps> = ({
  isOpen,
  onClose,
  onExploreOther,
}) => {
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
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in select-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-sm sm:max-w-md bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-5 sm:p-6 text-center space-y-4 animate-scale-up">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center text-xs transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero Visual Icon */}
        <div className="flex justify-center pt-2">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-3xl shadow-inner text-[#796AEF]">
              <Sparkles className="w-8 h-8 fill-[#796AEF]/20 text-[#796AEF]" />
            </div>
            <span className="absolute -bottom-1 -right-1 p-1 bg-amber-400 text-slate-900 rounded-full shadow-xs">
              <Rocket className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Badge & Title */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[#796AEF] text-[10.5px] font-bold uppercase tracking-wider">
            <Clock className="w-3 h-3 text-[#796AEF]" />
            <span>Active Development</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
            Coming Soon! 🚀
          </h3>
          <p className="text-xs font-semibold text-indigo-600">
            Magic Studio • Textbook & Notes Transformer
          </p>
        </div>

        {/* Friendly Message in Hindi & English */}
        <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl text-left space-y-2 text-xs text-slate-700 leading-relaxed">
          <p className="font-medium text-slate-800">
            App launch ke baad is feature ko aur acchi tarah improve aur fine-tune karke <strong className="text-indigo-600 font-bold">active & enable</strong> kiya jayega.
          </p>
          <p className="text-[11.5px] text-slate-500">
            Is feature me aapki textbook aur handwritten notes ki photos ko 1-click me <strong className="text-slate-700">Topper Revision Sheets</strong>, <strong className="text-slate-700">Sticky Notes</strong>, aur <strong className="text-slate-700">5-Marker Answers</strong> me convert karne ka system train ho raha hai.
          </p>
        </div>

        {/* Feature Sneak-Peek Chips */}
        <div className="grid grid-cols-2 gap-2 text-left text-[11px] font-semibold text-slate-700">
          <div className="p-2 bg-indigo-50/60 rounded-xl border border-indigo-100 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
            <span>Smart Sticky Notes</span>
          </div>
          <div className="p-2 bg-emerald-50/60 rounded-xl border border-emerald-100 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Topper Sheet Layout</span>
          </div>
          <div className="p-2 bg-amber-50/60 rounded-xl border border-amber-100 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>5-Marker Model Q&A</span>
          </div>
          <div className="p-2 bg-sky-50/60 rounded-xl border border-sky-100 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span>Visual Diagrams</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              onExploreOther?.();
            }}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#796AEF] hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Theek Hai, Samajh Gaya 👍</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MagicStudioComingSoonModal;
