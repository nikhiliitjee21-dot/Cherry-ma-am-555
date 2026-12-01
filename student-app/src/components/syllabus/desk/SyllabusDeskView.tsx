import React, { useState } from "react";
import { SyllabusDeskModernProps } from "./syllabusDeskTypes";
import { SUBJECT_CHAPTERS } from "./syllabusCurriculumData";
import { SyllabusPassportBar } from "./SyllabusPassportBar";
import { SyllabusSubjectBentoGrid } from "./SyllabusSubjectBentoGrid";
import { SyllabusModeSelector } from "./SyllabusModeSelector";
import { SyllabusUploadDeck } from "./SyllabusUploadDeck";
import { SyllabusDirectStudyBanner } from "./SyllabusDirectStudyBanner";
import { SyllabusDirectTopicModal } from "./SyllabusDirectTopicModal";
import { ProblemGuideChat } from "../../ProblemGuideChat";
import { HomeworkMaker } from "../../HomeworkMaker";
import { PYQUploadStudio } from "../../PYQUploadStudio";
import { LearningUploadMode } from "./syllabusDeskTypes";
import { StudentDirectMessageBanner } from "../../notifications/StudentDirectMessageBanner";
import { StudentPrivateInboxModal } from "../../notifications/StudentPrivateInboxModal";
import { usePrivateStudentNotifications } from "../../../hooks/usePrivateStudentNotifications";
import { useYouTubeImportAction } from "./useYouTubeImportAction";
import { useDirectStudyAction } from "./useDirectStudyAction";
import { usePYQReports } from "../../../hooks/usePYQReports";
import { PYQReportsDeskOverlay } from "./PYQReportsDeskOverlay";
import { VisualCheatSheetDeck } from "./VisualCheatSheetDeck";
import { MagicStudioDeskContainer } from "../../magic-studio/MagicStudioDeskContainer";

