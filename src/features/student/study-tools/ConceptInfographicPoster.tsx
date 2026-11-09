import React from "react";
import { createPortal } from "react-dom";
import { Atom, BookOpen, Activity, Target, Sparkles } from "lucide-react";
import { ConceptInfographicData } from "../../../types";
import { UniversalMultiBlockPoster } from "./UniversalMultiBlockPoster";
import { renderKatexNode, renderKatex, renderTextWithKatex } from "../../../components/infographic/katexUtils";
import { usePosterData } from "../../../components/infographic/usePosterData";
import { usePosterActions } from "../../../components/infographic/usePosterActions";
import { usePosterAudioOverview } from "../../../components/infographic/usePosterAudioOverview";
import { PosterHeaderToolbar } from "../../../components/infographic/PosterHeaderToolbar";
import { FloatingPosterActionBar } from "../../../components/infographic/FloatingPosterActionBar";
import { DownloadPreviewModal } from "../../../components/infographic/DownloadPreviewModal";
import { AudioPodcastPlayerModal } from "./AudioPodcastPlayerModal";
import { LegacyFallbackPosterLayout } from "./LegacyFallbackPosterLayout";
import { TenBlockInfographicPosterSheet } from "../../../components/infographic/ten-block";
import { UniversalInfographicCanvas } from "../../../components/infographic/modular/UniversalInfographicCanvas";
import { UniversalBentoPosterSheet } from "../../../components/infographic/modular/UniversalBentoPosterSheet";
import { PosterVisualModal } from "../../../components/infographic/modular/sheets/PosterVisualModal";
import { InfographicTouchControls } from "../../../components/infographic/modular/InfographicTouchControls";
import { dispatchUniversalPosterSynthesis } from "../../../backend/services/domainSynthesizers/universalPosterDispatcher";
import { ConceptInfographicPosterProps } from "./types";

export type { ConceptInfographicPosterProps };

