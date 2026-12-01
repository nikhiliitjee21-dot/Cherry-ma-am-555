/**
 * PreClassClassroomHub.tsx
 * Pre-class classroom hub with motivational thoughts, quick start prompts, focus audio and subject overview.
 * Modular orchestrator delegating to PreClassHeader & MotivationalThoughtCard.
 * Strict < 300 LOC.
 */

import React, { useState } from "react";
import { MOTIVATIONAL_THOUGHTS_DATA } from "./hub/motivationalThoughtsData";
import { cleanTopicHeader } from "../../utils/boardFilter";
import { useLanguage } from "../../context/LanguageContext";
import { PreClassHeader } from "./hub/PreClassHeader";
import { MotivationalThoughtCard } from "./hub/MotivationalThoughtCard";
import { PreClassTopicBanner } from "./hub/PreClassTopicBanner";
import { getPreClassText } from "./hub/preClassLocalization";
import { localizeTopicTitle } from "./hub/topicLocalization";

interface PreClassClassroomHubProps {
  state: string;
  detectedSubject?: string;
  isSynthPlaying: boolean;
  toggleSynth: () => void;
  stopSynth: () => void;
  onWakeUp?: () => void;
  onOpenSyllabus?: () => void;
  onSelectPrompt?: (promptText: string) => void;
  isLightBg?: boolean;
  activeTopicTitle?: string;
  totalTopicsCount?: number;
  hasActiveDocument?: boolean;
  isOpenBoard?: boolean;
  activeDocumentMode?: string;
  onOpenPYQReports?: () => void;
}

export const PreClassClassroomHub: React.FC<PreClassClassroomHubProps> = ({
  state,
  detectedSubject,
  isSynthPlaying,
  toggleSynth,
  stopSynth,
  onWakeUp,
  onOpenSyllabus,
  onSelectPrompt,
  isLightBg = false,
  activeTopicTitle,
  totalTopicsCount = 0,
  hasActiveDocument = false,
  isOpenBoard = false,
  activeDocumentMode,
  onOpenPYQReports,
}) => {
  const { t: translate, language } = useLanguage();
  const preClassText = getPreClassText(language);

  const [thoughtIndex, setThoughtIndex] = useState<number>(() =>
    Math.floor(Math.random() * MOTIVATIONAL_THOUGHTS_DATA.length)
  );

  const currentThought =
    MOTIVATIONAL_THOUGHTS_DATA[thoughtIndex] || MOTIVATIONAL_THOUGHTS_DATA[0];

  const handleNextThought = (e: React.MouseEvent) => {
    e.stopPropagation();
    setThoughtIndex((prev) => (prev + 1) % MOTIVATIONAL_THOUGHTS_DATA.length);
  };

  const cleanedTopic =
    hasActiveDocument && activeTopicTitle
      ? localizeTopicTitle(activeTopicTitle, language, detectedSubject)
      : "";

  return (
    <div className="w-full max-w-5xl mx-auto py-6 px-4 text-left space-y-6 select-none pointer-events-auto animate-fade-in">
      {/* 1. Interactive Header */}
      <PreClassHeader
        detectedSubject={detectedSubject}
        isSynthPlaying={isSynthPlaying}
        toggleSynth={toggleSynth}
        isLightBg={isLightBg}
      />

      {/* 2. Target Topic Ready Banner (shown when syllabus uploaded or in Direct Study mode) */}
      <PreClassTopicBanner
        hasActiveDocument={hasActiveDocument}
        cleanedTopic={cleanedTopic}
        activeDocumentMode={activeDocumentMode}
        isOpenBoard={isOpenBoard}
        isLightBg={isLightBg}
        totalTopicsCount={totalTopicsCount}
        diagnosticReviewReadyText={preClassText.diagnosticReviewReady}
        partsLabelText={preClassText.partsLabel(totalTopicsCount)}
        syllabusChapterReadyText={translate("syllabusChapterReady") || "Syllabus Chapter Ready • Class Not Started"}
        directStudyTitleText={translate("directStudyTitle") || "Direct Study: Live Blackboard"}
        liveVoice1on1ClassText={translate("liveVoice1on1Class") || "Live Voice 1-on-1 Class with Cherry Ma'am"}
        detectedSubject={detectedSubject}
        onOpenPYQReports={onOpenPYQReports}
        onSelectPrompt={onSelectPrompt}
      />

      {/* 3. Daily Motivational Thought Card */}
      <MotivationalThoughtCard
        currentThought={currentThought}
        onNextThought={handleNextThought}
        detectedSubject={detectedSubject}
        onSelectPrompt={onSelectPrompt}
        isLightBg={isLightBg}
      />

      {/* 4. Class Launch CTA Station */}
      <div className="pt-2 flex flex-col items-center text-center space-y-4">
        {state === "disconnected" && onWakeUp ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stopSynth();
              onWakeUp();
            }}
            className="py-3.5 px-8 text-white font-black font-sans text-xs tracking-wider uppercase rounded-xl transition-all duration-300 hover:scale-[1.03] active:scale-97 cursor-pointer flex items-center justify-center gap-3 relative shadow-sm border border-[#796AEF] bg-[#796AEF] hover:bg-[#6858e0]"
          >
            <span className="relative flex h-3.5 w-3.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/70 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-white"></span>
            </span>
            <span className="font-black tracking-widest flex items-center gap-2">
              ▶ {activeDocumentMode === "mistake"
                ? "REVIEW MISTAKES WITH CHERRY"
                : activeDocumentMode === "pyq"
                ? "SOLVE 10-YEAR PYQ WITH CHERRY"
                : activeDocumentMode === "doubt"
                ? "SOLVE DOUBTS WITH CHERRY"
                : !hasActiveDocument
                ? "START 1-ON-1 CLASS"
                : (translate("startClass") || "START CLASS")}{" "}
              <span className="animate-[bounce_1s_infinite]">
                {activeDocumentMode === "mistake"
                  ? "🔍🎓"
                  : activeDocumentMode === "pyq"
                  ? "🏆🎓"
                  : activeDocumentMode === "doubt"
                  ? "💡🎓"
                  : "🎙️🎓"}
              </span>
            </span>
          </button>
        ) : (
          onOpenSyllabus && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenSyllabus();
              }}
              className={`w-full max-w-md py-3 px-5 border border-dashed rounded-xl text-[11px] font-sans tracking-wider uppercase font-black transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-xs ${
                isLightBg
                  ? "border-[#EFF1F5] bg-white hover:bg-[#F6F7FB] text-[#1E293B]"
                  : "border-white/20 bg-white/5 hover:bg-white/10 text-white"
              }`}
            >
              <span className="text-[#796AEF]">
                📚 {translate("uploadContent") || "Upload Course Syllabus or Lesson Plan"}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase bg-[#796AEF]/10 text-[#796AEF]">
                {translate("startClassBtn") || "Click Here"}
              </span>
            </button>
          )
        )}
      </div>
    </div>
  );
};
