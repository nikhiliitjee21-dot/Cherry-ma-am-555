import React from "react";
import { renderKatexCached } from "./katexCache";
import { TeacherLaserWand } from "../board/TeacherLaserWand";
import { isChemicalEquation } from "./formulaDetector";
import { KaTeXErrorBoundary } from "./KaTeXErrorBoundary";

interface MathBlockRendererProps {
  part: string;
  index: number;
  segIdx: number;
  isLight: boolean;
  isMathHighlighted: boolean;
  isDecodingActive?: boolean;
}

export const MathBlockRenderer: React.FC<MathBlockRendererProps> = ({
  part,
  index,
  segIdx,
  isLight,
  isMathHighlighted,
  isDecodingActive = false,
}) => {
  const trimmedPart = part.trim();
  const isEnv = /^\\begin\s*\{\s*[a-zA-Z*]+\s*\}/i.test(trimmedPart);
  const formula = isEnv ? trimmedPart : trimmedPart.slice(2, -2).trim();
  const isChem = formula.startsWith("\\ce{") || isChemicalEquation(formula);

  return (
    <KaTeXErrorBoundary fallbackFormula={formula} isLight={isLight}>
      <MathBlockInner
        part={part}
        formula={formula}
        index={index}
        segIdx={segIdx}
        isLight={isLight}
        isChem={isChem}
        isMathHighlighted={isMathHighlighted}
      />
    </KaTeXErrorBoundary>
  );
};

interface MathBlockInnerProps {
  part: string;
  formula: string;
  index: number;
  segIdx: number;
  isLight: boolean;
  isChem: boolean;
  isMathHighlighted: boolean;
}

const MathBlockInner: React.FC<MathBlockInnerProps> = ({
  part,
  formula,
  index,
  segIdx,
  isLight,
  isChem,
  isMathHighlighted,
}) => {
  try {
    const html = renderKatexCached(formula, true);
    return (
      <div
        className="my-3 sm:my-3.5 py-1 text-center font-mono leading-normal max-w-full overflow-x-auto relative transition-all duration-300 select-text"
        id={`math-block-${segIdx}-${index}`}
      >
        {isMathHighlighted && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
            <TeacherLaserWand label={isChem ? "Equation" : "Formula"} isLightBg={isLight} compact />
          </div>
        )}
        <div
          className={`overflow-x-auto max-w-full text-center font-mono select-all text-[16px] sm:text-[18px] py-1 ${
            isLight
              ? "text-slate-900 font-semibold"
              : isChem
              ? "text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.18)]"
              : "text-[#FCD34D] drop-shadow-[0_0_8px_rgba(252,211,77,0.18)]"
          }`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    );
  } catch {
    return (
      <span key={`error-block-math-${index}`} className="text-amber-400 font-mono text-xs">
        {part}
      </span>
    );
  }
};

