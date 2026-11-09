/**
 * scripts/test-typewriter-freeze-prevention.ts
 * Dedicated Unit & Regression Test Suite for Typewriter Audio-Gate & Freeze Prevention.
 *
 * Verifies:
 * 1. evaluateAudioGate releases immediately (hold: false) when sessionState === "speaking", even at volume = 0.
 * 2. evaluateAudioGate holds when sessionState !== "speaking" and volume < VOCAL_AUDIO_THRESHOLD.
 * 3. evaluateVocalSyncState returns isVocalActive: true when sessionState === "speaking".
 * 4. calculateTargetCps maintains speech envelope (12–20 CPS) during active speaking even with quiet audio.
 * 5. Typewriter step engine advances smoothly without premature completion lockup.
 *
 * Strict < 150 LOC, 100% modular.
 */

import { evaluateAudioGate, createAudioGateState } from "../src/components/chalkTypewriter/typewriterAudioGate";
import { evaluateVocalSyncState } from "../src/components/chalkTypewriter/webAudioProgressSync";
import { calculateTargetCps, calculateWpsCadence, HUMAN_CADENCE } from "../src/components/chalkTypewriter/typewriterWpsController";
import { computeNextTypewriterStep } from "../src/components/chalkTypewriter/typewriterStepEngine";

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

console.log("=== SUITE 12: Typewriter Audio Gate & Freeze Prevention Tests ===");

// Test 1: Immediate gate release when sessionState is "speaking" even if volume is 0
const gateSpeakingZeroVol = evaluateAudioGate({
  choreographyStyle: "simultaneous_chalk_and_talk",
  sessionState: "speaking",
  volume: 0,
  gateState: createAudioGateState(),
  currentIndex: 0,
});
assert(!gateSpeakingZeroVol.shouldHold, "Audio gate releases immediately (shouldHold: false) when sessionState is 'speaking' at volume = 0");
assert(gateSpeakingZeroVol.holdDelayMs === 0, "Hold delay is 0ms on immediate vocal release");

// Test 2: Immediate gate release when volume is active (> 0.002) even if sessionState not speaking yet
const gateVolumeActive = evaluateAudioGate({
  choreographyStyle: "simultaneous_chalk_and_talk",
  sessionState: "idle",
  volume: 0.005,
  gateState: createAudioGateState(),
  currentIndex: 0,
});
assert(!gateVolumeActive.shouldHold, "Audio gate releases immediately when physical audio volume exceeds threshold");

// Test 3: Audio gate holds when teacher is not speaking yet and volume is silent (Style 2 initial wait)
const gateSilentPreAudio = evaluateAudioGate({
  choreographyStyle: "simultaneous_chalk_and_talk",
  sessionState: "idle",
  volume: 0,
  gateState: createAudioGateState(),
  currentIndex: 0,
});
assert(gateSilentPreAudio.shouldHold, "Audio gate holds when sessionState is 'idle' and volume is 0 (pre-audio buffer)");
assert(gateSilentPreAudio.holdDelayMs > 0, "Hold delay is non-zero during pre-audio hold");

// Test 4: Style 1 (write_then_read) bypasses audio gate unconditionally
const gateStyle1 = evaluateAudioGate({
  choreographyStyle: "write_then_read",
  sessionState: "idle",
  volume: 0,
  gateState: createAudioGateState(),
  currentIndex: 0,
});
assert(!gateStyle1.shouldHold, "Style 1 (write_then_read) never holds on audio gate");

// Test 5: evaluateVocalSyncState returns isVocalActive: true when sessionState === "speaking"
const vocalStateLowVol = evaluateVocalSyncState("speaking", 0.0005);
assert(vocalStateLowVol.isVocalActive, "evaluateVocalSyncState returns isVocalActive: true when sessionState is 'speaking' even with low volume (0.0005)");
assert(!vocalStateLowVol.isTurnFinished, "Turn is not finished during active speaking state");

// Test 6: calculateTargetCps maintains lecture cadence during speech even with quiet audio
const cpsQuietSpeech = calculateTargetCps(true, 0.001, 1.0, false);
assert(cpsQuietSpeech >= HUMAN_CADENCE.MIN_CPS, `Quiet speech maintains CPS within human envelope (>= 12 CPS, actual: ${cpsQuietSpeech})`);
assert(cpsQuietSpeech <= HUMAN_CADENCE.MAX_CPS, `Quiet speech does not exceed human ceiling (<= 20 CPS, actual: ${cpsQuietSpeech})`);

