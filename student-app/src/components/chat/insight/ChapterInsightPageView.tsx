import React, { useState } from "react";
import { ArrowLeft, Sparkles, ArrowRight, Copy, Check, X } from "lucide-react";
import { SlashInsightOutput } from "../../../types";
import { CleanInsightDocumentViewer } from "./CleanInsightDocumentViewer";
import { formatChapterInsightMarkdown } from "../../../backend/services/chapterMarkdownFormatter";

export interface ChapterInsightPageViewProps {
  insight: SlashInsightOutput;
  onBack: () => void;
  onClose?: () => void;
  onGenerateInfographic: (topic: string, insight?: SlashInsightOutput) => void;
  isGeneratingPoster?: boolean;
}

export const ChapterInsightPageView: React.FC<ChapterInsightPageViewProps> = ({
  insight,
  onBack,
  onClose,
  onGenerateInfographic,
  isGeneratingPoster = false,
}) => {
  const [copied, setCopied] = useState(false);

  const {
    topic,
    subject,
    grade,
    chapter,
    markdown,
  } = insight;

  const displayTitle = chapter || topic || "Chapter Core Concepts";

  // Ensure markdown is populated
  const activeMarkdown = markdown || formatChapterInsightMarkdown(insight);

  const handleCopyNotes = () => {
    navigator.clipboard.writeText(activeMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] text-slate-800 font-sans select-none animate-fade-in">
      {/* 1. Clean Native Mobile App Bar Header */}
      <header className="h-14 px-3 sm:px-4 bg-white border-b border-slate-200/80 flex items-center justify-between gap-2 shrink-0 z-10 shadow-2xs">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] -ml-1 px-2.5 py-1.5 rounded-xl hover:bg-slate-100 text-slate-700 hover:text-slate-900 flex items-center gap-1.5 text-xs font-bold transition-all active:scale-95 cursor-pointer"
          title="Return to input"
          aria-label="Back"
        >
          <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[10px] font-bold text-[#796AEF] bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full truncate">
            {subject} {grade ? `• ${grade}` : ""}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyNotes}
            className="min-h-[36px] px-2.5 py-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95 shadow-2xs"
            title="Copy clean notes to clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? "Copied!" : "Copy Notes"}</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* 2. Scrollable Clean Document Canvas (ChatGPT & Gemini style) */}
      <main className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-4 max-w-lg mx-auto w-full">
        {/* Clean Document Reader */}
        <CleanInsightDocumentViewer markdown={activeMarkdown} />

        {/* 3. Primary CTA: Generate One-Page Infographic Poster */}
        <div className="pt-2 pb-6">
          <button
            type="button"
            onClick={() => onGenerateInfographic(topic, insight)}
            disabled={isGeneratingPoster}
            className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-[#796AEF] hover:bg-indigo-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{isGeneratingPoster ? "Synthesizing 1-Page Poster..." : "🎨 Generate One-Page Infographic Poster"}</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
          <p className="text-[10.5px] text-slate-400 text-center mt-1.5 font-medium">
            Renders publication cheat-sheet with diagrams based on these extracted concepts
          </p>
        </div>
      </main>
    </div>
  );
};

export default ChapterInsightPageView;
