import React, { useState } from "react";
import { Sparkles, ArrowRight, Zap } from "lucide-react";
import { StudentDetailsSummary, SubjectChapterItem } from "./syllabusDeskTypes";
import { ChapterSourceItem } from "../../../types";
import { useVisualCheatSheet } from "../../../hooks/useVisualCheatSheet";
import { useSlashCommand } from "../../../hooks/useSlashCommand";
import { CheatSheetProgressCard } from "./CheatSheetProgressCard";
import { ChapterInsightsCard } from "./ChapterInsightsCard";
import { ChapterInsightPageView } from "../../chat/insight/ChapterInsightPageView";
import { NotebookLMSourceTray } from "./NotebookLMSourceTray";
import { VisualCheatSheetFullScreenModal } from "./VisualCheatSheetFullScreenModal";
import { useTopicAutoDetect, isCameraOrJunkFilename } from "./useTopicAutoDetect";

export interface VisualCheatSheetDeckProps {
  studentDetails?: StudentDetailsSummary;
  subject?: string;
  chapters?: SubjectChapterItem[];
  initialTopic?: string;
  activeDocument?: any;
  onOpenInfographic?: (topic: string, rawText?: string, options?: any) => void;
  onClose?: () => void;
  isFullScreen?: boolean;
  addToast?: (msg: string, type?: "success" | "error" | "info") => void;
}

