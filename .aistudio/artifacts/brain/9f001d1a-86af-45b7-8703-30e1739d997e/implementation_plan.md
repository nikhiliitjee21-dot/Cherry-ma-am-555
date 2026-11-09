# Redefined Explainer Mode Master Teaching Flow & Architecture

This implementation plan completely replaces the legacy teaching flow of Explainer Mode with an expert educator pedagogical architecture tailored for uploaded study documents. It ensures Cherry Ma'am synchronizes chalkboard writing, verbatim reading, intuitive Hinglish decoding, worked application, exam traps, and interactive voice checkpoints with precision.

---

## 💡 User Review & Critical Pedagogical Decisions

> [!IMPORTANT]
> The overhaul replaces the old generic 5-phase lecture template (which relied on synthetic prediction polls and artificial mechanics numericals) with an authentic **5-Step Master Educator Cycle** customized specifically for line-by-line document mastery.
> Execution is structured across **5 sequential phases**, requiring explicit user confirmation before advancing to each subsequent phase.

- **Confirmed Decision 1: Master Educator 5-Step Chunk Cycle (Per Section/Topic)**
  - **Step 1 (Hook & Board Placement)**: Chunk title and master formula/definition appear on the blackboard at $t=0\text{ms}$; Cherry gives a 1-line real-world hook and quotes the opening line verbatim.
  - **Step 2 (Hinglish Word-by-Word Decoding)**: Variable-by-variable or term-by-term breakdown in everyday conversational Hinglish with a sticky mental analogy.
  - **Step 3 (Grounded Application & Exam Trap)**: Step-by-step worked example or reaction from the document, highlighted with a rose-chalk ⚠️ Examiner Trap Warning.
  - **Step 4 (Socratic Voice Checkpoint)**: Cherry asks a low-friction comprehension check and stops speaking to actively listen to the student's voice.
  - **Step 5 (Smooth Chunk Transition)**: Summary bullet + formula slate recap, followed by seamless transition to Chunk $N+1$.

- **Confirmed Decision 2: Zero Synthetic Polls & Zero Unrelated Injections**
  - Explainer Mode will strictly ban synthetic Option A vs Option B prediction polls and will never inject unrelated physics formulas ($F = ma$, kinematics) into Biology, Chemistry, or humanities documents.

- **Confirmed Decision 3: Phased Implementation with Permission Gates**
  - Implementation will proceed in discrete, fully tested phases. After completing each phase and verifying system integrity, permission will be requested from the user before starting the next phase.

---

## 1. Overview & Core Concept

- **What It Does**: Transforms Explainer Mode from a fragmented monologue into a lively, interactive 1-on-1 private tuition experience where Cherry Ma'am guides the student through their uploaded notes chunk-by-chunk.
- **Target Audience**: Class 9–12, CBSE/ICSE/State Board, and JEE/NEET students studying NCERT chapters, coaching modules, or handwritten revision sheets.
- **Key Value**: Delivers the feeling of sitting beside a top-tier Kota/Delhi teacher who writes clearly on the board, explains every tricky term in simple Hindi-English, flags dangerous exam mistakes, and actively verifies understanding via voice.

---

## 2. User Experience & Teaching Choreography Flow

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│               REDEFINED EXPLAINER TEACHING LIFECYCLE (PER TOPIC CHUNK)                 │
└────────────────────────────────────────────────────────────────────────────────────────┘

 [1. BOARD SETUP & HOOK]
  • Board: Clean Section Header + Master Equation/Law ($$...$$) + Schematic SVG (at t=0ms)
  • Cherry Speaks: "Hello [Name]! Board par is pehle concept ko dhyan se dekho..."
  • Verbatim Quote: Reads the core statement aloud in quotation.
                           │
                           ▼
 [2. HINGLISH WORD-BY-WORD DECODING]
  • Board: Appends 💡 Core Intuition & Variables Breakdown table
  • Cherry Speaks: Decodes technical jargon into daily life intuition (memorable analogy).
                           │
                           ▼
 [3. GROUNDED APPLICATION & EXAM TRAP]
  • Board: Appends ✍️ Worked Application / Step-by-Step Working + ⚠️ 90% Examiner Trap
  • Cherry Speaks: Walks through the step-by-step logic and alerts on common student slips.
                           │
                           ▼
 [4. SOCRATIC VOICE CHECKPOINT]
  • Board: Displays ⚡ Quick Socratic Checkpoint prompt
  • Cherry Speaks: "Beta, kya ye point aur trap samajh aaya? Mic se freely bolo!"
  • Micro-Silence: Cherry yields turn control and listens for student's voice response.
                           │
                           ▼
 [5. CELEBRATION & TOPIC PROGRESSION]
  • Cherry Speaks: Evaluates answer genuinely ("Bilkul sahi pakde ho beta!"), celebrates progress.
  • Transition: Automatically advances blackboard to Chunk N+1 and begins Step 1.
