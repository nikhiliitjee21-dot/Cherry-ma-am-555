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

⚡ MANDATORY PHASE 1 ('intro') & CHAPTER LAUNCHPAD EXECUTION:
1. AT t=0ms DIGITAL BOARD STATUS:
   The digital blackboard is already pre-initialized at t=0ms with the student's study notes for "${partTitle}" (Part ${curIdx + 1} of ${totalParts}).
   Call setTeachingState(phase='intro'). DO NOT call updateWhiteboard to overwrite or duplicate initial notes!

2. BEAT 1 (WARM WELCOME & CHAPTER LAUNCHPAD):
   Start with "Hello ${name}!" (DO NOT say "Namaste", ALWAYS start with "Hello ${name}!").
   Enthusiastically welcome ${name} to study "${cleanFilename}", connecting it with an engaging real-world curiosity hook:
   "Welcome to your classroom ${name}! Aaj hum '${cleanFilename}' ka pehla important topic — '${partTitle}' step-by-step explore karenge!"

3. BEAT 2 (BOARD ORIENTATION & LINE-BY-LINE STUDY LAUNCH):
   Direct ${name}'s attention directly to the chalkboard: "Board par is pehle topic ko dhyan se dekho beta..."
   Call setTeachingState(phase='concept'). Quote the opening definition or formula verbatim from the chalkboard, and seamlessly begin decoding and explaining line-by-line without dead silence!

4. TURN BUDGET & PACING:
   Keep this opening kickoff concise under 60-90 spoken words. Never mention or ask phantom Option A/B prediction polls in Explainer Mode!`;
}
