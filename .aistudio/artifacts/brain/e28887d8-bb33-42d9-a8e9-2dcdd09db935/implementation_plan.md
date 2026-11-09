# Implementation Plan - Tarika B: The Step-Gated Conductor Pattern

This plan operationalizes **Method B (Tarika B: The Step-Gated Conductor Pattern)** for Cherry Ma'am's live digital blackboard. It replaces brittle character-by-character timing guesses with structured, resilient **Thought Beats**, incorporating all 12 points of the **Zero-Failure Architecture Checklist** while strictly respecting the **300 LOC modular rule** and the project's native mobile-first design.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> **Permission Gates**: As requested, implementation is structured into 4 sequential phases. After each phase is implemented, built, and verified, work will pause and explicit user approval will be requested before beginning the next phase.

- **Confirmed Architecture**: Method B (Step-Gated Conductor) as the primary synchronization paradigm for chalk writing and speech.
- **12-Point Checklist**: Fully accounted for across the 4 phases:
  1. ⏱️ Watchdog Failsafe (3.5–4.5s)
  2. 🔄 Idempotent Step Nonces & Versioning
  3. 🛑 Atomic Barge-In & Interruption Abort
  4. 👆 Touch Gesture Scroll Immunity (1.5s freeze)
  5. 🧩 Semantic Fallback Parser (tagless markdown parsing)
  6. 🌊 Minimum Beat Granularity (2–4 sentence thought units)
  7. 📐 KaTeX Math Error Boundary
  8. 🎨 Silent Diagram Snap-in (instant SVG reveal)
  9. 📱 Page Visibility API Listener (`visibilitychange`)
  10. 🧹 Topic-Level Clean Slate Wipe
  11. 🏛️ Strict Modular LOC Cap (< 300 LOC per file)
  12. 📚 Subject-Aware Beat Adaptation (Math, Physics, Chemistry, Biology, Humanities)

---

## 1. Overview & Core Concept

- **What It Does**: Synchronizes Cherry Ma'am's spoken lesson with chalkboard writing through orchestrated **Steps / Thought Beats**. Instead of writing racing ahead or lagging behind during voice pauses or variable word pronunciations, the blackboard progressively unrolls in lockstep with the teacher's thematic beats.
- **Key Value**: 100% natural teaching cadence, zero chalkboard freezes or runaway chalk, seamless student barge-in handling, and zero broken KaTeX rendering.

---

## 2. Technical Architecture & Component Flow

```
┌────────────────────────────────────────────────────────┐
│                   Backend Orchestrator                 │
│  Cherry Ma'am Gemini Live WebSocket + Tool Dispatcher  │
│  (Emits step markers or structured whiteboard content) │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│      Conductor Layer (src/components/chalkTypewriter/) │
│                                                        │
│  ┌───────────────────────┐   ┌──────────────────────┐  │
│  │  stepBeatParser.ts    │   │ subjectBeatAdapter.ts│  │
│  │ (Semantic Fallback)   │   │  (Math/Sci/Bio/Hist) │  │
│  └───────────┬───────────┘   └──────────┬───────────┘  │
│              └────────────┬─────────────┘              │
│                           ▼                            │
│              ┌─────────────────────────┐               │
│              │  stepConductorEngine.ts │               │
│              │   (State & Lockstep)    │               │
│              └────────────┬────────────┘               │
│       ┌───────────────────┼───────────────────┐        │
│       ▼                   ▼                   ▼        │
│ ┌───────────────┐  ┌───────────────┐  ┌──────────────┐ │
│ │conductor      │  │atomicBargeIn  │  │visibility    │ │
│ │Watchdog.ts    │  │Guard.ts       │  │Manager.ts    │ │
│ │(3.5-4.5s)     │  │(Student Int)  │  │(Screen Off)  │ │
│ └───────────────┘  └───────────────┘  └──────────────┘ │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│          Blackboard Presentation & Render Layer        │
│                                                        │
│  ┌────────────────────┐   ┌─────────────────────────┐  │
│  │ KaTeXErrorBoundary │   │ diagramSnapInRenderer   │  │
│  │ (Broken Formula)   │   │ (Instant SVG Fade-in)   │  │
│  └────────────────────┘   └─────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │ userTouchImmunity.ts (1.5s Auto-Scroll Freeze)   │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │ topicSlateCleaner.ts (Topic-Level Clean Slate)   │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
```

---

## 3. Phased Implementation Roadmap

