/**
 * AdminCaseStudyFormModal.tsx
 * Ultra-Clean Mobile-Responsive Case Study Editor Modal for Admin Portal (Section E - 4 Marks).
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * 
 * Features:
 * - Real-world scenario context story editor with live KaTeX preview
 * - Tri-mode Diagram & Media Manager:
 *     1. Local Image Upload (converts to Base64 data URL)
 *     2. External Image URL
 *     3. Vector SVG code
 * - Live Diagram Preview via BootcampDiagramViewer
 * - 3 Sub-Questions Editor: Part (i) [1M], Part (ii) [1M], Part (iii) [2M] with optional Part (iii) [OR]
 * - Marking breakdown & model answers editor
 * - Examiner pro-tips list editor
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
  Sparkles,
  Layers,
  CheckCircle2,
  FileCheck,
  ClipboardPaste,
} from "lucide-react";
import {
  AdminCaseStudyItem,
  saveAdminCaseStudy,
} from "../../../services/adminQuestionBankService";
import { CaseStudySubQuestion } from "../../../types/bootcampTypes";
import { renderTextWithKatex } from "../../infographic/katexUtils";
import { BootcampDiagramViewer } from "../../bootcamp/BootcampDiagramViewer";
import { AdminMathSymbolToolbar } from "../toolbar/AdminMathSymbolToolbar";
import { AdminSmartPasteModal } from "../toolbar/AdminSmartPasteModal";
import { ParsedQuestionResult } from "../../../utils/smartQuestionParser";

interface AdminCaseStudyFormModalProps {
  isOpen: boolean;
  caseStudy: AdminCaseStudyItem | null;
  onClose: () => void;
  onSaveSuccess: (saved: AdminCaseStudyItem) => void;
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

const DEFAULT_SUB_QUESTIONS: CaseStudySubQuestion[] = [
  {
    partLabel: "(i)",
    marks: 1,
    statement: "Find the primary variable or basic parameter from the given scenario.",
    hint: "Identify the given dimensions and apply standard formula.",
    modelAnswer: "Required value with appropriate units",
    markingBreakdown: ["Formula / Statement (0.5 M)", "Final calculated value with units (0.5 M)"],
  },
  {
    partLabel: "(ii)",
    marks: 1,
    statement: "Calculate the secondary parameter based on the first deduction.",
    hint: "Substitute the result from part (i) into the relation.",
    modelAnswer: "Required calculated value",
    markingBreakdown: ["Correct calculation and substitution (1 M)"],
  },
  {
    partLabel: "(iii)",
    marks: 2,
    statement: "Determine the optimum configuration or rate of change in the given condition.",
    hint: "Set up the algebraic or geometric equation and solve.",
    modelAnswer: "Final conclusion with step-by-step justification (2 Marks)",
    markingBreakdown: ["Equation setup and working (1 M)", "Final conclusion with units (1 M)"],
  },
];

export const AdminCaseStudyFormModal: React.FC<AdminCaseStudyFormModalProps> = ({
  isOpen,
  caseStudy,
  onClose,
  onSaveSuccess,
}) => {
  // Form State
  const [day, setDay] = useState<number>(1);
  const [chapter, setChapter] = useState<string>("Real Numbers");
  const [title, setTitle] = useState<string>("");
  const [cbseSourceTag, setCbseSourceTag] = useState<string>("CBSE 2024 Standard Blueprint");
  const [contextStory, setContextStory] = useState<string>("");

  // Diagram Manager State
  type DiagramType = "none" | "upload" | "url" | "svg";
  const [diagramType, setDiagramType] = useState<DiagramType>("none");
  const [diagramSvg, setDiagramSvg] = useState<string>("");
  const [diagramUrl, setDiagramUrl] = useState<string>("");
  const [diagramCaption, setDiagramCaption] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");

  // Sub-Questions State
  const [subQuestions, setSubQuestions] = useState<CaseStudySubQuestion[]>(DEFAULT_SUB_QUESTIONS);
  const [activeSubTab, setActiveSubTab] = useState<number>(0);

  // Examiner Tips State
  const [examinerTips, setExaminerTips] = useState<string[]>([
    "Always state what each variable represents with proper CBSE standard units.",
    "Section E allows step-marking: even if the final calculation has arithmetic slips, formulas fetch marks.",
  ]);

  // Error validation
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [showStoryPreview, setShowStoryPreview] = useState<boolean>(false);

  // Toolbar & Smart Paste State
  const [isSmartPasteOpen, setIsSmartPasteOpen] = useState<boolean>(false);
  const [lastFocusedEl, setLastFocusedEl] = useState<HTMLInputElement | HTMLTextAreaElement | null>(null);

  // Synchronize modal state on edit or new
  useEffect(() => {
    if (caseStudy) {
      setDay(caseStudy.day || 1);
      setChapter(caseStudy.chapter || "Real Numbers");
      setTitle(caseStudy.title || "");
      setCbseSourceTag(caseStudy.cbseSourceTag || "CBSE 2024 Standard Blueprint");
      setContextStory(caseStudy.contextStory || "");

      if (caseStudy.diagramSvg) {
        setDiagramType("svg");
        setDiagramSvg(caseStudy.diagramSvg);
        setDiagramUrl("");
      } else if (caseStudy.diagramUrl) {
        setDiagramType("url");
        setDiagramUrl(caseStudy.diagramUrl);
        setDiagramSvg("");
      } else {
        setDiagramType("none");
        setDiagramSvg("");
        setDiagramUrl("");
      }
      setDiagramCaption(caseStudy.diagramCaption || "");
      setSubQuestions(
        caseStudy.subQuestions?.length
          ? JSON.parse(JSON.stringify(caseStudy.subQuestions))
          : DEFAULT_SUB_QUESTIONS
      );
      setExaminerTips(
        caseStudy.examinerTips?.length
          ? [...caseStudy.examinerTips]
          : ["Show clear step-by-step working with standard units."]
      );
    } else {
      // Reset to defaults for new Case Study
      setDay(1);
      setChapter("Real Numbers");
      setTitle("");
      setCbseSourceTag("CBSE 2024 Standard Blueprint");
      setContextStory("");
      setDiagramType("none");
      setDiagramSvg("");
      setDiagramUrl("");
      setDiagramCaption("");
      setFileName("");
      setSubQuestions(DEFAULT_SUB_QUESTIONS);
      setExaminerTips([
        "Always state what each variable represents with proper CBSE standard units.",
        "Section E allows step-marking: even if the final calculation has arithmetic slips, formulas fetch marks.",
      ]);
    }
    setErrorMsg("");
    setActiveSubTab(0);
    setShowStoryPreview(false);
  }, [caseStudy, isOpen]);

  if (!isOpen) return null;

  // Handle local diagram file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please upload a valid image file (PNG, JPG, WebP, SVG).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg("Image size exceeds 2MB limit. Please compress before uploading.");
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const result = uploadEvent.target?.result as string;
      setDiagramUrl(result);
      setDiagramType("upload");
      setErrorMsg("");
    };
    reader.onerror = () => {
      setErrorMsg("Failed to read image file. Please try again.");
    };
    reader.readAsDataURL(file);
  };

  // Sub-question manipulation helpers
  const handleUpdateSubQuestion = (idx: number, patch: Partial<CaseStudySubQuestion>) => {
    setSubQuestions((prev) => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], ...patch };
      return copy;
    });
  };

  const handleAddBreakdownLine = (qIdx: number) => {
    setSubQuestions((prev) => {
      const copy = [...prev];
      copy[qIdx] = {
        ...copy[qIdx],
        markingBreakdown: [...(copy[qIdx].markingBreakdown || []), ""],
      };
      return copy;
    });
  };

  const handleUpdateBreakdownLine = (qIdx: number, bIdx: number, val: string) => {
    setSubQuestions((prev) => {
      const copy = [...prev];
      const lines = [...copy[qIdx].markingBreakdown];
      lines[bIdx] = val;
      copy[qIdx] = { ...copy[qIdx], markingBreakdown: lines };
      return copy;
    });
  };

  const handleRemoveBreakdownLine = (qIdx: number, bIdx: number) => {
    setSubQuestions((prev) => {
      const copy = [...prev];
      const lines = copy[qIdx].markingBreakdown.filter((_, i) => i !== bIdx);
      copy[qIdx] = { ...copy[qIdx], markingBreakdown: lines };
      return copy;
    });
  };

  const handleToggleOrChoice = () => {
    const hasOr = subQuestions.some((q) => q.partLabel.includes("[OR]"));
    if (hasOr) {
      // Remove OR option
      setSubQuestions((prev) => prev.filter((q) => !q.partLabel.includes("[OR]")));
      setActiveSubTab(0);
    } else {
      // Add OR option for part (iii)
      const orQuestion: CaseStudySubQuestion = {
        partLabel: "(iii) [OR]",
        marks: 2,
        statement: "Alternative question for Part (iii) internal choice.",
        hint: "Apply alternative formula or geometric property.",
        modelAnswer: "Alternative method final conclusion (2 Marks)",
        markingBreakdown: ["Alternative approach steps (1 M)", "Final conclusion (1 M)"],
      };
      setSubQuestions((prev) => [...prev, orQuestion]);
      setActiveSubTab(subQuestions.length);
    }
  };

  // Examiner tips helpers
  const handleAddTip = () => {
    setExaminerTips((prev) => [...prev, ""]);
  };

  const handleUpdateTip = (index: number, val: string) => {
    setExaminerTips((prev) => {
      const copy = [...prev];
      copy[index] = val;
      return copy;
    });
  };

  const handleRemoveTip = (index: number) => {
    setExaminerTips((prev) => prev.filter((_, i) => i !== index));
  };

  const handleApplySmartPaste = (parsed: ParsedQuestionResult) => {
    if (parsed.statement) setContextStory(parsed.statement);
    if (parsed.cbseYearTag) setCbseSourceTag(parsed.cbseYearTag);
    if (parsed.hint) {
      setExaminerTips((prev) => [parsed.hint!, ...prev]);
    }
  };

  // Form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setErrorMsg("Please provide a Title for this Case Study.");
      return;
    }

    if (!contextStory.trim()) {
      setErrorMsg("Please write the Context Story scenario for this Case Study.");
      return;
    }

    if (subQuestions.length === 0) {
      setErrorMsg("At least one sub-question is required.");
      return;
    }

    // Prepare diagram fields
    let finalSvg: string | undefined = undefined;
    let finalUrl: string | undefined = undefined;

    if (diagramType === "svg" && diagramSvg.trim()) {
      finalSvg = diagramSvg.trim();
    } else if ((diagramType === "url" || diagramType === "upload") && diagramUrl.trim()) {
      finalUrl = diagramUrl.trim();
    }

    const payload: Partial<AdminCaseStudyItem> & { title: string } = {
      id: caseStudy?.id,
      day,
      chapter,
      title: title.trim(),
      cbseSourceTag: cbseSourceTag.trim() || "CBSE 2024 Standard Blueprint",
      contextStory: contextStory.trim(),
      diagramSvg: finalSvg,
      diagramUrl: finalUrl,
      diagramCaption: diagramCaption.trim() || undefined,
      subQuestions: subQuestions.filter((q) => q.statement.trim().length > 0),
      examinerTips: examinerTips.filter((t) => t.trim().length > 0),
    };

    try {
      const saved = saveAdminCaseStudy(payload);
      onSaveSuccess(saved);
      onClose();
    } catch (err) {
      console.error("[AdminCaseStudyFormModal] Failed to save:", err);
      setErrorMsg("Failed to save Case Study. Please check console for details.");
    }
  };

  const activeSub = subQuestions[activeSubTab] || subQuestions[0];
  const hasOrChoice = subQuestions.some((q) => q.partLabel.includes("[OR]"));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200/90 rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-100 bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#796AEF] to-[#5b4ec9] flex items-center justify-center text-white shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
                {caseStudy ? "Edit Case Study Lab" : "Create New Case Study Lab"}
                <span className="text-[10px] font-black uppercase bg-violet-100 text-[#796AEF] px-2 py-0.5 rounded-full">
                  Section E · 4 Marks
                </span>
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Day {day} · {chapter} · CBSE Real-World Context Scenario
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSmartPasteOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-violet-100 hover:bg-violet-200 text-[#796AEF] border border-violet-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer min-h-[36px]"
              title="Auto-paste and parse raw case study scenario"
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
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Quick Math & Science Symbol Insertion Toolbar */}
          <AdminMathSymbolToolbar targetElement={lastFocusedEl} />
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200/80 rounded-2xl flex items-center gap-2.5 text-xs text-rose-700 font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 1. Core Meta Information */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#796AEF]" />
              1. Basic Classification
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Day Selector */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Bootcamp Day
                </label>
                <select
                  value={day}
                  onChange={(e) => setDay(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                >
                  <option value={1}>Day 1 · Real Numbers & Polynomials</option>
                  <option value={2}>Day 2 · Linear & Quadratic Equations</option>
                  <option value={3}>Day 3 · Triangles & Coordinate Geo</option>
                  <option value={4}>Day 4 · Trigonometry & Applications</option>
                  <option value={5}>Day 5 · Circles & Statistics</option>
                </select>
              </div>

              {/* Chapter Selector */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Target Chapter
                </label>
                <select
                  value={chapter}
                  onChange={(e) => setChapter(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                >
                  {STANDARD_CHAPTERS.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>

              {/* CBSE Source Tag */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  CBSE Source Tag
                </label>
                <input
                  type="text"
                  value={cbseSourceTag}
                  onChange={(e) => setCbseSourceTag(e.target.value)}
                  placeholder="e.g. CBSE 2023 Standard Set 1"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                />
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Case Study Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Eco-Park Tiling & Solar Distribution Grid"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
              />
            </div>
          </div>

          {/* 2. Context Story / Scenario */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#796AEF]" />
                2. Context Story Scenario <span className="text-rose-500">*</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowStoryPreview(!showStoryPreview)}
                className="text-[11px] font-bold text-[#796AEF] hover:underline cursor-pointer"
              >
                {showStoryPreview ? "Edit Story Text" : "Live KaTeX Preview"}
              </button>
            </div>

            {showStoryPreview ? (
              <div className="p-3.5 bg-violet-50/50 border border-violet-100 rounded-2xl min-h-[96px] text-xs text-slate-800 leading-relaxed font-serif">
                {contextStory.trim() ? (
                  <MathSpan text={contextStory} />
                ) : (
                  <span className="text-slate-400 italic font-sans">
                    No story written yet. Toggle back to write scenario text.
                  </span>
                )}
              </div>
            ) : (
              <textarea
                value={contextStory}
                onChange={(e) => setContextStory(e.target.value)}
                onFocus={(e) => setLastFocusedEl(e.target)}
                rows={4}
                placeholder="Enter real-world application scenario. Supports KaTeX math syntax like $HCF(a, b)$ or $18\\text{ m } 72\\text{ cm}$..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium text-slate-900 leading-relaxed placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 resize-y"
              />
            )}
            <p className="text-[10px] text-slate-400 font-medium">
              Tip: Use LaTeX math syntax like <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-600">$r = 7\text&#123; cm&#125;$</code> for math formulas.
            </p>
          </div>

          {/* 3. Diagram & Media Manager */}
          <div className="space-y-3 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-[#796AEF]" />
                3. Diagram & Media Manager
              </h3>
              <span className="text-[10.5px] font-bold text-slate-400">
                Optional for Geometry / Mensuration scenarios
              </span>
            </div>

            {/* Diagram Mode Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: "none", label: "No Diagram" },
                { id: "upload", label: "Upload Photo", icon: Upload },
                { id: "url", label: "Image URL", icon: LinkIcon },
                { id: "svg", label: "Vector SVG", icon: Code2 },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setDiagramType(mode.id as DiagramType)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    diagramType === mode.id
                      ? "bg-[#796AEF] text-white shadow-2xs"
                      : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {mode.icon && <mode.icon className="w-3 h-3" />}
                  <span>{mode.label}</span>
                </button>
              ))}
            </div>

            {/* Mode: Upload Photo */}
            {diagramType === "upload" && (
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 px-3 py-2 bg-white border border-dashed border-[#796AEF]/60 rounded-xl text-xs font-bold text-[#796AEF] hover:bg-violet-50/50 cursor-pointer transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>Choose Diagram Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {fileName && (
                    <span className="text-xs text-slate-600 font-medium truncate max-w-xs">
                      {fileName}
                    </span>
                  )}
                </div>
                <p className="text-[10.5px] text-slate-400">
                  Image will be stored as base64 data directly inside your offline storage.
                </p>
              </div>
            )}

            {/* Mode: Image URL */}
            {diagramType === "url" && (
              <div className="space-y-2">
                <input
                  type="url"
                  value={diagramUrl}
                  onChange={(e) => setDiagramUrl(e.target.value)}
                  placeholder="https://example.com/math-diagram.png"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                />
              </div>
            )}

            {/* Mode: Vector SVG */}
            {diagramType === "svg" && (
              <div className="space-y-2">
                <textarea
                  value={diagramSvg}
                  onChange={(e) => setDiagramSvg(e.target.value)}
                  rows={4}
                  placeholder='<svg viewBox="0 0 320 180"> ... </svg>'
                  className="w-full p-2.5 bg-slate-900 text-emerald-400 font-mono text-[11px] rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/40 resize-y"
                />
              </div>
            )}

            {/* Caption & Live Diagram Preview */}
            {diagramType !== "none" && (
              <div className="space-y-2.5 pt-2 border-t border-slate-200/80">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Diagram Caption
                  </label>
                  <input
                    type="text"
                    value={diagramCaption}
                    onChange={(e) => setDiagramCaption(e.target.value)}
                    placeholder="e.g. Figure: Rectangular courtyard (18.72 m × 13.20 m) paved with granite tiles"
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                  />
                </div>

                {/* Live Diagram Box Preview */}
                <div className="bg-white border border-slate-200 rounded-2xl p-3 shadow-2xs">
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block mb-1.5">
                    Live Diagram Renderer Preview
                  </span>
                  <BootcampDiagramViewer
                    svgMarkup={diagramType === "svg" ? diagramSvg : undefined}
                    imageUrl={
                      diagramType === "url" || diagramType === "upload"
                        ? diagramUrl
                        : undefined
                    }
                    caption={diagramCaption}
                    altText="Case study figure preview"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 4. Sub-Questions (i), (ii), (iii) & [OR] */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-[#796AEF]" />
                4. Sub-Questions (4 Marks Total)
              </h3>

              <button
                type="button"
                onClick={handleToggleOrChoice}
                className="text-xs font-bold text-[#796AEF] hover:text-[#5b4ec9] flex items-center gap-1 cursor-pointer bg-violet-50 hover:bg-violet-100 px-2.5 py-1 rounded-lg transition-colors"
              >
                {hasOrChoice ? "Remove Part (iii) [OR]" : "+ Add Part (iii) [OR] Choice"}
              </button>
            </div>

            {/* Sub-question Tabs */}
            <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2 overflow-x-auto">
              {subQuestions.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSubTab(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 shrink-0 ${
                    activeSubTab === idx
                      ? "bg-[#796AEF] text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <span>{q.partLabel}</span>
                  <span
                    className={`text-[9.5px] px-1.5 py-0.2 rounded-full font-black ${
                      activeSubTab === idx
                        ? "bg-white/20 text-white"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {q.marks}M
                  </span>
                </button>
              ))}
            </div>

            {/* Active Sub-question Editor Box */}
            {activeSub && (
              <div className="bg-slate-50/90 border border-slate-200/90 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-800">
                    Editing Sub-Question {activeSub.partLabel} ({activeSub.marks} Mark{activeSub.marks > 1 ? "s" : ""})
                  </span>
                  <div className="flex items-center gap-2">
                    <label className="text-[11px] font-bold text-slate-500">Marks:</label>
                    <select
                      value={activeSub.marks}
                      onChange={(e) =>
                        handleUpdateSubQuestion(activeSubTab, { marks: Number(e.target.value) as 1 | 2 })
                      }
                      className="px-2 py-0.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
                    >
                      <option value={1}>1 Mark</option>
                      <option value={2}>2 Marks</option>
                    </select>
                  </div>
                </div>

                {/* Sub-Question Statement */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Question Statement <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    value={activeSub.statement}
                    onChange={(e) =>
                      handleUpdateSubQuestion(activeSubTab, { statement: e.target.value })
                    }
                    rows={2}
                    placeholder="Enter question statement (supports KaTeX math like $x^2 + 5x + 6 = 0$)..."
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 resize-y"
                  />
                </div>

                {/* Hint */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Guidance Hint (Optional)
                  </label>
                  <input
                    type="text"
                    value={activeSub.hint || ""}
                    onChange={(e) =>
                      handleUpdateSubQuestion(activeSubTab, { hint: e.target.value })
                    }
                    placeholder="e.g. Find the LCM of the given time intervals and add to initial time."
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                  />
                </div>

                {/* Model Answer */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Official Model Answer / Final Value <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={activeSub.modelAnswer}
                    onChange={(e) =>
                      handleUpdateSubQuestion(activeSubTab, { modelAnswer: e.target.value })
                    }
                    placeholder="e.g. 24 cm"
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  />
                </div>

                {/* Marking Breakdown */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200/80">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold text-slate-700">
                      Step-by-Step Marking Breakdown
                    </label>
                    <button
                      type="button"
                      onClick={() => handleAddBreakdownLine(activeSubTab)}
                      className="text-[10.5px] font-bold text-[#796AEF] hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      Add Step Line
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {activeSub.markingBreakdown?.map((line, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-md bg-slate-200 text-slate-600 text-[10px] font-bold flex items-center justify-center shrink-0">
                          {bIdx + 1}
                        </span>
                        <input
                          type="text"
                          value={line}
                          onChange={(e) =>
                            handleUpdateBreakdownLine(activeSubTab, bIdx, e.target.value)
                          }
                          placeholder="e.g. Length = 1872 cm, Breadth = 1320 cm (0.5 Mark)"
                          className="flex-1 px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                        />
                        {activeSub.markingBreakdown.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveBreakdownLine(activeSubTab, bIdx)}
                            className="w-6 h-6 text-slate-400 hover:text-rose-600 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 5. Examiner Strategy Tips */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                5. Examiner Tips for Section E
              </h3>
              <button
                type="button"
                onClick={handleAddTip}
                className="text-[11px] font-bold text-[#796AEF] hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                Add Tip
              </button>
            </div>

            <div className="space-y-2">
              {examinerTips.map((tip, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-black flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={tip}
                    onChange={(e) => handleUpdateTip(idx, e.target.value)}
                    placeholder="Examiner tip for avoiding presentation traps..."
                    className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
                  />
                  {examinerTips.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveTip(idx)}
                      className="w-7 h-7 text-slate-400 hover:text-rose-600 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </form>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-t border-slate-200/90 bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-600 hidden sm:inline">
              Day {day} · Section E Lab · 4 Marks ({subQuestions.length} Parts)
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
              <span>{caseStudy ? "Update Case Study" : "Save Case Study"}</span>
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
