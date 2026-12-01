/**
 * ClassroomBoard.tsx
 * Thin orchestrator for the interactive digital blackboard & live classroom session
 * Domain: Student Classroom Feature
 */
import React, { useState, useEffect } from "react";
import { Sparkles, GraduationCap, BookOpen, Headphones } from "lucide-react";
import { ClassroomBoardProps, getDetectedSubject } from "../../../components/board/boardTypes";
import { ChalkboardTopicBlock } from "../../../components/board/ChalkboardTopicBlock";
import { TeachingPhaseTracker } from "../../../components/board/TeachingPhaseTracker";
import { BoardConnectingState } from "../../../components/board/BoardEmptyStates";
import { PreClassClassroomHub } from "../../../components/board/PreClassClassroomHub";
import { useAmbientSynth } from "../../../components/board/useAmbientSynth";
import { useChalkCanvas } from "../../../components/board/useChalkCanvas";
import { useBoardSyncAndScroll } from "../../../components/board/useBoardSyncAndScroll";
import { FullScreenBoardControls } from "./FullScreenBoardControls";
import { ChalkTypewriter } from "./ChalkTypewriter";
import { filterBoardContentByPhase } from "../../../utils/boardFilter";
import { useLanguage } from "../../../context/LanguageContext";
import { isExplainerDocumentMode } from "../../../utils/documentModeUtils";
import { BoardSurfacePattern } from "../../../components/board/BoardSurfacePattern";
import { BoardLedgeBar } from "../../../components/board/BoardLedgeBar";
import { StudentAcousticPulse } from "../../../components/board/StudentAcousticPulse";
import {
  getIsNotebook,
  getIsLightBg,
  getBoardContainerStyle,
  getBoardContainerClasses,
  getBoardInnerPaddingClasses,
} from "../../../components/board/boardThemeHelper";
import { UkelNotebookClassroomBoard } from "../../../components/board/UkelNotebookClassroomBoard";

