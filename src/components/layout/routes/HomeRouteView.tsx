import React from "react";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { BrandSplashScreen } from "../../BrandSplashScreen";
import { IntroWalkthroughScreen } from "../../IntroWalkthroughScreen";
import { StudentEnrollmentScreen } from "../../StudentEnrollmentScreen";
import { MobileAppSplashScreen } from "../../MobileAppSplashScreen";
import { isAdminEmail } from "../../../utils/adminConfig";
import { isStandaloneStudent } from "../../../utils/appMode";
import { safeSetItem } from "../../../utils/safeStorage";
import { resolveMediumToLanguage, syncLanguagePreference } from "../../../utils/languageResolver";
import { StudentDetailsType } from "../AppViewRouter";

export interface HomeRouteViewProps {
  showBrandSplash: boolean;
  setShowBrandSplash: (val: boolean) => void;
  showIntroWalkthrough: boolean;
  setShowIntroWalkthrough: (val: boolean) => void;
  showEnrollmentScreen: boolean;
  setShowEnrollmentScreen: (val: boolean) => void;
  studentDetails: StudentDetailsType;
  setStudentDetails: React.Dispatch<React.SetStateAction<StudentDetailsType>>;
  user: any;
  setUser: (user: any) => void;
  subscriptionState: any;
  setSubscriptionState: (val: any) => void;
  addToast: (msg: string, type: "info" | "success" | "error") => void;
  setIsAdmin: (val: boolean) => void;
  setAdminViewMode: any;
  setCurrentScreen: any;
  setShowOnboarding: (val: boolean) => void;
  setShowLoginModal: (val: boolean) => void;
  setShowPwaInstallModal: (val: boolean) => void;
  setShowStudentAccountHub: (val: boolean) => void;
  handleSignOut: () => void;
  db: any;
  triggerCelebrationConfetti: () => void;
}

export const HomeRouteView: React.FC<HomeRouteViewProps> = ({
  showBrandSplash,
  setShowBrandSplash,
  showIntroWalkthrough,
  setShowIntroWalkthrough,
  showEnrollmentScreen,
  setShowEnrollmentScreen,
  studentDetails,
  setStudentDetails,
  user,
  setUser,
  subscriptionState,
  setSubscriptionState,
  addToast,
  setIsAdmin,
  setAdminViewMode,
  setCurrentScreen,
  setShowOnboarding,
  setShowLoginModal,
  setShowPwaInstallModal,
  setShowStudentAccountHub,
  handleSignOut,
  db,
  triggerCelebrationConfetti,
}) => {
  if (showBrandSplash) {
    return (
      <BrandSplashScreen
        onComplete={() => {
          setShowBrandSplash(false);
          try {
            sessionStorage.setItem("cherry_splash_seen", "true");
          } catch (_) {}
          const cachedProfile = typeof window !== "undefined" ? localStorage.getItem("cherry_student_profile") : null;
          if (cachedProfile) {
            try {
              const p = JSON.parse(cachedProfile);
              if (p?.mediumOfLearning) syncLanguagePreference(resolveMediumToLanguage(p.mediumOfLearning));
            } catch (_) {}
          } else if (studentDetails?.mediumOfLearning) {
            syncLanguagePreference(resolveMediumToLanguage(studentDetails.mediumOfLearning));
          }
          const hasEnrolled = Boolean(
            (studentDetails?.name && studentDetails.name !== "Student" && studentDetails.name.trim().length >= 2) ||
            cachedProfile
          );
          if (hasEnrolled) {
            const savedScreen = localStorage.getItem("cherry_current_screen");
            if (savedScreen && ["syllabus", "classroom", "quiz", "lab", "profile"].includes(savedScreen)) {
              setCurrentScreen(savedScreen);
            } else {
              setCurrentScreen("syllabus");
            }
          } else {
            setShowIntroWalkthrough(true);
          }
        }}
      />
    );
  }

  if (showIntroWalkthrough) {
    return (
      <IntroWalkthroughScreen
        mediumOfLearning={studentDetails.mediumOfLearning}
        onComplete={() => {
          setShowIntroWalkthrough(false);
          setShowEnrollmentScreen(true);
        }}
        onSkip={() => {
          setShowIntroWalkthrough(false);
          setShowEnrollmentScreen(true);
        }}
      />
    );
  }

  if (showEnrollmentScreen) {
    return (
      <StudentEnrollmentScreen
        initialDetails={studentDetails}
        currentUser={user}
        subscriptionState={subscriptionState}
        onSubscriptionUpdated={setSubscriptionState}
        onToast={addToast}
        onUserAuthenticated={(authedUser) => {
          setUser(authedUser);
          if (authedUser && isAdminEmail(authedUser.email) && !isStandaloneStudent()) {
            setIsAdmin(true);
            setAdminViewMode("admin");
            setCurrentScreen("admin");
            setShowEnrollmentScreen(false);
            setShowBrandSplash(false);
            setShowIntroWalkthrough(false);
            setShowOnboarding(false);
            setShowLoginModal(false);
          }
        }}
        onComplete={async (data) => {
          const updatedDetails = {
            ...studentDetails,
            name: data.name,
            grade: data.grade,
            board: data.board,
            mediumOfLearning: data.mediumOfLearning,
          };
          setStudentDetails(updatedDetails);

          safeSetItem("cherry_student_profile", JSON.stringify(updatedDetails));
          const targetLang = resolveMediumToLanguage(data.mediumOfLearning);
          safeSetItem("cherry_ui_language", targetLang);
          syncLanguagePreference(targetLang);
          if (user?.uid) {
            safeSetItem(`studentProfile_${user.uid}`, JSON.stringify(updatedDetails));
            if (!user.uid.startsWith("local_")) {
              try {
                const profileRef = doc(db, "studentProfiles", user.uid);
                await setDoc(
                  profileRef,
                  {
                    userId: user.uid,
                    name: data.name,
                    grade: data.grade,
                    board: data.board,
                    mediumOfLearning: data.mediumOfLearning,
                    updatedAt: serverTimestamp(),
                  },
                  { merge: true }
                );
              } catch (e) {
                console.warn("[Enrollment] Firestore sync warn:", e);
              }
            }
          }

          triggerCelebrationConfetti();
          addToast(`Namaste, ${data.name}! Welcome to Cherry AI Study Desk! 🎒✨`, "success");
          setShowEnrollmentScreen(false);
          setCurrentScreen("syllabus");
        }}
      />
    );
  }

  return (
    <MobileAppSplashScreen
      user={user}
      studentDetails={studentDetails}
      onStartLearning={(selectedGrade, selectedSubject) => {
        if (selectedGrade || selectedSubject) {
          setStudentDetails((prev) => ({
            ...prev,
            grade: selectedGrade || prev.grade,
            subject: selectedSubject || prev.subject,
          }));
        }
        setCurrentScreen("syllabus");
      }}
      onOpenLogin={() => setShowLoginModal(true)}
      onOpenProfile={() => {
        if (!user) {
          setShowLoginModal(true);
        } else {
          setShowStudentAccountHub(true);
        }
      }}
      onOpenClassroom={() => setCurrentScreen("classroom")}
      onOpenLab={() => setCurrentScreen("lab")}
      onOpenQuiz={() => setCurrentScreen("quiz")}
      onInstallPwa={() => setShowPwaInstallModal(true)}
      onSignOut={handleSignOut}
    />
  );
};
