/**
 * AdminMathSymbolToolbar.tsx
 * Ultra-Clean 1-Click Math & Science Quick-Insert Toolbar for Admin Studio.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * 
 * Features:
 * - 1-Click cursor-aware insertion into any input or textarea
 * - Instant React state sync via synthetic input event dispatch
 * - Categorized symbol collections (Quick, Algebra, Trig/Greek, Geometry, Chemistry)
 * - Both Unicode standard symbols & LaTeX mode support
 * - Mobile-responsive with smooth horizontal scroll and touch-friendly targets
 */
import React, { useState } from "react";
import {
  Sparkles,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Code2,
  Smile,
  Atom,
  Shapes,
  Binary,
} from "lucide-react";

export type SymbolCategory = "quick" | "algebra" | "trig_greek" | "geometry" | "chemistry";

export interface SymbolItem {
  label: string;          // Display on button, e.g. "x²"
  insertText: string;     // Text inserted into input, e.g. "²" or "$x^2$"
  title?: string;         // Tooltip description
  latexInsertText?: string;
}

export const SYMBOL_COLLECTIONS: Record<SymbolCategory, { title: string; icon: any; items: SymbolItem[] }> = {
  quick: {
    title: "Quick",
    icon: Sparkles,
    items: [
      { label: "²", insertText: "²", latexInsertText: "^2", title: "Squared (Power 2)" },
      { label: "³", insertText: "³", latexInsertText: "^3", title: "Cubed (Power 3)" },
      { label: "√x", insertText: "√", latexInsertText: "\\sqrt{}", title: "Square Root" },
      { label: "½", insertText: "½", latexInsertText: "\\frac{1}{2}", title: "One Half (1/2)" },
      { label: "±", insertText: "±", latexInsertText: "\\pm", title: "Plus-Minus" },
      { label: "π", insertText: "π", latexInsertText: "\\pi", title: "Pi" },
      { label: "θ", insertText: "θ", latexInsertText: "\\theta", title: "Theta (Angle)" },
      { label: "°", insertText: "°", latexInsertText: "^\\circ", title: "Degree Symbol" },
      { label: "Δ", insertText: "Δ", latexInsertText: "\\Delta", title: "Delta / Triangle" },
      { label: "→", insertText: "→", latexInsertText: "\\rightarrow", title: "Arrow / Reaction" },
      { label: "≠", insertText: "≠", latexInsertText: "\\neq", title: "Not Equal" },
      { label: "≈", insertText: "≈", latexInsertText: "\\approx", title: "Approximately" },
    ],
  },
  algebra: {
    title: "Algebra & Powers",
    icon: Binary,
    items: [
      { label: "x²", insertText: "²", latexInsertText: "x^2", title: "Power 2" },
      { label: "x³", insertText: "³", latexInsertText: "x^3", title: "Power 3" },
      { label: "xⁿ", insertText: "ⁿ", latexInsertText: "x^n", title: "Power n" },
      { label: "√x", insertText: "√", latexInsertText: "\\sqrt{x}", title: "Square Root" },
      { label: "∛x", insertText: "∛", latexInsertText: "\\sqrt[3]{x}", title: "Cube Root" },
      { label: "a/b", insertText: "a/b", latexInsertText: "\\frac{a}{b}", title: "Fraction" },
      { label: "½", insertText: "½", latexInsertText: "\\frac{1}{2}", title: "Half" },
      { label: "¼", insertText: "¼", latexInsertText: "\\frac{1}{4}", title: "Quarter" },
      { label: "¾", insertText: "¾", latexInsertText: "\\frac{3}{4}", title: "Three Quarters" },
      { label: "±", insertText: "±", latexInsertText: "\\pm", title: "Plus-Minus" },
      { label: "≠", insertText: "≠", latexInsertText: "\\neq", title: "Not Equal" },
      { label: "≤", insertText: "≤", latexInsertText: "\\le", title: "Less than or equal" },
      { label: "≥", insertText: "≥", latexInsertText: "\\ge", title: "Greater than or equal" },
      { label: "≈", insertText: "≈", latexInsertText: "\\approx", title: "Approximate" },
      { label: "∞", insertText: "∞", latexInsertText: "\\infty", title: "Infinity" },
      { label: "×", insertText: "×", latexInsertText: "\\times", title: "Multiplication Sign" },
      { label: "÷", insertText: "÷", latexInsertText: "\\div", title: "Division Sign" },
    ],
  },
  trig_greek: {
    title: "Trigonometry & Greek",
    icon: Smile,
    items: [
      { label: "θ", insertText: "θ", latexInsertText: "\\theta", title: "Theta" },
      { label: "α", insertText: "α", latexInsertText: "\\alpha", title: "Alpha" },
      { label: "β", insertText: "β", latexInsertText: "\\beta", title: "Beta" },
      { label: "γ", insertText: "γ", latexInsertText: "\\gamma", title: "Gamma" },
      { label: "π", insertText: "π", latexInsertText: "\\pi", title: "Pi" },
      { label: "°", insertText: "°", latexInsertText: "^\\circ", title: "Degree" },
      { label: "sin θ", insertText: "sin θ", latexInsertText: "\\sin\\theta", title: "Sine" },
      { label: "cos θ", insertText: "cos θ", latexInsertText: "\\cos\\theta", title: "Cosine" },
      { label: "tan θ", insertText: "tan θ", latexInsertText: "\\tan\\theta", title: "Tangent" },
      { label: "sin²θ", insertText: "sin²θ", latexInsertText: "\\sin^2\\theta", title: "Sine Squared" },
      { label: "cos²θ", insertText: "cos²θ", latexInsertText: "\\cos^2\\theta", title: "Cosine Squared" },
      { label: "λ", insertText: "λ", latexInsertText: "\\lambda", title: "Lambda" },
      { label: "μ", insertText: "μ", latexInsertText: "\\mu", title: "Mu" },
      { label: "Σ", insertText: "Σ", latexInsertText: "\\sum", title: "Sigma / Sum" },
      { label: "ω", insertText: "ω", latexInsertText: "\\omega", title: "Omega" },
    ],
  },
  geometry: {
    title: "Geometry & Proofs",
    icon: Shapes,
    items: [
      { label: "Δ", insertText: "Δ", latexInsertText: "\\Delta", title: "Triangle" },
      { label: "∠", insertText: "∠", latexInsertText: "\\angle", title: "Angle" },
      { label: "⊥", insertText: "⊥", latexInsertText: "\\perp", title: "Perpendicular" },
      { label: "∥", insertText: "∥", latexInsertText: "\\parallel", title: "Parallel" },
      { label: "~", insertText: "~", latexInsertText: "\\sim", title: "Similar to" },
      { label: "≅", insertText: "≅", latexInsertText: "\\cong", title: "Congruent to" },
      { label: "πr²", insertText: "πr²", latexInsertText: "\\pi r^2", title: "Area of Circle" },
      { label: "2πr", insertText: "2πr", latexInsertText: "2\\pi r", title: "Circumference" },
      { label: "°", insertText: "°", latexInsertText: "^\\circ", title: "Degrees" },
      { label: "′", insertText: "′", latexInsertText: "'", title: "Minutes" },
      { label: "″", insertText: "″", latexInsertText: "''", title: "Seconds" },
      { label: "⊙", insertText: "⊙", latexInsertText: "\\odot", title: "Circle with dot" },
    ],
  },
  chemistry: {
    title: "Chemistry & Science",
    icon: Atom,
    items: [
      { label: "→", insertText: "→", latexInsertText: "\\rightarrow", title: "Reaction Arrow" },
      { label: "⇌", insertText: "⇌", latexInsertText: "\\rightleftharpoons", title: "Equilibrium Arrow" },
      { label: "↑", insertText: "↑", latexInsertText: "\\uparrow", title: "Gas Evolved" },
      { label: "↓", insertText: "↓", latexInsertText: "\\downarrow", title: "Precipitate Formed" },
      { label: "Δ", insertText: "Δ", latexInsertText: "\\xrightarrow{\\Delta}", title: "Heat (Delta)" },
      { label: "H₂O", insertText: "H₂O", latexInsertText: "\\text{H}_2\\text{O}", title: "Water" },
      { label: "CO₂", insertText: "CO₂", latexInsertText: "\\text{CO}_2", title: "Carbon Dioxide" },
      { label: "SO₄²⁻", insertText: "SO₄²⁻", latexInsertText: "\\text{SO}_4^{2-}", title: "Sulfate Ion" },
      { label: "(s)", insertText: "(s)", latexInsertText: "\\text{(s)}", title: "Solid State" },
      { label: "(l)", insertText: "(l)", latexInsertText: "\\text{(l)}", title: "Liquid State" },
      { label: "(g)", insertText: "(g)", latexInsertText: "\\text{(g)}", title: "Gaseous State" },
      { label: "(aq)", insertText: "(aq)", latexInsertText: "\\text{(aq)}", title: "Aqueous Solution" },
    ],
  },
};

