/**
 * chalkSpecialHeadingHelper.tsx
 * Clean, distraction-free heading decorator for pedagogical phases:
 * - Phase 4 Doubt & Cognitive Breakdown (#796AEF)
 * - Phase 3 Exam Trap Alert (Rose Pink #FB7185)
 * - Phase 3 Step-by-Step Calculation & Final Result (Mint Emerald / Amber)
 *
 * Strict < 150 LOC, 100% modular.
 */
import React from "react";
import { checkIsNotebookActive } from "./chalkThemes";

interface SpecialHeadingConfig {
  tag: string;
  emoji: string;
  lightBg: string;
  lightBorder: string;
  lightText: string;
  darkBg: string;
  darkBorder: string;
  darkText: string;
}

function getHeadingConfig(lower: string): SpecialHeadingConfig | null {
  // 1. Exam Trap / Identified Mistake
  if (
    lower.includes("mistake") ||
    lower.includes("trap") ||
    lower.includes("pitfall") ||
    lower.includes("warning") ||
    lower.includes("सावधानी") ||
    lower.includes("गलती") ||
    lower.includes("⚠️")
  ) {
    const isMistake = lower.includes("mistake") || lower.includes("गलती");
    return {
      tag: isMistake ? "Mistake Identified" : "Exam Trap",
      emoji: "⚠️",
      lightBg: "bg-rose-50/70",
      lightBorder: "border-rose-500",
      lightText: "text-rose-900",
      darkBg: "bg-rose-500/10",
      darkBorder: "border-rose-400/80",
      darkText: "text-rose-200",
    };
  }

  // 2. Doubt Solver / Cognitive Breakdown
  if (
    lower.includes("cognitive breakdown") ||
    lower.includes("doubt solver") ||
    lower.includes("doubt") ||
    lower.includes("misconception") ||
    lower.includes("जिज्ञासा") ||
    lower.includes("🔍")
  ) {
    return {
      tag: "Doubt Breakdown",
      emoji: "🔍",
      lightBg: "bg-[#EEF2FF]",
      lightBorder: "border-[#796AEF]",
      lightText: "text-[#1E293B]",
      darkBg: "bg-[#796AEF]/10",
      darkBorder: "border-[#796AEF]",
      darkText: "text-indigo-200",
    };
  }

  // 3. Step 2 Calculation & Final Result
  if (
    lower.includes("calculation") ||
    lower.includes("final result") ||
    lower.includes("boxed answer") ||
    (lower.includes("step 2") && !lower.includes("step 1")) ||
    lower.includes("🎯")
  ) {
    return {
      tag: "Calculation & Result",
      emoji: "🎯",
      lightBg: "bg-emerald-50/80",
      lightBorder: "border-emerald-600",
      lightText: "text-emerald-950",
      darkBg: "bg-emerald-500/10",
      darkBorder: "border-emerald-400",
      darkText: "text-emerald-200",
    };
  }

  // 4. Step 1 Formula Selection & Substitution
  if (
    lower.includes("step 1") ||
    lower.includes("step-1") ||
    lower.includes("substitution") ||
    lower.includes("🔢")
  ) {
    return {
      tag: "Step 1: Substitution",
      emoji: "🔢",
      lightBg: "bg-indigo-50/70",
      lightBorder: "border-indigo-600",
      lightText: "text-indigo-950",
      darkBg: "bg-indigo-500/10",
      darkBorder: "border-indigo-400",
      darkText: "text-indigo-200",
    };
  }

  // 5. Given Data & Target Variables
  if (
    lower.includes("given data") ||
    lower.includes("given values") ||
    lower.includes("to find") ||
    lower.includes("📋")
  ) {
    return {
      tag: "Given Data",
      emoji: "📋",
      lightBg: "bg-sky-50/70",
      lightBorder: "border-sky-500",
      lightText: "text-sky-950",
      darkBg: "bg-sky-500/10",
      darkBorder: "border-sky-400",
      darkText: "text-sky-200",
    };
  }

  // 6. Worked Numerical / Problem Statement
  if (
    lower.includes("worked numerical") ||
    lower.includes("worked example") ||
    lower.includes("problem statement") ||
    (lower.includes("numerical") && !lower.includes("step")) ||
    lower.includes("📝")
  ) {
    return {
      tag: "Worked Numerical",
      emoji: "📝",
      lightBg: "bg-amber-50/70",
      lightBorder: "border-amber-500",
      lightText: "text-amber-950",
      darkBg: "bg-amber-500/10",
      darkBorder: "border-amber-400",
      darkText: "text-amber-200",
    };
  }

  // 7. Core Intuition / Big Idea
  if (
    lower.includes("core intuition") ||
    lower.includes("the big idea") ||
    lower.includes("big idea") ||
    lower.includes("intuition") ||
    lower.includes("मूल सिद्धांत")
  ) {
    return {
      tag: "Core Intuition",
      emoji: "💡",
      lightBg: "bg-emerald-50/70",
      lightBorder: "border-emerald-600",
      lightText: "text-emerald-950",
      darkBg: "bg-emerald-950/30",
      darkBorder: "border-emerald-400",
      darkText: "text-emerald-200",
    };
  }

  // 8. Golden Formula Slate
  if (
    lower.includes("golden formula") ||
    lower.includes("core formula") ||
    lower.includes("formula slate") ||
    lower.includes("मुख्य सूत्र")
  ) {
    return {
      tag: "Key Formula",
      emoji: "📐",
      lightBg: "bg-amber-50/70",
      lightBorder: "border-amber-500",
      lightText: "text-amber-950",
      darkBg: "bg-amber-950/25",
      darkBorder: "border-amber-400",
      darkText: "text-amber-200",
    };
  }

  return null;
}

export function renderSpecialChalkHeading(
  headingText: string,
  keyPrefix: string,
  lineIndex: number,
  isLight: boolean,
  renderInline: (text: string, key: string, isLight: boolean) => React.ReactNode
): React.ReactNode | null {
  const lower = headingText.toLowerCase();
  const config = getHeadingConfig(lower);
  if (!config) return null;
  const isNotebook = checkIsNotebookActive();

  return (
    <div
      key={`${keyPrefix}-spec-h-${lineIndex}`}
      className={`my-2.5 p-2 sm:p-2.5 rounded-r-xl rounded-l-xs border-l-[3.5px] transition-all duration-200 ${
        isNotebook
          ? `bg-transparent ${config.lightBorder} ${config.lightText}`
          : isLight
            ? `${config.lightBg} ${config.lightBorder} ${config.lightText}`
            : `${config.darkBg} ${config.darkBorder} ${config.darkText}`
      }`}
    >
      <div className="flex items-center gap-1.5 mb-1 select-none">
        <span className={`text-[10px] sm:text-[10.5px] uppercase font-mono font-bold tracking-wider px-1.5 py-0.5 rounded flex items-center gap-1 ${
          isNotebook ? "bg-amber-100/60 text-slate-700" : "bg-black/10 dark:bg-white/10"
        }`}>
          <span>{config.emoji}</span>
          <span>{config.tag}</span>
        </span>
      </div>
      <div className="font-sans font-bold text-[14px] sm:text-[15px] tracking-wide leading-snug">
        {renderInline(headingText, `${keyPrefix}-spec-h-${lineIndex}`, isLight)}
      </div>
    </div>
  );
}
