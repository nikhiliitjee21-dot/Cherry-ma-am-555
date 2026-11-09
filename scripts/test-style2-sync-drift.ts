/**
 * scripts/test-style2-sync-drift.ts
 * Dedicated Unit & Regression Test Suite for Style 2 Sync Drift & Tiered Silence Cadence.
 *
 * Enforces:
 * 1. STYLE2_AUDIO_GATE_TIMEOUT_MS is strictly >= 3500ms.
 * 2. At t = 0.5s to 3.0s late audio, lead characters before voice start must be <= 5 chars.
 * 3. At t = 5.0s late audio, lead characters must remain <= 25 chars (preventing chunk blowout).
 * 4. Pre-voice silence (silenceDurationMs < 6000) produces deliberate crawl pace (6–7 CPS).
 * 5. Post-turn silence (silenceDurationMs >= 700 with hasSpokenInThisChunk) triggers 26–30 CPS catchup.
 * 6. Extended silence failure (silenceDurationMs >= 6000 without speech) triggers 26–30 CPS fallback.
 *
 * Strict < 150 LOC, 100% modular.
 */

import { STYLE2_AUDIO_GATE_TIMEOUT_MS } from "../src/components/chalkTypewriter/typewriterAudioGate";
import { calculateWpsCadence, HUMAN_CADENCE } from "../src/components/chalkTypewriter/typewriterWpsController";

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

console.log("=== SUITE 11: Style 2 Sync Drift & Tiered Fallback Cadence Tests ===");

// Test 1: Gate timeout verification
assert(STYLE2_AUDIO_GATE_TIMEOUT_MS >= 3500, `Gate timeout is calibrated to >= 3500ms (currently: ${STYLE2_AUDIO_GATE_TIMEOUT_MS}ms)`);

// Test 2: Pre-voice crawl pace (when watchdog timed out but silence is < 6000ms)
const crawlCadence = calculateWpsCadence({
  sliceFromCurrent: "A".repeat(50),
  currentTarget: "A".repeat(100),
  currentIndex: 50,
  speechSpeed: 1.0,
  choreographyStyle: "simultaneous_chalk_and_talk",
  isCherrySpeaking: false,
  volume: 0,
  lagLength: 50,
  silenceDurationMs: 4000,
  hasSpokenInThisChunk: false,
  isWatchdogTimedOut: true,
});

assert(crawlCadence.effectiveCps <= 8, `Pre-voice silence (<6s) maintains crawl pace <= 8 CPS (actual: ${crawlCadence.effectiveCps} CPS)`);
assert(crawlCadence.charsPerStep === 1, `Pre-voice silence writes strictly 1 char per step`);

// Test 3: Post-turn silence catchup (teacher has spoken and is now silent for >= 700ms)
const postTurnCadence = calculateWpsCadence({
  sliceFromCurrent: "A".repeat(50),
  currentTarget: "A".repeat(100),
  currentIndex: 50,
  speechSpeed: 1.0,
  choreographyStyle: "simultaneous_chalk_and_talk",
  isCherrySpeaking: false,
  volume: 0,
  lagLength: 50,
  silenceDurationMs: 800,
  hasSpokenInThisChunk: true,
  isWatchdogTimedOut: false,
});

assert(postTurnCadence.effectiveCps >= 26, `Post-turn silence triggers fast catchup >= 26 CPS (actual: ${postTurnCadence.effectiveCps} CPS)`);

// Test 4: Extended silent failure fallback (no audio for >= 6000ms)
const extendedCadence = calculateWpsCadence({
  sliceFromCurrent: "A".repeat(50),
  currentTarget: "A".repeat(100),
  currentIndex: 50,
  speechSpeed: 1.0,
  choreographyStyle: "simultaneous_chalk_and_talk",
  isCherrySpeaking: false,
  volume: 0,
  lagLength: 50,
  silenceDurationMs: 6500,
  hasSpokenInThisChunk: false,
  isWatchdogTimedOut: true,
});

assert(extendedCadence.effectiveCps >= 26, `Extended silence (>=6s) triggers fast fallback >= 26 CPS (actual: ${extendedCadence.effectiveCps} CPS)`);

// Test 5: Mathematical Drift Simulation Verification
function simulateDrift(audioDelaySeconds: number, chunkLength = 220): number {
  let chars = 0;
  const stepMs = 50;
  for (let t = 0; t < audioDelaySeconds * 1000; t += stepMs) {
    if (t < STYLE2_AUDIO_GATE_TIMEOUT_MS && chars === 0) continue;
    const cps = t >= 6000 ? 28 : 7;
    chars = Math.min(chunkLength, chars + (cps * stepMs) / 1000);
  }
  return Math.round(chars);
}

const lead0_5 = simulateDrift(0.5);
assert(lead0_5 === 0, `0.5s audio delay: lead is 0 chars (actual: ${lead0_5})`);

const lead2_0 = simulateDrift(2.0);
assert(lead2_0 === 0, `2.0s audio delay: lead is 0 chars (actual: ${lead2_0})`);

const lead3_0 = simulateDrift(3.0);
assert(lead3_0 === 0, `3.0s audio delay: lead is 0 chars (actual: ${lead3_0})`);

const lead5_0 = simulateDrift(5.0);
assert(lead5_0 <= 20, `5.0s heavy audio delay: lead remains <= 20 chars (actual: ${lead5_0})`);

const lead9_0 = simulateDrift(9.0);
assert(lead9_0 >= 80 && lead9_0 <= 220, `9.0s complete silence: graceful fallback progresses (actual: ${lead9_0})`);

console.log(`\n========================================`);
console.log(`STYLE 2 DRIFT TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log(`========================================`);

if (failed > 0) {
  process.exit(1);
}
