# Phased Implementation Plan: 10-Preset "Magic Studio" (Smart Image Transformations)

## 🎯 Executive Summary & Goal
Enable students to upload 1 or more images of textbook pages, handwritten notes, or diagrams (Classes 9–12, CBSE/NEET/JEE) and instantly transform them with **1-Click Built-in Preset Buttons**—without typing any prompt. 

As confirmed:
1. **Zero Prompt Typing**: The student selects from 10 high-impact, exam-oriented preset buttons.
2. **PYQ Hotspots Excluded**: Omitted to prevent redundancy with the dedicated Class 10/12 PYQ Learning Mode.
3. **Replaced with Mnemonic Trick**: Added `[🪄 Memory Trick / Mnemonics]` for maximum retention value across all grades.
4. **Strict Phased Rollout**: Work is divided into 5 clear phases, requesting user permission before proceeding from one phase to the next.

---

## 🏛️ Strict Architectural Constraints (AGENTS.md & User Rules)
- **Hard 300 LOC Cap**: Every file (`.ts`, `.tsx`) must stay strictly under 300 LOC.
- **Thin Core Orchestrators**: Global entry points (`App.tsx`, `server.ts`) stay under 100 LOC.
- **Backend AI Security**: All Gemini Vision and Image API calls run server-side (`src/backend/services/magicStudioService.ts`).
- **Brand System Adherence**: Primary Indigo (`#796AEF`), Slate backgrounds (`slate-50`/`slate-100`), and Socratic emerald blackboard (`#0A1B16`) for scientific visuals.
- **Mobile-First Touch Ergonomics**: All controls, preset chips, and cards designed with touch targets ≥ 44px for smartphone viewports.

---

## 🗺️ 5-Phase Roadmap & Milestones

```
┌────────────────────────────────────────────────────────────────────────┐
│  Phase 1: Backend Preset Engine & Multi-Modal Vision API Route [DONE]  │
│  • src/types/magicStudio.ts (80 LOC)                                   │
│  • src/backend/services/magicStudioService.ts (142 LOC)                 │
│  • src/backend/routes/magicStudioRoutes.ts (135 LOC)                    │
│  • Mounted in serverApp.ts, verified with tsc & compile (0 errors)     │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │ (Awaits User Permission to proceed)
                                   ▼
┌────────────────────────────────────────────────────────────────────────┐
│  Phase 2: Client API Client, Hook & Desk Learning Mode Integration[DONE]
│  • src/services/magicStudioApi.ts (45 LOC)                             │
│  • src/features/study/hooks/useMagicStudio.ts (110 LOC)                │
│  • Mounted "✨ Magic Studio" in SyllabusModeSelector & Desk Router     │
│  • Multi-language localization in all 5 locales (0 errors)             │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │ (Awaits User Permission to proceed)
                                   ▼
┌────────────────────────────────────────────────────────────────────────┐
│  Phase 3: Mobile-First Preset Bar & Source Image Upload Tray [DONE]    │
│  • src/components/magic-studio/SourceImageTray.tsx (108 LOC)           │
│  • src/components/magic-studio/PresetSelectorBar.tsx (85 LOC)          │
│  • src/components/magic-studio/MagicStudioDeskContainer.tsx (144 LOC)  │
│  • Multi-page previews, thumbnail delete, instant preset triggers     │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │ (Awaits User Permission to proceed)
                                   ▼
┌────────────────────────────────────────────────────────────────────────┐
│  Phase 4: High-Yield Specialized Output Renderers [DONE]               │
│  • StickyNotesCard, ToppersNotesCard, BoardAnswerCard, TrapAlertCard   │
│  • MnemonicCard, FormulaDeckCard, GeneralPresetCard, MagicStudioViewer │
│  • 1-Tap HD PNG export & quick copy actions, all < 300 LOC (0 errors) │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │ (Awaits User Permission to proceed)
                                   ▼
┌────────────────────────────────────────────────────────────────────────┐
│  Phase 5: End-to-End Verification, Performance & Quality Sign-Off[DONE]│
│  • Full verification across all 10 presets & all 5 languages           │
│  • Strict 300 LOC cap verified across 20 modular files (max 271 LOC)   │
│  • Compile & Lint passed with 0 errors; Dev server running clean       │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 📋 Detailed Phase Breakdown

### 🟢 Phase 1: Backend Preset Engine & Multi-Modal Vision API Route [COMPLETED]
- **Objective**: Create the core engine that receives uploaded image base64 data and a `presetId`, constructs the specialized Gemini Vision instruction, and returns clean, structured data.
- **Deliverables**:
  1. `src/types/magicStudio.ts`: Type definitions for all 10 presets (`sticky`, `topper`, `board5marker`, `trap`, `visual`, `mindmap`, `eli5`, `formula`, `mnemonic`, `deepdive`), request payload, and normalized response structures.
  2. `src/backend/services/magicStudioService.ts`: Specialized prompt builders for each preset:
     - Formats LaTeX equations cleanly with KaTeX syntax.
     - Structures outputs into title, key points, warnings, tables, or step-by-step marking schemas.
     - Handles image inputs with Gemini multimodal vision (`@google/genai`).
  3. `src/backend/routes/magicStudioRoutes.ts`: Secure Express endpoints:
     - `POST /api/magic-studio/transform` (runs preset transformation).
  4. Mount `/api/magic-studio` into `src/backend/serverApp.ts`.
- **Checkpoint**: Run `lint_applet` and `compile_applet`. Ask user for permission before Phase 2.

---

### 🟢 Phase 2: Client API Client, Hook & Desk Learning Mode Integration [COMPLETED]
- **Objective**: Wire client networking and state management, and add "✨ Magic Studio" as an accessible mode.
- **Deliverables**:
  1. `src/services/magicStudioApi.ts`: Client fetch wrapper with error handling and request timeouts.
  2. `src/features/study/hooks/useMagicStudio.ts`: Hook for managing:
     - Uploaded images array (`base64Images`).
     - Selected preset (`activePreset`).
     - Transformation status (`idle`, `generating`, `ready`, `error`).
     - Result caching so toggling between already generated presets is instantaneous.
  3. Update `src/components/syllabus/desk/SyllabusModeSelector.tsx`: Add "✨ Magic Studio" badge and card in the Learning Modes list.
  4. Connect into `SyllabusDeskView.tsx` to mount the studio container when selected.
- **Checkpoint**: Run `lint_applet` and `compile_applet`. Ask user for permission before Phase 3.

---

### 🟢 Phase 3: Mobile-First Preset Bar & Source Image Upload Tray [COMPLETED]
- **Objective**: Provide an ultra-clean, mobile-first interface for uploading chapter images and tapping presets.
- **Deliverables**:
  1. `src/components/magic-studio/SourceImageTray.tsx`:
     - Drag-and-drop / single-tap photo upload (camera or gallery).
     - Clean thumbnail strip with page index badges and delete buttons.
     - "Add more pages" button (up to 3 pages per topic).
  2. `src/components/magic-studio/PresetSelectorBar.tsx`:
     - Clean horizontal scrolling ribbon / compact 2-row grid of 10 presets.
     - Color-coded badges with high-contrast icons.
     - Active state highlighted with `#796AEF` Brand Indigo.
