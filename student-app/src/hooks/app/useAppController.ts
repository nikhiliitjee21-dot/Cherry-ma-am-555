/**
 * useAppController.ts
 * Central frontend application state manager coordinating auth, document sync, classroom engine, and layout state.
 */
import { useState, useCallback, useMemo, useEffect } from "react";
import { AudioPodcastData } from "../../types";
import { useAppToasts } from "./useAppToasts";
import { useAppTheme } from "./useAppTheme";
import { useAppNavigationState } from "./useAppNavigationState";
import { useStudentAuth } from "../useStudentAuth";
import { useDocumentSync } from "../useDocumentSync";
import { useSessionSnapshots } from "../useSessionSnapshots";
import { useClassroomController } from "../useClassroomController";
import { useAppEventListeners } from "./useAppEventListeners";
import { useAppSessionSync } from "./useAppSessionSync";
import { useAppCherryActions } from "./useAppCherryActions";
import { splitDocumentIntoTopics } from "../../context/classroomTopicSplitter";
import { getTranslations } from "../../utils/i18n";
import { useLanguage } from "../../context/LanguageContext";
import { useAppLanguageSync } from "./useAppLanguageSync";
import { loadSubscriptionState, SubscriptionState } from "../../utils/subscriptionStore";
import { auth } from "../../lib/firebase";
import { useInfographicModalController } from "../useInfographicModalController";

