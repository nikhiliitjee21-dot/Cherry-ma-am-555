/**
 * cherryActiveTopicSyncer.ts
 * Modular handler for synchronizing active syllabus segment with Gemini Live.
 * Faithfully cloned from Test-ai-tutor- reference architecture.
 *
 * Strict < 100 LOC, 100% modular.
 */
import { WebSocket } from "ws";
import { sliceMarkdownToTopics } from "../../state/explainerTopicPartitioner";

export interface TopicSyncParams {
  msg: any;
  activeSessionBackup: any;
  activeDocument: any;
  isGeminiActive: () => boolean;
  session: any;
  clientWs: WebSocket;
  setToolLock?: (val: boolean) => void;
}

export function handleActiveTopicSync(params: TopicSyncParams): void {
  const { msg, activeSessionBackup, activeDocument, isGeminiActive, session, setToolLock } = params;

  if (typeof msg.activeTopicIndex !== "number") return;

  const isExplicitUserAction = msg.source === "user" || msg.force === true;
  const isAlreadyOnTopic = activeSessionBackup.activeTopicIndex === msg.activeTopicIndex;

  console.log(
    `[WS Server] Synced active topic index from client: ${msg.activeTopicIndex} (currently: ${activeSessionBackup.activeTopicIndex}, source: ${msg.source || "auto"})`
  );
  activeSessionBackup.activeTopicIndex = msg.activeTopicIndex;

  if (activeDocument && isGeminiActive() && session) {
    if (isAlreadyOnTopic && !isExplicitUserAction) {
      console.log(`[WS Server] Gemini Live is already synchronized to topic ${msg.activeTopicIndex + 1}. Suppressing duplicate auto turn.`);
      return;
    }

    try {
      const chunkList = sliceMarkdownToTopics(activeDocument.markdown || "");
      const total = chunkList.length || 1;
      const partNum = activeSessionBackup.activeTopicIndex + 1;

      if (setToolLock) setToolLock(true);
      try {
        session.sendClientContent({
          turns: [
            {
              role: "user",
              parts: [
                {
                  text: `[SYSTEM MESSAGE]: Active topic segment index synchronized to Part ${partNum} of ${total}.\n` +
                        `Please ensure that for Phase 2 ('concept'), you write down the key definitions, core mathematical equations, and formulas from "=== VERBATIM SOURCE OF TRUTH FOR PART ${partNum} ===."`
                },
              ],
            },
          ],
          turnComplete: true,
        });
        console.log(`[WS Server] Pushed syncActiveTopic update for Part ${partNum} of ${total} to Gemini Live`);
      } finally {
        if (setToolLock) setToolLock(false);
      }
    } catch (err: any) {
      console.error("[WS Server] Error pushing syncActiveTopic update to Gemini Live:", err);
    }
  }
}
