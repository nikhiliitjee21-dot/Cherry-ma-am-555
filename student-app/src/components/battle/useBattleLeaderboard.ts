/**
 * useBattleLeaderboard.ts
 * Real-time Firestore participant subscriber and ranking engine for Battle Arena.
 */
import { useState, useEffect, useMemo } from "react";
import { 
  BattleParticipant, 
  BattleRoomData, 
  subscribeToBattleParticipants 
} from "../../services/battleRoomService";
import { auth } from "../../lib/firebase";

export interface UseBattleLeaderboardProps {
  roomId?: string;
  availableRooms?: BattleRoomData[];
}

export function useBattleLeaderboard({
  roomId,
  availableRooms = [],
}: UseBattleLeaderboardProps) {
  // Select active room ID from prop or first available room
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    roomId || (availableRooms.length > 0 ? (availableRooms[0].roomId || availableRooms[0].id || "") : "")
  );
  const [participants, setParticipants] = useState<BattleParticipant[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Update selectedRoomId if prop changes
  useEffect(() => {
    if (roomId && roomId !== selectedRoomId) {
      setSelectedRoomId(roomId);
    } else if (!selectedRoomId && availableRooms.length > 0) {
      const firstId = availableRooms[0].roomId || availableRooms[0].id || "";
      if (firstId) setSelectedRoomId(firstId);
    }
  }, [roomId, availableRooms]);

  // Real-time Firestore subscription to room participants
  useEffect(() => {
    if (!selectedRoomId) {
      setIsLoading(false);
      setParticipants([]);
      return;
    }

    setIsLoading(true);
    const unsubscribe = subscribeToBattleParticipants(selectedRoomId, (incomingList) => {
      setParticipants(incomingList);
      setIsLoading(false);
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [selectedRoomId]);

  // Current active room metadata
  const currentRoom = useMemo(() => {
    return availableRooms.find(
      (r) => (r.roomId === selectedRoomId) || (r.id === selectedRoomId)
    );
  }, [availableRooms, selectedRoomId]);

  // Sorted leaderboard by score DESC, accuracy DESC, joinedAt ASC
  const rankedParticipants = useMemo(() => {
    const list = [...participants];
    return list.sort((a, b) => {
      const scoreDiff = (b.score || 0) - (a.score || 0);
      if (scoreDiff !== 0) return scoreDiff;

      const accDiff = (b.accuracy || 0) - (a.accuracy || 0);
      if (accDiff !== 0) return accDiff;

      const speedDiff = (b.speedBonusTotal || 0) - (a.speedBonusTotal || 0);
      if (speedDiff !== 0) return speedDiff;

      return (a.joinedAt || 0) - (b.joinedAt || 0);
    });
  }, [participants]);

  const currentUserId = auth.currentUser?.uid;

  return {
    selectedRoomId,
    setSelectedRoomId,
    currentRoom,
    rankedParticipants,
    isLoading,
    currentUserId,
    totalCount: rankedParticipants.length,
  };
}