export const ConceptInfographicPoster: React.FC<ConceptInfographicPosterProps> = ({
  data,
  onRegenerate,
  onClose,
  onStartLecture,
}) => {
  const posterData = usePosterData(data);
  const actions = usePosterActions({ data, posterData });
  const [displayMode, setDisplayMode] = React.useState<"a4_sheet" | "mobile_cards">(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return "mobile_cards";
    }
    return "a4_sheet";
  });
  const [zoomedVisualUrl, setZoomedVisualUrl] = React.useState<string | null>(null);

  const audioOverview = usePosterAudioOverview({
    topic: posterData.cleanMainTitle,
    subject: posterData.cleanSubject,
    grade: posterData.cleanGrade,
    showToast: actions.showToast,
  });

  const activeUnifiedPoster = React.useMemo(() => {
    if (data.unifiedPoster) return data.unifiedPoster;
    return dispatchUniversalPosterSynthesis(
      data.chapterInsights || {
        chapterTitle: posterData.cleanMainTitle,
        subject: posterData.cleanSubject,
        grade: posterData.cleanGrade,
        summary: posterData.cleanDefPill,
        coreConcepts: [posterData.cleanDefPill],
        keyFormulas: [
          { formulaLatex: posterData.cleanConceptFormula || "\\vec{F} = m \\cdot \\vec{a}", name: "Core Governing Law" },
          { formulaLatex: posterData.cleanSynthesisFormula || posterData.cleanMagnitudeFormula || "P = \\frac{F}{A}", name: "Derived Relation" }
        ],
        examTraps: posterData.examTrapsData.map((t) => ({ misconception: t.wrongConcept, correctConcept: t.correctConcept, trapAlert: t.examTip })),
        mnemonics: [{ acronym: posterData.mnemonicAcronym, explanation: posterData.mnemonicExplanation }],
        caseStudies: data.caseStudies || [],
        keyTakeaways: ["Master governing formulas", "Watch sign conventions", "Review SI units"],
      }
    );
  }, [data, posterData]);

  const handleFitScreen = () => {
    if (typeof window !== "undefined") {
      const availableWidth = window.innerWidth - 32;
      const targetZoom = Math.min(1.2, Math.max(0.35, availableWidth / 820));
      actions.setZoomLevel(targetZoom);
      actions.showToast(`Fit to Screen: ${Math.round(targetZoom * 100)}%`);
    }
  };

  const posterModalContent = (
    <div className="fixed inset-0 z-[9999999] w-screen w-full h-[100dvh] h-screen max-w-none max-h-none rounded-none shadow-none border-0 overflow-hidden flex flex-col bg-[#0C201A] text-slate-100 font-sans">
      {/* Toast Feedback Notification */}
      {actions.statusToast && (
        <div className="fixed top-16 right-5 z-[10000000] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-emerald-400 border border-emerald-500/40 shadow-2xl animate-fade-in text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{actions.statusToast}</span>
        </div>
      )}

      {/* Top App Bar with Controls */}
      <PosterHeaderToolbar
        cleanMainTitle={posterData.cleanMainTitle}
        cleanSubject={posterData.cleanSubject}
        cleanChapter={posterData.cleanChapter}
        cleanGrade={posterData.cleanGrade}
        zoomLevel={actions.zoomLevel}
        setZoomLevel={actions.setZoomLevel}
        onClose={onClose}
        onStartLecture={onStartLecture}
        onPlayAudioOverview={audioOverview.handlePlayAudioOverview}
        isGeneratingAudio={audioOverview.isGeneratingAudio}
        onCopyMarkdown={actions.handleCopyMarkdown}
        onCopyImage={actions.handleCopyImage}
        onSaveToBinder={actions.handleSaveToBinder}
        savedToBinder={actions.savedToBinder}
        isSavingBinder={actions.isSavingBinder}
        onPrint={actions.handlePrint}
        onExportPDF={actions.handleExportPDF}
        onRegenerate={onRegenerate}
        onExportPNG={actions.handleExportPNG}
        isExporting={actions.isExporting}
      />

      {/* Main Infographic Poster Canvas */}
      <div className="flex-1 overflow-auto p-3 sm:p-6 flex flex-col items-center justify-start bg-[#071312]">
        <div
          className={`transition-transform origin-top flex flex-col items-center justify-center shrink-0 my-auto sm:my-4 ${
            displayMode === "mobile_cards" ? "w-full max-w-lg" : ""
          }`}
          style={{ transform: displayMode === "mobile_cards" ? "none" : `scale(${actions.zoomLevel})` }}
        >
          {/* AI Generated Infographic Poster Container */}
          {activeUnifiedPoster ? (
              <UniversalInfographicCanvas
                data={activeUnifiedPoster}
                posterRef={actions.posterRef}
                renderKatex={renderKatexNode}
                zoomLevel={actions.zoomLevel}
                displayMode={displayMode}
                onToast={actions.showToast}
                onStartLecture={onStartLecture}
                onOpenZoom={setZoomedVisualUrl}
              />
            ) : (data.overviewSection || data.labOrPrepSection) ? (
              <UniversalBentoPosterSheet
                data={data}
                renderKatex={renderKatexNode}
                onStartLecture={onStartLecture}
                onPrint={actions.handlePrint}
                onClose={onClose}
                posterRef={actions.posterRef}
              />
            ) : posterData.tenBlockPoster ? (
              <TenBlockInfographicPosterSheet
                posterData={posterData.tenBlockPoster}
                mainTitle={posterData.cleanMainTitle}
                subject={posterData.cleanSubject}
                grade={posterData.cleanGrade}
                posterRef={actions.posterRef}
              />
            ) : (
              <div
                ref={actions.posterRef}
                data-poster-root="true"
                className="w-[820px] min-w-[820px] max-w-[820px] min-h-[1160px] bg-white text-slate-900 rounded-3xl border border-slate-200 shadow-2xl p-6 flex flex-col justify-between gap-3 relative overflow-hidden box-border"
                style={{ width: "820px", minHeight: "1160px", aspectRatio: "820 / 1160" }}
              >
                {/* 1. Header Badges Bar */}
                <div className="grid grid-cols-4 divide-x divide-slate-200 border-b border-slate-200 pb-2.5 text-[11px] font-bold tracking-wider text-slate-800 uppercase">
                  <div className="flex items-center justify-center gap-2 px-2 text-indigo-900">
                    <Atom className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="truncate">{posterData.cleanSubject}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 px-2 text-slate-900">
                    <BookOpen className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span className="truncate">{posterData.cleanGrade}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 px-2 text-slate-900">
                    <Activity className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span className="truncate">{posterData.cleanChapter}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 px-2 text-slate-900">
                    <Target className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                    <span className="truncate">{posterData.cleanTopicTag}</span>
                  </div>
                </div>

                {posterData.hasMultiBlockData ? (
                  <div className="flex flex-col gap-2.5">
                    <div className="w-full bg-[#0b2d52] text-white py-2 px-4 rounded-xl text-center shadow-xs">
                      <h1 className="text-xl sm:text-2xl font-black tracking-wide uppercase font-sans">
                        {posterData.cleanMainTitle.includes("KEY ASPECTS")
                          ? posterData.cleanMainTitle
                          : `${posterData.cleanMainTitle} - KEY ASPECTS SUMMARY`}
                      </h1>
                    </div>

                    <UniversalMultiBlockPoster
                      occurrenceCardData={posterData.occurrenceCardData}
                      formsCardData={posterData.formsCardData}
                      labPrepSectionData={posterData.labPrepSectionData}
                      manufactureSectionData={posterData.manufactureSectionData}
                      examTrapsData={posterData.examTrapsData}
                      renderTextWithKatex={renderTextWithKatex}
                      renderKatex={renderKatexNode}
                    />
                  </div>
                ) : (
                  <LegacyFallbackPosterLayout
                    data={data}
                    posterData={posterData}
                    copiedSection={actions.copiedSection}
                    onCopyFormula={actions.handleCopyFormula}
                  />
                )}
              </div>
            )
          }
        </div>

        {/* Floating Quick Download & Controls Bar */}
        {activeUnifiedPoster ? (
          <InfographicTouchControls
            displayMode={displayMode}
            setDisplayMode={setDisplayMode}
            zoomLevel={actions.zoomLevel}
            setZoomLevel={actions.setZoomLevel}
            onFitScreen={handleFitScreen}
            onExportPNG={actions.handleExportPNG}
            isExporting={actions.isExporting}
            onPlayAudioOverview={audioOverview.handlePlayAudioOverview}
            isGeneratingAudio={audioOverview.isGeneratingAudio}
          />
        ) : (
          <FloatingPosterActionBar
            onExportPNG={actions.handleExportPNG}
            onExportPDF={actions.handleExportPDF}
            onCopyImage={actions.handleCopyImage}
            onPrint={actions.handlePrint}
            isExporting={actions.isExporting}
          />
        )}
      </div>

      {/* Direct Save & Preview Modal */}
      <DownloadPreviewModal
        data={actions.downloadModalData}
        onClose={() => actions.setDownloadModalData(null)}
        onExportPDF={actions.handleExportPDF}
        onToast={actions.showToast}
      />

      {/* Audio Walkthrough Player Modal with Cherry & Aditi */}
      <AudioPodcastPlayerModal
        isOpen={audioOverview.isAudioModalOpen}
        onClose={audioOverview.closeAudioModal}
        podcast={audioOverview.activePodcast}
      />

      {/* Fullscreen 3D Scientific Apparatus Visual Inspector */}
      <PosterVisualModal
        isOpen={Boolean(zoomedVisualUrl)}
        imageUrl={zoomedVisualUrl}
        title={posterData.cleanMainTitle}
        onClose={() => setZoomedVisualUrl(null)}
      />
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(posterModalContent, document.body)
    : posterModalContent;
};

export default ConceptInfographicPoster;