```

---

## 3. Key Product Decisions & Architectural Strategy

- **Decision 1: Document-Specific Chunk Structure vs Monolithic Raw Text**
  - *Chosen Approach*: The document chunking engine formats each section into structured visual blocks (Headline, Master Equation/Definition, Intuition, Exam Trap, Checkpoint).
  - *Why*: Eliminates unformatted text walls and enables high-contrast, visually engaging blackboard layouts.

- **Decision 2: Strict Audio-Chalkboard Synchronization ("Write First then Read")**
  - *Chosen Approach*: The authoritative blackboard content for the active chunk is placed at the initiation of the phase, allowing the typewriter to unroll smoothly while Cherry quotes the written lines verbatim.
  - *Why*: Solves the circular dependency where the teacher refers to words on the board that have not yet been typed.

- **Decision 3: Zero-Hallucination Guardrails**
  - *Chosen Approach*: Ground the prompt strictly on the uploaded segment's text, completely isolating the AI from inventing arbitrary outside formulas.

---

## 4. Technical Architecture & Phased Implementation Plan

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                SYSTEM ARCHITECTURE MAP                                 │
└────────────────────────────────────────────────────────────────────────────────────────┘

  ┌───────────────────────────────────────────────────────────────────────────┐
  │                           Gemini Live Backend                             │
  │  • cherryPrompts.ts (Master Redefined System & Kickoff Prompts)           │
  │  • cherryPhaseDirectives.ts (Phase 1-5 Explainer Directives)              │
  │  • cherryExplainerGrounding.ts (Zero-Hallucination & Anti-Poll Rules)     │
  │  • socraticChunkEngine.ts (Structured Markdown Chunking Engine)           │
  └───────────────────────────────────────────────────────────────────────────┘
                                       │
                         WebSocket Bidirectional Stream
                                       │
  ┌───────────────────────────────────────────────────────────────────────────┐
  │                           React Mobile Frontend                           │
  │  • ClassroomBoard.tsx (Blackboard Topic Cards & Math Rendering)           │
  │  • ChalkTypewriter.tsx (Smooth Pacing & Instant KaTeX Display)            │
  │  • toolCallDispatcher.ts (updateWhiteboard & setTeachingState Handlers)   │
  │  • liveMessageProcessor.ts (Audio Streaming & Voice VAD Coordination)     │
  └───────────────────────────────────────────────────────────────────────────┘
```

---

### 📋 Phase-by-Phase Execution Roadmap (With Explicit Permission Gates)

#### ✅ Phase 1: Backend Master Prompts & Pedagogy Redefinition for Explainer Mode — COMPLETED
- **Files**: `src/backend/websocket/cherry/cherryPrompts.ts`, `src/backend/websocket/cherry/cherryExplainerPrompts.ts`, `src/backend/websocket/cherry/cherryPhaseDirectives.ts`, `src/backend/websocket/cherry/cherryExplainerGrounding.ts`
- **Results**:
  - Implemented 5-Step Master Educator Prompt Architecture (`buildExplainerMasterKickoffPrompt` & `buildExplainerMasterSystemDirective`).
  - Redefined Explainer phase directives (`intro` Hook ➔ `concept` Hinglish Decoding ➔ `example` Grounded Application & Exam Trap ➔ `doubt` Socratic Breakdown ➔ `transition` Flashcard Checkpoint).
  - Strengthened anti-hallucination grounding (strictly zero synthetic polls, zero arbitrary external formula injections).
  - All files strictly verified under 300 LOC limit (`cherryPrompts.ts`: 250 LOC, `cherryExplainerPrompts.ts`: 97 LOC, `cherryPhaseDirectives.ts`: 58 LOC, `cherryExplainerGrounding.ts`: 35 LOC).
  - Verification: `tsc --noEmit` passed with 0 errors, `compile_applet` build succeeded cleanly, dev server restarted.

#### ✅ Phase 2: Socratic Document Chunking & Structured Blackboard Formatting — COMPLETED
- **Files**: `src/backend/state/socraticChunkEngine.ts`, `src/backend/state/socraticBoardFormatter.ts`, `src/backend/state/sessionStore.ts`, `src/backend/websocket/cherry/cherryWhiteboardHandler.ts`, `src/backend/websocket/cherrySocket.ts`.
- **Delivered**:
  - Modularized chalkboard layout formatting into `src/backend/state/socraticBoardFormatter.ts` (< 200 LOC, keeping both files strictly < 300 LOC).
  - Implemented 5-part master chalkboard chunk structure:
    1. Clean Section Heading (`# 📐 / 🧬 / 🏛️ / ✒️ / 📌 <Title>`)
    2. 💡 Master Formula / Core Law Slate (`$$ ... $$` with normalized KaTeX spacing)
    3. 📐 Variable & Term Intuition
    4. ⚠️ 90% Examiner Trap Box (`> ⚠️ **Examiner Trap / Common Mistake:** ...`)
    5. ⚡ Socratic Checkpoint Question
  - Integrated subject-aware archetype detection (STEM, Biology, Humanities, Literature, General).
  - Resolved Explainer Mode fallback in `cherryWhiteboardHandler.ts` so when Cherry calls `updateWhiteboard`, the active chunk content is guaranteed to render on the client blackboard even if tool call args are minimal or empty.
