export interface VectorDisplayProps {
  rawSvg: string;
  index: number;
  isComplete?: boolean;
  isLightBg?: boolean;
  latestSpeech?: string;
  [key: string]: any;
}

export type RenderMode = "rough" | "laser";

export interface ScribbleColorOption {
  color: string;
  title: string;
}

export const SCRIBBLE_COLORS: ScribbleColorOption[] = [
  { color: "#ffffff", title: "White" },
  { color: "#c4f500", title: "Yellow Neon" },
  { color: "#ff6b8b", title: "Hot Pink" },
  { color: "#10b981", title: "Neon Emerald" }
];
