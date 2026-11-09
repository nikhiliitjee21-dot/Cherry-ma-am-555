import { useState, useEffect } from "react";
import { 
  BattleRoomData, 
  BattleParticipant, 
  subscribeToBattleRoom, 
  subscribeToBattleParticipants, 
  toggleParticipantReady, 
  startBattleRoomLive, 
  buildBattleInviteMessage 
} from "../../services/battleRoomService";
import { auth } from "../../lib/firebase";

export function useBattleRoomLobby(
  isOpen: boolean,
  room: BattleRoomData | null,
  onClose: () => void,
  onStartQuiz: (room: BattleRoomData) => void,
  onToast: (text: string, type: "success" | "info" | "error") => void
) {
  const [copied, setCopied] = useState(false);
  const [participants, setParticipants] = useState<BattleParticipant[]>([]);
  const [liveRoomData, setLiveRoomData] = useState<BattleRoomData | null>(room);
  const [isStarting, setIsStarting] = useState(false);
  const [myReadyState, setMyReadyState] = useState<boolean>(true);
  
  // Countdown Timer State
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number | null>(null);
  const [isCountdownFinished, setIsCountdownFinished] = useState(false);

  const currentUid = auth.currentUser?.uid || `guest_${Date.now()}`;
  const activeRoom = liveRoomData || room;
  const isHost = activeRoom ? (activeRoom.hostUid === currentUid || activeRoom.hostName.includes("You")) : false;

  // 1. Subscribe to real-time room metadata & automatic launch synchronization
  useEffect(() => {
    if (!isOpen || !room?.roomId) return;
    setLiveRoomData(room);

    const unsubscribeRoom = subscribeToBattleRoom(room.roomId, (updatedRoom) => {
      if (updatedRoom) {
        setLiveRoomData(updatedRoom);
        // If room status turned "live", auto-transition all joined players to live quiz!
        if (updatedRoom.status === "live") {
          onToast(`🚀 Host started the Battle! Transitioning to live quiz...`, "success");
          onStartQuiz(updatedRoom);
          onClose();
        }
      }
    });

    return () => {
      if (unsubscribeRoom) unsubscribeRoom();
    };
  }, [isOpen, room?.roomId]);

  // 2. Subscribe to real-time participants in this room
  useEffect(() => {
    if (!isOpen || !room?.roomId) return;

    // Initial default fallback participants
    setParticipants([
      {
        uid: room.hostUid || "host_1",
        name: room.hostName || "Host (You)",
        isHost: true,
        isReady: true,
        score: 0,
        avatar: "👑"
      }
    ]);

    const unsubscribeParticipants = subscribeToBattleParticipants(room.roomId, (liveList) => {
      if (liveList && liveList.length > 0) {
        setParticipants(liveList);
        const me = liveList.find(p => p.uid === currentUid);
        if (me) {
          setMyReadyState(me.isReady !== false);
        }
      }
    });

    return () => {
      if (unsubscribeParticipants) unsubscribeParticipants();
    };
  }, [isOpen, room?.roomId, currentUid]);

  // 3. Live Countdown Ticker Calculation
  useEffect(() => {
    if (!isOpen || !activeRoom) return;

    // If Instant match, timer is immediate
    if (activeRoom.isInstant) {
      setTimeLeftSeconds(0);
      setIsCountdownFinished(true);
      return;
    }

    const targetTime = activeRoom.scheduledTimestamp || (Date.now() + 300000);

    const updateTicker = () => {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        setTimeLeftSeconds(0);
        setIsCountdownFinished(true);
      } else {
        setTimeLeftSeconds(Math.ceil(diff / 1000));
        setIsCountdownFinished(false);
      }
    };

    updateTicker();
    const interval = setInterval(updateTicker, 1000);

    return () => clearInterval(interval);
  }, [isOpen, activeRoom?.scheduledTimestamp, activeRoom?.isInstant]);

  // 4. Auto-launch when scheduled countdown finishes for live synchronized start
  useEffect(() => {
    if (isCountdownFinished && activeRoom && !activeRoom.isInstant && isOpen) {
      if (isHost && activeRoom.status === "waiting") {
        handleStartLive();
      }
    }
  }, [isCountdownFinished, isHost, activeRoom?.status, isOpen]);

  const handleCopyCode = () => {
    if (!activeRoom) return;
    const inviteMessage = buildBattleInviteMessage(activeRoom);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(inviteMessage);
      setCopied(true);
      onToast(`Room Code ${activeRoom.code} & Invite text copied! 📋`, "success");
      setTimeout(() => setCopied(false), 2000);
    } else {
      onToast(`Room Code: ${activeRoom.code}`, "info");
    }
  };

  const handleShareWhatsApp = () => {
    if (!activeRoom) return;
    const shareText = buildBattleInviteMessage(activeRoom);
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  };

  const handleToggleReady = async () => {
    if (!activeRoom) return;
    const nextState = !myReadyState;
    setMyReadyState(nextState);
    try {
      await toggleParticipantReady(activeRoom.roomId, currentUid, nextState);
      onToast(nextState ? "You are marked READY! 🟢" : "Status set to NOT READY 🟡", "info");
    } catch (e) {
      console.warn("Could not sync ready state:", e);
    }
  };

  const handleStartLive = async () => {
    if (!activeRoom) return;
    setIsStarting(true);
    try {
      await startBattleRoomLive(activeRoom.roomId);
      onToast(`⚔️ Launching Battle Quiz for everyone!`, "success");
      onStartQuiz(activeRoom);
      onClose();
    } catch (err: any) {
      console.error("Start battle failed:", err);
      onStartQuiz(activeRoom);
      onClose();
    } finally {
      setIsStarting(false);
    }
  };

  const displayParticipants = participants.length > 0 ? participants : (activeRoom ? [
    { uid: "p1", name: activeRoom.hostName || "Host (You)", isHost: true, isReady: true, score: 0, avatar: "👑" },
    { uid: "p2", name: "Ananya Sharma", isHost: false, isReady: true, score: 0, avatar: "👧" },
    { uid: "p3", name: "Rohan V.", isHost: false, isReady: true, score: 0, avatar: "👦" }
  ] : []);

  const readyCount = displayParticipants.filter(p => p.isReady !== false).length;

  const formatCountdown = (totalSecs: number | null) => {
    if (totalSecs === null || totalSecs <= 0) return "00:00";
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return {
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
  };
}
