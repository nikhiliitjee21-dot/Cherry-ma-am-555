/**
 * KiaraHeroCard.tsx
 * VIP Hero Bento Card for Kiara AI Counselor in the Student Hub.
 * Mobile-First native ergonomics, strict < 90 LOC.
 */
import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";

interface KiaraHeroCardProps {
  onSelect: () => void;
}

export const KiaraHeroCard: React.FC<KiaraHeroCardProps> = ({ onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className="group relative bg-gradient-to-br from-[#6351F0] via-[#563FE4] to-[#4830D4] rounded-3xl p-5 text-white shadow-md shadow-indigo-500/20 transition-all duration-200 cursor-pointer active:scale-[0.98] overflow-hidden"
    >
      {/* Subtle Ambient Decorative Glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />

      <div className="relative z-10 space-y-3.5">
        {/* Top Row: Icon + Title/Subtitle + Voice & Chat Pill */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-11 h-11 xs:w-12 xs:h-12 rounded-2xl bg-white text-[#5540E8] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <Sparkles className="w-5.5 h-5.5 xs:w-6 xs:h-6 text-[#5540E8] fill-[#5540E8]/10" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                Kiara AI
                <span className="block font-black">Counselor</span>
              </h4>
              <div className="text-[11px] xs:text-xs font-semibold text-white/80 tracking-tight mt-0.5">
                24/7 Study Mentor · Live Voice
              </div>
            </div>
          </div>
          <span className="text-[10px] xs:text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/20 text-white border border-white/25 backdrop-blur-xs shrink-0 flex items-center gap-1.5 shadow-2xs mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Voice & Chat</span>
          </span>
        </div>

        {/* Description */}
        <p className="text-xs font-medium text-white/90 leading-relaxed">
          Empathetic student mentor for exam anxiety, study pacing, motivation and live voice guidance.
        </p>

        {/* High-Contrast White Action Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-slate-50 text-[#5540E8] font-black text-xs sm:text-sm tracking-wide shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 group-hover:shadow-md"
        >
          <span>Consult Kiara AI Mentor</span>
          <ArrowRight className="w-4 h-4 text-[#5540E8] group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default KiaraHeroCard;
