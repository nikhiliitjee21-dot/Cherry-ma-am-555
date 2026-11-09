# Implementation Plan: Fresh Dedicated Pages for Practice, Battle & Hall of Fame

Transform the 3 core modes (**Solo Practice**, **Battle Arena**, and **Hall of Fame**) into **clean, dedicated full pages**. When a student opens any of these 3 modes, the generic top "Quiz Arena" header will be completely removed/hidden, giving each mode its own native app header with a prominent `← Back to Hub` button and maximum vertical screen real estate.

---

## User Review & Phased Approval Workflow

> [!IMPORTANT]
> As requested, this implementation is divided into **3 distinct sequential phases**. We will seek your permission after completing each phase before starting the next.

### Key Architectural & UX Decisions:
1. **Dynamic Header Visibility in `QuizRouteView`:** The generic "Quiz Arena" header will **only** appear on the main Arena Hub landing view. As soon as the student enters Solo Practice, Battle Arena, or Hall of Fame, this header disappears.
2. **Native Integrated Mode Headers:** Each of the 3 modes will feature its own clean, uniform 52px native header:
   - Left: Thumb-friendly `← Back to Hub` button ($\ge 44\text{px}$).
   - Center: Mode title (`Solo Practice`, `Battle Arena ⚔️`, `Hall of Fame 🏆`).
   - Right: Contextual badge (Subject, Live status, or Class grade).
3. **Zero Header Duplication:** Eliminate nested/double back buttons and stacked headers so content is immediate and immersive.

---

## Technical Architecture & Flow

```
┌────────────────────────────────────────────────────────┐
│                   QuizRouteView.tsx                    │
│   (Orchestrates View Mode: Hub vs Active Sub-Page)     │
└───────────────────────────┬────────────────────────────┘
                            │
            ┌───────────────┴───────────────┐
            ▼                               ▼
   [When on Main Hub]             [When Mode Selected]
 ┌─────────────────────┐       ┌────────────────────────┐
 │ Shows Top Header:   │       │ Hides Generic Header!  │
 │ "Quiz Arena"        │       │ Renders Dedicated Full │
 │ + Live XP + Desk    │       │ Screen Mode View:      │
 └─────────────────────┘       └───────────┬────────────┘
                                           │
         ┌─────────────────────────────────┼───────────────────────────────┐
         ▼                                 ▼                               ▼
┌──────────────────┐             ┌──────────────────┐            ┌──────────────────┐
│  Solo Practice   │             │   Battle Arena   │            │   Hall of Fame   │
│  Fresh Page      │             │   Fresh Page     │            │   Fresh Page     │
│  • Clean 52px    │             │  • Clean 52px    │            │  • Clean 52px    │
│    Header        │             │    Header        │            │    Header        │
│  • [← Hub]       │             │  • [← Hub]       │            │  • [← Hub]       │
│  • 3-Step Wizard │             │  • Host / Join   │            │  • All-India     │
│  • Active Quiz   │             │  • Live Lobby    │            │    Rankings      │
└──────────────────┘             └──────────────────┘            └──────────────────┘
```

---

## Phased Breakdown

### Phase 1: Dynamic Mode State & Header Suppression ✅ COMPLETED
*Goal: Propagate the active view mode from `QuickQuizView` to `QuizRouteView` so the generic "Quiz Arena" header is conditionally hidden.*

1. **State Propagation:**
   - In `QuickQuizView.tsx`, notify parent `QuizRouteView` of the active mode (`"hub" | "solo" | "battle" | "leaderboard"`).
   - In `QuizRouteView.tsx`, conditionally render the generic 52px `"Quiz Arena"` top bar only when mode is `"hub"`.
2. **Immediate Result:** Clicking any of the 3 cards immediately hides the generic "Quiz Arena" header.
3. *Status: Completed and verified with `lint_applet` and `compile_applet`.*

---

### Phase 2: Dedicated Native Headers for All 3 Modes ✅ COMPLETED
*Goal: Provide each mode with its own clean, uniform top header containing a thumb-friendly `← Back to Hub` button.*

1. **Solo Practice Header:**
   - Dedicated top bar: `[← Back to Hub] | Solo Practice | [Subject Badge]`.
2. **Battle Arena Header:**
   - Dedicated top bar: `[← Back to Hub] | Battle Arena | [⚔️ Live PvP]`.
3. **Hall of Fame Header:**
   - Dedicated top bar: `[← Back to Hub] | Hall of Fame | [🏆 Rankings]`.
4. *Status: Completed and styled with brand colors and 44px touch targets.*

---

### Phase 3: Mobile Polish, Ergonomics & Final Build Verification ✅ COMPLETED
*Goal: Ensure seamless transitions, verify touch targets, and guarantee 100% build integrity.*

1. **Ergonomics & Layout:**
   - Smooth transitions between Hub and fresh sub-pages.
   - Guaranteed minimum 44px touch targets for all Back buttons.
   - Preserved scrollability and bottom navigation safe area.
2. **Verification & Quality Checks:**
   - `lint_applet` (`tsc --noEmit`): Passed with 0 errors.
   - `compile_applet` (`npm run build`): Passed with 0 errors.
   - Strict 300 LOC cap verified across all modified files (`QuickQuizView`: 290 LOC, `QuizConfigView`: 216 LOC, `QuizConfigBranch`: 178 LOC, `QuizLeaderboard`: 190 LOC, `QuizRouteView`: 83 LOC).

---

## Verification Plan

### Automated Checks
- `npm run lint` via `lint_applet` (zero errors).
- `npm run build` via `compile_applet` (clean build).

### Manual Acceptance Testing
1. Open Quiz Arena from bottom navigation. Confirm "Quiz Arena" header is visible on the main Hub.
2. Tap **"Start Practice"** on Solo card:
   - Confirm generic "Quiz Arena" header is gone.
   - Confirm dedicated "Solo Practice" page opens with clean header and `← Back to Hub`.
3. Tap **`← Back to Hub`**: Returns to Hub; "Quiz Arena" header reappears.
4. Tap **"Battle Arena"**: Confirm generic header is gone; clean Battle Arena page opens.
5. Tap **"Hall of Fame"**: Confirm generic header is gone; clean Hall of Fame page opens.
