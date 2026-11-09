/**
 * testStudentAuth.ts
 * Dedicated QA & Test Student bypass utility for instant testing without payment or approval requirements.
 * Provides direct URL-based auto-login (?testStudent=true or ?studentTest=1) and 1-click test student session provisioning.
 */
import { safeSetItem } from "./safeStorage";
import { activateSubscription, getActiveSubscriptionPlans } from "./subscriptionStore";
import { resolveMediumToLanguage, syncLanguagePreference } from "./languageResolver";
import type { StudentProfileData } from "../hooks/auth/types";

export const TEST_STUDENT_USER = {
  uid: "test_student_pro_tester",
  displayName: "Test Scholar (VIP QA)",
  email: "test.student@cherryai.app",
  phoneNumber: "9999999999",
  isAnonymous: false,
  photoURL: null,
};

export const TEST_STUDENT_PROFILE: StudentProfileData = {
  name: "Test Scholar",
  grade: "Class 10",
  subject: "Science & Math",
  board: "CBSE Board",
  mediumOfLearning: "Hinglish",
};

/**
 * Activates full VIP Pro student access instantly in localStorage:
 * - Creates active user session
 * - Sets complete profile
 * - Activates 12-month Annual VIP Pro plan with zero payments or admin approval wait
 * - Triggers window event for live state sync
 */
export function provisionDirectTestStudentSession(customName?: string): {
  user: typeof TEST_STUDENT_USER;
  profile: StudentProfileData;
} {
  const profile: StudentProfileData = {
    ...TEST_STUDENT_PROFILE,
    name: customName?.trim() || TEST_STUDENT_PROFILE.name,
  };

  const user = {
    ...TEST_STUDENT_USER,
    displayName: profile.name,
  };

  try {
    // 1. Store active session user
    safeSetItem("local_active_user", JSON.stringify(user));

    // 2. Store profile
    safeSetItem(`studentProfile_${user.uid}`, JSON.stringify(profile));
    safeSetItem("cherry_student_profile", JSON.stringify(profile));

    // 3. Activate VIP Annual Pro plan for 12 months immediately
    const plans = getActiveSubscriptionPlans();
    const annualPlan = plans.find((p) => p.durationMonths >= 6) || plans[0] || {
      id: "vip_tester_pass",
      name: "VIP QA Pass (All-Inclusive)",
      priceINR: 0,
      durationMonths: 12,
      features: ["All Premium Features", "Instant Socratic AI", "Full Question Bank", "STEM Virtual Lab"],
    };

    const subState = activateSubscription(annualPlan, "UTR-QA-TEST-BYPASS-000");
    subState.isPro = true;

    // 4. Sync language preference to match test profile medium
    syncLanguagePreference(resolveMediumToLanguage(profile.mediumOfLearning));

    // 5. Dispatch update events to immediately re-render all app components
    window.dispatchEvent(
      new CustomEvent("cherry_subscription_updated", { detail: subState })
    );
  } catch (err) {
    console.warn("[TestStudent] Local storage provisioning warning:", err);
  }

  return { user, profile };
}

/**
 * Checks if current URL has test student query parameter:
 * e.g. ?testStudent=true, ?testStudent=1, ?studentTest=true, ?qa=student
 */
export function checkUrlForTestStudentBypass(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    return (
      params.get("testStudent") === "true" ||
      params.get("testStudent") === "1" ||
      params.get("studentTest") === "true" ||
      params.get("studentTest") === "1" ||
      params.get("qa") === "student" ||
      params.get("qaStudent") === "true"
    );
  } catch {
    return false;
  }
}
