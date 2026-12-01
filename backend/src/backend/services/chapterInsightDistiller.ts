import { Type } from "@google/genai";
import { generateContentWithRetry } from "../config/gemini";
import { SlashInsightOutput, ChapterSubtopicInsight } from "../../types";
import { generateChapterInsightFallback } from "./chapterInsightFallback";
import { formatChapterInsightMarkdown } from "./chapterMarkdownFormatter";

export const streamlinedInsightSchema = {
  type: Type.OBJECT,
  properties: {
    chapterTitle: { type: Type.STRING },
    subject: { type: Type.STRING },
    grade: { type: Type.STRING },
    coreThesis: { type: Type.STRING },
    detectedTopicsList: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    markdown: { type: Type.STRING },
  },
  required: ["chapterTitle", "detectedTopicsList", "markdown"],
};

export interface DistillChapterParams {
  topic: string;
  subject?: string;
  grade?: string;
  chapter?: string;
  rawText?: string;
  apiKey?: string;
}

export async function distillChapterInsights(params: DistillChapterParams): Promise<SlashInsightOutput> {
  const { topic, subject = "Science", grade = "Class 10", chapter = "", rawText = "", apiKey } = params;

  // Derive initial clean topic
  let cleanTopic = topic.trim() || chapter.trim() || "Chapter Core Concepts";

  // Pre-clean rawText: discard excessive noise and limit to 18,000 chars for rapid response
  const sanitizedRawText = (rawText || "").slice(0, 18000);

  const systemPrompt = `You are a Principal STEM Academic Editor & Subject Matter Master for NCERT / JEE / NEET / CBSE.
Your job is to perform a ZERO-LOSS, NOISE-FILTERED chapter distillation modeled after the clean, elegant presentation of ChatGPT & Google Gemini mobile.

CRITICAL INSTRUCTIONS:
1. FILTER OUT ALL DOCUMENT ARTIFACTS & NOISE (100% REMOVAL):
   - NEVER treat document metadata, page numbers, or exercise tags as subtopics: Ignore 'Page 193', 'Subject: Biology', 'Content:', 'Question Basket', 'Exercise 1', 'Table of Contents', etc.
   - Drop conversational filler ("In the previous class...", "Dear students...", "Let us consider an activity...").
   - Drop historical background trivia and repetitive questions.

2. SUBJECT-ACCURATE DOMAIN CONCEPTS:
   - For Biology chapters (e.g., 'The 4-Second Journey of Air' / Respiration / Cell / Genetics):
     Extract real biological mechanisms: Inhalation/exhalation biophysics, anatomical pathway (Nose, Trachea, Bronchi, Alveoli), Boyle's law in lungs, partial pressure diffusion gradients (pO2, pCO2), cellular respiration (C6H12O6 + 6O2 -> 6CO2 + 6H2O + ATP), and hemoglobin transport. DO NOT invent fake physics formulas!
   - For Physics chapters: Extract governing mathematical formulas in valid KaTeX ($$...$$), boundary conditions, and real-life scenarios.
   - For Chemistry chapters: Include balanced chemical equations and reaction conditions.

3. REQUIRED MARKDOWN LAYOUT (OUTPUT IN THE "markdown" FIELD):
# 💡 INSIGHT — [True Academic Chapter Title]

[1-2 sentence core thesis explaining what this chapter covers and how the system works.]

## 🧠 The Big Picture

| Subtopic / Phase | Core Question / Condition | Key Mechanism / Law |
| :--- | :--- | :--- |
[3 to 6 rows summarizing the subtopics]

---

## 1️⃣ [Concept 1 Title]
> [Clear, unambiguous scientific principle or law definition]

### 🔑 Key Principles & Mechanisms
- [Crucial factual point with bold terms]
- [Second key observation]

### 🧪 Real-Life & Experimental Examples
- [Concrete real-world or daily-life example]

---

## 2️⃣ [Concept 2 Title]
... [Continue for all detected subtopics]

---

## ⚠️ Common Traps & Misconceptions
- ❌ **Trap:** [Common exam misconception]
  ✅ **Reality:** [Precise scientific reality]

---

## 🛠️ Real-World & Modern Applications
- **[Application Area 1]:** [How this mechanism is used in medicine, engineering, sports, or nature]
- **[Application Area 2]:** [Real application]

---

## ⚡ Rapid 10-Second Recall Points
- ★ [High-yield memory anchor 1]
- ★ [High-yield memory anchor 2]
- ★ [High-yield memory anchor 3]`;

  const userPrompt = `Target Chapter / Topic: "${cleanTopic}"
Target Subject: ${subject} | Grade/Level: ${grade}

${sanitizedRawText.length > 50 ? `CRITICAL MANDATE: Distill ONLY from the provided SOURCE TEXT / CHAPTER CONTENT below. Extract the true chapter title and ALL genuine scientific subtopics directly from this text. Ignore page headers, exercise labels, and document formatting:\n"""\n${sanitizedRawText}\n"""` : `Perform exhaustive zero-loss syllabus distillation for the standard NCERT/competitive curriculum chapter: "${cleanTopic}".`}

Generate clean JSON containing chapterTitle, subject, grade, coreThesis, detectedTopicsList, and the complete markdown.`;

  try {
    const response = await generateContentWithRetry(
      {
        model: "gemini-3.8-flash",
        contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }],
        config: {
          responseMimeType: "application/json",
          responseSchema: streamlinedInsightSchema,
          temperature: 0.15,
        },
      },
      3,
      1500,
      apiKey,
      65000
    );

    const parsed = JSON.parse(response.text || "{}");
    const resolvedTitle = (parsed.chapterTitle || cleanTopic).replace(/^#+\s*/, "").replace(/^Chapter:\s*/i, "").trim();
    const resolvedSubject = parsed.subject || subject;
    const resolvedGrade = parsed.grade || grade;
    const detectedTopicsList = Array.isArray(parsed.detectedTopicsList) && parsed.detectedTopicsList.length > 0
      ? parsed.detectedTopicsList
      : [resolvedTitle];

    const subtopics: ChapterSubtopicInsight[] = detectedTopicsList.map((t, idx) => ({
      topicNumber: idx + 1,
      title: t,
      corePrinciple: `Core academic principle and mechanism of ${t}`,
      formulasAndEquations: [],
      keyObservationsAndValues: [],
      boundaryConditions: [],
      examTrapsAndTips: [],
    }));

    const resultData: SlashInsightOutput = {
      command: "insight",
      topic: resolvedTitle,
      chapter: resolvedTitle,
      subject: resolvedSubject,
      grade: resolvedGrade,
      totalSubtopicsCount: detectedTopicsList.length,
      detectedTopicsList,
      subtopics,
      masterSynthesis: {
        allFormulasRegistry: [],
        criticalExceptionsAndTraps: [],
        oneGlanceSummary: [],
      },
      coreThesis: parsed.coreThesis,
      markdown: parsed.markdown,
    };

    return resultData;
  } catch (err: any) {
    console.warn("[ChapterInsightDistiller] API call failed or timed out, using verified domain fallback:", err.message);
    const fallbackData = generateChapterInsightFallback(cleanTopic, subject, grade, chapter, sanitizedRawText);
    const markdown = formatChapterInsightMarkdown(fallbackData);
    return {
      ...fallbackData,
      markdown,
    };
  }
}
