import { smartMergeWhiteboardNotes, sanitizeRawBoardData } from '../../boardFilter';
import { resolveWhiteboardIntent } from '../intentClassifier';

console.log('--- STARTING PHASE 3 COMPREHENSIVE VERIFICATION SUITE ---');

let passedTests = 0;
let totalTests = 0;

function assert(condition: boolean, testName: string, detail?: string) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`[PASS] ${testName}`);
  } else {
    console.error(`[FAIL] ${testName}`);
    if (detail) console.error(`  Detail: ${detail}`);
  }
}

// Case A: Chunk Replacement (Explainer Mode, Chunk 1 -> Chunk 2 with append: false)
const chunk1 = `# Newton's First Law of Motion
An object remains at rest or in uniform motion unless acted upon by an external net force.

## Key Observations
- Inertia is mass-dependent
- Net external force: $\\sum \\vec{F} = 0$`;

const chunk2 = `# Newton's Second Law of Motion
The rate of change of momentum of a body is directly proportional to the applied force.

## Fundamental Equation
$$\\vec{F} = \\frac{d\\vec{p}}{dt} = m\\vec{a}$$

## Units & Dimensions
- Force is measured in Newtons ($N$)
- Dimension: $[M L T^{-2}]$`;

const intentA = resolveWhiteboardIntent(chunk1, chunk2, false, true);
assert(intentA.action === 'replace', 'Intent Classifier detects complete slide transition as replace');
assert(intentA.reason === 'fresh_slide_transition', 'Intent Classifier reason is fresh_slide_transition');

const resultA = smartMergeWhiteboardNotes(chunk1, chunk2, false, undefined, true);
assert(!resultA.includes("First Law"), 'Case A: Result contains NO remnants of Chunk 1');
assert(resultA.includes("Second Law"), 'Case A: Result contains Chunk 2 heading');
assert(resultA.includes("\\vec{F} = \\frac{d\\vec{p}}{dt} = m\\vec{a}"), 'Case A: Result preserves KaTeX math from Chunk 2');

// Case B: Anti-Wipe Guard (Accidental blank or tiny corrupted payload with append: false)
const emptyIncoming = '   ';
const intentB1 = resolveWhiteboardIntent(chunk2, emptyIncoming, false, true);
assert(intentB1.action === 'keep_prev', 'Intent Classifier detects whitespace payload as keep_prev');
assert(intentB1.reason === 'accidental_wipe_protection', 'Intent Classifier reason is accidental_wipe_protection');

const resultB1 = smartMergeWhiteboardNotes(chunk2, emptyIncoming, false, undefined, true);
assert(resultB1 === chunk2, 'Case B1: Whitespace payload preserves existing whiteboard completely');

const tinyCorruptedIncoming = 'ok';
const intentB2 = resolveWhiteboardIntent(chunk2, tinyCorruptedIncoming, false, true);
assert(intentB2.action === 'keep_prev', 'Intent Classifier detects tiny snippet (< 10 chars) as keep_prev');

const resultB2 = smartMergeWhiteboardNotes(chunk2, tinyCorruptedIncoming, false, undefined, true);
assert(resultB2 === chunk2, 'Case B2: Tiny corrupted payload preserves existing whiteboard completely');

// Case C: Incremental Delta (Formula sub-beat with append: true)
const deltaSnippet = `## Worked Example
A 5 kg block accelerates at $3 m/s^2$.
$$F = 5 \\times 3 = 15 N$$`;

const intentC = resolveWhiteboardIntent(chunk2, deltaSnippet, true, true);
assert(intentC.action === 'append', 'Intent Classifier detects append: true as append');

const resultC = smartMergeWhiteboardNotes(chunk2, deltaSnippet, true, undefined, true);
assert(resultC.includes("Second Law"), 'Case C: Incremental append preserves original slide title');
assert(resultC.includes("Worked Example"), 'Case C: Incremental append adds new section');
assert(resultC.includes("15 N"), 'Case C: Incremental append keeps formula');

// Case D: In-Place Section Update (Same section header updated with new calculation)
const partialRevisedSection = `## Fundamental Equation
$$\\vec{F}_{net} = m\\frac{d\\vec{v}}{dt} + \\vec{v}\\frac{dm}{dt}$$`;

const intentD = resolveWhiteboardIntent(chunk2, partialRevisedSection, false, true);
assert(intentD.action === 'reconcile', 'Intent Classifier routes partial non-slide update to reconcile');

const resultD = smartMergeWhiteboardNotes(chunk2, partialRevisedSection, false, undefined, true);
assert(resultD.includes("Second Law"), 'Case D: Section reconcile preserves overall slide');
assert(resultD.includes("\\vec{F}_{net} = m\\frac{d\\vec{v}}{dt}"), 'Case D: Section reconcile updates target formula block');

// Case E: Canonical Server Snapshot Direct Sanitization
const rawServerSnapshot = `\`\`\`markdown\n# Thermodynamics\nFirst Law: $dQ = dU + dW$\n\`\`\``;
const sanitizedSnapshot = sanitizeRawBoardData(rawServerSnapshot);
assert(!sanitizedSnapshot.includes('```'), 'Case E: SanitizeRawBoardData strips markdown code fences');
assert(sanitizedSnapshot.includes('# Thermodynamics'), 'Case E: SanitizeRawBoardData retains clean markdown');

// Case F: Standard Mode (Non-explainer) Explicit Replace
const standardChunk1 = `# Organic Chemistry\nAlkanes, Alkenes and Alkynes`;
const standardChunk2 = `# Inorganic Chemistry\nPeriodic Trends and Coordination Compounds`;
const intentF = resolveWhiteboardIntent(standardChunk1, standardChunk2, false, false);
assert(intentF.action === 'replace', 'Case F: Standard mode append: false returns replace');
assert(intentF.reason === 'explicit_replace', 'Case F: Standard mode reason is explicit_replace');

console.log(`\n========================================`);
console.log(`Verification Complete: ${passedTests} / ${totalTests} tests passed.`);
console.log(`========================================\n`);

if (passedTests === totalTests) {
  process.exit(0);
} else {
  process.exit(1);
}
