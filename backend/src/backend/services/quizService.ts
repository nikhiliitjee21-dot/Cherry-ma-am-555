import { Type } from "@google/genai";
import { generateContentWithRetry } from "../config/gemini";
import { getOrCreateSession, sliceMarkdownToTopics } from "../state/sessionStore";

export interface GenerateQuizParams {
  subject?: string;
  grade?: string;
  examLevel?: string;
  activeTopicIndex?: number;
  topics?: string[];
  selectedTopics?: string[];
  selectedTopicIndices?: number[];
  discussedContent?: any;
  customBoardContent?: string;
  topicBoardsContent?: any;
  count?: number;
  difficulty?: string;
  timePerQuestion?: number;
  sessionId?: string;
  uploadedMarkdown?: string;
  uploadedChapterName?: string;
  trapBreakerConcepts?: string[];
  trapTags?: string[];
}

export interface OptionDistractorLogic {
  optionIndex: number;
  isCorrect: boolean;
  logic: string;
}

export interface SevenLayerMetadata {
  hierarchy?: {
    subject?: string;
    unit?: string;
    chapter?: string;
    subtopic?: string;
  };
  cognitiveSkill?: string;
  difficultyLevel?: string;
  idealTimeSeconds?: number;
  interChapterLinkage?: string[];
  trapTag?: string;
  optionDistractors?: OptionDistractorLogic[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  conceptTested: string;
  theoryTested: string;
  calculationFormula: string;
  cognitiveCategory: string;
  difficulty: string;
  metadata?: SevenLayerMetadata;
  idealTimeSeconds?: number;
  trapTag?: string;
  cognitiveSkill?: string;
  interChapterLinkage?: string[];
  distractorLogics?: OptionDistractorLogic[];
}

export interface QuizResult {
  questions: QuizQuestion[];
  source: string;
  documentName: string;
}

export async function generateDynamicQuiz(params: GenerateQuizParams): Promise<QuizResult> {
  const {
    subject,
    grade,
    examLevel,
    activeTopicIndex,
    topics,
    selectedTopics,
    discussedContent,
    customBoardContent,
    count,
    difficulty,
    sessionId
  } = params;

  let contextText = "";
  let isFromDocument = false;
  let documentName = "";

  const sessionState = getOrCreateSession(sessionId);
  const sessionDoc = sessionState.activeDocument;

  if (sessionDoc && sessionDoc.markdown) {
    contextText = sessionDoc.markdown;
    isFromDocument = true;
    documentName = sessionDoc.filename;
  } else if (params.uploadedMarkdown) {
    contextText = params.uploadedMarkdown;
    isFromDocument = true;
    documentName = params.uploadedChapterName || "Uploaded Chapter";
  }

  let activeTopicText = "";
  if (topics && Array.isArray(topics) && typeof activeTopicIndex === "number") {
    activeTopicText = topics[activeTopicIndex] || "";
  }
  let blackboardText = customBoardContent || "";

  if (!activeTopicText && sessionState.activeSessionBackup) {
    const savedIndex = sessionState.activeSessionBackup.activeTopicIndex || 0;
    if (sessionState.activeDocument && sessionState.activeDocument.markdown) {
      const parsedTopicsList = sliceMarkdownToTopics(sessionState.activeDocument.markdown);
      activeTopicText = parsedTopicsList[savedIndex] || "";
    }
  }
  if (!blackboardText && sessionState.activeSessionBackup && sessionState.activeSessionBackup.whiteboardNotes) {
    blackboardText = sessionState.activeSessionBackup.whiteboardNotes;
  }

  const trapBreakerConcepts: string[] = Array.isArray(params.trapBreakerConcepts)
    ? params.trapBreakerConcepts.filter(Boolean)
    : [];
  const trapTags: string[] = Array.isArray(params.trapTags)
    ? params.trapTags.filter(Boolean)
    : [];

  const chosenTopicsList: string[] = Array.isArray(selectedTopics) && selectedTopics.length > 0
    ? selectedTopics
    : (trapBreakerConcepts.length > 0
      ? trapBreakerConcepts
      : (activeTopicText ? [activeTopicText.split('\n')[0].replace(/#/g, '').trim()] : []));

  let accumulatedBoardNotes = "";
  if (discussedContent && discussedContent.notesMap && typeof discussedContent.notesMap === "object") {
    Object.entries(discussedContent.notesMap).forEach(([tTitle, tNotes]) => {
      if (tNotes && String(tNotes).trim()) {
        accumulatedBoardNotes += `\n[TOPIC: ${tTitle}]\n${String(tNotes).trim()}\n`;
      }
    });
  }
  if (!accumulatedBoardNotes && blackboardText) {
    accumulatedBoardNotes = blackboardText;
  }

  const formulasList: string[] = (discussedContent && Array.isArray(discussedContent.formulas))
    ? discussedContent.formulas
    : [];

  const questionCount = typeof count === "number" && count > 0 ? count : 5;
  const chosenDifficulty = (typeof difficulty === "string" && ["Easy", "Medium", "Hard"].includes(difficulty)) ? difficulty : "Medium";

  let difficultyInstruction = "";
  if (chosenDifficulty === "Easy") {
    difficultyInstruction = "The overall difficulty of all questions MUST be EASY. Focus on simple direct recall, fundamental definitions, and basic conceptual awareness with minimal or no complex calculation.";
  } else if (chosenDifficulty === "Hard") {
    difficultyInstruction = "The overall difficulty of all questions MUST be HARD. Focus on deep troubleshooting, complex calculations, multi-step logical reasoning, and advanced formula derivation.";
  } else {
    difficultyInstruction = "The overall difficulty of all questions MUST be MEDIUM. Focus on standard concept applications, multi-step solving, standard formula retention, and moderate analytical thinking.";
  }

  const isCompetition = Boolean(examLevel && (String(examLevel).includes("Competition") || String(examLevel).includes("JEE") || String(examLevel).includes("NEET") || String(examLevel).includes("Olympiad")));
  const examTargetInstruction = isCompetition
    ? "EXAM STANDARD: Competition Level (JEE Main & Advanced / NEET / Science & Math Olympiad). Questions MUST include deep multi-concept problem solving, rigorous application of formulas, critical edge cases, and competitive-grade conceptual tricks."
    : "EXAM STANDARD: School & Board Exam Level (CBSE / ICSE / State Board). Questions MUST be curriculum-grounded, testing foundational core definitions, standard NCERT formulas, direct concept checks, and clear textbook application.";

  let prompt = "";
  if (chosenTopicsList.length > 0 || accumulatedBoardNotes) {
    prompt = `You are Cherry Ma'am, a brilliant, sweet, sassy Indian Hinglish-speaking teacher who makes studying extremely fun.\n` +
             `Create a high-quality, concept-testing quiz for a student in grade ${grade || "Class 10"} studying ${subject || "General"}.\n` +
             `The quiz must be STRICTLY based on the SELECTED TOPICS previously/currently discussed on the classroom blackboard and syllabus:\n\n` +
             `--- SELECTED TOPICS IN SCOPE ---\n` +
             chosenTopicsList.map((t, i) => `${i + 1}. ${t}`).join('\n') + `\n\n` +
             (contextText ? `--- UPLOADED CHAPTER CONTENT (${documentName}) ---\n${contextText.slice(0, 10000)}\n\n` : "") +
             (accumulatedBoardNotes ? `--- LIVE & PREVIOUSLY DISCUSSED CHALKBOARD NOTES (Formulas, Equations, Derivations) ---\n${accumulatedBoardNotes}\n\n` : "") +
             (formulasList.length > 0 ? `--- KEY FORMULAS FROM CHALKBOARD TO TEST ---\n${formulasList.join(', ')}\n\n` : "") +
             `--- END DISCUSSIONS ---\n\n` +
             `Exam Target Standard: ${examTargetInstruction}\n` +
             `Difficulty Level Constraint: ${difficultyInstruction}\n\n` +
             `Requirements:\n` +
             `1. Generate exactly ${questionCount} high-quality multiple choice questions (MCQs).\n` +
             `2. Distribute questions evenly across the selected topics (${chosenTopicsList.join(", ")}).\n` +
             `3. The question set must test concepts, theory, calculations, and formulas related to the selected blackboard topics. At least 1-2 questions must test the practical math formulas, calculations, or direct theories shown in the chalkboard notes.\n` +
             `4. Create 4 clear options for each question.\n` +
             `5. Set 'correctAnswer' to the 0-based index of the correct option.\n` +
             `6. Provide a detailed, easy-to-understand explanation for why that option is correct, written in your warm, friendly, sassy Hinglish/English style with KaTeX formatting where applicable.\n` +
             `7. For each question, categorize it under one of these four cognitive categories: "Conceptual Application", "Formula Retention", "Calculations & Solving", "Theoretical Core".\n` +
             `8. For each question, specify:\n` +
             `   - "conceptTested": The specific topic tested from the selected topics list.\n` +
             `   - "theoryTested": The key theoretical fact, definition, or rule being assessed.\n` +
             `   - "calculationFormula": The specific formula or step-by-step mathematical calculations tested, or write "Theoretical/Conceptual check - no calculation/formula needed" if it's purely conceptual.\n` +
             `   - "difficulty": Set EXACTLY to "${chosenDifficulty}".`;
  } else if (isFromDocument) {
    prompt = `You are a professional teacher creating a quiz for a student in ${grade || "Class 10"}.\n` +
             `The quiz must be STRICTLY based on the topics covered in the uploaded document or YouTube video titled "${documentName}".\n` +
             `Here are the contents of the document/video topics:\n\n` +
             `--- CONTENT START ---\n${contextText}\n--- CONTENT END ---\n\n` +
             `Exam Target Standard: ${examTargetInstruction}\n` +
             `Difficulty Level Constraint: ${difficultyInstruction}\n\n` +
             `Requirements:\n` +
             `1. Generate exactly ${questionCount} high-quality, concept-testing multiple choice questions.\n` +
             `2. The questions must assess if the student has understood the specific topics and concepts present in the provided content.\n` +
             `3. Create 4 clear options for each question.\n` +
             `4. Set 'correctAnswer' to the 0-based index of the correct option.\n` +
             `5. Provide a detailed, easy-to-understand explanation for why that option is correct.\n` +
             `6. For each question, categorize it under one of these four cognitive categories: "Conceptual Application", "Formula Retention", "Calculations & Solving", "Theoretical Core".\n` +
             `7. For each question, specify:\n` +
             `   - "conceptTested": The specific concept tested (e.g., "Ohm's Law", "Triangle Area").\n` +
             `   - "theoryTested": The key theoretical fact, definition, or rule being assessed.\n` +
             `   - "calculationFormula": The specific formula or step-by-step mathematical calculations tested, or write "Theoretical/Conceptual check - no calculation/formula needed" if it's purely conceptual.\n` +
             `   - "difficulty": Set EXACTLY to "${chosenDifficulty}".\n` +
             `8. If the document has a multi-lingual context (Hindi/Bengali/Odia/Hinglish), make the questions and explanations simple, clear, and relatable (using a friendly, accessible style, with Hinglish or English as appropriate).`;
  } else {
    prompt = `You are a professional teacher creating a quiz for a student in ${grade || "Class 10"} studying the subject "${subject || "General"}".\n` +
             `Exam Target Standard: ${examTargetInstruction}\n` +
             `Difficulty Level Constraint: ${difficultyInstruction}\n\n` +
             `Requirements:\n` +
             `1. Generate exactly ${questionCount} high-quality, concept-testing multiple choice questions appropriate for this grade and subject.\n` +
             `2. Create 4 clear options for each question.\n` +
             `3. Set 'correctAnswer' to the 0-based index of the correct option.\n` +
             `4. Provide a detailed, easy-to-understand explanation for why that option is correct.\n` +
             `5. For each question, categorize it under one of these four cognitive categories: "Conceptual Application", "Formula Retention", "Calculations & Solving", "Theoretical Core".\n` +
             `6. For each question, specify:\n` +
             `   - "conceptTested": The specific concept tested.\n` +
             `   - "theoryTested": The key theoretical fact, definition, or rule being assessed.\n` +
             `   - "calculationFormula": The specific formula or step-by-step mathematical calculations tested, or write "Theoretical/Conceptual check - no calculation/formula needed" if it's purely conceptual.\n` +
             `   - "difficulty": Set EXACTLY to "${chosenDifficulty}".`;
  }

  const sevenLayerPromptSpec = `\n\n` +
    `MANDATORY 7-LAYER DIAGNOSTIC METADATA FOR EVERY QUESTION:\n` +
    `For each generated question, you MUST generate these diagnostic attributes:\n` +
    `1. "cognitiveSkill": Exactly one of "Formula_Application", "Conceptual_Understanding", "Calculations_Solving", "Visualization_FBD", "Graph_Reading".\n` +
    `2. "difficultyLevel": "${chosenDifficulty === "Hard" ? "Level_3 (Challenging)" : chosenDifficulty === "Easy" ? "Level_1 (Board)" : "Level_2 (Standard)"}".\n` +
    `3. "idealTimeSeconds": Realistic integer seconds a student should take to solve this (e.g. 45, 60, 90, 120).\n` +
    `4. "interChapterLinkage": Array of 1 to 2 related chapters or prerequisite concepts (e.g. ["Algebraic Equations", "Sign Conventions"]).\n` +
    `5. "trapTag": The specific misconception or trap in this question (e.g. "Sign_Convention_Error", "Reciprocal_Addition_Miss", "Unit_Conversion_Miss", "Formula_Inversion", "Limiting_Condition_Skip").\n` +
    `6. "optionDistractors": An array of exactly 4 objects for options 0, 1, 2, and 3:\n` +
    `   - "optionIndex": integer (0, 1, 2, or 3)\n` +
    `   - "isCorrect": boolean (true for correctAnswer, false for wrong options)\n` +
    `   - "logic": If correct, explain why. If WRONG, explicitly explain the exact student misconception or mistake that leads a student to choose this option (e.g. "Student forgot negative sign in transposition", "Student used sin instead of cos", "Student forgot to invert reciprocal").\n`;

  let trapBreakerInstruction = "";
  if (trapBreakerConcepts.length > 0 || trapTags.length > 0) {
    trapBreakerInstruction = `\n\n🎯 TARGETED TRAP-BREAKER & REMEDIAL MODE ACTIVATED:\n` +
      `The student previously struggled with specific concepts and fell into common traps:\n` +
      (trapBreakerConcepts.length > 0 ? `- Targeted Weak Concepts: ${trapBreakerConcepts.join(", ")}\n` : "") +
      (trapTags.length > 0 ? `- Specific Trap Archetypes Encountered: ${trapTags.join(", ")}\n` : "") +
      `Mandatory Requirements for Trap-Breaker Questions:\n` +
      `1. Questions MUST directly diagnose whether the student STILL suffers from these specific conceptual misconceptions.\n` +
      `2. Distractor options must specifically bait the student with the traps they previously fell into (${trapTags.join(", ") || "common student misconceptions"}).\n` +
      `3. Explanations must clearly call out the trap, clarify the intuition, and show how to never get tricked again.\n`;
  }

  prompt += trapBreakerInstruction;
  prompt += sevenLayerPromptSpec;

  let questions: QuizQuestion[] = [];
  try {
    const quizResponse = await generateContentWithRetry({
      model: "gemini-3.8-flash",
      contents: { parts: [{ text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.INTEGER, description: "0-based index of the correct answer option" },
              explanation: { type: Type.STRING },
              conceptTested: { type: Type.STRING, description: "Specific topic tested" },
              theoryTested: { type: Type.STRING, description: "Underlying theory, definition, rule, or core axiom tested" },
              calculationFormula: { type: Type.STRING, description: "Mathematical formula or step-by-step calculation step tested, or write 'Theoretical check' if none" },
              cognitiveCategory: { type: Type.STRING, description: "Conceptual Application, Formula Retention, Calculations & Solving, or Theoretical Core" },
              difficulty: { type: Type.STRING, description: "Easy, Medium, or Hard" },
              cognitiveSkill: { type: Type.STRING, description: "Formula_Application, Conceptual_Understanding, Calculations_Solving, Visualization_FBD, or Graph_Reading" },
              difficultyLevel: { type: Type.STRING, description: "Level_1 (Board), Level_2 (Standard), or Level_3 (Challenging)" },
              idealTimeSeconds: { type: Type.INTEGER, description: "Ideal time in seconds (e.g., 45, 60, 90, 120)" },
              interChapterLinkage: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              trapTag: { type: Type.STRING, description: "Specific student trap or pitfall (e.g. Sign_Convention_Error, Unit_Conversion_Miss)" },
              optionDistractors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    optionIndex: { type: Type.INTEGER },
                    isCorrect: { type: Type.BOOLEAN },
                    logic: { type: Type.STRING, description: "Why this option is correct OR the exact misconception/trap if wrong" }
                  },
                  required: ["optionIndex", "isCorrect", "logic"]
                }
              }
            },
            required: [
              "id",
              "question",
              "options",
              "correctAnswer",
              "explanation",
              "conceptTested",
              "theoryTested",
              "calculationFormula",
              "cognitiveCategory",
              "difficulty",
              "cognitiveSkill",
              "idealTimeSeconds",
              "trapTag",
              "optionDistractors"
            ]
          }
        }
      }
    });

    const rawQuizText = quizResponse && quizResponse.text ? quizResponse.text.trim() : "[]";
    const cleanedText = rawQuizText.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const parsed = JSON.parse(cleanedText);
    questions = (Array.isArray(parsed) ? parsed : []).map((q: any) => ({
      ...q,
      idealTimeSeconds: typeof q.idealTimeSeconds === "number" ? q.idealTimeSeconds : (chosenDifficulty === "Hard" ? 90 : 60),
      trapTag: q.trapTag || "Conceptual_Recall",
      cognitiveSkill: q.cognitiveSkill || "Conceptual_Understanding",
      interChapterLinkage: Array.isArray(q.interChapterLinkage) ? q.interChapterLinkage : [],
      distractorLogics: Array.isArray(q.optionDistractors) ? q.optionDistractors : [],
      metadata: {
        hierarchy: {
          subject: subject || "Science",
          chapter: documentName || chosenTopicsList[0] || "General Chapter",
          subtopic: q.conceptTested || "Core Concept",
        },
        cognitiveSkill: q.cognitiveSkill || "Conceptual_Understanding",
        difficultyLevel: q.difficultyLevel || (chosenDifficulty === "Hard" ? "Level_3 (Challenging)" : chosenDifficulty === "Easy" ? "Level_1 (Board)" : "Level_2 (Standard)"),
        idealTimeSeconds: typeof q.idealTimeSeconds === "number" ? q.idealTimeSeconds : 60,
        interChapterLinkage: Array.isArray(q.interChapterLinkage) ? q.interChapterLinkage : [],
        trapTag: q.trapTag || "Conceptual_Recall",
        optionDistractors: Array.isArray(q.optionDistractors) ? q.optionDistractors : [],
      }
    }));
  } catch (aiErr: any) {
    console.warn("[Quiz Service] Quiz AI notice, using pedagogical fallback:", aiErr?.message || aiErr);
    const targetSubj = subject || "Science";
    questions = [
      {
        id: "q_fallback_1",
        question: `Which fundamental principle is central to understanding ${chosenTopicsList[0] || targetSubj}?`,
        options: [
          "Conservation and balance across states",
          "Linear proportionality only without constraints",
          "Static equilibrium with zero interactions",
          "Unconstrained energy creation"
        ],
        correctAnswer: 0,
        explanation: "In science and mathematics, governing principles rely on conservation laws and equilibrium constraints.",
        conceptTested: chosenTopicsList[0] || targetSubj,
        theoryTested: "Governing Conservation & Thermodynamic Axioms",
        calculationFormula: "Theoretical check",
        cognitiveCategory: "Theoretical Core",
        difficulty: chosenDifficulty,
        idealTimeSeconds: 45,
        trapTag: "Equilibrium_Boundary_Check",
        cognitiveSkill: "Conceptual_Understanding",
        interChapterLinkage: ["Fundamental Principles"],
        distractorLogics: [
          { optionIndex: 0, isCorrect: true, logic: "Correct: Conservation of matter/energy governs physical reactions." },
          { optionIndex: 1, isCorrect: false, logic: "Trap: Confusing linear proportionality with absolute laws." },
          { optionIndex: 2, isCorrect: false, logic: "Trap: Assuming static state instead of dynamic equilibrium." },
          { optionIndex: 3, isCorrect: false, logic: "Trap: Violates the 1st law of thermodynamics." }
        ],
        metadata: {
          hierarchy: { subject: targetSubj, chapter: chosenTopicsList[0] || targetSubj, subtopic: "Core Principles" },
          cognitiveSkill: "Conceptual_Understanding",
          difficultyLevel: "Level_1 (Board)",
          idealTimeSeconds: 45,
          interChapterLinkage: ["Fundamental Principles"],
          trapTag: "Equilibrium_Boundary_Check",
          optionDistractors: [
            { optionIndex: 0, isCorrect: true, logic: "Correct: Conservation of matter/energy governs physical reactions." },
            { optionIndex: 1, isCorrect: false, logic: "Trap: Confusing linear proportionality with absolute laws." },
            { optionIndex: 2, isCorrect: false, logic: "Trap: Assuming static state instead of dynamic equilibrium." },
            { optionIndex: 3, isCorrect: false, logic: "Trap: Violates the 1st law of thermodynamics." }
          ]
        }
      },
      {
        id: "q_fallback_2",
        question: `In standard curriculum problems for ${chosenTopicsList[0] || targetSubj}, what is the primary consideration during unit analysis?`,
        options: [
          "All physical and chemical parameters must be in consistent SI standard units",
          "Units can be omitted if variables are large",
          "Only the final answer requires unit specification",
          "Units do not affect exponential or logarithmic terms"
        ],
        correctAnswer: 0,
        explanation: "Standard problem-solving requires dimensional homogeneity and consistent SI units throughout.",
        conceptTested: "Dimensional Analysis & Precision",
        theoryTested: "Standardized Units & Calculations",
        calculationFormula: "SI Unit Homogeneity check",
        cognitiveCategory: "Calculations & Solving",
        difficulty: chosenDifficulty,
        idealTimeSeconds: 45,
        trapTag: "Unit_Conversion_Miss",
        cognitiveSkill: "Formula_Application",
        interChapterLinkage: ["Units and Measurements"],
        distractorLogics: [
          { optionIndex: 0, isCorrect: true, logic: "Correct: SI unit consistency is mandatory in all scientific equations." },
          { optionIndex: 1, isCorrect: false, logic: "Trap: Units must never be omitted regardless of number scale." },
          { optionIndex: 2, isCorrect: false, logic: "Trap: Omitting units in intermediate steps leads to calculation slips." },
          { optionIndex: 3, isCorrect: false, logic: "Trap: Arguments of transcendental functions must be dimensionless." }
        ],
        metadata: {
          hierarchy: { subject: targetSubj, chapter: chosenTopicsList[0] || targetSubj, subtopic: "Dimensional Analysis" },
          cognitiveSkill: "Formula_Application",
          difficultyLevel: "Level_1 (Board)",
          idealTimeSeconds: 45,
          interChapterLinkage: ["Units and Measurements"],
          trapTag: "Unit_Conversion_Miss",
          optionDistractors: [
            { optionIndex: 0, isCorrect: true, logic: "Correct: SI unit consistency is mandatory in all scientific equations." },
            { optionIndex: 1, isCorrect: false, logic: "Trap: Units must never be omitted regardless of number scale." },
            { optionIndex: 2, isCorrect: false, logic: "Trap: Omitting units in intermediate steps leads to calculation slips." },
            { optionIndex: 3, isCorrect: false, logic: "Trap: Arguments of transcendental functions must be dimensionless." }
          ]
        }
      }
    ];
  }

  return {
    questions: Array.isArray(questions) && questions.length > 0 ? questions : [],
    source: isFromDocument ? "document" : (activeTopicText ? "present_topic" : "fallback"),
    documentName: isFromDocument ? documentName : (activeTopicText ? `Part ${(activeTopicIndex || 0) + 1}: ${activeTopicText.split('\n')[0].replace(/#/g, '').trim()}` : documentName)
  };
}
