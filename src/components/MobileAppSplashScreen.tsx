import React, { useState, useEffect } from "react";
import {
  HIGHLIGHT_CAROUSEL,
  MobileSplashHeader,
  MobileSplashHeroStage,
  MobileSplashFooter,
} from "./mobileSplash";

export interface MobileAppSplashScreenProps {
  user: any;
  studentDetails: {
    name: string;
    grade: string;
    subject: string;
    board?: string;
    mediumOfLearning?: string;
  };
  onStartLearning: (selectedGrade?: string, selectedSubject?: string) => void;
  onOpenLogin: () => void;
  onOpenProfile: () => void;
  onOpenClassroom: () => void;
  onOpenLab: () => void;
  onOpenQuiz: () => void;
  onInstallPwa: () => void;
  onSignOut: () => void;
}

export const MobileAppSplashScreen: React.FC<MobileAppSplashScreenProps> = ({
  user,
  studentDetails,
  onStartLearning,
  onOpenLogin,
  onOpenProfile,
  onOpenClassroom,
  onOpenLab,
  onInstallPwa,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedGrade, setSelectedGrade] = useState(studentDetails.grade || "Class 10");
  const [selectedSubject] = useState(studentDetails.subject || "Mathematics");
  const [isHovered, setIsHovered] = useState(false);

  // Auto-advance carousel every 4.5 seconds unless user is interacting
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HIGHLIGHT_CAROUSEL.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered]);

  const currentHighlight = HIGHLIGHT_CAROUSEL[activeSlide];

  return (
    <div
      id="mobile-splash-screen"
      className="w-full min-h-full flex-1 bg-[#F6F7FB] text-[#1E293B] flex flex-col justify-between relative overflow-hidden select-none"
    >
      {/* Main Container - strictly constrained for Native Mobile Ergonomics */}
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-between px-4 pt-3.5 pb-5 z-10 relative">
        {/* TOP NATIVE APP BAR */}
        <MobileSplashHeader
          user={user}
          studentName={studentDetails.name}
          onInstallPwa={onInstallPwa}
          onOpenProfile={onOpenProfile}
          onOpenLogin={onOpenLogin}
        />

        {/* HERO INTERACTIVE SHOWCASE (Centered Mobile Stage) */}
        <MobileSplashHeroStage
          currentHighlight={currentHighlight}
          activeSlide={activeSlide}
          setActiveSlide={setActiveSlide}
          selectedGrade={selectedGrade}
          setSelectedGrade={setSelectedGrade}
          setIsHovered={setIsHovered}
        />

        {/* BOTTOM ERGONOMIC THUMB-ACTION DECK */}
        <MobileSplashFooter
          selectedGrade={selectedGrade}
          selectedSubject={selectedSubject}
          onStartLearning={onStartLearning}
          onOpenClassroom={onOpenClassroom}
          onOpenLab={onOpenLab}
        />
      </div>
    </div>
  );
};
