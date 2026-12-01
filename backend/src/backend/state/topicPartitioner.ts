/**
 * topicPartitioner.ts
 * Partitions a syllabus topic markdown into sequential pedagogical beats:
 * Beat 1: Title & Definition / Core Statement
 * Beat 2: Key Concepts / Properties / Observations
 * Beat 3: Formula / Mathematical Equations / Units
 * Beat 4: Worked Example / Numerical Problem
 *
 * Strict < 120 LOC, 100% modular.
 */

import { sanitizeRawBoardData } from "../../utils/boardFilter";

export interface TopicBeats {
  title: string;
  beat1Definition: string;
  beat2KeyConcepts: string;
  beat3Formula: string;
  beat4Example: string;
}

export function partitionTopicIntoBeats(topicMarkdown: string, topicIndex: number): TopicBeats {
  if (!topicMarkdown || !topicMarkdown.trim()) {
    const fallbackTitle = `# TOPIC PART ${topicIndex + 1}`;
    return {
      title: fallbackTitle,
      beat1Definition: `${fallbackTitle}\n\n• Core concepts under discussion.`,
      beat2KeyConcepts: "",
      beat3Formula: "",
      beat4Example: "",
    };
  }

  const lines = topicMarkdown.split("\n");
  let title = "";
  const defLines: string[] = [];
  const conceptLines: string[] = [];
  const formulaLines: string[] = [];
  const exampleLines: string[] = [];

  let currentSection: "def" | "concept" | "formula" | "example" = "def";

  for (const line of lines) {
    const trimmed = line.trim();

    if (!title && trimmed.startsWith("#")) {
      title = trimmed;
      continue;
    }

    const lower = trimmed.toLowerCase();

    // Section header detection
    if (
      lower.includes("identified mistake") ||
      lower.includes("identified error") ||
      lower.includes("misconception") ||
      lower.includes("key concept") ||
      lower.includes("💡 key") ||
      lower.includes("### 💡") ||
      lower.includes("properties") ||
      lower.includes("core concept")
    ) {
      currentSection = "concept";
      const isMistake = lower.includes("mistake") || lower.includes("misconception") || lower.includes("error");
      conceptLines.push(trimmed.startsWith("#") ? trimmed : isMistake ? `### 🔍 Identified Mistakes:` : `### 💡 Key Concepts:`);
      continue;
    }

    if (
      lower.includes("formula") ||
      lower.includes("📐 formula") ||
      lower.includes("### 📐") ||
      lower.includes("equation") ||
      lower.includes("chemical reaction") ||
      lower.includes("reaction:") ||
      lower.includes("### ⚗️") ||
      lower.includes("mathematical formulation") ||
      lower.includes("सूत्र") ||
      lower.includes("समीकरण") ||
      lower.includes("अभिक्रिया") ||
      lower.includes("रासायनिक अभिक्रिया")
    ) {
      currentSection = "formula";
      const isChem =
        lower.includes("chemical") ||
        lower.includes("reaction") ||
        lower.includes("⚗️") ||
        lower.includes("अभिक्रिया");
      const defaultHeader = isChem ? `### ⚗️ Chemical Reaction:` : `### 📐 Formula:`;
      formulaLines.push(trimmed.startsWith("#") ? trimmed : defaultHeader);
      continue;
    }

    if (
      lower.includes("correct step-by-step solution") ||
      lower.includes("correct solution") ||
      lower.includes("step-by-step solution") ||
      lower.includes("worked example") ||
      lower.includes("numerical") ||
      lower.includes("### 🔬") ||
      lower.includes("deep dive") ||
      lower.includes("calculation")
    ) {
      currentSection = "example";
      const isSol = lower.includes("solution");
      exampleLines.push(trimmed.startsWith("#") ? trimmed : isSol ? `### 📐 Correct Step-by-Step Solution:` : `### 🔬 Worked Example:`);
      continue;
    }

    // Accumulate lines into appropriate section
    if (currentSection === "def") {
      defLines.push(line);
    } else if (currentSection === "concept") {
      conceptLines.push(line);
    } else if (currentSection === "formula") {
      formulaLines.push(line);
    } else if (currentSection === "example") {
      exampleLines.push(line);
    }
  }

  if (!title) {
    title = `# TOPIC PART ${topicIndex + 1}`;
  }

  const defBody = defLines.join("\n").trim();
  const beat1Definition = sanitizeRawBoardData(
    defBody ? `${title}\n\n${defBody}` : `${title}\n\n• Definition: Core concepts under discussion.`
  );

  const beat2KeyConcepts = conceptLines.length > 0 ? sanitizeRawBoardData(conceptLines.join("\n").trim()) : "";
  const beat3Formula = formulaLines.length > 0 ? sanitizeRawBoardData(formulaLines.join("\n").trim()) : "";
  const beat4Example = exampleLines.length > 0 ? sanitizeRawBoardData(exampleLines.join("\n").trim()) : "";

  return {
    title,
    beat1Definition,
    beat2KeyConcepts,
    beat3Formula,
    beat4Example,
  };
}
