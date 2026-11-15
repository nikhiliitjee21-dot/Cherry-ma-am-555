/**
 * StudentAccountHub.tsx - Student Profile & Learning Analytics Hub
 * UTF-8 encoded
 * Decoupled Modular Orchestrator (<300 LOC Cap compliant)
 * Domain: Student Profile, Account & Revision
 */
import React, { useState, useEffect, useMemo, useCallback } from "react";
import { getTranslations } from "../../../utils/i18n";
import { useLanguage } from "../../../context/LanguageContext";
import { getActiveLearningContext } from "../../../utils/activeLearningStore";
import { BoardSnapshot, StudentAccountHubProps } from "../../../components/account/accountTypes";
import { isCustomApiKeyConfigured, getAllStoredApiKeys } from "../../../utils/geminiKeyStorage";
import { StudentProfileSidebar } from "../../../components/account/StudentProfileSidebar";
import { useStudentAnalytics } from "../../../components/account/useStudentAnalytics";
import { AccountTopNavbar } from "../../../components/account/AccountTopNavbar";
import { exportSessionToPDF } from "../../../components/account/pdfExportUtils";
import { useStudentDataSync } from "../../../components/account/useStudentDataSync";
import { useStudentProfileUpdate } from "../../../components/account/useStudentProfileUpdate";
import { usePodcastPlayerTrigger } from "../../../components/account/usePodcastPlayerTrigger";
import { AccountWorkspaceHeader } from "../../../components/account/AccountWorkspaceHeader";
import { AccountWorkspaceMainContent } from "../../../components/account/AccountWorkspaceMainContent";
import { AccountModalsLayer } from "../../../components/account/AccountModalsLayer";

export { type StudentAccountHubProps, type BoardSnapshot } from "../../../components/account/accountTypes";

