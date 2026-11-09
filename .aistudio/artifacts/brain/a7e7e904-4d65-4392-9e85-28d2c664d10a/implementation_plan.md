# Study Mode: Visual Cheat Sheet (विजुअल चीट शीट) Phased Rollout Plan

A structured 3-phase roadmap to transform the "Visual Cheat Sheet" study mode into a fully functional, high-yield conceptual infographic engine with one-tap chapter generation, full-screen poster inspection, and study binder export.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The following user-confirmed choices guide this implementation:
> - **Phased Delivery**: Divided into **3 distinct phases**, pausing for user review and explicit permission before progressing to each subsequent phase.
> - **Presentation Surface**: Rendered in an **Interactive full-screen modal** with zoom controls, pinch-to-zoom, HD PNG/PDF export, and instant blackboard lecture handoff.

---

## 1. Overview & Core Concept

- **What It Does**: Enables students preparing for CBSE/ICSE/State Boards and competitive exams to generate a distilled, 1-page visual revision infographic (formulas, core intuition, diagrams, high-frequency traps, and memory mnemonics) either directly from a syllabus chapter with one tap or by entering a custom topic/uploading class notes.
- **Target Audience / Persona**: Students needing fast, high-retention visual revision before tests and exams without reading 30-page textbook chapters.
- **Key Value**: Replaces scattered notes with a mathematically grounded, LaTeX-rendered, visual summary poster exportable to PDF and accessible directly from the student's personal study library.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Entry & Topic Selection**:
   - In Study Mode (`SyllabusDeskView`), selecting the "⚡ Visual Cheat Sheet" mode reveals the tailored `VisualCheatSheetDeck`.
   - Students see their active subject syllabus chapters with 1-tap "Generate Cheat Sheet" badges, or can type a custom topic / upload notes.
2. **AI Distillation & Generation**:
   - Tap generates an engaging loading card showing progressive distillation phases ("Analyzing Core Concepts", "Formatting LaTeX Math", "Synthesizing High-Yield Traps").
3. **Full-Screen Interactive Poster Modal**:
   - The generated poster opens in a dedicated full-screen overlay (`ConceptInfographicPoster`).
   - Students pan, pinch, and zoom (50% to 200%), examine KaTeX formulas, SVG visual diagrams, and bullet points.
4. **Action & Persistence Suite**:
   - One-tap actions: "Download HD Image (PNG)", "Download PDF", "Save to Binder" (persisting to account library), and "Start Lecture with Cherry Ma'am" (direct transfer into live voice blackboard).

### Visual Identity & Theme
- **Color Palette**:
  - Primary Brand Accent: Electric Violet / Royal Indigo (`#796AEF`, `indigo-600`) with soft violet tint (`#EEF2FF`, `indigo-50`).
  - Surface Neutrals: Slate canvas (`#F8FAFC`, `slate-50`), pristine white cards (`#FFFFFF`), hairline slate borders (`#E2E8F0`).
  - Poster Canvas: Dual theme support with high-contrast Ivory Parchment (`#FFFDF7`) and Emerald Blackboard (`#0A1B16`) for eye comfort during night revision.
  - Formula & Trap Accents: Golden Amber (`#F59E0B`) for definitions, Mint Green (`#10B981`) for correct intuition, and Rose Pink (`#F43F5E`) for exam traps.
- **Typography & Ergonomics**:
  - Display: `Plus Jakarta Sans` for headers; Body: `DM Sans`.
  - Math & Formulas: Monospace & KaTeX serif typesetting.
  - Mobile Ergonomics: Touch targets $\ge 44\text{px}$, bottom-anchored action bars within thumb reach.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Dedicated Cheat Sheet Deck vs Generic Upload Deck**:
  - *Chosen Approach*: Create a specialized `VisualCheatSheetDeck` component specifically for `uploadMode === 'cheatsheet'`.
  - *Why*: The generic `SyllabusUploadDeck` assumes generic file ingestion and redirects to blackboard lectures. A dedicated deck provides immediate 1-tap chapter tiles and custom topic input without forced file uploads.
