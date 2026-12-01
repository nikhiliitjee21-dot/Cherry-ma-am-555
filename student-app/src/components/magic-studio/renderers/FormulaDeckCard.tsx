/**
 * FormulaDeckCard.tsx
 * High-yield formula flashcard cards with KaTeX equations, symbol tables, and units.
 * Strict < 300 LOC cap and clean presentation layout.
 */
import React from "react";
import { FormulaCardItem } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface FormulaDeckCardProps {
  formulas?: FormulaCardItem[];
  fallbackMarkdown?: string;
}

export const FormulaDeckCard: React.FC<FormulaDeckCardProps> = ({ formulas = [], fallbackMarkdown }) => {
  if (formulas.length === 0 && fallbackMarkdown) {
    return (
      <div className="p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl text-slate-800 text-xs leading-relaxed text-left">
        <MathRenderer text={fallbackMarkdown} isLightBg={true} />
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 text-left">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="text-base">⚡</span>
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            Formula Revision Deck
          </h4>
        </div>
        <span className="text-[10px] bg-indigo-50 text-[#796AEF] border border-indigo-200 font-bold px-2 py-0.5 rounded-full">
          {formulas.length} Formulas
        </span>
      </div>

      <div className="space-y-3">
        {formulas.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 bg-white border border-slate-200/90 rounded-2xl shadow-2xs hover:border-indigo-300 transition-all space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <h5 className="text-xs font-bold text-slate-800">
                {item.name}
              </h5>
              <span className="text-[10px] text-slate-500 font-mono">#{idx + 1}</span>
            </div>

            {/* LaTeX Equation Hero Box */}
            <div className="p-3 bg-slate-900 text-white rounded-xl text-center font-mono text-sm sm:text-base overflow-x-auto scrollbar-none shadow-xs">
              <MathRenderer text={item.latexEquation} isLightBg={false} />
            </div>

            {/* Symbols Meaning & Units */}
            {item.symbolsMeaning && item.symbolsMeaning.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-1">
                {item.symbolsMeaning.map((sym, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-1.5 bg-slate-50 rounded-lg border border-slate-200/70 text-[10.5px]"
                  >
                    <span className="font-bold text-slate-900">{sym.symbol}: </span>
                    <span className="text-slate-600">{sym.meaning} </span>
                    {sym.unit && (
                      <span className="text-indigo-600 font-mono">[{sym.unit}]</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Condition */}
            {item.applicationCondition && (
              <div className="text-[11px] text-slate-600 pl-1">
                <span className="font-bold text-slate-800">Condition: </span>
                {item.applicationCondition}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormulaDeckCard;
