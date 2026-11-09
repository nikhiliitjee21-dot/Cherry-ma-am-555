/**
 * Dynamic filtering and extraction utility for the Whiteboard Display System.
 * Separates textbook-quality lecture notes from conversational Hinglish chatter/filler words.
 */

import { filterContentByTeachingPhase } from "./boardFilter/phaseContentFilter";
import { mergeMarkdownSections } from "./boardFilter/smartSectionMerger";
import { resolveWhiteboardIntent } from "./boardFilter/intentClassifier";
import { resolveActiveAppLanguage } from "./i18n";
import { localizeTopicTitle } from "../components/board/hub/topicLocalization";

export { filterContentByTeachingPhase, mergeMarkdownSections, resolveWhiteboardIntent };

export function extractBoardContent(text: string): string {
  if (!text) return "";

  if (text.toLowerCase().includes("<board>")) {
    const blocks: string[] = [];
    let currentIndex = 0;
    const lowerText = text.toLowerCase();
    
    while (true) {
      const openIdx = lowerText.indexOf("<board>", currentIndex);
      if (openIdx === -1) break;
      
      const startContent = openIdx + 7;
      const closeIdx = lowerText.indexOf("</board>", startContent);
      
      if (closeIdx !== -1) {
        let content = text.slice(startContent, closeIdx).trim();
        content = content.replace(/^([\\/nN\s]+)/gi, "");
        content = content.replace(/[\\/]+n$/gi, "");
        content = content.replace(/[\\/]n(?![a-z])/gi, "\n");
        blocks.push(content.trim());
        currentIndex = closeIdx + 8;
      } else {
        let content = text.slice(startContent).trim();
        content = content.replace(/^([\\/nN\s]+)/gi, "");
        content = content.replace(/[\\/]+n$/gi, "");
        content = content.replace(/[\\/]n(?![a-z])/gi, "\n");
        blocks.push(content.trim());
        break;
      }
    }
    
    return blocks.filter(Boolean).join("\n\n");
  }

  return text.trim();
}

export function sanitizeRawBoardData(data: string): string {
  if (!data) return "";
  let cleaned = data;
  cleaned = cleaned.replace(/<\/?board>/gi, "");
  // Strip markdown code fences if output is wrapped inside ```markdown ... ```
  cleaned = cleaned.replace(/^```(?:markdown|md)?\s*\n?/i, "").replace(/\n?```\s*$/i, "");
  // Strip accidental raw JSON blocks or simulation schemas leaked into prose
  cleaned = cleaned.replace(/```(?:json)?\s*\{[\s\S]*?\}\s*```/gi, "");
  // Replace escaped \n with newline ONLY when NOT followed by a letter (preserves LaTeX commands like \neq, \nabla, \notin, \nu)
  cleaned = cleaned.replace(/\\n(?![a-zA-Z])/g, "\n");
  cleaned = cleaned.replace(/\r\n/g, "\n");

  // Repair accidental JSON unescaping splits where \neq was turned into newline + eq
  cleaned = cleaned.replace(/\n\s*eq\b/g, " \\neq ");
  cleaned = cleaned.replace(/\n\s*abla\b/g, " \\nabla ");
  cleaned = cleaned.replace(/\n\s*otin\b/g, " \\notin ");

  // Unescape backslash-escaped dollars e.g. \$d\vec{\theta}\$ -> $d\vec{\theta}$
  cleaned = cleaned.replace(/\\(\$)/g, "$1");

  // Repair degree symbols e.g. 360 ↑ ◦ or 360 ^ \circ -> 360^\circ
  cleaned = cleaned.replace(/(\d+)\s*↑\s*◦/g, "$1^\\circ");
  cleaned = cleaned.replace(/(\d+)\s*\^\s*\\?circ\b/g, "$1^\\circ");

  // Strip system prompt injection markers if accidentally leaked into board notes
  cleaned = cleaned.replace(/\[\s*(SYSTEM TRIGGER|SYSTEM MESSAGE|STUDENT_POLL_ANSWER)[\s\S]*?\]/gi, "");

  // Strip meta action roleplay cues and teacher speech artifacts like "Writing note & formula on blackboard"
  cleaned = cleaned.replace(/(?:^|\n)\s*(?:[*\(\[\s]*)\b(?:writing|drawing|sketching|pointing)\b[^\n]*?(?:blackboard|whiteboard|board|formula|diagram|notes?)[*\)\]\s:]*(?:\n|$)/gi, "\n");
  cleaned = cleaned.replace(/\b(?:writing|drawing)\s+notes?\s*(?:&|and)\s*formulas?\s+on\s+(?:blackboard|whiteboard|board)[.:!]*/gi, "");
  cleaned = cleaned.replace(/\bwriting\s+(?:notes?|formulas?)\s+on\s+(?:blackboard|board)[.:!]*/gi, "");

  // Clean trailing spaces and excessive empty lines
  cleaned = cleaned.replace(/\n{3,}/g, "\n\n");
  return cleaned.trim();
}

export function cleanTopicHeader(
  rawText: string,
  fallbackSubject?: string,
  fallbackIndex?: number,
  explicitLang?: string
): string {
  const activeLang = resolveActiveAppLanguage(explicitLang);
  return localizeTopicTitle(rawText, activeLang, fallbackSubject, fallbackIndex);
}

