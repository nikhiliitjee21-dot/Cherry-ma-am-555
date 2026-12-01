/**
 * subjectMetadata.ts
 * Dedicated metadata and normalization service for academic subjects across CBSE, ICSE, and State Boards.
 * 
 * Strict < 200 LOC, 100% modular architecture.
 */

import { UiTranslations } from "../../../i18n/types";

export interface SubjectMetaItem {
  icon: string;
  i18nKey: keyof UiTranslations;
  accentClass: string;
  syllabusScope: string;
}

export const SUBJECT_METADATA: Record<string, SubjectMetaItem> = {
  Mathematics: {
    icon: "📐",
    i18nKey: "subjMaths",
    accentClass: "bg-blue-50 text-blue-600 border-blue-200",
    syllabusScope: "Algebra, Geometry, Trigonometry & Stats",
  },
  Science: {
    icon: "🔬",
    i18nKey: "subjAllScience",
    accentClass: "bg-indigo-50 text-[#796AEF] border-indigo-200",
    syllabusScope: "Integrated Physics, Chemistry & Biology",
  },
  "All Science": {
    icon: "🔬",
    i18nKey: "subjAllScience",
    accentClass: "bg-indigo-50 text-[#796AEF] border-indigo-200",
    syllabusScope: "Integrated Physics, Chemistry & Biology",
  },
  Physics: {
    icon: "⚛️",
    i18nKey: "subjPhysics",
    accentClass: "bg-purple-50 text-purple-600 border-purple-200",
    syllabusScope: "Light, Electricity & Magnetic Effects",
  },
  Chemistry: {
    icon: "🧪",
    i18nKey: "subjChemistry",
    accentClass: "bg-cyan-50 text-cyan-600 border-cyan-200",
    syllabusScope: "Chemical Reactions, Acids & Carbon",
  },
  Biology: {
    icon: "🌿",
    i18nKey: "subjBiology",
    accentClass: "bg-emerald-50 text-emerald-600 border-emerald-200",
    syllabusScope: "Life Processes, Reproduction & Heredity",
  },
  "Social Science": {
    icon: "🌍",
    i18nKey: "subjSocialScience",
    accentClass: "bg-teal-50 text-teal-600 border-teal-200",
    syllabusScope: "History, Geography, Civics & Economics",
  },
  English: {
    icon: "📝",
    i18nKey: "subjEnglish",
    accentClass: "bg-amber-50 text-amber-600 border-amber-200",
    syllabusScope: "Literature, Grammar & Writing Skills",
  },
  Hindi: {
    icon: "📖",
    i18nKey: "subjHistory", // Fallback key if subjHindi is absent
    accentClass: "bg-rose-50 text-rose-600 border-rose-200",
    syllabusScope: "Kshitij, Sparsh, Vyakaran & Rachna",
  },
  "Computer Science": {
    icon: "💻",
    i18nKey: "subjComputerScience",
    accentClass: "bg-sky-50 text-sky-600 border-sky-200",
    syllabusScope: "Python, Logic & Cyber Ethics",
  },
  "Computer Applications": {
    icon: "💻",
    i18nKey: "subjComputerApplications",
    accentClass: "bg-sky-50 text-sky-600 border-sky-200",
    syllabusScope: "Java OOP, HTML & Networking",
  },
  Economics: {
    icon: "📊",
    i18nKey: "subjEconomics",
    accentClass: "bg-violet-50 text-violet-600 border-violet-200",
    syllabusScope: "Micro & Macro Economics, Indian Economy",
  },
  History: {
    icon: "📚",
    i18nKey: "subjHistory",
    accentClass: "bg-stone-50 text-stone-600 border-stone-200",
    syllabusScope: "World Civilizations & Modern India",
  },
  "Environmental Studies": {
    icon: "🌱",
    i18nKey: "subjEnvironmentalStudies",
    accentClass: "bg-lime-50 text-lime-600 border-lime-200",
    syllabusScope: "Ecosystems, Biodiversity & Conservation",
  },
};

/**
 * Normalizes legacy or compound subject strings (e.g. "Science & Math", "All Science")
 * into clean, standard board subject names.
 */
export function normalizeSubjectName(rawSubject?: string | null): string {
  const s = (rawSubject || "").trim();
  if (!s) return "Mathematics";
  const lower = s.toLowerCase();

  if (lower === "science & math" || lower === "science and math" || lower === "math & science") {
    return "Science";
  }
  if (lower === "all science") {
    return "Science";
  }
  if (lower === "math" || lower === "maths") {
    return "Mathematics";
  }
  return s;
}

/**
 * Returns a clean, curriculum-aligned list of subjects based on the student's grade and board.
 */
export function getBaseSubjectsForGrade(grade?: string, board?: string): string[] {
  const currentGrade = grade || "Class 10";
  const currentBoard = board || "CBSE";

  const isSeniorSecondary =
    currentGrade === "Class 11" ||
    currentGrade === "Class 12" ||
    currentGrade === "JEE/NEET Prep" ||
    currentGrade === "College Level" ||
    currentGrade === "NEET" ||
    currentGrade === "JEE";

  const isMiddleSchool =
    currentGrade === "Class 6" ||
    currentGrade === "Class 7" ||
    currentGrade === "Class 8";

  if (isSeniorSecondary) {
    if (currentBoard === "ICSE" || currentBoard === "ISC") {
      return ["Physics", "Chemistry", "Biology", "Mathematics", "Computer Science", "English", "Hindi"];
    }
    return ["Physics", "Chemistry", "Biology", "Mathematics", "Computer Science", "Economics", "English", "Hindi"];
  }

  if (isMiddleSchool) {
    if (currentBoard === "ICSE") {
      return ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Applications", "English", "Hindi"];
    }
    return ["Mathematics", "Science", "Social Science", "English", "Hindi", "Computer Science"];
  }

  // High School (Class 9, Class 10)
  if (currentBoard === "ICSE") {
    return ["Physics", "Chemistry", "Biology", "Mathematics", "Computer Applications", "Social Science", "English", "Hindi"];
  }

  // CBSE Default Class 9-10
  return ["Mathematics", "Science", "Physics", "Chemistry", "Biology", "Social Science", "English", "Hindi"];
}

/**
 * Returns a concise, high-yield syllabus scope subtitle tailored by student language preference.
 */
export function getSubjectScope(subj: string, lang: string = "en"): string {
  const item = SUBJECT_METADATA[subj];
  if (lang === "hi") {
    const hindiScopes: Record<string, string> = {
      Mathematics: "बीजगणित, ज्यामिति और सांख्यिकी",
      Science: "भौतिकी, रसायन और जीव विज्ञान",
      Physics: "प्रकाश, विद्युत और चुंबकत्व",
      Chemistry: "रासायनिक अभिक्रियाएं और कार्बन",
      Biology: "जैव प्रक्रम और आनुवंशिकता",
      "Social Science": "इतिहास, भूगोल और नागरिक शास्त्र",
      English: "Grammar, Literature & Writing",
      Hindi: "क्षितिज, स्पर्श और व्याकरण",
      "Computer Science": "Python, Logic & Cyber",
      "Computer Applications": "Java OOP, HTML & Networking",
      Economics: "अर्थशास्त्र और भारतीय अर्थव्यवस्था",
    };
    if (hindiScopes[subj]) return hindiScopes[subj];
  }
  return item?.syllabusScope || "Core Syllabus";
}
