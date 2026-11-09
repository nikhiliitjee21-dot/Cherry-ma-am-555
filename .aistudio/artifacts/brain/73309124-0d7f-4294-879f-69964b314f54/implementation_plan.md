# Implementation Plan: Markdown Table Preservation & Divider Collision Fix in `extractIntroChalkNotes`

## Problem Analysis & Verification
In `src/backend/websocket/cherry/cherryExplainerPrompts.ts` (lines 34–60), `cutMarkers` contains `"---"` for detecting horizontal dividers.
Because `lower.indexOf("---")` executes a raw substring search without line boundaries, it matches character 1 of markdown table separator rows (`|---|---|---|---|`).
This causes `extractIntroChalkNotes` to cut the blackboard text right after the first pipe of the separator row:
```markdown
| Position of Object | Position of Image | Relative Size | Nature of Image |
|
```
This leaves an unclosed dangling `|` pipe, producing malformed markdown that breaks chalkboard table rendering.

---

## 2-Phase Phased Implementation Roadmap

### Phase 1: Standalone Horizontal Divider Regex & Table Boundary Guard
- **Goal**: Safely distinguish standalone horizontal rules (`<hr />`) from table separator rows, and guarantee that markdown tables are never mutilated mid-table.
- **File Affected**:
  - `src/backend/websocket/cherry/cherryExplainerPrompts.ts` (currently 188 LOC, cap: 300 LOC)
- **Changes**:
  1. Remove `"---"` literal from `cutMarkers` array.
  2. Add dedicated line-anchored divider detection using regex `/(?:^|\n)\s*(?:-{3,}|\*{3,}|_{3,})\s*(?:\n|$)/` that excludes any lines containing pipe `|` characters.
  3. Add table boundary guard: if `cutIdx` lands inside an active markdown table (between the opening `|` row and closing `|` row), roll back cleanly to the start of the table so no broken table fragment is ever rendered on the chalkboard.
  4. Ensure `slice` never ends with a dangling, unclosed pipe row (`\n|`).
- **Verification**: Run unit checks in TypeScript to confirm tables remain 100% intact or cut cleanly before the table start.

---

### Phase 2: Comprehensive Test Suite, Build Verification & Server Restart
- **Goal**: Add automated regression tests for markdown tables, verify zero compilation/lint errors, and ensure dev server health.
- **Files Affected**:
  - `scripts/test-kickoff-sync.ts`
- **Changes**:
  1. Add Suite 5 to `test-kickoff-sync.ts`:
     - Test A: Concave Mirror Ray Tracing summary table (contains `|---|---|---|---|`) is preserved without premature truncation.
     - Test B: Standalone horizontal divider `\n---\n` correctly triggers a cut without affecting table rows.
     - Test C: Table followed by `### 📝 Worked Numerical` preserves the entire table and cleanly cuts the numerical.
     - Test D: Zero dangling pipe characters (`\n|`) in extracted blackboard notes.
  2. Run `npx tsx scripts/test-kickoff-sync.ts`.
  3. Run `lint_applet` (`tsc --noEmit`) and `compile_applet` (`vite build`).
  4. Restart dev server (`restart_dev_server`) and verify `/api/health`.

---

## Architectural Commitments
- Strict adherence to < 300 LOC cap per file.
- Zero monolithic reversion.
- Mandatory pause and user permission request before starting Phase 1 and between all subsequent phases.
