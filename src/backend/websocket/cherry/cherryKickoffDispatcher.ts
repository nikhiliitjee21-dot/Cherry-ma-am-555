/**
 * cherryKickoffDispatcher.ts
 * Dispatches authoritative t=0ms whiteboard notes and kick-off prompts upon session connection.
 * Guarantees the digital blackboard is never blank or stuck when a student enters the live classroom.
 *
 * Strict < 180 LOC, 100% modular.
 */

import { WebSocket } from "ws";
import { sliceMarkdownToTopics } from "../../state/explainerTopicPartitioner";
import { buildCherryKickoffPrompt } from "./cherryPrompts";
import { extractMistakeOpeningBoard } from "./cherryMistakeRevealer";
import { extractPyqOpeningBoard } from "./cherryPyqRevealer";
import { extractDoubtOpeningBoard } from "./cherryDoubtRevealer";

export interface KickoffDispatcherContext {
  clientWs: WebSocket;
  session: any;
  activeSessionBackup: any;
  activeDocument: any;
  studentName: string;
  grade: string;
  board: string;
  subject: string;
  mediumOfLearning: string;
  isExplainerDoc: boolean;
  lastInjectedPrompt: { text: string; time: number };
}

/**
 * Generates structured high-yield starter chalkboard notes with LaTeX and SVG for direct study.
 */
export function getStarterNotesForSubject(subject: string, topic?: string): string {
  const s = (subject || "").toLowerCase();
  const t = (topic || "").toLowerCase();

  if (
    t.includes("light") ||
    t.includes("optics") ||
    t.includes("reflection") ||
    t.includes("refraction") ||
    t.includes("lens") ||
    t.includes("mirror") ||
    s.includes("optics") ||
    s.includes("light")
  ) {
    return `# Light: Reflection & Refraction
\`\`\`xml
<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
  <line x1="50" y1="120" x2="450" y2="120" stroke="#38BDF8" stroke-width="3"/>
  <line x1="250" y1="20" x2="250" y2="210" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="250" y="15" fill="#FFFFFF" font-size="11" text-anchor="middle">Normal (N)</text>
  <path d="M 110 30 L 250 120" stroke="#FCD34D" stroke-width="3"/>
  <polygon points="180,75 168,70 174,82" fill="#FCD34D"/>
  <path d="M 250 120 L 390 30" stroke="#34D399" stroke-width="3"/>
  <polygon points="320,75 326,87 314,82" fill="#34D399"/>
  <text x="145" y="55" fill="#FCD34D" font-size="12" font-weight="bold">Incident Ray</text>
  <text x="355" y="55" fill="#34D399" font-size="12" font-weight="bold">Reflected Ray</text>
  <text x="250" y="145" fill="#38BDF8" font-size="12" text-anchor="middle">Plane Mirror Surface</text>
</svg>
\`\`\`
*🎯 Topic Focus: Laws of Reflection, Snell's Law & Mirror/Lens Formulas.*`;
  }

  if (s.includes("chem")) {
    return `# Chemical Reactions and Equations
\`\`\`xml
<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="30" y="50" width="130" height="90" rx="12" fill="none" stroke="#FCD34D" stroke-width="2.5" stroke-dasharray="6,4"/>
  <text x="95" y="90" fill="#FCD34D" font-size="14" font-weight="bold" text-anchor="middle">Reactants</text>
  <text x="95" y="115" fill="#FFFFFF" font-size="12" text-anchor="middle">2H₂ + O₂</text>
  <path d="M 180 95 L 290 95" stroke="#34D399" stroke-width="3" marker-end="url(#arrow)"/>
  <polygon points="290,95 278,90 278,100" fill="#34D399"/>
  <text x="235" y="80" fill="#34D399" font-size="11" font-weight="bold" text-anchor="middle">Catalyst / Heat (Δ)</text>
  <rect x="310" y="50" width="150" height="90" rx="12" fill="none" stroke="#34D399" stroke-width="2.5"/>
  <text x="385" y="90" fill="#34D399" font-size="14" font-weight="bold" text-anchor="middle">Products</text>
  <text x="385" y="115" fill="#FFFFFF" font-size="12" text-anchor="middle">2H₂O (Liquid)</text>
</svg>
\`\`\`
*🎯 Topic Focus: Reactants, Products & Law of Conservation of Mass.*`;
  }

  if (s.includes("math")) {
    return `# Quadratic Equations & Roots
\`\`\`xml
<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
  <line x1="50" y1="160" x2="450" y2="160" stroke="#FFFFFF" stroke-width="2"/>
  <line x1="250" y1="20" x2="250" y2="200" stroke="#FFFFFF" stroke-width="2"/>
  <path d="M 110 30 Q 250 230 390 30" fill="none" stroke="#FCD34D" stroke-width="3.5"/>
  <circle cx="165" cy="160" r="5" fill="#34D399"/>
  <circle cx="335" cy="160" r="5" fill="#34D399"/>
  <text x="165" y="185" fill="#34D399" font-size="12" font-weight="bold" text-anchor="middle">Root α</text>
  <text x="335" y="185" fill="#34D399" font-size="12" font-weight="bold" text-anchor="middle">Root β</text>
  <text x="250" y="45" fill="#FCD34D" font-size="13" font-weight="bold" text-anchor="middle">Parabola: y = ax² + bx + c</text>
</svg>
\`\`\`
*🎯 Topic Focus: Quadratic parabola geometry, roots & discriminant nature.*`;
  }

  if (s.includes("bio")) {
    return `# Life Processes: Photosynthesis & Energy
\`\`\`xml
<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="250" cy="110" rx="160" ry="75" fill="none" stroke="#34D399" stroke-width="2.5"/>
  <text x="250" y="80" fill="#34D399" font-size="14" font-weight="bold" text-anchor="middle">Chloroplast Organelle</text>
  <rect x="130" y="105" width="100" height="50" rx="8" fill="none" stroke="#FCD34D" stroke-width="2"/>
  <text x="180" y="135" fill="#FCD34D" font-size="11" text-anchor="middle">Light Reaction (Thylakoid)</text>
  <rect x="270" y="105" width="100" height="50" rx="8" fill="none" stroke="#FFFFFF" stroke-width="2"/>
  <text x="320" y="135" fill="#FFFFFF" font-size="11" text-anchor="middle">Calvin Cycle (Stroma)</text>
</svg>
\`\`\`
*🎯 Topic Focus: Light reaction, Calvin cycle & photochemical synthesis.*`;
  }

  // Default Physics
  return `# Newton's Laws of Motion & Momentum
\`\`\`xml
<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
  <line x1="40" y1="160" x2="460" y2="160" stroke="#FFFFFF" stroke-width="2"/>
  <rect x="170" y="80" width="120" height="80" rx="10" fill="none" stroke="#34D399" stroke-width="3"/>
  <text x="230" y="125" fill="#34D399" font-size="15" font-weight="bold" text-anchor="middle">Mass m</text>
  <path d="M 310 120 L 410 120" stroke="#FCD34D" stroke-width="3" marker-end="url(#arrow)"/>
  <polygon points="410,120 398,114 398,126" fill="#FCD34D"/>
  <text x="360" y="105" fill="#FCD34D" font-size="13" font-weight="bold" text-anchor="middle">Applied Force (F →)</text>
  <line x1="230" y1="160" x2="230" y2="210" stroke="#FB7185" stroke-width="2.5"/>
  <polygon points="230,210 225,198 235,198" fill="#FB7185"/>
  <text x="230" y="215" fill="#FB7185" font-size="10.5" font-weight="bold" text-anchor="middle">Gravitational Pull (W ↓)</text>
</svg>
\`\`\`
*🎯 Topic Focus: Force vectors, momentum change & Newton's laws.*`;
}

