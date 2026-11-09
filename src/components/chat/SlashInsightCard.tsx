import React, { useState } from "react";
import { Sparkles, ArrowRight, Copy, Check, Zap } from "lucide-react";
import { SlashInsightOutput } from "../../types";
import { CleanInsightDocumentViewer } from "./insight/CleanInsightDocumentViewer";
import { formatChapterInsightMarkdown } from "../../backend/services/chapterMarkdownFormatter";

export interface SlashInsightCardProps {
  insight: SlashInsightOutput;
  onGenerateInfographic: (topic: string, insight?: SlashInsightOutput) => void;
  isGeneratingPoster?: boolean;
}

export const SlashInsightCard: React.FC<SlashInsightCardProps> = ({
  insight,
  onGenerateInfographic,
  isGeneratingPoster = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [showFull, setShowFull] = useState(false);

  const {
    topic,
    subject,
    grade,
    chapter,
    markdown,
  } = insight;

  const displayTitle = chapter || topic || "Chapter Core Concepts";
  const activeMarkdown = markdown || formatChapterInsightMarkdown(insight);

  const handleCopyNotes = () => {
    navigator.clipboard.writeText(activeMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-sm text-left space-y-3.5 my-2 select-none max-w-full overflow-hidden animate-fade-in font-sans">
      {/* 1. Sleek Top Metadata & Actions Bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#796AEF] bg-indigo-50/90 px-2.5 py-0.5 rounded-full border border-indigo-100">
            <Zap className="w-3 h-3 text-[#796AEF]" />
            <span>Chapter Insights</span>
          </span>
          <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
            {subject} • {grade}
          </span>
        </div>

        {/* Copy Complete Notes Button */}
        <button
          type="button"
          onClick={handleCopyNotes}
          className="p-1 px-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95 shadow-2xs shrink-0"
          title="Copy clean notes to clipboard"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
          <span>{copied ? "Copied!" : "Copy Notes"}</span>
        </button>
      </div>

      {/* 2. Clean Document Reading Canvas (ChatGPT & Gemini Style) */}
      <div className="pt-1">
        <CleanInsightDocumentViewer
          markdown={activeMarkdown}
          isCardPreview={!showFull}
        />
      </div>

      {/* Toggle View Full / Read Less */}
      {!showFull && (
        <button
          type="button"
          onClick={() => setShowFull(true)}
          className="w-full py-2 rounded-xl text-center text-xs font-bold text-[#796AEF] bg-indigo-50/70 hover:bg-indigo-100 border border-indigo-100/80 transition-all cursor-pointer"
        >
          📖 Read Full Insight Document
        </button>
      )}

      {/* 3. Primary Action: Generate One-Page Infographic Poster */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => onGenerateInfographic(topic, insight)}
          disabled={isGeneratingPoster}
          className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#796AEF] hover:bg-indigo-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{isGeneratingPoster ? "Synthesizing 1-Page Poster..." : "🎨 Generate One-Page Infographic Poster"}</span>
          <ArrowRight className="w-4 h-4 ml-1" />
        </button>
        <p className="text-[10px] text-slate-400 text-center mt-1.5 font-medium">
          Renders publication cheat-sheet with diagrams based on these extracted concepts
        </p>
      </div>
    </div>
  );
};

export default SlashInsightCard;