/**
 * Filters blackboard content dynamically by active teaching phase.
 * Guarantees that topics, formulas, or numerical examples that Cherry Ma'am
 * has NOT yet discussed are NEVER pre-rendered or displayed on the board.
 */
export function filterBoardContentByPhase(
  content: string,
  phase?: string,
  isCurrent?: boolean,
  isExplainer?: boolean
): string {
  if (!content) return "";
  const sanitized = sanitizeRawBoardData(content);
  return filterContentByTeachingPhase(sanitized, phase, isCurrent, isExplainer);
}

export function smartMergeWhiteboardNotes(
  prev: string,
  incoming: string,
  append?: boolean,
  activePhase?: string,
  isExplainer?: boolean
): string {
  const cleanIncoming = sanitizeRawBoardData(incoming);
  if (!cleanIncoming || !cleanIncoming.trim()) {
    return prev;
  }

  const trimmedPrev = (prev || "").trim();

  // 1. Exact string superset / subset checks
  if (trimmedPrev && cleanIncoming.includes(trimmedPrev)) {
    return cleanIncoming;
  }
  if (trimmedPrev && trimmedPrev.includes(cleanIncoming)) {
    return prev;
  }

  // 2. Normalized semantic deduplication (ignoring markdown bold, hashes, bullet spaces)
  const normPrev = trimmedPrev
    .replace(/[*_#`~>]/g, "")
    .replace(/[•\-\+]/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();
  const normIncoming = cleanIncoming
    .replace(/[*_#`~>]/g, "")
    .replace(/[•\-\+]/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();

  if (normPrev && normIncoming) {
    if (normPrev === normIncoming || normPrev.includes(normIncoming)) {
      return prev;
    }
    if (normIncoming.includes(normPrev)) {
      return cleanIncoming;
    }
  }

  // 3. Intent-Aware Resolution: Accidental Wipe Guard vs Fresh Slide vs Explicit Replace vs Reconcile
  const intent = resolveWhiteboardIntent(trimmedPrev, cleanIncoming, append, isExplainer);
  if (intent.action === "keep_prev") {
    return prev;
  }
  if (intent.action === "replace") {
    return cleanIncoming;
  }
  if (intent.action === "reconcile") {
    return mergeMarkdownSections(trimmedPrev, cleanIncoming);
  }

  // Phase 3 & 4 Guard + Phase 2 Concept Sub-Beat + Vector Diagram protection
  const lowerPhase = (activePhase || "").toLowerCase().trim();
  const isProtectedPhase = lowerPhase === "doubt" || lowerPhase === "example";
  const isProtectedContent =
    cleanIncoming.includes("COGNITIVE BREAKDOWN") ||
    cleanIncoming.includes("DOUBT SOLVER") ||
    cleanIncoming.toLowerCase().includes("### 🔍 doubt") ||
    cleanIncoming.toLowerCase().includes("example") ||
    cleanIncoming.toLowerCase().includes("numerical") ||
    cleanIncoming.includes("TRAP ALERT");

  const isConceptSubBeat =
    lowerPhase === "concept" &&
    (cleanIncoming.includes("Key Concept") ||
      cleanIncoming.includes("💡") ||
      cleanIncoming.includes("Formula") ||
      cleanIncoming.includes("📐") ||
      cleanIncoming.includes("Reaction") ||
      cleanIncoming.includes("⚗️") ||
      cleanIncoming.includes("Equation"));

  const isDiagramContent =
    cleanIncoming.toLowerCase().includes("<svg") ||
    cleanIncoming.toLowerCase().includes("<diagram") ||
    cleanIncoming.toLowerCase().includes("<primitive") ||
    cleanIncoming.toLowerCase().includes("### 🎨");

  const prevHasDiagram =
    trimmedPrev.toLowerCase().includes("<svg") ||
    trimmedPrev.toLowerCase().includes("<diagram") ||
    trimmedPrev.toLowerCase().includes("<primitive");

  const isExplicitReplace = append === false;
  const effectiveAppend =
    !isExplicitReplace &&
    (!!append ||
      (!!trimmedPrev &&
        (isProtectedPhase ||
          isProtectedContent ||
          isConceptSubBeat ||
          isDiagramContent ||
          prevHasDiagram)));

  if (!trimmedPrev || !effectiveAppend) {
    return cleanIncoming;
  }

  // If incoming contains structured markdown headings or is a concept sub-beat,
  // reconcile in-place to prevent duplicate headers or fragmented repetitions
  const hasMarkdownHeadings = /(?:^|\n)#{1,4}\s+/.test(cleanIncoming);
  if (isConceptSubBeat || hasMarkdownHeadings) {
    return mergeMarkdownSections(trimmedPrev, cleanIncoming);
  }

  // Raw Fallback Anti-Duplication: If incoming raw text contains equations ($$...$$) already present in trimmedPrev,
  // suppress the duplicate formula append!
  const incomingEqs = cleanIncoming.match(/\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]/g);
  if (incomingEqs && incomingEqs.length > 0) {
    const allEqsPresent = incomingEqs.every((eq) => {
      const cleanEq = eq.replace(/[\s\\]/g, "");
      const cleanPrev = trimmedPrev.replace(/[\s\\]/g, "");
      return cleanPrev.includes(cleanEq);
    });
    if (allEqsPresent) {
      return trimmedPrev; // Formula already visible on board; suppress duplicate raw append!
    }
  }

  return `${trimmedPrev}\n\n---\n\n${cleanIncoming}`;
}
