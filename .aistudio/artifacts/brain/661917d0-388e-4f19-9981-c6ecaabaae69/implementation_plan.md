# Implementation Plan: Explainer Mode Teaching & Whiteboard Architecture Overhaul

## 🎯 User Brief & Core Objectives
1. **Content Fidelity (Same-to-Same Order):** Whatever contents (text, formulas, equations, diagrams) the student uploads must be rendered on the digital blackboard in the exact same format and sequential order without loss or distortion.
2. **Chunk-by-Chunk Progressive Progression:** The full document must NOT be dumped onto the board at once. It must be partitioned into meaningful, pedagogical chunks. Cherry Ma'am must write, read, decode, and explain one chunk completely before writing the next chunk to the board.
3. **No Marking / Circle / Underline Tools:** Deprecate `circleTermOnBoard` and circle/underline annotations completely since they fail to align reliably with dynamic KaTeX formulas and SVG diagrams.
4. **Two Pedagogical Styles Only:**
   - **Style 1 ("Write First then Read"):** Board places/renders the complete chunk first -> Cherry directs eyes to the board -> reads line-by-line verbatim -> decodes word-by-word with intuitive real-world analogies.
   - **Style 2 ("Simultaneous Voice & Writing"):** Board writes/types concurrently with spoken voice, perfectly synchronized at 14–18 CPS human cadence.
5. **Strict Modular Architecture:** Every file must remain strictly under 300 LOC, fully typed, with zero monolithic reversion.

---

## 🏛️ Impact Mapping & Architectural Boundaries

### 1. Existing Files Affected (Surgical Updates):
- `src/backend/websocket/cherry/cherryTools.ts`: Remove `circleTermOnBoard` tool declaration and clarify `updateWhiteboard` choreography styles (Style 1: `write_then_read`, Style 2: `simultaneous_chalk_and_talk`). (~95 LOC)
- `src/backend/websocket/cherry/cherryWritingPacingRules.ts`: Overhaul choreography rules to explicitly enforce Style 1 and Style 2, banning all circle/underline tool calls. (~85 LOC)
- `src/backend/websocket/cherry/cherryLineByLineDecodingLaw.ts`: Strengthen strict verbatim quoting and word-by-word decoding laws for Explainer Mode. (~110 LOC)
- `src/backend/websocket/cherry/cherryToolDispatcher.ts`: Remove `circleTermOnBoard` handler; handle chunk-level progression cleanly. (~150 LOC)
- `src/backend/state/socraticChunkEngine.ts`: Refine meaningful chunking boundaries so document text, equations, and diagrams are segmented into logical pedagogical units without chopping equations mid-formula. (~140 LOC)
- `src/backend/websocket/cherry/cherryPrompts.ts`: Enforce strict chunk-by-chunk delivery directives (Chunk $K$ completes $\rightarrow$ Socratic comprehension check $\rightarrow$ Next Chunk unlocks). (~240 LOC)
- `src/components/chalkTypewriter/useChalkTypewriter.ts` & `sectionPhaseGating.ts`: Align frontend typewriter pacing for Style 1 (instant chunk placement when requested) and Style 2 (simultaneous vocal-chalk synchronization).
- `src/hooks/live-session/toolCallDispatcher.ts`: Clean up legacy `circleTermOnBoard` references.

---

## 🚀 Phased Implementation Breakdown

### 🔹 Phase 1: Removal of Circle/Underline Annotation & Pacing Law Overhaul
- **Objective:** Eliminate the broken marking/circle mechanism from both backend tool declarations and prompt rules, and establish the 2 pristine teaching styles.
- **Tasks:**
  1. Remove `circleTermOnBoard` tool declaration from `cherryTools.ts`.
  2. Overhaul `cherryWritingPacingRules.ts`:
     - **Style 1 ("Write First then Read"):** Place the chunk notes on the board at $t=0$, verbally direct attention ("Board par dekhiye..."), quote line-by-line verbatim, and decode word-by-word into Hinglish.
     - **Style 2 ("Simultaneous Voice & Writing"):** Speak aloud while typewriter simultaneously unrolls characters at matching human cadence (14–18 CPS).
     - Ban all circle, box, and underline calls completely.
  3. Clean up `cherryToolDispatcher.ts` and `toolCallDispatcher.ts` to remove deprecated annotation handlers.

---

### 🔹 Phase 2: Meaningful Document Chunking & Same-to-Same Preservation
- **Objective:** Ensure all uploaded content (definitions, mathematical derivations, KaTeX blocks, XML SVG diagrams) is preserved in exact chronological order and partitioned into clean, self-contained semantic chunks.
- **Tasks:**
  1. Audit and upgrade `socraticChunkEngine.ts`:
     - Ensure KaTeX display equations (`$$...$$`), chemical equations (`\ce{...}`), and `<svg>` blocks never get split across chunks.
     - Extract clean chunk headers, body text, equations, and diagrams preserving original sequence.
  2. Ensure each chunk represents a single bite-sized learning objective:
     - Chunk A: Core Definition & Physical Meaning / Diagram.
     - Chunk B: Formula / Law / Derivation step.
     - Chunk C: Worked Example / Real-World Application / Numerical.
  3. Validate chunk serialization in `sessionStore.ts`.

---

### 🔹 Phase 3: Strict Chunk-by-Chunk Progression Engine & Explainer Prompts
- **Objective:** Guarantee that Chunk $N+1$ is NEVER written to the board until Chunk $N$ has been completely read, decoded, and validated with the student.
- **Tasks:**
  1. Update `cherryPrompts.ts` (`buildCherrySystemInstruction` and `buildCherryKickoffPrompt`):
     - Inject active chunk $N$ as the sole board content for the current step.
     - Enforce: No future chunk text may appear on the board until the student confirms understanding or teacher calls `moveToNextTopic()`.
  2. Refine `cherryPhaseDirectives.ts`:
     - Direct Cherry Ma'am to perform the full 4-step cycle:
       1. **Write:** Place active chunk on board.
       2. **Read:** Read lines verbatim aloud (Direct Quotation).
       3. **Decode:** Decode every variable, word, and diagram part.
       4. **Explain & Socratic Check:** Ask a low-friction question ("Kya yeh step clear hua?") before progressing.
  3. Update `cherryTopicTransitionHandler.ts` to increment active chunk index and load next chunk cleanly on the board upon student confirmation.

---

### 🔹 Phase 4: Frontend Typewriter & Dual-Style Synchronization Engine
- **Objective:** Synchronize UI chalkboard rendering with the 2 styles (Instant clean chunk display for Style 1, voice-locked typewriter for Style 2).
- **Tasks:**
  1. In `useChalkTypewriter.ts` & `sectionPhaseGating.ts`:
     - Support Style 1 (`choreographyStyle: "write_then_read"`): unroll the active chunk immediately to let student read while teacher quotes.
     - Support Style 2 (`choreographyStyle: "simultaneous_chalk_and_talk"`): maintain the smooth 14–18 CPS human speech envelope cadence with punctuation pauses.
  2. Verify math rendering in `MathRenderer.tsx` and `MathBlockRenderer.tsx` to ensure KaTeX and SVG display cleanly without broken annotation wrappers.
  3. Run comprehensive linting and compilation verification (`lint_applet` & `compile_applet`) ensuring strict < 300 LOC compliance across all touched files.