export const VisualCheatSheetDeck: React.FC<VisualCheatSheetDeckProps> = ({
  studentDetails, subject = "Science", chapters = [], initialTopic = "",
  onOpenInfographic, onClose, isFullScreen = true, addToast,
}) => {
  // 1. Initial State: Always start fresh with no pre-loaded past document
  const {
    customTopic,
    setCustomTopic,
    isDetectingTopic,
    autoDetectTopicFromSources,
  } = useTopicAutoDetect(subject, initialTopic);

  const [sources, setSources] = useState<ChapterSourceItem[]>([]);
  const [activeMode, setActiveMode] = useState<"infographic" | "insight">("infographic");

  const {
    isGenerating,
    distillationStep,
    activeInfographic,
    chapterInsights,
  } = useVisualCheatSheet();

  const {
    isProcessing: isProcessingSlash,
    currentInsight,
    executeCommand: executeSlash,
    clearInsight,
  } = useSlashCommand({
    subject,
    grade: studentDetails?.grade,
    sources,
    onOpenInfographic,
    addToast,
  });

  // 2. Auto-detect real academic Chapter or Topic Name from uploaded files (not raw camera filename)
  const handleAddSources = (newSources: ChapterSourceItem[]) => {
    setSources((prev) => [...prev, ...newSources]);
    autoDetectTopicFromSources(newSources);
  };

  const handleRemoveSource = (id: string) => {
    setSources((prev) => prev.filter((s) => s.id !== id));
  };

  const handleClearAllSources = () => {
    setSources([]);
    setCustomTopic("");
  };

  // 3. Two Buttons Logic: Infographic (1-Click direct generation) & Insight
  const handleTriggerSynthesis = () => {
    let finalTopic = customTopic.trim();
    if (!finalTopic && sources.length > 0) {
      const srcName = sources[0].name;
      finalTopic = isCameraOrJunkFilename(srcName)
        ? `${subject} Chapter Concept`
        : srcName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ").trim();
    }

    if (!finalTopic && sources.length === 0) {
      addToast?.("Please upload files or enter a topic name", "info");
      return;
    }

    if (activeMode === "insight" || finalTopic.toLowerCase().startsWith("/insight")) {
      executeSlash(finalTopic, { command: "insight", topic: finalTopic, sources });
      return;
    }

    // Default "infographic" mode runs Direct 1-Click visual cheat sheet synthesis
    onOpenInfographic?.(finalTopic, undefined, {
      sources: sources.length > 0 ? sources : undefined,
    });

    if (isFullScreen && onClose) {
      onClose();
    }
  };

  const studioCard = (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-xs text-left space-y-4 select-none">
      {/* Clean Minimal Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-xl bg-indigo-50 text-[#796AEF] border border-indigo-100 shrink-0">
            <Zap className="w-4 h-4 fill-current" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900 tracking-tight">
              Visual Cheat Sheet
            </h3>
            <p className="text-[11px] text-slate-400">
              Upload files or enter a topic to distill into 1 page
            </p>
          </div>
        </div>
        {sources.length > 0 && (
          <span className="text-[10px] font-bold text-[#796AEF] bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">
            {sources.length} {sources.length === 1 ? "file" : "files"}
          </span>
        )}
      </div>

      {/* AI Extracted Chapter Insights (if exists) */}
      {chapterInsights && (
        <ChapterInsightsCard
          insights={chapterInsights}
          infographicData={activeInfographic}
          onOpenInfographic={onOpenInfographic}
        />
      )}

      {/* Active Poster Re-open Banner */}
      {!chapterInsights && activeInfographic && !isGenerating && (
        <div className="p-3 bg-emerald-50 border border-emerald-200/90 rounded-2xl flex items-center justify-between gap-2 text-xs animate-fade-in shadow-2xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</span>
            <span className="font-bold text-emerald-950 truncate block text-xs">{activeInfographic.mainTitle || "Generated Visual Cheat Sheet"}</span>
          </div>
          <button
            type="button"
            onClick={() => onOpenInfographic?.(activeInfographic.mainTitle || "", undefined, { infographicData: activeInfographic })}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0 cursor-pointer transition-all active:scale-95 shadow-2xs"
          >
            View
          </button>
        </div>
      )}

      {/* Generation Progress */}
      {isGenerating && (
        <CheatSheetProgressCard
          step={distillationStep}
          topic={customTopic || sources[0]?.name || "Consolidated Sources"}
        />
      )}

      {/* Unified All-in-One Upload Area (PDF, Images, Notes) */}
      <NotebookLMSourceTray
        sources={sources}
        onAddSources={handleAddSources}
        onRemoveSource={handleRemoveSource}
        onClearAllSources={handleClearAllSources}
        onToast={addToast}
        isGenerating={isGenerating}
      />

      {/* Mode Selector Chips: 2 buttons only: Infographic & Insight */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-bold">
        {[
          { id: "infographic", label: "🎨 Infographic" },
          { id: "insight", label: "💡 Insight" },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { setActiveMode(m.id as any); clearInsight(); }}
            className={`flex-1 py-2 px-3 rounded-lg transition-all text-center cursor-pointer ${
              activeMode === m.id ? "bg-white text-[#796AEF] shadow-2xs font-extrabold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Streamlined Topic Input */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-700 flex items-center justify-between">
          <span>{activeMode === "insight" ? "Topic or /insight prompt" : "Topic or Chapter"}</span>
          <span className="text-[10px] font-normal text-slate-400">
            {isDetectingTopic
              ? "Scanning chapter title... 🔍"
              : sources.length > 0
              ? "Auto-detected from document"
              : "Manual or auto-detected"}
          </span>
        </label>
        <div className="flex items-center gap-2 relative">
          <input
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            disabled={isGenerating || isProcessingSlash || isDetectingTopic}
            placeholder={
              isDetectingTopic
                ? "Auto-detecting Chapter Name from document... 🔍"
                : activeMode === "insight"
                ? "e.g. /insight Force & Pressure or IUPAC"
                : sources.length > 0
                ? "e.g. Chemical Reactions, Acids & Bases..."
                : "e.g. Newton's Laws, Optics, Periodic Table..."
            }
            className="flex-1 min-h-[44px] px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 focus:border-[#796AEF] transition-all"
          />
          {isDetectingTopic && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-[10px] text-[#796AEF] font-bold bg-white px-2 py-0.5 rounded-md shadow-2xs border border-indigo-100">
              <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF] animate-ping" />
              <span>Detecting...</span>
            </div>
          )}
        </div>
      </div>

      {/* Primary Action Button */}
      <button
        type="button"
        disabled={isGenerating || isProcessingSlash || isDetectingTopic || (!customTopic.trim() && sources.length === 0)}
        onClick={handleTriggerSynthesis}
        className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#796AEF] hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-amber-300" />
        <span>
          {isProcessingSlash
            ? "Distilling Insight Concepts..."
            : activeMode === "insight"
            ? "Extract Chapter Insights"
            : sources.length > 0
            ? `Generate Visual Infographic (${sources.length} ${sources.length === 1 ? "source" : "sources"})`
            : "Generate Visual Infographic"}
        </span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );

  // 1. Dedicated Fresh Page for Generated Insight
  if (currentInsight) {
    const insightPageView = (
      <ChapterInsightPageView
        insight={currentInsight}
        onBack={() => clearInsight()}
        onClose={onClose}
        onGenerateInfographic={(targetTopic, generatedInsight) => {
          onOpenInfographic?.(targetTopic, undefined, {
            sources: sources.length > 0 ? sources : undefined,
            insight: generatedInsight || currentInsight,
          });
          if (isFullScreen && onClose) onClose();
        }}
        isGeneratingPoster={isGenerating}
      />
    );

    if (isFullScreen && onClose) {
      return (
        <VisualCheatSheetFullScreenModal isOpen onClose={onClose} subject={subject} studentDetails={studentDetails} hideDefaultHeader noPadding>
          {insightPageView}
        </VisualCheatSheetFullScreenModal>
      );
    }
    return insightPageView;
  }

  // 2. Full-Screen Dedicated Page Mode for Input/Upload Deck
  if (isFullScreen && onClose) {
    return (
      <VisualCheatSheetFullScreenModal
        isOpen={true}
        onClose={onClose}
        subject={subject}
        studentDetails={studentDetails}
      >
        {studioCard}
      </VisualCheatSheetFullScreenModal>
    );
  }

  return studioCard;
};
