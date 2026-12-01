import { useState, useEffect, useRef } from "react";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { evaluateAdminAuth } from "./auth/adminAuthEvaluator";
import { loadSubscriptionState, matchProvisionedStudent } from "../utils/subscriptionStore";
import { checkUrlForTestStudentBypass, provisionDirectTestStudentSession } from "../utils/testStudentAuth";
import { resolveMediumToLanguage, syncLanguagePreference } from "../utils/languageResolver";
import { StudentProfileData, UseStudentAuthProps } from "./auth/types";
import { usePastSessionsSync } from "./auth/usePastSessionsSync";
import { useOnboardingWorkflow } from "./auth/useOnboardingWorkflow";
import { useGoogleAuthWorkflow } from "./auth/useGoogleAuthWorkflow";
import { isStandaloneAdmin } from "../utils/appMode";

export type { StudentProfileData };

export function useStudentAuth({
  addToast,
  setCurrentScreen,
  setShowBrandSplash,
  setShowIntroWalkthrough,
  setShowEnrollmentScreen,
  showEnrollmentScreen,
  subscriptionState,
  setSubscriptionState,
  onClearSessionState,
}: UseStudentAuthProps) {
  // Auth and Profile states
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      const cached = localStorage.getItem("local_active_user");
      if (cached) {
        const u = JSON.parse(cached);
        return !!(u?.emailVerified && u?.isAdmin);
      }
    } catch (_) {}
    return false;
  });
  const [adminViewMode, setAdminViewMode] = useState<"admin" | "student">("admin");
  const [studentDetails, setStudentDetails] = useState<StudentProfileData>(() => {
    try {
      const cached = localStorage.getItem("cherry_student_profile");
      if (cached) {
        const p = JSON.parse(cached);
        if (p?.name || p?.mediumOfLearning) {
          return {
            name: p.name || "",
            grade: p.grade || "Class 10",
            subject: p.subject || "Mathematics",
            board: p.board || "CBSE",
            mediumOfLearning: p.mediumOfLearning || "Hinglish",
          };
        }
      }
    } catch (_) {}
    return { name: "", grade: "Class 10", subject: "Mathematics", board: "CBSE", mediumOfLearning: "Hinglish" };
  });

  const [showStudentAccountHub, setShowStudentAccountHub] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isLearnerProfileModalOpen, setIsLearnerProfileModalOpen] = useState(false);

  // 1. Past Sessions Sync Sub-Hook
  const {
    pastSessions,
    setPastSessions,
    sessionsLoading,
    loadPastSessions,
    handleDeletePastSession,
  } = usePastSessionsSync({ addToast });

  // 2. Onboarding & Registration Sub-Hook
  const {
    handleOnboardingSubmit,
    handleRefreshProfile,
    handleGuestSubmit,
    handleMobileLoginSuccess,
  } = useOnboardingWorkflow({
    user,
    setUser,
    studentDetails,
    setStudentDetails,
    isAdmin,
    subscriptionState,
    setSubscriptionState,
    setCurrentScreen,
    setShowOnboarding,
    setShowEnrollmentScreen,
    setShowLoginModal,
    loadPastSessions,
    addToast,
  });

  // 3. Google Sign-In & Sign-Out Sub-Hook
  const { handleGoogleSignIn, handleSignOut } = useGoogleAuthWorkflow({
    studentDetails,
    setStudentDetails,
    setUser,
    setIsAdmin,
    setAdminViewMode,
    setCurrentScreen,
    setShowEnrollmentScreen,
    setShowOnboarding,
    setShowLoginModal,
    setShowBrandSplash,
    setShowIntroWalkthrough,
    setSubscriptionState,
    setPastSessions,
    setShowStudentAccountHub,
    setIsLearnerProfileModalOpen,
    onClearSessionState,
    addToast,
  });

  const showEnrollmentScreenRef = useRef(showEnrollmentScreen);
  showEnrollmentScreenRef.current = showEnrollmentScreen;

  // Auth State Listener
  useEffect(() => {
    // 0. Check for Instant Test Student Link Bypass (?testStudent=true or ?studentTest=1)
    if (checkUrlForTestStudentBypass()) {
      const { user: testUser, profile: testProfile } = provisionDirectTestStudentSession();
      setUser(testUser as any);
      setAuthLoading(false);
      setIsAdmin(false);
      setAdminViewMode("student");
      setStudentDetails(testProfile);
      syncLanguagePreference(resolveMediumToLanguage(testProfile.mediumOfLearning));
      setSubscriptionState(loadSubscriptionState());
      setShowOnboarding(false); setShowLoginModal(false); setShowEnrollmentScreen(false);
      setShowBrandSplash(false); setShowIntroWalkthrough(false);
      setCurrentScreen("home");
      addToast("🧪 VIP Test Student Direct Entry Activated! No payment or permissions needed.", "success");
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      let activeUser = firebaseUser;

      if (!activeUser) {
        if (isStandaloneAdmin()) {
          const cachedAdminStr = localStorage.getItem("local_admin_user");
          if (cachedAdminStr) {
            try {
              activeUser = JSON.parse(cachedAdminStr);
            } catch (_) {}
          }
        } else {
          const cachedLocalUserStr = localStorage.getItem("local_active_user");
          if (cachedLocalUserStr) {
            try {
              const parsed = JSON.parse(cachedLocalUserStr);
              // In Student mode, do not adopt the master admin account as the student
              if (parsed && !parsed.email?.endsWith("@cherryai.com") && parsed.uid !== "local_dev_admin_master") {
                activeUser = parsed;
              }
            } catch (_) {}
          }
        }
      }

      setUser(activeUser);
      setAuthLoading(false);

      if (activeUser) {
        const { isAdmin: userIsAdmin } = await evaluateAdminAuth(activeUser);
        setIsAdmin(userIsAdmin);
        if (userIsAdmin && isStandaloneAdmin()) {
          setAdminViewMode("admin");
          setCurrentScreen("admin");
          setShowOnboarding(false); setShowLoginModal(false); setShowEnrollmentScreen(false);
          setShowBrandSplash(false); setShowIntroWalkthrough(false);
        } else {
          setAdminViewMode("student");
        }

        try {
          const profileRef = doc(db, "studentProfiles", activeUser.uid);
          let profileSnap;
          try {
            if (activeUser.uid === "local_guest_student" || activeUser.uid.startsWith("local_")) {
              throw new Error("Local guest user bypassed database fetch");
            }
            profileSnap = await getDoc(profileRef);
          } catch (dbErr: any) {
            console.warn("Could not load profile from Firestore: offline/unreachable.", dbErr);
            const cachedProfile = localStorage.getItem(`studentProfile_${activeUser.uid}`);
            if (cachedProfile) {
              const data = JSON.parse(cachedProfile);
              const med = data.mediumOfLearning || "Hinglish";
              const cleanName = data.name && !data.name.toLowerCase().includes("admin") ? data.name : "Scholar";
              setStudentDetails({ name: cleanName, grade: data.grade || "Class 10", subject: data.subject || "Mathematics", board: data.board || "CBSE", mediumOfLearning: med });
              localStorage.setItem("cherry_student_profile", JSON.stringify({ ...data, name: cleanName }));
              syncLanguagePreference(resolveMediumToLanguage(med));
              addToast(`Restored local profile ${cleanName}! 🎒✨`, "info");
              setShowLoginModal(false);
            } else {
              const cleanName = activeUser!.displayName && !activeUser!.displayName.toLowerCase().includes("admin") ? activeUser!.displayName : "Scholar";
              setStudentDetails((prev) => ({ ...prev, name: cleanName, board: "CBSE", mediumOfLearning: "Hinglish" }));
              setShowLoginModal(false);
            }
            loadPastSessions(activeUser.uid).catch((err) => console.warn("Could not load past sessions:", err));
            return;
          }

          if (profileSnap.exists()) {
            const data = profileSnap.data();
            const med = data.mediumOfLearning || "Hinglish";
            const profileData = { name: data.name || "", grade: data.grade || "Class 10", subject: data.subject || "Mathematics", board: data.board || "CBSE", mediumOfLearning: med };
            setStudentDetails(profileData);
            const serialized = JSON.stringify(profileData);
            localStorage.setItem(`studentProfile_${activeUser.uid}`, serialized);
            localStorage.setItem("cherry_student_profile", serialized);
            syncLanguagePreference(resolveMediumToLanguage(med));
            addToast(`Cloud profile restored for ${data.name}! ☁️✨`, "success");
            setShowLoginModal(false);
          } else {
            const matchedProvision = await matchProvisionedStudent({
              uid: activeUser.uid,
              email: activeUser.email || undefined,
              phone: (activeUser as any).phoneNumber || undefined,
            });

            if (matchedProvision?.profileData && matchedProvision.subscription) {
              const med = matchedProvision.profileData.mediumOfLearning || "Hinglish";
              setStudentDetails(matchedProvision.profileData);
              const serialized = JSON.stringify(matchedProvision.profileData);
              localStorage.setItem(`studentProfile_${activeUser.uid}`, serialized);
              localStorage.setItem("cherry_student_profile", serialized);
              syncLanguagePreference(resolveMediumToLanguage(med));
              setSubscriptionState(loadSubscriptionState());
              setShowOnboarding(false); setShowLoginModal(false); setShowEnrollmentScreen(false); setShowIntroWalkthrough(false);
              addToast(`🎉 Welcome ${matchedProvision.profileData.name}! Your ${matchedProvision.subscription.planName} Pro Access is Active!`, "success");
            } else {
              if (activeUser.displayName) {
                setStudentDetails((prev) => ({ ...prev, name: activeUser.displayName || prev.name, board: "CBSE", mediumOfLearning: "Hinglish" }));
              }
              if (!activeUser.isAnonymous && !userIsAdmin) {
                if (!showEnrollmentScreenRef.current) setShowOnboarding(true);
                setShowLoginModal(false);
              }
            }
          }
          loadPastSessions(activeUser.uid).catch((err) => console.warn("Could not load past sessions:", err));
        } catch (error) {
          console.error("Error loading student profile:", error);
        }
      } else {
        setPastSessions([]);
      }
    });

    return () => unsubscribe();
  }, [
    addToast,
    loadPastSessions,
    setCurrentScreen,
    setShowBrandSplash,
    setShowEnrollmentScreen,
    setShowIntroWalkthrough,
    setSubscriptionState,
    setPastSessions,
  ]);

  return {
    user,
    setUser,
    authLoading,
    isAdmin,
    setIsAdmin,
    adminViewMode,
    setAdminViewMode,
    studentDetails,
    setStudentDetails,
    pastSessions,
    setPastSessions,
    sessionsLoading,
    loadPastSessions,
    showStudentAccountHub,
    setShowStudentAccountHub,
    showOnboarding,
    setShowOnboarding,
    showLoginModal,
    setShowLoginModal,
    isLearnerProfileModalOpen,
    setIsLearnerProfileModalOpen,
    handleOnboardingSubmit,
    handleGoogleSignIn,
    handleSignOut,
    handleRefreshProfile,
    handleGuestSubmit,
    handleMobileLoginSuccess,
    handleDeletePastSession,
  };
}
