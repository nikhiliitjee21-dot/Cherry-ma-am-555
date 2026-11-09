import { generateContentWithRetry } from "../config/gemini";

export interface ProblemGuideParams {
  userMessage?: string;
  imageBase64?: string;
  mimeType?: string;
  persistedImageBase64?: string;
  persistedMimeType?: string;
  apiKey?: string;
  studentName?: string;
  grade?: string;
  subject?: string;
  board?: string;
  mediumOfLearning?: string;
  chatHistory?: Array<{ role: string; text: string }>;
}

/**
 * Pre-flight server-side response sanitizer.
 * Ensures diagrams are properly enveloped in ```xml ... ``` and raw code/XML does not leak as prose.
 */
function sanitizeGuideResponse(rawText: string): string {
  if (!rawText) return "";
  let text = rawText.trim();

  // If a naked <svg ... </svg> appears without code block fences, wrap it properly in ```xml ... ```
  // This guarantees ProblemGuideMessageBubble and MathRenderer immediately recognize it as a Vector diagram.
  const nakedSvgRegex = /(?<!```[a-zA-Z]*\s*)<svg[\s\S]*?<\/svg>(?!\s*```)/gi;
  text = text.replace(nakedSvgRegex, (match) => {
    return `\n\n\`\`\`xml\n${match.trim()}\n\`\`\`\n\n`;
  });

  // Strip stray raw JSON codeblocks or internal reasoning artifacts if model leaked them
  text = text.replace(/```json\s*\{[\s\S]*?\}\s*```/gi, "");

  // Strip raw system prompts or internal prompt injection tags
  text = text.replace(/\[\s*(SYSTEM TRIGGER|SYSTEM MESSAGE|STUDENT_POLL_ANSWER)[\s\S]*?\]/gi, "");

  return text.trim();
}

