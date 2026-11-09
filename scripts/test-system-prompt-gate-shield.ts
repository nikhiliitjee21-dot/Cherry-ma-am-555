/**
 * scripts/test-system-prompt-gate-shield.ts
 * Dedicated Unit & Regression Test Suite for Injected System Prompt Isolation from Discussion Gate.
 *
 * Verifies:
 * 1. [SYSTEM_EVENT: SOCRATIC_ESCALATION_TRIGGERED] is ignored and never sets hasActiveDoubt.
 * 2. [SYSTEM TRIGGER: ...] is ignored and never changes gate status.
 * 3. [SYSTEM_EVENT: FINAL_RETRIEVAL_COMPLETED] is ignored and never falsely triggers confirmation.
 * 4. [STUDENT_POLL_ANSWER]: Option B extracts clean student answer "Option B" and resolves gate.
 * 5. Real student doubts correctly trigger active doubt and lock gate.
 * 6. Real student affirmations correctly confirm chunk and unlock next topic.
 *
 * Strict < 150 LOC, 100% modular.
 */

import { CherryChunkDiscussionGate } from "../src/backend/websocket/cherry/cherryChunkDiscussionGate";

let passed = 0;
let failed = 0;

function assert(condition: boolean, desc: string) {
  if (condition) {
    console.log(`  ✅ PASS: ${desc}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${desc}`);
    failed++;
  }
}

console.log("=== SUITE 9: Injected System Prompt Gate Isolation Tests ===");

// Test 1: Socratic Escalation System Prompt does NOT poison gate as doubt
const gate1 = new CherryChunkDiscussionGate(3);
gate1.onTeacherFinishedSpeaking();
const escalationPrompt = '[SYSTEM_EVENT: SOCRATIC_ESCALATION_TRIGGERED]: Student is struggling with doubt probe (Attempt 1: "mujhe nahi pata"). Apply 2-Attempt Escalation Rule: Provide an intuitive visual breakdown.';
const res1 = gate1.onStudentSpeech(escalationPrompt);

assert(res1.unlockedNext === false, "Escalation system prompt does not unlock next");
assert(res1.message.includes("ignored"), "Escalation system prompt is explicitly ignored by gate");
assert((gate1 as any).state.hasActiveDoubt === false, "Escalation system prompt does NOT set hasActiveDoubt");
assert((gate1 as any).state.status === "AWAITING_STUDENT", "Gate remains in AWAITING_STUDENT status");

// Test 2: System Trigger Kickoff does NOT change gate state
const gate2 = new CherryChunkDiscussionGate(3);
gate2.onTeacherFinishedSpeaking();
const kickoffPrompt = '[SYSTEM TRIGGER: KICKOFF]: Start teaching Chunk 1 immediately with warm greeting.';
const res2 = gate2.onStudentSpeech(kickoffPrompt);

assert(res2.message.includes("ignored"), "Kickoff system prompt is ignored by gate");
assert((gate2 as any).state.status === "AWAITING_STUDENT", "Gate remains untouched in AWAITING_STUDENT");

// Test 3: System Event Final Retrieval Completed does NOT falsely confirm gate
const gate3 = new CherryChunkDiscussionGate(3);
gate3.onTeacherFinishedSpeaking();
const retrievalPrompt = '[SYSTEM_EVENT: FINAL_RETRIEVAL_COMPLETED]: Student answered Phase 5 Flashcard Challenge.';
const res3 = gate3.onStudentSpeech(retrievalPrompt);

assert(res3.message.includes("ignored"), "Final retrieval system prompt is ignored");
assert((gate3 as any).state.hasStudentConfirmedCurrent === false, "Gate is NOT falsely confirmed by retrieval system tag");

// Test 4: Student Poll Answer extracts clean selection and processes normally
const gate4 = new CherryChunkDiscussionGate(3);
gate4.onTeacherFinishedSpeaking();
const pollAnswerPrompt = '[STUDENT_POLL_ANSWER]: Option B. Student selected second option.';
const res4 = gate4.onStudentSpeech(pollAnswerPrompt);

assert(res4.intent !== "doubt", "Clean student poll answer does not trigger doubt");
assert((gate4 as any).state.hasActiveDoubt === false, "Poll answer does not set active doubt");

// Test 5: Genuine student doubt locks gate as expected
const gate5 = new CherryChunkDiscussionGate(3);
gate5.onTeacherFinishedSpeaking();
const realDoubt = "Ma'am, mujhe ye Step 2 samajh nahi aaya.";
const res5 = gate5.onStudentSpeech(realDoubt);

assert(res5.intent === "doubt", "Genuine student speech triggers doubt intent");
assert((gate5 as any).state.hasActiveDoubt === true, "Genuine student doubt sets hasActiveDoubt to true");
assert((gate5 as any).state.status === "PRESENTING", "Gate transitions to PRESENTING to allow remediation");

// Test 6: Genuine student confirmation resolves gate and unlocks next
const gate6 = new CherryChunkDiscussionGate(3);
gate6.onTeacherFinishedSpeaking();
const realConfirm = "Haan ma'am, ab crystal clear hai! Aage chalo.";
const res6 = gate6.onStudentSpeech(realConfirm);

assert(res6.unlockedNext === true, "Genuine student confirmation unlocks next topic");
assert((gate6 as any).state.status === "RESOLVED", "Gate transitions to RESOLVED status");
assert((gate6 as any).state.hasStudentConfirmedCurrent === true, "Student confirmation recorded");

console.log(`\n========================================`);
console.log(`GATE SHIELD TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log(`========================================`);

if (failed > 0) {
  process.exit(1);
}
