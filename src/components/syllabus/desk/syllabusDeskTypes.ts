import React from "react";
import { AudioPodcastData } from "../../../types";

export interface StudentDetailsSummary {
  name: string;
  grade: string;
  subject: string;
  board?: string;
  mediumOfLearning?: string;
}

export type LearningUploadMode =
  | "guide"
  | "explain"
  | "mistake"
  | "homework"
  | "doubt"
  | "socratic"
  | "cheatsheet"
  | "pyq"
  | "podcast"
  | "magicstudio";

export interface SyllabusDeskModernProps {
  studentDetails: StudentDetailsSummary;
  setStudentDetails: React.Dispatch<React.SetStateAction<any>>;
  activeDocument?: any;
  setActiveDocument?: React.Dispatch<React.SetStateAction<any>>;
  uploadMode?: LearningUploadMode;
  setUploadMode?: (mode: LearningUploadMode) => void;
  youtubeUrl?: string;
  setYoutubeUrl?: (url: string) => void;
  isYoutubeLoading?: boolean;
  setIsYoutubeLoading?: (loading: boolean) => void;
  isUploading?: boolean;
  handleFileUpload?: (file: File) => void;
  setCurrentScreen?: (screen: "home" | "syllabus" | "classroom" | "quiz" | "lab" | "profile") => void;
  setShowStudentAccountHub?: (show: boolean) => void;
  addToast?: (msg: string, type?: "success" | "error" | "info") => void;
  auth?: any;
  db?: any;
  user?: any;
  setUser?: React.Dispatch<React.SetStateAction<any>>;
  setSessionId?: React.Dispatch<React.SetStateAction<any>>;
  setDialogueHistory?: React.Dispatch<React.SetStateAction<any>>;
  setCustomBoardContent?: React.Dispatch<React.SetStateAction<any>>;
  setTopicBoardsContent?: React.Dispatch<React.SetStateAction<any>>;
  setPastSessions?: React.Dispatch<React.SetStateAction<any>>;
  loadPastSessions?: (uid: string) => void;
  disconnect?: () => void;
  setUploadedButWaitingWakeup?: React.Dispatch<React.SetStateAction<any>>;
  setActiveTopicIndex?: React.Dispatch<React.SetStateAction<any>>;
  extractYoutubeId?: (url: string) => string | null;
  pastSessions?: any[];
  handleLoadPastSession?: (sess: any) => void;
  onOpenAudioPodcast?: (podcast: AudioPodcastData) => void;
  onOpenInfographic?: (topic: string, rawText?: string, options?: any) => void;
  [key: string]: any;
}

export interface SubjectChapterItem {
  name: string;
  highYield?: boolean;
  pyqCount?: number;
}
