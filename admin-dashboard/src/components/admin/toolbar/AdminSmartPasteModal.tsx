"use client";

import React, { useState, useMemo } from "react";
import {
  ClipboardPaste,
  Sparkles,
  CheckCircle2,
  FileText,
  AlertCircle,
  X,
  Zap,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import {
  parseSmartQuestion,
  normalizeMathShortcuts,
  ParsedQuestionResult,
} from "../../../utils/smartQuestionParser";

interface AdminSmartPasteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (parsed: ParsedQuestionResult) => void;
  targetTypeHint?: "mcq" | "assertion_reason" | "descriptive";
}

const SAMPLE_QUESTIONS = {
  mcq: `Q.12 [CBSE 2024 Standard] [1 Mark]
If alpha and beta are zeroes of p(x) = x^2 - 5x + 6, find the value of alpha^2 + beta^2.
(A) 11
(B) 13
(C) 15
(D) 19
Answer: B
Explanation: alpha + beta = 5, alpha * beta = 6. alpha^2 + beta^2 = (alpha + beta)^2 - 2*alpha*beta = 25 - 12 = 13.
Hint: Recall (alpha + beta)^2 = alpha^2 + beta^2 + 2*alpha*beta.`,

  ar: `Q.19 [CBSE 2023 Standard] [1 Mark]
Assertion (A): The HCF of two numbers is 5 and their product is 150, then their LCM is 30.
Reason (R): For any two positive integers a and b, HCF(a, b) * LCM(a, b) = a * b.
(A) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation.
(B) Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation.
(C) Assertion (A) is true but Reason (R) is false.
(D) Assertion (A) is false but Reason (R) is true.
Ans: A
Explanation: LCM = Product / HCF = 150 / 5 = 30. Both are true and Reason directly justifies Assertion.`,

  descriptive: `[CBSE 2020 Standard] [3 Marks]
Prove that 3 + 2sqrt(5) is an irrational number, given that sqrt(5) is irrational.
Hint: Use proof by contradiction. Assume 3 + 2sqrt(5) = a/b where a, b are co-prime integers.
Solution:
Step 1: Assume 3 + 2sqrt(5) is rational and equals a/b (b != 0, a and b are co-primes).
Step 2: Rearrange to isolate sqrt(5): 2sqrt(5) = a/b - 3 = (a - 3b)/b => sqrt(5) = (a - 3b)/(2b).
Step 3: Since a, b are integers, (a - 3b)/(2b) is rational, which contradicts that sqrt(5) is irrational. Hence 3 + 2sqrt(5) is irrational.`,
};

