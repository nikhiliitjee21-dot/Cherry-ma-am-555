/**
 * cherrySessionResumption.ts
 * Manages live session reconnection, context restoration, and Gemini Live state bridging.
 * Ensures that when a student's network blips or reconnects, the digital blackboard,
 * active topic index, and Gemini Live dialogue context resume seamlessly.
 *
 * Strict < 150 LOC, 100% modular.
 */

import { WebSocket } from "ws";
import { stripPredictionPollsFromText } from "../../state/sessionStore";
import { sliceMarkdownToTopics } from "../../state/explainerTopicPartitioner";
import { formatRecentTurnsForGemini, getCompactHistorySummary } from "./cherryHistoryCompactor";

export interface SessionResumptionContext {
  clientWs: WebSocket;
  session: any;
  activeSessionBackup: any;
  activeDocument: any;
  studentName: string;
  isExplainerDoc: boolean;
}

export function restoreSessionOnReconnect(ctx: SessionResumptionContext): void {
  const { clientWs, session, activeSessionBackup, activeDocument, studentName, isExplainerDoc } = ctx;

  console.log("[WS Server] Session already active or kicked off; restoring state without duplicate kickoff prompt.");

  let notesToRestore = activeSessionBackup.whiteboardNotes;
  if (!notesToRestore && isExplainerDoc && activeDocument?.markdown) {
    const topicsList = sliceMarkdownToTopics(activeDocument.markdown);
    const curIdx = typeof activeSessionBackup.activeTopicIndex === "number" ? activeSessionBackup.activeTopicIndex : 0;
    notesToRestore = stripPredictionPollsFromText(topicsList[curIdx] || activeDocument.markdown || "");
    activeSessionBackup.whiteboardNotes = notesToRestore;
  }

  const activeTopicIdx = typeof activeSessionBackup.activeTopicIndex === "number"
    ? activeSessionBackup.activeTopicIndex
    : 0;

  // 1. Dispatch authoritative state restoration to client UI
  clientWs.send(
    JSON.stringify({
      type: "restoreState",
      teachingPhase: activeSessionBackup.teachingPhase || "intro",
      whiteboardNotes: notesToRestore || "",
      activeTopicIndex: activeTopicIdx,
      history: activeSessionBackup.history || [],
      isPaused: !!activeSessionBackup.isSessionPaused,
    })
  );

  // 2. Context Window Bridging to Gemini Live:
  // Since the live bi-directional session is freshly connected on reconnect, prime Gemini Live
  // with current chalk notes and phase so it can smoothly resume without re-greeting.
  if (session) {
    try {
      const previewNotes = (notesToRestore || "").slice(0, 400);
      const recentDialogue = formatRecentTurnsForGemini(activeSessionBackup.history || [], 5);
      const historySummary = getCompactHistorySummary(activeSessionBackup.history || []);

      let dialogueContextSection = "";
      if (recentDialogue) {
        dialogueContextSection = `- Prior Conversation Context (Right before reconnect):\n${recentDialogue}\n`;
        if (historySummary) {
          dialogueContextSection = `- Prior Topic Summary: ${historySummary}\n` + dialogueContextSection;
        }
      }

      const resumeContext =
        `[SYSTEM MESSAGE - CONNECTION RESUMED]: Student "${studentName || "Student"}" has reconnected to the classroom.\n` +
        `- Teaching Phase: "${activeSessionBackup.teachingPhase || "intro"}"\n` +
        `- Active Topic Index: ${activeTopicIdx + 1}\n` +
        (dialogueContextSection ? `${dialogueContextSection}` : "") +
        `- Current Blackboard Notes:\n\`\`\`markdown\n${previewNotes}\n\`\`\`\n` +
        `DO NOT repeat initial greetings or restart the lesson. Maintain conversational flow and directly answer or continue with the student.`;

      session.sendClientContent({
        turns: [
          {
            role: "user",
            parts: [{ text: resumeContext }],
          },
        ],
        turnComplete: true,
      });
      console.log(`[WS Server] Prime Gemini Live with resumption context (Phase: ${activeSessionBackup.teachingPhase}, Topic: ${activeTopicIdx + 1}, PriorTurns: ${(activeSessionBackup.history || []).length})`);
    } catch (err: any) {
      console.warn("[WS Server] Error sending session resumption bridge to Gemini:", err?.message || err);
    }
  }
}
