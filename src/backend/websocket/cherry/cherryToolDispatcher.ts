/**
 * cherryToolDispatcher.ts
 * Main entry point for dispatching tool calls from Gemini Live to client WS & session store.
 *
 * Strict < 180 LOC, 100% modular architecture.
 */
import { WebSocket } from "ws";
import {
  sliceMarkdownToTopics,
  generateSourceContentBlock,
} from "../../state/explainerTopicPartitioner";
import { stripPredictionPollsFromText } from "../../state/sessionStore";
import { smartMergeWhiteboardNotes } from "../../../utils/boardFilter";
import { resolveTeachingPhaseTransition } from "../../../utils/teachingPhaseEngine";
import { isExplainerDocumentMode } from "../../../utils/documentModeUtils";
import { getCherryPhaseDirective } from "./cherryPhaseDirectives";
import { handleWhiteboardUpdateCall } from "./cherryWhiteboardHandler";
import { handleTopicTransitionCall } from "./cherryTopicTransitionHandler";

export interface ToolDispatcherContext {
  clientWs: WebSocket;
  session: any;
  isGeminiActive: boolean;
  activeSessionBackup: any;
  activeDocument: any;
  currentSessionHistory: { sender: string; text: string }[];
  onToolResponseSent?: () => void;
}

export function handleCherryToolCalls(message: any, ctx: ToolDispatcherContext): void {
  const { clientWs, session, isGeminiActive, activeSessionBackup, activeDocument, currentSessionHistory } = ctx;

  if (!message.toolCall || !message.toolCall.functionCalls) return;

  console.log("[WS Server] Tool call from Gemini received:", message.toolCall);
  const functionResponses: any[] = [];
  const hasUpdateWhiteboardInBatch = message.toolCall.functionCalls.some(
    (fc: any) => fc.name === "updateWhiteboard"
  );
  const isExplainer = !!(activeDocument && isExplainerDocumentMode(activeDocument.mode));

  for (const fc of message.toolCall.functionCalls) {
    const { name, args, id } = fc;

    if (name === "setTeachingState") {
      const curPhase = activeSessionBackup.teachingPhase || "intro";
      const result = resolveTeachingPhaseTransition(curPhase, args?.phase);
      const finalPhase = result.phase;
      activeSessionBackup.teachingPhase = finalPhase;
      console.log(`[WS Server] Synchronized setTeachingState: ${curPhase} -> ${finalPhase}${result.warning ? ` (${result.warning})` : ""}`);

      const phaseDirective = getCherryPhaseDirective(finalPhase, isExplainer);
      const currentIdx = typeof activeSessionBackup.activeTopicIndex === "number" ? activeSessionBackup.activeTopicIndex : 0;

      const shouldAutoSyncNotes =
        (finalPhase === "concept" || (finalPhase === "intro" && isExplainer)) &&
        activeDocument &&
        activeDocument.markdown &&
        activeDocument.mode !== "open_board";

      if (shouldAutoSyncNotes && finalPhase === "concept") {
        const chunkList = sliceMarkdownToTopics(activeDocument.markdown);
        const topicText = chunkList[currentIdx] || activeDocument.markdown;
        const fullConceptNotes = generateSourceContentBlock(topicText, currentIdx);

        if (fullConceptNotes) {
          const prevNotes = activeSessionBackup.whiteboardNotes || "";
          let mergedNotes = fullConceptNotes;
          let alreadyHasNotes = false;

          if (isExplainer) {
            const cleanFull = stripPredictionPollsFromText(fullConceptNotes);
            const cleanPrev = stripPredictionPollsFromText(prevNotes);
            const normFull = cleanFull.replace(/[*_#`\s]/g, "").toLowerCase();
            const normPrev = cleanPrev.replace(/[*_#`\s]/g, "").toLowerCase();
            if (normPrev && normPrev.length >= 20 && (normPrev.includes(normFull.slice(0, 40)) || normFull.includes(normPrev.slice(0, 40)))) {
              mergedNotes = cleanPrev;
              alreadyHasNotes = true;
            } else if (normPrev && normPrev.length >= 20) {
              mergedNotes = smartMergeWhiteboardNotes(cleanPrev, cleanFull, false, finalPhase, true);
              alreadyHasNotes = normPrev === normFull;
            } else {
              mergedNotes = cleanFull;
            }
          } else {
            mergedNotes = smartMergeWhiteboardNotes(prevNotes, fullConceptNotes, true, "concept");
          }

          activeSessionBackup.whiteboardNotes = mergedNotes;
          console.log(`[WS Server] Prepared structured notes for Part ${currentIdx + 1} in Phase '${finalPhase}'!`);

          if (!hasUpdateWhiteboardInBatch && !alreadyHasNotes) {
            clientWs.send(
              JSON.stringify({
                type: "toolCall",
                toolCall: {
                  functionCalls: [
                    {
                      id: `auto_source_${Date.now()}`,
                      name: "updateWhiteboard",
                      args: { content: mergedNotes, append: false, isCanonical: true, choreographyStyle: isExplainer ? "write_then_read" : undefined },
                    },
                  ],
                },
              })
            );
          }
        }
      }

      functionResponses.push({
        id,
        name,
        response: {
          success: result.success,
          phase: finalPhase,
          warning: result.warning,
          whiteboardNotes: activeSessionBackup.whiteboardNotes,
          phaseDirective,
        },
      });
    } else if (name === "updateWhiteboard") {
      const wbResult = handleWhiteboardUpdateCall({
        fc,
        activeSessionBackup,
        clientWs,
        isExplainer,
        activeDocument,
      });
      functionResponses.push({
        id,
        name,
        response: wbResult,
      });
    } else if (name === "moveToNextTopic") {
      const transitionResult = handleTopicTransitionCall({
        activeDocument,
        activeSessionBackup,
        clientWs,
        isExplainer,
      });
      functionResponses.push({
        id,
        name,
        response: transitionResult,
      });
    } else if (name === "getWhiteboardContent") {
      const notes = activeSessionBackup.whiteboardNotes || "No notes on blackboard yet.";
      const transcript = currentSessionHistory.map((h) => `${h.sender === "cherry" ? "Cherry" : "Student"}: ${h.text}`).join("\n");
      functionResponses.push({
        id,
        name,
        response: { success: true, whiteboardContent: `[BOARD]:\n${notes}\n\n[TRANSCRIPT]:\n${transcript}` },
      });
    } else if (name === "circleTermOnBoard") {
      // Deprecated tool: Return safe response without modifying board
      functionResponses.push({
        id,
        name,
        response: {
          success: true,
          message: "Chalk annotation tool deprecated. Verbal line-by-line focus cues are used instead.",
        },
      });
    } else {
      functionResponses.push({ id, name, response: { success: true } });
    }
  }

  // Send instant tool response to Gemini
  if (session && isGeminiActive && functionResponses.length > 0) {
    try {
      session.sendToolResponse({ functionResponses });
      console.log("[WS Server] Sent instant tool response to Gemini Live for:", functionResponses.map((f) => f.name).join(", "));
    } catch (err) {
      console.error("[WS Server] Error sending instant tool response to Gemini:", err);
    } finally {
      try {
        ctx.onToolResponseSent?.();
      } catch (_) {}
    }
  } else {
    try {
      ctx.onToolResponseSent?.();
    } catch (_) {}
  }

  // Relay toolCall to client browser for real-time UI execution
  // Note: moveToNextTopic is already dispatched with full atomic transition sequence by handleTopicTransitionCall
  const nonTransitionCalls = message.toolCall.functionCalls.filter(
    (fc: any) => fc.name !== "moveToNextTopic"
  );
  if (nonTransitionCalls.length > 0) {
    clientWs.send(JSON.stringify({ type: "toolCall", toolCall: { ...message.toolCall, functionCalls: nonTransitionCalls } }));
  }
}
