export type SessionState = "disconnected" | "connecting" | "idle" | "listening" | "speaking" | "error";

export type TeachingPhase = "intro" | "concept" | "example" | "doubt" | "transition";

export interface ToolCallPayload {
  id: string;
  name: string;
  args: any;
}

export interface LiveTranscription {
  text: string;
  finished: boolean;
  id?: string;
}

export type ThemeType = "emerald" | "notebook" | "cherry" | "matrix" | "cyber" | "sunset" | "slate";

export interface ThemeColors {
  primary: string;
  accent: string;
  glow: string;
  bgGradient: string;
  waveColors: string[];
  isNotebook?: boolean;
}

const SOCRATIC_EMERALD_THEME: ThemeColors = {
  primary: "#0a2218", // Classic Emerald Blackboard
  accent: "#34d399", // Fresh Mint Green Chalk
  glow: "rgba(52, 211, 153, 0.4)",
  bgGradient: "from-[#0a2218] via-[#0e2c20] to-[#061710]",
  waveColors: ["#0a2218", "#34d399", "#10b981", "#facc15"],
  isNotebook: false,
};

const RULED_NOTEBOOK_THEME: ThemeColors = {
  primary: "#FDFBF7", // Vintage Warm Cream Ruled Paper
  accent: "#1e3a8a", // Deep Classic Navy Ballpoint Ink
  glow: "rgba(30, 58, 138, 0.12)",
  bgGradient: "from-[#FDFBF7] via-[#FAF7EE] to-[#F5F0E4]",
  waveColors: ["#FDFBF7", "#1e3a8a", "#b91c1c", "#fde047"],
  isNotebook: true,
};

export const THEME_CONFIGS: Record<ThemeType, ThemeColors> = {
  emerald: SOCRATIC_EMERALD_THEME,
  notebook: RULED_NOTEBOOK_THEME,
  cherry: SOCRATIC_EMERALD_THEME,
  matrix: SOCRATIC_EMERALD_THEME,
  cyber: SOCRATIC_EMERALD_THEME,
  sunset: SOCRATIC_EMERALD_THEME,
  slate: SOCRATIC_EMERALD_THEME,
};