/**
 * Dispatches immediate t=0ms whiteboard notes and kick-off prompt to Gemini Live.
 */
export function dispatchKickoffWhiteboardNotes(ctx: KickoffDispatcherContext): void {
  const {
    clientWs,
    session,
    activeSessionBackup,
    activeDocument,
    studentName,
    grade,
    board,
    subject,
    isExplainerDoc,
    lastInjectedPrompt,
  } = ctx;

  try {
    activeSessionBackup.hasKickedOff = true;
    activeSessionBackup.lastKickoffTime = Date.now();

    // 1. Resolve notes to pre-dispatch at t=0ms
    let notesToSend = "";
    let kickoffStyle: "write_then_read" | "simultaneous_chalk_and_talk" = "write_then_read";
    if (activeDocument?.mode === "open_board") {
      const topicTitle = (activeDocument.detectedChapter || activeDocument.detectedTitle || "").trim();
      const isCustomTopic = topicTitle && !/^(Open Blackboard|Live Socratic Board|General Doubt)$/i.test(topicTitle);
      if (isCustomTopic) {
        notesToSend = `# 🎙️ ${topicTitle}\n*✍️ Cherry Ma'am ke sath step-by-step topic study shuru ho rahi hai...*`;
      } else {
        notesToSend = `# 🎙️ Live 1-on-1 Study with Cherry Ma'am\n### 💡 Aapka Personal Doubt & Concept Blackboard\n- 🎤 **Direct Voice Mode Active**: Jo bhi topic, formula ya numerical seekhna hai, seedhe mic se boliye!\n- ✍️ **Instant Chalkboard Notes**: Cherry Ma'am aapke bolte hi board par step-by-step likhkar samjhayengi.\n- 🎯 **Ask Anything**: Any concept, derivation, NCERT question, ya exam doubt!`;
      }
    } else if (activeDocument?.mode === "mistake" && activeDocument?.markdown) {
      const topicsList = sliceMarkdownToTopics(activeDocument.markdown || "", "mistake");
      const currentActiveIdx = (typeof activeSessionBackup?.activeTopicIndex === "number" && activeSessionBackup.activeTopicIndex < topicsList.length)
        ? activeSessionBackup.activeTopicIndex
        : 0;
      const fullDiagnosticContent = topicsList[currentActiveIdx] || activeDocument.markdown || "";
      notesToSend = extractMistakeOpeningBoard(fullDiagnosticContent);
    } else if (activeDocument?.mode === "pyq" && activeDocument?.markdown) {
      const topicsList = sliceMarkdownToTopics(activeDocument.markdown || "", "pyq");
      const currentActiveIdx = (typeof activeSessionBackup?.activeTopicIndex === "number" && activeSessionBackup.activeTopicIndex < topicsList.length)
        ? activeSessionBackup.activeTopicIndex
        : 0;
      const fullQuestionContent = topicsList[currentActiveIdx] || activeDocument.markdown || "";
      const qHeading = fullQuestionContent.split("\n")[0]?.replace(/^[#*\-•\s]+/, "") || `Question ${currentActiveIdx + 1}`;
      notesToSend = extractPyqOpeningBoard(fullQuestionContent, qHeading);
    } else if (activeDocument?.mode === "doubt" && activeDocument?.markdown) {
      const topicsList = sliceMarkdownToTopics(activeDocument.markdown || "", "doubt");
      const currentActiveIdx = (typeof activeSessionBackup?.activeTopicIndex === "number" && activeSessionBackup.activeTopicIndex < topicsList.length)
        ? activeSessionBackup.activeTopicIndex
        : 0;
      const fullDoubtContent = topicsList[currentActiveIdx] || activeDocument.markdown || "";
      const dHeading = fullDoubtContent.split("\n")[0]?.replace(/^[#*\-•\s]+/, "") || `Doubt ${currentActiveIdx + 1}`;
      notesToSend = extractDoubtOpeningBoard(fullDoubtContent, dHeading);
    } else if (isExplainerDoc && activeDocument?.markdown) {
      const topicsList = sliceMarkdownToTopics(activeDocument.markdown);
      if (activeSessionBackup.chunkGate) {
        activeSessionBackup.chunkGate.setTotalChunks(topicsList.length);
      }
      const curIdx = typeof activeSessionBackup.activeTopicIndex === "number" ? activeSessionBackup.activeTopicIndex : 0;
      const currentTopic = topicsList[curIdx] || activeDocument.markdown;
      const firstLine = currentTopic.split("\n")[0] || "";
      const topicTitle = firstLine.replace(/^[#*\-•\s]+/, "").trim() || `Part ${curIdx + 1}`;
      notesToSend = getStarterNotesForSubject(subject, topicTitle);
    } else {
      const topicName = activeDocument?.detectedChapter || activeDocument?.detectedTitle || activeDocument?.filename || "";
      notesToSend = getStarterNotesForSubject(subject, topicName);
    }

    if (notesToSend) {
      activeSessionBackup.whiteboardNotes = notesToSend;
      if (activeSessionBackup.chunkGate) {
        const curIdx = typeof activeSessionBackup.activeTopicIndex === "number" ? activeSessionBackup.activeTopicIndex : 0;
        activeSessionBackup.chunkGate.onTeacherWroteChunk(curIdx, notesToSend);
      }
      clientWs.send(
        JSON.stringify({
          type: "toolCall",
          toolCall: {
            functionCalls: [
              {
                id: `kickoff_notes_${Date.now()}`,
                name: "updateWhiteboard",
                args: { content: notesToSend, append: false, choreographyStyle: kickoffStyle },
              },
            ],
          },
        })
      );
      console.log(`[WS Server] Pre-dispatched structured notes to client whiteboard at t=0ms (${subject})!`);
    }

    // 2. Build and dispatch kickoff turn to Gemini Live
    const kickoffPrompt = buildCherryKickoffPrompt({
      studentName,
      grade,
      board,
      subject,
      activeDocument,
      activeSessionBackup,
    });
    lastInjectedPrompt.text = kickoffPrompt;
    lastInjectedPrompt.time = Date.now();
    const sendKickoffWithRetry = (retriesLeft = 2, delayMs = 150) => {
      try {
        session.sendClientContent({
          turns: [
            {
              role: "user",
              parts: [{ text: kickoffPrompt }],
            },
          ],
          turnComplete: true,
        });
        console.log("[WS Server] Dispatched immediate Phase 1 intro kick-off turn to Gemini Live!");
      } catch (sendErr: any) {
        if (retriesLeft > 0) {
          console.warn(`[WS Server] Kickoff turn retry in ${delayMs}ms:`, sendErr?.message || sendErr);
          setTimeout(() => sendKickoffWithRetry(retriesLeft - 1, delayMs * 2), delayMs);
        } else {
          console.error("[WS Server] Failed dispatching kickoff turn after retries:", sendErr);
        }
      }
    };
    sendKickoffWithRetry();
  } catch (err: any) {
    console.error("[WS Server] Failed dispatching kickoff whiteboard notes:", err);
  }
}