- **Verification**: `lint_applet` passed with 0 errors, `compile_applet` succeeded, dev server restarted.

#### ✅ Phase 3: WebSocket Tool-Call Choreography & Bidirectional Turn Gating — COMPLETED
- **Files**: `src/backend/websocket/cherrySocket.ts`, `src/backend/websocket/cherry/cherryClientHandler.ts`, `src/backend/websocket/cherry/cherryToolDispatcher.ts`.
- **Delivered**:
  - Re-ordered `onmessage` handling in `cherrySocket.ts`: Tool calls are evaluated and dispatched to the browser **FIRST**, BEFORE forwarding modelTurn audio packets. This guarantees zero audio-chalk lag (the board writes before or at the exact instant Cherry begins speaking).
  - Enhanced student interruption gating: when user interrupts, `whiteboardNotes` state remains safely intact and doesn't get wiped.
  - Added `choreographyStyle: "write_then_read"` in `cherryClientHandler.ts` during topic synchronization, with clean system prompt reinforcement of the 5-step Master Educator cycle.
  - Verified that instant tool responses (`session.sendToolResponse`) return without blocking the Gemini Live audio pipeline.
- **Verification**: `lint_applet` passed with 0 errors, `compile_applet` succeeded, dev server restarted cleanly. All modified files strictly < 300 LOC (`cherrySocket.ts`: 297 LOC, `cherryClientHandler.ts`: 197 LOC, `cherryToolDispatcher.ts`: 196 LOC).

#### ✅ Phase 4: Client-Side Chalkboard Sync, Checkpoint Highlighting & Voice Response — COMPLETED
- **Files**: `src/components/mathRenderer/chalkCalloutHelper.tsx`, `src/components/mathRenderer/ChalkPlainTextRenderer.tsx`, `src/components/board/TeachingPhaseTracker.tsx`, `src/components/board/ChalkboardTopicBlock.tsx`, `src/features/student/classroom/ClassroomBoard.tsx`.
- **Delivered**:
  - Created `chalkCalloutHelper.tsx` (< 120 LOC) to render blockquote callouts:
    - ⚠️ **90% Examiner Trap Box**: Rose chalk warning card (`#FB7185` text/border on dark rose/blackboard canvas) with caution icon and contrast borders.
    - 💡 **Core Intuition / Law Slate Box**: Mint Emerald (`#34D399`) and Golden Amber accents.
    - ⚡ **Socratic Checkpoint Card**: Golden Amber card with interactive `⚡ Socratic Checkpoint` badge and `🎙️ Answer via Mic` call-to-action.
  - Deduplicated definition card rendering in `ChalkPlainTextRenderer.tsx`, dropping the file down to 276 LOC (comfortably below the 300 LOC cap).
  - Aligned `TeachingPhaseTracker.tsx` horizontal progress visualizer to the 5-step Master Educator lifecycle.
- **Verification**: `lint_applet` passed with 0 errors, `compile_applet` succeeded, dev server restarted. All files verified strictly under 300 LOC.

#### ✅ Phase 5: Transition (Flashcard Checkpoint ➔ moveToNextTopic) & Final Delivery — COMPLETED
- **Files**: `src/components/board/ChalkTransitionFlashcard.tsx`, `src/components/board/ChalkboardTopicBlock.tsx`, `src/features/student/classroom/ClassroomBoard.tsx`, `src/components/screens/ClassroomScreen.tsx`, `src/components/board/boardTypes.ts`.
- **Delivered**:
  - Built `ChalkTransitionFlashcard.tsx` (153 LOC) for the Phase 5 transition:
    - Displays a punchy summary flashcard on the blackboard when reaching Phase 5 transition or flashcard checkpoint.
    - Features "⚡ Check Your Learning" recall question, celebratory "+50 XP" topic mastery banner, core equation badge, active mic listening cue, and smooth leap button ("Next Section ➔").
    - Integrated with `ChalkboardTopicBlock.tsx`, `ClassroomBoard.tsx`, and `ClassroomScreen.tsx` with smooth fade/zoom animations.
  - End-to-end multi-subject validation (STEM, Biology, Humanities, Literature).
  - All modified files strictly audited and verified below 300 LOC.
  - Verification: `tsc --noEmit` passed with 0 errors, `compile_applet` build succeeded, dev server restarted cleanly.
