/**
 * chalkCalloutHelper.tsx
 * Renders master educator callouts on the blackboard:
 *   1. ⚠️ 90% Examiner Trap & Common Mistake Warning Boxes (Rose Chalk)
 *   2. 💡 Master Formula & Core Law Slate Boxes (Mint Emerald / Golden Chalk)
 *   3. ⚡ Socratic Checkpoint Cards (Amber / Electric Violet)
 *
 * Strict < 150 LOC, 100% modular architecture.
 */

import React from "react";
import { getChalkThemeForLabel, checkIsNotebookActive } from "./chalkThemes";
import { renderSpotlightedContent } from "./chalkSentenceSpotlight";
import { Sparkles, AlertTriangle, HelpCircle } from "lucide-react";

export function checkAndRenderBlockquoteCallout(
  line: string,
  lineIndex: number,
  keyPrefix: string,
  activeHighlightedText: string | undefined,
  isDecodingActive: boolean,
  isLight: boolean,
  renderInline: (text: string, key: string, isLight: boolean) => React.ReactNode
): React.ReactNode | null {
  const trimmed = line.trim();
  if (!trimmed.startsWith(">")) {
    return null;
  }

  const rawContent = trimmed.replace(/^>\s*/, "").trim();
  if (!rawContent) return null;

  const isTrap = /⚠️|trap|mistake|caution|warning|alert|सावधानी/i.test(rawContent);
  const isIdea = /💡|core|law|definition|formula|intuition/i.test(rawContent);
  const isCheckpoint = /⚡|checkpoint|recall/i.test(rawContent);

  const theme = isTrap
    ? getChalkThemeForLabel("trap", isLight)
    : isIdea
    ? getChalkThemeForLabel("intuition", isLight)
    : isCheckpoint
    ? getChalkThemeForLabel("checkpoint", isLight)
    : getChalkThemeForLabel("note", isLight);

  return (
    <div
      key={`${keyPrefix}-quote-${lineIndex}`}
      className={`relative text-left p-3 sm:p-3.5 my-2.5 rounded-xl border-l-4 transition-all duration-200 flex items-start gap-2.5 select-text shadow-2xs ${
        isTrap
          ? isLight
            ? "border-rose-500 bg-rose-50/80 text-rose-950"
            : "border-rose-400 bg-rose-950/30 text-rose-200"
          : isIdea
          ? isLight
            ? "border-amber-500 bg-amber-50/80 text-amber-950"
            : "border-amber-400 bg-amber-950/30 text-amber-200"
          : isCheckpoint
          ? isLight
            ? "border-[#796AEF] bg-indigo-50/80 text-slate-900"
            : "border-[#796AEF] bg-[#796AEF]/15 text-indigo-200"
          : isLight
          ? "border-blue-500 bg-blue-50/80 text-slate-800"
          : "border-emerald-400 bg-emerald-950/25 text-emerald-200"
      }`}
    >
      <span className="text-[16px] select-none shrink-0 mt-0.5" aria-hidden="true">
        {isTrap ? "⚠️" : isIdea ? "💡" : isCheckpoint ? "⚡" : "📌"}
      </span>
      <div
        className={`flex-1 text-[13.5px] sm:text-[14.5px] leading-relaxed font-sans ${
          isLight
            ? isTrap
              ? "text-rose-950 font-medium"
              : "text-slate-800"
            : isTrap
            ? "text-rose-100 font-medium"
            : "text-zinc-100"
        }`}
      >
        {renderSpotlightedContent({
          text: rawContent,
          keyPrefix: `${keyPrefix}-quote-${lineIndex}`,
          activeHighlightedText,
          isDecodingActive,
          isLight,
          renderInline,
        })}
      </div>
    </div>
  );
}

export function checkAndRenderCheckpointCard(
  line: string,
  lineIndex: number,
  keyPrefix: string,
  activeHighlightedText: string | undefined,
  isDecodingActive: boolean,
  isLight: boolean,
  renderInline: (text: string, key: string, isLight: boolean) => React.ReactNode
): React.ReactNode | null {
  const trimmed = line.trim();
  const isCheckpointLine =
    trimmed.includes("⚡ Socratic Checkpoint") ||
    trimmed.includes("FLASHCARD CHECKPOINT") ||
    (trimmed.startsWith("**⚡") && trimmed.includes("Checkpoint"));

  if (!isCheckpointLine) {
    return null;
  }

  const cleanText = trimmed.replace(/^\*\*⚡\s*/, "").replace(/\*\*$/, "").trim();

  return (
    <div
      key={`${keyPrefix}-checkpoint-${lineIndex}`}
      className={`relative text-left p-3 sm:p-3.5 rounded-xl my-2.5 border transition-all duration-200 ${
        checkIsNotebookActive()
          ? "bg-transparent border-amber-400/50"
          : isLight
            ? "bg-amber-50/60 border-amber-300/70"
            : "bg-amber-500/10 border-amber-400/30"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-400">
          <HelpCircle className="w-3 h-3 text-amber-400" />
          <span>Checkpoint</span>
        </span>
        <span className="text-[10px] font-mono text-amber-200/60">🎙️ Answer via Mic</span>
      </div>
      <div className={isLight ? "text-amber-950 font-medium text-[13.5px] sm:text-[14px] leading-relaxed" : "text-amber-100 font-medium text-[13.5px] sm:text-[14px] leading-relaxed"}>
        {renderSpotlightedContent({
          text: cleanText,
          keyPrefix: `${keyPrefix}-checkpoint-${lineIndex}`,
          activeHighlightedText,
          isDecodingActive,
          isLight,
          renderInline,
        })}
      </div>
    </div>
  );
}
