import React from "react";
import { chalkAnnotationStore } from "../board/chalkAnnotationStore";
import { ChalkCircleSvg } from "../board/ChalkCircleSvg";

export const KEYWORD_REGEX = /\b(cell|plants?|chloroplast|photosynthesis|mitochondria|nucleus|vacuole|organelle|cellular|biology|organic|harmonics?|force|gravity|velocity|acceleration|circuit|voltage|current|logic|binary|gate|boolean|bit|input|output|theorem|formula|equation|hypotenuse|trigonometry|calculus|derivative|syllabus|syllable|molecule|atoms?|electron|proton|neutron|covalent|methane|bohr|equilibrium|skeletal|supply|demand|price|quantity|market)\b/gi;

export const highlightSmartKeywords = (text: string, idx: number | string, isLight: boolean = false) => {
  // 1. Direct match for active teacher chalk annotation
  const directAnnot = chalkAnnotationStore.getActiveAnnotationForTerm(text.trim());
  if (directAnnot) {
    return (
      <ChalkCircleSvg
        key={idx}
        color={directAnnot.color}
        shape={directAnnot.shape}
        label={directAnnot.label}
        isLightBg={isLight}
      >
        <span className={isLight ? "text-amber-900 font-bold" : "text-amber-300 font-bold"}>
          {text}
        </span>
      </ChalkCircleSvg>
    );
  }

  const parts = text.split(KEYWORD_REGEX);
  const defaultClass = isLight ? "text-slate-900 font-sans font-normal" : "text-zinc-100/95 font-sans tracking-wide";
  if (parts.length <= 1) {
    return <span key={idx} className={defaultClass}>{text}</span>;
  }

  return (
    <span key={idx} className="inline-wrap">
      {parts.map((part, pIdx) => {
        if (pIdx % 2 === 0) {
          if (!part) return null;
          const annot = chalkAnnotationStore.getActiveAnnotationForTerm(part.trim());
          if (annot) {
            return (
              <ChalkCircleSvg
                key={pIdx}
                color={annot.color}
                shape={annot.shape}
                label={annot.label}
                isLightBg={isLight}
              >
                <span className={defaultClass}>{part}</span>
              </ChalkCircleSvg>
            );
          }
          return <span key={pIdx} className={defaultClass}>{part}</span>;
        } else {
          const lower = part.toLowerCase();
          const annot = chalkAnnotationStore.getActiveAnnotationForTerm(part.trim());
          let colorClass = isLight ? "text-slate-900 font-medium" : "text-zinc-100/95";
          let glowColor = isLight ? "none" : "rgba(255, 255, 255, 0.2)";

          if (/^(cell|plants?|chloroplast|photosynthesis|mitochondria|nucleus|vacuole|organelle|cellular|biology|organic)$/.test(lower)) {
            colorClass = isLight ? "text-emerald-800 font-bold" : "text-emerald-300 font-bold";
            glowColor = isLight ? "none" : "rgba(52, 211, 153, 0.4)";
          } else if (/^(harmonics?|force|gravity|velocity|acceleration|circuit|voltage|current|logic|binary|gate|boolean|bit|input|output)$/.test(lower)) {
            colorClass = isLight ? "text-cyan-800 font-bold" : "text-cyan-300 font-bold";
            glowColor = isLight ? "none" : "rgba(34, 211, 238, 0.4)";
          } else if (/^(theorem|formula|equation|hypotenuse|trigonometry|calculus|derivative|syllabus|syllable)$/.test(lower)) {
            colorClass = isLight ? "text-rose-800 font-bold" : "text-rose-300 font-bold";
            glowColor = isLight ? "none" : "rgba(244, 114, 182, 0.4)";
          } else if (/^(molecule|atoms?|electron|proton|neutron|covalent|methane|bohr|equilibrium|skeletal)$/.test(lower)) {
            colorClass = isLight ? "text-amber-800 font-bold" : "text-yellow-200 font-bold";
            glowColor = isLight ? "none" : "rgba(253, 224, 71, 0.4)";
          } else if (/^(supply|demand|price|quantity|market)$/.test(lower)) {
            colorClass = isLight ? "text-orange-800 font-bold" : "text-orange-300 font-bold";
            glowColor = isLight ? "none" : "rgba(249, 115, 22, 0.4)";
          }

          if (annot) {
            return (
              <ChalkCircleSvg
                key={pIdx}
                color={annot.color}
                shape={annot.shape}
                label={annot.label}
                isLightBg={isLight}
              >
                <span className={`${colorClass} px-0.5`}>{part}</span>
              </ChalkCircleSvg>
            );
          }

          return (
            <span
              key={pIdx}
              className={`${colorClass} px-0.5 mx-0.5 rounded-sm inline-block transition-transform hover:scale-105 duration-200`}
              style={glowColor !== "none" ? { textShadow: `0 0 4px ${glowColor}` } : undefined}
            >
              {part}
            </span>
          );
        }
      })}
    </span>
  );
};
