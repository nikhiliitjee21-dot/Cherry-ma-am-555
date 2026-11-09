# Step 4 Implementation Plan: Style 2 Chalk Pacing, Anti-Sprint Slow Crawl & Audio-Gated Chalk Synchronization

## Title & Summary
Eliminate jarring 120 CPS hyper-sprints during teacher vocal breath pauses in Style 2 (*Simultaneous Chalk & Talk*), replace with a natural, human chalk slow crawl (~6–8 CPS), and synchronize the opening typewriter stroke of new topic chunks with incoming speech audio via a fail-safe watchdog gate.

---

## 2-Phase Execution Roadmap for Step 4

```
┌────────────────────────────────────────────────────────┐
│  Phase 4.1: Style 2 Anti-Sprint & Slow Crawl (~6–8 CPS)│
│  • Eliminate 120 CPS machine-gun sprint in Style 2     │
│    during teacher vocal pauses (!isCherrySpeaking).    │
│  • Implement human chalk slow crawl (~6–8 CPS,        │
│    ~130–150ms delay) for mid-turn breath pauses.       │
│  • Smooth deceleration finish on turn end to prevent   │
│    stalls or rubber-banding while keeping Style 1      │
│    (write_then_read) brisk rendering intact.           │
└───────────────────────────┬────────────────────────────┘
                            │ (User Permission Gate)
┌───────────────────────────▼────────────────────────────┐
│  Phase 4.2: Audio-Gated Typing Release with Watchdog   │
│  • Create modular typewriterAudioGate.ts (< 80 LOC)   │
│    to hold the first stroke of Style 2 chunks until    │
│    Cherry's physical audio playback actually starts.   │
│  • Enforce 1200ms fail-safe watchdog timer to 100%     │
│    prevent deadlocks (e.g. muted audio/tab suspension).│
│  • Preserve strict < 300 LOC cap across all modules.   │
└────────────────────────────────────────────────────────┘
```

---

## Detailed Phase Breakdown

### Phase 4.1: Style 2 Anti-Sprint & Natural Chalk Slow Crawl (~6–8 CPS) (COMPLETED ✅)
- **Target File:** `src/components/chalkTypewriter/typewriterWpsController.ts` (275 LOC - strictly maintained < 300 LOC cap)
- **Accomplished Improvements:**
  1. *Eliminated 120 CPS Machine-Gun Sprint in Style 2:* Disabled the aggressive turn-completion catch-up sprint for `simultaneous_chalk_and_talk`.
  2. *Deliberate Chalk Slow Crawl (~6–8 CPS):* Tuned `HUMAN_CADENCE.SILENCE_CPS` to 7 CPS (~142ms delay per character) and locked `charsPerStep = 1` during vocal breath pauses. The teacher's chalk hand now moves in continuous, human motion rather than erratically sprinting or freezing.
  3. *Preserved Style 1 Brisk Note-Taking:* Maintained 28–36 CPS rapid unroll for `write_then_read` so notes complete on the board before Cherry begins reading line-by-line.
- **Verification:** `tsc --noEmit` passed with 0 errors, `lint_applet` passed, and `compile_applet` succeeded.

---

### Phase 4.2: Audio-Gated Typing Release with Watchdog Safety (COMPLETED ✅)
- **Target Files:**
  - `src/components/chalkTypewriter/typewriterAudioGate.ts` (73 LOC - strictly < 80 LOC)
  - `src/components/chalkTypewriter/useChalkTypewriter.ts` (291 LOC - strictly < 300 LOC cap)
- **Accomplished Improvements:**
  1. *Silence-Typing Elimination on Topic Change:* When `moveToNextTopic` or chunk progression unrolls a fresh Style 2 chunk, typewriter advancement holds at index 0 until browser Web Audio output physically starts sounding (`sessionState === "speaking"` and `volume >= 0.002`). The chalk will never write in dead silence before neural audio starts.
  2. *Fail-Safe Watchdog (1200ms Timeout):* Added an automated 1200ms fail-safe timer in `evaluateAudioGate`. If audio is muted, autoplay-blocked, or delayed, the gate automatically releases after 1.2s to guarantee zero blackboard deadlocks or frozen states.
  3. *Strict Architectural Discipline:* Created standalone modular file `typewriterAudioGate.ts` (73 LOC) and streamlined `useChalkTypewriter.ts` (291 LOC), fully complying with the permanent 300 LOC cap and modular MVC design rules.
- **Verification:** Both `lint_applet` (`tsc --noEmit`) and `compile_applet` passed with zero errors.

---

## 🎯 Summary of Step 4 Completion
Both **Phase 4.1** (Anti-Sprint Slow Crawl ~6–8 CPS) and **Phase 4.2** (Audio-Gated First-Stroke Release with 1200ms Watchdog) are now 100% completed and verified in the codebase!
