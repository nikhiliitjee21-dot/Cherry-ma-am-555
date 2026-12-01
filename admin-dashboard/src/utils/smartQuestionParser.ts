/**
 * smartQuestionParser.ts
 * Intelligent Rule-Based Parser to automatically convert unformatted or copied text
 * from PDFs, NCERT books, ChatGPT, or Word documents into structured question models.
 * 
 * Supports:
 * 1. Multiple Choice Questions (4 Options A/B/C/D + Correct Key + Explanation)
 * 2. Assertion-Reasoning Questions (Assertion A + Reason R + Standard Options)
 * 3. Descriptive Blueprint Mother Questions (Statement + Step Hint + Working Steps)
 * 4. Automatic ASCII/Unicode Math Normalization (^2 -> ², sqrt -> √, alpha -> α, theta -> θ)
 */

export interface ParsedQuestionResult {
  rawInput: string;
  questionType: "mcq" | "assertion_reason" | "descriptive";
  statement: string;
  topic?: string;
  chapter?: string;
  cbseYearTag?: string;
  marks?: number;

  // MCQ specific
  options?: { label: "A" | "B" | "C" | "D"; text: string }[];
  correctOption?: "A" | "B" | "C" | "D";

  // Assertion-Reasoning specific
  assertionText?: string;
  reasonText?: string;

  // Pedagogical diagnostics
  hint?: string;
  explanation?: string;
  formulaNote?: string;
  modelSolutionSteps?: string[];
  sillyTrapWarning?: string;
}

/**
 * Normalizes common copy-paste ASCII math conventions into clean readable symbols.
 * Example: "x^2 - 5x + 6 = 0" -> "x² - 5x + 6 = 0"
 * Example: "sqrt(3) + alpha" -> "√3 + α"
 */
export function normalizeMathShortcuts(text: string): string {
  if (!text) return "";

  let cleaned = text
    // Remove soft hyphens and word-split PDF line breaks: "polyno-\nmial" -> "polynomial"
    .replace(/(\w+)-\s*\n\s*(\w+)/g, "$1$2")
    // Normalize Unicode spaces
    .replace(/[\u00A0\u1680\u2000-\u200B\u202F\u205F\u3000]/g, " ");

  // Powers and Exponents
  cleaned = cleaned
    .replace(/\^2\b/g, "²")
    .replace(/\^3\b/g, "³")
    .replace(/\^4\b/g, "⁴")
    .replace(/\^0\b/g, "⁰")
    .replace(/\^1\b/g, "¹")
    .replace(/\^n\b/g, "ⁿ")
    .replace(/\^x\b/g, "ˣ")
    .replace(/\^y\b/g, "ʸ");

  // Roots: Use simple √5 for simple numbers/letters, and √(a+b) for compound expressions
  cleaned = cleaned
    .replace(/\\sqrt\{([^}]+)\}/g, (_m, p1) => /^[\da-zA-Z]+$/.test(p1.trim()) ? `√${p1.trim()}` : `√(${p1.trim()})`)
    .replace(/sqrt\(([^)]+)\)/gi, (_m, p1) => /^[\da-zA-Z]+$/.test(p1.trim()) ? `√${p1.trim()}` : `√(${p1.trim()})`)
    .replace(/\bsqrt\s*(\d+|[a-zA-Z])/gi, "√$1");

  // Fractions
  cleaned = cleaned
    .replace(/\\frac\{1\}\{2\}/g, "½")
    .replace(/\\frac\{1\}\{4\}/g, "¼")
    .replace(/\\frac\{3\}\{4\}/g, "¾")
    .replace(/\b1\/2\b/g, "½")
    .replace(/\b1\/4\b/g, "¼")
    .replace(/\b3\/4\b/g, "¾");

  // Greek Math Symbols (Whole word boundaries)
  cleaned = cleaned
    .replace(/\balpha\b/gi, "α")
    .replace(/\bbeta\b/gi, "β")
    .replace(/\bgamma\b/gi, "γ")
    .replace(/\bdelta\b/gi, "Δ")
    .replace(/\btheta\b/gi, "θ")
    .replace(/\bpi\b/gi, "π")
    .replace(/\blambda\b/gi, "λ")
    .replace(/\bmu\b/gi, "μ")
    .replace(/\bsigma\b/gi, "σ")
    .replace(/\bomega\b/gi, "ω");

  // Math Operators and Relations
  cleaned = cleaned
    .replace(/\+\/-/g, "±")
    .replace(/<=\s*/g, "≤ ")
    .replace(/>=\s*/g, "≥ ")
    .replace(/!=\s*/g, "≠ ")
    .replace(/~=\s*/g, "≈ ")
    .replace(/\s*->\s*/g, " → ")
    .replace(/\s*<->\s*/g, " ⇌ ")
    .replace(/\bdeg(?:rees?)?\b/gi, "°");

  return cleaned.trim();
}

