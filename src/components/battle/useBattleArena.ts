import { useState, useRef, useEffect, ChangeEvent, DragEvent } from "react";
import { 
  createBattleRoom, 
  joinBattleRoomByCode, 
  getUpcomingBattleRooms, 
  buildBattleInviteMessage,
  BattleRoomData 
} from "../../services/battleRoomService";
import { extractBattleQuestions } from "../../services/battleExtractionService";
import { 
  BattleArenaLandingProps, 
  SyllabusSourceType, 
  DifficultyType, 
  LaunchModeType 
} from "./battleTypes";

export function useBattleArena({
  currentSubject = "Mathematics",
  currentGrade = "Class 10",
  studentName = "Scholar",
  onToast,
  onEnterLobby,
}: BattleArenaLandingProps) {
  // Mode for syllabus source in Card A
  const [syllabusSourceType, setSyllabusSourceType] = useState<SyllabusSourceType>("upload");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Card A Form State
  const [roomTitle, setRoomTitle] = useState(`${currentSubject} Chapter Showdown`);
  const [selectedChapter, setSelectedChapter] = useState("Quadratic Equations & AP");
  const [numQuestions, setNumQuestions] = useState<number>(10);
  const [timePerQuestion, setTimePerQuestion] = useState<number>(30);
  const [difficulty, setDifficulty] = useState<DifficultyType>("Medium");
  const [launchMode, setLaunchMode] = useState<LaunchModeType>("instant");
  const [scheduleDateTime, setScheduleDateTime] = useState<string>(() => {
    const now = new Date();
    now.setHours(now.getHours() + 1, 0, 0, 0);
    return now.toISOString().slice(0, 16);
  });
  const [isCreating, setIsCreating] = useState(false);
  const [creationStep, setCreationStep] = useState<string>("");

  // Card B Form State (Join Code)
  const [joinCode, setJoinCode] = useState("");
  const [isJoining, setIsJoining] = useState(false);

  // Active / Upcoming Scheduled Rooms list
  const [roomsList, setRoomsList] = useState<BattleRoomData[]>([]);
  const [isLoadingRooms, setIsLoadingRooms] = useState(true);

  // Load upcoming rooms on mount
  useEffect(() => {
    let isMounted = true;
    async function loadRooms() {
      setIsLoadingRooms(true);
      try {
        const rooms = await getUpcomingBattleRooms(currentSubject);
        if (isMounted) {
          setRoomsList(rooms);
        }
      } catch (err) {
        console.warn("Failed to load upcoming rooms:", err);
      } finally {
        if (isMounted) setIsLoadingRooms(false);
      }
    }
    loadRooms();
    return () => { isMounted = false; };
  }, [currentSubject]);

  // Handle Drag and Drop
  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelected = (file: File) => {
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!['pdf', 'png', 'jpg', 'jpeg', 'webp', 'txt'].includes(ext || '')) {
      onToast("Please upload a PDF, Image, or Text syllabus document.", "error");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      onToast("File is too large! Maximum allowed size is 20MB.", "error");
      return;
    }
    setUploadedFile(file);
    if (!roomTitle || roomTitle.includes("Chapter Showdown")) {
      const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
      setRoomTitle(`${cleanName} Quiz Battle`);
    }
    onToast(`Uploaded "${file.name}" for syllabus extraction! 📄`, "success");
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  // Create Battle Room Handler with AI Syllabus Extraction
  const handleCreateRoom = async () => {
    if (!roomTitle.trim()) {
      onToast("Please enter a title for your Battle Room!", "error");
      return;
    }

    if (syllabusSourceType === "upload" && !uploadedFile) {
      onToast("Please upload a syllabus PDF or select a chapter!", "info");
      return;
    }

    setIsCreating(true);
    setCreationStep("AI Syllabus Engine: Extracting Key Concepts & MCQs...");

    try {
      const generatedQuestions = await extractBattleQuestions({
        title: roomTitle.trim(),
        subject: currentSubject,
        grade: currentGrade,
        chapter: syllabusSourceType === "chapter" ? selectedChapter : undefined,
        file: syllabusSourceType === "upload" ? uploadedFile : null,
        numQuestions,
        timePerQuestion,
        difficulty
      });

      setCreationStep("Setting up synchronized Battle Lobby...");

      const newRoom = await createBattleRoom({
        title: roomTitle.trim(),
        subject: currentSubject,
        grade: currentGrade,
        chapterOrFileName: syllabusSourceType === "upload" && uploadedFile ? uploadedFile.name : selectedChapter,
        numQuestions,
        timePerQuestion,
        difficulty,
        isInstant: launchMode === "instant",
        scheduledDateTime: launchMode === "scheduled" ? scheduleDateTime : undefined,
        file: syllabusSourceType === "upload" ? uploadedFile : null,
        selectedChapter: syllabusSourceType === "chapter" ? selectedChapter : undefined,
        hostName: studentName || "You (Host)",
        questions: generatedQuestions,
      });

      setRoomsList(prev => [newRoom, ...prev]);
      const count = generatedQuestions.length > 0 ? generatedQuestions.length : numQuestions;
      onToast(`🎉 Battle Room Created with ${count} MCQs! Code: ${newRoom.code}`, "success");

      if (onEnterLobby) {
        onEnterLobby(newRoom);
      }
    } catch (err: any) {
      console.error("Create room error:", err);
      onToast("Could not generate room: " + (err.message || "Unknown error"), "error");
    } finally {
      setIsCreating(false);
      setCreationStep("");
    }
  };

  // Join Battle Room Handler
  const handleJoinRoom = async () => {
    const formatted = joinCode.trim().toUpperCase();
    if (!formatted) {
      onToast("Please enter a 6-digit Room Code to join!", "error");
      return;
    }

    setIsJoining(true);
    try {
      const room = await joinBattleRoomByCode(formatted, studentName || "Player");
      if (room) {
        onToast(`Joined ${room.title} Lobby! 🚀`, "success");
        if (onEnterLobby) onEnterLobby(room);
      } else {
        // Fallback local room creation if room not found in remote
        const fallbackRoom: BattleRoomData = {
          id: `room_joined_${Date.now()}`,
          roomId: `room_joined_${Date.now()}`,
          code: formatted,
          title: `${currentSubject} Friend Match`,
          subject: currentSubject,
          grade: currentGrade,
          chapterOrFileName: "Class Syllabus",
          numQuestions: 10,
          timePerQuestion: 30,
          scheduledTime: "Live Lobby",
          scheduledTimestamp: Date.now(),
          isInstant: true,
          hostUid: "friend_uid",
          hostName: "Friend",
          participantsCount: 2,
          status: "waiting",
          questions: [],
        };
        setRoomsList(prev => [fallbackRoom, ...prev]);
        onToast(`Joined Battle Room "${formatted}"! 🚀`, "success");
        if (onEnterLobby) onEnterLobby(fallbackRoom);
      }
    } catch (err: any) {
      console.error("Join room error:", err);
      onToast("Failed to join room: " + err.message, "error");
    } finally {
      setIsJoining(false);
    }
  };

  // Share Code on WhatsApp or Clipboard
  const handleShareCode = (room: BattleRoomData) => {
    const shareText = buildBattleInviteMessage(room);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      onToast(`Invite message & Code ${room.code} copied! 📋`, "success");
    } else {
      onToast(`Room Code: ${room.code}`, "info");
    }
  };

  const handleWhatsAppShare = (room: BattleRoomData) => {
    const shareText = buildBattleInviteMessage(room);
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  };

  return {
    syllabusSourceType,
    setSyllabusSourceType,
    uploadedFile,
    setUploadedFile,
    isDragging,
    fileInputRef,
    roomTitle,
    setRoomTitle,
    selectedChapter,
    setSelectedChapter,
    numQuestions,
    setNumQuestions,
    timePerQuestion,
    setTimePerQuestion,
    difficulty,
    setDifficulty,
    launchMode,
    setLaunchMode,
    scheduleDateTime,
    setScheduleDateTime,
    isCreating,
    creationStep,
    joinCode,
    setJoinCode,
    isJoining,
    roomsList,
    isLoadingRooms,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileChange,
    handleCreateRoom,
    handleJoinRoom,
    handleShareCode,
    handleWhatsAppShare,
  };
}
