/**
 * MagicStudioViewer.tsx
 * Orchestrates the specialized visual renderers for the active preset result.
 * Supports 1-tap PNG export & quick copy to clipboard.
 * Strict < 300 LOC cap and brand design system (#796AEF).
 */
import React, { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { MagicStudioResult } from "../../types/magicStudio";
import { StickyNotesCard } from "./renderers/StickyNotesCard";
import { ToppersNotesCard } from "./renderers/ToppersNotesCard";
import { BoardAnswerCard } from "./renderers/BoardAnswerCard";
import { TrapAlertCard } from "./renderers/TrapAlertCard";
import { MnemonicCard } from "./renderers/MnemonicCard";
import { FormulaDeckCard } from "./renderers/FormulaDeckCard";
import { CompareTableCard } from "./renderers/CompareTableCard";
import { TimelineCard } from "./renderers/TimelineCard";
import { TopQuestionsCard } from "./renderers/TopQuestionsCard";
import { BulletSummaryCard } from "./renderers/BulletSummaryCard";
import { GeneralPresetCard } from "./renderers/GeneralPresetCard";

interface MagicStudioViewerProps {
  result: MagicStudioResult;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
}

export const MagicStudioViewer: React.FC<MagicStudioViewerProps> = ({ result, addToast }) => {
  const exportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleCopy = () => {
    const textToCopy = `${result.topicTitle}\n${result.subtitle}\n\n${result.markdownContent}`;
    navigator.clipboard.writeText(textToCopy);
    addToast?.("📋 Copied study content to clipboard!", "success");
  };

  const handleDownloadPng = async () => {
    if (!exportRef.current) return;
    setIsExporting(true);
    addToast?.("📸 Rendering HD study card...", "info");

    try {
      const dataUrl = await toPng(exportRef.current, {
        pixelRatio: 2,
        backgroundColor: "#ffffff",
        cacheBust: true,
        skipFonts: true,
        filter: (domNode) => {
          if (domNode instanceof HTMLElement) {
            if (domNode.tagName === "BUTTON" || domNode.classList?.contains("no-export")) {
              return false;
            }
          }
          return true;
        }
      });
      const link = document.createElement("a");
      const safeTitle = (result.topicTitle || "Study_Card").replace(/[^a-zA-Z0-9]/g, "_");
      link.download = `${safeTitle}_${result.presetId}.png`;
      link.href = dataUrl;
      link.click();
      addToast?.("⬇️ Downloaded study card image!", "success");
    } catch (err) {
      console.error("[MagicStudioViewer] PNG export error:", err);
      addToast?.("Failed to download image", "error");
    } finally {
      setIsExporting(false);
    }
  };

  const renderContent = () => {
    switch (result.presetId) {
      case "sticky":
        return (
          <StickyNotesCard
            notes={result.structuredData?.stickyNotes}
            fallbackText={result.markdownContent}
          />
        );
      case "topper":
        return (
          <ToppersNotesCard
            title={result.topicTitle}
            subtitle={result.subtitle}
            markdownContent={result.markdownContent}
          />
        );
      case "board5marker":
        return (
          <BoardAnswerCard
            topicTitle={result.topicTitle}
            steps={result.structuredData?.boardSteps}
            fallbackMarkdown={result.markdownContent}
          />
        );
      case "trap":
        return (
          <TrapAlertCard
            traps={result.structuredData?.traps}
            fallbackMarkdown={result.markdownContent}
          />
        );
      case "mnemonic":
        return (
          <MnemonicCard
            mnemonic={result.structuredData?.mnemonic}
            fallbackMarkdown={result.markdownContent}
          />
        );
      case "formula":
        return (
          <FormulaDeckCard
            formulas={result.structuredData?.formulas}
            fallbackMarkdown={result.markdownContent}
          />
        );
      case "compare":
        return (
          <CompareTableCard
            data={result.structuredData?.compareTable}
            fallbackMarkdown={result.markdownContent}
          />
        );
      case "timeline":
        return (
          <TimelineCard
            timeline={result.structuredData?.timeline}
            fallbackMarkdown={result.markdownContent}
          />
        );
      case "questions":
        return (
          <TopQuestionsCard
            questions={result.structuredData?.questions}
            fallbackMarkdown={result.markdownContent}
          />
        );
      case "bullets":
        return (
          <BulletSummaryCard
            bullets={result.structuredData?.bullets}
            fallbackMarkdown={result.markdownContent}
          />
        );
      default:
        return <GeneralPresetCard result={result} />;
    }
  };

  return (
    <div className="w-full space-y-3 pt-2">
      {/* Printable / Downloadable Canvas Area */}
      <div ref={exportRef} className="p-1 bg-white rounded-2xl">
        {/* Card Header */}
        <div className="pb-3 border-b border-slate-100 flex items-center justify-between text-left">
          <div>
            <h4 className="text-sm font-bold text-slate-900 tracking-tight">
              {result.topicTitle}
            </h4>
            <p className="text-[11px] text-slate-500 font-medium">
              {result.subtitle}
            </p>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
            {new Date(result.generatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        {/* Dynamic Card Output */}
        <div className="pt-3">
          {renderContent()}
        </div>
      </div>

      {/* Action Footer Toolbar */}
      <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-100">
        <button
          type="button"
          onClick={handleCopy}
          className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95"
        >
          <span>📋</span>
          <span>Copy</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={isExporting}
          className="py-2 px-3.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border border-indigo-200 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95 disabled:opacity-60"
        >
          <span>{isExporting ? "⏳" : "⬇️"}</span>
          <span>{isExporting ? "Saving..." : "Save Image"}</span>
        </button>
      </div>
    </div>
  );
};

export default MagicStudioViewer;
