export type MagicStudioPresetId =
  | 'sticky'
  | 'topper'
  | 'board5marker'
  | 'trap'
  | 'visual'
  | 'mindmap'
  | 'eli5'
  | 'formula'
  | 'mnemonic'
  | 'deepdive'
  | 'compare'
  | 'timeline'
  | 'questions'
  | 'bullets';

export interface MagicStudioPresetMeta {
  id: MagicStudioPresetId;
  label: string;
  icon: string;
  tagline: string;
  badge: string;
  accentColor: string;
  bgColor: string;
  borderColor: string;
  description: string;
  outputFormat: string;
  bestFor: string;
}

export interface MagicStudioRequest {
  presetId: MagicStudioPresetId;
  images: string[]; // Base64 data URLs or base64 strings (photos or PDFs)
  topicHint?: string;
  classGrade?: string;
  subject?: string;
}

export interface StickyNoteItem {
  id: string;
  title: string;
  content: string;
  color: 'amber' | 'emerald' | 'rose' | 'indigo' | 'cyan';
  tag?: string;
}

export interface BoardStepItem {
  stepNumber: number;
  stepTitle: string;
  marks: string;
  content: string;
  keyFormulaOrLaw?: string;
}

export interface TrapItem {
  trapTitle: string;
  studentBlunder: string;
  examinerTrick: string;
  correctMethod: string;
  proTip: string;
}

export interface MnemonicItem {
  concept: string;
  acronym: string;
  expansion: { letter: string; term: string; explanation: string }[];
  visualMnemonicStory: string;
}

export interface FormulaCardItem {
  name: string;
  latexEquation: string;
  symbolsMeaning: { symbol: string; meaning: string; unit: string }[];
  applicationCondition: string;
}

export interface CompareTableData {
  title: string;
  colA: string;
  colB: string;
  rows: { parameter: string; valA: string; valB: string }[];
}

export interface TimelineItem {
  order: number;
  label: string;
  periodOrStage: string;
  description: string;
}

export interface ExamQuestionItem {
  id: number;
  question: string;
  marks: string;
  answerHint: string;
}

export interface BulletItem {
  id: number;
  text: string;
  tag?: string;
}

export interface MagicStudioResult {
  presetId: MagicStudioPresetId;
  topicTitle: string;
  subtitle: string;
  generatedAt: number;
  markdownContent: string;
  structuredData?: {
    stickyNotes?: StickyNoteItem[];
    boardSteps?: BoardStepItem[];
    traps?: TrapItem[];
    mnemonic?: MnemonicItem;
    formulas?: FormulaCardItem[];
    compareTable?: CompareTableData;
    timeline?: TimelineItem[];
    questions?: ExamQuestionItem[];
    bullets?: BulletItem[];
    mindmapNodes?: { id: string; label: string; parentId?: string; type: string }[];
    eli5Story?: { analogyTitle: string; story: string; takeaways: string[] };
    deepdive?: { observation: string; scientificQuestion: string; derivationProof: string; coreLaw: string };
    visualPromptIdea?: string;
    visualImageUrl?: string;
  };
}

