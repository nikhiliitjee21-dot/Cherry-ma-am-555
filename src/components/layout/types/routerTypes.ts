import React from "react";
import { AudioPodcastData } from "../../../types";

export interface StudentDetailsType {
  name: string;
  grade: string;
  subject: string;
  board?: string;
  mediumOfLearning?: string;
}

export interface AppViewRouterProps {
  currentScreen: any;
  setCurrentScreen: any;
  showStudentAccountHub: boolean;
  setShowStudentAccountHub: (val: boolean) => void;

  // Home Screen props
  showBrandSplash: boolean;
  setShowBrandSplash: (val: boolean) => void;
  showIntroWalkthrough: boolean;
  setShowIntroWalkthrough: (val: boolean) => void;
  showEnrollmentScreen: boolean;
  setShowEnrollmentScreen: (val: boolean) => void;
  studentDetails: StudentDetailsType;
  setStudentDetails: React.Dispatch<React.SetStateAction<StudentDetailsType>>;
  user: any;
  setUser: (user: any) => void;
  subscriptionState: any;
  setSubscriptionState: (val: any) => void;
  addToast: (msg: string, type: "info" | "success" | "error") => void;
  setIsAdmin: (val: boolean) => void;
  setAdminViewMode: any;
  setShowOnboarding: (val: boolean) => void;
  setShowLoginModal: (val: boolean) => void;
  setShowPwaInstallModal: (val: boolean) => void;
  handleSignOut: () => void;
  handleGoogleSignIn?: () => Promise<void>;
  db: any;
  auth: any;
  triggerCelebrationConfetti: () => void;

  // Syllabus Screen props
  activeDocument: any;
  setActiveDocument: (doc: any) => void;
  uploadMode: any;
  setUploadMode: (mode: any) => void;
  youtubeUrl: string;
  setYoutubeUrl: (url: string) => void;
  isYoutubeLoading: boolean;
  setIsYoutubeLoading: (loading: boolean) => void;
  isUploading: boolean;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement> | any) => Promise<void>;
  setSessionId: (id: string) => void;
  setDialogueHistory: (history: any) => void;
  setCustomBoardContent: (content: any) => void;
  setTopicBoardsContent: (content: any) => void;
  pastSessions: any[];
  setPastSessions: (sessions: any) => void;
  loadPastSessions: (uid: string) => void;
  disconnect: () => void;
  setUploadedButWaitingWakeup: (val: boolean) => void;
  setActiveTopicIndex: (index: number) => void;
  extractYoutubeId: (url: string) => string | null;
  handleLoadPastSession: (session: any) => void;
  onOpenAudioPodcast: (podcast: AudioPodcastData) => void;
  onOpenInfographic?: (topic: string, rawText?: string, options?: any) => void;
  showMobileYtPlayer?: boolean;
  setShowMobileYtPlayer?: (val: boolean) => void;

  // Classroom Slot
  classroomSlot: React.ReactNode;

  // Quiz Arena props
  state: any;
  injectPromptText: (text: string) => void;
  topics: any[];
  activeTopicIndex: number;
  customBoardContent: string;
  topicBoardsContent: Record<number, string>;
  sessionId: string;

  // Virtual Lab props
  handleExplainExperimentOnWhiteboard: (topicTitle: string, experimentDetails?: any) => void;

  // Student Profile props
  sessionSnapshots: any[];
  handleDiscussConceptWithCherry: (concept: any) => void;
}
