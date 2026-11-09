import { useState, useEffect, useRef } from "react";
import { sanitizeRawBoardData } from "../../utils/boardFilter";
import { SectionBoundary, ChalkTypewriterProps } from "./types";
import { parseSectionBoundaries } from "./sectionPhaseGating";
import { reconcileTypewriterUpdate, reconcileDisplayedPrefix } from "./typewriterTextReconciler";
import { computeNextTypewriterStep } from "./typewriterStepEngine";
import { createAudioGateState, evaluateAudioGate, AudioGateState } from "./typewriterAudioGate";

export function useChalkTypewriter({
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
}: ChalkTypewriterProps) {
  const sanitizedInputText = sanitizeRawBoardData(text || "");

  const prefersReducedMotion =
    typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shouldStartEmpty =
    state !== "disconnected" && !isFallback && !isAcademicNotes && !prefersReducedMotion && !!sanitizedInputText;

  const [displayedText, setDisplayedText] = useState(shouldStartEmpty ? "" : sanitizedInputText);
  const indexRef = useRef(shouldStartEmpty ? 0 : sanitizedInputText.length);
  const textRef = useRef(sanitizedInputText);
  const isTypingActiveRef = useRef(false);
  const timerIdRef = useRef<any>(null);

  // Sync state reference to avoid stale closures in timeouts
  const stateRef = useRef(state), volumeRef = useRef(cherryVolume);
  const isAcademicNotesRef = useRef(isAcademicNotes), wasFallbackRef = useRef(isFallback);
  const latestSpeechRef = useRef(latestSpeech), isPausedRef = useRef(isPaused);
  const teachingPhaseRef = useRef(teachingPhase), speechSpeedRef = useRef(speechSpeed || 1.0);
  const isExplainerRef = useRef(isExplainer), choreographyStyleRef = useRef(choreographyStyle);
  const unlockedSectionIndexRef = useRef(
    isExplainer && choreographyStyle !== "simultaneous_chalk_and_talk" ? 999 : 0
  );
  const boundaryWaitStartTimeRef = useRef(Date.now()), waitingBoundaryIdxRef = useRef(-1);
  const sectionBoundariesRef = useRef<SectionBoundary[]>([]), pauseStartTimeRef = useRef<number>(0);
  const lastSpeakingTimeRef = useRef<number>(Date.now()), audioGateRef = useRef<AudioGateState>(createAudioGateState());
  const getAudioClockRef = useRef(getAudioClock), lastStepTimeRef = useRef<number>(Date.now());

  stateRef.current = state;
  volumeRef.current = cherryVolume;
  if (state === "speaking" || cherryVolume >= 0.002) {
    lastSpeakingTimeRef.current = Date.now();
    audioGateRef.current.hasSpokenInThisChunk = true;
  }
  isAcademicNotesRef.current = isAcademicNotes;
  isPausedRef.current = isPaused;
  isExplainerRef.current = isExplainer;
  choreographyStyleRef.current = choreographyStyle;
  speechSpeedRef.current = speechSpeed || 1.0;
  teachingPhaseRef.current = teachingPhase;
  latestSpeechRef.current = latestSpeech;
  getAudioClockRef.current = getAudioClock;

  const completeNow = () => {
    if (timerIdRef.current) { clearTimeout(timerIdRef.current); timerIdRef.current = null; }
    audioGateRef.current.isGateReleased = true;
    isTypingActiveRef.current = false;
    const full = textRef.current || "";
    indexRef.current = full.length;
    setDisplayedText(full);
  };

  // Synchronize when incoming text changes with smart noise filtering
  useEffect(() => {
    const wasFallback = wasFallbackRef.current;
    wasFallbackRef.current = isFallback;
    const { action, cleanText } = reconcileTypewriterUpdate(
      textRef.current,
      text || "",
      isAcademicNotes,
      isFallback,
      wasFallback
    );

    if (action === "instant" || prefersReducedMotion) {
      textRef.current = cleanText;
      indexRef.current = cleanText.length;
      setDisplayedText(cleanText);
      isTypingActiveRef.current = false;
      if (timerIdRef.current) { clearTimeout(timerIdRef.current); timerIdRef.current = null; }
      return;
    }

    if (action === "incremental") {
      textRef.current = cleanText;
      sectionBoundariesRef.current = parseSectionBoundaries(cleanText);
      if (indexRef.current > cleanText.length) {
        indexRef.current = cleanText.length;
        setDisplayedText(cleanText);
      } else {
        setDisplayedText((prev) => {
          if (prev.includes("❓") && !cleanText.includes("❓")) {
            const { text: retained, nextIndex } = reconcileDisplayedPrefix(prev, cleanText);
            indexRef.current = nextIndex;
            return retained;
          }
          return prev;
        });
      }
      if ((!isTypingActiveRef.current || !timerIdRef.current) && indexRef.current < cleanText.length && !isPausedRef.current) {
        startTypingLoop(20);
      }
    } else {
      if (timerIdRef.current) { clearTimeout(timerIdRef.current); timerIdRef.current = null; }
      if (isPausedRef.current || stateRef.current === "disconnected") {
        textRef.current = cleanText; indexRef.current = cleanText.length;
        setDisplayedText(cleanText); sectionBoundariesRef.current = parseSectionBoundaries(cleanText);
        isTypingActiveRef.current = false;
        return;
      }
      setDisplayedText(""); indexRef.current = 0; textRef.current = cleanText;
      audioGateRef.current = { chunkCreatedAt: Date.now(), isGateReleased: false, hasSpokenInThisChunk: false };
      sectionBoundariesRef.current = parseSectionBoundaries(cleanText);
      unlockedSectionIndexRef.current = isExplainerRef.current && choreographyStyleRef.current !== "simultaneous_chalk_and_talk" ? 999 : 0;
      boundaryWaitStartTimeRef.current = Date.now();
      if (cleanText) startTypingLoop(50);
      else isTypingActiveRef.current = false;
    }
  }, [text, isAcademicNotes, isFallback]);

  // Initial trigger if component mounted with text to type
  useEffect(() => {
    const cleanInitText = sanitizeRawBoardData(text || "");
    if (
      cleanInitText && indexRef.current < cleanInitText.length &&
      !isTypingActiveRef.current && !isFallback && !isAcademicNotes &&
      !isPausedRef.current && !prefersReducedMotion
    ) {
      startTypingLoop(50);
    }
  }, []);

  useEffect(() => {
    isPausedRef.current = isPaused;
    if (isPaused) {
      if (timerIdRef.current) { clearTimeout(timerIdRef.current); timerIdRef.current = null; }
      isTypingActiveRef.current = false;
    } else if (indexRef.current < (textRef.current || "").length && !isTypingActiveRef.current) {
      startTypingLoop(20);
    }
  }, [isPaused]);

  useEffect(() => {
    stateRef.current = state;
    if (state !== "disconnected" && !isTypingActiveRef.current && indexRef.current < (textRef.current || "").length && !isPausedRef.current && !isAcademicNotesRef.current) {
      startTypingLoop(30);
    }
  }, [state]);

  // Self-healing watchdog: auto-resume if unrendered text exists and typing has paused or stalled (>350ms)
  useEffect(() => {
    const isStalled = isTypingActiveRef.current && (Date.now() - lastStepTimeRef.current > 350);
    if (!isPaused && state !== "disconnected" && !isAcademicNotes && !isFallback && indexRef.current < (textRef.current || "").length && (!isTypingActiveRef.current || isStalled)) {
      startTypingLoop(16);
    }
  });

  const startTypingLoop = (initialDelay = 30) => {
    isTypingActiveRef.current = true;
    if (timerIdRef.current) clearTimeout(timerIdRef.current);

    const runTypewriter = () => {
      if (isPausedRef.current) { isTypingActiveRef.current = false; return; }
      const currentTarget = textRef.current, currentIndex = indexRef.current;
      if (!currentTarget) {
        setDisplayedText(""); indexRef.current = 0; isTypingActiveRef.current = false; return;
      }

      // Audio-Gated Opening Release with Watchdog (Style 2)
      const gate = evaluateAudioGate({
        choreographyStyle: choreographyStyleRef.current,
        sessionState: stateRef.current,
        volume: volumeRef.current,
        gateState: audioGateRef.current,
        currentIndex,
      });
      if (gate.shouldHold) {
        timerIdRef.current = setTimeout(runTypewriter, gate.holdDelayMs);
        return;
      }

      lastStepTimeRef.current = Date.now();

      try {
        const step = computeNextTypewriterStep({
          currentTarget,
          currentIndex,
          state: stateRef.current,
          volume: volumeRef.current,
          latestSpeech: latestSpeechRef.current,
          isAcademicNotes: isAcademicNotesRef.current,
          wasFallback: wasFallbackRef.current,
          teachingPhase: teachingPhaseRef.current || "intro",
          speechSpeed: speechSpeedRef.current || 1.0,
          isExplainer: isExplainerRef.current,
          choreographyStyle: choreographyStyleRef.current,
          boundaries: sectionBoundariesRef.current,
          unlockedSectionIndex: unlockedSectionIndexRef.current,
          boundaryWaitStartTime: boundaryWaitStartTimeRef.current,
          waitingBoundaryIdx: waitingBoundaryIdxRef.current,
          consecutivePauseDurationMs: pauseStartTimeRef.current > 0 ? Date.now() - pauseStartTimeRef.current : 0,
          silenceDurationMs: (stateRef.current === "speaking" || volumeRef.current >= 0.002) ? 0 : Math.max(0, Date.now() - lastSpeakingTimeRef.current),
          hasSpokenInThisChunk: !!audioGateRef.current.hasSpokenInThisChunk,
          isWatchdogTimedOut: !!audioGateRef.current.isWatchdogTimedOut,
          audioClock: getAudioClockRef.current?.(),
        });

        if (step.action === "complete") {
          if (indexRef.current < (textRef.current || "").length) {
            timerIdRef.current = setTimeout(runTypewriter, 16);
            return;
          }
          isTypingActiveRef.current = false; pauseStartTimeRef.current = 0; return;
        }

        if (step.action === "park") {
          pauseStartTimeRef.current = 0; unlockedSectionIndexRef.current = step.newUnlockedIndex;
          if (step.resetBoundaryWaitTime) boundaryWaitStartTimeRef.current = Date.now();
          waitingBoundaryIdxRef.current = step.newWaitingBoundaryIdx;
          if (currentIndex <= step.parkedIndex) {
            indexRef.current = step.parkedIndex; setDisplayedText(currentTarget.slice(0, step.parkedIndex));
          }
          timerIdRef.current = setTimeout(runTypewriter, step.delay); return;
        }

        if (step.action === "breath_pause") {
          if (pauseStartTimeRef.current === 0) pauseStartTimeRef.current = Date.now();
          unlockedSectionIndexRef.current = step.newUnlockedIndex;
          timerIdRef.current = setTimeout(runTypewriter, step.delay); return;
        }

        // Progress made: reset pause tracking
        pauseStartTimeRef.current = 0;
        unlockedSectionIndexRef.current = step.newUnlockedIndex;
        if (step.resetBoundaryWaitTime) {
          boundaryWaitStartTimeRef.current = Date.now(); waitingBoundaryIdxRef.current = -1;
        }

        indexRef.current = step.nextIndex;
        setDisplayedText(currentTarget.slice(0, step.nextIndex));
        timerIdRef.current = setTimeout(runTypewriter, step.delay);
      } catch (err) {
        indexRef.current = Math.min(currentIndex + 1, currentTarget.length);
        setDisplayedText(currentTarget.slice(0, indexRef.current));
        timerIdRef.current = setTimeout(runTypewriter, 20);
      }
    };

    timerIdRef.current = setTimeout(runTypewriter, initialDelay);
  };

  useEffect(() => () => {
    if (timerIdRef.current) clearTimeout(timerIdRef.current);
  }, []);

  return {
    displayedText,
    isComplete: displayedText.length >= (text || "").length,
    completeNow,
  };
}