/**
 * Helper to match sequential options in order (A -> B -> C -> D or 1 -> 2 -> 3 -> 4).
 * This prevents question numbers like "2. If HCF..." from being mistaken for Option 2 (B).
 */
function extractSequentialOptions(text: string): {
  options: { label: "A" | "B" | "C" | "D"; text: string }[];
  firstOptionIndex: number;
} | null {
  // Try Letter-based options first: (A), [A], A., A), A:, or A followed by space
  const patternA = /(?:^|\n|\s{2,})(?:\([Aa]\)|\[[Aa]\]|[Aa][\.\):]|\b[Aa]\b\s*[-–.]?)\s*(?:-\s+)?([^\n]+)/;
  const matchA = patternA.exec(text);

  if (matchA && typeof matchA.index === "number") {
    const startB = matchA.index + matchA[0].length;
    const subB = text.substring(startB);
    const patternB = /(?:^|\n|\s{2,})(?:\([Bb]\)|\[[Bb]\]|[Bb][\.\):]|\b[Bb]\b\s*[-–.]?)\s*(?:-\s+)?([^\n]+)/;
    const matchB = patternB.exec(subB);

    if (matchB) {
      const startC = startB + matchB.index + matchB[0].length;
      const subC = text.substring(startC);
      const patternC = /(?:^|\n|\s{2,})(?:\([Cc]\)|\[[Cc]\]|[Cc][\.\):]|\b[Cc]\b\s*[-–.]?)\s*(?:-\s+)?([^\n]+)/;
      const matchC = patternC.exec(subC);

      const startD = matchC ? startC + matchC.index + matchC[0].length : startC;
      const subD = text.substring(startD);
      const patternD = /(?:^|\n|\s{2,})(?:\([Dd]\)|\[[Dd]\]|[Dd][\.\):]|\b[Dd]\b\s*[-–.]?)\s*(?:-\s+)?([^\n]+)/;
      const matchD = patternD.exec(subD);

      return {
        options: [
          { label: "A", text: cleanOptionText(matchA[1]) },
          { label: "B", text: cleanOptionText(matchB[1]) },
          { label: "C", text: matchC ? cleanOptionText(matchC[1]) : "Option C" },
          { label: "D", text: matchD ? cleanOptionText(matchD[1]) : "Option D" },
        ],
        firstOptionIndex: matchA.index,
      };
    }
  }

  // Fallback: Number-based options: (1), [1], 1., 1), 1: followed sequentially by 2., 3., 4.
  const pattern1 = /(?:^|\n|\s{2,})(?:\(1\)|\[1\]|1[\.\):])\s*(?:-\s+)?([^\n]+)/;
  const match1 = pattern1.exec(text);

  if (match1 && typeof match1.index === "number") {
    const start2 = match1.index + match1[0].length;
    const sub2 = text.substring(start2);
    const pattern2 = /(?:^|\n|\s{2,})(?:\(2\)|\[2\]|2[\.\):])\s*(?:-\s+)?([^\n]+)/;
    const match2 = pattern2.exec(sub2);

    if (match2) {
      const start3 = start2 + match2.index + match2[0].length;
      const sub3 = text.substring(start3);
      const pattern3 = /(?:^|\n|\s{2,})(?:\(3\)|\[3\]|3[\.\):])\s*(?:-\s+)?([^\n]+)/;
      const match3 = pattern3.exec(sub3);

      const start4 = match3 ? start3 + match3.index + match3[0].length : start3;
      const sub4 = text.substring(start4);
      const pattern4 = /(?:^|\n|\s{2,})(?:\(4\)|\[4\]|4[\.\):])\s*(?:-\s+)?([^\n]+)/;
      const match4 = pattern4.exec(sub4);

      return {
        options: [
          { label: "A", text: cleanOptionText(match1[1]) },
          { label: "B", text: cleanOptionText(match2[1]) },
          { label: "C", text: match3 ? cleanOptionText(match3[1]) : "Option C" },
          { label: "D", text: match4 ? cleanOptionText(match4[1]) : "Option D" },
        ],
        firstOptionIndex: match1.index,
      };
    }
  }

  return null;
}

