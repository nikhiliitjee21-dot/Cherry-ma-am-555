import React, { FormEvent } from "react";
import { AnimatePresence } from "motion/react";
import { StudentAccountHub } from "../StudentAccountHub";
import { StudentOnboardingForm } from "../StudentOnboardingForm";
import { StudentLoginModal } from "./StudentLoginModal";

export interface AccountAndAuthModalsProps {
  // Student Account Hub
  showStudentAccountHub?: boolean;
  onCloseStudentAccountHub?: () => void;
  studentName?: string;
  studentGrade?: string;
  studentSubject?: string;
  studentBoard?: string;
  mediumOfLearning?: string;
  totalSessionsCount?: number;
  customBoardContent?: string;
  pastSessions?: any[];
  sessionSnapshots?: any[];
  topics?: string[];
  activeTopicIndex?: number;
  topicBoardsContent?: Record<number, string>;
  sessionId?: string | null;
  activeDocument?: any;
  onDiscussWithCherry?: (details: any) => void;
  onEnterClassroomFromHub?: () => void;
  onRefreshProfile?: () => Promise<void>;
  onSignOut?: () => void;

  // Student Onboarding
  showOnboarding?: boolean;
  onOnboardingSubmit?: (details: any) => Promise<void>;

  // Student Login Modal
  showLoginModal?: boolean;
  onCloseLoginModal?: () => void;
  onGoogleSignIn?: () => Promise<void>;
  onStudentNameChange?: (name: string) => void;
  onStudentGradeChange?: (grade: string) => void;
  onGuestSubmit?: (e: FormEvent) => void;
  onMobileLoginSuccess?: (studentUser: any, profileData: any, subscription: any) => void;
  addToast?: (message: string, type: "info" | "success" | "error") => void;
}

export const AccountAndAuthModals: React.FC<AccountAndAuthModalsProps> = ({
  showStudentAccountHub = false,
  onCloseStudentAccountHub = () => {},
  studentName = "Student",
  studentGrade,
  studentSubject,
  studentBoard = "CBSE",
  mediumOfLearning,
  totalSessionsCount = 0,
  customBoardContent,
  pastSessions = [],
  sessionSnapshots = [],
  topics = [],
  activeTopicIndex = 0,
  topicBoardsContent = {},
  sessionId = null,
  activeDocument = null,
  onDiscussWithCherry = () => {},
  onEnterClassroomFromHub = () => {},
  onRefreshProfile = async () => {},
  onSignOut = () => {},
  showOnboarding = false,
  onOnboardingSubmit = async () => {},
  showLoginModal = false,
  onCloseLoginModal = () => {},
  onGoogleSignIn = async () => {},
  onStudentNameChange = () => {},
  onStudentGradeChange = () => {},
  onGuestSubmit = () => {},
  onMobileLoginSuccess = () => {},
  addToast = () => {},
}) => {
  return (
    <>
      {/* STUDENT ACCOUNT HUB OVERLAY */}
      <AnimatePresence>
        {showStudentAccountHub && (
          <StudentAccountHub
            key="modal-student-account-hub"
            onClose={onCloseStudentAccountHub}
            studentName={studentName}
            grade={studentGrade}
            subject={studentSubject}
            board={studentBoard}
            mediumOfLearning={mediumOfLearning}
            totalSessionsCount={totalSessionsCount}
            customBoardContent={customBoardContent}
            pastSessions={pastSessions}
            sessionSnapshots={sessionSnapshots}
            topics={topics}
            activeTopicIndex={activeTopicIndex}
            topicBoardsContent={topicBoardsContent}
            sessionId={sessionId}
            activeDocument={activeDocument}
            onDiscussWithCherry={onDiscussWithCherry}
            onEnterClassroom={onEnterClassroomFromHub}
            onRefreshProfile={onRefreshProfile}
            onSignOut={onSignOut}
            initialTab="profile"
          />
        )}
      </AnimatePresence>

      {/* STUDENT ONBOARDING OVERLAY */}
      <AnimatePresence>
        {showOnboarding && (
          <StudentOnboardingForm
            key="modal-student-onboarding"
            initialName={studentName}
            onSubmit={onOnboardingSubmit}
          />
        )}
      </AnimatePresence>

      {/* STUDENT LOGIN MODAL */}
      <StudentLoginModal
        isOpen={showLoginModal}
        onClose={onCloseLoginModal}
        onGoogleSignIn={onGoogleSignIn}
        studentName={studentName}
        studentGrade={studentGrade}
        onStudentNameChange={onStudentNameChange}
        onStudentGradeChange={onStudentGradeChange}
        onGuestSubmit={onGuestSubmit}
        onMobileLoginSuccess={onMobileLoginSuccess}
        addToast={addToast}
      />
    </>
  );
};
