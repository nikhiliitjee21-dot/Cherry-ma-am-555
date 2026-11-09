/**
 * scripts/test-explainer-flow-verification.ts
 * End-to-end verification of Cherry Ma'am's Explainer Mode Teaching System
 * cloned from Test-ai-tutor- reference repository.
 *
 * Strict < 180 LOC, 100% modular.
 */
import {
  sliceMarkdownToTopics,
  generateSourceContentBlock,
  buildTopicsVerbatimSourceOfTruth,
} from "../src/backend/state/explainerTopicPartitioner";
import { buildExplainerSystemInstruction } from "../src/backend/websocket/cherry/cherryExplainerSystemInstruction";
import { buildSegmentedExplainerKickoffPrompt } from "../src/backend/websocket/cherry/cherryExplainerKickoff";
import { handleTopicTransitionCall } from "../src/backend/websocket/cherry/cherryTopicTransitionHandler";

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

console.log("=== SUITE 1: Topic Partitioner & Source of Truth ===");

const sampleSyllabus = `# Newton's Laws of Motion
An object remains at rest unless acted upon by a net external force.
Formula: F = ma where:
- F is Force in Newtons (N)
- m is mass in kg
- a is acceleration in m/s^2

# Work, Energy and Power
Work done is the dot product of Force and Displacement.
Formula: W = F d \\cos\\theta
Unit is Joules (J).

# Law of Conservation of Energy
Energy can neither be created nor destroyed; it can only be transformed from one form to another.`;

const topics = sliceMarkdownToTopics(sampleSyllabus);
assert(topics.length === 3, `Slices markdown into 3 parts (got ${topics.length})`);
assert(topics[0].includes("Newton's Laws"), "Part 1 contains Newton's Laws");
assert(topics[1].includes("Work, Energy"), "Part 2 contains Work & Energy");
assert(topics[2].includes("Conservation of Energy"), "Part 3 contains Conservation of Energy");

const part1Block = generateSourceContentBlock(topics[0], 0);
assert(part1Block.startsWith("# Newton's Laws of Motion"), "Source content starts cleanly with # [Topic Title]");
assert(part1Block.includes("Formula: F = ma"), "Contains formula intact without broken formatting");

const sourceOfTruth = buildTopicsVerbatimSourceOfTruth(topics);
assert(sourceOfTruth.includes("=== VERBATIM SOURCE OF TRUTH FOR PART 1 ==="), "Includes Part 1 Verbatim Source of Truth header");
assert(sourceOfTruth.includes("=== VERBATIM SOURCE OF TRUTH FOR PART 2 ==="), "Includes Part 2 Verbatim Source of Truth header");
assert(sourceOfTruth.includes("=== VERBATIM SOURCE OF TRUTH FOR PART 3 ==="), "Includes Part 3 Verbatim Source of Truth header");

console.log("\n=== SUITE 2: Explainer System Instruction & State Machine Reaction Matrix ===");

const systemInstruction = buildExplainerSystemInstruction({
  filename: "Physics_Chapter_5.md",
  currentActiveIdx: 0,
  totalTopics: topics.length,
  activeTopicContent: topics[0],
});

