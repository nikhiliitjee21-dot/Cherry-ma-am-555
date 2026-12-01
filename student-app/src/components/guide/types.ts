export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  imagePreview?: string;
  timestamp: string;
}

export interface ProblemGuideChatProps {
  studentName: string;
  grade: string;
  subject?: string;
  board?: string;
  mediumOfLearning?: string;
  addToast: (msg: string, type: "success" | "error" | "info") => void;
  onClose?: () => void;
  embedded?: boolean;
  defaultFullScreen?: boolean;
  activeDocument?: any;
  chapters?: any[];
  initialTopic?: string;
}
