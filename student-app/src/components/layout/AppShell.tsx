/**
 * AppShell.tsx
 * Top-level mobile frame canvas, ambient gradients, router, bottom navigation, modals, and toasts.
 */
import React, { useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import { AppControllerType } from "../../hooks/app/useAppController";
import { AppViewRouter } from "./AppViewRouter";
import { AppBottomNav } from "./AppBottomNav";
import { AppClassroomSlot } from "./AppClassroomSlot";
import { AppModalsSlot } from "./AppModalsSlot";
import { AppToastsContainer } from "./AppToastsContainer";
import { extractYoutubeId } from "../../utils/youtubeUtils";
import { triggerCelebrationConfetti } from "../../utils/confetti";
import { db, auth } from "../../lib/firebase";
import { AudioPodcastData } from "../../types";
import { isStandaloneStudent, isStandaloneAdmin } from "../../utils/appMode";
import { OfflineStatusBadge } from "../common/OfflineStatusBadge";
import {
  subscribeToStudyPlanLaunchQuiz,
  subscribeToNavigateToStudyPlan,
} from "../../services/events/studyPlanQuizEventBus";
import { StudentNoticeBanner } from "../StudentNoticeBanner";

interface AppShellProps {
  app: AppControllerType;
}

export const AppShell: React.FC<AppShellProps> = ({ app }) => {
  const {
    activeColors,
    currentScreen,
    setCurrentScreen,
    showBrandSplash,
    setShowBrandSplash,
    showIntroWalkthrough,
    setShowIntroWalkthrough,
    showEnrollmentScreen,
    setShowEnrollmentScreen,
    isFullScreenBoard,
    isQuizFullScreenOpen,
    setIsQuizFullScreenOpen,
    toasts,
    addToast,
    t,
    topics,
    sessionId,
    setSessionId,
    setDialogueHistory,
    youtubeUrl,
    setYoutubeUrl,
    isYoutubeLoading,
    setIsYoutubeLoading,
    showMobileYtPlayer,
    setShowMobileYtPlayer,
    setActiveAudioPodcast,
    setIsAudioPodcastModalOpen,
    subscriptionState,
    setSubscriptionState,
    authBundle,
    docBundle,
    snapshotBundle,
    classroomBundle,
    sessionSyncBundle,
    cherryActionsBundle,
  } = app;

  // Seamless screen router bridge: Study Plan ➡️ Solo Quiz
  useEffect(() => {
    const unsubscribe = subscribeToStudyPlanLaunchQuiz((payload) => {
      // 1. Immediately switch screen to "quiz"
      setCurrentScreen("quiz");
      // 2. Close student account / profile drawer if open
      authBundle.setShowStudentAccountHub(false);
      // 3. Sync target subject in studentDetails if provided
      if (payload.subject && authBundle.setStudentDetails) {
        authBundle.setStudentDetails((prev) => ({
          ...prev,
          subject: payload.subject,
        }));
      }
      // 4. Provide feedback toast
      addToast(
        `Launching Quiz: "${payload.topic}"${payload.trapTag ? ` (Trap: ${payload.trapTag})` : ""} 🎯`,
        "info"
      );
    });

    return () => {
      unsubscribe();
    };
  }, [setCurrentScreen, authBundle, addToast]);

  // Seamless screen router bridge: Quiz ➡️ Return to Study Plan (7-Day Timetable)
  useEffect(() => {
    const unsubscribe = subscribeToNavigateToStudyPlan((payload) => {
      // 1. Immediately switch screen to "profile"
      setCurrentScreen("profile");
      // 2. Open student account / hub
      authBundle.setShowStudentAccountHub(true);
      // 3. Sync target subject in studentDetails if provided
      if (payload?.subject && authBundle.setStudentDetails) {
        authBundle.setStudentDetails((prev) => ({
          ...prev,
          subject: payload.subject!,
        }));
      }
      // 4. Feedback toast
      addToast("Returned to 7-Day Study Timetable! 📅✨", "success");
    });

    return () => {
      unsubscribe();
    };
  }, [setCurrentScreen, authBundle, addToast]);

  const routerNode = (
    <AppViewRouter
      currentScreen={currentScreen}
      setCurrentScreen={setCurrentScreen}
      showStudentAccountHub={authBundle.showStudentAccountHub}
      setShowStudentAccountHub={authBundle.setShowStudentAccountHub}
      showBrandSplash={showBrandSplash}
      setShowBrandSplash={setShowBrandSplash}
      showIntroWalkthrough={showIntroWalkthrough}
      setShowIntroWalkthrough={setShowIntroWalkthrough}
      showEnrollmentScreen={showEnrollmentScreen}
      setShowEnrollmentScreen={setShowEnrollmentScreen}
      studentDetails={authBundle.studentDetails}
      setStudentDetails={authBundle.setStudentDetails}
      user={authBundle.user}
      setUser={authBundle.setUser}
      subscriptionState={subscriptionState}
      setSubscriptionState={setSubscriptionState}
      addToast={addToast}
      setIsAdmin={authBundle.setIsAdmin}
      setAdminViewMode={authBundle.setAdminViewMode}
      setShowOnboarding={authBundle.setShowOnboarding}
      setShowLoginModal={authBundle.setShowLoginModal}
      setShowPwaInstallModal={app.setShowPwaInstallModal}
      handleSignOut={authBundle.handleSignOut}
      handleGoogleSignIn={authBundle.handleGoogleSignIn}
      db={db}
      auth={auth}
      triggerCelebrationConfetti={triggerCelebrationConfetti}
      activeDocument={docBundle.activeDocument}
      setActiveDocument={docBundle.setActiveDocument}
      uploadMode={docBundle.uploadMode}
      setUploadMode={docBundle.setUploadMode}
      youtubeUrl={youtubeUrl}
      setYoutubeUrl={setYoutubeUrl}
      isYoutubeLoading={isYoutubeLoading}
      setIsYoutubeLoading={setIsYoutubeLoading}
      isUploading={docBundle.isUploading}
      handleFileUpload={docBundle.handleFileUpload}
      setSessionId={setSessionId}
      setDialogueHistory={setDialogueHistory}
      setCustomBoardContent={docBundle.setCustomBoardContent}
      setTopicBoardsContent={docBundle.setTopicBoardsContent}
      pastSessions={authBundle.pastSessions}
      setPastSessions={authBundle.setPastSessions}
      loadPastSessions={authBundle.loadPastSessions}
      disconnect={classroomBundle.disconnect}
      setUploadedButWaitingWakeup={docBundle.setUploadedButWaitingWakeup}
      setActiveTopicIndex={docBundle.setActiveTopicIndex}
      extractYoutubeId={extractYoutubeId}
      handleLoadPastSession={sessionSyncBundle.handleLoadPastSession}
      showMobileYtPlayer={showMobileYtPlayer}
      setShowMobileYtPlayer={setShowMobileYtPlayer}
      onOpenAudioPodcast={(podcast: AudioPodcastData) => {
        setActiveAudioPodcast(podcast);
        setIsAudioPodcastModalOpen(true);
      }}
      onOpenInfographic={app.infographicBundle.handleOpenInfographic}
      classroomSlot={<AppClassroomSlot app={app} />}
      state={classroomBundle.state}
      injectPromptText={classroomBundle.injectPromptText}
      topics={topics}
      activeTopicIndex={docBundle.activeTopicIndex}
      customBoardContent={docBundle.customBoardContent}
      topicBoardsContent={docBundle.topicBoardsContent}
      sessionId={sessionId}
      handleExplainExperimentOnWhiteboard={cherryActionsBundle.handleExplainExperimentOnWhiteboard}
      sessionSnapshots={snapshotBundle.sessionSnapshots}
      handleDiscussConceptWithCherry={cherryActionsBundle.handleDiscussConceptWithCherry}
    />
  );

  const isDedicatedAdminView =
    currentScreen === "admin" ||
    (typeof window !== "undefined" && isStandaloneAdmin() && authBundle.adminViewMode !== "student");

  // Liberate Admin Portal from mobile device mockup into full-width responsive canvas
  if (isDedicatedAdminView) {
    return (
      <div className="min-h-screen w-full bg-slate-50 text-slate-900 flex flex-col font-sans select-none antialiased relative">
        {routerNode}
        <AppModalsSlot app={app} />
        <AppToastsContainer
          toasts={toasts}
          currentScreen={currentScreen}
          showBrandSplash={showBrandSplash}
          showIntroWalkthrough={showIntroWalkthrough}
          showEnrollmentScreen={showEnrollmentScreen}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#071312] text-[#0a3641] flex flex-col items-center justify-center font-sans relative select-none p-0 md:p-6 transition-all duration-1000 overflow-x-clip overflow-y-hidden w-full max-w-full">
      {/* Background decoration for the desktop study room / desk view */}
      <div className="absolute inset-0 bg-[radial-gradient(#152d29_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none opacity-40 z-0" />

      {/* Dynamic Floating Desktop Backlights */}
      <div
        className="hidden md:block absolute top-10 left-10 w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.08] pointer-events-none z-0"
        style={{ background: `radial-gradient(circle, ${activeColors.primary} 0%, transparent 85%)` }}
      />
      <div
        className="hidden md:block absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.08] pointer-events-none z-0"
        style={{ background: `radial-gradient(circle, ${activeColors.accent} 0%, transparent 85%)` }}
      />

      {/* Modern High-Fidelity Mobile Device Frame Mockup */}
      <div
        id="studyverse-mobile-frame"
        className="relative w-full max-w-full h-[100dvh] md:h-[860px] md:w-[410px] md:max-w-md bg-[#04110e] md:rounded-[44px] md:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_0_12px_#1c2825,0_0_0_13px_#121b19,0_0_30px_5px_rgba(196,245,0,0.12)] flex flex-col overflow-x-clip overflow-y-hidden z-10 border border-teal-500/10 transition-all duration-500"
      >
        {/* The App Main Viewport wrapper */}
        <div className="flex-1 flex flex-col relative overflow-x-clip overflow-y-hidden min-h-0 bg-[#f4f7f5] text-[#0a3641] w-full max-w-full">
          {/* Admin Student-Preview Quick Return Sticky Banner: ONLY if explicitly redirected from Admin Dashboard */}
          {authBundle.isAdmin &&
            !isStandaloneStudent() &&
            authBundle.adminViewMode === "student" &&
            currentScreen !== "admin" &&
            typeof window !== "undefined" &&
            sessionStorage.getItem("cherry_switched_from_admin") === "true" && (
              <div className="w-full bg-[#796AEF] text-white px-3 py-1.5 flex items-center justify-between text-xs z-30 shrink-0 shadow-xs select-none">
                <div className="flex items-center gap-1.5 truncate pr-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="text-[10.5px] font-bold tracking-tight truncate">
                    Admin Preview: Student Mode
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      sessionStorage.removeItem("cherry_switched_from_admin");
                    } catch (_) {}
                    authBundle.setAdminViewMode("admin");
                    setCurrentScreen("admin");
                  }}
                  className="px-2.5 py-1 bg-white text-[#796AEF] font-bold rounded-lg hover:bg-indigo-50 active:scale-95 transition-all text-[10px] flex items-center gap-1 cursor-pointer shrink-0 shadow-xs"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Return to Admin</span>
                </button>
              </div>
            )}

          {/* Inner ambient gradients of the active study theme */}
          <div className={`absolute inset-0 bg-gradient-to-b ${activeColors.bgGradient} transition-all duration-1000 z-0`} />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-40 mix-blend-overlay z-0" />
          <div
            className="absolute top-1/4 left-1/4 w-[120%] h-[50%] rounded-full blur-[80px] opacity-[0.06] pointer-events-none transition-all duration-1000 z-0"
            style={{ background: `radial-gradient(circle, ${activeColors.primary} 0%, transparent 85%)` }}
          />

          {/* Floating Offline & Sync Indicator for non-classroom screens */}
          {currentScreen !== "classroom" && !showBrandSplash && !showIntroWalkthrough && !showEnrollmentScreen && (
            <div className="absolute top-2.5 right-2.5 z-30 pointer-events-auto">
              <OfflineStatusBadge compact={true} />
            </div>
          )}

          {/* Scrolling active viewport box */}
          <div className="flex-1 flex flex-col min-h-0 relative z-10 overflow-y-auto overflow-x-clip scroll-smooth w-full max-w-full">
            <StudentNoticeBanner />
            {routerNode}
          </div>

          {/* 5-TAB MOBILE NATIVE BOTTOM TAB BAR */}
          <AppBottomNav
            currentScreen={currentScreen}
            setCurrentScreen={setCurrentScreen}
            showStudentAccountHub={authBundle.showStudentAccountHub}
            setShowStudentAccountHub={authBundle.setShowStudentAccountHub}
            isQuizFullScreenOpen={isQuizFullScreenOpen}
            setIsQuizFullScreenOpen={setIsQuizFullScreenOpen}
            isFullScreenBoard={isFullScreenBoard}
            user={authBundle.user}
            studentName={authBundle.studentDetails.name}
            setShowLoginModal={authBundle.setShowLoginModal}
            setShowOnboarding={authBundle.setShowOnboarding}
            addToast={addToast}
            t={t}
            uploadMode={docBundle.uploadMode}
          />
        </div>
      </div>

      {/* Application Modals & Drawers */}
      <AppModalsSlot app={app} />

      {/* Floating Toast Notifications */}
      <AppToastsContainer
        toasts={toasts}
        currentScreen={currentScreen}
        showBrandSplash={showBrandSplash}
        showIntroWalkthrough={showIntroWalkthrough}
        showEnrollmentScreen={showEnrollmentScreen}
      />
    </div>
  );
};
