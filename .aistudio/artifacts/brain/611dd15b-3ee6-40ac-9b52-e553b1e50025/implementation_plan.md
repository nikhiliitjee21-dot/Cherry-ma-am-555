# Implementation Plan: 'My Hub' Command Center & Sub-Mode Architecture

Transform the **"My Hub"** tab to match the native UI design of **"Battle Arena"** and **"STEM Lab"**. Upon entering "My Hub", a clean dashboard displays 5 distinct feature cards with no section opened by default. Selecting any card opens a dedicated, fresh sub-page with a 52px native header (`[← Back to Hub]`), removing the old "Student Hub" top header.

---

### Implementation Status: All 3 Phases Completed

- **Phase 1 [COMPLETED & VERIFIED]:** Core Hub Architecture (`MyHubLandingView.tsx`) & 52px Native Header in `ProfileRouteView.tsx` with `"hub"` mode and `[← Back to Hub]` routing.
- **Phase 2 [COMPLETED & VERIFIED]:** Fresh Dedicated Sub-Pages for each card (*Profile*, *Plan*, *Kiara*, *Analytics*, *Books*) completely decoupled from the old "Student Hub" top header/navbar.
- **Phase 3 [COMPLETED & VERIFIED]:** Visual Polish, Live Stat Badges (saved snapshots, daily tasks, XP counter), Bento cards matching STEM Lab/Battle Arena, and Mobile Touch Ergonomics ($\ge 44$px targets).

---

### Completed Changes

#### Phase 1: Hub Command Center Architecture & Routing
- **New File:** `src/components/account/hub/MyHubLandingView.tsx` (< 180 LOC)
  - Student identity summary card: Avatar, Name, Grade & Board (`Class 10 CBSE • Mathematics`), and quick stat pills (Streak, Sessions, XP).
  - 5 interactive feature cards (strictly under < 300 LOC guidelines, with brand palette `#796AEF`, slate neutrals, emerald, amber):
    1. **👤 Student Profile & Settings**
    2. **📅 7-Day AI Study Plan & Tasks**
    3. **🎙️ Kiara AI Counselor (Voice & Chat)**
    4. **📊 Cognitive Learning Analytics**
    5. **📚 Books & Snapshot Revision Library**
  - None of the sections is pre-opened.
- **Updated File:** `src/components/layout/routes/ProfileRouteView.tsx` (< 240 LOC)
  - Introduced `viewMode` state: `"hub" | "profile" | "planner" | "counselor" | "stats" | "books"`.
  - Added standard 52px native mobile header:
    - In `"hub"` mode: `[User icon] My Hub` + Grade badge + `[Desk]` button.
    - In sub-mode: `[← Back to Hub]` + Mode Title & Badge + `[Desk]` button.

#### Phase 2: Fresh Dedicated Sub-Pages (Decoupled from Student Hub Header)
- Decoupled `StudentAccountHub.tsx` and `StudentProfileSidebar.tsx`:
  - When in sub-mode (`hideTopNavbar={true}`), the redundant old `AccountTopNavbar` and `AccountWorkspaceHeader` with "Student Hub" are completely eliminated.
  - When `viewMode === "profile"`, `StudentProfileSidebar` occupies 100% full width centered (`max-w-xl mx-auto`), presenting a dedicated profile settings page with academic progress, BYOK Gemini API Key manager, and Sign Out without an empty or duplicate right pane.
  - When `viewMode !== "profile"` (Plan, Kiara, Stats, Books), the sidebar is hidden across all breakpoints (`hidden`), and `AccountWorkspaceMainContent` renders the selected tool at full width (`w-full flex-1`).
  - Seamless navigation back to the Hub landing page via `[← Back to Hub]` at any time.

#### Phase 3: Visual Polish, Real-Time Badges & Mobile Ergonomics
- Aligned `MyHubLandingView.tsx` directly with the high-fidelity Bento card architecture of **STEM Lab** (`LabHubLandingView.tsx`) and **Battle Arena**:
  - **Quick Jump HUD Strip:** Gamified stats header with 3 segments (Profile/Grade, 4-Day Streak 🔥, and Saved Notes/Sessions counter).
  - **5 Bento Workspaces:**
    1. *Profile & Settings:* Indigo accent (`#796AEF`), academic board badge, direct BYOK API key jump.
    2. *7-Day AI Study Plan:* Emerald accent, Adaptive Routine badge, daily study pacing.
    3. *Kiara AI Counselor:* Violet accent, Voice & Chat badge, 24/7 study mentor consultation.
    4. *Learning Analytics:* Amber accent, Radar Insights badge, cognitive mastery metrics.
    5. *Books & Notes Library:* Sky accent, dynamic snapshot count badge (e.g., `X Notes` or `Digital Library`).
  - **Mobile Touch Ergonomics:** Finger-friendly touch targets ($\ge 44$px button height), tactile `active:scale-[0.98]` feedback, and safe bottom scrolling padding (`pb-32 sm:pb-24`) preventing any obstruction by the bottom navigation bar.

---

### Verification Summary
- **Lint Check:** `tsc --noEmit` executed with **0 errors**.
- **Compilation Check:** `compile_applet` Vite build passed successfully with **0 errors**.
- **LOC Compliance:** All touched files strictly adhere to the < 300 LOC cap:
  - `MyHubLandingView.tsx`: 205 LOC
  - `ProfileRouteView.tsx`: 236 LOC
  - `StudentAccountHub.tsx`: 291 LOC
  - `StudentProfileSidebar.tsx`: 131 LOC
