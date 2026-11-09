# Fix Diagram Disappearance & Voice-Synced Intro Drawing Engine

Deep root-cause resolution for the blackboard diagram disappearing after 1 second, and complete voice-synced progressive typewriter unroll for schematic diagrams and prediction polls during Phase 1 (Intro).

## User Review & Critical Decisions

> [!IMPORTANT]
> The architectural approach directly addresses the user's confirmed choice of progressive typewriter reveal synchronized with Cherry Ma'am's live voice stream.

- **Confirmed Decision 1 (Unroll Timing)**: Progressive typewriter reveal synced with Cherry Ma'am's vocal explanation (Beat 1: Topic Title → Beat 2: Schematic Vector Diagram → Beat 3: Prediction Poll Dilemma Card).
- **Confirmed Decision 2 (Diagram Lifetime)**: Vector diagram remains anchored and visible at the top across subsequent phases (Concept, Example, Doubt) to preserve visual pedagogy context.
- **Confirmed Decision 3 (Visual Aesthetic)**: High-fidelity neon emerald chalk glow (`#34D399`) with handdrawn chalkboard aesthetics on deep slate canvas (`#0A1B16`).

---

## 1. Overview & Core Concept

### What It Does
When student enters the live classroom, Cherry Ma'am initiates Phase 1 (`intro`) by simultaneously dispatching `setTeachingState(phase='intro')` and `updateWhiteboard` containing the lesson title, clean XML `<svg>` schematic diagram, and `### ❓ PREDICTION POLL` card.
The digital blackboard smoothly coordinates the 3 sequential beats:
1. **Beat 1**: Title appears with welcoming voice acknowledgment.
2. **Beat 2**: As Cherry directs attention to the chalkboard diagram ("Board par is diagram ko dekho..."), the vector diagram unrolls smoothly with atomic protection and neon chalk glow.
3. **Beat 3**: As Cherry poses the 90% trap dilemma ("Option A ya Option B?"), the prediction poll dilemma card unrolls, allowing voice or touch interaction.

### The Bug & Root Cause Analysis
1. **Missing Voice Transcript Propagation**: In `AppClassroomSlot.tsx`, the `latestSpeechText` property was omitted from `ClassroomScreen` props, defaulting to empty string `""`. Consequently, `latestSpeech` was never received by `useChalkTypewriter`, permanently locking Beat 2 (Diagram) and Beat 3 (Poll) boundaries.
2. **Premature Boundary Parking Disappearance**: In `useChalkTypewriter.ts`, when incoming whiteboard notes arrived after initial header mount, the locked boundary parking logic clamped `currentIndex` back to the title offset (`slice(0, parkedIndex)`), immediately slicing away the rendered SVG after 1 second.
3. **Prefix Divergence Reset**: In `useClassroomTopicNavigation.ts`, the local fallback header contained `# 🚀 Topic`, whereas Gemini's authoritative tool call returned `# Topic`. The 2-character divergence triggered an unconditional typewriter `reset` (`setDisplayedText("")`), causing the diagram to blink and disappear.

---

## 2. User Experience & Visual Design

### 3-Beat Progressive Intro Timeline

```
Timeline (Phase 1 'intro' - ~15-20s):
t=0s       t=2s                      t=6s                         t=14s
┌──────────┬─────────────────────────┬────────────────────────────┬────────────────────────┐
│ Connect  │ Beat 1: Title Reveal    │ Beat 2: Diagram Unroll     │ Beat 3: Poll Dilemma   │
│ & Socket │ "# Kinematics: 1D"      │ Atomic SVG schematic drawn │ "### ❓ PREDICTION POLL"│
│ Handshake│ Warm greeting & relief  │ Mystery origin explained   │ Option A vs Option B   │
└──────────┴─────────────────────────┴────────────────────────────┴────────────────────────┘
```

### Visual Atmosphere & Palette
- **Canvas Neutrals**: Deep emerald chalkboard (`#0A1B16` / `#0C201A`) with ambient chalk dust gradient.
- **Brand Interactive Accent**: Primary Electric Violet (`#796AEF`) for active phase badges and interactive buttons.
- **Chalk Colors**:
  - Crisp Chalk White (`#FFFFFF`) for title and structural text.
  - Neon Emerald Glow (`#34D399` / `drop-shadow(0 0 1px rgba(52, 211, 153, 0.6))`) for diagram paths and physics vectors.
  - Golden Amber (`#FCD34D`) for formula labels and poll callouts.
  - Rose Trap Alert (`#FB7185`) for exam misconception warnings.

