import React from "react";
import { BattleArenaLandingProps } from "./battleTypes";
import { useBattleArena } from "./useBattleArena";
import { BattleArenaBanner } from "./BattleArenaBanner";
import { BattleCreateRoomCard } from "./BattleCreateRoomCard";
import { BattleJoinRoomCard } from "./BattleJoinRoomCard";
import { BattleUpcomingRoomsList } from "./BattleUpcomingRoomsList";
import { BattleLeaderboard } from "./BattleLeaderboard";

export const BattleArenaLandingView: React.FC<BattleArenaLandingProps> = (props) => {
  const {
    currentGrade = "Class 10",
    currentSubject = "Mathematics",
    activeBattleRoom,
    onToast,
    onEnterLobby,
  } = props;

  const {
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
  } = useBattleArena(props);

  return (
    <div className="space-y-4 py-1 text-left animate-fadeIn">
      {/* 1. ARENA BANNER */}
      <BattleArenaBanner currentGrade={currentGrade} currentSubject={currentSubject} />

      {/* 2. MAIN 2-CARD GRID (HOST & JOIN) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* CARD A: CREATE BATTLE ROOM (HOST) - 7 COLS */}
        <BattleCreateRoomCard
          roomTitle={roomTitle}
          setRoomTitle={setRoomTitle}
          syllabusSourceType={syllabusSourceType}
          setSyllabusSourceType={setSyllabusSourceType}
          uploadedFile={uploadedFile}
          setUploadedFile={setUploadedFile}
          selectedChapter={selectedChapter}
          setSelectedChapter={setSelectedChapter}
          numQuestions={numQuestions}
          setNumQuestions={setNumQuestions}
          timePerQuestion={timePerQuestion}
          setTimePerQuestion={setTimePerQuestion}
          launchMode={launchMode}
          setLaunchMode={setLaunchMode}
          scheduleDateTime={scheduleDateTime}
          setScheduleDateTime={setScheduleDateTime}
          isCreating={isCreating}
          creationStep={creationStep}
          isDragging={isDragging}
          fileInputRef={fileInputRef}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onFileChange={handleFileChange}
          onCreateRoom={handleCreateRoom}
        />

        {/* CARD B: JOIN BATTLE ROOM (PARTICIPANT) - 5 COLS */}
        <BattleJoinRoomCard
          joinCode={joinCode}
          setJoinCode={setJoinCode}
          isJoining={isJoining}
          onJoinRoom={handleJoinRoom}
        />
      </div>

      {/* 3. LIVE BATTLE LEADERBOARD (REAL-TIME FIRESTORE STANDINGS) */}
      <BattleLeaderboard
        roomId={activeBattleRoom?.roomId || activeBattleRoom?.id}
        roomTitle={activeBattleRoom?.title}
        availableRooms={roomsList}
      />

      {/* 4. UPCOMING & RECENT SCHEDULED ROOMS SECTION */}
      <BattleUpcomingRoomsList
        roomsList={roomsList}
        isLoadingRooms={isLoadingRooms}
        onWhatsAppShare={handleWhatsAppShare}
        onShareCode={handleShareCode}
        onEnterLobby={onEnterLobby}
        onToast={onToast}
      />
    </div>
  );
};
