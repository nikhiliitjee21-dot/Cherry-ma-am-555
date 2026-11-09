# Implementation Plan: Unified Language & Learning Medium Hub

Consolidate the **App UI Language** and **Cherry Ma'am's Learning Medium** into a single, beautifully organized control card inside the **Student Profile Page**, and declutter redundant language selectors from the headers across **Study Desk**, **Classroom**, and **Student Hub**.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> - **Unified Source of Truth:** `LanguageContext` (App UI display language) and `mediumOfLearning` (Cherry Ma'am's voice & blackboard script) will be united in one clean, intuitive card within the Student Profile.
> - **Header Decluttering:** Removing floating language dropdowns from screen headers eliminates accidental touches on mobile devices and gives the app a clean, native mobile feel like YouTube or Duolingo.
> - **Phased Progression:** Execution will proceed step-by-step with explicit permission requested before each phase.

---

## 1. Overview & Core Concept

Currently, the student encounters language options in multiple places:
1. Floating language selector pill in screen headers (Study Desk, Classroom, Student Hub).
2. "Medium of Learning" setting inside the Student Profile edit view.

This dual presence creates confusion and causes accidental taps during live classes. By consolidating both controls into a single, polished **"🌐 Language & Learning Medium"** hub in the Student Profile, the student enjoys a streamlined, distraction-free learning environment.

```
CURRENT ARCHITECTURE (Fragmented & Cluttered):
┌────────────────────────────────────────────────────────┐
│ Headers: [Study Desk]  [Classroom]  [Student Hub]     │
│   └── 🌐 Floating Language Switcher (Accidental Taps)  │
├────────────────────────────────────────────────────────┤
│ Profile Page:                                          │
│   └── ✏️ Edit Profile -> Medium of Learning           │
└────────────────────────────────────────────────────────┘

TARGET ARCHITECTURE (Single Profile Hub & Clean Headers):
┌────────────────────────────────────────────────────────┐
│ Headers: Clean, Spacious, Minimalist Mobile View      │
├────────────────────────────────────────────────────────┤
│ Student Profile Hub:                                   │
│   ┌──────────────────────────────────────────────────┐ │
│   │ 🌐 Language & Learning Medium Card               │ │
│   │  ├─ 📱 App Interface Language (UI Buttons/Labels)│ │
│   │  └─ 🎙️ Cherry Ma'am Teaching Medium (Voice/Notes)│ │
│   └──────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────┘
```

---

## 2. Phased Execution Roadmap

### 🔹 Phase 1: Dedicated "Language & Learning Medium" Profile Hub Card
* **Objective:** Design and implement a premium, intuitive settings card in the Student Profile.
* **Key Tasks:**
  * In `src/components/account/StudentProfileDashboardView.tsx`, add an elegant, mobile-friendly **"🌐 Language & Learning Preferences"** card:
    * **App Interface Language Selector:** Quick interactive chips for English, Hindi (हिंदी), Bengali (বাংলা), Odia (ଓଡ଼ିଆ), and Marathi (मराठी). Tapping any language immediately updates the global `LanguageContext` and document typography.
    * **Cherry Ma'am Teaching Medium Selector:** Dedicated selector for Hinglish, Hindi, Bengali, Odia, Marathi, and English. Updates `editMediumOfLearning` and syncs with Firestore and local session storage.
  * Provide real-time visual feedback and badges highlighting the active selection.
* **Stop Point:** Run tests, verify component styling, and request user permission before moving to Phase 2.

---

### 🔹 Phase 2: Header Clutter-Free Cleanup
* **Objective:** Remove redundant language pills from all screen headers for a clean, native mobile UX.
* **Key Tasks:**
  * Remove `LanguageSwitchPill` from:
    * `src/components/AppHeader.tsx` (Global header)
    * `src/components/account/AccountTopNavbar.tsx` (Student Hub header)
    * `src/components/syllabus/desk/SyllabusPassportBar.tsx` (Study Desk header)
  * Keep essential tools (Volume, Wake Up, Mode badge, Fullscreen) prominent, clean, and thumb-friendly.
* **Stop Point:** Run tests, verify header ergonomics across all screens, and request user permission before moving to Phase 3.

---

### 🔹 Phase 3: Multi-Lingual Sync Verification & Final Polish
* **Objective:** Verify end-to-end multi-lingual synchronization and zero-regression stability.
* **Key Tasks:**
  * Verify that changing UI language in the Profile card instantaneously updates:
    * Bottom navigation labels
    * Study Desk headers and bento cards
    * Classroom controls and whiteboard titles
  * Verify that updating Cherry Ma'am's Teaching Medium propagates to live sessions:
    * Spoken voice persona in `cherryMediumEngine.ts`
    * Blackboard script and KaTeX notation laws
  * Perform complete build and lint audits (`lint_applet` and `compile_applet`).
  * Restart dev server and present final results.

---

## 3. Guarantees & Non-Regressions

- **Mobile-First UX:** Touch targets $\ge 44\text{px}$, safe area padding, and clean mobile hierarchy.
- **Brand Palette Adherence:** Electric Violet (`#796AEF`), Soft Violet (`#EEF2FF`), Clean Slate (`#F8FAFC`, `#0F172A`).
- **Strict 300 LOC Cap:** All touched files will remain strictly under 300 lines of code.
- **Instant Persistence:** All selections persist across page reloads and browser sessions via `localStorage` and Firestore.
