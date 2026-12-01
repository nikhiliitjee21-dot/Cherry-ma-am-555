/**
 * chapterPrompts.ts
 * Prompt specifications for 2-stage Dynamic Document Intelligence & Infographic Blueprint.
 * Stage 1: Context & Role Identification + Deep Insight Extraction.
 * Stage 2: Senior Information Designer & Data Visualist Layout Blueprint.
 */
import { ExtractedChapterInsights } from "../../types/infographicTypes";

export interface BuildChapterInsightsPromptOptions {
  fileName?: string;
  topic?: string;
  subject?: string;
  grade?: string;
  board?: string;
  rawText?: string;
}

/**
 * Builds the Stage 1 Document Intelligence prompt for PDF/Chapter analysis.
 */
export function buildChapterInsightsPrompt(opts: BuildChapterInsightsPromptOptions): string {
  const { fileName = "Chapter.pdf", topic = "", subject = "Science", grade = "Class 10", board = "CBSE", rawText = "" } = opts;

  return `Act as a Dynamic Document Intelligence System. I have uploaded a PDF chapter. Before extracting insights, you must perform this task in two distinct phases:

Phase 1: Context & Role Identification
1. Scan the entire document to identify its core domain (e.g., Medicine, Corporate Finance, Quantum Mechanics, Ancient History, Behavioral Psychology, Coding/Software Architecture, Physics, Chemistry, Biology, Mathematics).
2. Adopt the persona of a world-class expert, senior professor, or leading researcher in that specific field. State explicitly at the beginning: "Adopted Persona: [Field Expert Name/Title]".

Phase 2: Deep Insight Extraction
Using your newly adopted expert persona, analyze the chapter and provide a comprehensive, highly structured breakdown covering the following sections. Ensure you maintain technical depth and do not generalize.

1. Executive Summary & Core Thesis:
- Write a punchy 3-4 sentence overview of what this chapter fundamentally accomplishes.
- Define the central argument or primary problem the author is trying to solve.

2. Core Concepts & Frameworks:
- Identify and list the top 5-7 foundational concepts, models, or frameworks introduced in this chapter.
- For each concept, provide a clear explanation and its practical application or significance within the text.

3. Granular Insights & Key Arguments:
- Break down the text into its main sub-sections or logical arguments.
- Extract high-yield insights, unique perspectives, or specific data points/case studies mentioned, moving beyond simple summaries.

4. Technical Vocabulary & Jargon:
- Extract 5-10 advanced technical terms, acronyms, or domain-specific jargon used in the chapter.
- Provide precise definitions based on how they are contextually used in this text.

5. Critical Analysis & Underlying Assumptions:
- What are the unstated assumptions or limitations of the methodologies/arguments presented in this chapter?
- Are there any counter-arguments or conflicting viewpoints acknowledged by the author?

6. High-Yield Review & Active Recall Questions:
- Generate 3 conceptual, deep-dive questions that test a reader's true understanding of this chapter (not just fact-retrieval).
- Provide a brief bulleted answer key for each question based strictly on the text.

Structure your entire response with clear headers, bullet points for readability, and bold text for key terms. Avoid generic summaries; focus on high-density knowledge extraction.

Target Metadata Context:
- Document File: ${fileName}
- Context Topic / Hint: ${topic && !/^(\d{6,14}|[0-9a-fA-F_-]{6,})$/.test(topic) ? topic : "Extract real chapter title from document text"}
- Target Grade: ${grade}
- Primary Subject: ${subject}
- Curriculum Board: ${board}
- Academic Title Extraction Rule: Extract the real, formal academic chapter title from the document (e.g., "Coordinate Geometry: Straight Lines", "Chemical Reactions and Equations"). Do NOT use numeric timestamps, dates, or random file codes like "${fileName}" as the chapter title.
${rawText ? `\n=== ATTACHED CHAPTER TEXT EXCERPT ===\n${rawText}` : ""}
`;
}

/**
 * Builds the Stage 2 Senior Information Designer prompt using the extracted insights.
 */
