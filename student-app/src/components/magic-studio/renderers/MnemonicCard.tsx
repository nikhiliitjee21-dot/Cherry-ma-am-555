/**
 * MnemonicCard.tsx
 * Visual mnemonic acronym decoding cards and memory retention stories.
 * Strict < 300 LOC cap and clean presentation layout.
 */
import React from "react";
import { MnemonicItem } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface MnemonicCardProps {
  mnemonic?: MnemonicItem;
  fallbackMarkdown?: string;
}

export const MnemonicCard: React.FC<MnemonicCardProps> = ({ mnemonic, fallbackMarkdown }) => {
  if (!mnemonic && fallbackMarkdown) {
    return (
      <div className="p-4 bg-pink-50/70 border border-pink-200 rounded-2xl text-slate-800 text-xs leading-relaxed text-left">
        <MathRenderer text={fallbackMarkdown} isLightBg={true} />
      </div>
    );
  }

  if (!mnemonic) return null;

  return (
    <div className="w-full space-y-3.5 text-left">
      {/* Acronym Banner */}
      <div className="p-4 bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 border border-pink-200/90 rounded-2xl text-center space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-pink-700 bg-white/90 px-2.5 py-0.5 rounded-full border border-pink-200">
          🪄 Memory Trick
        </span>
        <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-wider">
          {mnemonic.acronym}
        </h4>
        <p className="text-xs text-slate-600 font-medium">
          {mnemonic.concept}
        </p>
      </div>

      {/* Expansion Table / Cards */}
      <div className="space-y-2">
        {mnemonic.expansion?.map((item, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 p-2.5 bg-white border border-slate-200/80 rounded-xl shadow-2xs hover:border-pink-300 transition-colors"
          >
            <span className="shrink-0 w-8 h-8 rounded-lg bg-pink-100 text-pink-700 font-black text-sm flex items-center justify-center">
              {item.letter}
            </span>
            <div className="flex-1">
              <div className="text-xs font-bold text-slate-900">
                {item.term}
              </div>
              <div className="text-[11px] text-slate-600 leading-normal">
                {item.explanation}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Mnemonic Story */}
      {mnemonic.visualMnemonicStory && (
        <div className="p-3 bg-purple-50/70 border border-purple-200/80 rounded-xl text-xs text-purple-950 leading-relaxed">
          <span className="font-bold text-purple-700 mr-1">🧠 Visual Mental Story:</span>
          <span>{mnemonic.visualMnemonicStory}</span>
        </div>
      )}
    </div>
  );
};

export default MnemonicCard;
