import React, { useState, useEffect, useRef, useCallback } from "react";
import { MathRenderer } from "../../../components/MathRenderer";
import { sanitizeRawBoardData } from "../../../utils/boardFilter";
import { ChalkTypewriterProps } from "../../../components/chalkTypewriter/types";
import { findSpeechAlignmentIndex } from "./typewriter/speechAlignmentEngine";
import { SectionBoundary, getPhaseRank, parseSectionBoundaries } from "./typewriter/sectionBoundaryParser";
import { checkSectionGate } from "./typewriter/sectionGatingEngine";
import { detectAtomicSkip } from "./typewriter/atomicTagDetector";
import { calculateChalkCadence } from "./typewriter/chalkTypewriterPacer";
import { ChalkCursor } from "./typewriter/ChalkCursor";

const ChalkTypewriterComponent: React.FC<ChalkTypewriterProps> = ({
  text,
  state = "disconnected",
  cherryVolume = 0,
  latestSpeech,
  isAcademicNotes = false,
  isFallback = false,
  isPaused = false,
  teachingPhase = "intro",
  speechSpeed = 1.0,
  isExplainer = false,
  choreographyStyle = "write_then_read",
  getAudioClock,
}) => {
  const isExplainerMode = (isExplainer && choreographyStyle !== "simultaneous_chalk_and_talk") || choreographyStyle === "write_then_read";
  const sanitizedInputText = sanitizeRawBoardData(text || "");
  const shouldStartEmpty = !isExplainerMode && !isFallback && !isAcademicNotes && sanitizedInputText && sanitizedInputText.length > 0;
  const [displayedText, setDisplayedText] = useState(shouldStartEmpty ? "" : sanitizedInputText);

  const indexRef = useRef(shouldStartEmpty ? 0 : sanitizedInputText.length);
  const textRef = useRef(sanitizedInputText);
  const isTypingActiveRef = useRef(false);
  const timerIdRef = useRef<NodeJS.Timeout | number | null>(null);

  const stateRef = useRef(state);
  const volumeRef = useRef(cherryVolume);
  const isAcademicNotesRef = useRef(isAcademicNotes);
  const wasFallbackRef = useRef(isFallback);
  const latestSpeechRef = useRef(latestSpeech);
  const isPausedRef = useRef(isPaused);
  const teachingPhaseRef = useRef(teachingPhase);
  const speechSpeedRef = useRef(speechSpeed || 1.0);
  const isExplainerRef = useRef(isExplainer);
  const choreographyStyleRef = useRef(choreographyStyle);
  const getAudioClockRef = useRef(getAudioClock);

  const unlockedSectionIndexRef = useRef(
    isExplainer && choreographyStyle !== "simultaneous_chalk_and_talk" ? 999 : 0
  );
  const sectionBoundariesRef = useRef<SectionBoundary[]>([]);

  useEffect(() => { speechSpeedRef.current = speechSpeed || 1.0; }, [speechSpeed]);
  useEffect(() => { teachingPhaseRef.current = teachingPhase; }, [teachingPhase]);
  useEffect(() => { latestSpeechRef.current = latestSpeech; }, [latestSpeech]);
  useEffect(() => { stateRef.current = state; }, [state]);
  useEffect(() => { volumeRef.current = cherryVolume; }, [cherryVolume]);
  useEffect(() => { isAcademicNotesRef.current = isAcademicNotes; }, [isAcademicNotes]);
  useEffect(() => { isExplainerRef.current = isExplainer; }, [isExplainer]);
  useEffect(() => { choreographyStyleRef.current = choreographyStyle; }, [choreographyStyle]);
  useEffect(() => { getAudioClockRef.current = getAudioClock; }, [getAudioClock]);

  const clearTimer = () => {
    if (timerIdRef.current) {
      clearTimeout(timerIdRef.current as NodeJS.Timeout);
      timerIdRef.current = null;
    }
  };

  const startTypingLoop = useCallback((initialDelay = 30) => {
    isTypingActiveRef.current = true;
    clearTimer();

    const runTypewriter = () => {
      if (isPausedRef.current) {
        isTypingActiveRef.current = false;
        return;
      }
      const currentTarget = textRef.current;
      const currentIndex = indexRef.current;

      if (!currentTarget) {
        setDisplayedText("");
        indexRef.current = 0;
        isTypingActiveRef.current = false;
        return;
      }

      // 0. Section-Gated Real-Time Audio Unroll
      const gateResult = checkSectionGate({
        currentTarget,
        currentIndex,
        boundaries: sectionBoundariesRef.current,
        unlockedIndex: unlockedSectionIndexRef.current,
        currentPhaseRank: getPhaseRank(teachingPhaseRef.current),
        speech: (latestSpeechRef.current || "").toLowerCase(),
        isAcademicNotes: !!isAcademicNotesRef.current,
        isExplainer: !!isExplainerRef.current,
        choreographyStyle: choreographyStyleRef.current,
      });

      unlockedSectionIndexRef.current = gateResult.nextUnlockedIndex;
      if (gateResult.pauseAtIndex !== undefined) {
        indexRef.current = gateResult.pauseAtIndex;
        setDisplayedText(currentTarget.slice(0, gateResult.pauseAtIndex));
        timerIdRef.current = setTimeout(runTypewriter, 80);
        return;
      }

      if (currentIndex < currentTarget.length) {
        // 1. Atomic SVG and LaTeX skips
        const atomicSkip = detectAtomicSkip(currentTarget, currentIndex);
        if (atomicSkip && atomicSkip.hasAtomicJump) {
          indexRef.current = atomicSkip.nextIndex;
          setDisplayedText(currentTarget.slice(0, atomicSkip.nextIndex));
          timerIdRef.current = setTimeout(runTypewriter, atomicSkip.delay);
          return;
        }

        // 2. Adaptive Latency Buffer & Audio Stream Alignment
        const isSpeaking = stateRef.current === "speaking" || volumeRef.current > 0.005 || (latestSpeechRef.current || "").length > 0;
        const speechIdx = findSpeechAlignmentIndex(currentTarget, currentIndex, latestSpeechRef.current);
        if (isSpeaking && speechIdx !== null && speechIdx > currentIndex + 10) {
          const snappedIndex = Math.min(speechIdx, currentTarget.length);
          indexRef.current = snappedIndex;
          setDisplayedText(currentTarget.slice(0, snappedIndex));
          timerIdRef.current = setTimeout(runTypewriter, 15);
          return;
        }

        // 3. Cadence calculation & step
        const cadence = calculateChalkCadence({
          currentIndex,
          currentTarget,
          isCherrySpeaking: isSpeaking,
          cherryVolume: volumeRef.current,
          speechSpeed: speechSpeedRef.current,
          isExplainer: !!isExplainerRef.current,
          choreographyStyle: choreographyStyleRef.current,
        });

        const nextIndex = Math.min(currentIndex + cadence.charsPerStep, currentTarget.length);
        indexRef.current = nextIndex;
        setDisplayedText(currentTarget.slice(0, nextIndex));
        timerIdRef.current = setTimeout(runTypewriter, cadence.delay);
      } else {
        isTypingActiveRef.current = false;
      }
    };

    timerIdRef.current = setTimeout(runTypewriter, initialDelay);
  }, []);

  useEffect(() => {
    isPausedRef.current = isPaused;
    if (!isPaused && indexRef.current < (textRef.current || "").length && !isTypingActiveRef.current) {
      startTypingLoop(20);
    }
  }, [isPaused, startTypingLoop]);

  useEffect(() => {
    const wasFallback = wasFallbackRef.current;
    wasFallbackRef.current = isFallback;
    const cleanText = sanitizeRawBoardData(text || "");

    const isExplainerModeActive =
      (isExplainerRef.current && choreographyStyleRef.current !== "simultaneous_chalk_and_talk") ||
      choreographyStyleRef.current === "write_then_read";

    if (isFallback || isAcademicNotes || (wasFallback && !isFallback) || isExplainerModeActive) {
      textRef.current = cleanText;
      sectionBoundariesRef.current = parseSectionBoundaries(cleanText);
      indexRef.current = cleanText.length;
      setDisplayedText(cleanText);
      isTypingActiveRef.current = false;
      clearTimer();
      return;
    }

    const prevClean = (textRef.current || "").replace(/[\\/\s\n]+$/g, "").trim();
    const currClean = cleanText ? cleanText.replace(/[\\/\s\n]+$/g, "").trim() : "";
    const needsReset = !currClean || (prevClean && currClean.length < prevClean.length - 15) ||
      (prevClean && !currClean.toLowerCase().startsWith(prevClean.toLowerCase().substring(0, Math.min(10, prevClean.length))));

    if (!needsReset) {
      textRef.current = cleanText;
      sectionBoundariesRef.current = parseSectionBoundaries(cleanText);
      if (indexRef.current > cleanText.length) {
        indexRef.current = cleanText.length;
        setDisplayedText(cleanText);
      }
      if (!isTypingActiveRef.current && indexRef.current < cleanText.length) {
        startTypingLoop(20);
      }
    } else {
      clearTimer();
      setDisplayedText("");
      indexRef.current = 0;
      textRef.current = cleanText;
      sectionBoundariesRef.current = parseSectionBoundaries(cleanText);
      unlockedSectionIndexRef.current =
        isExplainerRef.current && choreographyStyleRef.current !== "simultaneous_chalk_and_talk" ? 999 : 0;
      if (cleanText) startTypingLoop(50);
      else isTypingActiveRef.current = false;
    }
  }, [text, isAcademicNotes, isFallback, startTypingLoop]);

  useEffect(() => {
    const isExplainerModeActive =
      (isExplainerRef.current && choreographyStyleRef.current !== "simultaneous_chalk_and_talk") ||
      choreographyStyleRef.current === "write_then_read";
    if (isExplainerModeActive) return;
    const cleanInitText = sanitizeRawBoardData(text || "");
    if (cleanInitText && indexRef.current < cleanInitText.length && !isTypingActiveRef.current && !isFallback && !isAcademicNotes) {
      startTypingLoop(50);
    }
    return () => clearTimer();
  }, [startTypingLoop]);

  const handleContainerClick = () => {
    if (indexRef.current >= (textRef.current || "").length) return;
    const selection = typeof window !== "undefined" ? window.getSelection() : null;
    if (selection && selection.toString().trim().length > 0) return;
    clearTimer();
    const fullText = textRef.current || "";
    indexRef.current = fullText.length;
    setDisplayedText(fullText);
    isTypingActiveRef.current = false;
  };

  const isComplete = displayedText.length >= (text || "").length;

  return (
    <span
      onClick={handleContainerClick}
      onTouchEnd={handleContainerClick}
      title={!isComplete ? "Tap to reveal chalkboard text instantly / तुरंत देखने के लिए टैप करें" : undefined}
      className={`relative inline-wrap w-full select-text ${!isComplete ? "cursor-pointer" : ""}`}
    >
      <MathRenderer text={displayedText} latestSpeech={latestSpeech} />
      {!isComplete && <ChalkCursor />}
    </span>
  );
};

export const ChalkTypewriter = React.memo(ChalkTypewriterComponent, (prevProps, nextProps) => {
  if (prevProps.text !== nextProps.text) return false;
  if (prevProps.isAcademicNotes !== nextProps.isAcademicNotes) return false;
  if (prevProps.isFallback !== nextProps.isFallback) return false;
  if (prevProps.isPaused !== nextProps.isPaused) return false;
  if (prevProps.state !== nextProps.state) return false;
  if (prevProps.teachingPhase !== nextProps.teachingPhase) return false;
  if (prevProps.latestSpeech !== nextProps.latestSpeech) return false;
  if (prevProps.isExplainer !== nextProps.isExplainer) return false;
  if (prevProps.choreographyStyle !== nextProps.choreographyStyle) return false;
  const prevVol = prevProps.cherryVolume || 0;
  const nextVol = nextProps.cherryVolume || 0;
  if ((prevVol >= 0.003) !== (nextVol >= 0.003)) return false;
  if (Math.abs(prevVol - nextVol) >= 0.015) return false;
  return true;
});

export default ChalkTypewriter;
