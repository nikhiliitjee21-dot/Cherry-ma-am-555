export interface MathRendererProps {
  text?: string;
  content?: string;
  latestSpeech?: string;
  isLightBg?: boolean;
}

export interface ChalkTheme {
  color: string;
  bg: string;
  border: string;
  shadow: string;
  emoji: string;
  labelTitle: string;
  highlightBg: string;
  highlightBorder: string;
}

export interface Segment {
  type: "text" | "svg";
  content: string;
  isComplete?: boolean;
}

export interface MatchingBlock {
  text: string;
  score: number;
}
