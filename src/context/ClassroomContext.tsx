import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import { ThemeType, THEME_CONFIGS } from "../types";
import { smartMergeWhiteboardNotes } from "../utils/boardFilter";
import { splitDocumentIntoTopics } from "./classroomTopicSplitter";
import {
  persistActiveDocumentToCache,
  loadInitialCachedSnapshots,
  persistBoardSnapshotsToCache,
} from "./classroomStorageHelper";
import {
  fetchActiveDocumentWithRetry,
  syncActiveDocumentToServer,
} from "./classroomSyncHelper";

export interface ActiveDocumentData {
  filename: string;
  mimeType: string;
  markdown: string;
  mode?: string;
  detectedSubject?: string;
}

export interface ClassroomContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  handleThemeChange: (newTheme: ThemeType) => void;
  activeDocument: ActiveDocumentData | null;
  setActiveDocument: React.Dispatch<React.SetStateAction<ActiveDocumentData | null>>;
  activeTopicIndex: number;
  setActiveTopicIndex: React.Dispatch<React.SetStateAction<number>>;
  customBoardContent: string;
  setCustomBoardContent: React.Dispatch<React.SetStateAction<string>>;
  topicBoardsContent: Record<number, string>;
  setTopicBoardsContent: React.Dispatch<React.SetStateAction<Record<number, string>>>;
  topics: string[];
  sessionSnapshots: any[];
  setSessionSnapshots: React.Dispatch<React.SetStateAction<any[]>>;
  uploadMode: "guide" | "explain" | "mistake" | "homework" | "doubt" | "socratic" | "cheatsheet" | "pyq" | "podcast";
  setUploadMode: (mode: "guide" | "explain" | "mistake" | "homework" | "doubt" | "socratic" | "cheatsheet" | "pyq" | "podcast") => void;
  isUploading: boolean;
  setIsUploading: (val: boolean) => void;
  uploadedButWaitingWakeup: boolean;
  setUploadedButWaitingWakeup: (val: boolean) => void;
  choreographyStyle: "write_then_read" | "simultaneous_chalk_and_talk";
  setChoreographyStyle: (style: "write_then_read" | "simultaneous_chalk_and_talk") => void;
  updateWhiteboardWithSmartMerge: (
    content: string,
    append?: boolean,
    activePhase?: string,
    style?: "write_then_read" | "simultaneous_chalk_and_talk"
  ) => void;
  resetClassroom: () => void;
}

const ClassroomContext = createContext<ClassroomContextType | undefined>(undefined);

export interface ClassroomProviderProps {
  children: React.ReactNode;
  addToast?: (message: string, type?: "info" | "success" | "error" | "warning") => void;
  studentSubject?: string;
  onSubjectDetected?: (subject: string) => void;
}

