# Live Classroom Board Structure & Animation: Multi-Phase Implementation Plan

## 🎯 Executive Summary
Transform the Live Classroom digital blackboard from a linear text stack into a structured, mobile-first visual experience featuring organized colored cards (Chalk palette: White, Golden Amber, Emerald, Rose), a prominent centered diagram stage, dynamic non-repetitive Explainer Mode opening greetings without mentioning document filenames, and smooth chalk typing/SVG drawing animations. Implementation is partitioned into 4 distinct phases with explicit review and permission checkpoints after each phase.

---

## 🚦 User Review & Critical Decisions

> [!IMPORTANT]
> Har phase ke completion aur testing ke baad aapse **next phase ke liye explicit permission** li jayegi. Koi bhi code agle phase ka bina aapki permission ke execute nahi hoga.

- **Confirmed Decision 1 (Greeting Dynamics)**: Explainer Mode me Cherry Ma'am kabhi bhi raw document/file name (`.pdf`, `[Document Name]`, etc.) nahi bolengi. Uski jagah dynamic, welcoming 1-on-1 pedagogical openings rotate hongi.
- **Confirmed Decision 2 (Board Structure)**: Linear vertical text stack ko badalkar "Structured Colored Boxes + Centered Diagram" format me arrange kiya jayega.
- **Confirmed Decision 3 (Phase-Gated Execution)**: Phase 1 (Greeting & Prompt Structure) ➔ Phase 2 (Chalkboard Colored Slates & Diagram Stage) ➔ Phase 3 (Chalk Typewriter & KaTeX Motion) ➔ Phase 4 (Progressive Vector Diagram Stroke Drawing Animation).

---

## 1. Overview & Core Concept

- **What It Does**: Upgrades the digital blackboard in Explainer and Socratic study modes so that students on smartphones view an uncluttered, high-contrast, card-structured blackboard where diagrams are centered and framed, key formulas are highlighted in golden chalk slates, and content animates with natural chalk writing and stroke-by-stroke drawing.
- **Target Persona**: K-12 & Board Exam students (Class 9-12, CBSE/ICSE/State Boards) learning complex STEM subjects on mobile screens.
- **Key Value**: Zero visual clutter, zero boring repetition, and instant focus on key concepts and diagrams without unnecessary vertical scrolling.

---

## 2. User Experience & Visual Design

```
┌──────────────────────────────────────────────────────────┐
│                   MOBILE CLASSROOM VIEW                  │
├──────────────────────────────────────────────────────────┤
│  [TOPIC 1 • LAWS OF REFRACTION]        [● LIVE: CONCEPT] │
├──────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────┐  │
│  │ 📐 CENTER DIAGRAM STAGE (Fixed Aspect Ratio)       │  │
│  │    Ray diagram with animated vector chalk paths    │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │ 💡 CORE INTUITION (Emerald Slate)                  │  │
│  │    "Light bends towards normal when entering..."   │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │ ✍️ FORMULA SLATE (Golden Amber Chalk Box)          │  │
│  │             $$ \frac{\sin i}{\sin r} = \mu $$      │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │ ⚠️ EXAM TRAP / PRO-TIP (Rose Pink Box)             │  │
│  │    "Angles are measured from Normal, not surface!" │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

- **Aesthetic Direction**: High-contrast, warm Socratic Blackboard with clean modern cards.
- **Color Palette & Discipline**:
  - **Blackboard Canvas (60%)**: `#0A1B16` / `#0C201A` (Deep Emerald Slate).
  - **Structural Card Surfaces (30%)**: Clean, low-opacity borders (`border-white/10`, `bg-black/40`, `backdrop-blur-sm`).
  - **Focal Chalk Accents (10%)**:
    - **Bright White (`#FFFFFF`)**: Crisp chalk headings and primary reading lines.
    - **Golden Amber (`amber-300` / `#FCD34D`, border `amber-400/30`, bg `amber-500/10`)**: Key formulas and definitions.
    - **Mint Emerald (`emerald-300` / `#6EE7B7`, border `emerald-500/20`, bg `emerald-500/5`)**: Core intuition and step-by-step logic.
    - **Rose Pink (`rose-300` / `#FDA4AF`, border `rose-500/20`, bg `rose-500/5`)**: Exam traps, common mistakes, and pro-tips.
- **Typography & Hierarchy**:
  - Headers: Display Neo-Grotesque with bold weights.
  - Math: Pristine KaTeX serif (`tabular-nums` for numbers).
  - Chalk Body: Readable, relaxed leading (1.6) with zero orphan lines.

---

## 3. Key Product Decisions & Trade-Offs

- **Card-Based Micro-Slates vs. Monolithic Blackboard Text**:
  - *Chosen Approach*: Deconstruct markdown into distinct semantic slates (Title ➔ Diagram ➔ Intuition ➔ Formula ➔ Tip).
  - *Why*: Eliminates the "bookish wall of text" feeling on mobile viewports; students absorb one visual beat at a time.
  - *Trade-Off*: Requires robust parsing so formulas, SVG diagrams, and callouts neatly nest in their respective color-coded frames without breaking existing KaTeX rendering.
- **Instant Formula Atomic Rendering vs. Character-by-Character Math**:
  - *Chosen Approach*: Render formulas atomically inside the Golden Slate while keeping smooth typewriter animation for natural language explanations.
  - *Why*: Character-by-character typing of raw LaTeX strings (`\frac{...}`) causes broken syntax flashing and visual jitter. Atomic formula appearance maintains clean chalk realism.

---

## 4. Technical Architecture & Component Flow

