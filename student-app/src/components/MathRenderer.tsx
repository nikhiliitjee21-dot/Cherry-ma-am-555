import React from "react";
import { VectorDisplay } from "./VectorDisplay";
import { sanitizeRawBoardData } from "../utils/boardFilter";
import { parseAndRenderDiagramTag } from "../utils/parametricPrimitives";
import { MathRendererProps } from "./mathRenderer/types";
import { checkIsLightBgActive } from "./mathRenderer/chalkThemes";
import {
  cleanAndFormatHtmlTags,
  cleanGeometricMacros,
  cleanSvgCode,
} from "./mathRenderer/htmlTextCleaner";
import { parseSegments } from "./mathRenderer/mathSegmentParser";
import { MathBlockRenderer } from "./mathRenderer/MathBlockRenderer";
import { renderPlainTextWithChalkStyle } from "./mathRenderer/ChalkPlainTextRenderer";

const MathRendererComponent: React.FC<MathRendererProps> = ({
  text,
  content,
  latestSpeech,
  isLightBg,
}) => {
  const rawInput = text || content || "";
  const rawText = sanitizeRawBoardData(rawInput);
  if (!rawText) return null;

  const isLight = isLightBg || checkIsLightBgActive();

  // Spotlight glow disabled (Option B) for clean, distraction-free board rendering
  const activeHighlightedText = undefined;

  // Strip <board> tags and markdown block code fences
  let cleanedText = rawText
    .replace(/<\/?board>/gi, "")
    .replace(/```(markdown|text|latex|html|xml|svg|math)?/gi, "")
    .replace(/```/g, "")
    .trim();

  // Convert geometric LaTeX macros to high-fidelity Unicode symbols globally
  cleanedText = cleanGeometricMacros(cleanedText);

  // Clean up streaming artifacts: strip trailing slashes, backslashes, or literal /n, \n
  cleanedText = cleanedText.replace(/[\\/]+n$/gi, "").trim();
  cleanedText = cleanedText.replace(/[\\/]+$/g, "").trim();

  // Pre-normalize double backslashes
  let normalizedRawText = cleanedText
    .replace(/\\\\([a-zA-Z]+)/g, "\\$1")
    .replace(/\\\\([{}_^#&%|()[\]])/g, "\\$1");

  normalizedRawText = normalizedRawText.replace(/\\begin\s*\{\s*([a-zA-Z*]+)\s*\}/gi, "\\begin{$1}");
  normalizedRawText = normalizedRawText.replace(/\\end\s*\{\s*([a-zA-Z*]+)\s*\}/gi, "\\end{$1}");

  const segments = parseSegments(normalizedRawText);

  return (
    <div className="math-renderer-container block whitespace-pre-wrap break-words leading-[1.7] select-text w-full space-y-3.5">
      {/* Chalk roughness filter declaration for dynamic vector drawings */}
      <svg className="absolute w-0 h-0" xmlns="http://www.w3.org/2000/svg" data-html2canvas-ignore="true">
        <defs>
          <filter id="vector-chalk-roughness" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {segments.map((segment, segIdx) => {
        if (segment.type === "svg") {
          let rawSvg = cleanSvgCode(segment.content);
          if (rawSvg.includes("<diagram") || rawSvg.includes("<primitive")) {
            rawSvg = parseAndRenderDiagramTag(rawSvg);
          }
          return (
            <VectorDisplay 
              key={`vector-svg-${segIdx}`}
              rawSvg={rawSvg}
              index={segIdx}
              isComplete={segment.isComplete}
              isLightBg={isLight}
              latestSpeech={latestSpeech}
            />
          );
        }

        const cleanedFormattedText = cleanAndFormatHtmlTags(segment.content);
        let normalizedText = cleanedFormattedText
          .replace(/\\\[/g, "$$")
          .replace(/\\\]/g, "$$")
          .replace(/\\\(/g, "$")
          .replace(/\\\)/g, "$");

        // Promote standalone \ce{...} blocks to display math $$...$$
        normalizedText = normalizedText.replace(/(?:^|\n)\s*(\\ce\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\})\s*(?:\n|$)/g, "\n\n$$$1$$\n\n");

        const displayMathRegex = /(\$\$[\s\S]*?\$\$|\\begin\s*\{\s*[a-zA-Z*]+\s*\}[\s\S]*?\\end\s*\{\s*[a-zA-Z*]+\s*\})/gi;
        const subParts = normalizedText.split(displayMathRegex);

        return (
          <React.Fragment key={`text-seg-${segIdx}`}>
            {subParts.map((part, index) => {
              const trimmedPart = part.trim();
              const isBlockMath =
                (trimmedPart.startsWith("$$") && trimmedPart.endsWith("$$")) ||
                /^\\begin\s*\{\s*[a-zA-Z*]+\s*\}/i.test(trimmedPart);

              if (isBlockMath) {
                const cleanBlock = trimmedPart.replace(/[#*$`_\\[\]():,?!]/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
                const cleanHighlight = (activeHighlightedText || "").replace(/[#*$`_\\[\]():,?!]/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
                const isMathHighlighted = !!(
                  activeHighlightedText &&
                  (part.trim() === activeHighlightedText.trim() ||
                   trimmedPart === activeHighlightedText.trim() ||
                   (cleanHighlight.length >= 3 && (cleanBlock.includes(cleanHighlight) || cleanHighlight.includes(cleanBlock))))
                );
                return (
                  <MathBlockRenderer
                    key={`seg-${segIdx}-block-math-${index}`}
                    part={part}
                    index={index}
                    segIdx={segIdx}
                    isLight={isLight}
                    isMathHighlighted={isMathHighlighted}
                    isDecodingActive={!!activeHighlightedText}
                  />
                );
              } else {
                let cleanedPart = part.replace(/[\\/]n(?![a-z])/gi, "\n");
                cleanedPart = cleanedPart.replace(/<[^>]*>/gi, "");
                return (
                  <React.Fragment key={`seg-${segIdx}-plain-${index}`}>
                    {renderPlainTextWithChalkStyle(
                      cleanedPart,
                      `seg-${segIdx}-part-${index}`,
                      activeHighlightedText,
                      isLight
                    )}
                  </React.Fragment>
                );
              }
            })}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const MathRenderer = React.memo(MathRendererComponent, (prevProps, nextProps) => {
  if (prevProps.text !== nextProps.text) return false;
  if (prevProps.content !== nextProps.content) return false;
  if (prevProps.isLightBg !== nextProps.isLightBg) return false;
  return true;
});

export default MathRenderer;
