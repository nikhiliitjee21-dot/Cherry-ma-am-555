/**
 * cherryWhiteboardHandler.ts
 * Dedicated handler for updateWhiteboard tool calls.
 * Enforces append protections, content sanitation, and smart board merges.
 *
 * Strict < 120 LOC, 100% modular.
 */
import { WebSocket } from "ws";
import { stripPredictionPollsFromText } from "../../state/sessionStore";
import { sliceMarkdownToTopics } from "../../state/explainerTopicPartitioner";
import { smartMergeWhiteboardNotes, sanitizeRawBoardData } from "../../../utils/boardFilter";
import { detectTeachingPhaseFromContent } from "../../../utils/teachingPhaseEngine";

interface WhiteboardHandlerParams {
  fc: any;
  activeSessionBackup: any;
  clientWs: WebSocket;
  isExplainer: boolean;
  activeDocument?: any;
}

export function handleWhiteboardUpdateCall({
  fc,
  activeSessionBackup,
  clientWs,
  isExplainer,
  activeDocument,
}: WhiteboardHandlerParams): { success: boolean; message: string; appendEnforced: boolean } {
  const { args } = fc;
  const contentVal = args?.content;
  const curPhase = (activeSessionBackup.teachingPhase || "intro").toLowerCase();

  // Validate incoming chunk with discussion gate
  if (activeSessionBackup.chunkGate && typeof contentVal === "string" && contentVal.trim()) {
    const gateCheck = activeSessionBackup.chunkGate.inspectIncomingWhiteboard(
      contentVal,
      !!args?.append,
      undefined,
      args?.choreographyStyle
    );
    if (!gateCheck.allowed) {
      console.warn(`[WS Server Gate] Discussion gate notice: ${gateCheck.reason}`);
    }
  }

  const isDoubtPhase = curPhase === "doubt";
  const isExamplePhase = curPhase === "example";
  const isTransitionPhase = curPhase === "transition";
  const isConceptSubBeat =
    curPhase === "concept" &&
    typeof contentVal === "string" &&
    /Key Concept|💡|Formula|📐|Reaction|⚗️|Equation/i.test(contentVal);

  const isAppendProtectedPhase = isDoubtPhase || isExamplePhase || isConceptSubBeat || isTransitionPhase;
  const isAppendProtectedContent =
    (typeof contentVal === "string" && (contentVal.includes("<svg") || contentVal.includes("<diagram") || contentVal.includes("### 🎨"))) ||
    (typeof activeSessionBackup.whiteboardNotes === "string" && (activeSessionBackup.whiteboardNotes.includes("<svg") || activeSessionBackup.whiteboardNotes.includes("<diagram"))) ||
    (typeof contentVal === "string" &&
      (contentVal.includes("COGNITIVE BREAKDOWN") ||
        contentVal.includes("DOUBT SOLVER") ||
        contentVal.toLowerCase().includes("### 🔍 doubt") ||
        contentVal.toLowerCase().includes("example") ||
        contentVal.toLowerCase().includes("numerical") ||
        contentVal.includes("TRAP ALERT") ||
        contentVal.includes("FLASHCARD") ||
        contentVal.includes("CHECKPOINT") ||
        contentVal.includes("FINAL VERDICT")));

  const isExampleContent =
    typeof contentVal === "string" &&
    (contentVal.toLowerCase().includes("worked example") ||
      contentVal.toLowerCase().includes("worked numerical") ||
      /\bstep[-\s]*\d+\b/i.test(contentVal) ||
      contentVal.includes("TRAP ALERT") ||
      contentVal.toLowerCase().includes("given data") ||
      /\\implies|\\therefore/i.test(contentVal));

  // Auto-advance teaching phase dynamically based on written whiteboard content ONLY in non-explainer open modes.
  // In Explainer Mode, the phase is governed strictly by deliberate teacher transitions and student dialogue.
  if (!isExplainer) {
    const detectedPhase = detectTeachingPhaseFromContent(String(contentVal || ""), curPhase);
    const phaseOrder = ["intro", "concept", "example", "doubt", "transition", "complete"];
    if (phaseOrder.indexOf(detectedPhase) > phaseOrder.indexOf(curPhase)) {
      console.log(`[WS Server] Auto-advancing teachingPhase: ${curPhase} -> ${detectedPhase}`);
      activeSessionBackup.teachingPhase = detectedPhase;
      clientWs.send(
        JSON.stringify({
          type: "toolCall",
          toolCall: {
            functionCalls: [{ id: `auto_phase_${Date.now()}`, name: "setTeachingState", args: { phase: detectedPhase } }],
          },
        })
      );
    }
  }


  const isExplicitReplace = args?.append === false;
  let effectiveAppend = !isExplicitReplace && !!args?.append;
  // In Explainer Mode: NEVER force append=true if args.append is explicitly false or canonical chunk update!
  // Anti-Dump Protocol: Exactly ONE chunk must be on the board at a time.
  if (!isExplainer && !isExplicitReplace && (isAppendProtectedPhase || isAppendProtectedContent || isExampleContent)) {
    if (!effectiveAppend) {
      console.log("[WS Server] Phase 2/3/4 Guard: Enforcing append=true to preserve previous theory/formulas!");
      effectiveAppend = true;
      if (fc.args) {
        fc.args.append = true;
      }
    }
  }

  let activeChunkContent = "";
  if (isExplainer && activeDocument?.markdown) {
    const topicsList = sliceMarkdownToTopics(activeDocument.markdown);
    const curIdx = typeof activeSessionBackup.activeTopicIndex === "number" ? activeSessionBackup.activeTopicIndex : 0;
    activeChunkContent = stripPredictionPollsFromText(topicsList[curIdx] || activeDocument.markdown || "");
    if (!activeSessionBackup.whiteboardNotes && activeChunkContent) {
      activeSessionBackup.whiteboardNotes = activeChunkContent;
    }
  }

  const effectiveContent =
    typeof contentVal === "string" && contentVal.trim().length > 0
      ? contentVal
      : isExplainer
      ? activeChunkContent
      : "";

  if (effectiveContent) {
    let cleanContent = sanitizeRawBoardData(effectiveContent);
    if (isExplainer) {
      cleanContent = stripPredictionPollsFromText(cleanContent);
    }
    if (fc.args) {
      fc.args.content = cleanContent;
    }

    const prevNotes = activeSessionBackup.whiteboardNotes || activeChunkContent || "";
    let nextNotes = (isExplainer && !effectiveAppend)
      ? cleanContent
      : smartMergeWhiteboardNotes(
          prevNotes,
          cleanContent,
          effectiveAppend,
          activeSessionBackup.teachingPhase,
          isExplainer
        );
    if (isExplainer) {
      nextNotes = stripPredictionPollsFromText(nextNotes);
      if (activeChunkContent && !nextNotes.trim()) {
        nextNotes = activeChunkContent;
      }
    }

    activeSessionBackup.whiteboardNotes = nextNotes;
    if (fc.args) {
      fc.args.content = nextNotes;
      fc.args.append = false;
      fc.args.isCanonical = true;
    }
    if (activeSessionBackup.chunkGate) {
      const curIdx = typeof activeSessionBackup.activeTopicIndex === "number" ? activeSessionBackup.activeTopicIndex : 0;
      activeSessionBackup.chunkGate.onTeacherWroteChunk(curIdx, nextNotes);
    }
    console.log("[WS Server] Synchronized whiteboardNotes. Length:", activeSessionBackup.whiteboardNotes.length);
  }

  let responseMessage = "Whiteboard updated successfully. Continue your turn without repeating previously spoken text.";
  if (isExplainer) {
    const curPhase = (activeSessionBackup.teachingPhase || "concept").toLowerCase();
    if (curPhase === "concept" || curPhase === "example") {
      responseMessage =
        "Whiteboard notes are now visible on the student's screen! " +
        "MANDATORY VERBAL TEACHING DIRECTIVE: Speak aloud now without dead silence. " +
        "Walk the student through the notes line-by-line: quote each key definition or formula verbatim from the board, " +
        "explain the underlying intuition and 1 real-world daily-life example in warm, friendly Hinglish, highlight common exam traps ('Dhyan se dekho beta!'), " +
        "and conclude your explanation turn by asking: 'Kya board ke ye saare concept points bilkul achhe se clear hue beta? Koi chota sa bhi doubt ho to freely poochho!'. " +
        "STOP SPEAKING IMMEDIATELY after asking this check-in question and WAIT for the student's voice input. Do NOT call any tools until the student speaks!";
    } else if (curPhase === "doubt") {
      responseMessage =
        "Doubt clarification is now on the board! Explain this resolution verbally, give a step-by-step hint, and ask: " +
        "'Kya abhi ye point crystal clear hua beta, ya koi aur doubt hai?' Then wait for student voice input.";
    } else if (curPhase === "transition") {
      responseMessage =
        "Quick Retrieval Flashcard is on the board! Speak aloud the 10-second recall challenge and WAIT for the student's answer.";
    }
  }

  return {
    success: true,
    message: responseMessage,
    appendEnforced: effectiveAppend,
  };
}
