import React from "react";
import { RefreshCw } from "lucide-react";
import { AppHeader } from "../AppHeader";
import { ClassroomBoard } from "../ClassroomBoard";
import { YouTubeSourceVideoModal } from "../classroom/YouTubeSourceVideoModal";
import { THEME_CONFIGS as DEFAULT_THEME_CONFIGS, ThemeType } from "../../types";
import { usePYQReports } from "../../hooks/usePYQReports";
import { ClassroomPYQReportsBar } from "../classroom/ClassroomPYQReportsBar";

export interface ClassroomScreenProps {
  isFullScreenBoard: boolean;
  setIsFullScreenBoard: (val: boolean) => void;
  currentScreen?: string;
  studentSubject?: string;
  studentGrade?: string;
  studentMedium?: string;
  state: any;
  handlePowerToggle: () => void;
  isPaused: boolean;
  togglePauseTeaching: () => void;
  t: any;
  theme: ThemeType;
  handleThemeChange: (theme: ThemeType) => void;
  THEME_CONFIGS?: typeof DEFAULT_THEME_CONFIGS;
  speechSpeed: number;
  setSpeechSpeed: (speed: number) => void;
  activeColors: any;
  activeDocument?: any;
  showMobileYtPlayer?: boolean;
  setShowMobileYtPlayer?: (val: boolean) => void;
  addToast?: (msg: string, type: "info" | "success" | "error" | "warning") => void;

  uploadedButWaitingWakeup?: boolean;
  latestSpeechText?: string;
  setDialogueHistory?: React.Dispatch<React.SetStateAction<any[]>>;
  setCustomBoardContent?: (content: string) => void;
  setTopicBoardsContent?: React.Dispatch<React.SetStateAction<Record<number, string>>>;
  handleSelectPrompt?: (prompt: string) => void;
  studentAskedForWritingOrDrawing?: boolean;
  cherryVolume?: number;
  handleOpenSyllabus?: () => void;
  teachingPhase?: any;
  choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk";
  customBoardContent?: string;
  handleManualSaveSnapshot?: () => void;
  topics?: any[];
  activeTopicIndex?: number;
  topicBoardsContent?: Record<number, string>;
  handleSyncBoardContent?: (topicIdx: number, content: string) => void;
  pauseTeaching?: () => void;
  resumeTeaching?: () => void;
  showCaptions?: boolean;
  cherryTranscript?: { text: string; finished: boolean };
  dialogueHistory?: Array<{ id: string; sender: "user" | "cherry"; text: string }>;
  injectPromptText?: (text: string) => void;
  setCurrentScreen?: (screen: any) => void;
  [key: string]: any;
}

