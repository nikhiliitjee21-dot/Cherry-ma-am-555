import { useState, useEffect } from "react";
import { isStandaloneAdmin } from "../../utils/appMode";

export type AppScreenType = "home" | "syllabus" | "classroom" | "quiz" | "lab" | "profile" | "admin";

export function useAppNavigationState() {
  const [showTips, setShowTips] = useState(false);
  const [showCaptions, setShowCaptions] = useState(false);
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<"board" | "document">("board");
  const [isFullScreenBoard, setIsFullScreenBoard] = useState(false);

  // Restore screen from localStorage with safe fallback, prioritizing standalone admin mode
  const [currentScreen, setCurrentScreen] = useState<AppScreenType>(() => {
    if (isStandaloneAdmin()) {
      return "admin";
    }
    try {
      const cached = localStorage.getItem("cherry_current_screen");
      // If NOT in standalone admin mode, do NOT restore "admin" screen from localStorage
      if (cached && cached !== "admin" && ["home", "syllabus", "classroom", "quiz", "lab", "profile"].includes(cached)) {
        return cached as AppScreenType;
      }
      return "home";
    } catch (_) {
      return "home";
    }
  });

  // Persist current screen changes to prevent losing position on accidental reload
  useEffect(() => {
    try {
      if (currentScreen && currentScreen !== "admin") {
        localStorage.setItem("cherry_current_screen", currentScreen);
      }
    } catch (_) {}
  }, [currentScreen]);

  // Brand Splash Screen: Skip if already seen in current browser session, if restoring active classroom, or if in admin mode
  const [showBrandSplash, setShowBrandSplash] = useState<boolean>(() => {
    if (isStandaloneAdmin()) {
      return false;
    }
    try {
      const hasSeen = sessionStorage.getItem("cherry_splash_seen");
      if (hasSeen === "true") return false;
      const cachedScreen = localStorage.getItem("cherry_current_screen");
      if (cachedScreen === "classroom" || cachedScreen === "syllabus" || cachedScreen === "admin") {
        return false;
      }
      return true;
    } catch (_) {
      return true;
    }
  });

  const [showIntroWalkthrough, setShowIntroWalkthrough] = useState(false);
  const [showEnrollmentScreen, setShowEnrollmentScreen] = useState(false);
  const [showPostLoginMicModal, setShowPostLoginMicModal] = useState(false);

  // YouTube Course Explanation states
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [isYoutubeLoading, setIsYoutubeLoading] = useState(false);
  const [isYtPlayerExpanded, setIsYtPlayerExpanded] = useState(true);
  const [showMobileYtPlayer, setShowMobileYtPlayer] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState<"mic" | "topics" | "doubt" | "quiz">("quiz");
  const [isQuizFullScreenOpen, setIsQuizFullScreenOpen] = useState(false);
  const [showPwaInstallModal, setShowPwaInstallModal] = useState(false);

  return {
    showTips,
    setShowTips,
    showCaptions,
    setShowCaptions,
    activeWorkspaceTab,
    setActiveWorkspaceTab,
    isFullScreenBoard,
    setIsFullScreenBoard,
    currentScreen,
    setCurrentScreen,
    showBrandSplash,
    setShowBrandSplash,
    showIntroWalkthrough,
    setShowIntroWalkthrough,
    showEnrollmentScreen,
    setShowEnrollmentScreen,
    showPostLoginMicModal,
    setShowPostLoginMicModal,
    youtubeUrl,
    setYoutubeUrl,
    isYoutubeLoading,
    setIsYoutubeLoading,
    isYtPlayerExpanded,
    setIsYtPlayerExpanded,
    showMobileYtPlayer,
    setShowMobileYtPlayer,
    activeMobileTab,
    setActiveMobileTab,
    isQuizFullScreenOpen,
    setIsQuizFullScreenOpen,
    showPwaInstallModal,
    setShowPwaInstallModal,
  };
}