---

## 3. Key Product Decisions & Trade-Offs

### Decision 1: Live Voice Transcript Pipeline Fix
- **Chosen Approach**: Wire `classroomBundle.latestSpeechText` directly through `AppClassroomSlot.tsx` into `ClassroomScreen` and downstream blackboard components.
- **Why**: Allows real-time keyword matching (`diagram`, `aarekh`, `chitra`, `dekho`, `poll`, `option a`) and vocal pacing timers to advance unroll boundaries organically.

### Decision 2: Non-Destructive Boundary Parking
- **Chosen Approach**: Modify `checkLockedBoundaryParking` and `useChalkTypewriter` so that once an atomic block (such as an `<svg>` diagram or LaTeX formula) has completed its atomic jump, subsequent boundary checks only clamp forward progress at the next locked boundary without rewinding or erasing existing rendered content.
- **Why**: Completely eliminates the 1-second blink/disappear glitch where typewriter parking abruptly truncated the slice.

### Decision 3: Topic Header Harmonization
- **Chosen Approach**: Standardize title formatting across `useClassroomTopicNavigation.ts` and `smartSectionMerger.ts` by stripping decorative emoji prefixes during divergence comparison.
- **Why**: Prevents false typewriter resets when Gemini updates the board with the official chapter title.

---

## 4. Technical Architecture & Data Strategy

```
┌────────────────────────────────────────────────────────┐
│                Gemini Live Voice Server                │
│  (Aoede voice audio chunks + outputAudioTranscription) │
└───────────────────────────┬────────────────────────────┘
                            │ WebSocket stream
                            ▼
┌────────────────────────────────────────────────────────┐
│             useLiveSession / liveMessageProcessor       │
│         cherryTranscript: { text: "...", finished }    │
└───────────────────────────┬────────────────────────────┘
                            │ latestSpeechText
                            ▼
┌────────────────────────────────────────────────────────┐
│          useClassroomController / AppClassroomSlot     │
│       Passes latestSpeechText -> ClassroomScreen       │
└───────────────────────────┬────────────────────────────┘
                            │ latestSpeech
                            ▼
┌────────────────────────────────────────────────────────┐
│          ClassroomBoard -> ChalkboardTopicBlock        │
│          filterBoardContentByPhase('intro')            │
└───────────────────────────┬────────────────────────────┘
                            │ text & latestSpeech
                            ▼
┌────────────────────────────────────────────────────────┐
│                  useChalkTypewriter                    │
│   ┌────────────────────────────────────────────────┐   │
│   │ evaluateSectionUnroll (Keywords + Vocal pacing)│   │
│   │ evaluateAtomicBlockJump (Atomic SVG reveal)    │   │
│   │ checkLockedBoundaryParking (Non-rewinding)     │   │
│   └────────────────────────────────────────────────┘   │
└───────────────────────────┬────────────────────────────┘
                            │ displayedText
                            ▼
┌────────────────────────────────────────────────────────┐
│         MathRenderer -> VectorDisplay (SVG Neon Glow)  │
└───────────────────────────┘
```

### Affected Modular Files & LOC Strategy
All files strictly adhere to the < 300 LOC cap and decoupled architecture:
1. `src/components/layout/AppClassroomSlot.tsx` (~120 LOC): Wire `latestSpeechText={classroomBundle.latestSpeechText}`.
2. `src/components/chalkTypewriter/sectionPhaseGating.ts` (~150 LOC): Ensure non-rewinding boundary clamping and natural pacing thresholds.
3. `src/components/chalkTypewriter/introBeatGating.ts` (~80 LOC): Expand conversational diagram and poll keywords (Hindi, Hinglish, English).
4. `src/components/chalkTypewriter/useChalkTypewriter.ts` (~290 LOC): Protect rendered atomic blocks from rewind truncation.
5. `src/components/chalkTypewriter/typewriterTextReconciler.ts` (~80 LOC): Normalize title emoji differences before divergence check.
6. `src/utils/boardFilter/smartSectionMerger.ts` (~240 LOC): Ensure diagram and prediction poll blocks are cleanly merged without clobbering.