export const ClassroomScreen: React.FC<ClassroomScreenProps> = ({
  isFullScreenBoard,
  setIsFullScreenBoard,
  currentScreen = "classroom",
  studentSubject = "",
  studentGrade = "",
  studentMedium = "",
  state,
  handlePowerToggle,
  handleEndAndArchiveSession,
  isPaused,
  togglePauseTeaching,
  t,
  theme,
  handleThemeChange,
  THEME_CONFIGS: customThemeConfigs,
  speechSpeed,
  setSpeechSpeed,
  activeColors,
  activeDocument,
  showMobileYtPlayer = false,
  setShowMobileYtPlayer = (_val?: boolean) => {},
  youtubeUrl = "",
  extractYoutubeId,
  addToast = () => {},
  uploadedButWaitingWakeup = false,
  latestSpeechText = "",
  setDialogueHistory = (_val?: any) => {},
  setCustomBoardContent = (_val?: string) => {},
  setTopicBoardsContent = (_val?: any) => {},
  handleSelectPrompt = () => {},
  studentAskedForWritingOrDrawing = false,
  cherryVolume = 0, userVolume = 0,
  handleOpenSyllabus = () => {},
  teachingPhase,
  choreographyStyle = "write_then_read",
  onToggleChoreographyStyle,
  getAudioClock,
  customBoardContent = "",
  handleManualSaveSnapshot = () => {},
  topics = [],
  activeTopicIndex = 0,
  topicBoardsContent = {},
  handleSyncBoardContent = () => {},
  pauseTeaching = () => {},
  resumeTeaching = () => {},
  showCaptions = true,
  cherryTranscript,
  dialogueHistory = [],
  injectPromptText = () => {},
  handlePrevTopic,
  handleNextTopic,
  studentName = "Scholar",
  studentBoard = "CBSE",
  setCurrentScreen,
}) => {
  const THEME_CONFIGS = customThemeConfigs || DEFAULT_THEME_CONFIGS;

  const handleReturnToDesk = React.useCallback(() => {
    if (typeof setCurrentScreen === "function") {
      setCurrentScreen("syllabus");
    } else if (typeof handleOpenSyllabus === "function") {
      handleOpenSyllabus();
    }
  }, [setCurrentScreen, handleOpenSyllabus]);

  const currentVideoId = activeDocument?.mimeType === "video/youtube"
    ? ((activeDocument as any)?.videoId ||
       activeDocument?.filename?.match(/\(ID:\s*([a-zA-Z0-9_-]{11})\)/)?.[1] ||
       (extractYoutubeId ? extractYoutubeId(youtubeUrl || activeDocument?.filename || "") : null))
    : null;

  const handleToggleYtPlayer = (val: boolean) => {
    if (val && state === "speaking" && pauseTeaching) {
      pauseTeaching();
    }
    setShowMobileYtPlayer(val);
  };

  const isPYQMode = activeDocument?.mode === "pyq";
  const pyqStudent = {
    name: studentName,
    grade: studentGrade || "Class 10",
    subject: studentSubject || activeDocument?.detectedSubject || "Science",
    board: studentBoard,
  };
  const pyq = usePYQReports({
    studentDetails: pyqStudent,
    activeDocument,
  });

  return (
    <div
      id="live-classroom-container"
      className="flex-1 flex flex-col justify-between w-full h-full min-h-0 overflow-hidden relative bg-[#F6F7FB]"
    >
      {/* Subtle Mobile Top HUD - Sleek, Clean, Modern Light Header Bar (Uniform 52px Native Header) */}
      <AppHeader
        isFullScreenBoard={isFullScreenBoard}
        setIsFullScreenBoard={setIsFullScreenBoard}
        currentScreen={currentScreen}
        studentSubject={studentSubject}
        studentGrade={studentGrade}
        state={state}
        handlePowerToggle={handlePowerToggle}
        onEndSession={handleEndAndArchiveSession || handlePowerToggle}
        isPaused={isPaused}
        togglePauseTeaching={togglePauseTeaching}
        t={t}
        theme={theme}
        handleThemeChange={handleThemeChange}
        THEME_CONFIGS={THEME_CONFIGS}
        speechSpeed={speechSpeed}
        setSpeechSpeed={setSpeechSpeed}
        activeColors={activeColors}
        activeDocument={activeDocument}
        showMobileYtPlayer={showMobileYtPlayer}
        setShowMobileYtPlayer={handleToggleYtPlayer}
        addToast={addToast}
      />

      {/* Core Interactive Blackboard Slate Section (Clean pure blackboard, zero video banner clutter) */}
      <div className="flex-1 flex flex-col relative min-h-0 w-full overflow-hidden">
        {isPYQMode && (
          <ClassroomPYQReportsBar
            pyq={pyq}
            studentDetails={pyqStudent}
            uploadedPYQName={activeDocument?.filename || ""}
            addToast={addToast}
            isLightBg={theme === "light"}
          />
        )}

        {/* WHITE BOARD: Spans entire layout width & height, floats inside a nice padded card on desktop */}
        <div
          className={`w-full flex-1 md:aspect-auto md:flex-1 shrink-0 landscape:aspect-auto landscape:flex-1 landscape:h-full flex flex-col relative min-h-0 bg-[#f8fafc] transition-all duration-300 ${
            isFullScreenBoard ? "p-0" : "p-3 md:p-6"
          }`}
        >
          {uploadedButWaitingWakeup ? (
            <ClassroomBoard
              latestSpeech=""
              state={state}
              primaryColor={activeColors.primary}
              accentColor={activeColors.accent}
              onClearBoard={() => {
                setDialogueHistory([]);
                setCustomBoardContent("");
                setTopicBoardsContent({});
              }}
              onSelectPrompt={handleSelectPrompt}
              overrideBlank={true}
              activeDocumentText={activeDocument?.markdown || ""}
              hasActiveDocument={!!activeDocument}
              studentAskedForWritingOrDrawing={studentAskedForWritingOrDrawing}
              isFullScreen={isFullScreenBoard}
              onToggleFullScreen={() => setIsFullScreenBoard(!isFullScreenBoard)}
              cherryVolume={cherryVolume} userVolume={userVolume}
              onOpenSyllabus={handleReturnToDesk}
              onWakeUp={handlePowerToggle}
              teachingPhase={teachingPhase}
              customBoardContent={customBoardContent}
              onSaveSnapshot={handleManualSaveSnapshot}
              topics={topics}
              activeTopicIndex={activeTopicIndex}
              topicBoardsContent={topicBoardsContent}
              onSyncBoardContent={handleSyncBoardContent}
              detectedSubject={activeDocument?.detectedSubject}
              isPaused={isPaused}
              onTogglePause={togglePauseTeaching}
              pauseTeaching={pauseTeaching}
              resumeTeaching={resumeTeaching}
              speechSpeed={speechSpeed}
              mediumOfLearning={studentMedium}
              isOpenBoard={activeDocument?.mode === "open_board"}
              activeDocumentMode={activeDocument?.mode}
              onOpenPYQReports={pyq.openHub}
              onPrevTopic={handlePrevTopic}
              onNextTopic={handleNextTopic}
              isNotebook={activeColors.isNotebook}
              choreographyStyle={choreographyStyle}
              onToggleChoreographyStyle={onToggleChoreographyStyle}
              getAudioClock={getAudioClock}
            />
          ) : state === "connecting" && dialogueHistory.length === 0 && !customBoardContent && (!topics || topics.length === 0) && !activeDocument ? (
            <div className={`flex-1 flex flex-col items-center justify-center text-center p-6 space-y-2 m-1.5 rounded-lg min-h-[220px] ${
              activeColors.isNotebook
                ? "bg-[#FDFBF7] notebook-paper-board border border-amber-900/10 text-blue-950"
                : "bg-[#0c201a] blackboard-chalk socratic-emerald-canvas"
            }`}>
              <RefreshCw className={`w-6 h-6 animate-spin ${activeColors.isNotebook ? "text-[#1e3a8a]" : "text-amber-500"}`} />
              <p className={`text-[10px] font-mono tracking-widest uppercase ${activeColors.isNotebook ? "text-slate-600" : "text-zinc-400"}`}>
                {activeColors.isNotebook ? "Preparing Notebook pages..." : "Preparing Blackboard slides..."}
              </p>
            </div>
          ) : (
            <ClassroomBoard
              latestSpeech={latestSpeechText}
              state={state}
              primaryColor={activeColors.primary}
              accentColor={activeColors.accent}
              isNotebook={activeColors.isNotebook}
              onClearBoard={() => {
                setDialogueHistory([]);
                setCustomBoardContent("");
                setTopicBoardsContent({});
              }}
              onSelectPrompt={handleSelectPrompt}
              activeDocumentText={activeDocument?.markdown || ""}
              hasActiveDocument={Boolean(activeDocument && activeDocument.mode !== "open_board" && activeDocument.filename !== "Live_Discussion.md")}
              studentAskedForWritingOrDrawing={studentAskedForWritingOrDrawing}
              isFullScreen={isFullScreenBoard}
              onToggleFullScreen={() => setIsFullScreenBoard(!isFullScreenBoard)}
              cherryVolume={cherryVolume} userVolume={userVolume}
              onOpenSyllabus={handleReturnToDesk}
              onWakeUp={handlePowerToggle}
              teachingPhase={teachingPhase}
              customBoardContent={customBoardContent}
              onSaveSnapshot={handleManualSaveSnapshot}
              topics={topics}
              activeTopicIndex={activeTopicIndex}
              topicBoardsContent={topicBoardsContent}
              onSyncBoardContent={handleSyncBoardContent}
              detectedSubject={activeDocument?.detectedSubject}
              isPaused={isPaused}
              onTogglePause={togglePauseTeaching}
              pauseTeaching={pauseTeaching}
              resumeTeaching={resumeTeaching}
              speechSpeed={speechSpeed}
              mediumOfLearning={studentMedium}
              isOpenBoard={activeDocument?.mode === "open_board"}
              activeDocumentMode={activeDocument?.mode}
              onOpenPYQReports={pyq.openHub}
              onPrevTopic={handlePrevTopic}
              onNextTopic={handleNextTopic}
              choreographyStyle={choreographyStyle}
              onToggleChoreographyStyle={onToggleChoreographyStyle}
              getAudioClock={getAudioClock}
            />
          )}
        </div>
      </div>

      <YouTubeSourceVideoModal
        isOpen={Boolean(showMobileYtPlayer && currentVideoId)}
        onClose={() => setShowMobileYtPlayer(false)}
        videoId={currentVideoId}
      />
    </div>
  );
};