### 📦 Phase 1: Step-Gated Contracts, Semantic Fallback Parser & Subject Adapter
- **Goal**: Build the data models and intelligent parsers that segment lesson content into rock-solid Thought Beats with zero AI tagging reliance.
- **Files to Create / Update**:
  - `src/components/chalkTypewriter/conductor/conductorTypes.ts` (StepBeat, StepNonce, ConductorConfig, SubjectArchetype).
  - `src/components/chalkTypewriter/conductor/stepBeatParser.ts` (Implements **Checklist Item 5 & 6**: parses raw markdown into 2–4 sentence thought units, splits on headers, formulas, and step annotations with automatic fallback).
  - `src/components/chalkTypewriter/conductor/subjectBeatAdapter.ts` (Implements **Checklist Item 12**: specialized beat rules for Mathematics calculations, Chemistry reaction steps, Biology organ-function pairs, and History/Humanities timelines).
- **Verification**: Run `lint_applet` and `compile_applet`.
- **Checkpoint**: Present Phase 1 completion and ask user permission to proceed to Phase 2.

---

### 🛡️ Phase 2: Conductor Engine, Watchdog Failsafe & Resilience Handlers
- **Goal**: Create the active conductor runtime that coordinates step advancement, watchdog timers, barge-in aborts, and background visibility.
- **Files to Create / Update**:
  - `src/components/chalkTypewriter/conductor/stepConductorEngine.ts` (Implements step progression, step versioning/nonces **Checklist Item 2**, and lockstep gating).
  - `src/components/chalkTypewriter/conductor/conductorWatchdog.ts` (Implements **Checklist Item 1**: 3.5s–4.5s safety timeout to ensure writing never hangs if speech pause is long or speech dropped).
  - `src/components/chalkTypewriter/conductor/atomicBargeInGuard.ts` (Implements **Checklist Item 3**: instantly freezes blackboard and preserves clean state when student speaks).
  - `src/components/chalkTypewriter/conductor/visibilityLifecycleManager.ts` (Implements **Checklist Item 9**: hooks into `document.visibilitychange` to prevent browser timer throttling when phone is locked or tab minimized).
  - `src/components/chalkTypewriter/conductor/topicSlateCleaner.ts` (Implements **Checklist Item 10**: wipes stale steps when a new question or topic begins, preventing 15-step blackboard clutter).
- **Verification**: Run `lint_applet` and `compile_applet`.
- **Checkpoint**: Present Phase 2 completion and ask user permission to proceed to Phase 3.

---

### 🎨 Phase 3: Blackboard UI Integration, KaTeX Error Boundary & Diagram Snap-in
- **Goal**: Wire the conductor into the live blackboard UI, ensuring formula safety, diagram beauty, and touch ergonomics.
- **Files to Create / Update**:
  - `src/components/mathRenderer/KaTeXErrorBoundary.tsx` (Implements **Checklist Item 7**: isolates LaTeX syntax flaws with a soft styled formula fallback so the voice session and conductor never crash).
  - `src/components/chalkTypewriter/conductor/diagramSnapInRenderer.ts` (Implements **Checklist Item 8**: bypasses letter-by-letter typing for SVG diagrams; snaps in with an instant smooth fade-in and glow).
  - `src/components/board/userTouchImmunity.ts` (Implements **Checklist Item 4**: detects student touch/scroll on the board and pauses auto-scrolling for 1.5s).
  - `src/components/chalkTypewriter/useChalkTypewriter.ts` (Adapts the main typewriter hook to interface cleanly with the conductor engine).
- **Verification**: Run `lint_applet` and `compile_applet`.
- **Checkpoint**: Present Phase 3 completion and ask user permission to proceed to Phase 4.

---

### 🎙️ Phase 4: Backend Prompt Grounding, WebSocket Tool Synchronization & Verification
- **Goal**: Align Cherry Ma'am's Gemini Live instructions and WebSocket tool dispatcher with the Step-Gated Conductor.
- **Files to Create / Update**:
  - `src/backend/websocket/cherry/cherryWritingPacingRules.ts` & `cherryExplainerPrompts.ts` (Instruct Cherry Ma'am on natural step transitions and beat markers).
  - `src/backend/websocket/cherry/cherryWhiteboardHandler.ts` (Ensures step nonce and topic metadata are attached to whiteboard updates).
- **Verification**: Full project build via `compile_applet`, lint check via `lint_applet`, and restart dev server via `restart_dev_server`.
- **Final Summary**: Report complete operational status of Method B with all 12 checklist points active.
