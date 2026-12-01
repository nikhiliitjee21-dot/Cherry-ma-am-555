/**
 * AdminQuestionFormModal.tsx
 * Comprehensive Mobile-Responsive Question & Diagram Editor Modal for Admin Portal.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * 
 * Features:
 * - Real-time KaTeX math statement preview
 * - Tri-mode Diagram Manager:
 *     1. Local Image Upload (auto-converts to Base64 data URL - 100% offline)
 *     2. External Image URL (with error validation)
 *     3. Vector SVG Code (with syntax preview)
 * - Live Diagram Preview with BootcampDiagramViewer
 * - Pedagogical aids: Examiner Trap Alert, Step Hint, Model Steps
 */
import React, { useState, useEffect } from "react";
import {
  X,
  Save,
  Plus,
  Trash2,
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
  Code2,
  AlertTriangle,
  Lightbulb,
  BookOpen,
  FileCheck,
  CheckCircle2,
  ClipboardPaste,
  ChevronRight,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import { AdminQuestionItem, saveAdminQuestion } from "../../../services/adminQuestionBankService";
import { renderTextWithKatex } from "../../infographic/katexUtils";
import { BootcampDiagramViewer } from "../../bootcamp/BootcampDiagramViewer";
import { AdminMathSymbolToolbar } from "../toolbar/AdminMathSymbolToolbar";
import { AdminSmartPasteModal } from "../toolbar/AdminSmartPasteModal";
import { ParsedQuestionResult } from "../../../utils/smartQuestionParser";

interface AdminQuestionFormModalProps {
  isOpen: boolean;
  question: AdminQuestionItem | null;
  onClose: () => void;
  onSaveSuccess: (savedQuestion: AdminQuestionItem) => void;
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

export const AdminQuestionFormModal: React.FC<AdminQuestionFormModalProps> = ({
  isOpen,
  question,
  onClose,
  onSaveSuccess,
}) => {
  // Form state
  const [day, setDay] = useState<number>(1);
  const [questionNumber, setQuestionNumber] = useState<number>(1);
  const [chapter, setChapter] = useState<string>("Real Numbers");
  const [topic, setTopic] = useState<string>("");
  const [marks, setMarks] = useState<number>(3);
  const [cbseYearTag, setCbseYearTag] = useState<string>("CBSE 2024 Standard");
  const [statement, setStatement] = useState<string>("");

  // Diagram manager state
  type DiagramType = "none" | "upload" | "url" | "svg";
  const [diagramType, setDiagramType] = useState<DiagramType>("none");
  const [diagramSvg, setDiagramSvg] = useState<string>("");
  const [diagramUrl, setDiagramUrl] = useState<string>("");
  const [diagramCaption, setDiagramCaption] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");

  // Pedagogical aids
  const [examTrapAlert, setExamTrapAlert] = useState<string>("");
  const [cherryStepHint, setCherryStepHint] = useState<string>("");
  const [modelSolutionSteps, setModelSolutionSteps] = useState<string[]>([""]);

  // Form tab navigation state
  const [formTab, setFormTab] = useState<"statement" | "diagram" | "rubric">("statement");

  // Toolbar & Smart Paste State
  const [isSmartPasteOpen, setIsSmartPasteOpen] = useState<boolean>(false);
  const [lastFocusedEl, setLastFocusedEl] = useState<HTMLInputElement | HTMLTextAreaElement | null>(null);

  // Validation
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Populate state when question prop changes
  useEffect(() => {
    if (question) {
      setDay(question.day || 1);
      setQuestionNumber(question.questionNumber || 1);
      setChapter(question.chapter || "Real Numbers");
      setTopic(question.topic || "");
      setMarks(question.marks || 3);
      setCbseYearTag(question.cbseYearTag || "CBSE 2024 Standard");
      setStatement(question.statement || "");
      setDiagramCaption(question.diagramCaption || "");
      setExamTrapAlert(question.examTrapAlert || "");
      setCherryStepHint(question.cherryStepHint || "");
      setModelSolutionSteps(
        question.modelSolutionSteps?.length ? [...question.modelSolutionSteps] : [""]
      );

      if (question.diagramSvg) {
        setDiagramType("svg");
        setDiagramSvg(question.diagramSvg);
        setDiagramUrl("");
      } else if (question.diagramUrl) {
        if (question.diagramUrl.startsWith("data:image")) {
          setDiagramType("upload");
        } else {
          setDiagramType("url");
        }
        setDiagramUrl(question.diagramUrl);
        setDiagramSvg("");
      } else {
        setDiagramType("none");
        setDiagramSvg("");
        setDiagramUrl("");
      }
    } else {
      // Default reset for new question
      setDay(1);
      setQuestionNumber(1);
      setChapter("Real Numbers");
      setTopic("");
      setMarks(3);
      setCbseYearTag("CBSE 2024 Standard");
      setStatement("");
      setDiagramType("none");
      setDiagramSvg("");
      setDiagramUrl("");
      setDiagramCaption("");
      setFileName("");
      setExamTrapAlert("Show full formula and given conditions to prevent 1-mark leakage.");
      setCherryStepHint("Identify the given parameters and recall standard theorem proof.");
      setModelSolutionSteps([
        "Step 1: State given values and relevant theorem/formula.",
        "Step 2: Carry out step-by-step mathematical working.",
        "Step 3: State final value with proper units in answer box.",
      ]);
      setErrorMsg("");
    }
    setFormTab("statement");
  }, [question, isOpen]);

  if (!isOpen) return null;

  // Handle local file upload (converts to Base64)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please upload a valid image file (PNG, JPG, SVG, WebP).");
      return;
    }

    setFileName(`${file.name} (${Math.round(file.size / 1024)} KB)`);

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setDiagramUrl(dataUrl);
      setDiagramSvg("");
      setErrorMsg("");
    };
    reader.onerror = () => {
      setErrorMsg("Failed to read image file.");
    };
    reader.readAsDataURL(file);
  };

  // Add/Remove model solution steps
  const handleAddStep = () => {
    setModelSolutionSteps([...modelSolutionSteps, ""]);
  };

  const handleUpdateStep = (index: number, val: string) => {
    const next = [...modelSolutionSteps];
    next[index] = val;
    setModelSolutionSteps(next);
  };

  const handleRemoveStep = (index: number) => {
    if (modelSolutionSteps.length <= 1) return;
    setModelSolutionSteps(modelSolutionSteps.filter((_, idx) => idx !== index));
  };

  const handleApplySmartPaste = (parsed: ParsedQuestionResult) => {
    if (parsed.statement) setStatement(parsed.statement);
    if (parsed.cbseYearTag) setCbseYearTag(parsed.cbseYearTag);
    if (parsed.marks) setMarks(parsed.marks);
    if (parsed.hint) setCherryStepHint(parsed.hint);
    if (parsed.sillyTrapWarning) setExamTrapAlert(parsed.sillyTrapWarning);
    if (parsed.modelSolutionSteps && parsed.modelSolutionSteps.length > 0) {
      setModelSolutionSteps(parsed.modelSolutionSteps);
    } else if (parsed.explanation) {
      setModelSolutionSteps([parsed.explanation]);
    }
  };

  // Submit & Save
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statement.trim()) {
      setErrorMsg("Question statement is required.");
      setFormTab("statement");
      return;
    }
    if (!topic.trim()) {
      setErrorMsg("Topic title is required.");
      setFormTab("statement");
      return;
    }

    const hasDiagram = diagramType !== "none" && (!!diagramSvg || !!diagramUrl);

    const questionPayload: Partial<AdminQuestionItem> & { statement: string } = {
      id: question?.id,
      day,
      questionNumber,
      chapter,
      topic: topic.trim(),
      marks,
      cbseYearTag: cbseYearTag.trim(),
      statement: statement.trim(),
      hasDiagram,
      diagramSvg: diagramType === "svg" ? diagramSvg.trim() : undefined,
      diagramUrl: diagramType === "url" || diagramType === "upload" ? diagramUrl.trim() : undefined,
      diagramCaption: hasDiagram && diagramCaption.trim() ? diagramCaption.trim() : undefined,
      examTrapAlert: examTrapAlert.trim(),
      cherryStepHint: cherryStepHint.trim(),
      modelSolutionSteps: modelSolutionSteps.filter((s) => s.trim().length > 0),
    };

    const saved = saveAdminQuestion(questionPayload);
    onSaveSuccess(saved);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fade-in font-sans select-none"
    >
      <div
        className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200/90 flex items-center justify-between bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[#796AEF]/15 border border-[#796AEF]/25 flex items-center justify-center text-[#796AEF]">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                {question ? `Edit Question (Day ${question.day} · Q${question.questionNumber})` : "Add New Bootcamp Question"}
              </h2>
              <span className="text-[10.5px] font-bold text-slate-500 block">
                CBSE Class 10 Maths Standard Blueprint Studio
              </span>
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
              className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 active:scale-95 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center px-4 sm:px-6 py-2 border-b border-slate-200/90 bg-slate-50/70 gap-1.5 shrink-0 overflow-x-auto">
          <button
            type="button"
            onClick={() => setFormTab("statement")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              formTab === "statement"
                ? "bg-white text-[#796AEF] shadow-xs border border-slate-200"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100/60"
            }`}
          >
            <span className={`w-4 h-4 rounded-full text-[10px] font-black flex items-center justify-center ${
              formTab === "statement" ? "bg-[#796AEF]/15 text-[#796AEF]" : "bg-slate-200 text-slate-600"
            }`}>1</span>
            <span>Question & Math</span>
          </button>

          <button
            type="button"
            onClick={() => setFormTab("diagram")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              formTab === "diagram"
                ? "bg-white text-[#796AEF] shadow-xs border border-slate-200"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100/60"
            }`}
          >
            <span className={`w-4 h-4 rounded-full text-[10px] font-black flex items-center justify-center ${
              formTab === "diagram" ? "bg-[#796AEF]/15 text-[#796AEF]" : "bg-slate-200 text-slate-600"
            }`}>2</span>
            <span>Diagram Figure</span>
            {diagramType !== "none" && (diagramSvg || diagramUrl) && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Diagram attached" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setFormTab("rubric")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              formTab === "rubric"
                ? "bg-white text-[#796AEF] shadow-xs border border-slate-200"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100/60"
            }`}
          >
            <span className={`w-4 h-4 rounded-full text-[10px] font-black flex items-center justify-center ${
              formTab === "rubric" ? "bg-[#796AEF]/15 text-[#796AEF]" : "bg-slate-200 text-slate-600"
            }`}>3</span>
            <span>Scoring & Hints</span>
          </button>
        </div>

        {/* 2. Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-left">
          {/* Quick Math & Science Symbol Insertion Toolbar */}
          {(formTab === "statement" || formTab === "rubric") && (
            <AdminMathSymbolToolbar targetElement={lastFocusedEl} />
          )}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* TAB 1: Statement & Math */}
          {formTab === "statement" && (
            <div className="space-y-4">
              {/* Row 1: Day, Question Number, Marks */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div>
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
                Day (1 to 5)
              </label>
              <select
                value={day}
                onChange={(e) => setDay(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5].map((d) => (
                  <option key={d} value={d}>
                    Day {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
                Question #
              </label>
              <input
                type="number"
                min={1}
                max={50}
                value={questionNumber}
                onChange={(e) => setQuestionNumber(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
                Marks Weightage
              </label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMarks(m)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                      marks === m
                        ? "bg-emerald-600 text-white shadow-2xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {m}M
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Chapter & Topic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
                Chapter
              </label>
              <select
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:outline-none cursor-pointer"
              >
                {STANDARD_CHAPTERS.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
                Topic / Theorem Title
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Basic Proportionality Theorem (BPT)"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Row 3: CBSE Year Tag */}
          <div>
            <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
              CBSE Exam Year Source Tag
            </label>
            <input
              type="text"
              value={cbseYearTag}
              onChange={(e) => setCbseYearTag(e.target.value)}
              placeholder="e.g. CBSE 2024 Standard Set 1, CBSE 2020"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Row 4: Question Statement with LaTeX Preview */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase text-slate-500">
                Question Statement (LaTeX Math supported: $...$)
              </label>
              <span className="text-[9.5px] font-bold text-[#796AEF]">
                e.g. Prove that $\sqrt{5}$ is irrational
              </span>
            </div>
            <textarea
              rows={3}
              value={statement}
              onChange={(e) => setStatement(e.target.value)}
              onFocus={(e) => setLastFocusedEl(e.target)}
              placeholder="Type question prompt here. Use $...$ for inline math, e.g. In $\triangle ABC$, $DE \parallel BC$..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 leading-relaxed"
            />

            {/* Live KaTeX Render Preview */}
            {statement.trim() && (
              <div className="p-3 bg-indigo-50/40 rounded-xl border border-indigo-100 text-xs text-slate-800 leading-relaxed">
                <span className="text-[9px] font-black uppercase text-[#796AEF] block mb-1">
                  Live Mathematical Preview:
                </span>
                <MathSpan text={statement} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Diagram & Media */}
      {formTab === "diagram" && (
        <div className="space-y-4">
          {/* Row 5: Diagram & Media Manager */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#796AEF]" />
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wide">
                  Diagram & Media Manager
                </h3>
              </div>
              <span className="text-[10px] font-bold text-slate-500">
                Offline SVGs & Images Supported
              </span>
            </div>

            {/* Diagram Mode Selector */}
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-white rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setDiagramType("none");
                  setDiagramSvg("");
                  setDiagramUrl("");
                }}
                className={`py-1.5 px-1 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                  diagramType === "none"
                    ? "bg-slate-800 text-white shadow-2xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                No Diagram
              </button>

              <button
                type="button"
                onClick={() => setDiagramType("upload")}
                className={`py-1.5 px-1 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  diagramType === "upload"
                    ? "bg-[#796AEF] text-white shadow-2xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Upload className="w-3 h-3" />
                <span>Upload</span>
              </button>

              <button
                type="button"
                onClick={() => setDiagramType("url")}
                className={`py-1.5 px-1 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  diagramType === "url"
                    ? "bg-[#796AEF] text-white shadow-2xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <LinkIcon className="w-3 h-3" />
                <span>Image URL</span>
              </button>

              <button
                type="button"
                onClick={() => setDiagramType("svg")}
                className={`py-1.5 px-1 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  diagramType === "svg"
                    ? "bg-[#796AEF] text-white shadow-2xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Code2 className="w-3 h-3" />
                <span>Vector SVG</span>
              </button>
            </div>

            {/* Mode 1: Local Upload */}
            {diagramType === "upload" && (
              <div className="space-y-2">
                <label className="border-2 border-dashed border-violet-200 hover:border-violet-400 bg-white rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors text-center group">
                  <Upload className="w-6 h-6 text-[#796AEF] group-hover:scale-110 transition-transform mb-1" />
                  <span className="text-xs font-bold text-slate-800">
                    Click to choose photo / diagram from device
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">
                    PNG, JPG, SVG, WebP (auto-encoded for offline storage)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                {fileName && (
                  <div className="flex items-center justify-between text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                    <span className="truncate max-w-[260px] font-bold">{fileName}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setDiagramUrl("");
                        setFileName("");
                      }}
                      className="text-rose-600 font-bold hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mode 2: Image URL */}
            {diagramType === "url" && (
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-500 block">
                  Hosted Image URL
                </label>
                <input
                  type="url"
                  value={diagramUrl}
                  onChange={(e) => setDiagramUrl(e.target.value)}
                  placeholder="https://example.com/maths-diagram.png"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono text-slate-900 focus:outline-none"
                />
              </div>
            )}

            {/* Mode 3: Vector SVG Code */}
            {diagramType === "svg" && (
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-black uppercase text-slate-500">
                    Vector SVG Markup
                  </label>
                  <span className="text-[9.5px] text-slate-400">Include viewBox="0 0 W H"</span>
                </div>
                <textarea
                  rows={4}
                  value={diagramSvg}
                  onChange={(e) => setDiagramSvg(e.target.value)}
                  placeholder='<svg viewBox="0 0 300 200" className="w-full h-40">...'
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-[11px] font-mono text-slate-900 focus:outline-none leading-relaxed"
                />
              </div>
            )}

            {/* Caption Input (if diagram enabled) */}
            {diagramType !== "none" && (
              <div>
                <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
                  Figure Caption / Subtitle
                </label>
                <input
                  type="text"
                  value={diagramCaption}
                  onChange={(e) => setDiagramCaption(e.target.value)}
                  placeholder="e.g. Triangle ABC with parallel line DE intersecting AB at D"
                  className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none"
                />
              </div>
            )}

            {/* Live Diagram Preview */}
            {diagramType !== "none" && (diagramSvg || diagramUrl) && (
              <div className="p-3 bg-white rounded-xl border border-slate-200 flex flex-col items-center justify-center">
                <span className="text-[9.5px] font-black uppercase text-[#796AEF] mb-1.5 self-start">
                  Live Diagram Preview (Tap-to-Zoom enabled):
                </span>
                <BootcampDiagramViewer
                  diagramSvg={diagramType === "svg" ? diagramSvg : undefined}
                  diagramUrl={diagramType === "url" || diagramType === "upload" ? diagramUrl : undefined}
                  diagramCaption={diagramCaption}
                  compact
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Scoring & Hints */}
      {formTab === "rubric" && (
        <div className="space-y-4">
          {/* Row 6: Examiner Trap & Step Hint */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-black uppercase text-rose-700 flex items-center gap-1 mb-1">
                <AlertTriangle className="w-3 h-3 text-rose-600" />
                <span>Examiner Trap Alert</span>
              </label>
              <textarea
                rows={2}
                value={examTrapAlert}
                onChange={(e) => setExamTrapAlert(e.target.value)}
                onFocus={(e) => setLastFocusedEl(e.target)}
                placeholder="Common mark leakage mistake students make..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-black uppercase text-[#796AEF] flex items-center gap-1 mb-1">
                <Lightbulb className="w-3 h-3 text-amber-500" />
                <span>Cherry Ma'am's Step Hint</span>
              </label>
              <textarea
                rows={2}
                value={cherryStepHint}
                onChange={(e) => setCherryStepHint(e.target.value)}
                onFocus={(e) => setLastFocusedEl(e.target)}
                placeholder="Socratic visualization hint to solve..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Row 7: CBSE Model Solution Steps */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase text-slate-500 flex items-center gap-1">
                <FileCheck className="w-3.5 h-3.5 text-[#796AEF]" />
                <span>CBSE Step-by-Step Model Steps ({modelSolutionSteps.length})</span>
              </label>
              <button
                type="button"
                onClick={handleAddStep}
                className="text-[11px] font-bold text-[#796AEF] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Add Step</span>
              </button>
            </div>

            {modelSolutionSteps.map((stepText, idx) => (
              <div key={idx} className="flex items-start gap-1.5">
                <span className="w-6 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-500 shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={stepText}
                  onChange={(e) => handleUpdateStep(idx, e.target.value)}
                  onFocus={(e) => setLastFocusedEl(e.target)}
                  placeholder={`Step ${idx + 1} rubric text...`}
                  className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none"
                />
                {modelSolutionSteps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveStep(idx)}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-rose-100 hover:text-rose-600 flex items-center justify-center text-slate-400 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </form>

        {/* 3. Sticky Modal Footer Actions */}
        <div className="px-4 sm:px-6 py-3 border-t border-slate-200/90 flex items-center justify-between bg-slate-50/80 shrink-0 gap-2">
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 active:scale-95 transition-all cursor-pointer min-h-[38px]"
            >
              Cancel
            </button>
            <span className="text-[11px] font-bold text-slate-500 hidden sm:inline ml-1">
              Day {day} · Q{questionNumber} · {marks}M Standard
            </span>
          </div>

          <div className="flex items-center gap-2">
            {formTab !== "statement" && (
              <button
                type="button"
                onClick={() => {
                  if (formTab === "rubric") setFormTab("diagram");
                  else if (formTab === "diagram") setFormTab("statement");
                }}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer min-h-[38px]"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            )}

            {formTab !== "rubric" ? (
              <button
                type="button"
                onClick={() => {
                  if (formTab === "statement") setFormTab("diagram");
                  else if (formTab === "diagram") setFormTab("rubric");
                }}
                className="px-3.5 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 text-xs font-bold text-[#796AEF] flex items-center gap-1 cursor-pointer min-h-[38px]"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleSubmit}
              className="flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-[#796AEF] to-[#5b4ec9] hover:from-[#6c5ce7] hover:to-[#4d3eb5] text-white text-xs font-black active:scale-95 transition-all cursor-pointer shadow-xs min-h-[38px]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{question ? "Save Changes" : "Create Question"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Smart Auto-Paste Modal */}
      <AdminSmartPasteModal
        isOpen={isSmartPasteOpen}
        onClose={() => setIsSmartPasteOpen(false)}
        onApply={handleApplySmartPaste}
        targetTypeHint="descriptive"
      />
    </div>
  );
};
