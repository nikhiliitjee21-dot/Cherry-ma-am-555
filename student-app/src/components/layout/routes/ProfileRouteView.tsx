/**
 * ProfileRouteView.tsx
 * Ultra-Lean Orchestrator for the "My Hub" Tab.
 * Manages Hub Command Center vs Dedicated Fresh Sub-Mode Pages.
 * Mobile-First native UI, strict < 220 LOC.
 */
import React, { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { StudentAccountHub } from "../../StudentAccountHub";
import { StudentDetailsType } from "../AppViewRouter";
import { MyHubLandingView, HubSectionMode } from "../../account/hub/MyHubLandingView";
import { useAnalyticsActiveModule } from "../../account/analyticsNav";
import { ProfileRouteTopBar } from "./ProfileRouteTopBar";
import { subscribeToNavigateToStudyPlan } from "../../../services/events/studyPlanQuizEventBus";
import { BootcampFullPageContainer } from "../../bootcamp/BootcampFullPageContainer";
import { isBootcampEligible } from "../../../types/bootcampTypes";

export interface ProfileRouteViewProps {
  setCurrentScreen: any;
  studentDetails: StudentDetailsType;
  setStudentDetails: React.Dispatch<React.SetStateAction<StudentDetailsType>>;
  pastSessions: any[];
  customBoardContent: string;
  sessionSnapshots: any[];
  topics: any[];
  activeTopicIndex: number;
  topicBoardsContent: Record<number, string>;
  sessionId: string;
  activeDocument: any;
  handleDiscussConceptWithCherry: (concept: any) => void;
  user: any;
  db: any;
  handleSignOut: () => void;
}

export const ProfileRouteView: React.FC<ProfileRouteViewProps> = ({
  setCurrentScreen,
  studentDetails,
  setStudentDetails,
  pastSessions,
  customBoardContent,
  sessionSnapshots,
  topics,
  activeTopicIndex,
  topicBoardsContent,
  sessionId,
  activeDocument,
  handleDiscussConceptWithCherry,
  user,
  db,
  handleSignOut,
}) => {
  const [viewMode, setViewMode] = useState<"hub" | HubSectionMode>("hub");
  const [activeAnalyticsModule, setAnalyticsActiveModule] = useAnalyticsActiveModule();

  useEffect(() => {
    const unsub = subscribeToNavigateToStudyPlan(() => {
      setViewMode("planner");
    });
    return () => unsub();
  }, []);

  // Route Guard: Bootcamp is strictly exclusive to Class 10 students
  useEffect(() => {
    if (viewMode === "bootcamp" && !isBootcampEligible(studentDetails?.grade)) {
      setViewMode("hub");
    }
  }, [viewMode, studentDetails?.grade]);

  const handleRefreshProfile = async () => {
    if (user) {
      try {
        const profileRef = doc(db, "studentProfiles", user.uid);
        let profileSnap;
        try {
          profileSnap = await getDoc(profileRef);
        } catch (dbErr: any) {
          console.warn("Could not load profile from Firestore on refresh (offline):", dbErr);
          const cachedProfile = localStorage.getItem(`studentProfile_${user.uid}`);
          if (cachedProfile) {
            const data = JSON.parse(cachedProfile);
            setStudentDetails({
              name: data.name || "",
              grade: data.grade || "Class 10",
              subject: data.subject || "Mathematics",
              board: data.board || "CBSE",
              mediumOfLearning: data.mediumOfLearning || "Hinglish",
            });
          }
          return;
        }

        if (profileSnap && profileSnap.exists()) {
          const data = profileSnap.data();
          const profileData = {
            name: data.name || "",
            grade: data.grade || "Class 10",
            subject: data.subject || "Mathematics",
            board: data.board || "CBSE",
            mediumOfLearning: data.mediumOfLearning || "Hinglish",
          };
          setStudentDetails(profileData);
          localStorage.setItem(`studentProfile_${user.uid}`, JSON.stringify(profileData));
        }
      } catch (e: any) {
        console.warn("Failed refreshing active settings gracefully (offline):", e.message || e);
      }
    }
  };

  const handleBackToHub = () => {
    setAnalyticsActiveModule(null);
    setViewMode("hub");
  };

  // Ensure horizontal alignment stays strictly locked to 0 on any viewMode change
  useEffect(() => {
    window.scrollTo({ left: 0 });
    if (typeof document !== "undefined") {
      document.documentElement.scrollLeft = 0;
      document.body.scrollLeft = 0;
      const frame = document.getElementById("studyverse-mobile-frame");
      if (frame) frame.scrollLeft = 0;
    }
  }, [viewMode]);

  return (
    <div className="flex-1 flex flex-col w-full max-w-full h-full min-h-0 bg-[#F6F7FB] relative overflow-x-clip overflow-y-hidden select-none">
      {/* 52px Native Single Header: Hide when in dedicated full-screen bootcamp portal */}
      {viewMode !== "bootcamp" && (
        <ProfileRouteTopBar
          viewMode={viewMode}
          studentGrade={studentDetails.grade}
          activeAnalyticsModule={activeAnalyticsModule}
          onBackToHub={handleBackToHub}
          onBackToDesk={() => setCurrentScreen("syllabus")}
          onSelectAnalyticsModule={setAnalyticsActiveModule}
        />
      )}

      {/* Main Content Area: Hub landing page vs isolated sub-page */}
      <div className="flex-1 overflow-y-auto overflow-x-clip no-scrollbar bg-[#F6F7FB] overscroll-contain relative w-full max-w-full">
        {viewMode === "hub" ? (
          <div className="p-3 xs:p-4 pb-28 sm:pb-24">
            <MyHubLandingView
              studentName={studentDetails.name}
              grade={studentDetails.grade}
              subject={studentDetails.subject}
              board={studentDetails.board}
              onSelectMode={(mode) => setViewMode(mode)}
              totalSnapshots={sessionSnapshots.length}
              totalSessions={pastSessions.length}
            />
          </div>
        ) : viewMode === "bootcamp" ? (
          <div className="w-full max-w-full h-full relative overflow-x-clip overflow-y-hidden">
            <BootcampFullPageContainer
              onClose={handleBackToHub}
              studentName={studentDetails.name}
              grade={studentDetails.grade}
              board={studentDetails.board || "CBSE"}
              onEnterClassroom={(topicTitle) => {
                if (topicTitle && handleDiscussConceptWithCherry) {
                  handleDiscussConceptWithCherry(topicTitle);
                }
                setCurrentScreen("classroom");
              }}
            />
          </div>
        ) : (
          <div className="w-full max-w-full h-full relative overflow-x-clip overflow-y-hidden">
            <StudentAccountHub
              onClose={handleBackToHub}
              studentName={studentDetails.name}
              grade={studentDetails.grade}
              subject={studentDetails.subject}
              board={studentDetails.board}
              mediumOfLearning={studentDetails.mediumOfLearning}
              totalSessionsCount={pastSessions.length}
              customBoardContent={customBoardContent}
              pastSessions={pastSessions}
              sessionSnapshots={sessionSnapshots}
              topics={topics}
              activeTopicIndex={activeTopicIndex}
              topicBoardsContent={topicBoardsContent}
              sessionId={sessionId}
              activeDocument={activeDocument}
              onDiscussWithCherry={(details: any) =>
                handleDiscussConceptWithCherry(
                  typeof details === "string" ? details : details?.topic || details?.conceptTested || ""
                )
              }
              onEnterClassroom={() => setCurrentScreen("classroom")}
              onRefreshProfile={handleRefreshProfile}
              onSignOut={handleSignOut}
              initialTab={viewMode}
              hideTopNavbar={true}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileRouteView;
