/**
 * cherryTopicTransitionHandler.ts
 * Dedicated handler for moveToNextTopic tool calls.
 * Manages chunk advancement, topic syllabus index, and Socratic transitions.
 *
 * Strict < 100 LOC, 100% modular.
 */
import { WebSocket } from "ws";
import { sliceMarkdownToTopics } from "../../state/explainerTopicPartitioner";
import { cleanTopicHeader } from "../../../utils/boardFilter";
import { extractDoubtOpeningBoard } from "./cherryDoubtRevealer";
import { extractMistakeOpeningBoard } from "./cherryMistakeRevealer";
import { extractPyqOpeningBoard } from "./cherryPyqRevealer";

interface TopicTransitionParams {
  activeDocument: any;
  activeSessionBackup: any;
  clientWs: WebSocket;
  isExplainer: boolean;
}

export function handleTopicTransitionCall({
  activeDocument,
  activeSessionBackup,
  clientWs,
  isExplainer,
}: TopicTransitionParams): Record<string, any> {
  if (!activeDocument) {
    return { success: true, message: "Transitioned to next topic", nextPhase: "intro" };
  }

  const chunkList = sliceMarkdownToTopics(activeDocument.markdown || "");
  const maxIdx = chunkList.length - 1;
  const currentIdx = typeof activeSessionBackup.activeTopicIndex === "number" ? activeSessionBackup.activeTopicIndex : 0;

  if (currentIdx >= maxIdx) {
    return {
      success: false,
      message: "All syllabus topics completed. Call classIsComplete() to conclude.",
    };
  }

  const nextTopicIdx = currentIdx + 1;

  if (activeSessionBackup.chunkGate) {
    const gate = activeSessionBackup.chunkGate;
    const gateState = typeof gate.getState === "function" ? gate.getState() : null;

    // In Explainer Mode: allow smooth transition unless there is an active unresolved doubt
    if (isExplainer) {
      if (gateState?.hasActiveDoubt) {
        console.log(`[WS Server Gate] Blocked moveToNextTopic to Chunk ${nextTopicIdx + 1} due to active doubt in Explainer Mode.`);
        return {
          success: false,
          reason: "active_doubt",
          message: `Student has an active doubt on Chunk ${currentIdx + 1}. Address and clarify their doubt before advancing.`,
        };
      }
      console.log(`[WS Server Gate] Auto-clearing moveToNextTopic to Chunk ${nextTopicIdx + 1} for Explainer Mode.`);
    } else {
      const check = typeof gate.canAdvanceDetail === "function"
        ? gate.canAdvanceDetail(nextTopicIdx, currentIdx)
        : { allowed: gate.canAdvanceToChunk(nextTopicIdx, currentIdx) };

      if (!check.allowed) {
        if (check.reason === "needs_nudge" && typeof gate.recordTeacherNudge === "function") {
          gate.recordTeacherNudge();
        }
        console.log(`[WS Server Gate] Blocked moveToNextTopic to Chunk ${nextTopicIdx + 1}. Reason: ${check.reason || "discussion_pending"}`);
        return {
          success: false,
          reason: check.reason,
          message: check.message || `Discussion on Chunk ${currentIdx + 1} is not yet completed. Ask student: "Beta, kya ye point/formula samajh aaya?" and wait for their voice response before moving ahead.`,
        };
      }
      if (check.reason === "silence_timeout") {
        console.log(`[WS Server Gate] Auto-released moveToNextTopic to Chunk ${nextTopicIdx + 1} due to silence timeout.`);
      }
    }
  }

  activeSessionBackup.activeTopicIndex = nextTopicIdx;
  activeSessionBackup.teachingPhase = "intro";

  const nextTopicContent = chunkList[nextTopicIdx] || "";
  const nextTopicTitle = cleanTopicHeader(nextTopicContent, activeDocument.detectedSubject || "Topic", nextTopicIdx);

  let initialIntroNotes = "";
  let chunkStyle: "write_then_read" | "simultaneous_chalk_and_talk" = "write_then_read";

  if (activeDocument?.mode === "doubt") {
    const dHeading = nextTopicContent.split("\n")[0]?.replace(/^[#*\-•\s]+/, "") || `Doubt ${nextTopicIdx + 1}`;
    initialIntroNotes = extractDoubtOpeningBoard(nextTopicContent, dHeading);
  } else if (activeDocument?.mode === "mistake") {
    initialIntroNotes = extractMistakeOpeningBoard(nextTopicContent);
  } else if (activeDocument?.mode === "pyq") {
    const qHeading = nextTopicContent.split("\n")[0]?.replace(/^[#*\-•\s]+/, "") || `Question ${nextTopicIdx + 1}`;
    initialIntroNotes = extractPyqOpeningBoard(nextTopicContent, qHeading);
  } else if (isExplainer) {
    initialIntroNotes = nextTopicContent;
    chunkStyle = "write_then_read";
  }

  const notesPayload = initialIntroNotes || "";
  activeSessionBackup.whiteboardNotes = notesPayload;
  if (activeSessionBackup.chunkGate) {
    activeSessionBackup.chunkGate.onTeacherWroteChunk(nextTopicIdx, notesPayload);
  }

  const functionCalls: any[] = [
    {
      id: `auto_next_topic_${Date.now()}`,
      name: "moveToNextTopic",
      args: { topicIndex: nextTopicIdx },
    },
    {
      id: `auto_phase_intro_${Date.now()}`,
      name: "setTeachingState",
      args: { phase: "intro" },
    },
  ];

  if (notesPayload) {
    functionCalls.push({
      id: `auto_wb_topic_${Date.now()}`,
      name: "updateWhiteboard",
      args: { content: notesPayload, append: false, isCanonical: true, choreographyStyle: chunkStyle },
    });
  }

  try {
    clientWs.send(
      JSON.stringify({
        type: "syncActiveTopic",
        activeTopicIndex: nextTopicIdx,
        partNumber: nextTopicIdx + 1,
        totalParts: chunkList.length,
        title: nextTopicTitle,
        content: notesPayload,
      })
    );
    clientWs.send(JSON.stringify({ type: "phaseSync", phase: "intro" }));
  } catch (_) {}

  clientWs.send(
    JSON.stringify({
      type: "toolCall",
      toolCall: {
        functionCalls,
      },
    })
  );

  console.log(`[WS Server] Topic transitioned to ${isExplainer ? "Part" : "Part"} ${nextTopicIdx + 1}: "${nextTopicTitle}"`);

  let transitionDirective: string | undefined = undefined;
  if (isExplainer) {
    transitionDirective = `CRITICAL GROUNDING: You have successfully transitioned to Part ${nextTopicIdx + 1} of ${chunkList.length}: "${nextTopicTitle}".
1. NATURAL HUMAN TEACHER PEDAGOGICAL BRIDGE:
   - Begin with a warm, natural bridging line connecting from the previous topic:
     "Shabash beta! Pichhla topic to crystal clear ho gaya. Chalo ab board par agle part '${nextTopicTitle}' par aate hain!"
2. DIGITAL BOARD STATUS:
   The digital blackboard is already updated with Part ${nextTopicIdx + 1} notes and formulas. DO NOT wipe or duplicate initial notes!
3. STUDY LAUNCH & LINE-BY-LINE DECODING:
   - Direct student's eyes to the chalkboard: "Board par is pehli line / formula ko dhyan se dekho beta..."
   - Quote the opening statement or formula verbatim from the board, call setTeachingState(phase='concept'), and begin decoding line-by-line without dead silence!
4. STRICT PROHIBITION:
   - NEVER write or ask phantom Option A/B prediction polls in Explainer Mode!${
      nextTopicIdx + 1 === chunkList.length
        ? "\n5. FINAL SYLLABUS SEGMENT: This is the FINAL part of the syllabus notes! Teach Phase 2 ('concept'), check Phase 4 ('doubt') with the student, conduct Phase 5 ('transition' flashcard), and ONLY THEN call setTeachingState(phase='complete') and classIsComplete() to celebrate chapter graduation!"
        : ""
    }`;
  } else if (activeDocument?.mode === "doubt") {
    transitionDirective = `CRITICAL GROUNDING: You have smoothly transitioned to Doubt ${nextTopicIdx + 1} of ${chunkList.length}: "${nextTopicTitle}".
1. NATURAL HUMAN TEACHER VERBAL BRIDGE:
   - Begin with a warm 1-sentence bridging line celebrating previous doubt resolution:
     "Shabash beta! Pichhla doubt bohot badhiya se clear ho gaya. Chalo board saaf karke ab Doubt ${nextTopicIdx + 1} ('${nextTopicTitle}') solve karte hain!"
2. DIGITAL BOARD STATUS:
   The clean digital blackboard displays strictly Doubt ${nextTopicIdx + 1} problem statement (previous solution wiped clean, NO EARLY SOLUTION SPOILERS).
3. PROBLEM DECONSTRUCTION CHECKPOINT:
   - Point student's eyes to the chalkboard: "Board par is agle question ko dhyan se dekho beta..."
   - Socratic check: "Pehle mujhe ye bataiye — is question me given kya-kya hai aur hume calculate kya karna hai? Freely mic se boliye!"
4. STOP SPEAKING IMMEDIATELY to listen to student's voice attempt!
CRITICAL INSTRUCTION: DO NOT reveal the formula, calculations, or answer yet! Let student speak first, then progressively reveal the solution with updateWhiteboard(append: true)!${
  nextTopicIdx + 1 === chunkList.length
    ? "\n5. FINAL DOUBT RESOLUTION: This is the LAST doubt in the worksheet! Resolve it thoroughly, verify understanding, and celebrate complete session graduation with classIsComplete()!"
    : ""
}`;
  } else if (activeDocument?.mode === "mistake") {
    transitionDirective = `CRITICAL GROUNDING: You have smoothly transitioned to Diagnostic Problem ${nextTopicIdx + 1} of ${chunkList.length}: "${nextTopicTitle}".
1. NATURAL HUMAN TEACHER VERBAL BRIDGE:
   - Begin with a warm praise celebrating their previous diagnostic reflection:
     "Shabash beta! Pehle problem ki galti aapne bohot acche se samajh li. Chalo board saaf karke ab agla question attempt ('${nextTopicTitle}') review karte hain!"
2. DIGITAL BOARD STATUS:
   The clean digital blackboard displays strictly Problem ${nextTopicIdx + 1} student working attempt (previous solution wiped clean, NO EARLY DIAGNOSTIC SPOILERS).
3. SOCRATIC INVITATION:
   - Direct student's eyes to the board: "Board par is agle attempt ko dhyan se dekho beta..."
   - Ask what their logic was: "Is question me aapka initial approach aur formula kya tha? Freely mic se boliye!"
4. STOP SPEAKING IMMEDIATELY to listen to student's voice response!
CRITICAL INSTRUCTION: DO NOT reveal identified mistakes or correct solutions yet! Let student speak first, then progressively reveal the correction with updateWhiteboard(append: true)!${
  nextTopicIdx + 1 === chunkList.length
    ? "\n5. FINAL PROBLEM DIAGNOSTIC: This is the LAST problem in the diagnostic paper! Diagnose it thoroughly, reinforce the golden rule, and celebrate complete error graduation with classIsComplete()!"
    : ""
}`;
  } else if (activeDocument?.mode === "pyq") {
    transitionDirective = `CRITICAL GROUNDING: You have smoothly transitioned to Board Exam Question ${nextTopicIdx + 1} of ${chunkList.length}: "${nextTopicTitle}".
1. NATURAL HUMAN TEACHER VERBAL BRIDGE:
   - Begin with a warm praise and transition line:
     "Shabash beta! Pichhla question humne examiner ki tarah full marks ke sath decode kar liya. Chalo board saaf karke ab agla Board Question ('${nextTopicTitle}') dekhte hain!"
2. DIGITAL BOARD STATUS:
   The clean digital blackboard displays strictly Question ${nextTopicIdx + 1} problem statement & marks weightage (previous solutions wiped clean, NO EARLY ANSWER KEY LEAKS).
3. EXAMINER CHALLENGE:
   - Direct eyes to the chalkboard: "Board par is actual board problem statement ko dhyan se dekho beta..."
   - Challenge them: "Exam hall me is question ko dekh kar aapka pehla step kya hota? Freely mic se boliye, examiner ki tarah step-marking decode karte hain!"
4. STOP SPEAKING IMMEDIATELY to listen to student's voice attempt!
CRITICAL INSTRUCTION: DO NOT reveal the step-marking scheme, formula, or examiner trap yet! Let student speak first, then reveal Step 1 marking in your next turn with updateWhiteboard(append: true)!${
  nextTopicIdx + 1 === chunkList.length
    ? "\n5. FINAL EXAM QUESTION: This is the LAST question in this PYQ paper! Decode it thoroughly, award final marks, and celebrate complete paper mastery with classIsComplete()!"
    : ""
}`;
  }

  return {
    success: true,
    activeTopicIndex: nextTopicIdx,
    partNumber: nextTopicIdx + 1,
    totalParts: chunkList.length,
    activeTopicTitle: nextTopicTitle,
    activeTopicSourceContent: nextTopicContent,
    directive: transitionDirective,
  };
}
