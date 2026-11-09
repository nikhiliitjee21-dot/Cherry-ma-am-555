export type PodcastLanguage = 
  | "Hinglish"
  | "Hindi"
  | "English"
  | "Tamil"
  | "Telugu"
  | "Marathi"
  | "Bengali"
  | "Gujarati"
  | "Kannada"
  | "Malayalam"
  | "Odia"
  | "Punjabi";

export type PodcastEpisodeType =
  | "rapid_viva"
  | "deep_dive"
  | "doubt_buster"
  | "exam_cram"
  | "story_mode"
  | "exam_booster"
  | "quick_revision"
  | "exam_trap";

export type PodcastAudioEngineMode = "dual_browser_tts" | "neural_cloud_audio" | "offline_cached" | "ai_studio";

export interface PodcastSegment {
  id?: string;
  speaker: "mentor" | "student" | "hostA" | "hostB" | string;
  speakerName: string;
  text: string;
  hindiText?: string;
  audioUrl?: string;
  durationMs?: number;
  intent?: string;
  [key: string]: any;
}

export interface PodcastInterruptionTurn {
  id: string;
  question: string;
  answer: string;
  speaker: "student" | "mentor";
  timestamp: number;
  audioUrl?: string;
  createdAt?: number;
}

export interface AudioPodcastData {
  id?: string;
  title: string;
  hindiTitle?: string;
  topic?: string;
  subject?: string;
  grade?: string;
  description?: string;
  overview?: string;
  keyTakeaways?: string[];
  language?: PodcastLanguage;
  episodeType?: PodcastEpisodeType;
  durationMinutes?: number;
  durationEstimateSec?: number;
  segments: PodcastSegment[];
  hosts?: {
    mentorName?: string;
    studentName?: string;
    mentor?: any;
    student?: any;
    [key: string]: any;
  };
  audioUrl?: string;
  createdAt?: string | number;
  enableInteractiveMode?: boolean;
  interactiveTurns?: PodcastInterruptionTurn[];
  [key: string]: any;
}

export type NoticePriority = "info" | "warning" | "critical" | "announcement" | "urgent";

export interface SystemNotice {
  id: string;
  title: string;
  message: string;
  priority: NoticePriority;
  active: boolean;
  isActive?: boolean;
  linkText?: string;
  linkUrl?: string;
  actionText?: string;
  actionLink?: string;
  createdAt?: number | string;
  expiresAt?: number | string;
  [key: string]: any;
}
