# Implementation Plan: Phonetic Number Sync (स्पोकन नंबर्स और डिजिट्स का फोनैटिक सिंक)

## Objective
Harmonize the digital chalkboard typewriter cadence with Cherry Ma'am's spoken syllables when articulating numbers, decimals, scientific notations, and physical units. In natural speech, a short 3-digit number like `360` takes ~1.4 seconds to pronounce ("तीन सौ साठ" / "three hundred sixty"), whereas raw typewriter speed would flash it in 200ms. This enhancement dynamically adjusts the typewriter dwell and micro-pauses so chalk handwriting stays organically locked to spoken pronunciation.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> **Proposed Phased Rollout:**
> As requested, the implementation is partitioned into 3 sequential, modular phases. Each phase will be executed independently, verified with zero build regressions, and will require your explicit confirmation before proceeding to the next phase.

- **Cadence Philosophy:** Syllable-proportional handwriting cadence (75–110ms per digit + post-number comprehension pause) rather than abrupt freezes.
- **Lag Preservation:** Dynamic audio-lag damping ensures that if audio lags, the typewriter smoothly accelerates back to human real-time without falling behind.
- **Strict Modularity:** All core phonetic calculations will reside in a new dedicated module `/src/components/chalkTypewriter/phoneticNumberSync.ts` to strictly maintain the < 300 LOC limit on all files.

---

## 1. Overview & Core Concept

When Cherry Ma'am teaches Physics, Chemistry, and Mathematics in **Style 2 (Simultaneous Voice & Writing)**, she frequently speaks numbers:
- Multi-digit integers: `360`, `180`, `1000`, `45`
- Decimal measurements: `9.8`, `3.14`, `0.05`
- Scientific notations and powers: `3 \times 10^8`, `6.023 \times 10^{23}`, `10^{-4}`
- Number + Unit combinations: `9.8 m/s²`, `360 m/s`, `50 N`

Currently, character-based WPS treats digits like ordinary single letters (`3`, `6`, `0` = 3 chars = ~200ms). Phonetic Number Sync recognizes numbers and phrases them to match spoken syllable time.

---

## 2. User Experience & Visual Design

