export interface RoutineSlot {
  id: string;
  time: string;
  title: string;
  detail: string;
  tag: string;
  category: "focus" | "school" | "break" | "revision" | "sleep" | "mindset";
  color: string;
  completed: boolean;
  durationMins: number;
}

export type RoutineProfile = "school_day" | "exam_sprint" | "weekend_deep" | "night_owl";

export interface SmartAdaptiveRoutineProps {
  studentName?: string;
  grade?: string;
  subject?: string;
  board?: string;
  onNavigateToClassroom?: () => void;
  onStartVoiceCall?: (initialTopic?: string) => void;
  onAskKiaraCustomRoutine?: (query: string) => void;
}