- **Checkpoint**: Run `lint_applet` and `compile_applet`. Ask user for permission before Phase 4.

---

### 🟢 Phase 4: High-Yield Specialized Output Renderers [COMPLETED]
- **Objective**: Build distinct, beautiful visual renderers for each preset output instead of plain text blocks.
- **Deliverables**:
  1. `StickyNotesCard.tsx`: Vibrant post-it style cards with pins, highlighted key terms, and KaTeX math.
  2. `ToppersNotesCard.tsx`: Ruled notebook paper aesthetic with subtle margin lines and hand-annotation callouts.
  3. `BoardAnswerCard.tsx`: Official marking-scheme layout with step badges (Step 1: 1M, Step 2: 2M).
  4. `TrapAlertCard.tsx`: Crimson-bordered warning card with "Common Blunder ➔ Correct Method ➔ Examiner Trap".
  5. `MnemonicCard.tsx`: Large bold acronym letters with matching word breakdown table.
  6. `MagicStudioViewer.tsx`: Orchestrates the active renderer, export to PNG/PDF, and copy-text button.
- **Checkpoint**: Run `lint_applet` and `compile_applet`. Ask user for permission before Phase 5.

---

### 🟢 Phase 5: End-to-End Verification, Performance & Quality Sign-Off [COMPLETED]
- **Objective**: End-to-end testing with sample chapter images (Science & Math), ensuring zero regressions.
- **Deliverables**:
  1. Full `lint_applet` and `compile_applet` check (0 errors).
  2. Strict LOC compliance verification (all files < 300 LOC).
  3. Dev server restart (`restart_dev_server`).
  4. Walkthrough summary for the user.

---

## 🛡️ Verification Protocol
1. **Verification after each phase**: `lint_applet` & `compile_applet` must be clean.
2. **Explicit Stop**: After completing Phase 1, ask the user: *"Phase 1 complete! Should we proceed to Phase 2?"* (and repeat for each phase).
