/**
 * adminQuestionBankService.ts
 * Master Unified Persistence & Management Service for Bootcamp Question & Diagram Studio.
 * Supports:
 * 1. 30 Blueprint Mother Questions (2, 3, 5 Marks)
 * 2. Section E Case Studies (4 Marks each with 3 sub-questions & OR choice)
 * 3. Section A 20-Question MCQs & Assertion-Reasoning (1 Mark)
 */
import { BOOTCAMP_30_QUESTIONS } from "../data/bootcampQuestionsData";
import { BOOTCAMP_CASE_STUDIES } from "../data/bootcampCaseStudiesData";
import { BOOTCAMP_SEC_A_DRILLS } from "../data/bootcampSecAMcqData";
import { BOOTCAMP_SPRINT_QUESTIONS, SprintQuestion } from "../data/bootcampSprintData";
import { BOOTCAMP_DAYS_DATA } from "../data/bootcampDaysData";
import {
  BootcampQuestion,
  BootcampCaseStudy,
  BootcampSecAMcqQuestion,
  BootcampDayPlan,
} from "../types/bootcampTypes";

export interface AdminQuestionItem extends BootcampQuestion {
  isCustom?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminCaseStudyItem extends BootcampCaseStudy {
  isCustom?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminSecAMcqItem extends BootcampSecAMcqQuestion {
  isCustom?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminSprintItem extends SprintQuestion {
  isCustom?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminDayPlanItem extends BootcampDayPlan {
  isCustom?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export const STORAGE_KEY_QUESTIONS = "eduract_admin_question_bank_v1";
export const STORAGE_KEY_CASE_STUDIES = "eduract_admin_case_studies_v1";
export const STORAGE_KEY_SEC_A = "eduract_admin_sec_a_mcqs_v1";
export const STORAGE_KEY_SPRINT = "eduract_admin_sprint_v1";
export const STORAGE_KEY_MASTERCLASS = "eduract_admin_masterclass_v1";
export const BOOTCAMP_QUESTIONS_UPDATED_EVENT = "eduract_bootcamp_questions_changed";

export function notifyBootcampQuestionsChanged() {
  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent(BOOTCAMP_QUESTIONS_UPDATED_EVENT));
    } catch {
      // ignore
    }
  }
}

// ==========================================
// 1. BLUEPRINT MOTHER QUESTIONS (30 Blueprints)
// ==========================================

export function getAdminQuestions(): AdminQuestionItem[] {
  try {
    const cached = localStorage.getItem(STORAGE_KEY_QUESTIONS);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("[QuestionBankService] Failed to load questions from localStorage:", err);
  }

  const initial = (BOOTCAMP_30_QUESTIONS as AdminQuestionItem[]).map((q) => ({
    ...q,
    isCustom: false,
    createdAt: new Date().toISOString(),
  }));

  try {
    localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(initial));
  } catch (e) {
    console.warn("[QuestionBankService] Unable to seed questions to localStorage:", e);
  }

  return initial;
}

export function saveAdminQuestion(question: Partial<AdminQuestionItem> & { statement: string }): AdminQuestionItem {
  const currentList = getAdminQuestions();
  const now = new Date().toISOString();

  let savedItem: AdminQuestionItem;
  const existingIdx = currentList.findIndex((q) => q.id === question.id);

  if (existingIdx >= 0) {
    savedItem = {
      ...currentList[existingIdx],
      ...question,
      isCustom: true,
      updatedAt: now,
    };
    currentList[existingIdx] = savedItem;
  } else {
    const id = question.id || `custom-q-${Date.now()}`;
    const day = question.day || 1;
    const dayQuestions = currentList.filter((q) => q.day === day);

    savedItem = {
      id,
      day,
      questionNumber: question.questionNumber || dayQuestions.length + 1,
      chapter: question.chapter || "Real Numbers",
      topic: question.topic || "High-Yield Blueprint",
      marks: question.marks || 3,
      cbseYearTag: question.cbseYearTag || "CBSE 2024 Standard",
      statement: question.statement,
      hasDiagram: !!(question.diagramSvg || question.diagramUrl),
      diagramSvg: question.diagramSvg,
      diagramUrl: question.diagramUrl,
      diagramCaption: question.diagramCaption,
      examTrapAlert: question.examTrapAlert || "Always show step-by-step working and units.",
      cherryStepHint: question.cherryStepHint || "Identify given values and apply standard theorem formula.",
      modelSolutionSteps: question.modelSolutionSteps?.length
        ? question.modelSolutionSteps
        : ["Step 1: Write formula and given values.", "Step 2: Solve step-by-step.", "Step 3: State answer with units."],
      selfAuditChecklist: question.selfAuditChecklist?.length
        ? question.selfAuditChecklist
        : ["Given conditions written", "Formulas cited", "Units in final box"],
      isCustom: true,
      createdAt: now,
      updatedAt: now,
    };
    currentList.push(savedItem);
  }

  try {
    localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(currentList));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to save question to localStorage:", err);
  }

