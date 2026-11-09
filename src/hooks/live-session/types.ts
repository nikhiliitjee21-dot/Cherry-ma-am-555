import { ThemeType } from "../../types";

export interface UseLiveSessionProps {
  onThemeChange: (theme: ThemeType) => void;
  onToast: (message: string, type: "info" | "success" | "error") => void;
  onNextTopic?: (targetIndex?: number) => void;
  onClassComplete?: () => void;
  onUpdateWhiteboard?: (
    content: string,
    append: boolean,
    activePhase?: string,
    choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk",
    isCanonical?: boolean
  ) => void;
  studentName?: string;
  grade?: string;
  board?: string;
  mediumOfLearning?: string;
  subject?: string;
  activeTopicIndex?: number;
  sessionId?: string;
  [key: string]: any;
}
