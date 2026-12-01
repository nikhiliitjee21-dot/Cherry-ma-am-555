export interface MnemonicItem {
  id: string;
  title: string;
  topic: string;
  subject: "Physics" | "Chemistry" | "Mathematics" | "Biology" | "General";
  style: "bollywood" | "acronym" | "visual_story";
  trickPhrase: string;
  explanation: string;
  formulaOrRule: string;
  visualCue: string;
  funScore: number;
  audioScript: string;
  mastered?: boolean;
}

export interface MnemonicStudioProps {
  studentName?: string;
  grade?: string;
  board?: string;
  subject?: string;
  onAskKiaraInChat?: (query: string) => void;
  onStartVoiceCall?: (initialTopic?: string) => void;
}
