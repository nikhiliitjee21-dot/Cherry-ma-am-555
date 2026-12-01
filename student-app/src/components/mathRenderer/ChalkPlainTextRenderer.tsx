import React from "react";
import { renderInlineLineContent } from "./mathInlineParser";
import { getChalkThemeForLabel, isValidDefinitionLabel } from "./chalkThemes";
import { checkAndRenderMathOrChemCard, renderChalkPollWrapper, renderChalkDefinitionCard } from "./chalkCardHelper";
import { checkAndRenderBlockquoteCallout, checkAndRenderCheckpointCard } from "./chalkCalloutHelper";
import { renderSpecialChalkHeading } from "./chalkSpecialHeadingHelper";
import { checkIsLineHighlighted, getSpotlightClasses } from "./chalkSpotlightHelper";
import { renderSpotlightedContent } from "./chalkSentenceSpotlight";

export const renderPlainTextWithChalkStyle = (
  textPart: string,
  keyPrefix: string = "plain",
  activeHighlightedText?: string,
  isLight: boolean = false
): React.ReactNode => {
  if (!textPart) return null;

  // Detect and render interactive Phase 1 Socratic Prediction Poll card if present
  const pollNode = renderChalkPollWrapper(
    textPart,
    keyPrefix,
    activeHighlightedText,
    isLight,
    (txt, pfx) => renderPlainTextWithChalkStyle(txt, pfx, activeHighlightedText, isLight)
  );
  if (pollNode) return pollNode;

  const lines = textPart.split("\n");
  return (
    <div className="flex flex-col space-y-2 mt-1 w-full select-text">
      {lines.map((line, lineIndex) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={`${keyPrefix}-empty-${lineIndex}`} className="h-1.5" />;
        }

        // Suppress stray meta-action cues like "Writing note & formula on blackboard"
        if (
          /\b(?:writing|drawing)\s+notes?\s*(?:&|and)\s*formulas?\s+on\s+(?:blackboard|whiteboard|board)\b/i.test(trimmed) ||
          /^(?:[*\(\[\s]*)\b(?:writing|drawing|sketching|pointing)\b[\s\S]*?(?:blackboard|whiteboard|board|formula|diagram)[*\)\]\s:]*$/i.test(trimmed)
        ) {
          return null;
        }

        const isDecodingActive = !!(activeHighlightedText && activeHighlightedText.trim());
        const isHighlighted = checkIsLineHighlighted(trimmed, activeHighlightedText);

        // Horizontal rule e.g. "---" or "- - -" or "***"
        if (/^(\s*[-*_]\s*){3,}$/.test(trimmed)) {
          return <hr key={`${keyPrefix}-hr-${lineIndex}`} className={isLight ? "my-2 border-slate-200" : "my-2 border-emerald-900/40"} />;
        }

        // Blockquote callouts e.g. "> ⚠️ **Examiner Trap...**" or "> 💡 **Core Definition...**"
        const calloutNode = checkAndRenderBlockquoteCallout(
          line,
          lineIndex,
          keyPrefix,
          activeHighlightedText,
          isDecodingActive,
          isLight,
          (txt, key, lt) => renderInlineLineContent(txt, key, lt)
        );
        if (calloutNode) return calloutNode;

        // Interactive Socratic Checkpoint Card
        const checkpointNode = checkAndRenderCheckpointCard(
          line,
          lineIndex,
          keyPrefix,
          activeHighlightedText,
          isDecodingActive,
          isLight,
          (txt, key, lt) => renderInlineLineContent(txt, key, lt)
        );
        if (checkpointNode) return checkpointNode;

        // Markdown headings e.g. "# Chapter:", "## Topic:", "### Sub-topic:"
        const headingMatch = line.match(/^(\s*)(#{1,4})\s*(.*)/);
        if (headingMatch) {
          const hashes = headingMatch[2];
          const level = hashes.length;
          let headingText = headingMatch[3].trim().replace(/^[\*\#\s\-]+|[\*\#\s\-]+$/g, "");
          headingText = headingText.replace(/teacher\s+tip/gi, "Tip for Notebook");

          const specialHeading = renderSpecialChalkHeading(
            headingText,
            keyPrefix,
            lineIndex,
            isLight,
            (txt, key, lt) => renderInlineLineContent(txt, key, lt)
          );
          if (specialHeading) {
            return specialHeading;
          }

          const headingConfig = (() => {
            if (level === 1) {
              return {
                wrapper: `mt-4 mb-2 pt-1 pb-1.5 border-b ${isLight ? "border-slate-300/80" : "border-emerald-500/30"} flex items-center transition-opacity duration-300`,
                text: isLight
                  ? "text-slate-950 font-black text-lg sm:text-xl tracking-tight font-sans"
                  : "text-emerald-200 font-black text-lg sm:text-xl tracking-wide font-sans drop-shadow-xs",
              };
            }
            if (level === 2) {
              return {
                wrapper: `mt-3.5 mb-1.5 pt-0.5 pb-1 border-b ${isLight ? "border-slate-200" : "border-emerald-500/20"} flex items-center transition-opacity duration-300`,
                text: isLight
                  ? "text-slate-900 font-extrabold text-base sm:text-lg tracking-wide font-sans"
                  : "text-emerald-300 font-extrabold text-base sm:text-lg tracking-wide font-sans",
              };
            }
            if (level === 3) {
              return {
                wrapper: `mt-2.5 mb-1 pt-0.5 flex items-center transition-opacity duration-300`,
                text: isLight
                  ? "text-slate-800 font-bold text-[14.5px] sm:text-[15.5px] tracking-wide font-sans"
                  : "text-emerald-100 font-bold text-[14.5px] sm:text-[15.5px] tracking-wide font-sans",
              };
            }
            return {
              wrapper: `mt-2 mb-1 pt-0.5 flex items-center transition-opacity duration-300`,
              text: isLight
                ? "text-slate-700 font-semibold text-sm sm:text-[14.5px] font-sans"
                : "text-zinc-200 font-semibold text-sm sm:text-[14.5px] font-sans",
            };
          })();

          return (
            <div 
              key={`${keyPrefix}-h-${lineIndex}`} 
              className={`${headingConfig.wrapper} ${
                !isHighlighted && isDecodingActive ? "opacity-65" : "opacity-100"
              }`}
            >
              <span className={headingConfig.text}>
                {renderInlineLineContent(headingText, `${keyPrefix}-h-${lineIndex}`, isLight)}
              </span>
            </div>
          );
        }

        // List item containing definition, formula, chemical reaction, or note
        const listDefMatch = line.match(/^(\s*)(–|-|\*|\d+\.\s+)(definition|formula|equation|reaction|chemical\s*reaction|chemical\s*equation|balanced\s*equation|balanced\s*chemical\s*equation|note|important|hint|instruction|warning|alert|tip|teacher\s*tip|exam\s*tip|rule|concept|key\s+concept|question|answer|परिभाषा|सूत्र|समीकरण|अभिक्रिया|रासायनिक\s*अभिक्रिया|रासायनिक\s*समीकरण|नोट|महत्वपूर्ण|उदाहरण)\s*:\s*(.*)/i);
        if (listDefMatch) {
          const indent = listDefMatch[1];
          const rawLabel = listDefMatch[3].trim();
          const content = listDefMatch[4];
          const theme = getChalkThemeForLabel(rawLabel, isLight);
          const displayTitle = theme.labelTitle || rawLabel;

          // Check if this item is a mathematical formula or chemical reaction for high-fidelity card rendering
          const mathOrChemCard = checkAndRenderMathOrChemCard(content, rawLabel, displayTitle, `${keyPrefix}-listdef-card-${lineIndex}`, isHighlighted, isLight);
          if (mathOrChemCard) {
            return <div key={`${keyPrefix}-listdef-box-${lineIndex}`} style={{ marginLeft: `${indent.length * 6}px` }}>{mathOrChemCard}</div>;
          }
          return renderChalkDefinitionCard({
            lineIndex, indent, theme, displayTitle, content,
            keyPrefix: `${keyPrefix}-listdef`,
            isHighlighted, activeHighlightedText, isDecodingActive, isLight,
            renderInline: (txt, key, lt) => renderInlineLineContent(txt, key, lt),
          });
        }

        // List item bullet point or numbered rule
        const listMatch = line.match(/^(\s*)([-*•]\s*|\d+[\.)]\s+|\([a-z0-9]+\)\s+|[a-z]\)\s+)(.*)/i);
        if (listMatch) {
          const indent = listMatch[1];
          const bulletRaw = listMatch[2].trim();
          const content = listMatch[3];
          const isNumbered = /^(?:\d+[\.)]|\([a-z0-9]+\)|[a-z]\))$/i.test(bulletRaw);

          // Check if bullet point is a standalone formula or chemical reaction
          const bulletCard = checkAndRenderMathOrChemCard(
            content,
            "",
            "",
            `${keyPrefix}-list-card-${lineIndex}`,
            isHighlighted,
            isLight
          );
          if (bulletCard) {
            return (
              <div key={`${keyPrefix}-bullet-box-${lineIndex}`} style={{ paddingLeft: `${indent.length * 6}px` }}>
                {bulletCard}
              </div>
            );
          }
          
          return (
            <div 
              key={`${keyPrefix}-bullet-${lineIndex}`} 
              className="relative flex items-start text-left pl-1 sm:pl-2 py-0.5"
              style={{ paddingLeft: `${Math.min(indent.length * 6 + 4, 24)}px` }}
            >
              {isNumbered ? (
                <span className={isLight ? "text-slate-900 font-bold mr-2 select-none shrink-0 font-mono text-[13.5px] sm:text-[14px] mt-0.5" : "text-emerald-300 font-bold mr-2 select-none shrink-0 font-mono text-[13.5px] sm:text-[14px] mt-0.5"}>
                  {bulletRaw}
                </span>
              ) : (
                <span className={isLight ? "text-slate-400 font-extrabold mr-2 select-none shrink-0 text-sm leading-relaxed mt-0.5" : "text-emerald-400 font-extrabold mr-2 select-none shrink-0 text-sm leading-relaxed mt-0.5"}>
                  •
                </span>
              )}
              <span className={isLight ? "flex-1 text-slate-800 leading-[1.7] text-[14.5px] sm:text-[15px] font-normal" : "flex-1 text-zinc-100 leading-[1.7] text-[14.5px] sm:text-[15px]"}>
                {renderSpotlightedContent({
                  text: content,
                  keyPrefix: `${keyPrefix}-list-${lineIndex}`,
                  activeHighlightedText,
                  isDecodingActive,
                  isLight,
                  renderInline: (txt, key, lt) => renderInlineLineContent(txt, key, lt),
                })}
              </span>
            </div>
          );
        }

        // Definition key e.g. "Definition: ...", "Note: ...", "Formula: ..."
        const definitionMatch = line.match(/^([^:]+:\s*)(.*)/);
        if (definitionMatch && !trimmed.startsWith("http")) {
          let rawLabel = definitionMatch[1].replace(/:\s*$/, "").trim();
          rawLabel = rawLabel.replace(/^[\*\#\s\-]+|[\*\#\s\-]+$/g, "");
          if (/teacher\s*tip/i.test(rawLabel)) {
            rawLabel = "Tip for Notebook";
          }
          const content = definitionMatch[2];
          
          if (isValidDefinitionLabel(rawLabel)) {
            const isStructureHeading = /^(HEADING|SUB-HEADING|TITLE|TOPIC)$/i.test(rawLabel);
            
            if (isStructureHeading) {
              const isSub = /^SUB-HEADING$/i.test(rawLabel);
              return (
                <div 
                  key={`${keyPrefix}-heading-box-${lineIndex}`} 
                  className={`relative text-left py-1.5 border-b ${isLight ? "border-slate-200" : "border-white/10"} mb-2 mt-1`}
                >
                  <span className={`${isSub ? (isLight ? "text-slate-700 text-sm sm:text-base" : "text-sky-300 text-sm sm:text-base") : (isLight ? "text-slate-900 text-base sm:text-lg" : "text-emerald-300 text-base sm:text-lg")} font-bold block tracking-wide font-sans`}>
                    {renderInlineLineContent(content, `${keyPrefix}-heading-${lineIndex}`, isLight)}
                  </span>
                </div>
              );
            }

            const theme = getChalkThemeForLabel(rawLabel, isLight);
            const displayTitle = theme.labelTitle || rawLabel;

            const mathOrChemCard = checkAndRenderMathOrChemCard(content, rawLabel, displayTitle, `${keyPrefix}-def-card-${lineIndex}`, isHighlighted, isLight);
            if (mathOrChemCard) {
              return <React.Fragment key={`${keyPrefix}-def-frag-${lineIndex}`}>{mathOrChemCard}</React.Fragment>;
            }

            return renderChalkDefinitionCard({
              lineIndex, indent: "", theme, displayTitle, content,
              keyPrefix: `${keyPrefix}-def`,
              isHighlighted, activeHighlightedText, isDecodingActive, isLight,
              renderInline: (txt, key, lt) => renderInlineLineContent(txt, key, lt),
            });
          }
        }

        // Check if standalone plain line is a formula or chemical reaction
        const standaloneCard = checkAndRenderMathOrChemCard(
          trimmed,
          "",
          "",
          `${keyPrefix}-standalone-${lineIndex}`,
          isHighlighted,
          isLight
        );
        if (standaloneCard) {
          return <React.Fragment key={`${keyPrefix}-standalone-frag-${lineIndex}`}>{standaloneCard}</React.Fragment>;
        }

        // Standard plain text line with sentence-level spotlighting
        return (
          <div 
            key={`${keyPrefix}-line-${lineIndex}`} 
            className={`relative text-left leading-[1.7] text-[14.5px] sm:text-[15px] py-0.5 px-1 ${
              isLight ? "text-slate-800 font-normal" : "text-zinc-100"
            }`}
          >
            {renderSpotlightedContent({
              text: line,
              keyPrefix: `${keyPrefix}-plain-${lineIndex}`,
              activeHighlightedText,
              isDecodingActive,
              isLight,
              renderInline: (txt, key, lt) => renderInlineLineContent(txt, key, lt),
            })}
          </div>
        );
      })}
    </div>
  );
};