export const StudentAccountHub: React.FC<StudentAccountHubProps> = ({
  onClose,
  studentName = "Student",
  grade = "Class 10",
  subject = "Mathematics",
  board = "CBSE",
  mediumOfLearning = "Hinglish",
  totalSessionsCount = 0,
  onRefreshProfile,
  customBoardContent = "",
  pastSessions = [],
  sessionSnapshots = [],
  topics = [],
  activeTopicIndex = 0,
  topicBoardsContent = {},
  sessionId = null,
  activeDocument = null,
  onEnterClassroom,
  onSignOut,
  onDiscussWithCherry,
  initialTab = "profile",
  hideTopNavbar = false,
}) => {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const t = getTranslations(language);
  const mobileKiaraLabel = isEnglish ? "Kiara" : t.kiara;
  const mobileAnalyticsLabel = isEnglish ? "Analytics" : t.analytics;
  const mobileBooksLabel = isEnglish ? "Books" : t.books;

  // Core Data Synchronization & Profile State
  const { currentUser, snapshots, quizAttempts, handleDeleteSnapshot } = useStudentDataSync({ subject });
  const profile = useStudentProfileUpdate({
    currentUser,
    studentName,
    grade,
    board,
    subject,
    mediumOfLearning,
    onRefreshProfile,
  });

  // Navigation & Workspace State: Default to "profile" tab as requested
  const [activeDesktopTab, setActiveDesktopTab] = useState<"profile" | "planner" | "books" | "stats" | "counselor" | "referral">(initialTab || "profile");
  const [activeMobileSubTab, setActiveMobileSubTab] = useState<"profile" | "planner" | "books" | "stats" | "counselor" | "referral">(initialTab || "profile");
  const [performanceWorkspaceTab, setPerformanceWorkspaceTab] = useState<"macro" | "micro" | "retention" | "agility" | "curriculum" | "prerequisites" | "sprint">("macro");
  const statsScrollContainerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialTab) {
      setActiveMobileSubTab(initialTab);
      setActiveDesktopTab(initialTab);
    }
  }, [initialTab]);

  // Modals & Inspection State
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isKiaraVoiceModalOpen, setIsKiaraVoiceModalOpen] = useState(false);
  const [isKiaraFullScreenOpen, setIsKiaraFullScreenOpen] = useState(false);
  const [kiaraVoiceInitialTopic, setKiaraVoiceInitialTopic] = useState("");
  const [selectedBookForReader, setSelectedBookForReader] = useState<any | null>(null);
  const [isReportCardModalOpen, setIsReportCardModalOpen] = useState(false);
  const [selectedSnapshotForModal, setSelectedSnapshotForModal] = useState<BoardSnapshot | null>(null);
  const [masteredCards] = useState<Record<string, boolean>>({});

  // BYOK API Key State
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [hasCustomKey, setHasCustomKey] = useState(() => isCustomApiKeyConfigured());
  const [keyCount, setKeyCount] = useState(() => getAllStoredApiKeys().length);

  useEffect(() => {
    setHasCustomKey(isCustomApiKeyConfigured());
    setKeyCount(getAllStoredApiKeys().length);
  }, [showApiKeyModal]);

  // Unified unique snapshot collection memo
  const allSnapshots = useMemo(() => {
    const combined: BoardSnapshot[] = [];
    const pushIfUnique = (s: any) => {
      if (!s) return;
      const existingIdx = combined.findIndex((e) => e.id === s.id || (e.timestamp && s.timestamp && e.timestamp === s.timestamp));
      if (existingIdx === -1) combined.push(s);
    };
    (snapshots || []).forEach(pushIfUnique);
    (sessionSnapshots || []).forEach(pushIfUnique);
    return combined;
  }, [snapshots, sessionSnapshots]);

  // Analytics Engine Hook
  const { dashboardStats, lowestMetric } = useStudentAnalytics({
    quizAttempts,
    subject,
    pastSessions,
    snapshots,
    masteredCards,
    studentName,
    grade,
    board,
    mediumOfLearning,
    totalSessionsCount,
    allBooksLength: pastSessions?.length || 0,
    allSnapshotsLength: allSnapshots.length,
  });

  // Audio Podcast Generator Hook
  const { generatingPodcastBookId, handleTriggerBookPodcast } = usePodcastPlayerTrigger({ subject, grade, mediumOfLearning });

  const handleExportSessionToPDF = useCallback((sess: any) => {
    exportSessionToPDF({ sess, sessionId, topics, topicBoardsContent, customBoardContent, subject, grade, board, studentName });
  }, [sessionId, topics, topicBoardsContent, customBoardContent, subject, grade, board, studentName]);

  return (
    <div className="absolute inset-0 bg-white flex flex-col z-30 overflow-x-clip overflow-y-hidden w-full max-w-full">
      <div className="bg-white w-full max-w-full h-full flex flex-col overflow-x-clip overflow-y-hidden relative">
        {!hideTopNavbar && (
          <AccountTopNavbar
            grade={grade}
            onClose={onClose}
            activeMobileSubTab={activeMobileSubTab}
            setActiveMobileSubTab={setActiveMobileSubTab}
            activeDesktopTab={activeDesktopTab}
            setActiveDesktopTab={setActiveDesktopTab}
            isKiaraFullScreenOpen={isKiaraFullScreenOpen}
            setIsKiaraFullScreenOpen={setIsKiaraFullScreenOpen}
            t={t}
            mobileKiaraLabel={mobileKiaraLabel}
            mobileAnalyticsLabel={mobileAnalyticsLabel}
            mobileBooksLabel={mobileBooksLabel}
          />
        )}

        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-x-clip overflow-y-hidden bg-[#F6F7FB] w-full max-w-full">
          {(!hideTopNavbar || activeMobileSubTab === "profile") && (
            <StudentProfileSidebar
              activeMobileSubTab={activeMobileSubTab}
              hideTopNavbar={hideTopNavbar}
              editingProfile={profile.editingProfile}
              studentName={studentName}
              grade={grade}
              board={board}
              mediumOfLearning={mediumOfLearning}
              currentUser={currentUser}
              savingProfile={profile.savingProfile}
              editName={profile.editName}
              setEditName={profile.setEditName}
              editGrade={profile.editGrade}
              setEditGrade={profile.setEditGrade}
              editBoard={profile.editBoard}
              setEditBoard={profile.setEditBoard}
              editMediumOfLearning={profile.editMediumOfLearning}
              setEditMediumOfLearning={profile.setEditMediumOfLearning}
              handleUpdateProfile={profile.handleUpdateProfile}
              setEditingProfile={profile.setEditingProfile}
              totalSessionsCount={totalSessionsCount}
              allSnapshotsCount={allSnapshots.length}
              hasCustomKey={hasCustomKey}
              keyCount={keyCount}
              onOpenApiKeyModal={() => setShowApiKeyModal(true)}
              onOpenKiaraChat={() => {
                setActiveDesktopTab("counselor");
                setActiveMobileSubTab("counselor");
                setIsKiaraFullScreenOpen(true);
              }}
              onOpenKiaraVoice={() => setIsKiaraVoiceModalOpen(true)}
              onOpenReferral={() => {
                setActiveDesktopTab("referral");
                setActiveMobileSubTab("referral");
              }}
              onOpenLogoutConfirm={() => setShowLogoutConfirm(true)}
            />
          )}

          {(!hideTopNavbar || activeMobileSubTab !== "profile") && (
            <div
              className={`${
                hideTopNavbar
                  ? "flex"
                  : activeMobileSubTab === "profile"
                  ? "hidden md:flex"
                  : "flex"
              } flex-1 p-3.5 sm:p-5 pb-36 sm:pb-10 flex-col space-y-4 overflow-y-auto overflow-x-clip text-left min-h-0 bg-[#F6F7FB] w-full max-w-full`}
              ref={statsScrollContainerRef}
            >
              {!hideTopNavbar && (
                <AccountWorkspaceHeader activeDesktopTab={activeDesktopTab} subject={subject} grade={grade} />
              )}

              <AccountWorkspaceMainContent
              activeDesktopTab={activeDesktopTab}
              setActiveDesktopTab={setActiveDesktopTab}
              activeMobileSubTab={activeMobileSubTab}
              setActiveMobileSubTab={setActiveMobileSubTab}
              isKiaraFullScreenOpen={isKiaraFullScreenOpen}
              setIsKiaraFullScreenOpen={setIsKiaraFullScreenOpen}
              studentName={studentName}
              grade={grade}
              subject={subject}
              board={board}
              mediumOfLearning={mediumOfLearning}
              isEnglish={isEnglish}
              t={t}
              currentUser={currentUser}
              dashboardStats={dashboardStats}
              quizAttempts={quizAttempts}
              pastSessions={pastSessions}
              snapshots={snapshots}
              sessionSnapshots={sessionSnapshots}
              activeDocument={activeDocument}
              sessionId={sessionId}
              customBoardContent={customBoardContent}
              topicBoardsContent={topicBoardsContent}
              topics={topics}
              lowestMetric={lowestMetric}
              masteredCards={masteredCards}
              performanceWorkspaceTab={performanceWorkspaceTab}
              setPerformanceWorkspaceTab={setPerformanceWorkspaceTab}
              onEnterClassroom={onEnterClassroom}
              onDiscussWithCherry={onDiscussWithCherry}
              onStartVoiceCall={(topic?: string) => {
                setKiaraVoiceInitialTopic(topic || "");
                setIsKiaraVoiceModalOpen(true);
              }}
              onOpenReportCard={() => setIsReportCardModalOpen(true)}
              onOpenKiaraVoice={() => setIsKiaraVoiceModalOpen(true)}
              onOpenBookReader={(book) => setSelectedBookForReader(book)}
              onOpenSnapshotModal={(snap) => setSelectedSnapshotForModal(snap)}
              onDeleteSnapshot={(id) => handleDeleteSnapshot(id)}
              onTriggerBookPodcast={(book) => handleTriggerBookPodcast(book)}
              generatingPodcastBookId={generatingPodcastBookId}
              onExportSessionToPDF={(book) => handleExportSessionToPDF(book)}
              getActiveLearningContext={getActiveLearningContext}
              onRefreshProfile={onRefreshProfile}
            />
          </div>
          )}
        </div>
      </div>

      {/* Modals & Overlays Modular Layer */}
      <AccountModalsLayer
        selectedBookForReader={selectedBookForReader}
        setSelectedBookForReader={setSelectedBookForReader}
        onDiscussWithCherry={onDiscussWithCherry}
        isKiaraVoiceModalOpen={isKiaraVoiceModalOpen}
        setIsKiaraVoiceModalOpen={setIsKiaraVoiceModalOpen}
        kiaraVoiceInitialTopic={kiaraVoiceInitialTopic}
        setKiaraVoiceInitialTopic={setKiaraVoiceInitialTopic}
        studentName={studentName} grade={grade} board={board} subject={subject}
        lowestMetric={lowestMetric} dashboardStats={dashboardStats}
        quizAttempts={quizAttempts} pastSessions={pastSessions} snapshots={snapshots}
        isReportCardModalOpen={isReportCardModalOpen}
        setIsReportCardModalOpen={setIsReportCardModalOpen}
        selectedSnapshotForModal={selectedSnapshotForModal}
        setSelectedSnapshotForModal={setSelectedSnapshotForModal}
        handleDeleteSnapshot={handleDeleteSnapshot}
        showApiKeyModal={showApiKeyModal} setShowApiKeyModal={setShowApiKeyModal}
        setHasCustomKey={setHasCustomKey}
        showLogoutConfirm={showLogoutConfirm} setShowLogoutConfirm={setShowLogoutConfirm}
        currentUser={currentUser} onSignOut={onSignOut}
      />
    </div>
  );
};

export default StudentAccountHub;
