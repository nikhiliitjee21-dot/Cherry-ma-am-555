/**
 * useQuizSetupTopics.ts
 * Manages topic extraction from chalkboard, subject selection, Study Planner sync,
 * and universal custom chapter chips.
 */
import { useState, useEffect, useMemo, useCallback } from "react";
import { cleanTopicHeader } from "../../utils/boardFilter";
import { ExtractedTopicItem, SUBJECT_DEFAULT_TOPICS } from "./quizTypes";
import { QuizTopicSource } from "./QuizTopicSourceToggle";
import { UploadQuizChapterResult } from "../../services/quizDocumentService";
import { getStudyDaysPlan } from "../account/macro/plannerData";
import {
  getTodayDayIndex,
  loadPlannerTasks,
  loadStudentCustomTasks,
} from "../account/planner/plannerUtils";

export const SUBJECT_POPULAR_CHAPTER_SUGGESTIONS: Record<string, string[]> = {
  Physics: [
    "Rotational Motion",
    "Laws of Motion",
    "Work, Energy & Power",
    "Thermodynamics",
    "Gravitation",
    "Electrostatics",
    "Ray Optics",
    "Kinematics"
  ],
  Chemistry: [
    "Chemical Bonding",
    "Thermodynamics & Energetics",
    "Equilibrium",
    "Electrochemistry",
    "Acids, Bases & Salts",
    "Periodic Classification",
    "Carbon & Organic Compounds"
  ],
  Mathematics: [
    "Quadratic Equations",
    "Trigonometric Functions",
    "Calculus & Limits",
    "Coordinate Geometry",
    "Vectors & 3D",
    "Probability",
    "Matrices & Determinants",
    "Triangles"
  ],
  Biology: [
    "Cell: The Unit of Life",
    "Genetics & Evolution",
    "Life Processes & Nutrition",
    "Control & Coordination",
    "Human Physiology",
    "Biotechnology Principles"
  ],
  Science: [
    "Chemical Reactions & Equations",
    "Acids, Bases and Salts",
    "Life Processes",
    "Light: Reflection and Refraction",
    "Electricity & Magnetism",
    "Our Environment"
  ],
  General: [
    "Logical Reasoning & Syllogism",
    "Quantitative Aptitude",
    "Data Interpretation",
    "Scientific Method & Inquiry"
  ]
};

interface UseQuizSetupTopicsProps {
  subject?: string;
  grade?: string | number;
  topics?: string[];
  activeTopicIndex?: number;
  customBoardContent?: string;
  topicBoardsContent?: Record<number, string>;
  onToast: (text: string, type: "success" | "info" | "error") => void;
}

