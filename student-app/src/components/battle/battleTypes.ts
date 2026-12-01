import { BattleRoomData } from "../../services/battleRoomService";

export type ScheduledBattleRoom = BattleRoomData;

export type SyllabusSourceType = "upload" | "chapter";
export type DifficultyType = "Easy" | "Medium" | "Hard";
export type LaunchModeType = "instant" | "scheduled";

export interface BattleArenaLandingProps {
  currentSubject?: string;
  currentGrade?: string;
  studentName?: string;
  activeBattleRoom?: BattleRoomData | null;
  onToast: (text: string, type: "success" | "info" | "error") => void;
  onEnterLobby?: (room: BattleRoomData) => void;
}
