/**
 * QuizTopicAccordionItem.tsx
 * Expandable topic accordion card with selection checkbox and formula preview drawer
 * Strict < 150 LOC, 100% modular.
 */
import React from "react";
import { Check, ChevronDown, ChevronUp, FileText, Sparkles, Sigma } from "lucide-react";
import { ExtractedTopicItem } from "./quizTypes";

interface QuizTopicAccordionItemProps {
  topic: ExtractedTopicItem;
  isSelected: boolean;
  onToggleSelect: () => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export const QuizTopicAccordionItem: React.FC<QuizTopicAccordionItemProps> = ({
  topic,
  isSelected,
  onToggleSelect,
  isExpanded,
  onToggleExpand,
}) => {
  const hasFormulas = Boolean(topic.formulas && topic.formulas.length > 0);

  return (
    <div
      className={`rounded-2xl border transition-all duration-200 overflow-hidden text-left ${
        isSelected
          ? "border-[#796AEF] bg-indigo-50/40 shadow-2xs"
          : "border-slate-200/80 bg-white hover:border-slate-300"
      }`}
    >
      {/* Main Clickable Header Row */}
      <div className="p-2.5 sm:p-3.5 flex items-center justify-between gap-2 sm:gap-3">
        {/* Selection Checkbox & Topic Info */}
        <div
          onClick={onToggleSelect}
          className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 cursor-pointer select-none active:scale-[0.99]"
        >
          {/* Custom Checkbox Touch Target */}
          <div className="min-w-[36px] min-h-[36px] -ml-1 rounded-xl flex items-center justify-center shrink-0 cursor-pointer active:scale-90">
            <div
              className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all ${
                isSelected
                  ? "bg-[#796AEF] text-white shadow-xs"
                  : "border-2 border-slate-300 bg-white hover:border-slate-400"
              }`}
            >
              {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </div>

          {/* Topic Title & Context Badges */}
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                className={`text-xs sm:text-[13.5px] font-extrabold truncate ${
                  isSelected ? "text-slate-900" : "text-slate-700"
                }`}
              >
                {topic.title}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
              {topic.isCurrent && (
                <span className="bg-amber-100/80 text-amber-900 font-bold px-1.5 py-0.2 rounded-md">
                  Live
                </span>
              )}
              {topic.hasBoardNotes && (
                <span className="bg-emerald-100/80 text-emerald-800 font-bold px-1.5 py-0.2 rounded-md flex items-center gap-0.5">
                  <FileText className="w-2.5 h-2.5" />
                  <span>Notes</span>
                </span>
              )}
              {hasFormulas && (
                <span className="text-slate-400">
                  {topic.formulas!.length} formula{topic.formulas!.length > 1 ? "s" : ""}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Expand Formulas Trigger (if formulas available) */}
        {hasFormulas && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand();
            }}
            className="min-w-[36px] min-h-[36px] p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer shrink-0 flex items-center justify-center gap-1 text-[11px] font-mono font-bold active:scale-90"
            title={isExpanded ? "Hide formulas" : "View formulas"}
          >
            <Sigma className="w-3.5 h-3.5 text-[#796AEF]" />
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>
        )}
      </div>

      {/* Accordion Drawer for Formulas */}
      {hasFormulas && isExpanded && (
        <div className="px-3.5 pb-3 pt-1 border-t border-slate-100 bg-white/70 space-y-1.5 animate-fadeIn">
          <div className="flex items-center gap-1 text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-500">
            <Sparkles className="w-3 h-3 text-[#796AEF]" />
            <span>Extracted Chalkboard Formulas:</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {topic.formulas!.map((formula, fIdx) => (
              <span
                key={fIdx}
                className="text-[11px] font-mono bg-white text-[#796AEF] border border-indigo-100 px-2 py-0.5 rounded-lg shadow-2xs font-semibold select-all"
              >
                {formula}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizTopicAccordionItem;
