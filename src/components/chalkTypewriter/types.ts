import { AudioPlaybackClockSnapshot } from "../../hooks/live-session/playbackClock";

export interface ChalkTypewriterProps {
  text: string;
  state?: string;       // e.g. "speaking", "listening", "idle", etc.
  cherryVolume?: number; // 0.0 to 1.0 (real-time voice volume)
  latestSpeech?: string;
  isAcademicNotes?: boolean;
  isFallback?: boolean;
  isPaused?: boolean;
  teachingPhase?: string; // e.g. "intro", "concept", "example", "doubt", "transition", "graduation"
  speechSpeed?: number;   // 0.5x to 2.5x teaching speed multiplier
  isExplainer?: boolean;  // Document-Mirroring & Socratic Chunk Decoding mode
  choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk";
  getAudioClock?: () => AudioPlaybackClockSnapshot;
}

export interface SectionBoundary {
  index: number;
  headerText: string;
  requiredPhaseRank: number; // 1: intro, 2: concept, 3: example, 4: doubt, 5: all
  subBeatRank?: number;      // 1: Title/Def, 2: Key Concepts, 3: Formula, 4: Example, 5: Trap
  keywords: string[];
}