/**
 * Programmatically inserts text into an HTMLInputElement or HTMLTextAreaElement
 * at current cursor/selection position and triggers React onChange handler.
 */
export function insertSymbolAtCursor(
  element: HTMLInputElement | HTMLTextAreaElement | null,
  textToInsert: string,
  onValueChange?: (val: string) => void
) {
  if (!element) return;

  const start = element.selectionStart ?? element.value.length;
  const end = element.selectionEnd ?? element.value.length;
  const originalValue = element.value;

  const newValue = originalValue.substring(0, start) + textToInsert + originalValue.substring(end);

  // Update value and trigger React synthetic change event
  element.value = newValue;

  // React 16+ setter hack to trigger state update
  if (typeof window !== "undefined") {
    const nativeInputValueSetter =
      Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement?.prototype, "value")?.set ||
      Object.getOwnPropertyDescriptor(window.HTMLInputElement?.prototype, "value")?.set;

    if (nativeInputValueSetter) {
      nativeInputValueSetter.call(element, newValue);
    }
  }

  try {
    const ev = typeof Event !== "undefined" ? new Event("input", { bubbles: true }) : { type: "input" };
    element.dispatchEvent(ev as any);
  } catch (e) {
    // Ignore in non-browser environment
  }

  onValueChange?.(newValue);

  // Restore cursor position immediately after inserted symbol
  const newPos = start + textToInsert.length;
  element.focus();
  element.setSelectionRange(newPos, newPos);
}

