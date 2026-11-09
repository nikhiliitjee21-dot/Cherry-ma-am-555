# Blackboard Typing Freeze Fix & Auto-Seed Engine Implementation Plan

Fix the live digital blackboard typing freeze issue so that lesson titles, definitions, formulas, and SVG chalk diagrams type smoothly and reliably in rhythm with teacher audio, with guaranteed unfreeze safeguards and automatic lesson seeding.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> The following architectural decisions have been confirmed and incorporated into this phased implementation plan:

- **Confirmed Decision 1 (Typing Animation)**: Strict voice-synced typing with an adaptive safety unfreeze timer. The blackboard maintains real-time cadence with teacher speech, but if audio volume dips or latency occurs, the safety timer ensures chalk typing never stalls or freezes indefinitely.
- **Confirmed Decision 2 (Phase Gating)**: Auto-unlock all notes progressively without phase gating blocks. Notes, formulas, and diagrams are unrolled smoothly as a cohesive lesson block rather than being chopped off or parked indefinitely waiting for model phase transition tool calls.
- **Confirmed Decision 3 (Initial Content)**: Auto-seed chapter notes and diagrams upon session start. The classroom immediately initializes with high-fidelity chalkboard notes, LaTeX equations, and vector SVG schematics at $t=0\text{ms}$ rather than waiting on delayed network calls.

---

### 1. Overview & Core Concept

- **What It Does**: Resolves the root causes preventing the digital blackboard from typing notes during live sessions. When a student enters the classroom or selects a subject, Cherry Ma'am's blackboard immediately renders the active topic header and chalk diagram, begins typing out the lesson progressively synchronized with spoken explanation, and smoothly recovers without freezing even during audio packet latency or speaker pauses.
- **Target Audience**: Students across Grades 6–12 (CBSE, ICSE, State Boards) seeking interactive Socratic learning with visual blackboard chalk notes in Hinglish/English.
- **Key Value**: 100% reliable chalk typing, zero empty/blank board states upon entering the classroom, and smooth synchronization between spoken voice and blackboard equations.

---

### 2. User Experience & Visual Design

- **Zero-State Arrival**: When a student taps "Enter Live Classroom" or wakes up Cherry Ma'am, the blackboard slate immediately transitions from the pre-class lobby to an active chalkboard displaying the topic title, an interactive chalk SVG diagram, and the initial concept formulas.
- **Chalkboard Visual Palette**:
  - Deep Emerald Slate Canvas: `#0A1B16` / `#0C201A` (`emerald-950`)
  - Golden Amber Highlights: `#FCD34D` (`amber-300`) for core definitions and formulas
  - Mint Emerald Accents: `#34D399` (`emerald-400`) for derivations and vector lines
  - Bright Chalk White: `#FFFFFF` for continuous typed notes
  - Rose Trap Warnings: `#FB7185` (`rose-400`) for common misconceptions
- **Interaction Feedback**:
  - Blinking chalk cursor indicates active handwriting progress.
  - A single tap on the blackboard triggers `completeNow()`, instantly unrolling the entire chalkboard note block for rapid revision.
  - Active audio visualizer pulses in subtle sync with teacher volume.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Safety Unfreeze Timer over Rigid Audio Volume Gating**
  - *Chosen Approach*: When Cherry is in a speaking turn, if `volume < 0.002` (silence/breath pause), pause chalk typing only for a bounded window (maximum $400\text{ms}$), after which an automatic unfreeze timer advances the typing at a steady lecture pace ($12\text{ CPS}$).
  - *Why*: Web Audio Analyser volume on mobile browsers or initial stream buffering can remain near zero for several seconds, which previously caused an inescapable `breath_pause` deadlock.
  - *Alternatives Considered*: Pure timer-based typewriter (ignores voice completely) or pure volume threshold (causes freeze). The hybrid safety timer provides the best of both worlds.

- **Decision 2: Elimination of Phase-Based Note Truncation**
  - *Chosen Approach*: Disable `filterContentByTeachingPhase` string slicing that was previously chopping off concept sections during the `intro` phase. Allow full topic blocks to be progressively rendered by the typewriter.
  - *Why*: The previous filter cut off all content starting at `### 💡 Key Concept` whenever a poll was present, leaving the typewriter with empty text.
  - *Alternatives Considered*: Relying on Gemini Live to send `setTeachingState('concept')` on every turn, which is inconsistent and frequently delayed.

