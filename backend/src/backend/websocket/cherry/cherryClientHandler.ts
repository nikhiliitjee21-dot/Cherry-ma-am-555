import { WebSocket, RawData } from "ws";
import { sliceMarkdownToTopics, generateSourceContentBlock } from "../../state/explainerTopicPartitioner";
import { smartMergeWhiteboardNotes } from "../../../utils/boardFilter";
import { isExplainerDocumentMode } from "../../../utils/documentModeUtils";
import { handleTopicTransitionCall } from "./cherryTopicTransitionHandler";
import { handleActiveTopicSync } from "./cherryActiveTopicSyncer";

export interface ClientHandlerContext {
  clientWs: WebSocket;
  session: any;
  isGeminiActive: () => boolean;
  setGeminiActive: (active: boolean) => void;
  activeSessionBackup: any;
  activeDocument: any;
  lastInjectedPrompt?: { text: string; time: number };
  isToolResponsePending?: () => boolean;
  setToolLock?: (val: boolean) => void;
}

export function handleCherryClientMessage(
  messageBuffer: RawData,
  ctx: ClientHandlerContext
): void {
  const { clientWs, session, isGeminiActive, setGeminiActive, activeSessionBackup, activeDocument } = ctx;

  try {
    const msg = JSON.parse(messageBuffer.toString());

    if (msg.type === "audio" && msg.data) {
      if (activeSessionBackup.isSessionPaused) {
        return; // Drop in-flight microphone frames while session is paused
      }
      if (isGeminiActive() && session) {
        try {
          session.sendRealtimeInput({
            audio: {
              data: msg.data,
              mimeType: "audio/pcm;rate=16000",
            },
          });
        } catch (sendErr: any) {
          console.error("[WS Server] Error sending audio input to Gemini:", sendErr.message);
          setGeminiActive(false);
          try {
            session.close();
          } catch (e) {}
        }
      }
    } else if (msg.type === "toolResponse" && msg.id && msg.name) {
      console.log("[WS Server] Client acknowledged tool execution:", msg.name, msg.id);
    } else if (msg.type === "injectPrompt" && msg.text) {
      const now = Date.now();
      const isSystemKickoff = msg.text.includes("[SYSTEM TRIGGER]");
      const isExplainerAdvanceEvent =
        msg.text.includes("[SYSTEM_EVENT: EXPLAINER_AUTO_ADVANCE_NEXT_CHUNK]") ||
        msg.text.includes("[SYSTEM_EVENT: EXPLAINER_CONCEPT_CLARITY_CONFIRMED]") ||
        msg.text.includes("[SYSTEM_EVENT: EXPLAINER_INTRO_CLARITY_CONFIRMED]") ||
        msg.text.includes("[SYSTEM_EVENT: EXPLAINER_SILENCE_NUDGE]") ||
        msg.text.includes("[SYSTEM_EVENT: EXPLAINER_FLOW_CONTINUE]") ||
        msg.text.includes("[SYSTEM_EVENT: EXPLAINER_FINAL_CHUNK_COMPLETED]");
      const lastPrompt = activeSessionBackup.lastInjectedPrompt || ctx.lastInjectedPrompt;

      // Do NOT drop critical explainer progression events under the 10-second guard
      if (
        !isExplainerAdvanceEvent &&
        ((lastPrompt && lastPrompt.text === msg.text && now - lastPrompt.time < 10000) ||
        (isSystemKickoff && (activeSessionBackup.hasKickedOff || (lastPrompt && now - lastPrompt.time < 60000))))
      ) {
        console.log("[WS Server] Dropping duplicate kickoff/prompt within guard window:", msg.text.substring(0, 40));
        return;
      }
      activeSessionBackup.lastInjectedPrompt = { text: msg.text, time: now };
      if (ctx.lastInjectedPrompt) {
        ctx.lastInjectedPrompt.text = msg.text;
        ctx.lastInjectedPrompt.time = now;
      }

      console.log("[WS Server] Injecting client text prompt to Gemini:", msg.text.substring(0, 60));
      // Only pass genuine student speech to the chunk gate, never synthetic system prompts/events
      const isSystemDirective = msg.text.startsWith("[SYSTEM") || msg.text.includes("[SYSTEM_EVENT");
      if (activeSessionBackup.chunkGate && !isSystemDirective) {
        activeSessionBackup.chunkGate.onStudentSpeech(msg.text);
      } else if (activeSessionBackup.chunkGate && msg.text.includes("[STUDENT_POLL_ANSWER]")) {
        // Extract clean student poll answer text (e.g. "Option A" or "Option B")
        const pollMatch = msg.text.match(/\[STUDENT_POLL_ANSWER\]:\s*(.*?)(?:\.|$)/i);
        const cleanAnswer = pollMatch ? pollMatch[1].trim() : "Option Selected";
        activeSessionBackup.chunkGate.onStudentSpeech(cleanAnswer);
      }
      if (msg.text.includes("[STUDENT_POLL_ANSWER]")) {
        activeSessionBackup.teachingPhase = "concept";
        clientWs.send(
          JSON.stringify({
            type: "phaseSync",
            phase: "concept",
          })
        );
        console.log("[WS Server] Immediate phase synchronization to 'concept' on student poll response!");

        if (activeDocument && activeDocument.markdown && activeDocument.mode !== "open_board") {
          const currentIdx = typeof activeSessionBackup.activeTopicIndex === "number" ? activeSessionBackup.activeTopicIndex : 0;
          const chunkList = sliceMarkdownToTopics(activeDocument.markdown);
          const topicText = chunkList[currentIdx] || activeDocument.markdown;
          const fullConceptNotes = generateSourceContentBlock(topicText, currentIdx);

          if (fullConceptNotes) {
            const prevNotes = activeSessionBackup.whiteboardNotes || "";
            const mergedNotes = smartMergeWhiteboardNotes(prevNotes, fullConceptNotes, true, "concept");
            activeSessionBackup.whiteboardNotes = mergedNotes;
            clientWs.send(
              JSON.stringify({
                type: "toolCall",
                toolCall: {
                  functionCalls: [
                    {
                      id: `poll_concept_${Date.now()}`,
                      name: "updateWhiteboard",
                      args: { content: mergedNotes, append: true },
                    },
                  ],
                },
              })
            );
            console.log(`[WS Server] Instantly dispatched Phase 2 concept notes upon student poll answer!`);
          }
        }
      }
      const isAutoAdvanceTrigger =
        msg.text.includes("[SYSTEM_EVENT: EXPLAINER_AUTO_ADVANCE_NEXT_CHUNK]") ||
        msg.text.includes("[SYSTEM_EVENT: EXPLAINER_CONCEPT_CLARITY_CONFIRMED]") ||
        msg.text.includes("[SYSTEM_EVENT: EXPLAINER_INTRO_CLARITY_CONFIRMED]");

      if (isAutoAdvanceTrigger && activeDocument && isExplainerDocumentMode(activeDocument.mode)) {
        const currentIdx = typeof activeSessionBackup.activeTopicIndex === "number" ? activeSessionBackup.activeTopicIndex : 0;
        const chunkList = sliceMarkdownToTopics(activeDocument.markdown || "");
        if (currentIdx + 1 < chunkList.length) {
          console.log(`[WS Server] Direct Auto-Advancing to Part ${currentIdx + 2} on clarity confirmation event!`);
          const transitionResult = handleTopicTransitionCall({
            activeDocument,
            activeSessionBackup,
            clientWs,
            isExplainer: true,
          });

          // Dispatch the rich verbal transition directive to Gemini Live so Cherry Ma'am immediately teaches the next section!
          if (isGeminiActive() && session && transitionResult?.directive) {
            try {
              ctx.setToolLock?.(true);
              session.sendClientContent({
                turns: [
                  {
                    role: "user",
                    parts: [{ text: transitionResult.directive }],
                  },
                ],
                turnComplete: true,
              });
              console.log(`[WS Server] Dispatched transition directive for Chunk ${currentIdx + 2} to Gemini Live!`);
            } catch (err: any) {
              console.error("[WS Server] Error dispatching transition directive to Gemini:", err);
            } finally {
              ctx.setToolLock?.(false);
            }
          }
          return;
        }
      }

      if (isGeminiActive() && session) {
        try {
          ctx.setToolLock?.(true);
          session.sendClientContent({
            turns: [
              {
                role: "user",
                parts: [{ text: msg.text }],
              },
            ],
            turnComplete: true,
          });
        } catch (error: any) {
          console.error("[WS Server] Failed to inject prompt text:", error);
        } finally {
          ctx.setToolLock?.(false);
        }
      }
    } else if (msg.type === "syncActiveTopic" && typeof msg.activeTopicIndex === "number") {
      handleActiveTopicSync({
        msg,
        activeSessionBackup,
        activeDocument,
        isGeminiActive,
        session,
        clientWs,
        setToolLock: ctx.setToolLock,
      });
    } else if (msg.type === "pauseTeaching") {
      console.log("[WS Server] Live teaching session paused by student");
      activeSessionBackup.isSessionPaused = true;
      try {
        clientWs.send(JSON.stringify({ type: "pauseSync", isPaused: true }));
      } catch (_) {}
    } else if (msg.type === "resumeTeaching") {
      console.log("[WS Server] Live teaching session resumed by student");
      activeSessionBackup.isSessionPaused = false;
      try {
        clientWs.send(JSON.stringify({ type: "pauseSync", isPaused: false }));
      } catch (_) {}
    } else if (msg.type === "ping") {
      clientWs.send(JSON.stringify({ type: "pong" }));
    }
  } catch (err: any) {
    console.error("[WS Server] Error processing client message:", err);
  }
}
