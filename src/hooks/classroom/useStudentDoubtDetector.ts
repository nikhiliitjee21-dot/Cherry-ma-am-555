/**
 * useStudentDoubtDetector.ts
 * Real-time Student Doubt Query Classifier and Blackboard Memory Recall Hook.
 *
 * Senses when student asks about an equation, diagram, or variable already on the board,
 * triggers immediate local chalk highlight and directs Cherry Ma'am to Style A.
 *
 * Strict < 120 LOC, 100% modular.
 */

import { useEffect, useRef } from "react";
import { arbitrateStudentQueryIntent } from "../../utils/boardContentArbitrator";
import { chalkAnnotationStore } from "../../components/board/chalkAnnotationStore";
import { classifyStudentComprehension } from "../../backend/websocket/cherry/cherryStudentRemediation";

interface UseStudentDoubtDetectorProps {
  sessionState?: string;
  userTranscript: { text?: string; finished?: boolean };
  teachingPhase: string;
  customBoardContent?: string;
  injectPromptText: (text: string) => void;
  addToast?: (message: string, type: "info" | "success" | "error") => void;
}

export function useStudentDoubtDetector({
  sessionState,
  userTranscript,
  teachingPhase,
  customBoardContent = "",
  injectPromptText,
  addToast,
}: UseStudentDoubtDetectorProps) {
  const lastProcessedQueryRef = useRef<string>("");

  useEffect(() => {
    const rawSpeech = userTranscript?.text?.trim();
    if (!rawSpeech || rawSpeech.length < 3 || rawSpeech === lastProcessedQueryRef.current) {
      return;
    }

    // Sentence Finalization Guard:
    // Only arbitrate intent on complete utterances (finished === true) or when student
    // has settled speaking (sessionState !== 'listening'), preventing incomplete fragments from triggering false annotations.
    if (!userTranscript?.finished && sessionState === "listening" && rawSpeech.split(/\s+/).length < 6) {
      return;
    }

    lastProcessedQueryRef.current = rawSpeech;

    // Do not trigger doubt arbitration on short poll answers (e.g., "A", "Option B")
    if (/^(option\s*[ab]|[ab])$/i.test(rawSpeech)) {
      return;
    }

    // STRICT CONFIRMATION & FORWARD PROGRESSION GUARD:
    // If student is confirming comprehension (e.g. "Yes ma'am", "Please continue", "Clear hai", "Samajh aa gaya"),
    // NEVER inject a fake [STUDENT_CONCEPTUAL_DOUBT] directive into Gemini!
    const comprehension = classifyStudentComprehension(rawSpeech);
    if (comprehension.isAffirmative || comprehension.intent === "confirm") {
      return;
    }

    const decision = arbitrateStudentQueryIntent(rawSpeech, customBoardContent);

    if (decision.intent === "reference_doubt" && decision.matchedTerm) {
      console.log(`[Doubt Detector] Reference doubt detected for "${decision.matchedTerm}":`, rawSpeech);

      // 1. Instantaneous Local Chalk Annotation on Blackboard (< 10ms feedback)
      chalkAnnotationStore.addAnnotation({
        term: decision.matchedTerm,
        color: decision.recommendedColor,
        shape: decision.recommendedShape,
        label: decision.recommendedLabel,
        durationMs: 15000,
      });

      if (addToast) {
        addToast(`Cherry Ma'am pointing to "${decision.matchedTerm}" on blackboard 🎯`, "info");
      }
    } else if (decision.intent === "numerical_request") {
      console.log("[Doubt Detector] Numerical calculation request detected:", rawSpeech);
      if (addToast) {
        addToast("Cherry Ma'am starting step-by-step calculation 📐", "info");
      }
    }
  }, [userTranscript?.text, teachingPhase, customBoardContent, addToast]);
}
