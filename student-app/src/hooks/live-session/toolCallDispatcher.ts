/**
 * toolCallDispatcher.ts
 * Dispatches client-side function calls requested by Cherry Gemini Live.
 */

import type { MutableRefObject } from "react";
import { ThemeType } from "../../types";
import { resolveTeachingPhaseTransition, detectTeachingPhaseFromContent } from "../../utils/teachingPhaseEngine";
import { addChalkAnnotation, clearChalkAnnotations } from "../../components/board/chalkAnnotationStore";
import { resetDoubtState } from "../../utils/socraticEscalationEngine";

export interface ToolCallDispatcherCallbacks {
  onThemeChange: (theme: ThemeType) => void;
  onToast: (message: string, type: "info" | "success" | "error") => void;
  nextTopicRef: MutableRefObject<((targetIndex?: number) => void) | undefined>;
  classCompleteRef: MutableRefObject<(() => void) | undefined>;
  updateWhiteboardRef: MutableRefObject<
    | ((
        content: string,
        append: boolean,
        activePhase?: string,
        choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk",
        isCanonical?: boolean
      ) => void)
    | undefined
  >;
  onTeachingPhaseChange?: (phase: string) => void;
  setTeachingPhase: (phase: string) => void;
  teachingPhaseRef: MutableRefObject<string>;
  lastActiveTopicIndexRef: MutableRefObject<number | undefined>;
  lastSyncedTopicIndexRef?: MutableRefObject<number | undefined>;
  activeTopicIndex?: number;
  wsRef: MutableRefObject<WebSocket | null>;
  isExplainer?: boolean;
}

