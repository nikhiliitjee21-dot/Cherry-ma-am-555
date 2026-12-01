/**
 * AdminSprintQuestionFormModal.tsx
 * Ultra-Clean Mobile-Responsive Formula Speed Sprint Question Editor for Admin Portal.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 */
import React, { useState, useEffect } from "react";
import {
  X,
  Save,
  Zap,
  CheckCircle2,
  Clock,
  Sparkles,
  HelpCircle,
  Lightbulb,
  ClipboardPaste,
} from "lucide-react";
import {
  AdminSprintItem,
  saveAdminSprintQuestion,
} from "../../../services/adminQuestionBankService";
import { renderTextWithKatex } from "../../infographic/katexUtils";
import { AdminMathSymbolToolbar } from "../toolbar/AdminMathSymbolToolbar";
import { AdminSmartPasteModal } from "../toolbar/AdminSmartPasteModal";
import { ParsedQuestionResult } from "../../../utils/smartQuestionParser";

interface AdminSprintQuestionFormModalProps {
  isOpen: boolean;
  sprint: AdminSprintItem | null;
  onClose: () => void;
  onSaveSuccess: (saved: AdminSprintItem) => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const AdminSprintQuestionFormModal: React.FC<AdminSprintQuestionFormModalProps> = ({
  isOpen,
  sprint,
  onClose,
  onSaveSuccess,
}) => {
  const [day, setDay] = useState<number>(1);
  const [questionNumber, setQuestionNumber] = useState<number>(1);
  const [prompt, setPrompt] = useState<string>("");
  const [options, setOptions] = useState<{ label: "A" | "B" | "C" | "D"; text: string }[]>([
    { label: "A", text: "" },
    { label: "B", text: "" },
    { label: "C", text: "" },
    { label: "D", text: "" },
  ]);
  const [correctLabel, setCorrectLabel] = useState<"A" | "B" | "C" | "D">("A");
  const [formulaNote, setFormulaNote] = useState<string>("");
  const [explanation, setExplanation] = useState<string>("");
  const [showPreview, setShowPreview] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Toolbar & Smart Paste State
  const [isSmartPasteOpen, setIsSmartPasteOpen] = useState<boolean>(false);
  const [lastFocusedEl, setLastFocusedEl] = useState<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (sprint) {
      setDay(sprint.day || 1);
      setQuestionNumber(sprint.questionNumber || 1);
      setPrompt(sprint.prompt || "");
      setOptions(
        sprint.options?.length === 4
          ? sprint.options
          : [
              { label: "A", text: sprint.options?.[0]?.text || "" },
              { label: "B", text: sprint.options?.[1]?.text || "" },
              { label: "C", text: sprint.options?.[2]?.text || "" },
              { label: "D", text: sprint.options?.[3]?.text || "" },
            ]
      );
      setCorrectLabel(sprint.correctLabel || "A");
      setFormulaNote(sprint.formulaNote || "");
      setExplanation(sprint.explanation || "");
    } else {
      setDay(1);
      setQuestionNumber(1);
      setPrompt("");
      setOptions([
        { label: "A", text: "" },
        { label: "B", text: "" },
        { label: "C", text: "" },
        { label: "D", text: "" },
      ]);
      setCorrectLabel("A");
      setFormulaNote("");
      setExplanation("");
    }
    setErrorMsg("");
  }, [sprint, isOpen]);

  if (!isOpen) return null;

  const handleOptionChange = (idx: number, text: string) => {
    setOptions((prev) => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], text };
      return copy;
    });
  };

  const handleApplySmartPaste = (parsed: ParsedQuestionResult) => {
    if (parsed.statement) setPrompt(parsed.statement);
    if (parsed.options && parsed.options.length >= 2) {
      setOptions([
        { label: "A", text: parsed.options[0]?.text || "" },
        { label: "B", text: parsed.options[1]?.text || "" },
        { label: "C", text: parsed.options[2]?.text || "" },
        { label: "D", text: parsed.options[3]?.text || "" },
      ]);
    }
    if (parsed.correctOption) setCorrectLabel(parsed.correctOption);
    if (parsed.formulaNote || parsed.hint) setFormulaNote(parsed.formulaNote || parsed.hint || "");
    if (parsed.explanation) setExplanation(parsed.explanation);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setErrorMsg("Question prompt statement is required.");
      return;
    }
    if (options.some((o) => !o.text.trim())) {
      setErrorMsg("All 4 option choices (A, B, C, D) must have text.");
      return;
    }

    const saved = saveAdminSprintQuestion({
      id: sprint?.id,
      day,
      questionNumber,
      prompt: prompt.trim(),
      options: options.map((o) => ({ ...o, text: o.text.trim() })),
      correctLabel,
      formulaNote: formulaNote.trim() || "Recall standard formula.",
      explanation: explanation.trim() || "Correct option derived directly from formula application.",
    });

    onSaveSuccess(saved);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/90 w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-violet-50/70 to-amber-50/40">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 shadow-xs">
              <Zap className="w-5 h-5 fill-amber-500" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight flex items-center gap-1.5">
                <span>{sprint ? "Edit Speed Sprint Formula" : "Add Speed Sprint Formula"}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                  Day {day} · Q{questionNumber}
                </span>
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                10-Minute Rapid Formula Recall Quest (CBSE Class 10 Maths)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSmartPasteOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-violet-100 hover:bg-violet-200 text-[#796AEF] border border-violet-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer min-h-[36px]"
              title="Auto-paste and parse raw sprint formula question"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>Smart Paste</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full hover:bg-slate-200/60 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {/* Quick Math & Science Symbol Insertion Toolbar */}
          <AdminMathSymbolToolbar targetElement={lastFocusedEl} />

          {errorMsg && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <X className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Row 1: Day & Question Number */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Bootcamp Day</label>
              <select
                value={day}
                onChange={(e) => setDay(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
              >
                {[1, 2, 3, 4, 5].map((d) => (
                  <option key={d} value={d}>
                    Day {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Question Number</label>
              <input
                type="number"
                min={1}
                max={10}
                value={questionNumber}
                onChange={(e) => setQuestionNumber(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
              />
            </div>
          </div>

          {/* Question Prompt */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                <span>Formula Prompt Statement</span>
                <span className="text-[10px] text-slate-400 font-normal">(LaTeX: $...$ supported)</span>
              </label>
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="text-[10px] font-bold text-[#796AEF] hover:underline cursor-pointer"
              >
                {showPreview ? "Hide Preview" : "Show KaTeX Preview"}
              </button>
            </div>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onFocus={(e) => setLastFocusedEl(e.target)}
              placeholder="e.g. If α and β are zeroes of p(x) = x² - 5x + 6, what is (α + β)?"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 resize-none"
            />
            {showPreview && prompt.trim() && (
              <div className="mt-1.5 p-3 rounded-xl bg-violet-50/50 border border-violet-200/50 text-slate-800">
                <span className="text-[9.5px] uppercase font-black text-violet-600 block mb-1">KaTeX Live Preview</span>
                <MathSpan text={prompt} className="text-xs" />
              </div>
            )}
          </div>

          {/* 4 Options Grid */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1.5">
              4 Rapid Options & Correct Answer
            </label>
            <div className="space-y-2">
              {options.map((opt, idx) => {
                const isCorrect = correctLabel === opt.label;
                return (
                  <div
                    key={opt.label}
                    className={`flex items-center gap-2 p-2 rounded-xl border transition-all ${
                      isCorrect
                        ? "bg-emerald-50/70 border-emerald-300"
                        : "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setCorrectLabel(opt.label)}
                      className={`w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                        isCorrect
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                      }`}
                      title={`Mark Option ${opt.label} as correct`}
                    >
                      {opt.label}
                    </button>
                    <input
                      type="text"
                      value={opt.text}
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                      onFocus={(e) => setLastFocusedEl(e.target)}
                      placeholder={`Option ${opt.label} text or formula`}
                      className="flex-1 bg-transparent border-0 text-slate-800 font-semibold text-xs focus:outline-none"
                    />
                    {isCorrect && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Correct
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Formula Note */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>Formula Note (Memory Anchor)</span>
            </label>
            <input
              type="text"
              value={formulaNote}
              onChange={(e) => setFormulaNote(e.target.value)}
              onFocus={(e) => setLastFocusedEl(e.target)}
              placeholder="e.g. For ax² + bx + c, Sum = -b/a, Product = c/a."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
            />
          </div>

          {/* Explanation */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
              <span>Rapid Calculation Explanation</span>
            </label>
            <textarea
              rows={2}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              onFocus={(e) => setLastFocusedEl(e.target)}
              placeholder="Step-by-step reasoning shown when student completes the quest"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 resize-none"
            />
          </div>
        </form>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-200/60 font-bold text-xs transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[42px] flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs shadow-md shadow-amber-500/20 active:scale-95 transition-all cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Sprint Formula</span>
          </button>
        </div>
      </div>

      {/* Smart Auto-Paste Modal */}
      <AdminSmartPasteModal
        isOpen={isSmartPasteOpen}
        onClose={() => setIsSmartPasteOpen(false)}
        onApply={handleApplySmartPaste}
        targetTypeHint="mcq"
      />
    </div>
  );
};