/**
 * Intelligent Parser to convert any pasted raw text into structured question fields.
 */
export function parseSmartQuestion(rawText: string): ParsedQuestionResult {
  const normalized = normalizeMathShortcuts(rawText || "");
  const lines = normalized.split("\n").map((l) => l.trim()).filter(Boolean);

  const result: ParsedQuestionResult = {
    rawInput: rawText,
    questionType: "descriptive",
    statement: "",
  };

  if (lines.length === 0) {
    return result;
  }

  // 1. Detect CBSE Exam Tag and Marks
  const marksMatch = normalized.match(/\[?(\d+)\s*(?:Marks?|M)\b\]?/i);
  if (marksMatch) {
    result.marks = parseInt(marksMatch[1], 10);
  }

  const cbseYearMatch = normalized.match(/\[?(CBSE\s+(?:20\d\d|Standard|All\s+India|Compt|Sample)[^\]\)\n]*)\]?/i);
  if (cbseYearMatch) {
    result.cbseYearTag = cbseYearMatch[1].trim();
  }

  // 2. Detect Assertion-Reasoning Question
  const isAssertionReason =
    /(?:Assertion\s*(?:\(A\))?|Statement\s*1\s*\(Assertion\))/i.test(normalized) &&
    /(?:Reason\s*(?:\(R\))?|Statement\s*2\s*\(Reason\))/i.test(normalized);

  if (isAssertionReason) {
    result.questionType = "assertion_reason";
    result.marks = 1;

    const assertMatch = normalized.match(/(?:Assertion\s*(?:\(A\))?|Statement\s*1\s*\(Assertion\))\s*[:.-]?\s*([^\n]+(?:\n(?!(?:Reason|Statement\s*2|\(?[A-D]\)|Ans)).+)*)/i);
    const reasonMatch = normalized.match(/(?:Reason\s*(?:\(R\))?|Statement\s*2\s*\(Reason\))\s*[:.-]?\s*([^\n]+(?:\n(?!(?:\(?[A-D]\)|Ans|Explanation)).+)*)/i);

    result.assertionText = assertMatch ? assertMatch[1].trim() : "";
    result.reasonText = reasonMatch ? reasonMatch[1].trim() : "";
    result.statement = `Assertion (A): ${result.assertionText}\nReason (R): ${result.reasonText}`;
  }

  // 3. Detect Multiple Choice Options (A, B, C, D)
  const sequentialOptions = extractSequentialOptions(normalized);

  if (sequentialOptions && result.questionType !== "assertion_reason") {
    result.questionType = "mcq";
    result.marks = result.marks || 1;
    result.options = sequentialOptions.options;
  }

  // 4. Detect Answer / Correct Key
  const ansMatch = normalized.match(/(?:Ans(?:wer)?|Correct(?:\s+Option)?|Key)\s*[:=-]?\s*\(?([A-Da-d1-4])\)?/i);
  if (ansMatch) {
    const rawKey = ansMatch[1].toUpperCase();
    if (rawKey === "1") result.correctOption = "A";
    else if (rawKey === "2") result.correctOption = "B";
    else if (rawKey === "3") result.correctOption = "C";
    else if (rawKey === "4") result.correctOption = "D";
    else if (["A", "B", "C", "D"].includes(rawKey)) {
      result.correctOption = rawKey as "A" | "B" | "C" | "D";
    }
  }

  // 5. Detect Explanation / Solution
  const explMatch = normalized.match(/(?:Explanation|Solution|Sol|Working|Reasoning)\s*[:=-]\s*([^\n]+(?:\n(?!(?:Hint|Formula|Note|CBSE|$)).+)*)/i);
  if (explMatch) {
    result.explanation = explMatch[1].trim();
  }

  // 6. Detect Hint / Formula note / Silly Trap
  const hintMatch = normalized.match(/(?:Hint|Formula(?:\s+Note)?|Memory\s+Anchor|Note)\s*[:=-]\s*([^\n]+(?:\n(?!(?:Explanation|Solution|Ans|$)).+)*)/i);
  if (hintMatch) {
    result.hint = hintMatch[1].trim();
    result.formulaNote = result.hint;
  }

  const trapMatch = normalized.match(/(?:Trap|Common\s+Mistake|Pitfall|Watch\s+out)\s*[:=-]\s*([^\n]+)/i);
  if (trapMatch) {
    result.sillyTrapWarning = trapMatch[1].trim();
  }

  // 7. Extract Statement (Everything before options, explanation, or answers)
  if (result.questionType !== "assertion_reason") {
    let statementText = normalized;

    // Cut off at the first option
    if (sequentialOptions) {
      statementText = statementText.substring(0, sequentialOptions.firstOptionIndex);
    } else {
      // Cut off at Answer or Solution
      const cutMatch = statementText.match(/(?:Ans(?:wer)?|Solution|Explanation|Hint)\s*[:=-]/i);
      if (cutMatch && typeof cutMatch.index === "number") {
        statementText = statementText.substring(0, cutMatch.index);
      }
    }

    // Strip CBSE Year tags and Marks anywhere in the header
    statementText = statementText
      .replace(/\[?(?:CBSE\s+(?:20\d\d|Standard|All\s+India|Compt|Sample)[^\]\)\n]*)\]?/gi, "")
      .replace(/\[?\d+\s*(?:Marks?|M)\]?/gi, "")
      .trim();

    // Clean leading Question labels: "Q1.", "Q.15", "Question 1:", "1.", "(1)"
    statementText = statementText
      .replace(/^(?:Q(?:uestion)?\.?\s*\d+[\s:.-]*|\d+[\s:.-]+|\(\d+\)\s*)/i, "")
      .trim();

    result.statement = statementText || lines[0];
  }

  // 8. If descriptive question, break explanation or working into solution steps
  if (result.questionType === "descriptive" && result.explanation) {
    const steps = result.explanation
      .split(/(?:Step\s*\d+\s*[:.-]|\n(?=\d+\.))/i)
      .map((s) => s.trim())
      .filter(Boolean);

    if (steps.length > 1) {
      result.modelSolutionSteps = steps;
    } else {
      result.modelSolutionSteps = [result.explanation];
    }
  }

  return result;
}

/**
 * Strips trailing answer keys or trailing options that might have merged on a single line.
 */
function cleanOptionText(text: string): string {
  return text
    .replace(/\s*(?:Ans(?:wer)?|Correct|Explanation|Sol).*$/i, "")
    .trim();
}