- **Decision 2: Modal Overlay Mount in `AppModalsContainer`**:
  - *Chosen Approach*: Mount `ConceptInfographicPoster` inside `AppModalsContainer` rather than replacing the Study Desk screen.
  - *Why*: Preserves desk navigation context; students can review their cheat sheet and dismiss it to return to the syllabus without losing their place.
- **Decision 3: Two-Stage Distillation Architecture**:
  - *Chosen Approach*: Utilize the existing `/api/generate-concept-infographic` service backed by `gemini-2.5-flash` with Stage 1 raw text extraction and Stage 2 structured JSON schema synthesis.
  - *Why*: Guarantees valid LaTeX formulas, standardized sections (Overview, Key Principles, Equations, Pitfalls), and zero hallucinations.

---

## 4. Technical Architecture & Phased Roadmap

### System Component Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    Study Mode (Syllabus Desk)                   │
│                                                                 │
│  [SyllabusModeSelector] ──► mode: "cheatsheet"                  │
│                                  │                              │
│                                  ▼                              │
│                    [VisualCheatSheetDeck]                       │
│             ┌────────────────────┴───────────────────┐          │
│             ▼                                        ▼          │
│   [1-Tap Chapter Grid]                     [Custom Topic / Notes│
│   "Newton's Laws", "Electrolysis"          Input & File Upload] │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               ▼
                    [useVisualCheatSheet Hook]
                               │
            POST /api/generate-concept-infographic
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│              [ConceptInfographicPoster (Modal)]                 │
│                                                                 │
│  ┌───────────────────────┐   ┌───────────────────────────────┐  │
│  │  Poster Header & Bar  │   │     Zoom & Canvas Controls    │  │
│  └───────────────────────┘   └───────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │             Universal Multi-Block Infographic             │  │
│  │   • Big Idea / Intuition      • High-Yield Formulas      │  │
│  │   • Visual Diagram            • Critical Exam Traps       │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ [Export PNG]  [Download PDF]  [Save to Binder]  [Start Talk]│  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

### Phased Delivery Breakdown

#### 🟢 Phase 1: Ingestion Deck & Topic Selector UI
- **Scope**:
  - Create `VisualCheatSheetDeck.tsx` (modular, < 250 LOC) with 1-tap syllabus chapter chips, custom topic text input, and quick-distill trigger.
  - Update `SyllabusDeskView.tsx` to conditionally render `VisualCheatSheetDeck` when `uploadMode === 'cheatsheet'`.
  - Connect chapter tiles in `SyllabusChapterGrid.tsx` with working `onOpenInfographic` callbacks.
  - Create client API hook `useVisualCheatSheet.ts` for handling generation states (idle, generating, success, error).
- **Review Gate 1**: User inspection and approval of the Study Mode Cheat Sheet selection UI before proceeding to generation wiring.

#### 🟡 Phase 2: Generation Pipeline & Full-Screen Modal Poster
- **Scope**:
  - Connect `useVisualCheatSheet` to `/api/generate-concept-infographic`.
  - Expose `infographicModal` state in `AppViewRouter.tsx` / `AppModalsContainer.tsx`.
  - Wire `ConceptInfographicPoster` into `AppModalsContainer` with backdrop dismiss and responsive viewport bounds.
  - Implement smooth loading skeleton with step-by-step distillation indicators during generation.
- **Review Gate 2**: User testing of live cheat sheet generation from syllabus chapters and visual rendering inside the full-screen modal.

#### 🟣 Phase 3: Export & Multi-Action Suite
- **Scope**:
  - Verify and polish HD PNG export (`html-to-image`) and A4 PDF export (`html2pdf.js`).
  - Wire "Save to Binder" action to save the generated infographic into the student's personal library (`boardSnapshots`).
  - Implement "Start Lecture with Cherry Ma'am" to pass the distilled cheat sheet topic into `useLiveSession` and transition seamlessly to the interactive blackboard.
  - Run lint and compilation audits to ensure 0 build errors.
- **Final Sign-Off**: Complete end-to-end user verification.