export const SyllabusDeskView: React.FC<SyllabusDeskModernProps> = (props) => {
  const {
    onStartSession, onOpenInfographic, onOpenPYQ8020Modal, onOpenWeightageHeatmapModal,
    onOpenPredictedPaperModal, studentDetails, setStudentDetails, currentSubject,
    setCurrentSubject, onOpenLearnerProfile, onOpenVirtualLab, onOpenPeerBattle,
    pastSessions, handleLoadPastSession, setShowStudentAccountHub, setCurrentScreen,
    activeDocument, addToast, auth, db, uploadMode, setUploadMode, isUploading,
    handleFileUpload, youtubeUrl, setYoutubeUrl, isYoutubeLoading, setIsYoutubeLoading,
    extractYoutubeId, setActiveDocument, setActiveTopicIndex, setCustomBoardContent,
    setTopicBoardsContent, setSessionId, disconnect, setUploadedButWaitingWakeup,
    setDialogueHistory, user, setUser, setPastSessions, loadPastSessions,
    setShowMobileYtPlayer, sessionId,
  } = props;

  const [localUploadMode, setLocalUploadMode] = useState<LearningUploadMode>("explain");
  const [showTopicPrompt, setShowTopicPrompt] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [cheatsheetTopic, setCheatsheetTopic] = useState("");

  const { notifications, markAsRead, deleteNotification } = usePrivateStudentNotifications(auth?.currentUser?.uid);

  const { handleImportYouTube } = useYouTubeImportAction({
    studentDetails,
    setStudentDetails,
    sessionId,
    setSessionId,
    setActiveDocument,
    setUploadedButWaitingWakeup,
    setActiveTopicIndex,
    setCustomBoardContent,
    setTopicBoardsContent,
    setCurrentScreen,
    setDialogueHistory,
    disconnect,
    setYoutubeUrl,
    setIsYoutubeLoading,
    setShowMobileYtPlayer,
    addToast,
    user,
    setUser,
    setPastSessions,
    loadPastSessions,
  });

  const effectiveUploadMode = uploadMode || localUploadMode;
  const handleSetUploadMode = (m: LearningUploadMode) => {
    if (setUploadMode) {
      setUploadMode(m);
    } else {
      setLocalUploadMode(m);
    }
  };

  const effectiveSubject = currentSubject || studentDetails?.subject || "Mathematics";
  const chapters = SUBJECT_CHAPTERS[effectiveSubject] || SUBJECT_CHAPTERS["Physics"] || [];

  const { handleStartDirectLecture, handleStartInstantBlackboard } = useDirectStudyAction({
    studentDetails,
    setStudentDetails,
    disconnect,
    setSessionId,
    setActiveDocument,
    setActiveTopicIndex,
    setCustomBoardContent,
    setTopicBoardsContent,
    setDialogueHistory,
    setUploadedButWaitingWakeup,
    setCurrentScreen,
    addToast,
  });

  const pyq = usePYQReports({
    studentDetails: {
      name: studentDetails?.name || "Scholar",
      grade: studentDetails?.grade || "Class 10",
      subject: effectiveSubject,
      board: studentDetails?.board || "CBSE",
    },
    activeDocument,
    sessionId: props.sessionId,
    addToast,
  });

  // Dedicated Clean Full-Page View for Magic Studio (Hides rest of Study Desk)
  if (effectiveUploadMode === "magicstudio") {
    return (
      <div className="flex-1 w-full h-full min-h-0 overflow-y-auto bg-[#F6F7FB] px-3.5 py-4 sm:p-6 flex flex-col gap-4 max-w-lg mx-auto">
        <MagicStudioDeskContainer
          studentDetails={studentDetails}
          subject={effectiveSubject}
          addToast={addToast}
          onClose={() => handleSetUploadMode("explain")}
        />
      </div>
    );
  }

  // Dedicated Full-Page View for Problem Guide (Socratic Guide Studio)
  if (effectiveUploadMode === "guide" || effectiveUploadMode === "socratic") {
    return (
      <ProblemGuideChat
        studentName={studentDetails?.name || "Scholar"}
        grade={studentDetails?.grade || "Class 10"}
        subject={effectiveSubject}
        board={studentDetails?.board || "CBSE"}
        mediumOfLearning={studentDetails?.mediumOfLearning}
        embedded={false}
        defaultFullScreen={true}
        activeDocument={activeDocument}
        chapters={chapters}
        initialTopic={cheatsheetTopic || chapters?.[0]?.name}
        addToast={addToast || (() => {})}
        onClose={() => {
          handleSetUploadMode("explain");
          addToast?.("Exited Problem Guide", "info");
        }}
      />
    );
  }

  return (
    <div className="flex-1 w-full h-full min-h-0 overflow-y-auto bg-[#F6F7FB] px-3.5 py-4 sm:p-6 flex flex-col gap-4 max-w-lg mx-auto">
      {/* 1. Top Uniform Header & Active Study Room Passport */}
      <SyllabusPassportBar
        studentDetails={studentDetails}
        onOpenProfile={() => {
          if (setShowStudentAccountHub) {
            setShowStudentAccountHub(true);
          } else if (onOpenLearnerProfile) {
            onOpenLearnerProfile();
          }
        }}
        onNavigateHome={() => setCurrentScreen?.("home")}
        onOpenNotifications={() => setIsInboxOpen(true)}
      />

      {/* Unread 1:1 Direct Message Banner */}
      <StudentDirectMessageBanner onOpenInbox={() => setIsInboxOpen(true)} />

      {/* 2. Step 1: Choose Subject (Curriculum-Aligned Bento Grid) */}
      <SyllabusSubjectBentoGrid
        studentDetails={studentDetails}
        setStudentDetails={setStudentDetails}
        onOpenProfile={() => {
          if (setShowStudentAccountHub) {
            setShowStudentAccountHub(true);
          } else if (onOpenLearnerProfile) {
            onOpenLearnerProfile();
          }
        }}
        detectedSubject={activeDocument?.detectedSubject}
        addToast={addToast}
        auth={auth}
        db={db}
      />

      {/* 3. Step 2: Choose Learning Mode (8-Modes Horizontal Strip) */}
      <SyllabusModeSelector
        uploadMode={effectiveUploadMode}
        setUploadMode={handleSetUploadMode}
        grade={studentDetails?.grade}
        addToast={addToast}
      />

      {/* 4. Dynamic Ingest & Studio Workspace Container */}
      {effectiveUploadMode === "homework" ? (
        <HomeworkMaker
          studentName={studentDetails?.name || "Scholar"}
          grade={studentDetails?.grade || "Class 10"}
          subject={effectiveSubject}
          board={studentDetails?.board || "CBSE"}
          mediumOfLearning={studentDetails?.mediumOfLearning}
          addToast={addToast || (() => {})}
          onClose={() => {
            handleSetUploadMode("explain");
            addToast?.("Exited Home Work Maker", "info");
          }}
        />
      ) : effectiveUploadMode === "pyq" ? (
        <PYQUploadStudio
          studentDetails={{
            name: studentDetails?.name || "Scholar",
            grade: studentDetails?.grade || "Class 10",
            subject: effectiveSubject,
            board: studentDetails?.board || "CBSE",
          }}
          uploadedPYQName={activeDocument?.filename || ""}
          isUploading={Boolean(isUploading)}
          onUploadFile={(file: File) => handleFileUpload?.(file)}
          onOpenReportsHub={pyq.openHub}
          addToast={addToast || (() => {})}
        />
      ) : effectiveUploadMode === "cheatsheet" ? (
        <VisualCheatSheetDeck
          studentDetails={studentDetails}
          subject={effectiveSubject}
          chapters={chapters}
          initialTopic={cheatsheetTopic}
          activeDocument={activeDocument}
          onOpenInfographic={onOpenInfographic}
          onClose={() => { handleSetUploadMode("explain"); setCheatsheetTopic(""); }}
          isFullScreen={true}
          addToast={addToast}
        />
      ) : (
        <SyllabusUploadDeck
          uploadMode={effectiveUploadMode}
          isUploading={isUploading}
          handleFileUpload={handleFileUpload}
          youtubeUrl={youtubeUrl}
          setYoutubeUrl={setYoutubeUrl}
          isYoutubeLoading={isYoutubeLoading}
          setIsYoutubeLoading={setIsYoutubeLoading}
          extractYoutubeId={extractYoutubeId}
          onImportYouTube={handleImportYouTube}
          addToast={addToast}
        />
      )}

      {/* 5. Direct Study: Live Blackboard Action Button */}
      {effectiveUploadMode !== "guide" && effectiveUploadMode !== "socratic" && effectiveUploadMode !== "homework" && effectiveUploadMode !== "cheatsheet" && effectiveUploadMode !== "magicstudio" && (
        <SyllabusDirectStudyBanner
          onOpenTopicPrompt={() => setShowTopicPrompt(true)}
        />
      )}

      {/* 6. Direct Study Topic Prompt Modal */}
      <SyllabusDirectTopicModal
        isOpen={showTopicPrompt}
        onClose={() => setShowTopicPrompt(false)}
        studentDetails={studentDetails}
        setStudentDetails={setStudentDetails}
        curriculumChapters={chapters}
        onStartDirectLecture={handleStartDirectLecture}
        onStartInstantBlackboard={handleStartInstantBlackboard}
      />

      {/* 7. Student Private Inbox Modal */}
      <StudentPrivateInboxModal
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
        notifications={notifications}
        onMarkAsRead={markAsRead}
        onDelete={deleteNotification}
      />

      {/* 8. 10-Year PYQ Reports Hub & Modals Overlay */}
      <PYQReportsDeskOverlay
        pyq={pyq}
        studentDetails={{
          name: studentDetails?.name || "Scholar",
          grade: studentDetails?.grade || "Class 10",
          subject: effectiveSubject,
          board: studentDetails?.board || "CBSE",
        }}
        uploadedPYQName={activeDocument?.filename || ""}
        onUploadNewPaper={() => {
          pyq.closeHub();
          handleSetUploadMode("pyq");
        }}
        addToast={addToast}
      />
    </div>
  );
};

