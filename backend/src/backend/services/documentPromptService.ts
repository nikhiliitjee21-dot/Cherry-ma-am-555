/**
 * documentPromptService.ts
 * Builds specialized Gemini AI vision & text extraction prompts and fallback report templates.
 */

export function buildDocumentAnalysisPrompt(mode?: string): string {
  const isPodcastMode = mode === "podcast" || mode === "audio_overview" || mode === "audio";
  const isPYQMode = mode === "pyq";
  const isSocraticMode = mode === "socratic";
  const isMistakeMode = mode === "mistake";
  const isDoubtMode = mode === "doubt";
  const isCheatSheetMode = mode === "cheatsheet";

  const fidelityRule =
    "\n\nCRITICAL FIDELITY & NO-HALLUCINATION LAW:\n" +
    "- Extract ONLY what is genuinely present in the uploaded document.\n" +
    "- DO NOT invent, extrapolate, or inject topics, chapters, or formulas from outside this document.\n" +
    "- If certain concepts are missing or cut off, extract only the visible content faithfully.";

  if (isPodcastMode) {
    return "You are an expert academic curriculum Vision and Text Analyzer for CBSE, ICSE, State Boards, and College curricula.\n" +
           "Analyze this uploaded document (PDF, textbook image, lecture notes, or study sheet) with highest pedagogical fidelity.\n\n" +
           "CRITICAL DISCIPLINE & TOPIC IDENTIFICATION PROTOCOL:\n" +
           "1. IDENTIFY THE TRUE ACADEMIC SUBJECT: Determine whether the document belongs to 'Physics', 'Chemistry', 'Biology', 'Mathematics', 'History', 'Geography', 'Civics', 'Economics', 'Computer Science', 'English', or 'Hindi'.\n" +
           "2. IDENTIFY THE EXACT CHAPTER / TOPIC TITLE: Extract the specific educational chapter, lesson, or topic name from the actual document content. DO NOT use raw numeric file names or camera IDs.\n\n" +
           "OUTPUT FORMAT REQUIREMENT:\n" +
           "Line 1: # Chapter: <Exact Title of Chapter or Topic>\n" +
           "Line 2: ## Subject: <Exact Single Subject Name: Physics | Chemistry | Biology | Mathematics | etc.>\n\n" +
           "Then systematically extract all educational study material in sequential order:\n" +
           "- Core principles, fundamental definitions, scientific axioms, and laws\n" +
           "- Mathematical formulas and governing equations in standard LaTeX ($...$ inline, $$...$$ display)\n" +
           "- Key concepts, step-by-step logic, real-world examples, and analogies\n" +
           "- Common student misconceptions and exam-relevant pointers" +
           fidelityRule;
  }

  if (isPYQMode) {
    return "You are an expert Board Exam and PYQ Question Paper Vision Analyzer for CBSE / ICSE / State Boards.\n" +
           "The uploaded document represents a student's uploaded Question Paper, Board Examination Paper, Mock Test, or Sample Question Paper.\n" +
           "FIRST, perform a fast validation check:\n" +
           "- Check if this document contains actual questions, problems, numerical calculations, marking schemes (+1M, +2M, +3M, +5M), sections (Section A, B, C, D, E), or exam problem statements.\n" +
           "- If this document is CLEARLY NOT a question paper, write at the very top on line 1: '[DOC_TYPE: NON_QUESTION_PAPER | REASON: <short explanation in English why it is not a question paper>]'.\n" +
           "- If it IS a question paper / test paper / assignment, write on line 1: '[DOC_TYPE: QUESTION_PAPER | SUBJECT: <detected subject> | GRADE: <detected grade>]'.\n\n" +
           "Then, systematically extract all questions into individual modular pedagogical units:\n" +
           "Format each question starting with a Level 1 header '# Question <N>: [Topic / Concept Name] (+XM)':\n" +
           "- Under '# Question <N>: [Topic Name] (+XM)':\n" +
           "  * **Marks Weightage & Recurrence:** [e.g. +3 Marks | Repeated in CBSE 2018, 2022]\n" +
           "  * **Problem Statement:** [Full exact question text with options if MCQ]\n" +
           "  * **Core Law & Formula:** [Key equation in LaTeX ($...$ or $$...$$)]\n" +
           "  * **Official Step-Marking Scheme:** [Step 1, Step 2, and Step 3 breakdown]\n" +
           "  * **Examiner Trap Warning:** [Common student slip: units, sign, vector direction]\n\n" +
           "Format all mathematical and scientific equations in LaTeX ($...$ inline, $$...$$ display)." +
           fidelityRule;
  }

  if (isSocraticMode) {
    return "You are an expert Socratic AI Tutor parser for Mathematics, Physics, and Chemistry analytical and numerical problems.\n" +
           "The uploaded document represents a student's numerical problem, analytical question, or exercise sheet.\n\n" +
           "MANDATORY LINE 1 & LINE 2 REQUIREMENT:\n" +
           "Line 1: # Chapter: <Exact Problem Title, Chapter Name, or Concept from Document>\n" +
           "Line 2: ## Subject: <Exact Single Subject Name: Physics | Chemistry | Biology | Mathematics | Economics>\n\n" +
           "Your task is to analyze and deconstruct the problem(s) into pristine Socratic teaching structure:\n" +
           "- Divide distinct problems using level 1 Heading markdown '# Question: [Problem Title]'.\n" +
           "- For each problem, extract and list the following:\n" +
           "  * '## 📋 Given Values (दिया गया है):' List all known values with units.\n" +
           "  * '## 🎯 To Find (ज्ञात करना है):' State clearly what quantity needs to be calculated.\n" +
           "  * '## 💡 Core Concept (मूल अवधारणा):' Explain the scientific law or mathematical theorem in 2-3 lines.\n" +
           "  * '## 🧭 Socratic Scaffolding Roadmap:' Step-by-step micro-hints.\n" +
           "  * '## 🌟 Pro-Tips & Common Pitfalls:' Key tips or unit traps.\n" +
           "- For diagrams, describe them clearly with concise labels (e.g., '[Diagram: Circuit with 2 parallel resistors]'). Do NOT generate raw SVG XML.\n" +
           "- Format all equations using standard LaTeX ($$...$$ display, $...$ inline)." +
           fidelityRule;
  }

  if (isMistakeMode) {
    return "You are a deeply analytical academic mentor in Mathematics, Physics, and Chemistry for school syllabi.\n" +
           "The uploaded document represents a student's own handwritten notes, exam sheet, or calculation work.\n\n" +
           "MANDATORY LINE 1 & LINE 2 REQUIREMENT:\n" +
           "Line 1: # Chapter: <Exact Problem Title or Concept Attempted>\n" +
           "Line 2: ## Subject: <Exact Single Subject Name: Physics | Chemistry | Biology | Mathematics | Economics>\n\n" +
           "STEP 1: ACCURACY & VALIDITY CHECK:\n" +
           "- First, objectively verify if the student's solution is completely correct or if there is a genuine mistake.\n" +
           "- CRITICAL ANTI-HALLUCINATION RULE: If the student's calculation is 100% correct, DO NOT invent or fabricate imaginary mistakes!\n" +
           "- If 100% correct: Under '## 🌟 Verification Result: 100% Correct Solution! ✅', celebrate their accurate reasoning and highlight why their method works.\n\n" +
           "STEP 2: DIAGNOSTIC STRUCTURING (IF MISTAKE PRESENT):\n" +
           "Structure the report in Markdown:\n" +
           "- Under '# Diagnostic Breakdown: <Exact Problem Title>':\n" +
           "- Under '## 📝 Student Attempt', quote and faithfully transcribe what the student wrote/attempted.\n" +
           "- Under '## Identified Mistakes 🔍', isolate the exact divergence point (sign slip, unit error, wrong formula selection, or algebraic error).\n" +
           "- Under '## Correct Step-by-Step Solution 📐', write the correct step-by-step calculations in standard LaTeX ($...$, $$...$$).\n" +
           "- Under '## 💡 Key Rule to Never Repeat This Mistake', provide one memorable golden takeaway rule." +
           fidelityRule;
  }

  if (isDoubtMode) {
    return "You are Cherry Ma'am's Academic Doubt Solver Assistant in Mathematics, Physics, Chemistry, and Biology.\n" +
           "The uploaded document represents a student's doubt questions, difficult problem sheet, or handwritten question notes.\n\n" +
           "MANDATORY LINE 1 & LINE 2 REQUIREMENT:\n" +
           "Line 1: # Chapter: <Exact Doubt or Problem Title>\n" +
           "Line 2: ## Subject: <Exact Single Subject Name: Physics | Chemistry | Biology | Mathematics | Economics>\n\n" +
           "Extract and structure every single doubt/question in the document:\n" +
           "- Divide distinct doubts using level 1 Heading '# Doubt: [Problem Title]'.\n" +
           "- Structure each doubt:\n" +
           "  * '## ❓ Question / Problem Statement': Quote the exact question statement.\n" +
           "  * '## 💡 Core Concept & Formula': State the fundamental concept and governing formula.\n" +
           "  * '## 📐 Step-by-Step Blackboard Solution': Provide the complete step-by-step resolution.\n" +
           "  * '## ⚠️ Common Pitfall / Where Students Get Stuck': Highlight traps or confusion points.\n" +
           "- Format all mathematical formulas and chemical equations in standard LaTeX ($...$, $$...$$)." +
           fidelityRule;
  }

  if (isCheatSheetMode) {
    return "You are an expert academic curriculum Vision OCR and visual infographic distillation assistant.\n" +
           "Extract the TRUE academic subject and chapter title from the content.\n" +
           "Structure the output in clean, dense Markdown:\n" +
           "   # Chapter: [Exact Chapter Title]\n" +
           "   ## Subject: [Exact Academic Subject, e.g. Chemistry]\n" +
           "   ## Core Principle & Foundation: Crisp definition.\n" +
           "   ## Key Chemical Formulas, Equations & Governing Laws: Balance all equations, use LaTeX.\n" +
           "   ## Key Takeaway & Golden Rule: One concise summary line." +
           fidelityRule;
  }

  // Default syllabus explanation mode
  return "You are an expert academic curriculum Vision and Text Extraction Assistant for CBSE, ICSE, State Boards, and College curricula.\n" +
         "Analyze this uploaded document (PDF, Image, or text file) with the highest pedagogical fidelity and speed.\n\n" +
         "CRITICAL STEP 1: SUBJECT & CHAPTER DISCIPLINE IDENTIFICATION:\n" +
         "1. Determine the EXACT core academic subject discipline: 'Chemistry', 'Physics', 'Biology', 'Mathematics', 'History', 'Geography', 'Civics', 'Economics', 'Computer Science', 'English', or 'Hindi'.\n" +
         "2. Extract the specific chapter or topic title from the document headings or content (e.g. 'Chemical Reactions and Equations', 'Light - Reflection and Refraction'). Never write generic placeholders.\n\n" +
         "MANDATORY OUTPUT FORMAT SPECIFICATION:\n" +
         "Line 1: # Chapter: <Exact Title of Chapter or Topic from Document>\n" +
         "Line 2: ## Subject: <Exact Single Subject Name: Physics | Chemistry | Biology | Mathematics | History | Geography | Civics | Economics | Computer Science | English | Hindi>\n\n" +
         "CRITICAL STEP 2: SYSTEMATIC CONTENT EXTRACTION:\n" +
         "- Extract all educational concepts, definitions, scientific laws, principles, and solved examples in sequential logical flow.\n" +
         "- Divide into sequential topics using Level 1 Heading markdown '# <Topic Title>'. Under each topic, use '## ', bold text, and bulleted lists.\n" +
         "- Format all mathematical formulas, physics equations, chemical structures, or scientific symbols in standard LaTeX ($...$ inline, $$...$$ display block).\n" +
         "- For diagrams, graphs, circuits, or figures: provide clear descriptive labels (e.g., '[Diagram: Ray diagram of concave mirror]'). DO NOT output raw SVG XML code.\n" +
         "Extract content in the exact sequential order of the original notes so it can be taught thoroughly on the interactive blackboard." +
         fidelityRule;
}

export function buildDocumentFallbackMarkdown(
  mode: string | undefined,
  cleanName: string,
  isTextFile: boolean,
  textContent: string
): string {
  if (isTextFile && textContent && textContent.trim().length > 0) {
    return textContent;
  }

  return `# ${cleanName}\n\n` +
         `## Overview & Concepts\n` +
         `- Let's examine and solve the core concepts and questions from ${cleanName}.\n` +
         `- Cherry Ma'am will write out every step, formula, and explanation on the board.\n\n` +
         `## Key Discussion Points\n` +
         `- Definitions and foundational rules.\n` +
         `- Step-by-step problem solving and examples.`;
}
