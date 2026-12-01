import { SubjectChapterItem } from "./syllabusDeskTypes";

export const SUBJECT_CHAPTERS: Record<string, SubjectChapterItem[]> = {
  Physics: [
    { name: "Light - Reflection and Refraction", highYield: true, pyqCount: 18 },
    { name: "Electricity & Circuits", highYield: true, pyqCount: 22 },
    { name: "Magnetic Effects of Electric Current", highYield: false, pyqCount: 14 },
    { name: "The Human Eye and Colourful World", highYield: false, pyqCount: 10 },
  ],
  Chemistry: [
    { name: "Chemical Reactions and Equations", highYield: true, pyqCount: 24 },
    { name: "Acids, Bases and Salts", highYield: true, pyqCount: 19 },
    { name: "Metals and Non-metals", highYield: false, pyqCount: 15 },
    { name: "Carbon and its Compounds", highYield: true, pyqCount: 25 },
  ],
  Mathematics: [
    { name: "Real Numbers & Fundamental Theorem", highYield: false, pyqCount: 12 },
    { name: "Polynomials & Quadratic Equations", highYield: true, pyqCount: 21 },
    { name: "Introduction to Trigonometry", highYield: true, pyqCount: 26 },
    { name: "Triangles & Coordinate Geometry", highYield: true, pyqCount: 20 },
  ],
  Biology: [
    { name: "Life Processes: Nutrition & Respiration", highYield: true, pyqCount: 28 },
    { name: "Control and Coordination", highYield: false, pyqCount: 16 },
    { name: "How do Organisms Reproduce?", highYield: true, pyqCount: 22 },
    { name: "Heredity and Evolution", highYield: false, pyqCount: 11 },
  ],
};
