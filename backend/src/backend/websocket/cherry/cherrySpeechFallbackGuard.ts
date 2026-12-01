/**
 * cherrySpeechFallbackGuard.ts
 * Automatic Speech-to-Chalk Fallback Guard.
 *
 * Ensures that if Cherry Ma'am is speaking in Gemini Live audio but the model
 * omitted the updateWhiteboard tool call, this guard intercepts the spoken
 * transcript after 3.5-4s or on turn finish and automatically dispatches an
 * updateWhiteboard tool call (append: true) to keep speech and chalk in lockstep.
 *
 * Strict < 170 LOC, 100% modular architecture.
 */
import { WebSocket } from "ws";
import { handleWhiteboardUpdateCall } from "./cherryWhiteboardHandler";

export interface CherrySpeechGuardOptions {
  clientWs: WebSocket;
  activeSessionBackup: any;
  activeDocument?: any;
  isExplainer: boolean;
}

export interface CherrySpeechFallbackGuard {
  onToolCall: (toolName: string) => void;
  onStudentTurn: () => void;
  onOutputTranscription: (text: string, finished: boolean) => void;
  onInterrupted: () => void;
  dispose: () => void;
}

export function createCherrySpeechFallbackGuard(options: CherrySpeechGuardOptions): CherrySpeechFallbackGuard {
  const { clientWs, activeSessionBackup, activeDocument, isExplainer } = options;

  let hasChalkUpdateInTurn = false;
  let turnSpeech = "";
  let turnStartTime = 0;
  let lastSyncLength = 0;
  let watchdogTimer: NodeJS.Timeout | null = null;

  function clearTimer(): void {
    if (watchdogTimer) {
      clearTimeout(watchdogTimer);
      watchdogTimer = null;
    }
  }

  function resetTurn(): void {
    clearTimer();
    hasChalkUpdateInTurn = false;
    turnSpeech = "";
    turnStartTime = 0;
    lastSyncLength = 0;
  }

  function dispatchFallbackChalk(content: string): void {
    if (!content.trim()) return;

    const synthFc = {
      id: `fallback_chalk_${Date.now()}`,
      name: "updateWhiteboard",
      args: {
        content,
        append: true,
      },
    };

    handleWhiteboardUpdateCall({
      fc: synthFc,
      activeSessionBackup,
      clientWs,
      isExplainer,
      activeDocument,
    });

    clientWs.send(
      JSON.stringify({
        type: "toolCall",
        toolCall: {
          functionCalls: [synthFc],
        },
      })
    );

    hasChalkUpdateInTurn = true;
    lastSyncLength = turnSpeech.length;
    console.log(`[WS Server FallbackGuard] Dispatched auto-chalk sync (${content.length} chars). Board updated.`);
  }

  return {
    onToolCall(toolName: string) {
      if (toolName === "updateWhiteboard") {
        hasChalkUpdateInTurn = true;
        lastSyncLength = turnSpeech.length;
        clearTimer();
      }
    },

    onStudentTurn() {
      resetTurn();
    },

    onInterrupted() {
      resetTurn();
    },

    onOutputTranscription(text: string, finished: boolean) {
      if (!text) return;

      // In Explainer mode (YouTube, Textbook, or structured notes), structured notes
      // are already managed and rendered on the board. We strictly forbid oral speech
      // watchdog from appending conversational utterances to the blackboard.
      if (isExplainer) {
        if (finished) {
          resetTurn();
        }
        return;
      }

      turnSpeech += text;

      if (!turnStartTime) {
        turnStartTime = Date.now();
      }

      const elapsed = Date.now() - turnStartTime;
      const speechLen = turnSpeech.trim().length;

      // 1. Initial turn fallback: Cherry speaking for > 3.5s or > 60 chars without a chalkboard tool call
      if (!hasChalkUpdateInTurn && speechLen >= 35) {
        if (finished || elapsed >= 3500 || speechLen >= 60) {
          const chalkNotes = formatSpeechToChalkNotes(turnSpeech, activeSessionBackup.teachingPhase || "intro");
          if (chalkNotes) {
            dispatchFallbackChalk(chalkNotes);
          }
        }
      } else if (hasChalkUpdateInTurn && speechLen - lastSyncLength >= 95) {
        // 2. Incremental progressive fallback: Monologue emits bite-sized micro-chunks in sync with voice
        const deltaSpeech = turnSpeech.slice(lastSyncLength);
        const incrementalNotes = formatSpeechToChalkNotes(deltaSpeech, activeSessionBackup.teachingPhase || "concept");
        if (incrementalNotes) {
          dispatchFallbackChalk(incrementalNotes);
        }
      }

      if (finished) {
        // Reset state for next turn while preserving notes history
        clearTimer();
        hasChalkUpdateInTurn = false;
        turnSpeech = "";
        turnStartTime = 0;
        lastSyncLength = 0;
      }
    },

    dispose() {
      clearTimer();
    },
  };
}