- **Decision 3: t=0ms Auto-Seeding for Direct Study & Open Board**
  - *Chosen Approach*: When entering live study without an uploaded PDF document, automatically seed topic notes and diagrams from the curated syllabus registry or active subject profile.
  - *Why*: Guarantees that `activeBoardContent` is never an empty string when the session connects, ensuring the blackboard always activates smoothly.

---

### 4. Technical Architecture & Component Flow

```
┌────────────────────────────────────────────────────────┐
│                   Student Client                       │
├──────────────────────────┬─────────────────────────────┤
│   useClassroomController │  ClassroomBoard             │
│   - Session state        │  - Auto-seeded topic notes  │
│   - Topic syllabus sync  │  - Full-screen controls     │
└────────────┬─────────────┴──────────────┬──────────────┘
             │                            │
             ▼                            ▼
┌──────────────────────────┐  ┌──────────────────────────┐
│   ChalkTypewriter        │  │   MathRenderer           │
│   - useChalkTypewriter   │  │   - KaTeX formulas       │
│   - Safety unfreeze timer│  │   - VectorDisplay SVGs   │
│   - Human cadence (WPS)  │  │   - Plain chalk text     │
└────────────┬─────────────┘  └──────────────────────────┘
             │
             ▼
┌────────────────────────────────────────────────────────┐
│             Typewriter Execution Engine                │
├────────────────────────────────────────────────────────┤
│ 1. typewriterStepEngine.ts: Bounded unfreeze safety    │
│ 2. webAudioProgressSync.ts: Unfreeze timeout threshold │
│ 3. phaseContentFilter.ts: Progressive unroll pass-thru │
│ 4. sessionStore.ts: Initial syllabus auto-seeder       │
└────────────────────────────────────────────────────────┘
```

---

### 5. Step-by-Step Implementation Plan

#### Phase 1: Initial Blackboard Auto-Seeding Engine
- **Target**: Ensure `activeBoardContent` is populated immediately at $t=0\text{ms}$ upon starting a session (both with and without documents).
- **Files Affected**:
  - `src/components/board/useBoardSyncAndScroll.ts`: Add fallback auto-seeding when `customBoardContent` is empty and session is active.
  - `src/hooks/useClassroomController.ts`: Initialize active topic board notes from subject syllabus curriculum data on connection.
  - `src/backend/websocket/cherrySocket.ts`: Extend immediate $t=0\text{ms}$ `updateWhiteboard` dispatching for all study modes, including open board and direct study.

#### Phase 2: Audio Volume Unfreeze Safeguards & Cadence Calibration
- **Target**: Eliminate the `breath_pause` deadlock where typing stalls at 0 characters when volume is low or audio stream starts.
- **Files Affected**:
  - `src/components/chalkTypewriter/webAudioProgressSync.ts`: Add a bounded pause timer (max $400\text{ms}$) so silence or breath pause never freezes the board indefinitely.
  - `src/components/chalkTypewriter/typewriterStepEngine.ts`: Prevent `action: "breath_pause"` from halting when `currentIndex === 0` or during stream initiation.
  - `src/components/chalkTypewriter/typewriterWpsController.ts`: Ensure steady fallback cadence ($12\text{ CPS}$) activates whenever voice pauses exceed the safety limit.

#### Phase 3: Unifying Progressive Section Gating & Removing Destructive Slicing
- **Target**: Allow the complete topic note structure (title, SVG diagram, core concepts, formulas) to unroll progressively without truncation.
- **Files Affected**:
  - `src/utils/boardFilter/phaseContentFilter.ts`: Remove destructive early slicing that truncates concept notes during `intro` phase.
  - `src/components/chalkTypewriter/sectionPhaseGating.ts`: Remove rigid boundary parking that blocks typing at headers until explicit tool calls arrive.
  - `src/components/board/ChalkboardTopicBlock.tsx`: Pass un-truncated block content to `ChalkTypewriter` for continuous progressive writing.

#### Phase 4: Interaction Hardening, Click-to-Reveal & Verification
- **Target**: Verify atomic rendering of KaTeX math blocks and SVGs, ensure tap-to-reveal (`completeNow`) works flawlessly on mobile and desktop, and run compilation audits.
- **Files Affected**:
  - `src/components/chalkTypewriter/useChalkTypewriter.ts`: Verify instant reveal (`completeNow`) and typing loop lifecycle.
  - `src/features/student/classroom/ChalkTypewriter.tsx`: Ensure touch and click events properly reveal blackboard text immediately.
  - Verification: Run `lint_applet` and `compile_applet` to confirm 0 errors and test dev server stability.