```
┌──────────────────────────┐     WebSocket Event      ┌─────────────────────────────┐
│  cherrySocket / Prompts  │ ───────────────────────> │    useLiveSession (Client)  │
│  - Dynamic Greetings     │                          │    - State & Volume Sync    │
│  - Structured Template   │                          └──────────────┬──────────────┘
└──────────────────────────┘                                         │
                                                                     ▼
                                                      ┌─────────────────────────────┐
                                                      │    ClassroomBoard           │
                                                      │    - ChalkboardTopicBlock   │
                                                      └──────────────┬──────────────┘
                                                                     │
                                             ┌───────────────────────┴───────────────────────┐
                                             ▼                                               ▼
                              ┌─────────────────────────────┐                 ┌─────────────────────────────┐
                              │    ChalkTypewriter          │                 │    VectorDisplay            │
                              │    - MathRenderer           │                 │    - Centered Frame         │
                              │    - ChalkCardHelper        │                 │    - Animated Path Strokes  │
                              │    - Golden Formula Slates  │                 │    - Labeled Callout Chips  │
                              └─────────────────────────────┘                 └─────────────────────────────┘
```

---

## 📅 The 4 Implementation Phases

### 🔹 Phase 1: Dynamic Greeting & Structured Blackboard Prompt Generation
- **Focus**: Server-side Explainer Mode prompt generation & opening script rotation.
- **Deliverables**:
  - Ensure zero mention of document/file name in verbal script.
  - Connect dynamic opening templates to session initialization so Cherry speaks fresh, encouraging greetings each time.
  - Structure `updateWhiteboard` prompt directives to output clear semantic sections (Diagram, Intuition, Formula Slate, Exam Trap) rather than raw text walls.
- **Verification**: `lint_applet` & `compile_applet`.
- **Checkpoint**: Stop and ask user permission before starting Phase 2.

### 🔹 Phase 2: Chalkboard Card Hierarchy & Centered Diagram Stage [COMPLETED ✅]
- **Focus**: Frontend layout components (`ChalkboardTopicBlock.tsx`, `ChalkCardHelper.tsx`, `VectorDisplay.tsx`, `MathBlockRenderer.tsx`, `chalkThemes.ts`).
- **Deliverables Completed**:
  - ✅ **Center-stage diagram container**: Constrained mobile-friendly canvas height (`max-h-[260px]`), framed with `border-emerald-500/20` and blueprint badge indicator (`📐 Fig: Schematic Model / आरेख`).
  - ✅ **Golden Amber Formula Slate**: Block math and KaTeX formulas styled in `#FCD34D` Golden Amber slate (`border-amber-400/40 bg-amber-400/5`) with atomic `✍️ GOLDEN FORMULA SLATE` banner.
  - ✅ **Mint Emerald Intuition Slate**: `Mint Emerald #34D399` styling for Core Intuition, fundamental laws, and takeaways.
  - ✅ **Rose Pink Exam Warning Slate**: Preserved and refined warning/mistake trap boxes (`#FB7185` / `rose-400`).
  - ✅ **Breathing space**: 16px/18px clean spacing across all cards, zero cramped stacking.
- **Verification**: `lint_applet` and `compile_applet` passed with 0 errors.
- **Checkpoint**: User permission required to proceed to Phase 3.

### 🔹 Phase 3: Smooth Progressive Chalk Typing & Atomic Formula Motion [COMPLETED ✅]
- **Focus**: `ChalkTypewriter.tsx`, `useChalkTypewriter.ts`, `typewriterStepEngine.ts`, `atomicMathEngine.ts`, and `MathBlockRenderer.tsx`.
- **Deliverables Completed**:
  - ✅ **Atomic formula reveals**: LaTeX math formulas and chemical reactions appear cleanly without broken code flickering.
  - ✅ **Natural speech-synchronized typing cadence**: Audio-duration-paced adaptive cadence (WPS Controller) decoupled into `typewriterStepEngine.ts`.
  - ✅ **Prefers-reduced-motion compliance**: Automatic instant rendering when accessibility reduced-motion is requested.
  - ✅ **Tap-to-reveal instant completion**: Students can tap anywhere on the chalkboard typing container to immediately unroll all text without waiting.
  - ✅ **Smooth formula entry motion**: Added `animate-formula-reveal` (CSS transform and opacity transition) across KaTeX block slates and formula cards.
- **Verification**: `lint_applet` & `compile_applet` passed with 0 errors.
- **Checkpoint**: Stop and ask user permission before starting Phase 4.

### 🔹 Phase 4: Progressive SVG Vector Diagram Stroke Drawing Animation [COMPLETED ✅]
- **Focus**: `VectorDisplay.tsx`, `VectorCanvasContainer.tsx`, `useVectorStrokeAnimation.ts`, and `index.css`.
- **Deliverables Completed**:
  - ✅ **Progressive chalk vector stroke drawing**: Real-time chalk path tracing using calculated geometry lengths, dynamic `stroke-dasharray` and `stroke-dashoffset` with 60fps easing curves.
  - ✅ **Staggered stroke sequencing**: Coordinate axes and primary vector curves draw first, followed in natural rhythm by component lines and vectors.
  - ✅ **Chalk glow & stroke active pulse**: Added `chalk-stroke-active` and `@keyframes chalkDiagramStrokeGlow` on the chalkboard during drawing.
  - ✅ **Graceful label & annotation reveal**: Text labels and angle notations fade in smoothly after diagram lines complete.
  - ✅ **Tap-to-reveal instant completion**: Students can tap the diagram anytime to immediately reveal the full diagram without waiting.
  - ✅ **Accessibility & redraw support**: Respects `prefers-reduced-motion` and provides instantaneous replay with the Redraw (`RefreshCw`) button.
- **Verification**: `lint_applet` & `compile_applet` passed with 0 errors.
- **Final Summary**: All 4 Phases of Classroom Board Layout & Typing/Drawing Animation are now fully delivered!