  return savedItem;
}

export function deleteAdminQuestion(id: string): boolean {
  const currentList = getAdminQuestions();
  const filtered = currentList.filter((q) => q.id !== id);

  if (filtered.length === currentList.length) {
    return false;
  }

  try {
    localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(filtered));
    notifyBootcampQuestionsChanged();
    return true;
  } catch (err) {
    console.error("[QuestionBankService] Failed to delete question:", err);
    return false;
  }
}

export function resetAdminQuestionsToDefault(): AdminQuestionItem[] {
  const seed = (BOOTCAMP_30_QUESTIONS as AdminQuestionItem[]).map((q) => ({
    ...q,
    isCustom: false,
    createdAt: new Date().toISOString(),
  }));

  try {
    localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(seed));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to reset questions to defaults:", err);
  }

  return seed;
}

// ==========================================
// 2. SECTION E CASE STUDY LABS (4 Marks each)
// ==========================================

export function getAdminCaseStudies(): AdminCaseStudyItem[] {
  try {
    const cached = localStorage.getItem(STORAGE_KEY_CASE_STUDIES);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("[QuestionBankService] Failed to load case studies from localStorage:", err);
  }

  const initial = (BOOTCAMP_CASE_STUDIES as AdminCaseStudyItem[]).map((cs) => ({
    ...cs,
    isCustom: false,
    createdAt: new Date().toISOString(),
  }));

  try {
    localStorage.setItem(STORAGE_KEY_CASE_STUDIES, JSON.stringify(initial));
  } catch (e) {
    console.warn("[QuestionBankService] Unable to seed case studies to localStorage:", e);
  }

  return initial;
}

export function saveAdminCaseStudy(cs: Partial<AdminCaseStudyItem> & { title: string }): AdminCaseStudyItem {
  const currentList = getAdminCaseStudies();
  const now = new Date().toISOString();

  let savedItem: AdminCaseStudyItem;
  const existingIdx = currentList.findIndex((item) => item.id === cs.id);

  if (existingIdx >= 0) {
    savedItem = {
      ...currentList[existingIdx],
      ...cs,
      isCustom: true,
      updatedAt: now,
    };
    currentList[existingIdx] = savedItem;
  } else {
    const id = cs.id || `custom-cs-${Date.now()}`;
    savedItem = {
      id,
      day: cs.day || 1,
      chapter: cs.chapter || "Real Numbers",
      title: cs.title,
      cbseSourceTag: cs.cbseSourceTag || "CBSE 2024 Standard Blueprint",
      contextStory: cs.contextStory || "Real-world engineering scenario context...",
      diagramSvg: cs.diagramSvg,
      diagramUrl: cs.diagramUrl,
      diagramCaption: cs.diagramCaption,
      subQuestions: cs.subQuestions?.length
        ? cs.subQuestions
        : [
            {
              partLabel: "(i)",
              marks: 1,
              statement: "Sub-question (i) evaluation statement.",
              hint: "Apply basic formula.",
              modelAnswer: "Final answer",
              markingBreakdown: ["Step 1 working (1 Mark)"],
            },
            {
              partLabel: "(ii)",
              marks: 1,
              statement: "Sub-question (ii) evaluation statement.",
              hint: "Apply basic formula.",
              modelAnswer: "Final answer",
              markingBreakdown: ["Step 2 working (1 Mark)"],
            },
            {
              partLabel: "(iii)",
              marks: 2,
              statement: "Sub-question (iii) 2-mark evaluation statement.",
              hint: "Solve quadratic equation or intermediate theorem.",
              modelAnswer: "Final answer (2 Marks)",
              markingBreakdown: ["Intermediate steps (1 Mark)", "Final conclusion (1 Mark)"],
            },
          ],
      examinerTips: cs.examinerTips?.length
        ? cs.examinerTips
        : ["Write formal statements clearly.", "Include appropriate units for Section E."],
      isCustom: true,
      createdAt: now,
      updatedAt: now,
    };
    currentList.push(savedItem);
  }

  try {
    localStorage.setItem(STORAGE_KEY_CASE_STUDIES, JSON.stringify(currentList));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to save case study:", err);
  }

  return savedItem;
}

