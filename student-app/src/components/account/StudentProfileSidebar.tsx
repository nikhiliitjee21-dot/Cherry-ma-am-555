import React from "react";
import { ProfileIdentityCard } from "./sidebar/ProfileIdentityCard";
import { AcademicProgressCard } from "./sidebar/AcademicProgressCard";
import { ProfileQuickActionCards } from "./sidebar/ProfileQuickActionCards";

export interface StudentProfileSidebarProps {
  activeMobileSubTab: string;
  editingProfile: boolean;
  setEditingProfile: (val: boolean) => void;
  editName: string;
  setEditName: (name: string) => void;
  editGrade: any;
  setEditGrade: (grade: any) => void;
  editBoard: string;
  setEditBoard: (board: string) => void;
  editMediumOfLearning: string;
  setEditMediumOfLearning: (medium: string) => void;
  savingProfile: boolean;
  handleUpdateProfile: (e: React.FormEvent) => void;
  studentName: string;
  grade: any;
  board: string;
  mediumOfLearning: string;
  currentUser: any;
  totalSessionsCount: number;
  allSnapshotsCount: number;
  hasCustomKey: boolean;
  keyCount: number;
  onOpenReferral: () => void;
  onOpenKiaraChat: () => void;
  onOpenKiaraVoice: () => void;
  onOpenApiKeyModal: () => void;
  onSignOut?: () => void;
  onOpenLogoutConfirm: () => void;
  hideTopNavbar?: boolean;
}

export const StudentProfileSidebar: React.FC<StudentProfileSidebarProps> = ({
  activeMobileSubTab,
  editingProfile,
  setEditingProfile,
  editName,
  setEditName,
  editGrade,
  setEditGrade,
  editBoard,
  setEditBoard,
  editMediumOfLearning,
  setEditMediumOfLearning,
  savingProfile,
  handleUpdateProfile,
  studentName,
  grade,
  board,
  mediumOfLearning,
  currentUser,
  totalSessionsCount,
  allSnapshotsCount,
  hasCustomKey,
  keyCount,
  onOpenReferral,
  onOpenKiaraChat,
  onOpenKiaraVoice,
  onOpenApiKeyModal,
  onSignOut,
  onOpenLogoutConfirm,
  hideTopNavbar = false,
}) => {
  const isFullWidthStandalone = hideTopNavbar && activeMobileSubTab === "profile";

  return (
    <div
      className={
        isFullWidthStandalone
          ? "w-full max-w-xl mx-auto p-3.5 sm:p-5 pb-36 sm:pb-10 flex flex-col justify-between overflow-y-auto select-none overscroll-contain flex-1 min-h-0"
          : `${
              activeMobileSubTab === "profile" ? "flex flex-1 min-h-0" : "hidden md:flex"
            } w-full md:w-80 bg-[#F6F7FB] border-r border-slate-200/80 p-3.5 sm:p-4 pb-36 sm:pb-8 flex-col justify-between overflow-y-auto md:shrink-0 select-none overscroll-contain`
      }
    >
      <div className="space-y-3.5 max-w-md mx-auto w-full">
        {/* Profile Details section - Modern Student Identity Hero Card */}
        <ProfileIdentityCard
          editingProfile={editingProfile}
          setEditingProfile={setEditingProfile}
          editName={editName}
          setEditName={setEditName}
          editGrade={editGrade}
          setEditGrade={setEditGrade}
          editBoard={editBoard}
          setEditBoard={setEditBoard}
          editMediumOfLearning={editMediumOfLearning}
          setEditMediumOfLearning={setEditMediumOfLearning}
          savingProfile={savingProfile}
          handleUpdateProfile={handleUpdateProfile}
          studentName={studentName}
          grade={grade}
          board={board}
          mediumOfLearning={mediumOfLearning}
          currentUser={currentUser}
        />

        {/* Milestones & Progress scorecard */}
        <div className="space-y-3 pt-1">
          <AcademicProgressCard
            totalSessionsCount={totalSessionsCount}
            allSnapshotsCount={allSnapshotsCount}
          />

          {/* Quick Action Cards: Refer & Earn, Kiara AI, BYOK Key, Logout */}
          <ProfileQuickActionCards
            hasCustomKey={hasCustomKey}
            keyCount={keyCount}
            currentUser={currentUser}
            onOpenReferral={onOpenReferral}
            onOpenKiaraChat={onOpenKiaraChat}
            onOpenKiaraVoice={onOpenKiaraVoice}
            onOpenApiKeyModal={onOpenApiKeyModal}
            onSignOut={onSignOut}
            onOpenLogoutConfirm={onOpenLogoutConfirm}
          />
        </div>
      </div>

      <div className="text-[11px] text-slate-500 font-sans text-left pt-3 border-t border-slate-200/80 mt-3 leading-relaxed max-w-md mx-auto w-full">
        * Classroom Handbooks are automatically formatted into optimized multi-page books using integrated LaTeX formulas.
      </div>
    </div>
  );
};
