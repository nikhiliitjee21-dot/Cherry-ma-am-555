/**
 * smartSectionMerger.ts
 * Intelligent section-level merging and reconciliation for blackboard markdown notes.
 * Prevents section duplication (e.g. duplicate "Key Concepts" or "Core Formulas" headers)
 * and performs clean in-place section updates.
 *
 * Strict < 200 LOC, 100% modular.
 */

export interface ParsedSection {
  key: string;
  header: string;
  body: string;
  raw: string;
}

import { classifySectionKey } from "./sectionKeyClassifier";
export { classifySectionKey };

export function parseMarkdownSections(markdown: string): ParsedSection[] {
  if (!markdown || !markdown.trim()) return [];

  const lines = markdown.split("\n");
  const sections: ParsedSection[] = [];
  let currentHeader = "";
  let currentKey = "prelude";
  let currentBodyLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    const isHeader =
      /^#{1,4}\s+/.test(trimmed) ||
      /^(?:📌|💡|📐|⚗️|🧪|⚠️|🔍|📝|⚡)\s+/.test(trimmed);

    if (isHeader) {
      if (currentHeader || currentBodyLines.length > 0) {
        const body = currentBodyLines.join("\n").trim();
        sections.push({
          key: currentKey,
          header: currentHeader,
          body,
          raw: currentHeader ? (body ? `${currentHeader}\n${body}` : currentHeader) : body,
        });
      }
      currentHeader = trimmed;
      currentKey = classifySectionKey(currentHeader);
      currentBodyLines = [];
    } else {
      currentBodyLines.push(line);
    }
  }

  if (currentHeader || currentBodyLines.length > 0) {
    const body = currentBodyLines.join("\n").trim();
    sections.push({
      key: currentKey,
      header: currentHeader,
      body,
      raw: currentHeader ? (body ? `${currentHeader}\n${body}` : currentHeader) : body,
    });
  }

  return sections;
}

function normalizeSectionBody(text: string): string {
  if (!text) return "";
  return text
    .replace(/[*_#`~>]/g, "")
    .replace(/[•\-\+]/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();
}

/**
 * Reconciles incoming markdown sections into existing blackboard notes.
 * If incoming content updates an existing section (e.g. Key Concepts), replaces it in-place.
 * If incoming content contains a new section, appends it in structured order.
 * Prevents identical or duplicate definitions from repeating on the blackboard.
 */
export function mergeMarkdownSections(prevText: string, incomingText: string): string {
  const prevSections = parseMarkdownSections(prevText);
  const incomingSections = parseMarkdownSections(incomingText);

  if (prevSections.length === 0) return incomingText.trim();
  if (incomingSections.length === 0) return prevText.trim();

  // If incoming has no recognized header sections (just a raw text chunk)
  const incomingHasHeaders = incomingSections.some((s) => s.key !== "prelude");
  if (!incomingHasHeaders) {
    const trimmedIncoming = incomingText.trim();
    const normIncoming = normalizeSectionBody(trimmedIncoming);
    const normPrev = normalizeSectionBody(prevText);
    if (normPrev.includes(normIncoming)) return prevText;

    // Equation-level anti-duplication: If incoming contains LaTeX equations ($$...$$) already present in prevText,
    // do not append the duplicate formula block!
    const incomingEqs = trimmedIncoming.match(/\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]/g);
    if (incomingEqs && incomingEqs.length > 0) {
      const allEqsPresent = incomingEqs.every((eq) => {
        const cleanEq = eq.replace(/[\s\\]/g, "");
        const cleanPrev = prevText.replace(/[\s\\]/g, "");
        return cleanPrev.includes(cleanEq);
      });
      if (allEqsPresent) {
        return prevText; // Formula already visible on board; suppress duplicate append!
      }
    }

    return `${prevText.trim()}\n\n${trimmedIncoming}`;
  }

  const mergedList: ParsedSection[] = [...prevSections];

  for (const incSec of incomingSections) {
    if (incSec.key === "prelude" && !incSec.body) continue;

    const incBodyNorm = normalizeSectionBody(incSec.body);

    // 1. Try finding by matching section key
    let existingIdx = mergedList.findIndex((s) => s.key === incSec.key && s.key !== "prelude");

    // 2. Fallback: match by substantive definition body similarity (prevent definition duplication)
    if (existingIdx === -1 && incBodyNorm.length >= 25) {
      existingIdx = mergedList.findIndex((s) => {
        const sBodyNorm = normalizeSectionBody(s.body);
        return (
          sBodyNorm.length >= 25 &&
          (sBodyNorm.includes(incBodyNorm.slice(0, 40)) || incBodyNorm.includes(sBodyNorm.slice(0, 40)))
        );
      });
    }

    if (existingIdx !== -1) {
      // In-place section replacement/enhancement
      const existingHasSvg = /<svg[\s\S]*?<\/svg>|<diagram[^>]*\/>|<diagram[^>]*>[\s\S]*?<\/diagram>/i.test(mergedList[existingIdx].body);
      const incomingHasSvg = /<svg|<diagram/i.test(incSec.body);

      let finalBody = incSec.body;
      if (existingHasSvg && !incomingHasSvg) {
        const svgMatches = mergedList[existingIdx].body.match(/<svg[\s\S]*?<\/svg>|<diagram[^>]*\/>|<diagram[^>]*>[\s\S]*?<\/diagram>/gi) || [];
        const preservedSvgs = svgMatches.join("\n\n");
        finalBody = finalBody ? `${preservedSvgs}\n\n${finalBody}` : preservedSvgs;
      }

      mergedList[existingIdx] = {
        ...incSec,
        header: incSec.header || mergedList[existingIdx].header,
        body: finalBody,
      };
    } else {
      // New section: append at end
      mergedList.push(incSec);
    }
  }

  // Safety check: preserve SVG diagrams
  const prevSvgMatches = prevText.match(/<svg[\s\S]*?<\/svg>|<diagram[^>]*\/>|<diagram[^>]*>[\s\S]*?<\/diagram>/gi);
  if (prevSvgMatches && prevSvgMatches.length > 0) {
    const hasSvgInMerged = mergedList.some((s) => /<svg|<diagram/i.test(s.body || "") || /<svg|<diagram/i.test(s.header || ""));
    if (!hasSvgInMerged) {
      const targetSec = mergedList.find((s) => s.key === "topic_title") || mergedList[0];
      if (targetSec) {
        targetSec.body = targetSec.body ? `${prevSvgMatches.join("\n\n")}\n\n${targetSec.body}` : prevSvgMatches.join("\n\n");
      }
    }
  }

  // Final deduplication pass: never render duplicate sections with identical body content
  const seenBodies = new Set<string>();
  const uniqueSections: ParsedSection[] = [];

  for (const sec of mergedList) {
    const bodyNorm = normalizeSectionBody(sec.body);
    if (bodyNorm.length >= 25) {
      const bodySnippet = bodyNorm.slice(0, 50);
      if (seenBodies.has(bodySnippet)) {
        continue;
      }
      seenBodies.add(bodySnippet);
    }
    uniqueSections.push(sec);
  }

  return uniqueSections
    .map((s) => {
      if (s.header && s.body) return `${s.header}\n${s.body}`;
      if (s.header) return s.header;
      return s.body;
    })
    .filter(Boolean)
    .join("\n\n")
    .trim();
}