export function deleteAdminCaseStudy(id: string): boolean {
  const currentList = getAdminCaseStudies();
  const filtered = currentList.filter((cs) => cs.id !== id);

  if (filtered.length === currentList.length) {
    return false;
  }

  try {
    localStorage.setItem(STORAGE_KEY_CASE_STUDIES, JSON.stringify(filtered));
    notifyBootcampQuestionsChanged();
    return true;
  } catch (err) {
    console.error("[QuestionBankService] Failed to delete case study:", err);
    return false;
  }
}

export function resetAdminCaseStudiesToDefault(): AdminCaseStudyItem[] {
  const seed = (BOOTCAMP_CASE_STUDIES as AdminCaseStudyItem[]).map((cs) => ({
    ...cs,
    isCustom: false,
    createdAt: new Date().toISOString(),
  }));

  try {
    localStorage.setItem(STORAGE_KEY_CASE_STUDIES, JSON.stringify(seed));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to reset case studies:", err);
  }

  return seed;
}

// ==========================================
// 3. SECTION A MCQS & ASSERTION-REASONING (1 Mark each)
// ==========================================

export function getAdminSecAMcqs(day?: number): AdminSecAMcqItem[] {
  try {
    const cached = localStorage.getItem(STORAGE_KEY_SEC_A);
    if (cached) {
      const parsed: AdminSecAMcqItem[] = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return day ? parsed.filter((q) => q.day === day) : parsed;
      }
    }
  } catch (err) {
    console.error("[QuestionBankService] Failed to load Section A MCQs:", err);
  }

  // Flatten questions from BOOTCAMP_SEC_A_DRILLS
  const flattened: AdminSecAMcqItem[] = [];
  BOOTCAMP_SEC_A_DRILLS.forEach((drill) => {
    drill.questions.forEach((q) => {
      flattened.push({
        ...q,
        isCustom: false,
        createdAt: new Date().toISOString(),
      });
    });
  });

  try {
    localStorage.setItem(STORAGE_KEY_SEC_A, JSON.stringify(flattened));
  } catch (e) {
    console.warn("[QuestionBankService] Unable to seed Section A MCQs to localStorage:", e);
  }

  return day ? flattened.filter((q) => q.day === day) : flattened;
}

export function saveAdminSecAMcq(mcq: Partial<AdminSecAMcqItem> & { questionText: string }): AdminSecAMcqItem {
  const currentList = getAdminSecAMcqs();
  const now = new Date().toISOString();

  let savedItem: AdminSecAMcqItem;
  const existingIdx = currentList.findIndex((item) => item.id === mcq.id);

  if (existingIdx >= 0) {
    savedItem = {
      ...currentList[existingIdx],
      ...mcq,
      isCustom: true,
      updatedAt: now,
    };
    currentList[existingIdx] = savedItem;
  } else {
    const id = mcq.id || `custom-mcq-${Date.now()}`;
    const day = mcq.day || 1;
    const dayMcqs = currentList.filter((q) => q.day === day);

    savedItem = {
      id,
      day,
      qNumber: mcq.qNumber || dayMcqs.length + 1,
      type: mcq.type || "mcq",
      chapter: mcq.chapter || "Real Numbers",
      questionText: mcq.questionText,
      assertionText: mcq.assertionText,
      reasonText: mcq.reasonText,
      options: mcq.options?.length
        ? mcq.options
        : [
            { label: "A", text: "Option A" },
            { label: "B", text: "Option B" },
            { label: "C", text: "Option C" },
            { label: "D", text: "Option D" },
          ],
      correctOption: mcq.correctOption || "A",
      sillyTrapWarning: mcq.sillyTrapWarning || "Watch out for negative signs and calculation shortcuts.",
      explanation: mcq.explanation || "Correct option deduced step-by-step from given conditions.",
      timeTargetSeconds: mcq.timeTargetSeconds || 60,
      isCustom: true,
      createdAt: now,
      updatedAt: now,
    };
    currentList.push(savedItem);
  }

  try {
    localStorage.setItem(STORAGE_KEY_SEC_A, JSON.stringify(currentList));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to save Section A MCQ:", err);
  }

  return savedItem;
}