export const DEFAULT_MAGIC_PRESETS: MagicStudioPresetMeta[] = [
  {
    id: "sticky",
    label: "Sticky Notes",
    icon: "📌",
    tagline: "Key formulas & high-yield facts",
    badge: "Quick Recap",
    accentColor: "#F59E0B",
    bgColor: "#FEF3C7",
    borderColor: "#FCD34D",
    description: "Scans uploaded pages to extract 4-6 concise high-yield sticky notes containing key formulas, essential definitions, constants, and SI units.",
    outputFormat: "Color-coded digital post-it pinboard with KaTeX math",
    bestFor: "Last 15 minutes quick recap before entering the exam hall"
  },
  {
    id: "topper",
    label: "Topper's Sheet",
    icon: "✍️",
    tagline: "Ruled paper handwritten notes",
    badge: "High-Yield",
    accentColor: "#796AEF",
    bgColor: "#EEF2FF",
    borderColor: "#C7D2FE",
    description: "Transforms heavy textbook paragraphs into authentic handwritten-style topper notes with core concept summaries and margin callouts.",
    outputFormat: "Ruled notebook paper layout with ⭐ star points and pro tips",
    bestFor: "Mastering NCERT theory chapters in Biology, Chemistry & Physics"
  },
  {
    id: "board5marker",
    label: "Board 5-Marker",
    icon: "🎯",
    tagline: "Step-by-step model answer",
    badge: "Score 5/5",
    accentColor: "#059669",
    bgColor: "#ECFDF5",
    borderColor: "#A7F3D0",
    description: "Formats the content into a complete 5/5 marks CBSE/State board model answer following official marking schemes.",
    outputFormat: "Step 1: Statement (1M), Step 2: Derivation (2M), Step 3: Formula Box (1M), Step 4: Conclusion (1M)",
    bestFor: "Writing full-marks derivations and descriptive theory answers"
  },
  {
    id: "compare",
    label: "Compare Table",
    icon: "⚖️",
    tagline: "Side-by-side distinction table",
    badge: "3-5 Marks",
    accentColor: "#0284C7",
    bgColor: "#F0F9FF",
    borderColor: "#BAE6FD",
    description: "Builds a structured side-by-side distinction table between two contrasting concepts with explicit parameters and comparison criteria.",
    outputFormat: "Comparison matrix table with basis of distinction and key differences",
    bestFor: "Guaranteed 3 to 5-mark 'Distinguish between X and Y' board questions"
  },
  {
    id: "trap",
    label: "Trap Alert",
    icon: "⚠️",
    tagline: "Examiner tricks & blunders",
    badge: "-1 Shield",
    accentColor: "#E11D48",
    bgColor: "#FFF1F2",
    borderColor: "#FECDD3",
    description: "Spots examiner traps, common student blunders, and confusing exceptions in this topic to protect against negative marking.",
    outputFormat: "Crimson warning card: ❌ Common Blunder ➔ ⚡ Examiner Trap ➔ ✅ Pro Correction",
    bestFor: "NEET/JEE numericals, sign conventions, and tricky edge cases"
  },
  {
    id: "visual",
    label: "3D Visual",
    icon: "🎨",
    tagline: "Apparatus render & model",
    badge: "3D Model",
    accentColor: "#0284C7",
    bgColor: "#F0F9FF",
    borderColor: "#BAE6FD",
    description: "Identifies the core scientific apparatus or physical model from the pages and generates a photorealistic 3D visual render.",
    outputFormat: "High-definition 3D dark-classroom model + apparatus breakdown",
    bestFor: "Visualizing experiments, physics setups, and laboratory diagrams"
  },
  {
    id: "mindmap",
    label: "Mind Map",
    icon: "🗺️",
    tagline: "Concept & sub-topic hierarchy",
    badge: "Bird-Eye",
    accentColor: "#8B5CF6",
    bgColor: "#F5F3FF",
    borderColor: "#DDD6FE",
    description: "Deconstructs the entire chapter into a clean hierarchical tree showing core concepts, sub-topics, laws, and formula linkages.",
    outputFormat: "Central node with branch links and categorized sub-nodes",
    bestFor: "Getting a complete bird-eye view and connecting all chapter topics"
  },
  {
    id: "eli5",
    label: "ELI5 Analogy",
    icon: "🧸",
    tagline: "Real-life simple story",
    badge: "Intuition",
    accentColor: "#D97706",
    bgColor: "#FFFBEB",
    borderColor: "#FDE68A",
    description: "Explains difficult, abstract concepts using a fun, relatable real-world everyday analogy that anyone can grasp in 2 minutes.",
    outputFormat: "Engaging real-life story breakdown + 3 key 1-line takeaways",
    bestFor: "Overcoming fear of complex or new topics before starting deep study"
  },
  {
    id: "formula",
    label: "Formula Deck",
    icon: "⚡",
    tagline: "Equations & SI units",
    badge: "Formulas",
    accentColor: "#4F46E5",
    bgColor: "#EEF2FF",
    borderColor: "#C7D2FE",
    description: "Extracts every mathematical equation and chemical formula into an active-recall revision deck with SI units and conditions.",
    outputFormat: "Hero formula cards with symbol-meaning grid and applicability limits",
    bestFor: "Formulas revision before solving numericals and problem sets"
  },
  {
    id: "mnemonic",
    label: "Memory Trick",
    icon: "🪄",
    tagline: "Acronyms & rhyming sequences",
    badge: "Booster",
    accentColor: "#EC4899",
    bgColor: "#FDF2F8",
    borderColor: "#FBCFE8",
    description: "Generates catchy acronyms, rhyming mnemonics, and visual memory stories to effortlessly memorize tough sequences or classifications.",
    outputFormat: "Big bold letter acronym tiles with word-by-word decoding table",
    bestFor: "Periodic table groups, biological sequences, and reactivity series"
  },
  {
    id: "timeline",
    label: "Timeline",
    icon: "⏳",
    tagline: "Chronological process & stages",
    badge: "Timeline",
    accentColor: "#8B5CF6",
    bgColor: "#F5F3FF",
    borderColor: "#DDD6FE",
    description: "Arranges historical milestones, scientific discoveries, or sequential process stages in chronological order.",
    outputFormat: "Vertical milestone timeline with connected stage dots",
    bestFor: "Chronological processes, cellular cycles, and discovery timelines"
  },
  {
    id: "questions",
    label: "Top Questions",
    icon: "❓",
    tagline: "10 critical exam questions",
    badge: "Exam Hotlist",
    accentColor: "#EA580C",
    bgColor: "#FFF7ED",
    borderColor: "#FFEDD5",
    description: "Identifies the 8-10 most frequently asked and high-probability exam questions from the uploaded material.",
    outputFormat: "Question cards with mark allocation and expandable model answer hints",
    bestFor: "Self-testing and targeting high-frequency exam questions"
  },
  {
    id: "bullets",
    label: "Bullet Summary",
    icon: "📝",
    tagline: "10 high-yield revision bullets",
    badge: "Quick Bullets",
    accentColor: "#059669",
    bgColor: "#ECFDF5",
    borderColor: "#A7F3D0",
    description: "Condenses the entire material into 10 crisp, high-yield bullet points highlighting only the absolute must-know facts.",
    outputFormat: "Numbered bullet cards with category tags (Core Law, Fact, Formula)",
    bestFor: "Rapid 2-minute revision right before tests and quizzes"
  },
  {
    id: "deepdive",
    label: "Deep Dive",
    icon: "🔬",
    tagline: "Observation to core law",
    badge: "Root Logic",
    accentColor: "#0D9488",
    bgColor: "#F0FDFA",
    borderColor: "#99F6E4",
    description: "Unpacks the fundamental first-principles logic behind the topic: Observation ➔ The 'Why?' question ➔ Derivation ➔ Fundamental Law.",
    outputFormat: "4-stage root reasoning card from observation to scientific proof",
    bestFor: "Deep conceptual mastery and JEE Advanced/Olympiad preparation"
  }
];