export function useAppController() {
  // 1. Floating Toasts
  const { toasts, addToast, removeToast } = useAppToasts();

  // 2. Blackboard Theme
  const { theme, setTheme, handleThemeChange, activeColors } = useAppTheme({ addToast });

  // 3. Screen & Workspace Navigation States (Hydrated with Local Storage)
  const navState = useAppNavigationState();
  const {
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
    setActiveWorkspaceTab,
    setIsFullScreenBoard,
    setShowPwaInstallModal,
  } = navState;

  // 4. Subscription & Pro Access
  const [subscriptionState, setSubscriptionState] = useState<SubscriptionState>(loadSubscriptionState());
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [sessionId, setSessionIdState] = useState<string | null>(() => {
    const s = localStorage.getItem("cherry_active_session_id");
    return s && s !== "default" ? s : null;
  });

  const setSessionId = useCallback((id: string | null) => {
    setSessionIdState(id);
    if (id && id !== "default") localStorage.setItem("cherry_active_session_id", id);
    else localStorage.removeItem("cherry_active_session_id");
  }, []);

  // 5. Dialogue History & Subtitle components
  const [dialogueHistory, setDialogueHistory] = useState<
    Array<{ id: string; sender: "user" | "cherry"; text: string }>
  >([]);

  // 6. Hook: Student Auth & Profile Management
  const authBundle = useStudentAuth({
    addToast,
    setCurrentScreen,
    setShowBrandSplash,
    setShowIntroWalkthrough,
    setShowEnrollmentScreen,
    showEnrollmentScreen,
    subscriptionState,
    setSubscriptionState,
    onClearSessionState: () => {
      setSessionId(null);
      setDialogueHistory([]);
    },
  });

  const { language, setLanguage } = useLanguage();
  const t = useMemo(
    () => getTranslations(language),
    [language]
  );

  // Bidirectional sync between student medium preference and active UI language
  useAppLanguageSync({
    language,
    setLanguage,
    studentDetails: authBundle.studentDetails,
    setStudentDetails: authBundle.setStudentDetails,
  });

  // 7. Hook: Document Sync & Upload Management
  const docBundle = useDocumentSync({
    user: authBundle.user,
    studentDetails: authBundle.studentDetails,
    setStudentDetails: authBundle.setStudentDetails,
    sessionId,
    setSessionId,
    disconnect: () => classroomBundle.disconnect(),
    setDialogueHistory: (history: any[]) => setDialogueHistory(history),
    setCurrentScreen,
    loadPastSessions: authBundle.loadPastSessions,
    setPastSessions: authBundle.setPastSessions,
    addToast,
    setUser: authBundle.setUser,
  });

  // 8. Podcast & Post Lesson Session States
  const [activeAudioPodcast, setActiveAudioPodcast] = useState<AudioPodcastData | null>(null);
  const [isAudioPodcastModalOpen, setIsAudioPodcastModalOpen] = useState(false);
  const [postLessonSession, setPostLessonSession] = useState<any | null>(null);
  const [showPostLessonModal, setShowPostLessonModal] = useState(false);

  useEffect(() => {
    const handleOpenPostLesson = () => setShowPostLessonModal(true);
    window.addEventListener("cherry_open_post_lesson_modal", handleOpenPostLesson);
    return () => window.removeEventListener("cherry_open_post_lesson_modal", handleOpenPostLesson);
  }, []);

  // 10. Topics parsing with exact Socratic Chunking parity
  const topics = useMemo(() => {
    return splitDocumentIntoTopics(docBundle.activeDocument?.markdown || "", docBundle.activeDocument?.mode);
  }, [docBundle.activeDocument?.markdown, docBundle.activeDocument?.mode]);

  // 11. Snapshots Hook
  const snapshotBundle = useSessionSnapshots({
    auth,
    user: authBundle.user,
    studentDetails: authBundle.studentDetails,
    theme,
    topics,
    activeTopicIndex: docBundle.activeTopicIndex,
    customBoardContent: docBundle.customBoardContent,
    sessionId,
    currentScreen,
    showBrandSplash,
    showIntroWalkthrough,
    showEnrollmentScreen,
    addToast,
  });

  // 12. Classroom Controller Hook
  const classroomBundle = useClassroomController({
    sessionId,
    setSessionId,
    user: authBundle.user,
    studentDetails: authBundle.studentDetails,
    setStudentDetails: authBundle.setStudentDetails,
    customBoardContent: docBundle.customBoardContent,
    setCustomBoardContent: docBundle.setCustomBoardContent,
    topicBoardsContent: docBundle.topicBoardsContent,
    setTopicBoardsContent: docBundle.setTopicBoardsContent,
    activeTopicIndex: docBundle.activeTopicIndex,
    setActiveTopicIndex: docBundle.setActiveTopicIndex,
    topics,
    activeDocument: docBundle.activeDocument,
    setActiveDocument: docBundle.setActiveDocument,
    currentScreen,
    setCurrentScreen,
    showBrandSplash,
    showIntroWalkthrough,
    showEnrollmentScreen,
    uploadedButWaitingWakeup: docBundle.uploadedButWaitingWakeup,
    setUploadedButWaitingWakeup: docBundle.setUploadedButWaitingWakeup,
    setPostLessonSession,
    setShowPostLessonModal,
    setPastSessions: authBundle.setPastSessions,
    addToast,
    handleThemeChange,
    autoCaptureSnapshot: snapshotBundle.autoCaptureSnapshot,
  });

  // Automatically exit the uploaded waiting screen as soon as state is active
  useEffect(() => {
    if (classroomBundle.state !== "disconnected") {
      docBundle.setUploadedButWaitingWakeup(false);
    }
  }, [classroomBundle.state, docBundle.setUploadedButWaitingWakeup]);

  // 13. Event Listeners Hook
  const eventListenersBundle = useAppEventListeners({
    addToast,
    subscriptionState,
    setSubscriptionState,
    setShowEnrollmentScreen,
    setShowStudentAccountHub: authBundle.setShowStudentAccountHub,
    setActiveAudioPodcast,
    setIsAudioPodcastModalOpen,
    setShowPwaInstallModal,
    showPostLoginMicModal,
    setShowPostLoginMicModal,
    user: authBundle.user,
    isAdmin: authBundle.isAdmin,
    showBrandSplash,
    showIntroWalkthrough,
    showEnrollmentScreen,
    currentScreen,
    state: classroomBundle.state,
    togglePauseTeaching: classroomBundle.togglePauseTeaching,
  });

  // 14. Session Persistence & Restoration Hook
  const sessionSyncBundle = useAppSessionSync({
    sessionId,
    setSessionId,
    user: authBundle.user,
    studentDetails: authBundle.studentDetails,
    setStudentDetails: authBundle.setStudentDetails,
    dialogueHistory,
    setDialogueHistory,
    customBoardContent: docBundle.customBoardContent,
    setCustomBoardContent: docBundle.setCustomBoardContent,
    topicBoardsContent: docBundle.topicBoardsContent,
    setTopicBoardsContent: docBundle.setTopicBoardsContent,
    topics,
    pastSessions: authBundle.pastSessions,
    setPastSessions: authBundle.setPastSessions,
    setActiveDocument: docBundle.setActiveDocument,
    setCurrentScreen,
    addToast,
  });

  // 15. Cherry Actions Hook
  const cherryActionsBundle = useAppCherryActions({
    state: classroomBundle.state,
    sessionId,
    setSessionId,
    studentDetails: authBundle.studentDetails,
    activeDocument: docBundle.activeDocument,
    setActiveDocument: docBundle.setActiveDocument,
    customBoardContent: docBundle.customBoardContent,
    setCustomBoardContent: docBundle.setCustomBoardContent,
    topics,
    activeTopicIndex: docBundle.activeTopicIndex,
    setActiveWorkspaceTab,
    setIsFullScreenBoard,
    setShowStudentAccountHub: authBundle.setShowStudentAccountHub,
    setCurrentScreen,
    setActiveAudioPodcast,
    setIsAudioPodcastModalOpen,
    injectPromptText: classroomBundle.injectPromptText,
    connect: classroomBundle.connect,
    addToast,
  });

  // 16. Visual Cheat Sheet & Infographic Modal Controller Hook
  const infographicBundle = useInfographicModalController({
    studentDetails: authBundle.studentDetails,
    addToast,
  });

  return {
    theme,
    setTheme,
    handleThemeChange,
    activeColors,
    toasts,
    addToast,
    removeToast,
    ...navState,
    subscriptionState,
    setSubscriptionState,
    showSubscriptionModal,
    setShowSubscriptionModal,
    sessionId,
    setSessionId,
    dialogueHistory,
    setDialogueHistory,
    t,
    topics,
    activeAudioPodcast,
    setActiveAudioPodcast,
    isAudioPodcastModalOpen,
    setIsAudioPodcastModalOpen,
    postLessonSession,
    setPostLessonSession,
    showPostLessonModal,
    setShowPostLessonModal,
    // Bundles
    authBundle,
    docBundle,
    snapshotBundle,
    classroomBundle,
    eventListenersBundle,
    sessionSyncBundle,
    cherryActionsBundle,
    infographicBundle,
  };
}

export type AppControllerType = ReturnType<typeof useAppController>;
