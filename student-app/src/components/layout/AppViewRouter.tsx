import React from "react";
import { SyllabusDeskModern } from "../SyllabusDeskModern";
import { VirtualLabStudio } from "../VirtualLabStudio";
import { ShieldCheck } from "lucide-react";
import { isStandaloneAdmin } from "../../utils/appMode";
import { isAdminEmail } from "../../utils/adminConfig";
import { HomeRouteView } from "./routes/HomeRouteView";
import { QuizRouteView } from "./routes/QuizRouteView";
import { ProfileRouteView } from "./routes/ProfileRouteView";
import { LabRouteView } from "./routes/LabRouteView";
import { StudentDetailsType, AppViewRouterProps } from "./types/routerTypes";

export type { StudentDetailsType, AppViewRouterProps };

export const AppViewRouter: React.FC<AppViewRouterProps> = (props) => {
  const {
    currentScreen,
    setCurrentScreen,
    showStudentAccountHub,
    setShowStudentAccountHub,
    studentDetails,
    setStudentDetails,
    user,
    setUser,
    subscriptionState,
    setSubscriptionState,
    addToast,
    setIsAdmin,
    setAdminViewMode,
    setShowOnboarding,
    setShowLoginModal,
    setShowPwaInstallModal,
    handleSignOut,
    db,
    auth,
    triggerCelebrationConfetti,
    activeDocument,
    setActiveDocument,
    uploadMode,
    setUploadMode,
    youtubeUrl,
    setYoutubeUrl,
    isYoutubeLoading,
    setIsYoutubeLoading,
    isUploading,
    handleFileUpload,
    setSessionId,
    setDialogueHistory,
    setCustomBoardContent,
    setTopicBoardsContent,
    pastSessions,
    setPastSessions,
    loadPastSessions,
    disconnect,
    setUploadedButWaitingWakeup,
    setActiveTopicIndex,
    extractYoutubeId,
    handleLoadPastSession,
    onOpenAudioPodcast,
    classroomSlot,
    state,
    injectPromptText,
    topics,
    activeTopicIndex,
    customBoardContent,
    topicBoardsContent,
    sessionId,
    handleExplainExperimentOnWhiteboard,
    sessionSnapshots,
    handleDiscussConceptWithCherry,
  } = props;

  // 0. Standalone Admin Redirect (Admin UI lives in ../admin-dashboard)
  const shouldRenderAdmin = isStandaloneAdmin() || currentScreen === "admin";
  if (shouldRenderAdmin) {
    const adminUrl = (import.meta.env.VITE_ADMIN_URL || "http://localhost:5174").replace(/\/+$/, "");
    return (
      <div className="w-full min-h-screen flex items-center justify-center p-6 bg-slate-900 text-white">
        <div className="max-w-sm w-full bg-slate-800 border border-slate-700 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center mx-auto text-indigo-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold">Standalone Admin Dashboard</h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Admin Dashboard runs separately inside the <code className="text-indigo-300">admin-dashboard</code> app.
          </p>
          <div className="flex flex-col gap-2 pt-1">
            <a
              href={adminUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-[#796AEF] hover:bg-[#6a5be0] text-white font-bold text-xs transition-all"
            >
              Open Admin Dashboard ({adminUrl})
            </a>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  const url = new URL(window.location.href);
                  url.searchParams.delete("mode");
                  window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
                }
                setAdminViewMode("student");
                setCurrentScreen("home");
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-100 font-semibold text-xs cursor-pointer"
            >
              Return to Student App
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 1. Home Screen (Splash, Walkthrough, Enrollment, or Mobile Splash)
  if (currentScreen === "home" && !showStudentAccountHub) {
    return (
      <HomeRouteView
        showBrandSplash={props.showBrandSplash}
        setShowBrandSplash={props.setShowBrandSplash}
        showIntroWalkthrough={props.showIntroWalkthrough}
        setShowIntroWalkthrough={props.setShowIntroWalkthrough}
        showEnrollmentScreen={props.showEnrollmentScreen}
        setShowEnrollmentScreen={props.setShowEnrollmentScreen}
        studentDetails={studentDetails}
        setStudentDetails={setStudentDetails}
        user={user}
        setUser={setUser}
        subscriptionState={subscriptionState}
        setSubscriptionState={setSubscriptionState}
        addToast={addToast}
        setIsAdmin={setIsAdmin}
        setAdminViewMode={setAdminViewMode}
        setCurrentScreen={setCurrentScreen}
        setShowOnboarding={setShowOnboarding}
        setShowLoginModal={setShowLoginModal}
        setShowPwaInstallModal={setShowPwaInstallModal}
        setShowStudentAccountHub={setShowStudentAccountHub}
        handleSignOut={handleSignOut}
        db={db}
        triggerCelebrationConfetti={triggerCelebrationConfetti}
      />
    );
  }

  // 2. Syllabus & Document Desk Workspace
  if (currentScreen === "syllabus" && !showStudentAccountHub) {
    return (
      <SyllabusDeskModern
        studentDetails={studentDetails}
        setStudentDetails={setStudentDetails}
        activeDocument={activeDocument}
        setActiveDocument={setActiveDocument}
        uploadMode={uploadMode}
        setUploadMode={setUploadMode}
        youtubeUrl={youtubeUrl}
        setYoutubeUrl={setYoutubeUrl}
        isYoutubeLoading={isYoutubeLoading}
        setIsYoutubeLoading={setIsYoutubeLoading}
        isUploading={isUploading}
        handleFileUpload={handleFileUpload}
        setCurrentScreen={setCurrentScreen}
        setShowStudentAccountHub={setShowStudentAccountHub}
        addToast={addToast}
        auth={auth}
        db={db}
        user={user}
        setUser={setUser}
        setSessionId={setSessionId}
        setDialogueHistory={setDialogueHistory}
        setCustomBoardContent={setCustomBoardContent}
        setTopicBoardsContent={setTopicBoardsContent}
        setPastSessions={setPastSessions}
        loadPastSessions={loadPastSessions}
        disconnect={disconnect}
        setUploadedButWaitingWakeup={setUploadedButWaitingWakeup}
        setActiveTopicIndex={setActiveTopicIndex}
        extractYoutubeId={extractYoutubeId}
        pastSessions={pastSessions}
        handleLoadPastSession={handleLoadPastSession}
        onOpenAudioPodcast={onOpenAudioPodcast}
        onOpenInfographic={props.onOpenInfographic}
        showMobileYtPlayer={props.showMobileYtPlayer}
        setShowMobileYtPlayer={props.setShowMobileYtPlayer}
        sessionId={props.sessionId}
      />
    );
  }

  // 3. Live Classroom Board Room (Slot)
  if (currentScreen === "classroom" && !showStudentAccountHub) {
    return <>{classroomSlot}</>;
  }

  // 4. Dedicated Quick Quiz View
  if (currentScreen === "quiz" && !showStudentAccountHub) {
    return (
      <QuizRouteView
        studentDetails={studentDetails}
        state={state}
        injectPromptText={injectPromptText}
        addToast={addToast}
        topics={topics}
        activeTopicIndex={activeTopicIndex}
        customBoardContent={customBoardContent}
        topicBoardsContent={topicBoardsContent}
        sessionId={sessionId}
        onNavigateHome={() => setCurrentScreen("syllabus")}
      />
    );
  }

  // 5. Virtual Lab Simulation Studio
  if (currentScreen === "lab" && !showStudentAccountHub) {
    return (
      <LabRouteView
        studentGrade={studentDetails.grade}
        studentSubject={studentDetails.subject}
        mediumOfLearning={studentDetails.mediumOfLearning}
        onOpenClassroomWithTopic={(topicTitle, experimentDetails) => {
          handleExplainExperimentOnWhiteboard(topicTitle, experimentDetails);
        }}
        onNavigateHome={() => setCurrentScreen("syllabus")}
        addToast={addToast}
      />
    );
  }

  // 6. Full-Page Student Profile & Performance Hub
  if (currentScreen === "profile" && !showStudentAccountHub) {
    return (
      <ProfileRouteView
        setCurrentScreen={setCurrentScreen}
        studentDetails={studentDetails}
        setStudentDetails={setStudentDetails}
        pastSessions={pastSessions}
        customBoardContent={customBoardContent}
        sessionSnapshots={sessionSnapshots}
        topics={topics}
        activeTopicIndex={activeTopicIndex}
        topicBoardsContent={topicBoardsContent}
        sessionId={sessionId}
        activeDocument={activeDocument}
        handleDiscussConceptWithCherry={handleDiscussConceptWithCherry}
        user={user}
        db={db}
        handleSignOut={handleSignOut}
      />
    );
  }

  return null;
};