export function deleteAdminSecAMcq(id: string): boolean {
  const currentList = getAdminSecAMcqs();
  const filtered = currentList.filter((q) => q.id !== id);

  if (filtered.length === currentList.length) {
    return false;
  }

  try {
    localStorage.setItem(STORAGE_KEY_SEC_A, JSON.stringify(filtered));
    notifyBootcampQuestionsChanged();
    return true;
  } catch (err) {
    console.error("[QuestionBankService] Failed to delete MCQ:", err);
    return false;
  }
}

export function resetAdminSecAMcqsToDefault(): AdminSecAMcqItem[] {
  const flattened: AdminSecAMcqItem[] = [];
  BOOTCAMP_SEC_A_DRILLS.forEach((drill) => {
    drill.questions.forEach((q) => {
      flattened.push({
        ...q,
        isCustom: false,
        createdAt: new Date().toISOString(),
      });
    });
  });

  try {
    localStorage.setItem(STORAGE_KEY_SEC_A, JSON.stringify(flattened));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to reset Section A MCQs:", err);
  }

  return flattened;
}

// ==========================================
// 4. SPEED SPRINT QUESTIONS (10-Min Formulas)
// ==========================================

export function getAdminSprintQuestions(day?: number): AdminSprintItem[] {
  try {
    const cached = localStorage.getItem(STORAGE_KEY_SPRINT);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return day ? parsed.filter((q) => q.day === day) : parsed;
      }
    }
  } catch (err) {
    console.error("[QuestionBankService] Failed to load Sprint questions:", err);
  }

  const initial = (BOOTCAMP_SPRINT_QUESTIONS as AdminSprintItem[]).map((q) => ({
    ...q,
    isCustom: false,
    createdAt: new Date().toISOString(),
  }));

  try {
    localStorage.setItem(STORAGE_KEY_SPRINT, JSON.stringify(initial));
  } catch (e) {
    console.warn("[QuestionBankService] Unable to seed Sprint questions:", e);
  }

  return day ? initial.filter((q) => q.day === day) : initial;
}

export function saveAdminSprintQuestion(sprint: Partial<AdminSprintItem> & { prompt: string }): AdminSprintItem {
  const currentList = getAdminSprintQuestions();
  const now = new Date().toISOString();

  let savedItem: AdminSprintItem;
  const existingIdx = currentList.findIndex((item) => item.id === sprint.id);

  if (existingIdx >= 0) {
    savedItem = {
      ...currentList[existingIdx],
      ...sprint,
      isCustom: true,
      updatedAt: now,
    };
    currentList[existingIdx] = savedItem;
  } else {
    const id = sprint.id || `custom-sprint-${Date.now()}`;
    const day = sprint.day || 1;
    const daySprints = currentList.filter((q) => q.day === day);

    savedItem = {
      id,
      day,
      questionNumber: sprint.questionNumber || daySprints.length + 1,
      prompt: sprint.prompt,
      options: sprint.options?.length
        ? sprint.options
        : [
            { label: "A", text: "Option A" },
            { label: "B", text: "Option B" },
            { label: "C", text: "Option C" },
            { label: "D", text: "Option D" },
          ],
      correctLabel: sprint.correctLabel || "A",
      explanation: sprint.explanation || "Correct option derived directly from formula application.",
      formulaNote: sprint.formulaNote || "Recall standard formula.",
      isCustom: true,
      createdAt: now,
      updatedAt: now,
    };
    currentList.push(savedItem);
  }

  try {
    localStorage.setItem(STORAGE_KEY_SPRINT, JSON.stringify(currentList));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to save Sprint question:", err);
  }

  return savedItem;
}

