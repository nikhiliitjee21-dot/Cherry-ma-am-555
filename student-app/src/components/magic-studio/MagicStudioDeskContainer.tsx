/**
 * MagicStudioDeskContainer.tsx
 * Modular container for Magic Studio inside the Syllabus Desk view.
 * Integrates SourceImageTray & PresetSelectorBar with mobile-first ergonomics.
 * Adheres strictly to < 300 LOC cap and brand design system (#796AEF).
 */
import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { StudentDetailsSummary } from "../syllabus/desk/syllabusDeskTypes";
import { useMagicStudio } from "../../features/study/hooks/useMagicStudio";
import { MagicStudioHeroCard } from "./MagicStudioHeroCard";
import { MagicStudioBentoGrid } from "./MagicStudioBentoGrid";
import { SourceImageTray } from "./SourceImageTray";
import { PresetInfoPreviewCard } from "./PresetInfoPreviewCard";
import { MagicStudioViewer } from "./MagicStudioViewer";
import { MagicStudioComingSoonModal } from "./MagicStudioComingSoonModal";
import { DEFAULT_MAGIC_PRESETS } from "../../types/magicStudio";

interface MagicStudioDeskContainerProps {
  studentDetails?: StudentDetailsSummary;
  subject?: string;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
  onClose?: () => void;
}

export const MagicStudioDeskContainer: React.FC<MagicStudioDeskContainerProps> = ({
  studentDetails,
  subject = "Science",
  addToast,
  onClose
}) => {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const {
    images,
    addImageFile,
    removeImage,
    clearImages,
    activePreset,
    setActivePreset,
    isGenerating,
    error,
    resultsMap,
    activeResult,
    triggerTransform
  } = useMagicStudio({
    topicHint: studentDetails?.subject || subject,
    classGrade: studentDetails?.grade || "Class 10",
    subject,
    addToast
  });

  const activeMeta = DEFAULT_MAGIC_PRESETS.find((p) => p.id === activePreset) || DEFAULT_MAGIC_PRESETS[0];

  const handleSelectPreset = (presetId: typeof activePreset) => {
    setActivePreset(presetId);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-4 py-1 pb-24 sm:pb-20 animate-fade-in text-left select-none">
      {/* 1. Mode Selector Header Title & Grade Badge */}
      <div className="px-1 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-700 shadow-2xs flex items-center justify-center transition-all cursor-pointer active:scale-95 shrink-0"
              title="Back to Study Desk"
            >
              <ArrowLeft className="w-4 h-4 text-slate-700" />
            </button>
          )}
          <h3 className="text-base font-black text-slate-900 tracking-tight truncate">
            Choose Your Magic Mode
          </h3>
        </div>
        <span className="text-xs font-bold text-[#5540E8] bg-[#EEF0FE] border border-indigo-100/80 px-3 py-1 rounded-full shrink-0">
          {studentDetails?.grade || "Class 10"}
        </span>
      </div>

      {/* 2. VIP Hero Bento Card: Magic Studio Top Showcase */}
      <MagicStudioHeroCard
        presetCount={DEFAULT_MAGIC_PRESETS.length}
        onScanClick={() => setShowComingSoon(true)}
      />

      {/* 3. 2-Column Bento Grid: Core Transformations (My Hub / STEM Lab / Battle Arena Matched) */}
      <MagicStudioBentoGrid
        activePreset={activePreset}
        onSelectPreset={handleSelectPreset}
        resultsMap={resultsMap}
        isGenerating={isGenerating}
      />

      {/* 4. Multi-Page Photo Upload Tray */}
      <SourceImageTray
        images={images}
        onAddImageFile={addImageFile}
        onRemoveImage={removeImage}
        onClearAll={clearImages}
        disabled={isGenerating}
        onUploadClick={() => setShowComingSoon(true)}
      />

      {/* 3. Preset Info & Capabilities Card (shows description of clicked preset) */}
      {(!activeResult || isGenerating) && (
        <PresetInfoPreviewCard
          meta={activeMeta}
          hasUploadedFiles={images.length > 0}
          onTriggerUpload={() => setShowComingSoon(true)}
        />
      )}

      {/* 4. Action Trigger Button */}
      {images.length > 0 && (
        <div className="pt-0.5">
          <button
            type="button"
            onClick={() => triggerTransform(activePreset)}
            disabled={isGenerating}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#5540E8] hover:bg-[#4733D6] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <span className="animate-spin text-sm">⏳</span>
                <span>Generating {activeMeta.label}...</span>
              </>
            ) : activeResult ? (
              <>
                <span>✨</span>
                <span>{activeMeta.label} Ready! (Tap to Re-generate)</span>
              </>
            ) : (
              <>
                <span>{activeMeta.icon}</span>
                <span>Generate {activeMeta.label} ({activeMeta.badge})</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* 4. Active Preset Result Card */}
      {activeResult && !isGenerating && (
        <MagicStudioViewer result={activeResult} addToast={addToast} />
      )}

      {error && (
        <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-[11px] flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* 5. Coming Soon Modal triggered on Upload Page click */}
      <MagicStudioComingSoonModal
        isOpen={showComingSoon}
        onClose={() => setShowComingSoon(false)}
      />
    </div>
  );
};

export default MagicStudioDeskContainer;