// Test 7: calculateTargetCps decelerates to silence crawl only when teacher is NOT speaking
const cpsSilent = calculateTargetCps(false, 0, 1.0, false);
assert(cpsSilent === HUMAN_CADENCE.SILENCE_CPS, `Silent teacher decelerates to exact SILENCE_CPS (actual: ${cpsSilent})`);

// Test 8: computeNextTypewriterStep advances with action: 'advance' or 'atomic_jump'
const stepResult = computeNextTypewriterStep({
  currentTarget: "## Newton's First Law\nAn object remains at rest unless acted upon by a net force.",
  currentIndex: 0,
  state: "speaking",
  volume: 0.01,
  teachingPhase: "intro",
  speechSpeed: 1.0,
  isAcademicNotes: false,
  wasFallback: false,
  isExplainer: false,
  boundaries: [],
  unlockedSectionIndex: 0,
  boundaryWaitStartTime: Date.now(),
  waitingBoundaryIdx: -1,
});
assert(stepResult.action === "atomic_jump" || stepResult.action === "advance", `Step engine action is advancing (actual: ${stepResult.action})`);

// Test 9: Complete step only triggers when currentIndex is at target length
const stepEndResult = computeNextTypewriterStep({
  currentTarget: "Sample",
  currentIndex: 6,
  state: "speaking",
  volume: 0.01,
  teachingPhase: "intro",
  speechSpeed: 1.0,
  isAcademicNotes: false,
  wasFallback: false,
  isExplainer: false,
  boundaries: [],
  unlockedSectionIndex: 0,
  boundaryWaitStartTime: Date.now(),
  waitingBoundaryIdx: -1,
});
assert(stepEndResult.action === "complete", "Step engine returns 'complete' only when currentIndex >= currentTarget.length");

// Test 10: Dynamic charsPerStep scaling when lagging behind Cherry's speech
const cadenceLag90 = calculateWpsCadence({
  sliceFromCurrent: "Velocity is the rate of change of displacement with respect to time.",
  currentTarget: "Velocity is the rate of change of displacement with respect to time.",
  currentIndex: 0,
  speechSpeed: 1.0,
  choreographyStyle: "simultaneous_chalk_and_talk",
  isCherrySpeaking: true,
  volume: 0.05,
  lagLength: 90,
});
assert(cadenceLag90.charsPerStep === 4, `Active speech with lag > 80 scales to charsPerStep: 4 (actual: ${cadenceLag90.charsPerStep})`);

// Test 11: Dynamic charsPerStep scaling for moderate lag (lag = 50)
const cadenceLag50 = calculateWpsCadence({
  sliceFromCurrent: "Acceleration is the derivative of velocity.",
  currentTarget: "Acceleration is the derivative of velocity.",
  currentIndex: 0,
  speechSpeed: 1.0,
  choreographyStyle: "simultaneous_chalk_and_talk",
  isCherrySpeaking: true,
  volume: 0.05,
  lagLength: 50,
});
assert(cadenceLag50.charsPerStep === 3, `Active speech with lag > 45 scales to charsPerStep: 3 (actual: ${cadenceLag50.charsPerStep})`);

// Test 12: Dynamic charsPerStep scaling for low lag (lag = 25)
const cadenceLag25 = calculateWpsCadence({
  sliceFromCurrent: "Force equals mass times a.",
  currentTarget: "Force equals mass times a.",
  currentIndex: 0,
  speechSpeed: 1.0,
  choreographyStyle: "simultaneous_chalk_and_talk",
  isCherrySpeaking: true,
  volume: 0.05,
  lagLength: 25,
});
assert(cadenceLag25.charsPerStep === 2, `Active speech with lag > 20 scales to charsPerStep: 2 (actual: ${cadenceLag25.charsPerStep})`);

// Test 13: Hard anti-freeze clamp: single step delay during active speech never exceeds 110ms
const cadenceWithNewlinePunctuation = calculateWpsCadence({
  sliceFromCurrent: "\nLine with newline and dot.",
  currentTarget: "First line.\nLine with newline and dot.",
  currentIndex: 11,
  speechSpeed: 1.0,
  choreographyStyle: "simultaneous_chalk_and_talk",
  isCherrySpeaking: true,
  volume: 0.05,
  lagLength: 35,
});
assert(cadenceWithNewlinePunctuation.baseDelay <= 65, `Step delay with newline during lag > 30 is clamped <= 65ms (actual: ${cadenceWithNewlinePunctuation.baseDelay}ms)`);

console.log(`\n========================================`);
console.log(`FREEZE PREVENTION TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log(`========================================`);

if (failed > 0) {
  process.exit(1);
}
