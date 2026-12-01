import { BattleRoomData } from "../../services/battleRoomService";

export interface BattleRoomLobbyModalProps {
  isOpen: boolean;
  room: BattleRoomData | null;
  currentStudentName?: string;
  onClose: () => void;
  onStartQuiz: (room: BattleRoomData) => void;
  onToast: (text: string, type: "success" | "info" | "error") => void;
}