export function dispatchToolCalls(
  toolCall: { functionCalls?: Array<{ name: string; args: any; id: string }> },
  callbacks: ToolCallDispatcherCallbacks
): void {
  if (!toolCall || !toolCall.functionCalls) return;

  for (const fc of toolCall.functionCalls) {
    const { name, args, id } = fc;
    console.log("[Client Hook] Executing Cherry action:", name, args);

    let toolResult: any = { success: true };

    if (name === "openWebsite") {
      try {
        let targetUrl = args.url;
        if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
          targetUrl = "https://" + targetUrl;
        }
        window.open(targetUrl, "_blank");
        callbacks.onToast(`Launching ${args.name || "requested page"}! 🚀`, "success");
        toolResult = { success: true, status: "opened", url: targetUrl };
      } catch (err: any) {
        console.error("openWebsite failed:", err);
        toolResult = { success: false, error: err.message };
        callbacks.onToast("Darn, I couldn't open that tab! Check permissions.", "error");
      }
    } else if (name === "changeTheme") {
      try {
        callbacks.onThemeChange(args.theme);
        callbacks.onToast(`Changed style dashboard to '${args.theme}'! 🎨`, "info");
        toolResult = { success: true, theme: args.theme };
      } catch (err: any) {
        toolResult = { success: false, error: err.message };
      }
    } else if (name === "moveToNextTopic") {
      try {
        clearChalkAnnotations();
        resetDoubtState(callbacks.activeTopicIndex);
        const nextIdx = typeof args?.topicIndex === "number"
          ? args.topicIndex
          : (callbacks.activeTopicIndex ?? 0) + 1;
        if (callbacks.lastSyncedTopicIndexRef) {
          callbacks.lastSyncedTopicIndexRef.current = nextIdx;
          console.log("[Client Hook] Pre-synced topic index to avoid redundant syncActiveTopic prompt:", nextIdx);
        }
        if (callbacks.nextTopicRef.current) {
          callbacks.nextTopicRef.current(nextIdx);
          toolResult = { success: true, message: "Successfully transitioned the classroom slide to next topic." };
        } else {
          console.warn("[Client Hook] onNextTopic callback is not registered.");
          toolResult = { success: false, error: "onNextTopic callback not registered on front-end" };
        }
      } catch (err: any) {
        console.error("[Client Hook] moveToNextTopic trigger failed:", err);
        toolResult = { success: false, error: err.message };
      }
    } else if (name === "circleTermOnBoard") {
      // Deprecated tool: safely ignored to prevent broken annotation rings over KaTeX/SVG
      toolResult = { success: true, message: "circleTermOnBoard deprecated" };
    } else if (name === "classIsComplete") {
      try {
        const curPhase = (callbacks.teachingPhaseRef.current || "intro").toLowerCase();
        // In Explainer mode, enforce strict progression: Must be in transition or complete phase
        if (callbacks.isExplainer && curPhase !== "transition" && curPhase !== "complete") {
          console.warn(`[Client Hook] Blocked premature classIsComplete in phase '${curPhase}'`);
          toolResult = {
            success: false,
            error: `Cannot end class yet: Current phase is '${curPhase}'. You must first complete Phase 2 (Concept decoding), Phase 4 (Doubt check), and Phase 5 (Retrieval flashcard) before graduating.`,
            currentPhase: curPhase,
          };
        } else {
          resetDoubtState();
          callbacks.setTeachingPhase("complete");
          callbacks.teachingPhaseRef.current = "complete";
          if (callbacks.onTeachingPhaseChange) {
            callbacks.onTeachingPhaseChange("complete");
          }
          if (callbacks.classCompleteRef.current) {
            callbacks.classCompleteRef.current();
            toolResult = { success: true, message: "Class graduation sequence completed successfully." };
          } else {
            console.warn("[Client Hook] onClassComplete callback is not registered.");
            toolResult = { success: false, error: "onClassComplete callback not registered on front-end" };
          }
        }
      } catch (err: any) {
        console.error("[Client Hook] classIsComplete trigger failed:", err);
        toolResult = { success: false, error: err.message };
      }
    } else if (name === "setTeachingState") {
      try {
        const topicChanged =
          callbacks.activeTopicIndex !== undefined &&
          callbacks.lastActiveTopicIndexRef.current !== callbacks.activeTopicIndex;
        if (topicChanged) {
          callbacks.lastActiveTopicIndexRef.current = callbacks.activeTopicIndex;
          resetDoubtState(callbacks.activeTopicIndex);
        }

        const curPhase = callbacks.teachingPhaseRef.current || "intro";
        const result = resolveTeachingPhaseTransition(curPhase, args?.phase, topicChanged);

        if (!result.success) {
          console.warn("[Client Hook]", result.warning);
          toolResult = { success: false, error: result.warning };
        } else {
          if (result.warning) {
            console.warn("[Client Hook]", result.warning);
          }
          console.log(`[Client Hook] Phase transition: ${curPhase} -> ${result.phase}`);
          if (result.phase === "transition") {
            resetDoubtState(callbacks.activeTopicIndex);
          }
          callbacks.setTeachingPhase(result.phase);
          callbacks.teachingPhaseRef.current = result.phase;
          if (callbacks.onTeachingPhaseChange) {
            callbacks.onTeachingPhaseChange(result.phase);
          }
          toolResult = { success: true, phase: result.phase };
        }
      } catch (err: any) {
        console.error("[Client Hook] setTeachingState trigger failed:", err);
        toolResult = { success: false, error: err.message };
      }
    } else if (name === "updateWhiteboard") {
      try {
        const content = args.content || "";
        const curPhase = (callbacks.teachingPhaseRef.current || "intro").toLowerCase();
        const isDoubtPhase = curPhase === "doubt";
        const isExamplePhase = curPhase === "example";
        const isConceptPhase = curPhase === "concept";
        const isConceptSubBeat =
          isConceptPhase &&
          (content.includes("Key Concept") ||
            content.includes("💡") ||
            content.includes("Formula") ||
            content.includes("📐") ||
            content.includes("Reaction") ||
            content.includes("⚗️") ||
            content.includes("Equation"));
        const isDoubtOrExampleContent =
          content.includes("COGNITIVE BREAKDOWN") ||
          content.includes("DOUBT SOLVER") ||
          content.toLowerCase().includes("### 🔍 doubt") ||
          content.toLowerCase().includes("example") ||
          content.toLowerCase().includes("numerical") ||
          content.includes("TRAP ALERT");

        const isExampleContent =
          content.toLowerCase().includes("worked example") ||
          content.toLowerCase().includes("worked numerical") ||
          content.toLowerCase().includes("numerical problem") ||
          content.includes("Step 1") ||
          content.includes("Step-1") ||
          content.includes("Step 2") ||
          content.includes("Step-2") ||
          content.includes("TRAP ALERT") ||
          (content.toLowerCase().includes("given data") && !isConceptPhase);

        let effectivePhase = curPhase;
        if (!callbacks.isExplainer) {
          const detectedPhase = detectTeachingPhaseFromContent(content, curPhase);
          const phaseOrder = ["intro", "concept", "example", "doubt", "transition", "complete"];
          if (phaseOrder.indexOf(detectedPhase) > phaseOrder.indexOf(curPhase)) {
            console.log(`[Client Hook] Auto-synchronizing teaching phase ${curPhase} -> ${detectedPhase}`);
            effectivePhase = detectedPhase;
            callbacks.setTeachingPhase(detectedPhase);
            callbacks.teachingPhaseRef.current = detectedPhase;
            if (callbacks.onTeachingPhaseChange) {
              callbacks.onTeachingPhaseChange(detectedPhase);
            }
          }
        }


        const isDiagramContent =
          content.includes("<svg") ||
          content.includes("<diagram") ||
          content.includes("<primitive") ||
          content.includes("### 🎨");

        const isExplicitReplace = args.append === false;
        const append =
          !isExplicitReplace &&
          (!!args.append ||
            ((isDoubtPhase ||
              isExamplePhase ||
              isConceptSubBeat ||
              isDoubtOrExampleContent ||
              isExampleContent ||
              isDiagramContent) && !args.isCanonical));

        const resolvedChoreography: "write_then_read" | "simultaneous_chalk_and_talk" =
          args.choreographyStyle === "simultaneous_chalk_and_talk" ||
          args.choreographyStyle === "write_then_read"
            ? args.choreographyStyle
            : isExamplePhase || isExampleContent
            ? "simultaneous_chalk_and_talk"
            : "write_then_read";

        const isCanonical = !!args.isCanonical;
        if (callbacks.updateWhiteboardRef.current) {
          callbacks.updateWhiteboardRef.current(content, append, effectivePhase, resolvedChoreography, isCanonical);
          toolResult = { success: true, message: "Whiteboard updated successfully", appendEnforced: append, isCanonical };
        } else {
          console.warn("[Client Hook] onUpdateWhiteboard callback not registered.");
          toolResult = { success: false, error: "onUpdateWhiteboard callback not registered" };
        }
      } catch (err: any) {
        console.error("[Client Hook] updateWhiteboard trigger failed:", err);
        toolResult = { success: false, error: err.message };
      }
    }

    // Immediately post response back to socket
    if (callbacks.wsRef.current && callbacks.wsRef.current.readyState === WebSocket.OPEN) {
      callbacks.wsRef.current.send(
        JSON.stringify({
          type: "toolResponse",
          id,
          name,
          response: toolResult,
        })
      );
    }
  }
}