export function deleteAdminSprintQuestion(id: string): boolean {
  const currentList = getAdminSprintQuestions();
  const filtered = currentList.filter((q) => q.id !== id);

  if (filtered.length === currentList.length) {
    return false;
  }

  try {
    localStorage.setItem(STORAGE_KEY_SPRINT, JSON.stringify(filtered));
    notifyBootcampQuestionsChanged();
    return true;
  } catch (err) {
    console.error("[QuestionBankService] Failed to delete Sprint question:", err);
    return false;
  }
}

export function resetAdminSprintQuestionsToDefault(): AdminSprintItem[] {
  const seed = (BOOTCAMP_SPRINT_QUESTIONS as AdminSprintItem[]).map((q) => ({
    ...q,
    isCustom: false,
    createdAt: new Date().toISOString(),
  }));

  try {
    localStorage.setItem(STORAGE_KEY_SPRINT, JSON.stringify(seed));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to reset Sprint questions:", err);
  }

  return seed;
}

// ==========================================
// 5. PROOF MASTERCLASS CURRICULUM & THEOREMS
// ==========================================

export function getAdminDayPlans(): AdminDayPlanItem[] {
  try {
    const cached = localStorage.getItem(STORAGE_KEY_MASTERCLASS);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("[QuestionBankService] Failed to load Day Plans:", err);
  }

  const initial = (BOOTCAMP_DAYS_DATA as AdminDayPlanItem[]).map((plan) => ({
    ...plan,
    isCustom: false,
    createdAt: new Date().toISOString(),
  }));

  try {
    localStorage.setItem(STORAGE_KEY_MASTERCLASS, JSON.stringify(initial));
  } catch (e) {
    console.warn("[QuestionBankService] Unable to seed Day Plans:", e);
  }

  return initial;
}

export function saveAdminDayPlan(plan: Partial<AdminDayPlanItem> & { day: number }): AdminDayPlanItem {
  const currentList = getAdminDayPlans();
  const now = new Date().toISOString();

  let savedItem: AdminDayPlanItem;
  const existingIdx = currentList.findIndex((p) => p.day === plan.day);

  if (existingIdx >= 0) {
    savedItem = {
      ...currentList[existingIdx],
      ...plan,
      isCustom: true,
      updatedAt: now,
    };
    currentList[existingIdx] = savedItem;
  } else {
    savedItem = {
      day: plan.day,
      title: plan.title || `Day ${plan.day} Masterclass`,
      subtitle: plan.subtitle || "Theorems & High-Yield Blueprint",
      chapters: plan.chapters || ["Real Numbers"],
      targetMarks: plan.targetMarks || 16,
      durationMins: plan.durationMins || 60,
      themeAccent: plan.themeAccent || "#796AEF",
      questionsCount: plan.questionsCount || 6,
      pyqProofTitle: plan.pyqProofTitle || "Forensic Proof Blueprint",
      pyqProofEvidence: plan.pyqProofEvidence || [],
      conceptKeyPoints: plan.conceptKeyPoints || [],
      isCustom: true,
      createdAt: now,
      updatedAt: now,
    };
    currentList.push(savedItem);
  }

  try {
    localStorage.setItem(STORAGE_KEY_MASTERCLASS, JSON.stringify(currentList));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to save Day Plan:", err);
  }

  return savedItem;
}

export function resetAdminDayPlansToDefault(): AdminDayPlanItem[] {
  const seed = (BOOTCAMP_DAYS_DATA as AdminDayPlanItem[]).map((plan) => ({
    ...plan,
    isCustom: false,
    createdAt: new Date().toISOString(),
  }));

  try {
    localStorage.setItem(STORAGE_KEY_MASTERCLASS, JSON.stringify(seed));
    notifyBootcampQuestionsChanged();
  } catch (err) {
    console.error("[QuestionBankService] Failed to reset Day Plans:", err);
  }

  return seed;
}

// ==========================================
// 6. UNIFIED METRICS & EXPORT/IMPORT
// ==========================================

