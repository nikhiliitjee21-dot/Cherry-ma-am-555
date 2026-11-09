# MANDATORY ARCHITECTURAL DIRECTIVE FOR ALL AI AGENTS & ENGINEERS
> **PERMANENT RULE:** Read and strictly enforce every section of this document before writing, modifying, or refactoring ANY code in this repository.

---

## 🏛️ CORE CODE ARCHITECTURE & 100% MODULARITY POLICY

This codebase is **100.00% Fully Modular (<300 LOC Cap)** across all 730+ files. 
Any AI Coding Agent (Cursor, Claude, Copilot, Gemini, ChatGPT, Devin, Cline, Roo-Code, etc.) working on this project is **STRICTLY FORBIDDEN** from introducing monolithic files, monster functions, or mega-orchestrators under any circumstance.

---

### 🚨 1. HARD 300 LINES OF CODE (LOC) LIMIT
- **No single file** (`.ts`, `.tsx`, `.js`, `.jsx`, `.css`) may exceed **300 lines of code**.
- If any requested feature, bug fix, or expansion would cause a file to approach or cross 250–300 lines, you **MUST immediately decouple and decompose** the logic into atomic sub-components or utility modules under a dedicated subdirectory.
- **Entry Points & Routing Hubs** (e.g., `App.tsx`, `server.ts`, `routes.ts`, `index.ts`) must remain ultra-thin coordinators (**strictly < 100 LOC**).

---

### 🗂️ 2. STANDARD DECOUPLED FOLDER CONTRACT
Every module or view in the application MUST follow this decoupled layered pattern:

```text
feature-folder/
├── [Feature]Types.ts         # Shared interfaces, state shapes, and prop contracts (<100 LOC)
├── [Feature]Data.ts          # Constants, presets, static datasets, mock vectors (<150 LOC)
├── subcomponents/            # Atomic visual slices (<150 LOC each)
│   ├── SubHeader.tsx
│   ├── SubCardItem.tsx
│   └── SubFooterAction.tsx
├── use[Feature]Logic.ts      # Custom React hook encapsulating state, effects, API (<150 LOC)
├── [Feature]View.tsx         # Clean coordinator composing atomic subcomponents (<150 LOC)
└── index.ts                  # Clean barrel export re-exporting types and views (<20 LOC)
```

**Never merge:**
- UI rendering with raw calculations or data transformations.
- Socket network streaming handlers with JSX presentation.
- Data contracts/interfaces directly into component files (use `types/` or `[feature]Types.ts`).

---

### 🩺 3. SURGICAL BUG-FIXING & REGRESSION SAFETY
When repairing issues or adding incremental logic:
1. **Never Rewrite Working Modules:** Do NOT replace entire files or wipe out existing handlers, hooks, props, or state machines.
2. **Make Targeted, Minimal Edits:** Change only the exact lines causing the error or needing the hook.
3. **Backward Compatibility:** When refactoring, always preserve existing export signatures using a thin barrel export or wrapper so that other 700+ dependent files do not break.
4. **Zero Monolith Hacks:** If an existing file is already modularized (e.g., in a sub-folder with a thin barrel export), **NEVER** merge the sub-modules back into a single monolithic file.

---

### 📱 4. MOBILE-FIRST NATIVE ERGONOMICS & STYLING SYSTEM
1. **Mobile-First Canvas:** All layouts, screens, sheets, and dialogs must be designed natively for smartphone touch viewports. On larger desktop viewports, they must remain framed within a centered, ergonomic mobile canvas container (`max-w-md` or `max-w-lg`).
2. **Thumb-Friendly Touch Targets:** All interactive buttons, chips, and triggers must be `min-h-[44px]` or easily clickable with touch safe-areas.
3. **Unified Brand Color Palette:**
   - **Primary Brand Indigo:** `#796AEF` (`indigo-600` / `indigo-700`)
   - **Soft Indigo Tint:** `#EEF2FF` (`indigo-50` / `indigo-100`)
   - **Surfaces & Cards:** Clean `#FFFFFF` and Slate canvas `#F8FAFC`
   - **Socratic Blackboard:** Deep Emerald Canvas `#0A1B16` / `#0C201A` with White/Amber/Mint chalk accents.
   - **Never introduce:** Random unapproved colors, neon purples, or mismatched themes.

---

### 🧪 5. MANDATORY PRE-COMPLETION INTEGRITY AUDIT
Before concluding any task or output, you MUST verify:
1. **Lint Check:** Run `npm run lint` (or `tsc --noEmit`) to verify 0 syntax or type errors.
2. **Build Compilation:** Run `npm run build` to confirm 0 compilation errors.
3. **LOC Audit:** Verify no created or edited file exceeds 300 LOC.
4. **Dev Server Check:** Ensure the backend/frontend runs clean (`HTTP 200 OK`).

---
*Enforced across all agent systems and human contributors.*
