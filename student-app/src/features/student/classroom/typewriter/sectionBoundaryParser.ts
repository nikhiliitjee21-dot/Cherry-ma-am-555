/**
 * sectionBoundaryParser.ts
 * Gated section parsing and teaching phase ranking for progressive chalkboard unrolling.
 */

export interface SectionBoundary {
  index: number;
  headerText: string;
  requiredPhaseRank: number; // 1: intro, 2: concept, 3: example, 4: doubt, 5: all
  keywords: string[];
}

export function getPhaseRank(phase?: string): number {
  if (!phase) return 5;
  const p = phase.toLowerCase();
  if (p === "intro") return 1;
  if (p === "concept") return 2;
  if (p === "example") return 3;
  if (p === "doubt") return 4;
  if (p === "transition" || p === "graduation" || p === "completed" || p === "idle") return 5;
  return 5;
}

export function getSectionRequiredPhaseRank(headerText: string): number {
  const lower = headerText.toLowerCase();
  if (
    lower.includes("poll") ||
    lower.includes("prediction") ||
    lower.includes("❓") ||
    lower.includes("sawaal") ||
    lower.includes("question") ||
    lower.includes("option")
  ) {
    return 1; // Unlocks in intro
  }
  if (
    lower.includes("decode") ||
    lower.includes("💡") ||
    lower.includes("analogy") ||
    lower.includes("formula") ||
    lower.includes("📐") ||
    lower.includes("equation") ||
    lower.includes("definition") ||
    lower.includes("source") ||
    lower.includes("📖")
  ) {
    return 2; // Unlocks in concept
  }
  if (
    lower.includes("worked example") ||
    lower.includes("deep dive") ||
    lower.includes("🔬") ||
    lower.includes("numerical") ||
    lower.includes("calculation") ||
    lower.includes("step 1")
  ) {
    return 3; // Unlocks in example
  }
  if (
    lower.includes("pitfall") ||
    lower.includes("trap") ||
    lower.includes("⚠️") ||
    lower.includes("mistake") ||
    lower.includes("mnemonic") ||
    lower.includes("jugad") ||
    lower.includes("jugaad") ||
    lower.includes("🧠") ||
    lower.includes("topper") ||
    lower.includes("🎯")
  ) {
    return 4; // Unlocks in doubt / transition
  }
  return 1;
}

export function getSectionHeaderKeywords(headerText: string): string[] {
  const lower = headerText.toLowerCase();

  if (
    lower.includes("poll") ||
    lower.includes("prediction") ||
    lower.includes("❓") ||
    lower.includes("question") ||
    lower.includes("sawaal") ||
    lower.includes("option")
  ) {
    return [
      "poll", "prediction", "sawaal", "sawal", "prashna", "question",
      "option", "chuno", "kya lagta", "socho", "a)", "b)", "dhoondho",
      "jawab", "batao", "inertia", "option a", "option b",
      "what do you think", "brake", "bus", "aage", "kyu", "kaise", "suno", "pucho"
    ];
  }
  if (lower.includes("source") || lower.includes("📖") || lower.includes("definition") || lower.includes("content")) {
    return ["source", "content", "definition", "paribhasha", "equation", "formula", "text", "padhte", "dekho", "shuru", "arth"];
  }
  if (lower.includes("decode") || lower.includes("💡") || lower.includes("cherry") || lower.includes("analogy")) {
    return ["decode", "simple decode", "cherry's decode", "analogy", "asani", "samjho", "moti baat", "meaning", "daily life", "rasoi", "kitchen", "socho"];
  }
  if (lower.includes("pitfall") || lower.includes("trap") || lower.includes("⚠️") || lower.includes("mistake")) {
    return ["pitfall", "trap", "exam pitfall", "mistake", "examiner", "galti", "dhyan", "warning", "savdhan", "alert", "number katenge"];
  }
  if (lower.includes("formula") || lower.includes("📐") || lower.includes("equation")) {
    return ["formula", "core formula", "sutra", "equation", "katex", "si unit", "samikaran", "f = ma", "v = u", "equals"];
  }
  if (lower.includes("mnemonic") || lower.includes("jugad") || lower.includes("jugaad") || lower.includes("🧠")) {
    return ["mnemonic", "jugad", "jugaad", "memory trick", "trick yaad", "short cut"];
  }
  if (lower.includes("worked example") || lower.includes("deep dive") || lower.includes("🔬")) {
    return ["worked example", "numerical", "deep dive", "calculation", "step 1", "soln", "solve", "karke dekhte"];
  }
  if (lower.includes("topper") || lower.includes("keyword") || lower.includes("🎯")) {
    return ["topper", "exam keyword", "marking scheme", "full marks", "board tip"];
  }
  if (lower.includes("diagram") || lower.includes("figure") || lower.includes("vector")) {
    return ["diagram", "chitra", "figure", "visual", "look at the board", "drawing"];
  }

  return headerText
    .replace(/[#*`_~$\-\[\]():]/g, " ")
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

export function parseSectionBoundaries(text: string): SectionBoundary[] {
  if (!text) return [];
  const boundaries: SectionBoundary[] = [];
  const regex = /(?:^|\n)(#{1,3}\s+[^\n]+)/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const fullMatch = match[0];
    const headerLine = match[1].trim();
    const matchIndex = match.index + (fullMatch.startsWith("\n") ? 1 : 0);

    boundaries.push({
      index: matchIndex,
      headerText: headerLine,
      requiredPhaseRank: getSectionRequiredPhaseRank(headerLine),
      keywords: getSectionHeaderKeywords(headerLine),
    });
  }

  return boundaries;
}