export const ClassroomBoard: React.FC<ClassroomBoardProps> = ({
  latestSpeech, state, primaryColor, accentColor, onClearBoard, onSelectPrompt,
  overrideBlank = false, activeDocumentText, hasActiveDocument = false,
  studentAskedForWritingOrDrawing = false, isFullScreen = false,
  onToggleFullScreen = () => {}, cherryVolume = 0, userVolume = 0, onOpenSyllabus, onWakeUp,
  teachingPhase = "intro", customBoardContent, onSaveSnapshot, topics,
  activeTopicIndex = 0, topicBoardsContent = {}, onSyncBoardContent, detectedSubject,
  onCanvasRef, lessonTitle, isPaused = false, onTogglePause, speechSpeed,
  isOpenBoard = false, activeDocumentMode, onOpenPYQReports, onPrevTopic, onNextTopic,
  choreographyStyle = "write_then_read", onToggleChoreographyStyle,
  getAudioClock,
}) => {
  const { t: translate } = useLanguage();
  const isNotebook = getIsNotebook(primaryColor);
  const isLightBg = getIsLightBg(primaryColor);
  const containerStyle = getBoardContainerStyle(primaryColor, accentColor, isLightBg, isNotebook);
  const containerClasses = getBoardContainerClasses(isFullScreen, isLightBg, isNotebook);

  // Exit full-screen floating button controls
  const [showExitButton, setShowExitButton] = useState<boolean>(true);

  useEffect(() => {
    if (!isFullScreen) return;
    setShowExitButton(true);
    const timer = setTimeout(() => setShowExitButton(false), 3500);
    return () => clearTimeout(timer);
  }, [isFullScreen]);

  // Whiteboard engine directly driven by active theme (Unified Architecture):
  // "notebook" theme -> 'ukel_notebook' (lined paper with live handwriting)
  // "emerald" theme  -> 'chalk' (classic green chalkboard)
  const activeBoardEngine: "chalk" | "ukel_notebook" = isNotebook ? "ukel_notebook" : "chalk";

  const handleSlateClick = () => {
    if (isFullScreen) setShowExitButton(true);
  };

  // Focus ambient synthesizer
  const { isSynthPlaying, stopSynth, toggleSynth } = useAmbientSynth();

  // Blackboard content sync & scroll management
  const isExplainerSession = activeDocumentMode !== "open_board" && (hasActiveDocument || !!activeDocumentText);
  const currentTopicChunk = topics && topics.length > activeTopicIndex ? topics[activeTopicIndex] : undefined;

  const {
    activeBoardContent,
    boardSliceRef,
    activeBlockRef,
    handleScroll,
    handleUserInteraction
  } = useBoardSyncAndScroll({
    latestSpeech,
    state,
    teachingPhase,
    customBoardContent,
    activeTopicIndex,
    onSyncBoardContent,
    primaryColor,
    onClearBoard,
    isExplainer: isExplainerSession,
    hasActiveDocument,
    activeTopicChunkContent: currentTopicChunk,
    detectedSubject,
    activeDocumentMode,
  });

  const defaultOpenBoardContent = `# 🎙️ Live 1-on-1 Socratic Blackboard\n\nWelcome to your direct interactive session with Cherry Ma'am!\n\n• **Microphone Active**: Ask any topic, formula derivation, or numerical problem via your mic.\n• **Digital Chalkboard**: Steps and formulas will appear right here as we discuss!`;
  const effectiveBoardContent = (isOpenBoard && state !== "disconnected" && (!activeBoardContent || activeBoardContent.trim() === ""))
    ? defaultOpenBoardContent
    : activeBoardContent;

  // Canvas drawing hooks
  useChalkCanvas({
    primaryColor,
    isLightBg,
    state,
    onCanvasRef
  });

  const [hasCompletedSession, setHasCompletedSession] = useState<boolean>(false);

  useEffect(() => {
    const isCompletedNow =
      (teachingPhase || "").toLowerCase() === "complete" ||
      (teachingPhase || "").toLowerCase() === "completed" ||
      (teachingPhase || "").toLowerCase() === "graduation";
    if (isCompletedNow) {
      setHasCompletedSession(true);
    }
  }, [teachingPhase]);

  // When state transitions back to connecting, reset hasCompletedSession for new session
  useEffect(() => {
    if (state === "connecting") {
      setHasCompletedSession(false);
    }
  }, [state]);

  const isClassCompleted =
    hasCompletedSession ||
    (teachingPhase || "").toLowerCase() === "complete" ||
    (teachingPhase || "").toLowerCase() === "completed" ||
    (teachingPhase || "").toLowerCase() === "graduation";

  return (
    <div className="flex flex-col h-full w-full min-h-0 flex-1 select-none" id="classroom-whiteboard-main">
      {/* Active Teaching Flow Phase Progress Tracker */}
      <TeachingPhaseTracker teachingPhase={teachingPhase} />

      {/* Blackboard Content Area */}
      <div
        className={containerClasses}
        id="chalkboard-main-slate"
        style={containerStyle}
        onClick={handleSlateClick}
        onTouchStart={handleSlateClick}
      >
        {/* Surface Texture & Notebook Page Ruled Margin Pattern */}
        <BoardSurfacePattern isNotebook={isNotebook} isLightBg={isLightBg} />
        {/* Floating Full Screen Controls (Exit & Pause/Resume) */}
        {isFullScreen && (
          <FullScreenBoardControls
            showExitButton={showExitButton}
            isPaused={isPaused}
            onTogglePause={onTogglePause}
            onToggleFullScreen={onToggleFullScreen}
          />
        )}

        {/* State-Aware Routing: PreClass Hub when disconnected, Ukel Notebook when active */}
        {state !== "disconnected" && activeBoardEngine === "ukel_notebook" ? (
          <div className="w-full h-full flex-1 min-h-0 relative z-10 overflow-hidden">
            <UkelNotebookClassroomBoard
              initialContent={effectiveBoardContent}
              initialTitle={
                lessonTitle ||
                (topics && topics.length > activeTopicIndex ? topics[activeTopicIndex] : undefined)
              }
              isLiveSpeaking={state === "connected" && !isPaused}
              audioMode="native_session"
              cherryVolume={cherryVolume}
              getAudioClock={getAudioClock}
              onStudentInterrupt={() => onTogglePause?.()}
            />
          </div>
        ) : (
          /* Inner Scrollable Slate Sheet (Pre-Class Hub or Chalkboard) */
          <div
            ref={boardSliceRef}
          onScroll={handleScroll}
          onTouchStart={handleUserInteraction}
          onTouchMove={handleUserInteraction}
          onWheel={handleUserInteraction}
          className={`flex-1 overflow-y-auto ${getBoardInnerPaddingClasses(isNotebook)} flex flex-col items-center ${
            state === "disconnected" && !isClassCompleted
              ? "justify-start"
              : effectiveBoardContent || hasActiveDocument || activeDocumentText || (topics && topics.length > 0)
                ? "justify-start"
                : "justify-center"
          } select-text scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent w-full touch-pan-y`}
        >
          <div className="w-full max-w-4xl lg:max-w-5xl text-center space-y-4 z-10 relative pointer-events-auto">
            {state === "disconnected" && !isClassCompleted ? (
              <PreClassClassroomHub
                state={state}
                detectedSubject={detectedSubject}
                isSynthPlaying={isSynthPlaying}
                toggleSynth={toggleSynth}
                stopSynth={stopSynth}
                onWakeUp={onWakeUp}
                onOpenSyllabus={onOpenSyllabus}
                onSelectPrompt={onSelectPrompt}
                isLightBg={isLightBg}
                hasActiveDocument={hasActiveDocument}
                activeTopicTitle={
                  hasActiveDocument && topics && topics.length > activeTopicIndex
                    ? topics[activeTopicIndex]
                    : undefined
                }
                totalTopicsCount={hasActiveDocument && topics ? topics.length : 0}
                isOpenBoard={isOpenBoard}
                activeDocumentMode={activeDocumentMode}
                onOpenPYQReports={onOpenPYQReports}
              />
            ) : topics && topics.length > 0 && hasActiveDocument && !isOpenBoard ? (
              <div className="w-full text-left space-y-4 sm:space-y-5 py-1.5 animate-chalk-fade">
                {isClassCompleted && (
                  <div className="mb-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg shadow-emerald-950/20 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <h4 className="font-semibold text-emerald-200 text-sm sm:text-base flex items-center gap-1.5">
                          <span>Class Completed • 100% Chapter Mastery!</span>
                          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                        </h4>
                        <p className="text-xs text-emerald-400/80">
                          All chalkboard notes and lesson topics have been preserved for your review.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 flex-wrap">
                      <button
                        onClick={() => window.dispatchEvent(new CustomEvent("cherry_open_post_lesson_modal"))}
                        className="px-3.5 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 font-bold text-xs flex items-center gap-1.5 transition-all shadow hover:shadow-indigo-500/20 cursor-pointer"
                        title="Listen to 2-minute conversational audio summary"
                      >
                        <Headphones className="w-4 h-4 text-indigo-300" />
                        <span>2-Min Audio Recap</span>
                      </button>
                      {onOpenSyllabus && (
                        <button
                          onClick={onOpenSyllabus}
                          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow hover:shadow-emerald-500/30 shrink-0 cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Return to Syllabus</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
                {state === "connecting" && !effectiveBoardContent && !customBoardContent && (!topics || topics.length === 0) ? (
                  <BoardConnectingState isLightBg={isLightBg} />
                ) : (
                  <>
                    {state === "connecting" && (
                      <div className="flex items-center justify-center gap-2 py-1.5 px-3 bg-[#796AEF]/10 border border-[#796AEF]/20 rounded-xl text-[#796AEF] text-xs font-mono mb-2 animate-pulse mx-auto max-w-sm">
                        <span className="w-2 h-2 rounded-full bg-[#796AEF] animate-ping" />
                        <span>{translate("connecting") || "Reconnecting live voice stream... 🔄"}</span>
                      </div>
                    )}
                    {topics.slice(0, isClassCompleted ? topics.length : activeTopicIndex + 1).map((topicText, idx) => {
                      const isCurrent = idx === activeTopicIndex;
                      const isExplainerDoc = isExplainerDocumentMode(activeDocumentMode);
                      const fallbackContent = isExplainerDoc && topicText ? topicText : "";
                      const blockContent = isCurrent
                        ? (effectiveBoardContent || topicBoardsContent[idx] || fallbackContent)
                        : (topicBoardsContent[idx] || fallbackContent);

                      return (
                        <ChalkboardTopicBlock
                          key={`topic-block-${idx}`}
                          idx={idx}
                          isCurrent={isCurrent}
                          topicText={topicText}
                          detectedSubject={detectedSubject}
                          blockContent={blockContent}
                          accentColor={accentColor}
                          teachingPhase={teachingPhase || "intro"}
                          lessonTitle={lessonTitle}
                          customBoardContent={customBoardContent}
                          state={state}
                          cherryVolume={cherryVolume}
                          latestSpeech={latestSpeech}
                          isPaused={isPaused || false}
                          onTogglePause={onTogglePause}
                          speechSpeed={speechSpeed}
                          activeBlockRef={isCurrent ? activeBlockRef : null}
                          isLightBg={isLightBg}
                          isNotebook={isNotebook}
                          activeDocumentMode={activeDocumentMode}
                          onPrevTopic={onPrevTopic}
                          onNextTopic={onNextTopic}
                          totalChunks={topics?.length || 1}
                          choreographyStyle={choreographyStyle}
                          onToggleChoreographyStyle={onToggleChoreographyStyle}
                          getAudioClock={getAudioClock}
                        />
                      );
                    })}
                  </>
                )}
              </div>
            ) : effectiveBoardContent ? (
              <div className="animate-chalk-fade text-left w-full space-y-4">
                {isClassCompleted && (
                  <div className="mb-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg shadow-emerald-950/20 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <h4 className="font-semibold text-emerald-200 text-sm sm:text-base flex items-center gap-1.5">
                          <span>Class Completed • 100% Chapter Mastery!</span>
                          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                        </h4>
                        <p className="text-xs text-emerald-400/80">
                          All chalkboard notes have been preserved for your review.
                        </p>
                      </div>
                    </div>
                    {onOpenSyllabus && (
                      <button
                        onClick={onOpenSyllabus}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow hover:shadow-emerald-500/30 shrink-0"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Return to Syllabus</span>
                      </button>
                    )}
                  </div>
                )}
                <div
                  className={`chalk-font px-2 md:px-4 leading-loose tracking-wide ${
                    isNotebook
                      ? "text-[#1e3a8a]"
                      : isLightBg
                        ? "text-[#1E293B]"
                        : "text-zinc-100/95"
                  } select-text w-full`}
                >
                  <ChalkTypewriter
                    text={filterBoardContentByPhase(
                      effectiveBoardContent,
                      teachingPhase,
                      true,
                      true
                    )}
                    state={state}
                    cherryVolume={cherryVolume}
                    latestSpeech={latestSpeech}
                    isAcademicNotes={false}
                    isPaused={isPaused}
                    teachingPhase={teachingPhase || "intro"}
                    speechSpeed={speechSpeed}
                    isExplainer={true}
                    choreographyStyle={choreographyStyle}
                    getAudioClock={getAudioClock}
                  />
                </div>

                {isOpenBoard && (
                  <div className="w-full pt-4 border-t border-white/10 flex flex-col gap-2.5 animate-chalk-fade select-none px-2 md:px-4">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#796AEF]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Quick Topics (Tap or Speak via Mic):</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Newton's 2nd Law of Motion 🍎",
                        "Solve Quadratic Equation 📐",
                        "Trigonometric Identities 📊",
                        "Ohm's Law & Circuit Diagram ⚡",
                        "Photosynthesis Mechanism 🌿",
                        "Bohr's Model of Atom ⚛️",
                      ].map((chipPrompt, cIdx) => (
                        <button
                          key={`openboard-chip-${cIdx}`}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectPrompt?.(chipPrompt);
                          }}
                          className={`px-3 py-1.5 text-xs font-sans font-bold rounded-xl border transition-all duration-200 cursor-pointer active:scale-95 hover:scale-105 shadow-2xs ${
                            isNotebook
                              ? "bg-white hover:bg-blue-50 text-[#1e3a8a] border-blue-200"
                              : isLightBg
                              ? "bg-white hover:bg-indigo-50 text-[#1E293B] border-[#EFF1F5]"
                              : "bg-white/5 hover:bg-emerald-500/20 text-emerald-300 border-white/10 hover:border-emerald-400/30"
                          }`}
                        >
                          {chipPrompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : state === "connecting" && !effectiveBoardContent ? (
              <BoardConnectingState isLightBg={isLightBg} />
            ) : (
              <PreClassClassroomHub
                state={state}
                detectedSubject={detectedSubject}
                isSynthPlaying={isSynthPlaying}
                toggleSynth={toggleSynth}
                stopSynth={stopSynth}
                onWakeUp={onWakeUp}
                onOpenSyllabus={onOpenSyllabus}
                onSelectPrompt={onSelectPrompt}
                isLightBg={isLightBg}
                hasActiveDocument={hasActiveDocument}
                activeTopicTitle={
                  hasActiveDocument && topics && topics.length > activeTopicIndex
                    ? topics[activeTopicIndex]
                    : undefined
                }
                totalTopicsCount={hasActiveDocument && topics ? topics.length : 0}
                activeDocumentMode={activeDocumentMode}
                onOpenPYQReports={onOpenPYQReports}
              />
            )}
          </div>
        </div>
        )}

        {/* Subtle Visual Acoustic Pulse for student speech & thinking buffer */}
        <StudentAcousticPulse userVolume={userVolume} state={state} isNotebook={isNotebook} isPaused={isPaused} />

        {/* Minimal Chalk Ledge / Notebook Pen Rest bottom bar */}
        <BoardLedgeBar isNotebook={isNotebook} />
      </div>
    </div>
  );
};

export default ClassroomBoard;
