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

  const activeFocusClasses = isCurrent
    ? isNotebook
      ? "border-l-[3px] border-blue-600/90 pl-3 sm:pl-4 bg-blue-50/20 rounded-r-xl"
      : isLightBg
      ? "border-l-[3px] border-[#796AEF]/90 pl-3 sm:pl-4 bg-indigo-50/20 rounded-r-xl"
      : "border-l-[3px] border-emerald-400/90 pl-3 sm:pl-4 bg-emerald-950/15 rounded-r-xl"
    : "border-l-[3px] border-transparent pl-3 sm:pl-4 py-0.5 opacity-100";

  return (
    <div
      ref={isCurrent && activeBlockRef ? activeBlockRef : undefined}
      id={isCurrent ? "active-chalkboard-topic-block" : `past-topic-block-${idx}`}
      className={`w-full transition-all duration-300 relative select-text ${
        idx > 0 ? "mt-6 sm:mt-7" : ""
      } ${activeFocusClasses}`}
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
          <div className={`py-3 px-3.5 rounded-xl text-left flex items-center gap-2.5 transition-all ${
            isNotebook
              ? "bg-[#faf6ee] border border-amber-900/10 text-[#1e3a8a]"
              : isLightBg
              ? "bg-slate-50 border border-slate-200/80 text-slate-700"
              : "bg-emerald-950/30 border border-emerald-500/20 text-emerald-200"
          }`}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="text-xs font-mono tracking-wide font-medium">
              {isExplainerDocumentMode(activeDocumentMode)
                ? "Writing live chapter notes & formulas on chalkboard..."
                : "Sketching live concept notes on chalkboard..."}
            </span>
          </div>
        ) : (
          <p className="text-zinc-400/60 font-mono text-[11px] uppercase tracking-wider italic py-2 select-none">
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
