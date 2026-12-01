import { GraduationCap, FlaskConical, Brain } from "lucide-react";

export interface HighlightCarouselItem {
  id: string;
  tag: string;
  icon: any;
  title: string;
  subtitle: string;
  visual: string;
  accent: string;
  feature: string;
}

export const HIGHLIGHT_CAROUSEL: HighlightCarouselItem[] = [
  {
    id: "chalkboard",
    tag: "LIVE SOCRATIC TEACHER",
    icon: GraduationCap,
    title: "Real-time Voice & Chalkboard",
    subtitle: "Cherry Ma'am speaks Hinglish, sketches formulas in LaTeX, and clarifies every single doubt dynamically.",
    visual: "🎙️ blackboard + live latex",
    accent: "#796AEF",
    feature: "2-Way Live Voice Audio",
  },
  {
    id: "lab",
    tag: "INTERACTIVE STEM LAB",
    icon: FlaskConical,
    title: "Virtual Science Lab",
    subtitle: "Experiment with Ray Optics, Electric Circuits, pH scales, and Wave Optics with live interactive sliders.",
    visual: "🧪 optics • circuits • ph scale",
    accent: "#796AEF",
    feature: "60 FPS Canvas Lab",
  },
  {
    id: "quiz",
    tag: "SMART QUIZ & BLINDSPOTS",
    icon: Brain,
    title: "Live Quizzes & Blindspot Tracker",
    subtitle: "Instant CBSE / ICSE / State board level questions with Socratic hints and retention curve tracking.",
    visual: "⚡ live score + analytics",
    accent: "#796AEF",
    feature: "Instant Diagnostic",
  },
];

export interface GradePresetItem {
  id: string;
  label: string;
  sub: string;
}

export const GRADE_PRESETS: GradePresetItem[] = [
  { id: "Class 6", label: "Class 6", sub: "Middle" },
  { id: "Class 7", label: "Class 7", sub: "Middle" },
  { id: "Class 8", label: "Class 8", sub: "Foundation" },
  { id: "Class 9", label: "Class 9", sub: "CBSE/ICSE" },
  { id: "Class 10", label: "Class 10", sub: "Boards" },
  { id: "Class 11", label: "Class 11", sub: "Science" },
  { id: "Class 12", label: "Class 12", sub: "Boards" },
  { id: "NEET", label: "NEET", sub: "Medical" },
  { id: "JEE", label: "JEE", sub: "Engineering" },
];
