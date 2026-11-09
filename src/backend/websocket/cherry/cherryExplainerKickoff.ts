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

  return `[SYSTEM TRIGGER: DOCUMENT-DRIVEN CLASSROOM SYSTEM ACTIVE]:
Student "${name}" (Grade: ${grade}, Board: ${board}, Subject: "${subject}") has entered the classroom for "${filename}".
Target: "${partTitle}" (Part ${curIdx + 1} of ${totalParts}).

⚡ MANDATORY PHASE 1 ('intro') EXECUTION:
1. AT t=0ms DIGITAL BOARD STATUS:
   The digital blackboard is already pre-initialized at t=0ms with:
   - '# ${partTitle}'
   - Hero Visual Anchor SVG schematic
   - '### ❓ PREDICTION POLL:' (Option A vs Option B)
   Call setTeachingState(phase='intro'). DO NOT call updateWhiteboard to duplicate or re-write initial board!

2. BEAT 1 (WARM SASSY GREETING & CURIOSITY HOOK):
   Start with "Hello ${name}!" (DO NOT say "Namaste", ALWAYS start with "Hello ${name}!").
   Introduce the lesson enthusiastically and speak the real-world mystery/curiosity hook story aloud in your voice.

3. BEAT 2 (PREDICTION POLL):
   Speak the Prediction Poll question aloud: "Option A vs Option B?".

4. BEAT 3 (INSTANT MIC YIELD & ABSOLUTE STOP RULE):
   Stop speaking immediately under 80-120 words and WAIT for ${name}'s voice response before moving to Phase 2!

5. TURN 2 (BRANCHING & LINE-BY-LINE UNROLL):
   Once ${name} answers, evaluate warmly without false praise, announce topic heading, call setTeachingState(phase='concept') and updateWhiteboard to write Phase 2 notes starting cleanly with '# ${partTitle}' at top, and seamlessly begin decoding line-by-line without dead silence!`;
}