export const AdminSmartPasteModal: React.FC<AdminSmartPasteModalProps> = ({
  isOpen,
  onClose,
  onApply,
  targetTypeHint,
}) => {
  const [rawText, setRawText] = useState("");
  const [mobileTab, setMobileTab] = useState<"raw" | "preview">("raw");

  const parsed = useMemo(() => {
    if (!rawText.trim()) return null;
    return parseSmartQuestion(rawText);
  }, [rawText]);

  if (!isOpen) return null;

  const handleApply = () => {
    if (!parsed) return;
    onApply(parsed);
    onClose();
  };

  const handleInsertSample = (type: "mcq" | "ar" | "descriptive") => {
    setRawText(SAMPLE_QUESTIONS[type]);
    // On mobile, auto-switch to preview so user sees the result immediately
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setMobileTab("preview");
    }
  };

  const handleQuickNormalize = () => {
    setRawText((prev) => normalizeMathShortcuts(prev));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-4xl max-h-[94vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800 bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0">
              <ClipboardPaste className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2 flex-wrap">
                Smart Auto-Paste Question Parser
                <span className="text-[9.5px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
                  AI & Pattern Assisted
                </span>
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-400">
                Paste raw text from NCERT, PDFs, Word, or ChatGPT. Math shortcuts (^2, sqrt, Greek) and options are extracted automatically.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close smart paste modal"
            className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Sample Insertion Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2.5 bg-slate-800/40 border-b border-slate-800 text-xs shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap text-slate-300 font-medium">
            <span className="flex items-center gap-1 text-slate-400 text-[11px]">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Samples:</span>
            </span>
            <button
              type="button"
              onClick={() => handleInsertSample("mcq")}
              className="min-h-[32px] sm:min-h-[30px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium transition-colors cursor-pointer text-xs"
            >
              Standard MCQ
            </button>
            <button
              type="button"
              onClick={() => handleInsertSample("ar")}
              className="min-h-[32px] sm:min-h-[30px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium transition-colors cursor-pointer text-xs"
            >
              Assertion-Reason
            </button>
            <button
              type="button"
              onClick={() => handleInsertSample("descriptive")}
              className="min-h-[32px] sm:min-h-[30px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium transition-colors cursor-pointer text-xs"
            >
              3-Mark Descriptive
            </button>
          </div>
          <button
            type="button"
            onClick={handleQuickNormalize}
            disabled={!rawText.trim()}
            className="min-h-[32px] px-3 py-1 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 border border-violet-500/30 disabled:opacity-40 transition-colors cursor-pointer text-xs font-semibold"
          >
            Normalize Math (^2 → ²)
          </button>
        </div>

        {/* Mobile View Toggle Pills (< md screens only) */}
        <div className="flex md:hidden items-center justify-center p-2 bg-slate-950/80 border-b border-slate-800 shrink-0">
          <div className="grid grid-cols-2 w-full max-w-xs p-1 bg-slate-900 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setMobileTab("raw")}
              className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                mobileTab === "raw"
                  ? "bg-violet-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              1. Raw Paste Input
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("preview")}
              className={`py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                mobileTab === "preview"
                  ? "bg-violet-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>2. Live Preview</span>
              {parsed && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              )}
            </button>
          </div>
        </div>

        {/* Content Body: Split View on Desktop, Tabbed on Mobile */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 min-h-[360px]">
          {/* Left Column: Raw Input */}
          <div className={`flex flex-col gap-2 ${mobileTab === "raw" ? "flex" : "hidden md:flex"}`}>
            <div className="flex items-center justify-between">
              <label htmlFor="raw-question-input" className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                Raw Pasted Text
              </label>
              {rawText && (
                <button
                  type="button"
                  onClick={() => setRawText("")}
                  className="text-[11px] text-slate-500 hover:text-rose-400 transition-colors"
                >
                  Clear input
                </button>
              )}
            </div>
            <textarea
              id="raw-question-input"
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste raw text here...
Example:
Q.15 If ax^2 + bx + c = 0 has equal roots...
(A) -b/(2a)
(B) b/(2a)
Answer: D
Explanation: D = b^2 - 4ac = 0..."
              className="w-full flex-1 min-h-[300px] p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-100 placeholder-slate-600 font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all resize-none"
            />
          </div>

          {/* Right Column: Live Parsed Preview */}
          <div className={`flex flex-col gap-2 ${mobileTab === "preview" ? "flex" : "hidden md:flex"}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                Live Structured Preview
              </span>
              {parsed && (
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
                    {parsed.questionType === "mcq"
                      ? "MCQ"
                      : parsed.questionType === "assertion_reason"
                      ? "Assertion-Reason"
                      : "Descriptive"}
                  </span>
                  {parsed.marks && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {parsed.marks} {parsed.marks === 1 ? "Mark" : "Marks"}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="w-full flex-1 min-h-[300px] p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 overflow-y-auto flex flex-col gap-3 text-xs">
              {!parsed ? (
                <div className="m-auto text-center py-12 px-4">
                  <ClipboardPaste className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="text-slate-400 font-medium">Nothing parsed yet</p>
                  <p className="text-[11px] text-slate-500 mt-1 max-w-xs mx-auto">
                    Paste raw question text on the left or click one of the sample buttons above to preview instant extraction.
                  </p>
                </div>
              ) : (
                <>
                  {/* CBSE Tag */}
                  {parsed.cbseYearTag && (
                    <div className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md self-start">
                      🏷️ {parsed.cbseYearTag}
                    </div>
                  )}

                  {/* Statement */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Statement:
                    </span>
                    <p className="text-slate-100 font-medium whitespace-pre-line leading-relaxed bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                      {parsed.statement || "(Empty statement)"}
                    </p>
                  </div>

                  {/* Options for MCQ */}
                  {parsed.options && parsed.options.length > 0 && (
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Options:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {parsed.options.map((opt) => {
                          const isCorrect = parsed.correctOption === opt.label;
                          return (
                            <div
                              key={opt.label}
                              className={`p-2 rounded-lg border flex items-start gap-2 transition-colors ${
                                isCorrect
                                  ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-200"
                                  : "bg-slate-900/60 border-slate-800 text-slate-300"
                              }`}
                            >
                              <span
                                className={`w-5 h-5 rounded-md flex items-center justify-center font-bold text-[10px] flex-shrink-0 ${
                                  isCorrect
                                    ? "bg-emerald-500 text-slate-950 font-extrabold"
                                    : "bg-slate-800 text-slate-400"
                                }`}
                              >
                                {opt.label}
                              </span>
                              <span className="break-words leading-tight">
                                {opt.text}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Correct Key Badge */}
                  {parsed.correctOption && (
                    <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Correct Answer Key: Option {parsed.correctOption}</span>
                    </div>
                  )}

                  {/* Explanation */}
                  {parsed.explanation && (
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Explanation:
                      </span>
                      <p className="text-slate-300 text-[11px] leading-relaxed bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 whitespace-pre-line">
                        {parsed.explanation}
                      </p>
                    </div>
                  )}

                  {/* Hint */}
                  {parsed.hint && (
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500/90 block mb-1">
                        Pedagogical Hint:
                      </span>
                      <p className="text-amber-200/90 text-[11px] leading-relaxed bg-amber-500/5 p-2.5 rounded-lg border border-amber-500/20">
                        {parsed.hint}
                      </p>
                    </div>
                  )}

                  {/* Descriptive Solution Steps */}
                  {parsed.modelSolutionSteps && parsed.modelSolutionSteps.length > 1 && (
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Model Solution Steps:
                      </span>
                      <div className="space-y-1.5">
                        {parsed.modelSolutionSteps.map((step, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-900/60 border border-slate-800 p-2 rounded-lg text-slate-300 text-[11px]"
                          >
                            <span className="text-violet-400 font-semibold mr-1.5">
                              Step {idx + 1}:
                            </span>
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-slate-800 bg-slate-950/70">
          <div className="text-xs text-slate-400 hidden sm:block">
            {parsed ? (
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Parsed successfully & ready to populate form
              </span>
            ) : (
              <span>Enter or paste question text above to begin</span>
            )}
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-4 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-colors cursor-pointer active:scale-98"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!parsed || !parsed.statement}
              onClick={handleApply}
              className="min-h-[42px] px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:hover:bg-violet-600 text-white text-xs font-bold shadow-lg shadow-violet-600/30 flex items-center gap-2 transition-all cursor-pointer active:scale-98"
            >
              <Zap className="w-4 h-4" />
              <span>Apply to Question Form</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