export const ClassroomProvider: React.FC<ClassroomProviderProps> = ({
  children,
  addToast,
  onSubjectDetected,
}) => {
  const [theme, setTheme] = useState<ThemeType>(() => {
    try {
      const saved = localStorage.getItem("preferred_classroom_theme");
      if (saved === "notebook" || saved === "emerald") {
        return saved;
      }
    } catch (_) {}
    return "emerald";
  });

  const [activeDocument, setActiveDocument] = useState<ActiveDocumentData | null>(() => {
    try {
      const cached = localStorage.getItem("cherry_active_doc");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.mode === "discuss_concept" || parsed?.filename?.toLowerCase().includes("quadratic")) {
          localStorage.removeItem("cherry_active_doc");
          return null;
        }
        return parsed;
      }
      return null;
    } catch (_) {
      return null;
    }
  });

  const [activeTopicIndex, setActiveTopicIndex] = useState(0);
  const [customBoardContent, setCustomBoardContent] = useState("");
  const [topicBoardsContent, setTopicBoardsContent] = useState<Record<number, string>>({});
  const [uploadMode, setUploadMode] = useState<
    "guide" | "explain" | "mistake" | "homework" | "doubt" | "socratic" | "cheatsheet" | "pyq" | "podcast"
  >("explain");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedButWaitingWakeup, setUploadedButWaitingWakeup] = useState(false);
  const [choreographyStyle, setChoreographyStyle] = useState<"write_then_read" | "simultaneous_chalk_and_talk">("write_then_read");

  const [sessionSnapshots, setSessionSnapshots] = useState<any[]>(() => {
    try {
      const cached =
        localStorage.getItem("snapshots_local_guest_student") ||
        localStorage.getItem("snapshots_guest") ||
        localStorage.getItem("all_board_snapshots");
      return cached ? JSON.parse(cached) : [];
    } catch (_) {
      return [];
    }
  });

  // Theme change handler with toast feedback
  const handleThemeChange = useCallback(
    (newTheme?: ThemeType) => {
      const appliedTheme: ThemeType = newTheme === "notebook" ? "notebook" : "emerald";
      setTheme(appliedTheme);
      try {
        localStorage.setItem("preferred_classroom_theme", appliedTheme);
      } catch (_) {}
      if (addToast) {
        const label = appliedTheme === "notebook" ? "Ruled Notebook Paper 📝" : "Socratic Emerald Chalkboard 🌿";
        addToast(`Board theme: ${label}`, "success");
      }
    },
    [addToast]
  );

  // Parse document markdown into separate pedagogical topics
  const topics = useMemo<string[]>(() => {
    return splitDocumentIntoTopics(activeDocument?.markdown || "", activeDocument?.mode);
  }, [activeDocument]);

  // Hydrate snapshots from IndexedDB if not found in local memory
  useEffect(() => {
    let active = true;
    if (!sessionSnapshots || sessionSnapshots.length === 0) {
      loadInitialCachedSnapshots("local_guest_student").then((snaps) => {
        if (active && snaps && snaps.length > 0) {
          setSessionSnapshots(snaps);
        }
      });
    }
    return () => {
      active = false;
    };
  }, []);

  // Initial sync of active syllabus document from API with resilience and offline IndexedDB fallback
  useEffect(() => {
    let active = true;
    fetchActiveDocumentWithRetry(
      { setActiveDocument, setActiveTopicIndex, onSubjectDetected },
      () => active
    );
    return () => {
      active = false;
    };
  }, [onSubjectDetected]);

  // Sync active document persistence to server & local storage / IndexedDB
  useEffect(() => {
    persistActiveDocumentToCache(activeDocument);
    syncActiveDocumentToServer(activeDocument);
  }, [activeDocument]);

  // Sync snapshots to IndexedDB cache
  useEffect(() => {
    if (sessionSnapshots && sessionSnapshots.length > 0) {
      persistBoardSnapshotsToCache("local_guest_student", sessionSnapshots);
    }
  }, [sessionSnapshots]);

  // Smart merge handler for live chalk whiteboard updates from AI voice bot
  const updateWhiteboardWithSmartMerge = useCallback(
    (
      content: string,
      append: boolean = false,
      activePhase?: string,
      style?: "write_then_read" | "simultaneous_chalk_and_talk"
    ) => {
      if (style) {
        setChoreographyStyle(style);
      } else if (activePhase === "example" || /step|numerical|calculate/i.test(content)) {
        setChoreographyStyle("simultaneous_chalk_and_talk");
      } else {
        setChoreographyStyle("write_then_read");
      }
      setCustomBoardContent((prev) => {
        const merged = smartMergeWhiteboardNotes(prev, content, append, activePhase);
        setTopicBoardsContent((tb) => ({
          ...tb,
          [activeTopicIndex]: merged,
        }));
        return merged;
      });
    },
    [activeTopicIndex]
  );

  const resetClassroom = useCallback(() => {
    setActiveDocument(null);
    setCustomBoardContent("");
    setTopicBoardsContent({});
    setActiveTopicIndex(0);
    setChoreographyStyle("write_then_read");
    persistActiveDocumentToCache(null);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      handleThemeChange,
      activeDocument,
      setActiveDocument,
      activeTopicIndex,
      setActiveTopicIndex,
      customBoardContent,
      setCustomBoardContent,
      topicBoardsContent,
      setTopicBoardsContent,
      topics,
      sessionSnapshots,
      setSessionSnapshots,
      uploadMode,
      setUploadMode,
      isUploading,
      setIsUploading,
      uploadedButWaitingWakeup,
      setUploadedButWaitingWakeup,
      choreographyStyle,
      setChoreographyStyle,
      updateWhiteboardWithSmartMerge,
      resetClassroom,
    }),
    [
      theme,
      handleThemeChange,
      activeDocument,
      activeTopicIndex,
      customBoardContent,
      topicBoardsContent,
      topics,
      sessionSnapshots,
      uploadMode,
      isUploading,
      uploadedButWaitingWakeup,
      choreographyStyle,
      updateWhiteboardWithSmartMerge,
      resetClassroom,
    ]
  );

  return <ClassroomContext.Provider value={value}>{children}</ClassroomContext.Provider>;
};

export const useClassroom = () => {
  const context = useContext(ClassroomContext);
  if (!context) {
    throw new Error("useClassroom must be used within a ClassroomProvider");
  }
  return context;
};
