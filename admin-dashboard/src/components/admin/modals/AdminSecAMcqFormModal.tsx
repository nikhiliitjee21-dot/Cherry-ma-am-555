/**
 * AdminSecAMcqFormModal.tsx
 * Ultra-Clean Mobile-Responsive MCQ & Assertion-Reasoning Editor Modal for Admin Portal (Section A - 1 Mark each).
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * 
 * Features:
 * - Switch between Standard MCQ (Q1-Q18) and Assertion-Reasoning (Q19-Q20)
 * - 4 Options (A, B, C, D) with 1-click correct answer radio selector
 * - Pre-filled standard CBSE Assertion-Reasoning rubric with 1-click reset
 * - Live KaTeX mathematical preview for questions, assertions, reasons, options, and explanations
 * - Silly Trap Alert warning editor (critical for CBSE MCQs)
 * - Step-by-step mathematical explanation editor
 */
import React, { useState, useEffect } from "react";
import {
  X,
  Save,
  Zap,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
  HelpCircle,
  RotateCcw,
  ClipboardPaste,
} from "lucide-react";
import {
  AdminSecAMcqItem,
  saveAdminSecAMcq,
} from "../../../services/adminQuestionBankService";
import { renderTextWithKatex } from "../../infographic/katexUtils";
import { AdminMathSymbolToolbar } from "../toolbar/AdminMathSymbolToolbar";
import { AdminSmartPasteModal } from "../toolbar/AdminSmartPasteModal";
import { ParsedQuestionResult } from "../../../utils/smartQuestionParser";