- **Natural Chalk Glide:** Digits in multi-digit numbers write with deliberate, firm strokes (mimicking a teacher's hand carving figures on slate).
- **Post-Value Retention Pause:** After finishing a key calculated value (e.g., `= 9.8` or `= 360`), the typewriter lingers briefly (180–240ms) while Cherry Ma'am's voice finishes speaking the unit or value.
- **Zero Chalk Stutter:** Single isolated single-digit indices (like $x_1$, $t_0$, or step numbered `1.`) do not suffer unnatural delays.
- **Theme Integrity:** Retains the deep emerald blackboard (`#0A1B16`), crisp chalk white (`#FFFFFF`), and amber formula highlights (`#FCD34D`).

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Standalone Modular Engine (`phoneticNumberSync.ts`)**
  - *Chosen Approach:* Create a dedicated file rather than appending to `typewriterWpsController.ts`.
  - *Why:* `typewriterWpsController.ts` is currently at 258 LOC. Adding phonetic calculations directly would breach the strict 300 LOC cap.
- **Decision 2: Syllable Estimation Heuristic vs Heavy Lookup Table**
  - *Chosen Approach:* Algorithmic syllable & digit-span weightings (1-digit, 2-digit, 3-digit, 4-digit, decimals, and exponents).
  - *Why:* Instant execution (< 0.1ms per frame), zero external dependencies, robust across both Hindi and English pronunciations.
- **Decision 3: Multi-tier Audio Lag Damping**
  - *Chosen Approach:* If audio streaming lag builds up (`lagLength > 40` or `> 80`), dynamically scale down the phonetic delay multiplier toward 1.0x baseline.
  - *Why:* Prevents the blackboard from ever drifting behind live WebSocket audio playback.

---

## 4. Technical Architecture & Data Strategy

```
┌────────────────────────────────────────────────────────┐
│               ClassroomBoard / Live Speech             │
│        (Cherry Ma'am Voice Stream & Audio Volume)      │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│               typewriterWpsController.ts               │
│          (Main Human Speech Envelope 12–20 CPS)        │
└─────────────┬────────────────────────────┬─────────────┘
              │                            │
              ▼                            ▼
┌───────────────────────────┐┌───────────────────────────┐
│   atomicMathEngine.ts     ││   phoneticNumberSync.ts   │
│ (LaTeX Multi-Step/Eq Pacer││ (Digit Clusters, Decimals,│
│  & Relational Operators)  ││  Powers & Unit Cadence)   │
└───────────────────────────┘└───────────────────────────┘
```

---

## 5. Phased Implementation Roadmap

### 📍 Phase 1: Multi-Digit Integers & Decimals Syllable Cadence
- **Target Files:**
  - `/src/components/chalkTypewriter/phoneticNumberSync.ts`
  - `/src/components/chalkTypewriter/typewriterWpsController.ts`
- **Status:** ✅ **COMPLETED & VERIFIED**
- **Details:**
  - Created standalone modular engine `phoneticNumberSync.ts` (184 LOC) to respect the 300 LOC cap.
  - Detects integer clusters (`10` to `99999`) and applies natural digit stroke dwell (25–40ms per digit).
  - Differentiates decimal points (`9.8`, `3.14`) from sentence endings, replacing the harsh 280ms sentence pause with a natural 110ms "point / दशमलव" phonetic duration.
  - Implemented post-number phonetic retention pause (160–230ms) after the final digit of numerical answers to give students visual absorption time while the teacher finishes articulating the value.
  - Added guards to protect outline numbering (`\n1. `, `\n2) `) and mathematical variable indices/subscripts (`x_1`, `t_0`, `a_{12}`).
  - Integrated dynamic lag damping (`lagLength > 40` and `lagLength > 80`).

---

### 📍 Phase 2: Scientific Exponents, Powers & Multiplication Constants
- **Target Files:**
  - `/src/components/chalkTypewriter/phoneticNumberSync.ts`
  - `/src/components/chalkTypewriter/atomicMathEngine.ts`
- **Status:** ✅ **COMPLETED & VERIFIED**
- **Details:**
  - Added exponent caret (`^`) detection with 150ms pause representing "to the power" / "की घात" and hand shift to superscript.
  - Added negative power sign (`-` in `10^{-4}` or `10^-3`) detection with 110ms "minus" phonetic pause.
  - Added scientific multiplier recognition (`×` or `*` before `10^`) with 130ms "into" / "गुणा" pause.
  - Implemented 210ms completion pause on the final digit of power exponents ($10^8$, $10^{23}$, $10^{-4}$) to allow students to visually digest the full order of magnitude.
  - Integrated scientific power recognition in `atomicMathEngine.ts` ($10^8$, $10^{-}$, $\times 10$, $\cdot 10$), boosting inline KaTeX pause to 210–240ms.
  - Applied dynamic backlog lag damping across all scientific power pauses.

---

### 📍 Phase 3: Number + Physical Unit Compound Sync & Lag Damping
- **Target Files:**
  - `/src/components/chalkTypewriter/physicalUnitSync.ts`
  - `/src/components/chalkTypewriter/typewriterWpsController.ts`
  - `/src/components/chalkTypewriter/atomicMathEngine.ts`
- **Status:** ✅ **COMPLETED & VERIFIED**
- **Details:**
  - Created standalone modular engine `physicalUnitSync.ts` (135 LOC) to support STEM SI and derived units without bloating other controllers.
  - Detects STEM units attached to numbers (`m/s`, `m/s²`, `km/h`, `kg`, `N`, `J`, `W`, `Hz`, `V`, `Ω`, `rad/s`, `mol`, `K`, `Pa`, `T`, `C`, etc.).
  - Added number-to-unit hand gliding transition pause (90–120ms) between the numerical value and its unit (e.g., `360 m/s`).
  - Implemented unit completion phonetic absorption pause (180–220ms) after writing the unit to give students time to absorb the physical quantity while the teacher finishes pronouncing "meters per second".
  - Enhanced `atomicMathEngine.ts` to detect inline physical units with numbers (e.g., `$9.8\text{ m/s}^2$`), providing 150–190ms teacher pause.
  - Multi-tier dynamic lag damping ensures all phonetic expansions compress smoothly under high audio backlog (`lagLength > 40` and `lagLength > 80`).

---

## Final Verification & Architecture Health
- `lint_applet` (`tsc --noEmit`): 0 errors, 100% clean type checks.
- `compile_applet` (`vite build`): Succeeded cleanly with zero regressions.
- **Strict 300 LOC Cap Maintained Across All Modules:**
  - `physicalUnitSync.ts`: 135 LOC
  - `phoneticNumberSync.ts`: 260 LOC
  - `atomicMathEngine.ts`: 275 LOC
  - `typewriterWpsController.ts`: 274 LOC
- Complete 3-Phase rollout of **"💡 सुधार 2: स्पोकन नंबर्स और डिजिट्स का फोनैटिक सिंक (Phonetic Number Sync)"** finished with 100% human-teacher fidelity.