export function buildInfographicBlueprintPrompt(insights: ExtractedChapterInsights): string {
  const serializedInsights = [
    `Adopted Persona: ${insights.adoptedPersona || "Senior Academic Specialist"}`,
    `Core Domain / Subject: ${insights.coreDomain || insights.subject}`,
    `Chapter Title: ${insights.chapterTitle}`,
    `Executive Summary: ${insights.executiveSummary || insights.summary}`,
    `Core Thesis: ${insights.coreThesis || insights.summary}`,
    `\n--- CORE CONCEPTS & FRAMEWORKS ---`,
    ...(insights.detailedFrameworks?.map((f, i) => `${i + 1}. ${f.name}: ${f.explanation} (Significance: ${f.practicalApplication})`) ||
      insights.coreConcepts.map((c, i) => `${i + 1}. ${c}`)),
    `\n--- KEY FORMULAS / GOVERNING LAWS ---`,
    ...(insights.keyFormulas?.map((f) => `- ${f.name}: ${f.formulaLatex} [Unit: ${f.siUnit || "SI"}]`) || []),
    `\n--- GRANULAR INSIGHTS & ARGUMENTS ---`,
    ...(insights.granularInsights?.map((g) => `- [${g.subSection}] ${g.insight} ${g.dataPointOrCase ? `(Data: ${g.dataPointOrCase})` : ""}`) || []),
    `\n--- TECHNICAL VOCABULARY & JARGON ---`,
    ...(insights.technicalVocabulary?.map((t) => `- ${t.term}: ${t.definition}`) || []),
    `\n--- CRITICAL ANALYSIS & LIMITATIONS ---`,
    `Unstated Assumptions: ${(insights.criticalAnalysis?.unstatedAssumptions || []).join("; ")}`,
    `Limitations: ${(insights.criticalAnalysis?.limitations || []).join("; ")}`,
    `Counter Arguments: ${(insights.criticalAnalysis?.counterArguments || []).join("; ")}`,
    `\n--- EXAM TRAPS & MISCONCEPTIONS ---`,
    ...(insights.examTraps?.map((t) => `- Trap: ${t.misconception} -> Correction: ${t.correctConcept}`) || []),
    `\n--- MNEMONICS ---`,
    ...(insights.mnemonics?.map((m) => `- Acronym: ${m.acronym} (${m.explanation})`) || []),
    `\n--- KEY TAKEAWAYS ---`,
    ...(insights.keyTakeaways?.map((k) => `- ${k}`) || []),
  ].join("\n");

  return `Act as a Senior Information Designer and Data Visualist. I will provide you with text insights extracted from a chapter. Your task is to transform these raw text insights into a comprehensive visual wireframe and structural layout blueprint for a high-impact infographic. 

Do not generate an actual image. Instead, write out a detailed blueprint, copy sheet, and asset guide by following these specifications:

1. Color Palette & Typography Theme:
- Based on the chapter's domain, suggest a professional color scheme (e.g., 1 Primary Color, 1 Accent Color, 1 Neutral background).
- Recommend font styles (Heading and Body text) that match the mood (e.g., modern tech, corporate, academic).

2. Infographic Layout Blueprint (Top-to-Bottom Flow):
Divide the layout into logical sections and specify exactly what goes into each section:

- Section 1: Header & Hero Hook
  * Title: Create a punchy, click-worthy headline based on the core thesis.
  * Subtitle: A 1-sentence summary of the value proposition.

- Section 2: The Core Framework (Visual Centerpiece)
  * Choose the most important concept and describe how to map it visually (e.g., a central hub-and-spoke diagram, a 2x2 matrix, a horizontal timeline, or a cyclical process wheel).
  * Provide the exact text/keywords to place inside this visual component.

- Section 3: Data Breakdown / Key Insights (The Core Body)
  * Translate the granular insights into 3-4 distinct 'cards' or sections.
  * For each card, provide:
    a) A short, bold header.
    b) 1-2 punchy sentences (maximum 25 words).
    c) A specific icon suggestion (e.g., "Icon: A lightbulb shattering for disruptive innovation").

- Section 4: Technical Glossary / Quick Pillars
  * Select 3 crucial technical terms. Convert them into a side-by-side "Flashcard" or "Pillar" layout with concise, 1-line definitions.

- Section 5: The Critical Takeaway & Bottom-Line
  * A highlighted callout box or banner at the bottom summarizing the main limitation or the absolute most important rule to remember.

3. Rules for Copywriting & Design:
- Drastically cut down words: Convert long sentences into fragments, bullet points, or metric callouts (e.g., use large numbers if statistics are available).
- Ensure a logical reading flow (Z-pattern or linear vertical flow).
- Keep text blocks extremely brief to allow for negative space.

Here are the insights you need to convert into this infographic layout:
${serializedInsights}
`;
}
