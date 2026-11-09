import React from "react";
import { SyllabusDeskModern } from "../SyllabusDeskModern";
import { VirtualLabStudio } from "../VirtualLabStudio";
import { AdminDashboard } from "../AdminDashboard";
import { StandaloneAdminGate } from "../../features/admin/StandaloneAdminGate";
import { isStandaloneAdmin } from "../../utils/appMode";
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

  // 7. Admin Dashboard
  if (currentScreen === "admin" || isStandaloneAdmin()) {
    return (
      <StandaloneAdminGate
        user={user}
        onGoogleSignIn={props.handleGoogleSignIn || (async () => {})}
        onSignOut={handleSignOut}
      >
        <AdminDashboard
          currentUser={user}
          onSignOut={handleSignOut}
          onSwitchToStudentView={(preset) => {
            if (preset) {
              setStudentDetails((prev) => ({
                ...prev,
                name: preset.name || prev.name,
                grade: preset.grade || prev.grade,
                subject: preset.subject || prev.subject,
                board: preset.board || prev.board,
                mediumOfLearning: preset.mediumOfLearning || prev.mediumOfLearning,
              }));
            }
            setAdminViewMode("student");
            setCurrentScreen("syllabus");
            addToast(
              preset?.name
                ? `Switched to Preview as ${preset.name} (${preset.grade} ${preset.board}) 👨‍🎓`
                : "Switched to Student Preview Mode 👨‍🎓 Tapping 'Return to Admin' returns here anytime.",
              "info"
            );
          }}
          onToast={addToast}
          studentDetails={studentDetails}
        />
      </StandaloneAdminGate>
    );
  }

  return null;
};
