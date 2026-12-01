/**
 * useClassroomPedagogyHandshake.ts
 * Manages live conversational handshakes, clarity confirmations,
 * doubt struggle escalations, and Phase 5 Active Retrieval Practice.
 *
 * Includes speech-in-flight race condition guard to prevent interrupting
 * or repeating Cherry's native audio speech.
 *
 * Strict < 180 LOC, 100% modular.
 */
import { useEffect, useRef } from "react";
import { recordDoubtResponse, isClarityConfirmed } from "../../utils/socraticEscalationEngine";
import {
  classifyRetrievalRecall,
  getRetrievalFeedback,
  isFinalSyllabusTopic,
} from "../../utils/retrievalPracticeEngine";

interface UseClassroomPedagogyHandshakeProps {
  sessionState?: string;
  teachingPhase: string;
  userTranscript: { text?: string; finished?: boolean };
  activeTopicIndex?: number;
  totalTopics?: number;
  injectPromptText: (text: string) => void;
  isExplainer?: boolean;
  cherryVolume?: number;
}

export function useClassroomPedagogyHandshake({
  sessionState,
  teachingPhase,
  userTranscript,
  activeTopicIndex = 0,
  totalTopics = 1,
  injectPromptText,
  isExplainer = false,
  cherryVolume = 0,
}: UseClassroomPedagogyHandshakeProps) {
  const lastProcessedSpeechRef = useRef<string>("");
  const pendingHandshakeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const sessionStateRef = useRef<string>(sessionState || "idle");
  const teachingPhaseRef = useRef<string>(teachingPhase || "intro");
  const cherryVolumeRef = useRef<number>(cherryVolume);

  // Keep refs in sync with latest props & handle cancellations
  useEffect(() => {
    // Phase Change Cancellation Guard:
    // If Gemini transitions phase (e.g. via setTeachingState or moveToNextTopic) while a timer is pending,
    // immediately cancel the timer to prevent an obsolete prompt from injecting.
    if (teachingPhase && teachingPhase !== teachingPhaseRef.current && pendingHandshakeTimerRef.current) {
      console.log(`[Pedagogy Handshake] Phase advanced from ${teachingPhaseRef.current} to ${teachingPhase} - aborting pending handshake timer.`);
      clearTimeout(pendingHandshakeTimerRef.current);
      pendingHandshakeTimerRef.current = null;
    }

    sessionStateRef.current = sessionState || "idle";
    teachingPhaseRef.current = teachingPhase || "intro";
    cherryVolumeRef.current = cherryVolume;

    // Audio-Flight Interruption Guard:
    // If Cherry starts speaking verbally OR audio buffer is non-zero (cherryVolume > 0.005)
    // while a handshake timer is pending, cancel the pending timer immediately to prevent audio cutoffs!
    const isAudioActive = sessionState === "speaking" || cherryVolume > 0.005;
    if (isAudioActive && pendingHandshakeTimerRef.current) {
      console.log("[Pedagogy Handshake] Cherry actively speaking or audio in flight - cancelling pending handshake timer.");
      clearTimeout(pendingHandshakeTimerRef.current);
      pendingHandshakeTimerRef.current = null;
    }
  }, [sessionState, teachingPhase, cherryVolume]);

  // Cleanup pending timer on unmount
  useEffect(() => {
    return () => {
      if (pendingHandshakeTimerRef.current) {
        clearTimeout(pendingHandshakeTimerRef.current);
        pendingHandshakeTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const curPhase = (teachingPhase || "intro").toLowerCase();
    const isSupported =
      curPhase === "concept" ||
      curPhase === "example" ||
      curPhase === "doubt" ||
      curPhase === "transition" ||
      (curPhase === "intro" && isExplainer);

    if (!isSupported) {
      lastProcessedSpeechRef.current = "";
      if (pendingHandshakeTimerRef.current) {
        clearTimeout(pendingHandshakeTimerRef.current);
        pendingHandshakeTimerRef.current = null;
      }
      return;
    }

    const speech = userTranscript?.text?.trim();
    if (!speech || speech.length < 2) return;

    const isAffirmative = isClarityConfirmed(speech);

    // Utterance Finalization Guard:
    // If student is speaking a long multi-word sentence/query, wait for utterance completion.
    // However, for single-word / micro-affirmations ("ok", "haan", "next", "theek hai"),
    // do NOT block on 5-word minimum!
    if (!userTranscript?.finished && sessionState !== "speaking" && speech !== lastProcessedSpeechRef.current) {
      if (!isAffirmative && speech.split(/\s+/).length < 5) {
        return;
      }
    }

    if (speech === lastProcessedSpeechRef.current) return;

    // Strict Audio-Flight Guard:
    // Timer MUST ONLY run when Gemini's audio has completely finished
    // (sessionState !== 'speaking' and audio buffer is clear)
    const maxVolThreshold = isExplainer ? 0.02 : 0.005;
    const isAudioFlightClear = sessionState !== "speaking" && cherryVolume <= maxVolThreshold;
    if (!isAudioFlightClear) {
      console.log("[Pedagogy Handshake] Suppressing timer start - teacher actively speaking (state:", sessionState, "vol:", cherryVolume, ")");
      return;
    }

    lastProcessedSpeechRef.current = speech;

    const topicIdx = activeTopicIndex ?? 0;
    const capturedPhase = curPhase;

    // Clear previous pending timer if any
    if (pendingHandshakeTimerRef.current) {
      clearTimeout(pendingHandshakeTimerRef.current);
      pendingHandshakeTimerRef.current = null;
    }

    // Snappy Handshake Dispatch:
    // When student explicitly confirms clarity ("haan", "clear", "samajh aa gaya"), respond snappily in ~500ms!
    // For broader inquiries, maintain a gentle conversational pause (800ms - 1500ms).
    const handshakeDelayMs = isAffirmative ? 500 : (isExplainer ? 1500 : 800);
    pendingHandshakeTimerRef.current = setTimeout(() => {
      pendingHandshakeTimerRef.current = null;

      // Re-verify that audio flight is still clear and Cherry hasn't already responded naturally
      const isCherrySpeaking = sessionStateRef.current === "speaking" || cherryVolumeRef.current > maxVolThreshold;
      if (isCherrySpeaking) {
        console.log("[Pedagogy Handshake] Cherry already responded verbally - suppressing synthetic fallback prompt.");
        return;
      }

      // Check if student confirmed clarity / progression
      if (isClarityConfirmed(speech)) {
        const isLast = isFinalSyllabusTopic(topicIdx, totalTopics);
        const canGraduate = isLast && (capturedPhase === "transition" || capturedPhase === "doubt");

        if (canGraduate) {
          console.log("[Pedagogy Handshake] Final section confirmed in phase", capturedPhase, ", graduating:", speech);
          injectPromptText(
            `[SYSTEM_EVENT: FINAL_SECTION_MASTERED]: Student confirmed final topic clarity ("${speech}"). Trigger Chapter Graduation: Deliver a warm closing milestone summary, call classIsComplete(), and celebrate 100% chapter mastery!`
          );
          return;
        }

        if (isLast && (capturedPhase === "intro" || capturedPhase === "concept" || capturedPhase === "example")) {
          // Final topic but still in concept decoding or intro: do NOT graduate prematurely
          console.log("[Pedagogy Handshake] Final topic clarity confirmed in phase", capturedPhase, "- continuing pedagogical flow without premature graduation.");
          return;
        }

        if (isExplainer) {
          console.log("[Pedagogy Handshake] Explainer clarity confirmed, auto-advancing to next chunk:", speech);
          injectPromptText(
            `[SYSTEM_EVENT: EXPLAINER_AUTO_ADVANCE_NEXT_CHUNK]: Student confirmed clarity ("${speech}"). Advance immediately to next section on blackboard!`
          );
          return;
        }

        console.log("[Pedagogy Handshake] Clarity confirmed, advancing immediately to next topic:", speech);
        injectPromptText(
          `[SYSTEM_EVENT: EXPLAINER_AUTO_ADVANCE_NEXT_CHUNK]: Student confirmed clarity ("${speech}"). Praise them warmly ("Shabash beta!") and advance immediately to next section on blackboard!`
        );
        return;
      }

      // Doubt phase struggle evaluation
      if (capturedPhase === "doubt") {
        const evalResult = recordDoubtResponse(topicIdx, speech, false);
        if (evalResult.shouldEscalate) {
          console.log(`[Socratic Escalation] 2-Attempt escalation triggered (attempt ${evalResult.attemptCount}):`, speech);
          injectPromptText(
            `[SYSTEM_EVENT: SOCRATIC_ESCALATION_TRIGGERED]: Student is struggling with doubt probe (Attempt ${evalResult.attemptCount}: "${speech}"). Apply 2-Attempt Escalation Rule: Provide an intuitive visual analogy or numerical breakdown on the whiteboard and guide them with a supportive scaffold under '### 🔍 COGNITIVE BREAKDOWN'.`
          );
        }
      }
    }, handshakeDelayMs);
  }, [teachingPhase, userTranscript?.text, activeTopicIndex, totalTopics, injectPromptText, isExplainer, sessionState, cherryVolume]);
}