interface AdminSecAMcqFormModalProps {
  isOpen: boolean;
  mcq: AdminSecAMcqItem | null;
  onClose: () => void;
  onSaveSuccess: (saved: AdminSecAMcqItem) => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

const STANDARD_CHAPTERS = [
  "Real Numbers",
  "Polynomials",
  "Pair of Linear Equations in Two Variables",
  "Quadratic Equations",
  "Arithmetic Progressions",
  "Triangles",
  "Coordinate Geometry",
  "Introduction to Trigonometry",
  "Some Applications of Trigonometry",
  "Circles",
  "Areas Related to Circles",
  "Surface Areas and Volumes",
  "Statistics",
  "Probability",
];

const AR_STANDARD_OPTIONS = [
  { label: "A" as const, text: "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A)." },
  { label: "B" as const, text: "Both Assertion (A) and Reason (R) are true, but Reason (R) is NOT the correct explanation of Assertion (A)." },
  { label: "C" as const, text: "Assertion (A) is true, but Reason (R) is false." },
  { label: "D" as const, text: "Assertion (A) is false, but Reason (R) is true." },
];

export const AdminSecAMcqFormModal: React.FC<AdminSecAMcqFormModalProps> = ({
  isOpen,
  mcq,
  onClose,
  onSaveSuccess,
}) => {
  // Form State
  const [day, setDay] = useState<number>(1);
  const [qNumber, setQNumber] = useState<number>(1);
  const [type, setType] = useState<"mcq" | "assertion_reason">("mcq");
  const [chapter, setChapter] = useState<string>("Real Numbers");
  const [timeTargetSeconds, setTimeTargetSeconds] = useState<number>(60);

  // Question Content
  const [questionText, setQuestionText] = useState<string>("");
  const [assertionText, setAssertionText] = useState<string>("");
  const [reasonText, setReasonText] = useState<string>("");

  // Options
  const [options, setOptions] = useState<{ label: "A" | "B" | "C" | "D"; text: string }[]>([
    { label: "A", text: "" },
    { label: "B", text: "" },
    { label: "C", text: "" },
    { label: "D", text: "" },
  ]);
  const [correctOption, setCorrectOption] = useState<"A" | "B" | "C" | "D">("A");

  // Diagnostics & Explanation
  const [sillyTrapWarning, setSillyTrapWarning] = useState<string>("");
  const [explanation, setExplanation] = useState<string>("");

  // Toolbar & Smart Paste State
  const [isSmartPasteOpen, setIsSmartPasteOpen] = useState<boolean>(false);
  const [lastFocusedEl, setLastFocusedEl] = useState<HTMLInputElement | HTMLTextAreaElement | null>(null);

  // Live Preview Toggles
  const [showQuestionPreview, setShowQuestionPreview] = useState<boolean>(false);
  const [showExplanationPreview, setShowExplanationPreview] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Populate state on load or change
  useEffect(() => {
    if (mcq) {
      setDay(mcq.day || 1);
      setQNumber(mcq.qNumber || 1);
      setType(mcq.type || "mcq");
      setChapter(mcq.chapter || "Real Numbers");
      setTimeTargetSeconds(mcq.timeTargetSeconds || 60);
      setQuestionText(mcq.questionText || "");
      setAssertionText(mcq.assertionText || "");
      setReasonText(mcq.reasonText || "");
      setOptions(
        mcq.options?.length
          ? JSON.parse(JSON.stringify(mcq.options))
          : [
              { label: "A", text: "" },
              { label: "B", text: "" },
              { label: "C", text: "" },
              { label: "D", text: "" },
            ]
      );
      setCorrectOption(mcq.correctOption || "A");
      setSillyTrapWarning(mcq.sillyTrapWarning || "");
      setExplanation(mcq.explanation || "");
    } else {
      // New MCQ defaults
      setDay(1);
      setQNumber(1);
      setType("mcq");
      setChapter("Real Numbers");
      setTimeTargetSeconds(60);
      setQuestionText("");
      setAssertionText("");
      setReasonText("");
      setOptions([
        { label: "A", text: "" },
        { label: "B", text: "" },
        { label: "C", text: "" },
        { label: "D", text: "" },
      ]);
      setCorrectOption("A");
      setSillyTrapWarning("");
      setExplanation("");
    }
    setErrorMsg("");
    setShowQuestionPreview(false);
    setShowExplanationPreview(false);
  }, [mcq, isOpen]);

  if (!isOpen) return null;

  // Handle switching question type
  const handleTypeChange = (newType: "mcq" | "assertion_reason") => {
    setType(newType);
    if (newType === "assertion_reason") {
      setOptions(AR_STANDARD_OPTIONS);
      if (!questionText.trim()) {
        setQuestionText(
          `Direction: In question ${qNumber}, a statement of Assertion (A) is followed by a statement of Reason (R). Choose the correct option.`
        );
      }
    } else if (newType === "mcq" && options[0]?.text.startsWith("Both Assertion")) {
      // Reset options if they were AR standard
      setOptions([
        { label: "A", text: "" },
        { label: "B", text: "" },
        { label: "C", text: "" },
        { label: "D", text: "" },
      ]);
    }
  };

  const handleUpdateOption = (label: "A" | "B" | "C" | "D", text: string) => {
    setOptions((prev) =>
      prev.map((opt) => (opt.label === label ? { ...opt, text } : opt))
    );
  };

  const handleResetArOptions = () => {
    setOptions(AR_STANDARD_OPTIONS);
  };

  const handleApplySmartPaste = (parsed: ParsedQuestionResult) => {
    if (parsed.questionType === "assertion_reason") {
      setType("assertion_reason");
      if (parsed.assertionText) setAssertionText(parsed.assertionText);
      if (parsed.reasonText) setReasonText(parsed.reasonText);
      setOptions(AR_STANDARD_OPTIONS);
      setQuestionText(
        parsed.statement?.trim() ||
          `Direction: In question ${qNumber}, a statement of Assertion (A) is followed by a statement of Reason (R). Choose the correct option.`
      );
    } else {
      setType("mcq");
      if (parsed.statement) setQuestionText(parsed.statement);
      if (parsed.options && parsed.options.length >= 2) {
        setOptions([
          { label: "A", text: parsed.options[0]?.text || "" },
          { label: "B", text: parsed.options[1]?.text || "" },
          { label: "C", text: parsed.options[2]?.text || "" },
          { label: "D", text: parsed.options[3]?.text || "" },
        ]);
      }
    }

    if (parsed.correctOption) {
      setCorrectOption(parsed.correctOption);
    }
    if (parsed.explanation) {
      setExplanation(parsed.explanation);
    }
    if (parsed.sillyTrapWarning) {
      setSillyTrapWarning(parsed.sillyTrapWarning);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!questionText.trim()) {
      setErrorMsg("Please enter the Question statement.");
      return;
    }

    if (type === "assertion_reason") {
      if (!assertionText.trim()) {
        setErrorMsg("Please enter the statement for Assertion (A).");
        return;
      }
      if (!reasonText.trim()) {
        setErrorMsg("Please enter the statement for Reason (R).");
        return;
      }
    }

    // Verify all 4 options are populated
    const emptyOpt = options.find((o) => !o.text.trim());
    if (emptyOpt) {
      setErrorMsg(`Option ${emptyOpt.label} cannot be empty.`);
      return;
    }

    if (!explanation.trim()) {
      setErrorMsg("Please provide an Explanation for the correct option.");
      return;
    }

    const payload: Partial<AdminSecAMcqItem> & { questionText: string } = {
      id: mcq?.id,
      day,
      qNumber,
      type,
      chapter,
      questionText: questionText.trim(),
      assertionText: type === "assertion_reason" ? assertionText.trim() : undefined,
      reasonText: type === "assertion_reason" ? reasonText.trim() : undefined,
      options,
      correctOption,
      sillyTrapWarning: sillyTrapWarning.trim() || "Watch out for negative signs and calculation shortcuts.",
      explanation: explanation.trim(),
      timeTargetSeconds: Number(timeTargetSeconds) || 60,
    };

    try {
      const saved = saveAdminSecAMcq(payload);
      onSaveSuccess(saved);
      onClose();
    } catch (err) {
      console.error("[AdminSecAMcqFormModal] Failed to save:", err);
      setErrorMsg("Failed to save MCQ. Check console for error details.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200/90 rounded-3xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-100 bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#796AEF] to-[#5b4ec9] flex items-center justify-center text-white shadow-xs">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
                {mcq ? "Edit Section A Question" : "Create New Section A Question"}
                <span className="text-[10px] font-black uppercase bg-violet-100 text-[#796AEF] px-2 py-0.5 rounded-full">
                  1 Mark · Rapid Drill
                </span>
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Day {day} · Q{qNumber} · {chapter} · {type === "mcq" ? "Standard MCQ" : "Assertion-Reasoning"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSmartPasteOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-violet-100 hover:bg-violet-200 text-[#796AEF] border border-violet-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer min-h-[36px]"
              title="Auto-paste and parse raw question from PDF, Word, or ChatGPT"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>Smart Paste</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Quick Math & Science Symbol Insertion Toolbar */}
          <AdminMathSymbolToolbar targetElement={lastFocusedEl} />
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200/80 rounded-2xl flex items-center gap-2.5 text-xs text-rose-700 font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 1. Basic Classification */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#796AEF]" />
              1. Question Classification
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {/* Day Selector */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Bootcamp Day
                </label>
                <select
                  value={day}
                  onChange={(e) => setDay(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                >
                  {[1, 2, 3, 4, 5].map((d) => (
                    <option key={d} value={d}>
                      Day {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Question Number */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Q. Number
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={qNumber}
                  onChange={(e) => setQNumber(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                />
              </div>

              {/* Target Speed */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Target Speed
                </label>
                <select
                  value={timeTargetSeconds}
                  onChange={(e) => setTimeTargetSeconds(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                >
                  <option value={30}>30 Seconds (Fast)</option>
                  <option value={45}>45 Seconds</option>
                  <option value={60}>60 Seconds (Standard)</option>
                  <option value={75}>75 Seconds</option>
                  <option value={90}>90 Seconds (Complex)</option>
                </select>
              </div>

              {/* Chapter */}
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Chapter
                </label>
                <select
                  value={chapter}
                  onChange={(e) => setChapter(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                >
                  {STANDARD_CHAPTERS.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Question Format Toggle */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1.5">
                Question Type Format
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleTypeChange("mcq")}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    type === "mcq"
                      ? "bg-[#796AEF] text-white shadow-2xs"
                      : "bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Standard MCQ (Q1 to Q18)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleTypeChange("assertion_reason")}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    type === "assertion_reason"
                      ? "bg-[#796AEF] text-white shadow-2xs"
                      : "bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Assertion-Reasoning (Q19/Q20)</span>
                </button>
              </div>
            </div>
          </div>

          {/* 2. Question Statement Editor */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-[#796AEF]" />
                2. Question Statement <span className="text-rose-500">*</span>
              </label>
              <button
                type="button"
                onClick={() => setShowQuestionPreview(!showQuestionPreview)}
                className="text-[11px] font-bold text-[#796AEF] hover:underline cursor-pointer"
              >
                {showQuestionPreview ? "Edit Statement" : "Live KaTeX Preview"}
              </button>
            </div>

            {showQuestionPreview ? (
              <div className="p-3 bg-violet-50/50 border border-violet-100 rounded-xl min-h-[72px] text-xs text-slate-900 leading-relaxed font-medium">
                {questionText.trim() ? (
                  <MathSpan text={questionText} />
                ) : (
                  <span className="text-slate-400 italic font-sans">
                    No statement entered yet.
                  </span>
                )}
              </div>
            ) : (
              <textarea
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                onFocus={(e) => setLastFocusedEl(e.target)}
                rows={3}
                placeholder="Enter MCQ statement. Supports KaTeX math e.g. $\text{HCF}(a, 18) = 2$ and $x^2 - 5x + 6$..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 resize-y"
              />
            )}

            {/* If Assertion-Reasoning: Render Assertion & Reason Textareas */}
            {type === "assertion_reason" && (
              <div className="space-y-3 pt-2">
                <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-3.5 space-y-2.5">
                  <span className="text-[10.5px] font-black uppercase tracking-wider text-amber-800 block">
                    Assertion (A) & Reason (R) Statements
                  </span>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-800 mb-1">
                      Assertion (A) Statement <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      value={assertionText}
                      onChange={(e) => setAssertionText(e.target.value)}
                      onFocus={(e) => setLastFocusedEl(e.target)}
                      rows={2}
                      placeholder="e.g. Assertion (A): The HCF of two numbers is 5 and their product is 150, then their LCM is 30."
                      className="w-full p-2 bg-white border border-amber-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30 resize-y"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-800 mb-1">
                      Reason (R) Statement <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      value={reasonText}
                      onChange={(e) => setReasonText(e.target.value)}
                      onFocus={(e) => setLastFocusedEl(e.target)}
                      rows={2}
                      placeholder="e.g. Reason (R): For any two positive integers $a$ and $b$, $\text{HCF}(a, b) \times \text{LCM}(a, b) = a \times b$."
                      className="w-full p-2 bg-white border border-amber-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30 resize-y"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. Four Options (A, B, C, D) & Correct Option */}
          <div className="space-y-3 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                3. Four Options & Correct Key <span className="text-rose-500">*</span>
              </span>

              {type === "assertion_reason" && (
                <button
                  type="button"
                  onClick={handleResetArOptions}
                  className="text-[10.5px] font-bold text-[#796AEF] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset to CBSE A/B/C/D Standard
                </button>
              )}
            </div>

            <p className="text-[10.5px] text-slate-500 font-medium">
              Click the radio pill on the left of an option to mark it as the official correct answer.
            </p>

            <div className="space-y-2">
              {options.map((opt) => {
                const isSelected = correctOption === opt.label;
                return (
                  <div
                    key={opt.label}
                    className={`flex items-start gap-2.5 p-2 rounded-xl border transition-all ${
                      isSelected
                        ? "bg-emerald-50/60 border-emerald-300 ring-1 ring-emerald-400/30"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    {/* Option Label Button / Radio */}
                    <button
                      type="button"
                      onClick={() => setCorrectOption(opt.label)}
                      className={`w-7 h-7 rounded-lg font-black text-xs shrink-0 flex items-center justify-center transition-all cursor-pointer ${
                        isSelected
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                      }`}
                      title={`Mark (${opt.label}) as correct`}
                    >
                      {opt.label}
                    </button>

                    {/* Option Text Input */}
                    <input
                      type="text"
                      value={opt.text}
                      onChange={(e) => handleUpdateOption(opt.label, e.target.value)}
                      onFocus={(e) => setLastFocusedEl(e.target)}
                      placeholder={`Enter text for Option (${opt.label})...`}
                      className={`flex-1 px-2.5 py-1 bg-transparent text-xs text-slate-900 font-medium focus:outline-none ${
                        isSelected ? "font-bold text-emerald-950" : ""
                      }`}
                    />

                    {/* Checkmark icon for selected */}
                    {isSelected && (
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md shrink-0">
                        Correct Key
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. Silly Trap Alert & Explanation */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              4. Pedagogical Diagnostics
            </h3>

            {/* Silly Trap Warning */}
            <div>
              <label className="block text-[11px] font-bold text-rose-700 mb-1 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                Silly Trap Alert (Why students pick wrong distractors)
              </label>
              <textarea
                value={sillyTrapWarning}
                onChange={(e) => setSillyTrapWarning(e.target.value)}
                onFocus={(e) => setLastFocusedEl(e.target)}
                rows={2}
                placeholder="e.g. Students confuse HCF (lowest power: $x^1 y^2$) with LCM ($x^3 y^3$). Always remind them of lowest exponent rule."
                className="w-full p-2.5 bg-rose-50/50 border border-rose-200/80 rounded-xl text-xs font-medium text-rose-950 placeholder:text-rose-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400/30 resize-y"
              />
            </div>

            {/* Explanation with KaTeX preview */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] font-bold text-slate-700">
                  Step-by-Step Mathematical Explanation <span className="text-rose-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowExplanationPreview(!showExplanationPreview)}
                  className="text-[10.5px] font-bold text-[#796AEF] hover:underline cursor-pointer"
                >
                  {showExplanationPreview ? "Edit Text" : "Live KaTeX Preview"}
                </button>
              </div>

              {showExplanationPreview ? (
                <div className="p-3 bg-violet-50/50 border border-violet-100 rounded-xl min-h-[72px] text-xs text-slate-900 leading-relaxed font-serif">
                  {explanation.trim() ? (
                    <MathSpan text={explanation} />
                  ) : (
                    <span className="text-slate-400 italic font-sans">
                      No explanation text entered yet.
                    </span>
                  )}
                </div>
              ) : (
                <textarea
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  onFocus={(e) => setLastFocusedEl(e.target)}
                  rows={3}
                  placeholder="e.g. Formula is $\text{HCF} \times \text{LCM} = a \times b$. Thus $2 \times 36 = 18 \times a \implies a = 4$."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 resize-y"
                />
              )}
            </div>
          </div>
        </form>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-t border-slate-200/90 bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-600 hidden sm:inline">
              Day {day} · Q{qNumber} · 1 Mark ({type === "assertion_reason" ? "Assertion-Reason" : "Rapid MCQ"})
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer min-h-[42px]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#796AEF] to-[#5b4ec9] hover:from-[#6c5ce7] hover:to-[#4d3eb5] shadow-xs flex items-center gap-1.5 cursor-pointer transition-all active:scale-98 min-h-[42px]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{mcq ? "Update Question" : "Save Question"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Smart Auto-Paste Modal */}
      <AdminSmartPasteModal
        isOpen={isSmartPasteOpen}
        onClose={() => setIsSmartPasteOpen(false)}
        onApply={handleApplySmartPaste}
        targetTypeHint={type}
      />
    </div>
  );
};
