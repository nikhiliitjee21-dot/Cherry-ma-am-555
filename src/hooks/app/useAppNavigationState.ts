import { useState, useEffect } from "react";

export type AppScreenType = "home" | "syllabus" | "classroom" | "quiz" | "lab" | "profile" | "admin";

export function useAppNavigationState() {
  const [showTips, setShowTips] = useState(false);
  const [showCaptions, setShowCaptions] = useState(false);
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<"board" | "document">("board");
  const [isFullScreenBoard, setIsFullScreenBoard] = useState(false);

  // Restore screen from localStorage with safe fallback
  const [currentScreen, setCurrentScreen] = useState<AppScreenType>(() => {
    try {
      const cached = localStorage.getItem("cherry_current_screen");
      if (cached && ["home", "syllabus", "classroom", "quiz", "lab", "profile", "admin"].includes(cached)) {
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
      if (currentScreen) {
        localStorage.setItem("cherry_current_screen", currentScreen);
      }
    } catch (_) {}
  }, [currentScreen]);

  // Brand Splash Screen: Skip if already seen in current browser session or if restoring active classroom
  const [showBrandSplash, setShowBrandSplash] = useState<boolean>(() => {
    try {
      const hasSeen = sessionStorage.getItem("cherry_splash_seen");
      if (hasSeen === "true") return false;
      const cachedScreen = localStorage.getItem("cherry_current_screen");
      if (cachedScreen === "classroom" || cachedScreen === "syllabus") {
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