assert(systemInstruction.includes("[IMPROVED PEDAGOGICAL WORKFLOW: SEGMENTED DOCUMENT-DRIVEN CLASSROOM SYSTEM]"), "Contains Test-ai-tutor- authentic heading");
assert(systemInstruction.includes("PHASE 1 ('intro'"), "Contains Phase 1 State Machine specification");
assert(systemInstruction.includes("### ❓ PREDICTION POLL:"), "Includes Prediction Poll specification");
assert(systemInstruction.includes("MERGED PHASE PROCESSING PROTOCOL ('concept' & 'example')"), "Contains seamless merged Phase 2 & 3 specification");
assert(systemInstruction.includes("Deep Knowledge & Real Examples Expansion"), "Requires deep knowledge real-world expansion");
assert(systemInstruction.includes("PHASE 4 ('doubt'"), "Includes Phase 4 Reverse Checkpoints & Hint Ladder");
assert(systemInstruction.includes("PHASE 5 ('transition'"), "Includes Phase 5 10-Second Flashcard Challenge");
assert(!systemInstruction.includes("Strict Zero-Poll"), "Eliminated legacy zero-poll restriction");
assert(systemInstruction.includes("🛑 STRICT GUARDRAILS & CORE RULES:"), "Includes Strict Guardrails header");
assert(systemInstruction.includes("1. Active Topic Mastery:"), "Includes Guardrail 1: Active Topic Mastery");
assert(systemInstruction.includes("2. Order of Execution:"), "Includes Guardrail 2: Order of Execution");
assert(systemInstruction.includes("3. Tone & Language:"), "Includes Guardrail 3: Tone & Language");
assert(systemInstruction.includes("4. Micro-Turn & Audio Brevity Law"), "Includes Guardrail 4: Micro-Turn & Audio Brevity Law");
assert(systemInstruction.includes("5. DYNAMIC LANGUAGE & REGIONAL DIALECT ADAPTATION PROTOCOL"), "Includes Guardrail 5: Dynamic Dialect Adaptation");
assert(systemInstruction.includes("6. VOICE-BOARD TYPEWRITER SYNCHRONIZATION PROTOCOL"), "Includes Guardrail 6: Typewriter Synchronization");
assert(systemInstruction.includes("7. Merged Phase Board Writing & Seamless Flow Rule"), "Includes Guardrail 7: Merged Phase Seamless Flow");
assert(systemInstruction.includes("8. Phase 4 Doubt Closing Rule"), "Includes Guardrail 8: Doubt Closing Rule");
assert(systemInstruction.includes("9. Playful Discipline & Off-Topic Redirection Rule"), "Includes Guardrail 9: Playful Discipline Rule");
assert(systemInstruction.includes("10. Mandatory Line-by-Line Analytical Text-Decoding Rule"), "Includes Guardrail 10: Mandatory Line-by-Line Rule");
assert(systemInstruction.includes("11. Student Interruption & Context Resumption Protocol"), "Includes Guardrail 11: Interruption & Context Resumption");
assert(systemInstruction.includes("Greet the student enthusiastically and initiate Phase 1 ('intro') of Part 1 for 'Physics_Chapter_5.md' now!"), "Includes exact Part 1 kickoff trigger");

console.log("\n=== SUITE 3: Explainer Kickoff Dispatcher ===");

const kickoffPrompt = buildSegmentedExplainerKickoffPrompt({
  name: "Aarav",
  grade: "Class 10",
  board: "CBSE",
  subject: "Physics",
  curIdx: 0,
  totalParts: 3,
  partTitle: "Newton's Laws of Motion",
  partContent: topics[0],
  filename: "Physics_Chapter_5.md",
});

assert(kickoffPrompt.includes("Student \"Aarav\""), "Injects student name into kickoff");
assert(kickoffPrompt.includes("Part 1 of 3"), "Anchors current part number and total parts");
assert(kickoffPrompt.includes("PREDICTION POLL"), "Instructs t=0ms Hero SVG and Prediction Poll");
assert(kickoffPrompt.includes("ABSOLUTE STOP RULE"), "Enforces mic yield to wait for student answer");

console.log("\n=== SUITE 4: Topic Transition & Next Syllabus Segment ===");

const mockSession: any = {
  activeTopicIndex: 0,
  teachingPhase: "concept",
  whiteboardNotes: "Previous notes",
};

const fakeWs: any = {
  send: () => {},
};

const transitionRes = handleTopicTransitionCall({
  activeDocument: { filename: "Physics_Chapter_5.md", markdown: sampleSyllabus },
  activeSessionBackup: mockSession,
  clientWs: fakeWs,
  isExplainer: true,
});

assert(transitionRes.success === true, "Topic transition returns success = true");
assert(mockSession.activeTopicIndex === 1, `activeTopicIndex incremented to 1 (got ${mockSession.activeTopicIndex})`);
assert(mockSession.teachingPhase === "intro", `teachingPhase reset to 'intro' for Part 2 (got ${mockSession.teachingPhase})`);
assert(transitionRes.partNumber === 2, "Transitioned to partNumber 2");
assert(transitionRes.directive?.includes("Part 2 of 3"), "Transition directive anchors Gemini Live to Part 2 of 3");

console.log(`\n========================================`);
console.log(`TOTAL: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log(`========================================`);

if (failed > 0) {
  process.exit(1);
}
