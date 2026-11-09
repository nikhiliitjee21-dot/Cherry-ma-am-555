# Admin Identity (P0 Security) & Custom Claims Hardening Plan

## Problem & Vulnerability Summary
1. **Missing `email_verified` Check in Firestore Rules**:
   - `firestore.rules:38-49` allows anyone whose auth token email matches an admin email without verifying `request.auth.token.email_verified == true`.
   - In password or unverified auth flows, an attacker can register with an admin email address (`nikhiliitjee.21@gmail.com`) and instantly obtain complete read/write access to all student profiles, class sessions, and system data.
2. **Missing Custom Claim (`admin: true`) Support**:
   - `firestore.rules` currently relies entirely on hardcoded plain email strings rather than Firebase standard custom token claims (`request.auth.token.admin == true`).
3. **Client-Side `+admin` Bypass Loophole**:
   - `src/utils/adminConfig.ts:53` contains `normalized.includes("+admin")`, allowing any email with `+admin` (e.g., `attacker+admin@gmail.com`) to be granted Admin Dashboard access.
4. **Client-Side Auth State Weakness**:
   - `useStudentAuth.ts` grants admin privileges based on plain `activeUser.email` without checking `activeUser.emailVerified` or ID token claims.

---

## Strict Architectural Guardrails
- **Hard 300 LOC Cap**:
  - `firestore.rules` (Security rules)
  - `src/utils/adminConfig.ts` (currently 62 LOC, < 300 LOC)
  - `src/hooks/useStudentAuth.ts` (currently 300 LOC -> decompose admin token evaluation into `src/hooks/auth/adminAuthEvaluator.ts` to reduce `useStudentAuth.ts` to ~270 LOC)
- **Zero Monolithic Reversion**: Modular helpers in `src/hooks/auth/`.
- **Firebase Security Compliance**: Strict rule deployment via `deploy_firebase`.

---

## Phased Execution Roadmap

### Phase 1: Hardened Firestore Security Rules (`firestore.rules`) (COMPLETED & VERIFIED)
- **Status**: Completed & Deployed.
- **Verified**:
  - `isAdmin()` in `firestore.rules` now strictly requires `request.auth.token.email_verified == true`.
  - Added full support for custom claims: `(request.auth.token.keys().contains('admin') && request.auth.token.admin == true)`.
  - Maintained verified whitelist fallback for primary administrators (`onlinework0876@gmail.com`, `nikhiliitjee.21@gmail.com`, `nisha.007.2065@gmail.com`).
  - Successfully deployed to live Firebase Firestore via `deploy_firebase`.
  - Zero compiler errors (`tsc --noEmit` and Vite build succeeded).

---

### Phase 2: Client Admin Identity Hardening & Token Claim Evaluation (COMPLETED & VERIFIED)
- **Status**: Completed (Files: `adminConfig.ts` at 77 LOC, `adminAuthEvaluator.ts` at 53 LOC, `useStudentAuth.ts` at 294 LOC; all strictly < 300 LOC cap).
- **Verified**:
  - Eliminated the `normalized.includes("+admin")` backdoor from `src/utils/adminConfig.ts`.
  - Created modular `src/hooks/auth/adminAuthEvaluator.ts` to evaluate `emailVerified` and `claims.admin === true` directly from Firebase ID tokens.
  - Updated `useStudentAuth.ts` to require verified admin authentication before granting admin screen permissions.
  - Zero compiler errors (`tsc --noEmit` and Vite build succeeded).

---

### Phase 3: Comprehensive Security Audit & Build Verification (COMPLETED & VERIFIED)
- **Status**: Completed & Fully Verified across all security attack vectors.
- **Verification Results**:
  - Unverified admin email (`email_verified: false`) -> strictly denied admin access (`false`).
  - Spoofed `+admin` suffix (`attacker+admin@gmail.com`) -> strictly denied admin access (`false`).
  - Genuine verified admin (`nikhiliitjee.21@gmail.com` with `email_verified: true`) -> successfully authorized (`true`).
  - Custom claim (`admin: true` + `email_verified: true`) -> successfully authorized (`true`).
  - Custom claim without email verification -> strictly denied admin access (`false`).
  - Node/SSR environment protection: `safeStorage.ts` guarded against undefined `localStorage`.
  - Strict 300 LOC cap verified across all modified files:
    - `useStudentAuth.ts`: 294 LOC
    - `adminConfig.ts`: 79 LOC
    - `adminAuthEvaluator.ts`: 53 LOC
  - `lint_applet` (`tsc --noEmit`): 0 errors.
  - `compile_applet` (Vite build): Succeeded.
  - Dev server: Healthy on port 3000.

---

## User Confirmation & Permission Protocol
As requested, work will proceed **one phase at a time**. After each phase is implemented and verified, permission will be requested before moving to the next phase.
