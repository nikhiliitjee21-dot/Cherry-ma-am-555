/**
 * ChalkboardTopicBlock.tsx
 * Ultra-clean topic block with chalk typewriter and vector blackboard rendering.
 *
 * Strict < 100 LOC, 100% modular.
 */
import React from "react";
import { ChalkboardTopicBlockProps } from "./boardTypes";
import { ChalkTypewriter } from "../ChalkTypewriter";
import { filterBoardContentByPhase } from "../../utils/boardFilter";
import { isExplainerDocumentMode } from "../../utils/documentModeUtils";

const ChalkboardTopicBlockComponent: React.FC<ChalkboardTopicBlockProps> = ({
  idx,
  isCurrent,
  blockContent,
  teachingPhase,
  state,
  cherryVolume,
  latestSpeech,
  isPaused,
  speechSpeed,
  activeBlockRef,
  isLightBg,
  isNotebook,
  activeDocumentMode,
  choreographyStyle = "write_then_read",
  getAudioClock,
}) => {
  const filteredContent = filterBoardContentByPhase(blockContent, teachingPhase, isCurrent, true);

  return (
    <div
      ref={isCurrent && activeBlockRef ? activeBlockRef : undefined}
      id={isCurrent ? "active-chalkboard-topic-block" : `past-topic-block-${idx}`}
      className={`w-full transition-all duration-300 relative select-text ${
        idx > 0 ? "mt-6 sm:mt-7" : ""
      } ${
        !isCurrent ? "opacity-60 hover:opacity-90 py-1" : ""
      }`}
    >
      <div className={`chalk-font leading-relaxed tracking-wide text-sm md:text-base w-full ${
        isNotebook ? "text-[#1e3a8a]" : isLightBg ? "text-[#1E293B]" : "text-zinc-100"
      }`}>
        {filteredContent ? (
          <ChalkTypewriter
            text={filteredContent}
            state={state}
            cherryVolume={cherryVolume}
            latestSpeech={latestSpeech}
            isAcademicNotes={!isCurrent}
            isPaused={isPaused}
            teachingPhase={teachingPhase}
            speechSpeed={speechSpeed}
            isExplainer={choreographyStyle !== "simultaneous_chalk_and_talk"}
            choreographyStyle={choreographyStyle}
            getAudioClock={getAudioClock}
          />
        ) : isCurrent ? (
          <div className={`py-6 px-4 rounded-xl text-center space-y-2.5 ${
            isNotebook
              ? "bg-[#faf6ee] border border-amber-900/15 text-[#1e3a8a]"
              : isLightBg
              ? "bg-slate-50 border border-slate-200 text-slate-800"
              : "bg-black/30 border border-white/15 text-zinc-200"
          }`}>
            <span className={`text-[11.5px] font-mono uppercase font-bold tracking-wider ${
              isNotebook ? "text-amber-800" : isLightBg ? "text-amber-700" : "text-amber-300"
            }`}>
              {isExplainerDocumentMode(activeDocumentMode)
                ? "🎒 STUDY CHAPTER LAUNCHPAD"
                : "⚡ PHASE 1: PREDICTION POLL ACTIVE"}
            </span>
            <p className={`text-[13.5px] font-sans ${
              isNotebook ? "text-[#1e3a8a]/85" : isLightBg ? "text-slate-600" : "text-zinc-300"
            }`}>
              {isExplainerDocumentMode(activeDocumentMode)
                ? "Cherry Ma'am is preparing your chapter notes, formulas & live chalk breakdown..."
                : "Cherry Ma'am is drawing live chalk schematics & writing mystery questions on this board..."}
            </p>
          </div>
        ) : (
          <p className="text-zinc-400/60 font-mono text-[11px] uppercase tracking-wider italic py-3 select-none">
            No notes written on this past topic.
          </p>
        )}
      </div>
    </div>
  );
};

export const ChalkboardTopicBlock = React.memo(ChalkboardTopicBlockComponent, (prevProps, nextProps) => {
  if (prevProps.idx !== nextProps.idx) return false;
  if (prevProps.isCurrent !== nextProps.isCurrent) return false;
  if (prevProps.blockContent !== nextProps.blockContent) return false;
  if (prevProps.isLightBg !== nextProps.isLightBg) return false;
  if (prevProps.activeDocumentMode !== nextProps.activeDocumentMode) return false;

  // Past topic blocks are static and do NOT need to re-render for live speech/volume streams
  if (!nextProps.isCurrent) return true;

  if (prevProps.teachingPhase !== nextProps.teachingPhase) return false;
  if (prevProps.isPaused !== nextProps.isPaused) return false;
  if (prevProps.speechSpeed !== nextProps.speechSpeed) return false;
  if (prevProps.state !== nextProps.state) return false;
  if (prevProps.latestSpeech !== nextProps.latestSpeech) return false;
  if (prevProps.choreographyStyle !== nextProps.choreographyStyle) return false;

  return true;
});

export default ChalkboardTopicBlock;