export function useQuizSetupTopics({
  subject = "Mathematics",
  grade = "Class 10",
  topics = [],
  activeTopicIndex = 0,
  customBoardContent = "",
  topicBoardsContent = {},
  onToast
}: UseQuizSetupTopicsProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>(subject || "Mathematics");
  const [topicSource, setTopicSource] = useState<QuizTopicSource>("syllabus");
  const [uploadedChapterResult, setUploadedChapterResult] = useState<UploadQuizChapterResult | null>(null);
  const [customTopicChips, setCustomTopicChips] = useState<string[]>([]);

  useEffect(() => {
    if (subject && subject !== selectedSubject) {
      setSelectedSubject(subject);
    }
  }, [subject]);

  // 1. Study Planner integration & Active Remedial Tasks
  const todayDayIndex = getTodayDayIndex();
  const numericGrade = typeof grade === "number" ? grade : parseInt(String(grade).replace(/\D/g, ""), 10) || 10;
  const studyDays = useMemo(() => getStudyDaysPlan(selectedSubject, false), [selectedSubject]);
  const activeDayPlan = studyDays[todayDayIndex] || studyDays[0];
  const storedPlannerTasks = useMemo(() => loadPlannerTasks(selectedSubject), [selectedSubject]);
  const customTasks = useMemo(() => loadStudentCustomTasks(selectedSubject, numericGrade), [selectedSubject, numericGrade]);
  const customTasksToday = useMemo(() => customTasks.filter(t => t.targetDay === todayDayIndex), [customTasks, todayDayIndex]);
  const remedialTasks = useMemo(() => customTasks.filter(t => t.source === "quiz_remedial" && !t.isDone), [customTasks]);

  const plannerTasksCount = (activeDayPlan?.tasks?.length || 0) + customTasksToday.length + remedialTasks.length;

  // 2. Extracted Topics computation based on TopicSource
  const extractedTopics: ExtractedTopicItem[] = useMemo(() => {
    // Mode A: Upload
    if (topicSource === "upload") {
      if (uploadedChapterResult && uploadedChapterResult.topics && uploadedChapterResult.topics.length > 0) {
        return uploadedChapterResult.topics.map(t => ({
          ...t,
          sourceCategory: "uploaded"
        }));
      }
      return [];
    }

    // Mode B: Study Planner Sync (Remedial Traps + Today's Goals + Timetable Tasks)
    if (topicSource === "planner") {
      const items: ExtractedTopicItem[] = [];

      // 1. Highest Priority: Active Quiz Trap Remedial tasks
      remedialTasks.forEach((rt) => {
        items.push({
          index: items.length,
          rawTitle: rt.topic,
          title: rt.topic,
          hasBoardNotes: false,
          boardSnippet: rt.notes || "",
          formulas: [],
          isCurrent: items.length === 0,
          sourceCategory: "study_plan",
          badge: rt.trapTag ? `⚡ Trap: ${rt.trapTag}` : "⚡ Quiz Trap Drill",
          isCompletedInPlan: rt.isDone,
        });
      });

      // 2. Today's custom goals
      customTasksToday
        .filter((t) => t.source !== "quiz_remedial")
        .forEach((ct) => {
          items.push({
            index: items.length,
            rawTitle: ct.topic,
            title: ct.topic,
            hasBoardNotes: false,
            boardSnippet: ct.notes || "",
            formulas: [],
            isCurrent: items.length === 0,
            sourceCategory: "study_plan",
            badge: ct.isDone ? "Completed Goal" : "Today's Target",
            isCompletedInPlan: ct.isDone,
          });
        });

      // 3. Regular activeDayPlan tasks
      if (activeDayPlan && activeDayPlan.tasks) {
        activeDayPlan.tasks.forEach((task) => {
          const isDone = Boolean(storedPlannerTasks[task.id]);
          items.push({
            index: items.length,
            rawTitle: task.label,
            title: task.label,
            hasBoardNotes: false,
            boardSnippet: "",
            formulas: [],
            isCurrent: items.length === 0,
            sourceCategory: "study_plan",
            badge: isDone ? "Completed in Plan" : "Today's Target",
            isCompletedInPlan: isDone,
          });
        });
      }

      return items;
    }

    // Mode C: Syllabus & Custom Chapter Chips
    let baseList: ExtractedTopicItem[] = [];

    const isClassroomSubject = Boolean(
      subject &&
      selectedSubject &&
      (subject.trim().toLowerCase() === selectedSubject.trim().toLowerCase() ||
       (subject.trim().toLowerCase().includes("math") && selectedSubject.toLowerCase().includes("math")) ||
       (subject.trim().toLowerCase().includes("phys") && selectedSubject.toLowerCase().includes("phys")) ||
       (subject.trim().toLowerCase().includes("chem") && selectedSubject.toLowerCase().includes("chem")) ||
       (subject.trim().toLowerCase().includes("bio") && selectedSubject.toLowerCase().includes("bio")) ||
       (subject.trim().toLowerCase().includes("sci") && selectedSubject.toLowerCase().includes("sci")))
    );

    if (isClassroomSubject && topics && topics.length > 0) {
      baseList = topics.map((t, idx) => {
        const clean = cleanTopicHeader(t, undefined, idx);
        const boardNotes = (idx === activeTopicIndex ? customBoardContent : topicBoardsContent[idx]) || topicBoardsContent[idx] || "";
        const hasNotes = Boolean(boardNotes && boardNotes.trim().length > 0);
        const formulaMatches = boardNotes.match(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\$[^\$]+\$|[a-zA-Z]\s*=\s*[^,\n;]+)/g) || [];
        const uniqueFormulas = Array.from(new Set(formulaMatches.map(f => f.replace(/\$/g, "").trim()))).slice(0, 3);

        return {
          index: idx,
          rawTitle: t,
          title: clean || `Part ${idx + 1}: Topic`,
          hasBoardNotes: hasNotes,
          boardSnippet: boardNotes.trim(),
          formulas: uniqueFormulas,
          isCurrent: idx === activeTopicIndex,
          sourceCategory: "syllabus"
        };
      });
    } else {
      const normalizedKey = Object.keys(SUBJECT_DEFAULT_TOPICS).find(
        k => k.toLowerCase() === selectedSubject.toLowerCase()
      ) || "General";
      const fallbackList = SUBJECT_DEFAULT_TOPICS[normalizedKey] || SUBJECT_DEFAULT_TOPICS.General || [];
      baseList = fallbackList.map((t, idx) => ({
        index: idx,
        rawTitle: t,
        title: t,
        hasBoardNotes: false,
        boardSnippet: "",
        formulas: [],
        isCurrent: false,
        sourceCategory: "syllabus"
      }));
    }

    // Append custom topic chips
    if (customTopicChips.length > 0) {
      const customItems: ExtractedTopicItem[] = customTopicChips.map((chip, cIdx) => ({
        index: baseList.length + cIdx,
        rawTitle: chip,
        title: chip,
        hasBoardNotes: false,
        boardSnippet: "",
        formulas: [],
        isCurrent: false,
        sourceCategory: "custom_chip",
        badge: "Custom Chapter"
      }));
      return [...baseList, ...customItems];
    }

    return baseList;
  }, [
    topicSource,
    uploadedChapterResult,
    topics,
    activeTopicIndex,
    customBoardContent,
    topicBoardsContent,
    selectedSubject,
    subject,
    activeDayPlan,
    storedPlannerTasks,
    remedialTasks,
    customTasksToday,
    customTopicChips
  ]);

  const [selectedTopicIndices, setSelectedTopicIndices] = useState<number[]>(() => {
    return extractedTopics.map(t => t.index);
  });

  useEffect(() => {
    setSelectedTopicIndices(extractedTopics.map(t => t.index));
  }, [selectedSubject, extractedTopics.length, topicSource]);

  // Suggestions for the active subject
  const subjectSuggestions = useMemo(() => {
    const s = selectedSubject.toLowerCase();
    if (s.includes("phys")) return SUBJECT_POPULAR_CHAPTER_SUGGESTIONS.Physics;
    if (s.includes("chem")) return SUBJECT_POPULAR_CHAPTER_SUGGESTIONS.Chemistry;
    if (s.includes("math") || s.includes("गणित")) return SUBJECT_POPULAR_CHAPTER_SUGGESTIONS.Mathematics;
    if (s.includes("bio") || s.includes("जीव")) return SUBJECT_POPULAR_CHAPTER_SUGGESTIONS.Biology;
    if (s.includes("sci") || s.includes("विज्ञान")) return SUBJECT_POPULAR_CHAPTER_SUGGESTIONS.Science;
    return SUBJECT_POPULAR_CHAPTER_SUGGESTIONS.General;
  }, [selectedSubject]);

  const handleAddCustomTopic = useCallback((topicName: string) => {
    const trimmed = topicName.trim();
    if (!trimmed) return;
    if (customTopicChips.includes(trimmed)) {
      onToast(`"${trimmed}" already added!`, "info");
      return;
    }
    setCustomTopicChips(prev => [...prev, trimmed]);
    onToast(`Added chapter "${trimmed}" to test drill! 🎯`, "success");
  }, [customTopicChips, onToast]);

  const handleRemoveCustomTopic = useCallback((topicName: string) => {
    setCustomTopicChips(prev => prev.filter(t => t !== topicName));
  }, []);

  const handleChapterUploaded = (result: UploadQuizChapterResult) => {
    setUploadedChapterResult(result);
    setTopicSource("upload");
    setSelectedTopicIndices(result.topics.map(t => t.index));
    if (result.detectedChapter && result.detectedChapter !== "Uploaded Document") {
      onToast(`Loaded ${result.topics.length} topics from "${result.detectedChapter}"! 📖`, "success");
    }
  };

  const handleClearUploadedChapter = () => {
    setUploadedChapterResult(null);
    setTopicSource("syllabus");
    onToast("Cleared uploaded chapter. Switched to Quick Chapter Drill.", "info");
  };

  const handleToggleTopic = (idx: number) => {
    if (selectedTopicIndices.includes(idx) && selectedTopicIndices.length === 1) {
      onToast("At least 1 topic must remain selected for Quiz generation! 🎯", "info");
      return;
    }
    setSelectedTopicIndices(prev => {
      if (prev.includes(idx)) {
        return prev.filter(i => i !== idx);
      } else {
        return [...prev, idx].sort((a, b) => a - b);
      }
    });
  };

  const handleSelectAllTopics = () => {
    if (selectedTopicIndices.length === extractedTopics.length) {
      setSelectedTopicIndices([]);
    } else {
      setSelectedTopicIndices(extractedTopics.map(t => t.index));
    }
  };

  const handleSelectActiveTopicOnly = () => {
    const activeItem = extractedTopics.find(t => t.index === activeTopicIndex) || extractedTopics[0];
    if (activeItem) {
      setSelectedTopicIndices([activeItem.index]);
    }
  };

  const handleSelectDiscussedOnly = () => {
    const discussed = extractedTopics.filter(t => t.hasBoardNotes).map(t => t.index);
    if (discussed.length > 0) {
      setSelectedTopicIndices(discussed);
    } else {
      setSelectedTopicIndices(extractedTopics.map(t => t.index));
      onToast("No written board notes found yet, selecting all syllabus topics! 📝", "info");
    }
  };

  const selectedTopicTitles = useMemo(() => {
    return extractedTopics
      .filter(t => selectedTopicIndices.includes(t.index))
      .map(t => t.title);
  }, [extractedTopics, selectedTopicIndices]);

  const compiledDiscussedNotes = useMemo(() => {
    const notesMap: Record<number, string> = {};
    const formulasList: string[] = [];

    extractedTopics
      .filter(t => selectedTopicIndices.includes(t.index))
      .forEach(t => {
        if (t.boardSnippet) notesMap[t.index] = t.boardSnippet;
        if (t.formulas.length > 0) formulasList.push(...t.formulas);
      });

    return {
      notesMap,
      formulas: Array.from(new Set(formulasList)),
      totalDiscussedTopics: Object.keys(notesMap).length
    };
  }, [extractedTopics, selectedTopicIndices]);

  return {
    selectedSubject,
    setSelectedSubject,
    extractedTopics,
    selectedTopicIndices,
    setSelectedTopicIndices,
    handleToggleTopic,
    handleSelectAllTopics,
    handleSelectActiveTopicOnly,
    handleSelectDiscussedOnly,
    selectedTopicTitles,
    compiledDiscussedNotes,
    topicSource,
    setTopicSource,
    uploadedChapterResult,
    handleChapterUploaded,
    handleClearUploadedChapter,
    uploadedChapterName: uploadedChapterResult?.detectedChapter || null,
    uploadedMarkdown: uploadedChapterResult?.markdown || null,
    // Custom chips & Study Planner props
    customTopicChips,
    handleAddCustomTopic,
    handleRemoveCustomTopic,
    subjectSuggestions,
    plannerTasksCount,
    activeDayPlan
  };
}
