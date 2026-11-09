/**
 * scripts/test-flashcard-transition-harmony.ts
 * Dedicated Unit & Regression Test Suite for Phase 5 Transition Harmony & Semantic Flashcard Recall.
 *
 * Verifies:
 * 1. "ok" / "okay" in Phase 5 transition triggers SECTION_TRANSITION_CONFIRMED, NOT "FORGOT".
 * 2. "theek hai aage badho" triggers clean topic advancement without flashcard popup reprimand.
 * 3. Final topic in Phase 5 triggers FINAL_SECTION_MASTERED graduation cleanly.
 * 4. Actual forgot phrases ("nahi pata", "bhool gaya") correctly evaluate to "forgot".
 * 5. Academic keyword responses correctly evaluate to "full" recall.
 * 6. Zero false FORGOT feedback generated on short conversational phrases.
 *
 * Strict < 150 LOC, 100% modular.
 */

import { classifyRetrievalRecall, getRetrievalFeedback } from "../src/utils/retrievalPracticeEngine";
import { isClarityConfirmed } from "../src/utils/socraticEscalationEngine";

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

console.log("=== SUITE 10: Phase 5 Transition Harmony & Semantic Recall Tests ===");

// Test 1: Conversational affirmations in transition phase
const shortAffirms = ["ok", "okay", "theek hai", "ji ma'am", "haan", "yes", "theek hai aage badho"];
for (const phrase of shortAffirms) {
  const isAffirmative = isClarityConfirmed(phrase);
  assert(isAffirmative === true, `Phrase '${phrase}' recognized as affirmative transition signal`);

  const recall = classifyRetrievalRecall(phrase);
  assert(recall !== "forgot", `Phrase '${phrase}' does NOT evaluate to 'forgot' (evaluates to '${recall}')`);
}

// Test 2: Real forgot phrases evaluate to 'forgot'
const forgotPhrases = ["nahi pata", "bhool gaya", "yaad nahi", "no idea", "pata nahi"];
for (const phrase of forgotPhrases) {
  const recall = classifyRetrievalRecall(phrase);
  assert(recall === "forgot", `Explicit forgot phrase '${phrase}' evaluates to 'forgot'`);
}

// Test 3: Academic answers with keywords evaluate to full/partial recall
const academicAnswer = "Force is equal to mass multiplied by acceleration.";
const recallWithKeywords = classifyRetrievalRecall(academicAnswer, ["mass", "acceleration"]);
assert(recallWithKeywords === "full", "Academic answer with matching keywords evaluates to 'full'");

const partialAnswer = "Force is related to acceleration.";
const recallPartial = classifyRetrievalRecall(partialAnswer, ["mass", "acceleration"]);
assert(recallPartial === "partial", "Academic answer with single keyword evaluates to 'partial'");

// Test 4: Feedback messaging alignment
const fullFeedback = getRetrievalFeedback("full");
assert(fullFeedback.includes("mastery"), "Full recall feedback celebrates mastery");

const forgotFeedback = getRetrievalFeedback("forgot", "F = m * a");
assert(forgotFeedback.includes("F = m * a"), "Forgot feedback gently provides the correct formula");

// Test 5: Handshake Event Generation Simulation for "ok" in Transition Phase
function simulateTransitionHandshake(speech: string, isLastTopic: boolean) {
  const isAffirmative = isClarityConfirmed(speech);
  if (isAffirmative) {
    if (isLastTopic) {
      return `[SYSTEM_EVENT: FINAL_SECTION_MASTERED]: Student confirmed final topic clarity ("${speech}").`;
    }
    return `[SYSTEM_EVENT: SECTION_TRANSITION_CONFIRMED]: Student confirmed readiness to advance ("${speech}").`;
  }
  const recall = classifyRetrievalRecall(speech);
  return `[SYSTEM_EVENT: RETRIEVAL_RESPONSE_RECEIVED]: Evaluated Recall: ${recall.toUpperCase()}`;
}

const simOk = simulateTransitionHandshake("ok", false);
assert(simOk.includes("SECTION_TRANSITION_CONFIRMED"), "Simulation: 'ok' triggers SECTION_TRANSITION_CONFIRMED");
assert(!simOk.includes("FORGOT"), "Simulation: 'ok' NEVER contains FORGOT");

const simFinal = simulateTransitionHandshake("theek hai", true);
assert(simFinal.includes("FINAL_SECTION_MASTERED"), "Simulation: 'theek hai' on final topic triggers FINAL_SECTION_MASTERED");

const simForgot = simulateTransitionHandshake("nahi pata", false);
assert(simForgot.includes("FORGOT"), "Simulation: 'nahi pata' correctly records FORGOT recall");

console.log(`\n========================================`);
console.log(`TRANSITION HARMONY TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log(`========================================`);

if (failed > 0) {
  process.exit(1);
}
