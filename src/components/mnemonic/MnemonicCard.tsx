import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Volume2,
  Bookmark,
  CheckCircle2,
  RotateCcw,
  MessageSquare,
} from "lucide-react";
import { MnemonicItem } from "./types";

export interface MnemonicCardProps {
  item: MnemonicItem;
  isFlipped: boolean;
  isSaved: boolean;
  isSpeaking: boolean;
  onFlip: () => void;
  onToggleVault: (e: React.MouseEvent) => void;
  onToggleMastered: (e: React.MouseEvent) => void;
  onListenTrick: (e: React.MouseEvent) => void;
  onAskKiaraInChat?: (query: string) => void;
  onStartVoiceCall?: (initialTopic?: string) => void;
}

export const MnemonicCard: React.FC<MnemonicCardProps> = ({
  item,
  isFlipped,
  isSaved,
  isSpeaking,
  onFlip,
  onToggleVault,
  onToggleMastered,
  onListenTrick,
  onAskKiaraInChat,
  onStartVoiceCall,
}) => {
  return (
    <div
      onClick={onFlip}
      className={`group bg-white rounded-3xl border transition-all cursor-pointer p-4 sm:p-5 shadow-xs relative overflow-hidden flex flex-col justify-between min-h-[220px] text-left ${
        item.mastered
          ? "border-emerald-300/80 bg-emerald-50/15"
          : isFlipped
          ? "border-indigo-400 ring-2 ring-indigo-100 shadow-md"
          : "border-slate-200/90 hover:border-indigo-300 hover:shadow-md"
      }`}
    >
      {/* Header Badges & Actions */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className={`text-[10.5px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
              item.subject === "Physics"
                ? "bg-amber-50 text-amber-900 border-amber-200"
                : item.subject === "Chemistry"
                ? "bg-purple-50 text-purple-900 border-purple-200"
                : item.subject === "Mathematics"
                ? "bg-blue-50 text-blue-900 border-blue-200"
                : "bg-emerald-50 text-emerald-900 border-emerald-200"
            }`}
          >
            {item.subject}
          </span>

          <span className="text-[10.5px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
            {item.style === "bollywood"
              ? "🎭 Bollywood"
              : item.style === "acronym"
              ? "🔤 Acronym"
              : "🧠 Mind Palace"}
          </span>

          {item.mastered && (
            <span className="text-[10.5px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              Mastered
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onListenTrick}
            className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-2xs ${
              isSpeaking
                ? "bg-emerald-600 text-white animate-pulse"
                : "bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-[#796AEF]"
            }`}
            title="Listen to Kiara explain this trick"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleVault}
            className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-2xs ${
              isSaved
                ? "bg-amber-100 text-amber-600"
                : "bg-slate-100 hover:bg-amber-50 text-slate-400 hover:text-amber-500"
            }`}
            title={isSaved ? "Remove from Vault" : "Save to Vault"}
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" />
          </button>
        </div>
      </div>

      {/* Card Body: Front vs Back */}
      <div className="py-3 flex-1">
        <AnimatePresence mode="wait">
          {!isFlipped ? (
            <motion.div
              key="front"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="space-y-2"
            >
              <h5 className="text-sm font-black text-slate-900 leading-snug">
                {item.title}
              </h5>
              <p className="text-[12.5px] sm:text-[13px] text-slate-600 font-medium line-clamp-2">
                {item.topic}
              </p>

              <div className="pt-2 flex items-center justify-between text-[11.5px] sm:text-[12px] font-bold text-indigo-600">
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Tap to Flip & Reveal Mnemonic</span>
                  <RotateCcw className="w-3 h-3 text-[#796AEF]" />
                </span>
                <span className="text-[10.5px] sm:text-[11px] text-amber-600 font-mono font-black bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-200">
                  {item.funScore}% Sticky
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="space-y-2.5"
            >
              <div className="p-2.5 bg-gradient-to-br from-indigo-50/90 to-purple-50/80 border border-indigo-200/90 rounded-2xl">
                <div className="text-[11px] font-mono font-bold text-[#796AEF] uppercase tracking-wider mb-1">
                  ✨ Memory Catchphrase:
                </div>
                <p className="text-[13px] font-black text-indigo-950 leading-relaxed">
                  {item.trickPhrase}
                </p>
              </div>

              <div className="text-[12px] sm:text-[12.5px] text-slate-700 leading-relaxed font-medium space-y-1">
                <div>
                  <strong className="text-slate-900 font-bold">Mapping: </strong>
                  <span>{item.explanation}</span>
                </div>
                {item.formulaOrRule && (
                  <div className="text-indigo-900 font-mono text-[11.5px] sm:text-[12px] bg-slate-50 p-1.5 rounded-lg border border-slate-200">
                    <strong>Formula: </strong>
                    {item.formulaOrRule}
                  </div>
                )}
                {item.visualCue && (
                  <div className="text-slate-500 italic text-[11.5px]">
                    👁️ "{item.visualCue}"
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Card Controls: Spaced Repetition Testing */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleMastered}
            className={`text-[10.5px] sm:text-[11px] font-bold px-2.5 py-1 rounded-xl transition-all cursor-pointer flex items-center gap-1 border ${
              item.mastered
                ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                : "bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border-slate-200 hover:border-emerald-300"
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>{item.mastered ? "Mastered ✓" : "Mark Mastered"}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onAskKiaraInChat) {
                onAskKiaraInChat(
                  `Kiara, mujhe "${item.title}" ke formula (${item.formulaOrRule}) ko numericals me kaise apply karte hain step-by-step explain karo!`
                );
              }
            }}
            className="text-[10.5px] sm:text-[11px] font-bold bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border border-indigo-200 px-2.5 py-1 rounded-xl transition-all cursor-pointer flex items-center gap-1"
            title="Ask Kiara to explain in chat"
          >
            <MessageSquare className="w-3 h-3" />
            <span>Ask Kiara</span>
          </button>
        </div>

        {onStartVoiceCall && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStartVoiceCall(
                `Kiara, mujhe "${item.title}" ka mnemonic practice karwao aur check karo ki mujhe yaad hua ya nahi.`
              );
            }}
            className="text-[10.5px] sm:text-[11px] font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-2 py-1 rounded-xl transition-all cursor-pointer"
          >
            <span>🎙️ Voice</span>
          </button>
        )}
      </div>
    </div>
  );
};
