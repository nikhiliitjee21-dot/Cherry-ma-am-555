/**
 * adminAuthEvaluator.ts
 * Evaluates administrative privileges, email verification status, and custom claims.
 * Strict < 60 LOC, 100% modular.
 */
import { User as FirebaseUser } from "firebase/auth";
import { isVerifiedAdminUser, isAdminEmail } from "../../utils/adminConfig";

export interface AdminAuthResult {
  isAdmin: boolean;
  emailVerified: boolean;
}

export async function evaluateAdminAuth(
  activeUser: FirebaseUser | null | any
): Promise<AdminAuthResult> {
  if (!activeUser || !activeUser.email) {
    return { isAdmin: false, emailVerified: false };
  }

  // 1. Local synthetic guest users (never admin)
  if (activeUser.uid === "local_guest_student" || activeUser.email.startsWith("test-student-")) {
    return { isAdmin: false, emailVerified: false };
  }

  // 2. Fetch custom claims from Firebase Auth ID token if available
  let claims: Record<string, any> | null = null;
  let emailVerified = !!activeUser.emailVerified;

  if (typeof activeUser.getIdTokenResult === "function") {
    try {
      const tokenResult = await activeUser.getIdTokenResult();
      claims = tokenResult?.claims || null;
      if (tokenResult?.claims?.email_verified) {
        emailVerified = true;
      }
    } catch (tokenErr) {
      console.warn("[AdminAuth] Could not retrieve ID token result:", tokenErr);
    }
  } else if (activeUser.uid?.startsWith("local_")) {
    // Local dev mock user fallback
    emailVerified = true;
  }

  // 3. Verify admin identity: requires verified email AND (custom claim OR verified whitelist)
  const isAdmin = isVerifiedAdminUser({ email: activeUser.email, emailVerified }, claims);

  return {
    isAdmin,
    emailVerified,
  };
}
