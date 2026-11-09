/**
 * BattleRoomLobbyModal.tsx
 * Student Practice & Exam Arena Feature Domain
 */
import React from "react";
import { BattleRoomLobbyModalProps } from "../../../components/battleLobby/types";
import { useBattleRoomLobby } from "../../../components/battleLobby/useBattleRoomLobby";
import { BattleLobbyHeader } from "../../../components/battleLobby/BattleLobbyHeader";
import { BattleLobbyCountdownBanner } from "../../../components/battleLobby/BattleLobbyCountdownBanner";
import { BattleRoomCodeCard } from "../../../components/battleLobby/BattleRoomCodeCard";
import { BattleSyllabusCard } from "../../../components/battleLobby/BattleSyllabusCard";
import { BattleParticipantsGrid } from "../../../components/battleLobby/BattleParticipantsGrid";
import { BattleLaunchButton } from "../../../components/battleLobby/BattleLaunchButton";

export type { BattleRoomLobbyModalProps };

export const BattleRoomLobbyModal: React.FC<BattleRoomLobbyModalProps> = ({
  isOpen,
  room,
  currentStudentName = "You",
  onClose,
  onStartQuiz,
  onToast,
}) => {
  const {
    activeRoom,
    isHost,
    copied,
    isStarting,
    myReadyState,
    timeLeftSeconds,
    displayParticipants,
    readyCount,
    formatCountdown,
    handleCopyCode,
    handleShareWhatsApp,
    handleToggleReady,
    handleStartLive,
  } = useBattleRoomLobby(isOpen, room, onClose, onStartQuiz, onToast);

  if (!isOpen || !activeRoom) return null;

  return (
    <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-fadeIn text-left select-none">
      <div 
        className="bg-white border-2 border-[#796AEF]/30 rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col animate-scaleUp max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <BattleLobbyHeader activeRoom={activeRoom} onClose={onClose} />

        {/* Modal Body */}
        <div className="p-4 sm:p-5 space-y-3.5 overflow-y-auto">
          {/* 1. Countdown Ticker & Scheduled Status Banner */}
          <BattleLobbyCountdownBanner
            activeRoom={activeRoom}
            timeLeftSeconds={timeLeftSeconds}
            formatCountdown={formatCountdown}
          />
          
          {/* 2. Room Code Card with Copy & WhatsApp Share */}
          <BattleRoomCodeCard
            activeRoom={activeRoom}
            copied={copied}
            onCopyCode={handleCopyCode}
            onShareWhatsApp={handleShareWhatsApp}
          />

          {/* 3. Syllabus & Battle Rules Card */}
          <BattleSyllabusCard activeRoom={activeRoom} />

          {/* 4. Live Participants Grid */}
          <BattleParticipantsGrid
            displayParticipants={displayParticipants}
            readyCount={readyCount}
          />

          {/* 5. Bottom Action Button */}
          <BattleLaunchButton
            isHost={isHost}
            isStarting={isStarting}
            myReadyState={myReadyState}
            onStartLive={handleStartLive}
            onToggleReady={handleToggleReady}
          />
        </div>
      </div>
    </div>
  );
};

export default BattleRoomLobbyModal;
