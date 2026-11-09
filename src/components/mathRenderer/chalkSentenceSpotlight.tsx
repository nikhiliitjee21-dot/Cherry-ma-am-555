/**
 * chalkSentenceSpotlight.tsx
 * Modular helper to format text blocks with clean, distraction-free chalk aesthetics (Option B).
 *
 * Strict < 55 LOC, 100% modular architecture.
 */

import React from "react";

export function splitIntoSentences(text: string): string[] {
  if (!text || !text.trim()) return [];
  const raw = text.split(
    /(?<=[.!?][*`"”’]?)\s+(?=[A-Za-z0-9*`"“‘\\$])|(?<=\s+[.!?][*`"”’]?)\s+(?=[A-Za-z0-9*`"“‘\\$])|(?<=[;])\s+|\n+/
  );
  return raw.map((s) => s.trim()).filter(Boolean);
}

export interface SpotlightedContentParams {
  text: string;
  keyPrefix: string;
  activeHighlightedText?: string;
  isDecodingActive?: boolean;
  isLight: boolean;
  renderInline: (text: string, key: string, isLight: boolean) => React.ReactNode;
}

export function renderSpotlightedContent(params: SpotlightedContentParams): React.ReactNode {
  const { text, keyPrefix, isLight, renderInline } = params;
  if (!text || !text.trim()) return null;

  const sentences = splitIntoSentences(text);

  if (sentences.length <= 1) {
    return (
      <span className="transition-all duration-200">
        {renderInline(text, `${keyPrefix}-single`, isLight)}
      </span>
    );
  }

  return (
    <span className="block space-y-1.5">
      {sentences.map((sent, sIdx) => (
        <span
          key={`${keyPrefix}-sent-${sIdx}`}
          className="block transition-all duration-200"
        >
          {renderInline(sent, `${keyPrefix}-sent-${sIdx}`, isLight)}
        </span>
      ))}
    </span>
  );
}
