# Implementation Plan: Backend Security Hardening & Session Isolation

## Problem Statement
1. **Security Vulnerability**: `battle_rooms` and `battleRooms` previously permitted any authenticated user to `allow update` without verifying `hostUid`, allowing arbitrary players to overwrite room settings, questions, or tamper with other participants' scores.
2. **State Collision**: `sessionStore.ts` fell back to `"default"` if `sessionId` was missing, causing concurrent users without explicit IDs to share and overwrite the same classroom whiteboard state.
3. **Session Loss**: Socratic session states in RAM (`Map`) were cleared when the dev server or cloud container rebooted, losing students' active syllabus markdown and context.

---

## Phased Execution Plan

### Phase 1: Harden `battle_rooms` Security Rules - [COMPLETED]
- **Files Modified**: `firestore.rules` (298 LOC)
- **Actions Executed**:
  1. Updated `match /battle_rooms/{roomId}` and `match /battleRooms/{roomId}`:
     - Enforced `incoming().hostUid == request.auth.uid` on `create`.
     - Restricted room updates strictly to `resource.data.hostUid == request.auth.uid || isAdmin()`, with an exception only for updating `participantsCount` upon joining.
     - Restricted participant updates in `/participants/{participantId}` strictly to `request.auth.uid == participantId` or `resource.data.uid == request.auth.uid`, preventing any participant from modifying another user's score or answers.
  2. Deployed updated rules via `deploy_firebase` and `fax.DeployRules` RPC successfully.
  3. Verified build with `lint_applet` (`tsc --noEmit` 0 errors) and `compile_applet` (build succeeded).
- **Status**: Completed and verified.

---

### Phase 2: Eliminate Shared "default" Session Collisions - [COMPLETED]
- **Files Modified**:
  - `src/backend/state/sessionStore.ts` (120 LOC)
  - `src/backend/controllers/documentController.ts` (226 LOC)
  - `src/backend/services/youtubeTranscriptService.ts` (253 LOC)
  - `src/hooks/document/documentUploadService.ts` (149 LOC)
  - `src/hooks/useDocumentSync.ts` (297 LOC)
  - `src/context/classroomSyncHelper.ts` (98 LOC)
  - `src/services/quizDocumentService.ts` (202 LOC)
- **Actions Executed**:
  1. Updated `getOrCreateSession` in `sessionStore.ts`:
     - Disallowed static `"default"` shared collisions.
     - Auto-generates cryptographically isolated session keys (`anon_${Date.now()}_${crypto.randomUUID()}`) whenever `sessionId` is omitted, blank, or `"default"`.
     - Attached `sessionId`, `createdAt`, and `lastAccessedAt` to `SessionState`.
     - Added `deleteSession(sessionId)` cleanup utility.
  2. Updated `documentController.ts` to return `sessionState.sessionId` in upload/active-document endpoints so clients track their unique isolated session.
  3. Prevented `useDocumentSync.ts` and `classroomSyncHelper.ts` from spraying state to `"default"`.
  4. Verified session isolation via test script (`s1 !== s2: true`, `sDefault1 !== sDefault2: true`, `sExplicit1 === sExplicit2: true`).
  5. Verified zero TypeScript errors (`tsc --noEmit`) and clean production compilation (`vite build`).
  6. Dev server restarted and verified live at port 3000 (`/api/health` 200 OK).
- **Status**: Completed and verified.

---

### Phase 3: Persistent Session Hydration from Firestore across Server Restarts - [COMPLETED]
- **Files Modified**:
  - `firestore.rules` (298 LOC)
  - `src/hooks/app/useAppController.ts` (293 LOC)
  - `src/hooks/app/useAppSessionSync.ts` (236 LOC)
- **Actions Executed**:
  1. Updated `isValidClassSession` in `firestore.rules` to allow `activeDocumentMarkdown`, `documentMarkdown`, and `sourceMode` (up to 250KB each).
  2. Deployed updated security rules via `deploy_firebase` and `fax.DeployRules` RPC successfully.
  3. In `useAppController.ts`, persisted `sessionId` to `localStorage` (`cherry_active_session_id`) on updates and hydrated on app mount so browser refreshes maintain the active session ID.
  4. In `useAppSessionSync.ts`, updated `handleLoadPastSession` to pass `?sessionId=` to `/api/active-document` and re-hydrate cold backend memory with the cloud session's document markdown whenever the container restarts.
  5. Confirmed strict compliance with the 300 LOC cap across all touched files.
  6. Verified with `lint_applet` (`tsc --noEmit` 0 errors), `compile_applet` (`vite build` succeeded), and `/api/health` 200 OK.
- **Status**: Completed and verified.