export function getAdminQuestionMetrics() {
  const questions = getAdminQuestions();
  const caseStudies = getAdminCaseStudies();
  const mcqs = getAdminSecAMcqs();
  const sprints = getAdminSprintQuestions();
  const dayPlans = getAdminDayPlans();

  const withDiagrams = questions.filter((q) => q.hasDiagram || q.diagramSvg || q.diagramUrl).length;
  const customCount = questions.filter((q) => q.isCustom).length;
  const byDay: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  questions.forEach((q) => {
    if (q.day >= 1 && q.day <= 5) {
      byDay[q.day] = (byDay[q.day] || 0) + 1;
    }
  });

  const caseStudiesWithDiagrams = caseStudies.filter((cs) => cs.diagramSvg || cs.diagramUrl).length;
  const assertionReasonCount = mcqs.filter((m) => m.type === "assertion_reason").length;
  const customSprintCount = sprints.filter((s) => s.isCustom).length;
  const customDayPlansCount = dayPlans.filter((p) => p.isCustom).length;

  return {
    total: questions.length,
    withDiagrams,
    customCount,
    byDay,
    caseStudiesCount: caseStudies.length,
    caseStudiesWithDiagrams,
    mcqsTotal: mcqs.length,
    assertionReasonCount,
    sprintTotal: sprints.length,
    customSprintCount,
    dayPlansTotal: dayPlans.length,
    customDayPlansCount,
  };
}

export function exportAdminQuestionsJson(): string {
  const data = {
    version: "2.1",
    exportedAt: new Date().toISOString(),
    blueprints: getAdminQuestions(),
    caseStudies: getAdminCaseStudies(),
    secAMcqs: getAdminSecAMcqs(),
    sprintQuestions: getAdminSprintQuestions(),
    dayPlans: getAdminDayPlans(),
  };
  return JSON.stringify(data, null, 2);
}

export function importAdminQuestionsJson(jsonStr: string, overwrite = false): { success: boolean; count: number; error?: string } {
  try {
    const parsed = JSON.parse(jsonStr);

    // Support both format v2/v2.1 (object with blueprints, caseStudies, secAMcqs, sprintQuestions, dayPlans) and legacy array
    if (Array.isArray(parsed)) {
      let finalQuestions: AdminQuestionItem[];
      if (overwrite) {
        finalQuestions = parsed;
      } else {
        const current = getAdminQuestions();
        const existingIds = new Set(current.map((q) => q.id));
        const newItems: AdminQuestionItem[] = [];

        parsed.forEach((item) => {
          if (!existingIds.has(item.id)) {
            newItems.push({ ...item, isCustom: true });
          }
        });
        finalQuestions = [...current, ...newItems];
      }
      localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(finalQuestions));
      notifyBootcampQuestionsChanged();
      return { success: true, count: finalQuestions.length };
    }

    if (parsed && typeof parsed === "object") {
      let totalImported = 0;

      if (Array.isArray(parsed.blueprints)) {
        localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(parsed.blueprints));
        totalImported += parsed.blueprints.length;
      }
      if (Array.isArray(parsed.caseStudies)) {
        localStorage.setItem(STORAGE_KEY_CASE_STUDIES, JSON.stringify(parsed.caseStudies));
        totalImported += parsed.caseStudies.length;
      }
      if (Array.isArray(parsed.secAMcqs)) {
        localStorage.setItem(STORAGE_KEY_SEC_A, JSON.stringify(parsed.secAMcqs));
        totalImported += parsed.secAMcqs.length;
      }
      if (Array.isArray(parsed.sprintQuestions)) {
        localStorage.setItem(STORAGE_KEY_SPRINT, JSON.stringify(parsed.sprintQuestions));
        totalImported += parsed.sprintQuestions.length;
      }
      if (Array.isArray(parsed.dayPlans)) {
        localStorage.setItem(STORAGE_KEY_MASTERCLASS, JSON.stringify(parsed.dayPlans));
        totalImported += parsed.dayPlans.length;
      }

      notifyBootcampQuestionsChanged();
      return { success: true, count: totalImported };
    }

    return { success: false, count: 0, error: "Invalid JSON format: Must be an array or standard export object." };
  } catch (err: any) {
    return { success: false, count: 0, error: err?.message || "Failed to parse JSON string." };
  }
}
