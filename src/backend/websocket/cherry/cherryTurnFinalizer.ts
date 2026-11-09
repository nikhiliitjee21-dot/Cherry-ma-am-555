/**
 * cherryTurnFinalizer.ts
 * Dual-Signal Turn Finalizer & Interruption Handler for Cherry Ma'am Live.
 * Handles serverContent.turnComplete, serverContent.interrupted, and outputTranscription.finished.
 * Guarantees zero speech history loss, instant gate unfreezing, and clean client synchronization.
 *
 * Strict < 100 LOC, 100% modular architecture.
 */
import { WebSocket } from "ws";
import { appendSessionHistory, DialogueTurn } from "./cherryHistoryCompactor";
import { SessionBackup } from "../../state/sessionStore";

export interface CherryTurnFinalizerParams {
  activeSessionBackup: SessionBackup;
  sessionHistory: DialogueTurn[];
  speechGuard: {
    onOutputTranscription: (text: string, finished: boolean) => void;
    onInterrupted: () => void;
  };
  clientWs: WebSocket;
}

export interface CherryTurnFinalizer {
  onOutputDelta: (text: string, finished: boolean) => void;
  onTurnComplete: () => void;
  onInterrupted: () => void;
  onStudentSpeechStarted: () => void;
  getAccumulatingSpeech: () => string;
  dispose: () => void;
}

export function createCherryTurnFinalizer(params: CherryTurnFinalizerParams): CherryTurnFinalizer {
  const { activeSessionBackup, sessionHistory, speechGuard, clientWs } = params;
  let accumulatedSpeech = "";

  const finalizeTurn = (reason: "turnComplete" | "finished" | "interrupted") => {
    const trimmed = accumulatedSpeech.trim();
    if (trimmed) {
      const textToSave = reason === "interrupted" ? `${trimmed} [interrupted]` : trimmed;
      appendSessionHistory(sessionHistory, { sender: "cherry", text: textToSave });
      activeSessionBackup.history = sessionHistory;
      accumulatedSpeech = "";
    }

    // Unblock the Discussion Gate immediately (AWAITING_STUDENT)
    if (
      activeSessionBackup.chunkGate &&
      typeof activeSessionBackup.chunkGate.onTeacherFinishedSpeaking === "function"
    ) {
      activeSessionBackup.chunkGate.onTeacherFinishedSpeaking();
    }

    if (reason === "interrupted") {
      speechGuard.onInterrupted();
      try {
        if (clientWs.readyState === WebSocket.OPEN) {
          clientWs.send(JSON.stringify({ type: "interrupted" }));
        }
      } catch (_) {}
    } else {
      speechGuard.onOutputTranscription("", true);
      try {
        if (clientWs.readyState === WebSocket.OPEN) {
          clientWs.send(JSON.stringify({ type: "turnComplete" }));
        }
      } catch (_) {}
    }
  };

  return {
    onOutputDelta(text: string, finished: boolean) {
      if (text) {
        accumulatedSpeech += text;
      }
      speechGuard.onOutputTranscription(text, finished);
      if (finished) {
        finalizeTurn("finished");
      }
    },

    onTurnComplete() {
      finalizeTurn("turnComplete");
    },

    onInterrupted() {
      finalizeTurn("interrupted");
    },

    onStudentSpeechStarted() {
      if (accumulatedSpeech.trim()) {
        finalizeTurn("interrupted");
      }
    },

    getAccumulatingSpeech() {
      return accumulatedSpeech;
    },

    dispose() {
      if (accumulatedSpeech.trim()) {
        finalizeTurn("finished");
      }
    },
  };
}
