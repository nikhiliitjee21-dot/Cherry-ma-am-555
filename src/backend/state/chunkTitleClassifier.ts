/**
 * chunkTitleClassifier.ts
 * Robust, pedagogical title classifier and disambiguation engine for Socratic chunks.
 *
 * Prevents "Worked Numerical" and practice problem chunks from inheriting stale
 * "Derivation" or theoretical parent section titles.
 *
 * Strict < 150 LOC, 100% modular.
 */

export interface ChunkTitleContext {
  block: string;
  chunkIndex: number;
  activeSectionTitle: string;
  mainChapterTitle?: string;
}

export interface ChunkTitleResult {
  title: string;
  newActiveSectionTitle: string;
  isNumerical: boolean;
}

const NUMERICAL_HEADER_REGEX = /^(?:#+\s*)?(?:Example|Worked\s*Example|Problem|Worked\s*Numerical|Numerical|Practice\s*Question|Q\.)\s*(?:\d+)?[:.-]?/i;
const PROBLEM_BODY_TRIGGER_REGEX = /\b(?:Calculate|Compute|Determine|Find\s+the|Given(?:\s+data)?|To\s*Find|A\s+body|A\s+particle|A\s+force|A\s+mass|A\s+car|An\s+object)\b/i;
const UNIT_VALUE_REGEX = /\b\d+(?:\.\d+)?\s*(?:m\/s(?:[\^²]2)?|km\/h|kg|g|m|cm|mm|s|sec|N|J|W|V|A|Hz|Pa|mol|K|rad|ohms?|Ω)\b/i;

export function isNumericalOrProblemBlock(block: string): boolean {
  if (!block || !block.trim()) return false;
  if (NUMERICAL_HEADER_REGEX.test(block.trim())) return true;
  if (/Given\b/i.test(block) && /To\s*Find\b/i.test(block)) return true;
  if (/^(?:Given|To\s*Find|Calculation|Solution)\b/i.test(block.trim())) return true;
  return PROBLEM_BODY_TRIGGER_REGEX.test(block) && UNIT_VALUE_REGEX.test(block);
}

export function sanitizeParentTitle(parent: string): string {
  return parent.replace(/^#+\s*/, "").replace(/[*_$]/g, "").trim();
}

export function resolveSocraticChunkTitle(ctx: ChunkTitleContext): ChunkTitleResult {
  const { block, chunkIndex, activeSectionTitle } = ctx;
  const blockLines = block.split("\n");
  const firstLine = (blockLines[0] || "").trim();
  const cleanFirstLine = firstLine.replace(/^#+\s*/, "").replace(/[*_]/g, "").trim();

  const isMathLine = /^\s*(?:\$\$|\\\[|\\begin\{|\\ce\{)/.test(cleanFirstLine) || cleanFirstLine.startsWith("$$");
  const isTableLine = cleanFirstLine.startsWith("|") || cleanFirstLine.endsWith("|") || /^\s*\|.*\|\s*$/.test(firstLine);
  const isCodeLine = firstLine.startsWith("```") || cleanFirstLine.startsWith("```");
  const stepMatch = cleanFirstLine.match(/^(Step\s*\d+[^:.]*|Given[^:.]*|To\s*Find[^:.]*|Calculation[^:.]*|Solution[^:.]*):?/i);

  const isNumerical = isNumericalOrProblemBlock(block);
  let parent = sanitizeParentTitle(activeSectionTitle);
  const parentIsDerivation = /\b(?:Derivation|Proof|Theorem\s*Proof)\b/i.test(parent);

  // 1. Direct Markdown Header
  if (firstLine.startsWith("#") && !isMathLine) {
    const headerTitle = cleanFirstLine.replace(/[$]/g, "").trim();
    return {
      title: headerTitle,
      newActiveSectionTitle: headerTitle,
      isNumerical,
    };
  }

  // 2. Numerical / Problem Block (Prevents stale Derivation inheritance!)
  if (isNumerical) {
    let cleanParent = parent;
    if (parentIsDerivation) {
      // Strip "Derivation of" to isolate core subject (e.g. "Work-Energy Theorem")
      cleanParent = parent.replace(/\b(?:Derivation|Proof)\s*(?:of)?\s*/i, "").trim();
    }

    let title: string;
    if (stepMatch) {
      title = cleanParent ? `${cleanParent}: ${stepMatch[1]}` : `Worked Numerical: ${stepMatch[1]}`;
    } else if (NUMERICAL_HEADER_REGEX.test(cleanFirstLine)) {
      title = cleanFirstLine.replace(/[$]/g, "").trim();
    } else {
      title = cleanParent ? `${cleanParent}: Worked Numerical` : "Worked Numerical: Problem Setup";
    }

    return {
      title,
      newActiveSectionTitle: cleanParent ? `${cleanParent}: Worked Example` : "Worked Example",
      isNumerical: true,
    };
  }

  // 3. Step-by-Step Match in non-numerical block
  if (stepMatch) {
    const isProblemStep = /Given|To\s*Find|Calculation|Solution/i.test(stepMatch[1]) || UNIT_VALUE_REGEX.test(block);
    let stepParent = parent;
    if (isProblemStep && parentIsDerivation) {
      stepParent = parent.replace(/\b(?:Derivation|Proof)\s*(?:of)?\s*/i, "").trim();
    }

    const hasMathOrSymbols = cleanFirstLine.includes("\\") || cleanFirstLine.includes("=") || cleanFirstLine.includes("$");
    const stepLabel = (hasMathOrSymbols || cleanFirstLine.length > 45 ? stepMatch[1] : cleanFirstLine)
      .replace(/[:.]\s*$/, "")
      .replace(/[$]/g, "")
      .trim();

    return {
      title: stepParent ? `${stepParent}: ${stepLabel}` : stepLabel,
      newActiveSectionTitle: isProblemStep ? (stepParent ? `${stepParent}: Worked Example` : "Worked Example") : activeSectionTitle,
      isNumerical: isProblemStep,
    };
  }

  // 4. Lead-in Subject Phrase
  const isList = /^[-*•]|\d+[\.)]|^\([a-z0-9]+\)|^[a-z]\)/i.test(firstLine);
  const leadInSubject = cleanFirstLine
    .replace(/:$/, "")
    .replace(/\s*(?:is|are)?\s*(?:given below|expressed as|written as|defined as).*/i, "")
    .trim();

  if (
    !isList && !isMathLine && !isTableLine && !isCodeLine &&
    !leadInSubject.includes("|") && !leadInSubject.includes("`") &&
    leadInSubject.length >= 3 && leadInSubject.length <= 35 &&
    !leadInSubject.includes(".")
  ) {
    const cleanLead = leadInSubject.replace(/^(?:the|an?)\s+/i, "").replace(/[$]/g, "").trim();
    return {
      title: cleanLead,
      newActiveSectionTitle: cleanLead,
      isNumerical: false,
    };
  }

  // 5. Fallback Classifications (Math / Table / Code / Conceptual)
  const blockHasMath = /\$\$[\s\S]*?\$\$|\$[^$]+\$|\\begin\{|\\ce\{/i.test(block);
  const blockHasTable = blockLines.some((l) => /^\s*\|.*\|\s*$/.test(l));
  const blockHasCode = block.includes("```");

  let title = "";
  if (isMathLine || (blockHasMath && block.trim().startsWith("$$"))) {
    title = parent ? `${parent}: Key Formula` : "Key Formula";
  } else if (isTableLine || blockHasTable) {
    title = parent ? `${parent}: Summary Table` : "Summary Table";
  } else if (isCodeLine || blockHasCode) {
    title = parent ? `${parent}: Code Example` : "Code Implementation";
  } else if (parent) {
    title = `${parent}: Concept`;
  } else {
    title = `Key Concept ${chunkIndex + 1}`;
  }

  return {
    title,
    newActiveSectionTitle: activeSectionTitle,
    isNumerical: false,
  };
}