/**
 * Extracts salient chalkboard notes from spoken speech text as a strict micro-chunk (< 30 words).
 * Requires strict academic anchoring and eliminates conversational chatter, queries, and fillers.
 */
function formatSpeechToChalkNotes(rawText: string, phase: string): string {
  if (!rawText || rawText.trim().length < 35) return "";

  const cleaned = rawText
    .replace(/^(Haan|Ha|Achha|Bilkul|Dekho|Suno|Chalo|Acha|Suno na|Bache|Dekhiye|Yaani|Matlab)\s*,?/i, "")
    .replace(/\s+/g, " ")
    .trim();

  // Split into sentences and filter out conversational banter, queries, and check-ins
  const sentences = cleaned
    .split(/(?<=[.?!।])\s+/)
    .map((s) => s.trim())
    .filter(
      (s) =>
        s.length >= 35 &&
        !s.endsWith("?") &&
        !/^(theek hai|samajh aaya|chaliye|kya aapko|bataye|freely|dhyan se|mic se|yaani|matlab|jaise ki|socho|maan lo)/i.test(s) &&
        !/(?<![\p{L}\p{N}])(samajh aaya|clear hua|koi doubt|batao beta|mic se bolo|sun rahe ho|aap batao|kya lagta hai|समझ आया|क्लियर हुआ|कोई डाउट)(?![\p{L}\p{N}])/iu.test(s)
    );

  if (sentences.length === 0) return "";

  const mainPoint = sentences[0];

  // Academic Anchor Verification: Require an explicit mathematical formula or recognized academic concept
  const mathRegex = /\b([a-zA-Z_]\s*=\s*[^.?!,;]{2,25})\b/;
  const mathMatch = mainPoint.match(mathRegex);
  const hasAcademicAnchor =
    Boolean(mathMatch && !mathMatch[1].includes("http")) ||
    /(?<![\p{L}\p{N}])(paribhasha|definition|law|niyam|formula|sutra|property|gun|derivation|theorem|pramey|principle|siddhant|si unit|matrak|ratio|anupaat|constant|sthirank|acceleration|velocity|force|visthapan|samveg|urja|परिभाषा|नियम|सूत्र|सिद्धांत|प्रमेय|त्वरण|वेग|बल|ऊर्जा|संवेग)(?![\p{L}\p{N}])/iu.test(mainPoint);

  // If spoken phrase has no academic anchor or is colloquial explanation, do NOT push to chalkboard
  if (!hasAcademicAnchor) return "";

  // Direct study micro-chunking: take 1 high-yield sentence capped at 30 words
  let formattedPoint = mainPoint;
  const words = formattedPoint.split(/\s+/);
  if (words.length > 30) {
    formattedPoint = words.slice(0, 30).join(" ") + "...";
  }

  const phaseLower = (phase || "intro").toLowerCase();
  let header = "### 💡 Core Concept";
  if (phaseLower === "example") {
    header = "### 📝 Step-by-Step Insight";
  } else if (phaseLower === "doubt") {
    header = "### 🔍 Doubt Clarification";
  } else if (phaseLower === "transition") {
    header = "### 🚀 Topic Roadmap";
  }

  let mathBlock = "";
  if (mathMatch && mathMatch[1] && !mathMatch[1].includes("http")) {
    const formula = mathMatch[1].trim();
    if (formula.length >= 3 && formula.length <= 25) {
      mathBlock = `\n$$\n${formula}\n$$`;
    }
  }

  return `${header}\n- **Key Point:** ${formattedPoint}${mathBlock}`;
}