export interface AdminMathSymbolToolbarProps {
  /** Optional target input/textarea element ref */
  targetRef?: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
  /** Optional direct element reference (e.g. currently or last-focused input/textarea) */
  targetElement?: HTMLInputElement | HTMLTextAreaElement | null;
  /** Direct callback when a symbol is clicked */
  onInsert?: (symbolText: string) => void;
  /** Custom wrapper className */
  className?: string;
  /** Whether to output LaTeX syntax or Clean Unicode characters */
  defaultLatexMode?: boolean;
}

export const AdminMathSymbolToolbar: React.FC<AdminMathSymbolToolbarProps> = ({
  targetRef,
  targetElement,
  onInsert,
  className = "",
  defaultLatexMode = false,
}) => {
  const [activeCategory, setActiveCategory] = useState<SymbolCategory>("quick");
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [isLatexMode, setIsLatexMode] = useState<boolean>(defaultLatexMode);

  const handleSymbolClick = (item: SymbolItem) => {
    const textToInsert = isLatexMode && item.latexInsertText ? item.latexInsertText : item.insertText;

    const el = targetElement || targetRef?.current;
    if (el) {
      insertSymbolAtCursor(el, textToInsert);
    }

    onInsert?.(textToInsert);
  };

  const activeCollection = SYMBOL_COLLECTIONS[activeCategory];

  return (
    <div
      className={`bg-slate-50/90 border border-slate-200/90 rounded-2xl p-2 sm:p-2.5 transition-all text-xs ${className}`}
    >
      {/* Top Header: Category Pills, LaTeX Toggle, and Collapse Trigger */}
      <div className="flex items-center justify-between gap-1.5 flex-wrap">
        {/* Category switcher pills */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
          {(Object.keys(SYMBOL_COLLECTIONS) as SymbolCategory[]).map((cat) => {
            const collection = SYMBOL_COLLECTIONS[cat];
            const Icon = collection.icon;
            const isActive = activeCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setIsExpanded(true);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 transition-all cursor-pointer min-h-[34px] ${
                  isActive
                    ? "bg-[#796AEF] text-white shadow-xs"
                    : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/70"
                }`}
                title={collection.title}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-[#796AEF]"}`} />
                <span>{collection.title}</span>
              </button>
            );
          })}
        </div>

        {/* Right Tools: LaTeX toggle + Collapse Button */}
        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
          <button
            type="button"
            onClick={() => setIsLatexMode(!isLatexMode)}
            className={`min-h-[34px] px-2.5 py-1 rounded-xl text-[10.5px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
              isLatexMode
                ? "bg-violet-100 border-violet-300 text-[#796AEF]"
                : "bg-white border-slate-200 text-slate-500 hover:text-slate-800"
            }`}
            title={isLatexMode ? "Inserting LaTeX code ($...$)" : "Inserting direct visual Unicode (x², √5, θ)"}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{isLatexMode ? "LaTeX ($)" : "Unicode (Clean)"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-[34px] h-[34px] min-w-[34px] min-h-[34px] rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 flex items-center justify-center transition-colors cursor-pointer"
            title={isExpanded ? "Collapse symbol bar" : "Expand symbol bar"}
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Symbols Grid */}
      {isExpanded && (
        <div className="mt-2 pt-2 border-t border-slate-200/70">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {activeCollection.items.map((item, idx) => {
              const displayText = item.label;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSymbolClick(item)}
                  title={item.title || item.label}
                  className="min-w-[38px] h-[38px] px-2.5 rounded-xl bg-white hover:bg-violet-50 text-slate-900 hover:text-[#796AEF] border border-slate-200 hover:border-[#796AEF]/40 font-bold text-xs flex items-center justify-center shrink-0 active:scale-95 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
                >
                  {displayText}
                </button>
              );
            })}
          </div>
          <div className="text-[10px] text-slate-400 font-medium mt-1 flex items-center justify-between">
            <span>Tap any symbol to insert at cursor</span>
            <span className="text-slate-400 italic">No code typing needed</span>
          </div>
        </div>
      )}
    </div>
  );
};
