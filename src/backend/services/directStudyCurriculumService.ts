/**
 * directStudyCurriculumService.ts
 * Generates rich, authentic Socratic chalkboard curriculum for custom typed topics or chapter chips.
 * Strict < 250 LOC compliance and zero prediction polls.
 */
import { ThinkingLevel } from "@google/genai";
import { generateContentWithRetry } from "../config/gemini";
import { getOrCreateSession, normalizeSubjectName } from "../state/sessionStore";
import { resolveDocumentMetadata } from "./documentMetadataService";
import { buildDirectStudyMarkdown } from "../../services/directStudyCurriculumBuilder";

export interface GenerateDirectStudyCurriculumParams {
  topicTitle: string;
  grade?: string;
  board?: string;
  subject?: string;
  medium?: string;
  sessionId?: string;
  apiKey?: string;
}

export interface DirectStudyCurriculumResult {
  success: boolean;
  filename: string;
  detectedTitle: string;
  detectedChapter: string;
  mimeType: string;
  markdown: string;
  mode: "explain";
  detectedSubject: string;
  sessionId?: string;
  error?: string;
}

function buildSubjectFallbackMarkdown(topic: string, subject: string, grade: string): string {
  const normSub = normalizeSubjectName(subject || "");
  return buildDirectStudyMarkdown({
    topicTitle: topic,
    subject: normSub,
    grade,
  });
}

export async function generateDirectStudyCurriculum(
  params: GenerateDirectStudyCurriculumParams
): Promise<DirectStudyCurriculumResult> {
  const cleanTopic = (params.topicTitle || "").trim();
  const grade = params.grade || "Class 10";
  const board = params.board || "CBSE";
  const subject = params.subject || "Science & Math";
  const effectiveSessionId = params.sessionId || "session_direct_" + Date.now().toString(36);

  if (!cleanTopic) {
    return {
      success: false,
      filename: "Direct Lecture",
      detectedTitle: "Direct Lecture",
      detectedChapter: "Direct Lecture",
      mimeType: "text/markdown",
      markdown: "",
      mode: "explain",
      detectedSubject: subject,
      error: "Topic title cannot be empty.",
    };
  }

  const prompt = `You are an elite NCERT/CBSE Socratic Master Curriculum Architect for an interactive digital chalkboard.
The student has selected or typed the academic study topic: "${cleanTopic}".
Target Student: Grade ${grade}, Board ${board}, Active Subject: "${subject}".

Generate an authentic, highly educational, multi-topic chalkboard curriculum in pristine Markdown.

STRICT FORMAT REQUIREMENTS:
1. Line 1 MUST be exactly: # Chapter: ${cleanTopic}
2. Line 2 MUST be exactly: ## Subject: <Academic Subject, e.g. Physics, Chemistry, Mathematics, Biology>
3. Structure the rest into exactly 3 to 4 sequential Socratic chunks using level-1 headers (# <Chunk Title>):
   - Chunk 1: # 1. Physical Intuition & Core Definition (Clear concepts, real-life significance, formal definitions)
   - Chunk 2: # 2. Governing Equations & Mathematical Foundation (Explicit LaTeX formulas enclosed in $$ ... $$ or $ ... $, variables, SI units, Cartesian signs)
   - Chunk 3: # 3. Step-by-Step Solved Problem / Real-World Application (Clear numerical or conceptual application with Step 1, Step 2, Step 3)
   - Chunk 4: # 4. High-Yield Exam Traps & Key Takeaways (Common traps students fall into in exams, memory tips)
4. STRICT CRITICAL RULE: DO NOT write any prediction polls or "Option A vs Option B" dilemma polls!
5. Use bullet points (- ), bold terms (**term**), and LaTeX math. Make notes rich and structured for a digital blackboard.`;

  try {
    const rawAiOutput = await generateContentWithRetry(
      {
        model: "gemini-3.1-flash-lite",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          temperature: 0.25,
          maxOutputTokens: 2500,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      },
      3,
      600,
      params.apiKey,
      20000
    );

    let markdown = (typeof rawAiOutput === "string" ? rawAiOutput : (rawAiOutput as any)?.text || "").trim();

    // Strip code fence if model wrapped entire output in markdown block
    if (markdown.startsWith("```markdown")) {
      markdown = markdown.replace(/^```markdown\s*/, "").replace(/\s*```$/, "");
    } else if (markdown.startsWith("```")) {
      markdown = markdown.replace(/^```\w*\s*/, "").replace(/\s*```$/, "");
    }

    if (!markdown || markdown.length < 100) {
      console.warn("[Direct Study Service] Short/empty AI response, applying subject fallback.");
      markdown = buildSubjectFallbackMarkdown(cleanTopic, subject, grade);
    }

    // Resolve unified metadata identical to Document Upload & YouTube import
    const meta = await resolveDocumentMetadata(
      markdown,
      `${cleanTopic}.md`,
      false
    );

    const finalSubject = meta.normalizedSubject || normalizeSubjectName(subject);
    const finalTitle = meta.detectedTitle || cleanTopic;

    // Cache in session store for seamless Socratic voice grounding
    const session = getOrCreateSession(effectiveSessionId);
    session.activeDocument = {
      filename: `${finalTitle}.md`,
      mimeType: "text/markdown",
      markdown,
      mode: "explain",
      detectedSubject: finalSubject,
    };

    return {
      success: true,
      filename: `${finalTitle}.md`,
      detectedTitle: finalTitle,
      detectedChapter: meta.detectedChapter || finalTitle,
      mimeType: "text/markdown",
      markdown,
      mode: "explain",
      detectedSubject: finalSubject,
      sessionId: effectiveSessionId,
    };
  } catch (err: any) {
    console.warn("[Direct Study Service] Gemini generation notice, engaging subject fallback:", err?.message || err);
    const fallbackMarkdown = buildSubjectFallbackMarkdown(cleanTopic, subject, grade);
    const resolvedSub = normalizeSubjectName(subject);

    return {
      success: true,
      filename: `${cleanTopic}.md`,
      detectedTitle: cleanTopic,
      detectedChapter: cleanTopic,
      mimeType: "text/markdown",
      markdown: fallbackMarkdown,
      mode: "explain",
      detectedSubject: resolvedSub,
      sessionId: effectiveSessionId,
    };
  }
}
