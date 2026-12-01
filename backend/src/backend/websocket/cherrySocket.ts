import { WebSocketServer, WebSocket } from "ws";
import { resolveApiKey, getAiClient } from "../config/gemini";
import { getOrCreateSession, activeDocument as globalActiveDoc } from "../state/sessionStore";
import { sliceMarkdownToTopics } from "../state/explainerTopicPartitioner";
import { buildCherrySystemInstruction } from "./cherry/cherryPrompts";
import { cherryToolDeclarations } from "./cherry/cherryTools";
import { handleCherryToolCalls } from "./cherry/cherryToolDispatcher";
import { handleTopicTransitionCall } from "./cherry/cherryTopicTransitionHandler";
import { handleCherryClientMessage } from "./cherry/cherryClientHandler";
import { dispatchKickoffWhiteboardNotes } from "./cherry/cherryKickoffDispatcher";
import { restoreSessionOnReconnect } from "./cherry/cherrySessionResumption";
import { detectTeachingPhaseFromSpeech, resolveTeachingPhaseTransition } from "../../utils/teachingPhaseEngine";
import { isExplainerDocumentMode } from "../../utils/documentModeUtils";
import { connectWithLiveFallback } from "./liveConnectionHelper";
import { createCherrySpeechFallbackGuard } from "./cherry/cherrySpeechFallbackGuard";
import { CherryChunkDiscussionGate } from "./cherry/cherryChunkDiscussionGate";
import { buildCherryLiveConfig } from "./cherry/cherryLiveConfig";
import { appendSessionHistory } from "./cherry/cherryHistoryCompactor";
import { createCherryTurnFinalizer } from "./cherry/cherryTurnFinalizer";
import { buildInstantDirectStudyDocument } from "../../services/directStudyCurriculumBuilder";

/**
 * Attaches the WebSocket connection handler for Cherry Ma'am Live Socratic Classroom.
 */
