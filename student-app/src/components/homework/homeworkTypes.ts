export type HomeworkFormat = "auto" | "mcq_one_word" | "short_answer" | "long_answer" | "fill_match";

export interface HomeworkMakerProps {
  studentName: string;
  grade: string;
  subject?: string;
  board?: string;
  mediumOfLearning?: string;
  addToast: (msg: string, type: "success" | "error" | "info") => void;
  onClose?: () => void;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  imagePreview?: string;
  timestamp: string;
}
