export interface IntroSlideData {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
}

export const INTRO_SLIDES: IntroSlideData[] = [
  {
    id: "live-teacher",
    stepNumber: 1,
    title: "Live 1-on-1 AI Teacher",
    subtitle: "Ask doubts naturally with multilingual voice and live blackboard steps."
  },
  {
    id: "stem-lab",
    stepNumber: 2,
    title: "Interactive Virtual Lab",
    subtitle: "Visualize Physics, Chemistry & Math in 60 FPS with real-time interactive sliders."
  },
  {
    id: "pyq-radar",
    stepNumber: 3,
    title: "Smart PYQs & Blindspot Radar",
    subtitle: "Spot hidden concept gaps and practice 10-year board exam patterns effortlessly."
  }
];

export interface IntroWalkthroughScreenProps {
  onComplete: () => void;
  onSkip: () => void;
  mediumOfLearning?: string;
}