export function attachCherrySocket(wss: WebSocketServer): void {
  wss.on("connection", async (clientWs: WebSocket, req: any) => {
    const requestUrl = req && req.url ? new URL(req.url, `http://${req.headers?.host || "localhost"}`) : null;
    const grade = requestUrl ? requestUrl.searchParams.get("grade") || "Class 10" : "Class 10";
    const board = requestUrl ? requestUrl.searchParams.get("board") || "CBSE" : "CBSE";
    const mediumOfLearning = requestUrl ? requestUrl.searchParams.get("mediumOfLearning") || "Hinglish" : "Hinglish";
    const studentName = requestUrl ? requestUrl.searchParams.get("studentName") || "" : "";
    const rawSubject = requestUrl ? requestUrl.searchParams.get("subject") || "Mathematics" : "Mathematics";
    const sessionId = requestUrl ? requestUrl.searchParams.get("sessionId") : null;
    const customKey = requestUrl ? requestUrl.searchParams.get("apiKey") || requestUrl.searchParams.get("geminiApiKey") || "" : "";
    const effectiveApiKey = resolveApiKey(customKey);
    const activeAiClient = getAiClient(effectiveApiKey);

    const sessionState = getOrCreateSession(sessionId);
    const modeParam = requestUrl ? requestUrl.searchParams.get("mode") || "" : "";
    const topicParam = requestUrl ? (requestUrl.searchParams.get("topic") || requestUrl.searchParams.get("topicTitle") || "").trim() : "";

    if (modeParam === "open_board" && (!sessionState.activeDocument || sessionState.activeDocument.mode !== "open_board")) {
      sessionState.activeDocument = {
        filename: "Live_Discussion.md",
        mimeType: "text/markdown",
        mode: "open_board",
        markdown: `# 1. Live Interactive Classroom\nWelcome to your open Socratic session with Cherry Ma'am! Ask any question, and let's solve it together step-by-step on the blackboard.`,
      };
      sessionState.activeSessionBackup = {
        history: [],
        teachingPhase: "intro",
        whiteboardNotes: "",
        activeTopicIndex: 0,
      };
    } else if (!sessionState.activeDocument && globalActiveDoc) {
      sessionState.activeDocument = globalActiveDoc;
      console.log(`[WS Server] Hydrated activeDocument from global memory store ("${globalActiveDoc.filename}")!`);
    } else if (!sessionState.activeDocument && topicParam && !/^(Live_Discussion|Direct Study)$/i.test(topicParam)) {
      // Direct Study Instant Hydration:
      // When a student selects "Light" or types a custom topic, guarantees the server has the exact
      // curriculum grounded before WebSocket kickoff occurs, preventing false default to Force/Newton.
      sessionState.activeDocument = buildInstantDirectStudyDocument({
        topicTitle: topicParam,
        subject: rawSubject,
        grade,
        board,
      });
      console.log(`[WS Server] Instantly hydrated direct study document for "${topicParam}" (${rawSubject})!`);
    }
    const activeDocument = sessionState.activeDocument;
    const activeSessionBackup = sessionState.activeSessionBackup;

    const activeTopicIndexStr = requestUrl ? requestUrl.searchParams.get("activeTopicIndex") : null;
    const initialActiveIdx = activeTopicIndexStr ? parseInt(activeTopicIndexStr, 10) : 0;
    if (!activeSessionBackup.history || activeSessionBackup.history.length === 0) {
      activeSessionBackup.activeTopicIndex = isNaN(initialActiveIdx) ? 0 : initialActiveIdx;
    }
    const totalKnownChunks = activeDocument?.markdown
      ? sliceMarkdownToTopics(activeDocument.markdown).length
      : 1;
    const isExplainerDoc = modeParam === "explain" || !!(activeDocument && isExplainerDocumentMode(activeDocument.mode));
    if (!activeSessionBackup.chunkGate) {
      activeSessionBackup.chunkGate = new CherryChunkDiscussionGate(totalKnownChunks);
    } else {
      activeSessionBackup.chunkGate.setTotalChunks(totalKnownChunks);
    }
    if (typeof activeSessionBackup.chunkGate.setIsExplainer === "function") {
      activeSessionBackup.chunkGate.setIsExplainer(isExplainerDoc);
    }
    if (typeof activeSessionBackup.activeTopicIndex === "number" && activeSessionBackup.activeTopicIndex > 0) {
      activeSessionBackup.chunkGate.onTeacherWroteChunk(
        activeSessionBackup.activeTopicIndex,
        activeSessionBackup.whiteboardNotes || ""
      );
    }

    const subject = activeDocument && activeDocument.detectedSubject ? activeDocument.detectedSubject : rawSubject;
    console.log(`[WS Server] Cherry connected for ${studentName || "Guest"}, Subject: ${subject}`);

    let session: any = null;
    let isGeminiActive = true;
    let isToolResponsePending = false;
    let toolLockTimeout: NodeJS.Timeout | null = null;
    const setToolLock = (val: boolean) => {
      isToolResponsePending = val;
      if (toolLockTimeout) {
        clearTimeout(toolLockTimeout);
        toolLockTimeout = null;
      }
      if (val) {
        toolLockTimeout = setTimeout(() => {
          isToolResponsePending = false;
        }, 800);
      }
    };

    const currentSessionHistory: Array<{ sender: "student" | "cherry"; text: string }> = [...activeSessionBackup.history];
    let currentStudentSpeechAccumulating = "";
    let currentCherrySpeechAccumulating = "";


    const baseInstruction = buildCherrySystemInstruction({
      grade,
      board,
      mediumOfLearning,
      studentName,
      subject,
      activeDocument,
      activeSessionBackup,
    });

    const speechGuard = createCherrySpeechFallbackGuard({
      clientWs,
      activeSessionBackup,
      activeDocument,
      isExplainer: isExplainerDoc,
    });

    const turnFinalizer = createCherryTurnFinalizer({
      activeSessionBackup,
      sessionHistory: currentSessionHistory,
      speechGuard,
      clientWs,
    });

    const lastInjectedPrompt = { text: "", time: 0 };
    let explainerWatchdogTimer: NodeJS.Timeout | null = null;

    try {
      const liveTools = [{ functionDeclarations: cherryToolDeclarations as any }];
      session = await connectWithLiveFallback(activeAiClient, {
        loggerTag: "[WS Server Cherry]",
        config: buildCherryLiveConfig({
          systemInstruction: baseInstruction,
          tools: liveTools,
        }),
        callbacks: {
          onmessage: (message: any) => {
            // 1. Tool Call Evaluation & Dispatch FIRST (Audio-Chalk Zero-Lag Gating)
            if (message.toolCall && message.toolCall.functionCalls) {
              setToolLock(true);
              for (const fc of message.toolCall.functionCalls) {
                speechGuard.onToolCall(fc.name);
                if (fc.name === "moveToNextTopic") {
                  activeSessionBackup.chunkGate?.onTeacherFinishedSpeaking();
                }
              }
              handleCherryToolCalls(message, {
                clientWs,
                session,
                isGeminiActive,
                activeSessionBackup,
                activeDocument,
                currentSessionHistory,
                onToolResponseSent: () => setToolLock(false),
              });
            }

            // 2. Student Interruption Gating & Speech Finalization
            if (message.serverContent?.interrupted) {
              if (explainerWatchdogTimer) {
                clearTimeout(explainerWatchdogTimer);
                explainerWatchdogTimer = null;
              }
              turnFinalizer.onInterrupted();
            }

            // 3. Explicit Model Turn Completion (Dual-Signal Turn Finalization)
            if (message.serverContent?.turnComplete) {
              turnFinalizer.onTurnComplete();

              // Human Teacher Cadence:
              // Strictly do NOT auto-advance via aggressive timer.
              // Cherry Ma'am must yield the microphone, wait patiently for the student to speak or confirm understanding.
              if (explainerWatchdogTimer) {
                clearTimeout(explainerWatchdogTimer);
                explainerWatchdogTimer = null;
              }
            }

            // 4. Audio Stream Forwarding to Client
            const parts = message.serverContent?.modelTurn?.parts;
            if (parts && Array.isArray(parts)) {
              for (const part of parts) {
                if (part.inlineData?.data) clientWs.send(JSON.stringify({ type: "audio", data: part.inlineData.data }));
              }
            }

            // 5. Student Input Transcription
            if (message.serverContent?.inputTranscription?.text) {
              turnFinalizer.onStudentSpeechStarted();
              speechGuard.onStudentTurn();
              const txt = message.serverContent.inputTranscription.text;
              const finished = !!message.serverContent.inputTranscription.finished;
              currentStudentSpeechAccumulating += txt;
              if (finished) {
                appendSessionHistory(currentSessionHistory, { sender: "student", text: currentStudentSpeechAccumulating });
                currentStudentSpeechAccumulating = "";
                activeSessionBackup.history = [...currentSessionHistory];
              }
              clientWs.send(JSON.stringify({ type: "inputTranscription", text: txt, finished }));
            }

            // 6. Teacher Output Transcription
            if (message.serverContent?.outputTranscription?.text) {
              const txt = message.serverContent.outputTranscription.text;
              const finished = !!message.serverContent.outputTranscription.finished;
              currentCherrySpeechAccumulating += txt;
              if (finished) {
                appendSessionHistory(currentSessionHistory, { sender: "cherry", text: currentCherrySpeechAccumulating });
                currentCherrySpeechAccumulating = "";
                activeSessionBackup.history = [...currentSessionHistory];
              }
              turnFinalizer.onOutputDelta(txt, finished);

              if (txt) {
                const curPhase = activeSessionBackup.teachingPhase || "intro";
                const detected = detectTeachingPhaseFromSpeech(txt, curPhase);
                const res = resolveTeachingPhaseTransition(curPhase, detected, false);
                if (res.phase !== curPhase) {
                  activeSessionBackup.teachingPhase = res.phase;
                  clientWs.send(JSON.stringify({ type: "phaseSync", phase: res.phase }));
                }
              }

              clientWs.send(JSON.stringify({ type: "outputTranscription", text: txt, finished }));
            }
          },
          onclose: (e: any) => {
            console.log(`[WS Server] Gemini Live WebSocket closed. Code: ${e?.code || "N/A"}, Reason: "${e?.reason || ""}"`);
            if (explainerWatchdogTimer) { clearTimeout(explainerWatchdogTimer); explainerWatchdogTimer = null; }
            speechGuard.dispose();
            turnFinalizer.dispose();
            isGeminiActive = false;
            clientWs.send(JSON.stringify({ type: "disconnected", reason: e?.reason || "closed" }));
            clientWs.close();
            if (session) { try { session.close(); } catch (_) {} session = null; }
          },
          onerror: (err: any) => {
            console.error("[WS Server] Gemini session error:", err);
            if (explainerWatchdogTimer) { clearTimeout(explainerWatchdogTimer); explainerWatchdogTimer = null; }
            speechGuard.dispose();
            turnFinalizer.dispose();
            isGeminiActive = false;
            const errMsg = err?.message || err?.toString() || "Gemini Live Session error";
            const isQuota = errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED") || errMsg.includes("quota");
            try { clientWs.send(JSON.stringify({ type: "error", error: errMsg, code: isQuota ? 429 : 500, isQuota })); } catch (_) {}
            if (session) { try { session.close(); } catch (_) {} session = null; }
          },
        },
      });

      console.log("[WS Server] Connected to Gemini bidi Socket successfully!");
      const hasHistory = activeSessionBackup.history && activeSessionBackup.history.length > 0;
      const alreadyKickedOff = !!(
        activeSessionBackup.hasKickedOff ||
        hasHistory ||
        (activeSessionBackup.teachingPhase && activeSessionBackup.teachingPhase !== "intro")
      );
      clientWs.send(JSON.stringify({
        type: "ready",
        hasHistory: !!hasHistory,
        serverKickedOff: !alreadyKickedOff,
        alreadyKickedOff,
      }));

      if (alreadyKickedOff) {
        restoreSessionOnReconnect({
          clientWs,
          session,
          activeSessionBackup,
          activeDocument,
          studentName,
          isExplainerDoc,
        });
      } else {
        dispatchKickoffWhiteboardNotes({
          clientWs,
          session,
          activeSessionBackup,
          activeDocument,
          studentName,
          grade,
          board,
          subject,
          mediumOfLearning,
          isExplainerDoc,
          lastInjectedPrompt,
        });
      }
    } catch (error: any) {
      console.error("[WS Server] Failed connecting to Gemini Live:", error);
      const errMsg = error?.message || error?.toString() || "";
      const isQuota = errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED") || errMsg.includes("quota");
      try {
        clientWs.send(JSON.stringify({ type: "error", error: "Failed to connect: " + errMsg, code: isQuota ? 429 : 500, isQuota }));
      } catch (e) {}
      return;
    }

    clientWs.on("message", (messageBuffer) => {
      speechGuard.onStudentTurn();
      handleCherryClientMessage(messageBuffer, {
        clientWs,
        session,
        isGeminiActive: () => isGeminiActive,
        setGeminiActive: (active: boolean) => {
          isGeminiActive = active;
        },
        activeSessionBackup,
        activeDocument,
        lastInjectedPrompt,
        isToolResponsePending: () => isToolResponsePending,
        setToolLock,
      });
    });

    clientWs.on("close", () => {
      console.log("[WS Server] Client disconnected from session.");
      if (explainerWatchdogTimer) { clearTimeout(explainerWatchdogTimer); explainerWatchdogTimer = null; }
      speechGuard.dispose();
      turnFinalizer.dispose();
      isGeminiActive = false;
      if (session) {
        try {
          session.close();
        } catch (e) {}
        session = null;
      }
    });
  });
}
