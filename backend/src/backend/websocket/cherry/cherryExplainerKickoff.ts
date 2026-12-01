/**
 * cherryExplainerKickoff.ts
 * Clean modular Explainer Kickoff Dispatcher for Cherry Ma'am.
 * Faithfully cloned from Test-ai-tutor- reference architecture.
 *
 * Strict < 120 LOC, 100% modular.
 */

export interface SegmentedExplainerKickoffContext {
  name: string;
  grade: string;
  board: string;
  subject: string;
  curIdx: number;
  totalParts: number;
  partTitle: string;
  partContent: string;
  filename: string;
}

export function buildSegmentedExplainerKickoffPrompt(
  ctx: SegmentedExplainerKickoffContext
): string {
  const { name, grade, board, subject, curIdx, totalParts, partTitle, filename } = ctx;

  const cleanFilename = (filename || "")
    .replace(/^YouTube:\s*/i, "")
    .replace(/\s*\(ID:\s*[a-zA-Z0-9_-]{11}\)/gi, "")
    .replace(/\.[a-zA-Z0-9]+$/, "")
    .replace(/_/g, " ")
    .trim() || partTitle || "Syllabus Notes";

  return `[SYSTEM TRIGGER: DOCUMENT-DRIVEN CLASSROOM SYSTEM ACTIVE]:
Student "${name}" (Grade: ${grade}, Board: ${board}, Subject: "${subject}") has entered the classroom for "${cleanFilename}".
Target: "${partTitle}" (Part ${curIdx + 1} of ${totalParts}).

⚡ CLEAN OPENING KICKOFF FLOW (SINGLE ACTION TURN):
1. DIGITAL BOARD STATUS:
   The digital blackboard is already pre-initialized at t=0ms with the student's authentic notes for "${partTitle}" (Part ${curIdx + 1} of ${totalParts}).
   DO NOT call updateWhiteboard to overwrite or rewrite these notes!

2. SPOKEN AUDIO EXECUTION (SPEAK IMMEDIATELY):
   - Greet warmly: "Hello ${name}!" (DO NOT say "Namaste", ALWAYS start with "Hello ${name}!").
   - Share a 1-sentence real-world curiosity hook connecting to today's topic:
     "Welcome to your classroom ${name}! Aaj hum '${cleanFilename}' ka pehla important topic — '${partTitle}' step-by-step explore karenge!"
   - Direct ${name}'s eyes to the chalkboard: "Board par is pehle topic aur formulas ko dhyan se dekho beta..."
   - Call setTeachingState(phase='concept') ONCE to formally launch the lesson.
   - Quote the opening definition or formula verbatim from the chalkboard, and smoothly begin verbally decoding it line-by-line in friendly Hinglish!

3. TURN BUDGET:
   Keep this opening spoken turn natural and concise (60-90 words). Focus on spoken delivery!`;
}