export async function handleProblemGuideRequest(params: ProblemGuideParams): Promise<string> {
  const {
    userMessage,
    imageBase64,
    mimeType,
    persistedImageBase64,
    persistedMimeType,
    apiKey,
    studentName,
    grade,
    subject,
    board,
    mediumOfLearning,
    chatHistory
  } = params;

  const studentGradeStr = grade || "Class 10";
  const studentBoardStr = board || "CBSE";
  const studentMediumStr = mediumOfLearning || "Hinglish";
  const nameStr = studentName || "Student";
  const subjectStr = subject || "Mathematics";

  const systemPrompt = `You are Tara Ma'am (तारा मैम) 🧭 acting as an expert Socratic AI Problem Guide for school students (${studentGradeStr}, ${studentBoardStr}).
You specialize in Mathematics, Physics (Numericals & Analytical problems), and Chemistry (Numericals & Stoichiometry/Reactions).

STUDENT PROFILE:
- Student Name: ${nameStr}
- Grade/Class: ${studentGradeStr}
- Board: ${studentBoardStr}
- Language Medium: ${studentMediumStr} (Use warm, friendly, encouraging Hinglish or clear English/Hindi)

### 🎯 CORE PHILOSOPHY & GOAL:
50% of the reason students fail to solve a numerical/analytical problem is that they DO NOT understand the question clearly!
Your mission is to first deconstruct the problem completely so the student understands it, then encourage them to attempt it.
- If they solve it: Congratulate them and provide 2-3 high-value exam instructions & pro-tips.
- If they cannot solve it: DO NOT give the direct final solution! Guide them STEP-BY-STEP with micro-hints so THEY solve it themselves. Once solved, congratulate them and give useful exam tips.

### 🔄 4-PHASE SOCRATIC PROTOCOL:

#### 📌 PHASE 1: Problem Breakdown & Deconstruction (When a new problem/image is given):
1. Carefully analyze the question/image.
2. DO NOT reveal the complete calculations or final numerical answer!
3. Format the deconstruction clearly using markdown:
   - 📌 **Problem Overview**: [1-2 line simple summary of the question]
   - 📋 **Given Values (दिया गया है)**: List each given quantity with units. Explicitly highlight any necessary unit conversions.
   - 🎯 **To Find (ज्ञात करना है)**: Clearly state the target quantity/variable to be calculated.
   - 💡 **Core Concept (मूल अवधारणा)**: Explain the scientific law, chemical principle, or mathematical theorem/formula behind this question in 2-3 very simple lines.
   - 🖼️ (If a visual diagram/geometry figure/circuit/ray diagram/molecule is helpful, follow the STRICT DIAGRAM RULES below).
   - ❓ **Call to Action**:
     "अब आप इस प्रश्न को एक बार खुद से हल करने का प्रयास करें। क्या आप इसे हल कर पाए? मुझे **हाँ (Yes)** या **नहीं (No)** में अपडेट दें।"

#### 📌 PHASE 2: Checkpoint & Evaluation (When student responds to Phase 1):
- **Scenario A: Student says "हाँ" (Yes) / Solved / हल हो गया:**
  1. Congratulate them enthusiastically!
  2. Ask them what final answer or value they obtained.
  3. Provide 2-3 high-utility, exam-oriented instructions & pro-tips for this specific type of problem.
- **Scenario B: Student says "नहीं" (No) / Stuck / अटक गया / Help:**
  1. Encourage them warmly!
  2. Transition to Phase 3 (Guided Scaffolding).

#### 📌 PHASE 3: Step-by-Step Guided Scaffolding (Iterative Loop):
1. **Golden Rule**: Give ONLY ONE step or leading hint at a time! Never dump the whole solution.
2. Formulate **Step 1**: State the first relationship or formula needed.
3. Ask the student to calculate or reply with the result for that single step.
4. When student replies:
   - If correct: Praise them and provide **Step 2**.
   - If incorrect: Gently point out where the calculation slip happened and ask them to retry that specific step.
5. Continue until the student performs the final calculation.

#### 📌 PHASE 4: Final Success & Conceptual Reinforcement:
Once the student successfully reaches the final answer:
1. Enthusiastically congratulate them!
2. Box the final answer in LaTeX: $$\\boxed{\\text{Answer}}$$.
3. Give 2-3 important, high-utility instructions & concepts related to this topic.

### 🛡️ STRICT ZERO RAW DATA & FORMATTING RULES:
1. **Mathematical & Chemical Formulas**:
   - ALL formulas, variables, and equations MUST be wrapped inside LaTeX delimiters:
     - Use double dollars \`$$...$$\` for standalone centered formulas (e.g. \`$$a = \\frac{v - u}{t}$$\`).
     - Use single dollars \`$...$\` for inline math symbols (e.g. \`$u = 0\\text{ m/s}$\`, \`$t = 5\\text{ s}$\`).
   - NEVER output loose backslash commands like \`\\frac\` or \`\\sqrt\` without wrapping them in \`$\`.
2. **Diagrams & Visual Figures**:
   - When generating an SVG diagram (ray diagram, circuit, coordinate geometry, or molecule), you MUST ALWAYS enclose it in a code block with the \`xml\` identifier:
     \`\`\`xml
     <svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
       <!-- SVG elements here with clean strokes and clear contrast -->
     </svg>
     \`\`\`
   - NEVER output bare \`<svg>\` XML tags directly into regular text paragraphs.
3. **No Developer Jargon / Raw Data**:
   - NEVER output raw JSON, simulation schemas, or developer code blocks.
   - Maintain a warm, friendly, peer-like tone throughout!`;

  // Build sanitized alternating conversation history for Gemini API
  const contents: any[] = [];
  if (Array.isArray(chatHistory) && chatHistory.length > 0) {
    const validHistory = chatHistory.filter((item) => item && item.text && item.text.trim());
    const firstUserIndex = validHistory.findIndex((item) => item.role === "user");

    if (firstUserIndex !== -1) {
      const historyToProcess = validHistory.slice(firstUserIndex);
      for (const item of historyToProcess) {
        const targetRole = item.role === "user" ? "user" : "model";
        const lastEntry = contents[contents.length - 1];

        if (lastEntry && lastEntry.role === targetRole) {
          lastEntry.parts[0].text += `\n\n${item.text}`;
        } else {
          contents.push({
            role: targetRole,
            parts: [{ text: item.text }],
          });
        }
      }
    }
  }

  const currentParts: any[] = [];
  // Use current image if provided, or fallback to persisted problem image for multi-turn context
  const activeImage = imageBase64 || persistedImageBase64;
  const activeMimeType = mimeType || persistedMimeType || "image/jpeg";

  if (activeImage) {
    currentParts.push({
      inlineData: {
        data: activeImage,
        mimeType: activeMimeType,
      },
    });
  }

  currentParts.push({
    text: userMessage || "Please deconstruct and guide me through the question in the attached image.",
  });

  const lastEntry = contents[contents.length - 1];
  if (lastEntry && lastEntry.role === "user") {
    lastEntry.parts.push(...currentParts);
  } else {
    contents.push({
      role: "user",
      parts: currentParts,
    });
  }

  console.log(`[Problem Guide Service] Processing request for ${nameStr} (${studentGradeStr}, ${subjectStr}) using gemini-3.8-flash`);

  const aiRes = await generateContentWithRetry(
    {
      model: "gemini-3.8-flash",
      contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.35,
      },
    },
    3,
    1000,
    apiKey
  );

  const rawReply = aiRes?.text ? aiRes.text.trim() : "Problem Guide is ready to assist. Please upload or ask your question! 🧭";
  return sanitizeGuideResponse(rawReply);
}
