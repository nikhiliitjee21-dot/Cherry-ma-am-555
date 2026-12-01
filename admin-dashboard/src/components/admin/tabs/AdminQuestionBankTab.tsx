/**
 * AdminQuestionBankTab.tsx
 * Ultra-Clean Mobile-Responsive Question & Diagram Studio Tab for Admin Portal.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * 
 * Features:
 * - High-level metrics row (Total Questions, Diagrams count, Custom questions)
 * - Filtering by Day (1–5), Chapter, Search keyword, Diagram existence
 * - Live question cards with KaTeX math and diagram status badges
 * - CRUD actions: + Add Question, Edit, Preview, Delete, Reset Defaults
 * - Export and Import JSON shortcuts
 */
import React, { useState, useMemo, useEffect } from "react";
import {
  FileQuestion,
  Plus,
  Search,
  Filter,
  Image as ImageIcon,
  Sparkles,
  Download,
  Upload,
  RefreshCw,
  Trash2,
  Edit3,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ChevronRight,
  BookOpen,
  Copy,
  Clock,
  ChevronDown,
  ChevronUp,
  Database,
  X,
  RotateCcw,
  Zap,
  Award,
  Cloud,
  CloudUpload,
  CloudDownload,
} from "lucide-react";
import {
  publishBootcampToCloud,
  pullBootcampFromCloud,
  subscribeToSyncStatus,
  CloudSyncInfo,
} from "../../../services/bootcampFirestoreSyncService";
import {
  AdminQuestionItem,
  AdminCaseStudyItem,
  AdminSecAMcqItem,
  AdminSprintItem,
  AdminDayPlanItem,
  getAdminQuestions,
  deleteAdminQuestion,
  resetAdminQuestionsToDefault,
  getAdminCaseStudies,
  deleteAdminCaseStudy,
  resetAdminCaseStudiesToDefault,
  getAdminSecAMcqs,
  deleteAdminSecAMcq,
  resetAdminSecAMcqsToDefault,
  getAdminSprintQuestions,
  deleteAdminSprintQuestion,
  resetAdminSprintQuestionsToDefault,
  getAdminDayPlans,
  resetAdminDayPlansToDefault,
  exportAdminQuestionsJson,
  importAdminQuestionsJson,
  getAdminQuestionMetrics,
} from "../../../services/adminQuestionBankService";
import { renderTextWithKatex } from "../../infographic/katexUtils";
import { BootcampDiagramViewer } from "../../bootcamp/BootcampDiagramViewer";
import { AdminQuestionFormModal } from "../modals/AdminQuestionFormModal";
import { AdminCaseStudyFormModal } from "../modals/AdminCaseStudyFormModal";
import { AdminSecAMcqFormModal } from "../modals/AdminSecAMcqFormModal";
import { AdminSprintQuestionFormModal } from "../modals/AdminSprintQuestionFormModal";
import { AdminMasterclassFormModal } from "../modals/AdminMasterclassFormModal";
import { AdminMobileQuestionPreviewModal } from "../modals/AdminMobileQuestionPreviewModal";
import { AdminQuestionImportModal } from "../modals/AdminQuestionImportModal";

export type StudioCategory = "blueprints" | "case_studies" | "sec_a_mcqs" | "speed_sprint" | "proof_masterclass";

interface AdminQuestionBankTabProps {
  onOpenCreateModal?: () => void;
  onEditQuestion?: (question: AdminQuestionItem) => void;
  onPreviewQuestion?: (question: AdminQuestionItem) => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const AdminQuestionBankTab: React.FC<AdminQuestionBankTabProps> = ({
  onOpenCreateModal,
  onEditQuestion,
  onPreviewQuestion,
  onToast,
}) => {
  const [activeCategory, setActiveCategory] = useState<StudioCategory>("blueprints");
  const [questions, setQuestions] = useState<AdminQuestionItem[]>(() => getAdminQuestions());
  const [caseStudies, setCaseStudies] = useState<AdminCaseStudyItem[]>(() => getAdminCaseStudies());
  const [secAMcqs, setSecAMcqs] = useState<AdminSecAMcqItem[]>(() => getAdminSecAMcqs());
  const [sprintQuestions, setSprintQuestions] = useState<AdminSprintItem[]>(() => getAdminSprintQuestions());
  const [dayPlans, setDayPlans] = useState<AdminDayPlanItem[]>(() => getAdminDayPlans());
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDay, setSelectedDay] = useState<number | "all">("all");
  const [selectedChapter, setSelectedChapter] = useState<string>("all");
  const [filterDiagramOnly, setFilterDiagramOnly] = useState<boolean>(false);
  const [previewItem, setPreviewItem] = useState<AdminQuestionItem | null>(null);
  const [previewCaseStudy, setPreviewCaseStudy] = useState<AdminCaseStudyItem | null>(null);
  const [previewSecAMcq, setPreviewSecAMcq] = useState<AdminSecAMcqItem | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingQuestion, setEditingQuestion] = useState<AdminQuestionItem | null>(null);
  const [isCaseStudyFormOpen, setIsCaseStudyFormOpen] = useState<boolean>(false);
  const [editingCaseStudy, setEditingCaseStudy] = useState<AdminCaseStudyItem | null>(null);
  const [isSecAMcqFormOpen, setIsSecAMcqFormOpen] = useState<boolean>(false);
  const [editingSecAMcq, setEditingSecAMcq] = useState<AdminSecAMcqItem | null>(null);
  const [isSprintFormOpen, setIsSprintFormOpen] = useState<boolean>(false);
  const [editingSprint, setEditingSprint] = useState<AdminSprintItem | null>(null);
  const [isMasterclassFormOpen, setIsMasterclassFormOpen] = useState<boolean>(false);
  const [editingDayPlan, setEditingDayPlan] = useState<AdminDayPlanItem | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);
  const [isDataMenuOpen, setIsDataMenuOpen] = useState<boolean>(false);
  const [expandedRubrics, setExpandedRubrics] = useState<Record<string, boolean>>({});
  const [expandedInsights, setExpandedInsights] = useState<Record<string, boolean>>({});
  const [syncInfo, setSyncInfo] = useState<CloudSyncInfo>({
    status: "synced",
    lastSyncedAt: null,
    lastPublishedAt: null,
    pendingChangesCount: 0,
  });
  const [isPublishing, setIsPublishing] = useState<boolean>(false);

  useEffect(() => {
    const unsub = subscribeToSyncStatus((info) => {
      setSyncInfo(info);
    });
    return unsub;
  }, []);

  const handlePublishToCloud = async () => {
    setIsPublishing(true);
    const res = await publishBootcampToCloud();
    setIsPublishing(false);
    if (res.success) {
      onToast?.("Published all questions to Cloud Firestore! All student devices will sync live.", "success");
    } else {
      onToast?.(res.error || "Failed to publish to Cloud Firestore", "error");
    }
  };

  const handlePullFromCloud = async () => {
    setIsPublishing(true);
    const res = await pullBootcampFromCloud();
    setIsPublishing(false);
    if (res.success) {
      setQuestions(getAdminQuestions());
      setCaseStudies(getAdminCaseStudies());
      setSecAMcqs(getAdminSecAMcqs());
      setSprintQuestions(getAdminSprintQuestions());
      setDayPlans(getAdminDayPlans());
      onToast?.(`Synced latest questions from Cloud Firestore (${res.totalUpdated} items)`, "success");
    } else {
      onToast?.(res.error || "Failed to pull from Cloud Firestore", "error");
    }
  };

  const toggleRubric = (id: string) => {
    setExpandedRubrics((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleInsight = (id: string) => {
    setExpandedInsights((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Compute metrics
  const metrics = useMemo(
    () => getAdminQuestionMetrics(),
    [questions, caseStudies, secAMcqs, sprintQuestions, dayPlans]
  );

  // Extract unique chapters based on active category
  const availableChapters = useMemo(() => {
    const set = new Set<string>();
    const safeQ = Array.isArray(questions) ? questions : [];
    const safeCS = Array.isArray(caseStudies) ? caseStudies : [];
    const safeM = Array.isArray(secAMcqs) ? secAMcqs : [];
    const safeDP = Array.isArray(dayPlans) ? dayPlans : [];

    if (activeCategory === "blueprints") {
      safeQ.forEach((q) => {
        if (q?.chapter) set.add(q.chapter);
      });
    } else if (activeCategory === "case_studies") {
      safeCS.forEach((cs) => {
        if (cs?.chapter) set.add(cs.chapter);
      });
    } else if (activeCategory === "sec_a_mcqs") {
      safeM.forEach((m) => {
        if (m?.chapter) set.add(m.chapter);
      });
    } else if (activeCategory === "proof_masterclass") {
      safeDP.forEach((p) => {
        p?.chapters?.forEach((c) => set.add(c));
      });
    }
    return Array.from(set).sort();
  }, [activeCategory, questions, caseStudies, secAMcqs, dayPlans]);

  // Filtered 30 Blueprint Questions
  const filteredQuestions = useMemo(() => {
    const safeList = Array.isArray(questions) ? questions : [];
    return safeList.filter((q) => {
      if (!q) return false;
      // Day filter
      if (selectedDay !== "all" && q.day !== selectedDay) {
        return false;
      }
      // Chapter filter
      if (selectedChapter !== "all" && q.chapter !== selectedChapter) {
        return false;
      }
      // Diagram only
      if (filterDiagramOnly && !q.hasDiagram && !q.diagramSvg && !q.diagramUrl) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesStatement = q.statement?.toLowerCase().includes(query);
        const matchesTopic = q.topic?.toLowerCase().includes(query);
        const matchesChapter = q.chapter?.toLowerCase().includes(query);
        const matchesYear = q.cbseYearTag?.toLowerCase().includes(query);
        if (!matchesStatement && !matchesTopic && !matchesChapter && !matchesYear) {
          return false;
        }
      }
      return true;
    });
  }, [questions, selectedDay, selectedChapter, filterDiagramOnly, searchQuery]);

  // Filtered Section E Case Studies
  const filteredCaseStudies = useMemo(() => {
    const safeList = Array.isArray(caseStudies) ? caseStudies : [];
    return safeList.filter((cs) => {
      if (!cs) return false;
      if (selectedDay !== "all" && cs.day !== selectedDay) {
        return false;
      }
      if (selectedChapter !== "all" && cs.chapter !== selectedChapter) {
        return false;
      }
      if (filterDiagramOnly && !cs.diagramSvg && !cs.diagramUrl) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = cs.title?.toLowerCase().includes(query);
        const matchesChapter = cs.chapter?.toLowerCase().includes(query);
        const matchesStory = cs.contextStory?.toLowerCase().includes(query);
        const matchesSource = cs.cbseSourceTag?.toLowerCase().includes(query);
        const matchesSub = cs.subQuestions?.some(
          (sub) =>
            sub?.statement?.toLowerCase().includes(query) ||
            sub?.modelAnswer?.toLowerCase().includes(query)
        );
        if (!matchesTitle && !matchesChapter && !matchesStory && !matchesSource && !matchesSub) {
          return false;
        }
      }
      return true;
    });
  }, [caseStudies, selectedDay, selectedChapter, filterDiagramOnly, searchQuery]);

  // Filtered Section A 20-MCQs & Assertion-Reasoning
  const filteredSecAMcqs = useMemo(() => {
    const safeList = Array.isArray(secAMcqs) ? secAMcqs : [];
    return safeList.filter((m) => {
      if (!m) return false;
      if (selectedDay !== "all" && m.day !== selectedDay) {
        return false;
      }
      if (selectedChapter !== "all" && m.chapter !== selectedChapter) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesQ = m.questionText?.toLowerCase().includes(query);
        const matchesAssert = m.assertionText?.toLowerCase().includes(query);
        const matchesReason = m.reasonText?.toLowerCase().includes(query);
        const matchesTrap = m.sillyTrapWarning?.toLowerCase().includes(query);
        const matchesExpl = m.explanation?.toLowerCase().includes(query);
        const matchesChapter = m.chapter?.toLowerCase().includes(query);
        const matchesOptions = m.options?.some((opt) =>
          opt?.text?.toLowerCase().includes(query)
        );
        if (
          !matchesQ &&
          !matchesAssert &&
          !matchesReason &&
          !matchesTrap &&
          !matchesExpl &&
          !matchesChapter &&
          !matchesOptions
        ) {
          return false;
        }
      }
      return true;
    });
  }, [secAMcqs, selectedDay, selectedChapter, searchQuery]);

  // Filtered Speed Sprint Questions
  const filteredSprintQuestions = useMemo(() => {
    const safeList = Array.isArray(sprintQuestions) ? sprintQuestions : [];
    return safeList.filter((s) => {
      if (!s) return false;
      if (selectedDay !== "all" && s.day !== selectedDay) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesPrompt = s.prompt?.toLowerCase().includes(query);
        const matchesFormula = s.formulaNote?.toLowerCase().includes(query);
        const matchesExpl = s.explanation?.toLowerCase().includes(query);
        const matchesOpts = s.options?.some((o) => o?.text?.toLowerCase().includes(query));
        if (!matchesPrompt && !matchesFormula && !matchesExpl && !matchesOpts) return false;
      }
      return true;
    });
  }, [sprintQuestions, selectedDay, searchQuery]);

  // Filtered Day Masterclass Plans
  const filteredDayPlans = useMemo(() => {
    const safeList = Array.isArray(dayPlans) ? dayPlans : [];
    return safeList.filter((p) => {
      if (!p) return false;
      if (selectedDay !== "all" && p.day !== selectedDay) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = p.title?.toLowerCase().includes(query);
        const matchesSub = p.subtitle?.toLowerCase().includes(query);
        const matchesProof = p.pyqProofTitle?.toLowerCase().includes(query);
        const matchesChaps = p.chapters?.some((c) => c?.toLowerCase().includes(query));
        if (!matchesTitle && !matchesSub && !matchesProof && !matchesChaps) return false;
      }
      return true;
    });
  }, [dayPlans, selectedDay, searchQuery]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() !== "" ||
    selectedChapter !== "all" ||
    selectedDay !== "all" ||
    filterDiagramOnly
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedChapter("all");
    setSelectedDay("all");
    setFilterDiagramOnly(false);
  };

  const handleDelete = (id: string, qTitle: string) => {
    if (window.confirm(`Are you sure you want to delete this question?\n"${qTitle.slice(0, 60)}..."`)) {
      const ok = deleteAdminQuestion(id);
      if (ok) {
        setQuestions(getAdminQuestions());
        onToast?.("Question deleted successfully", "info");
      }
    }
  };

  const handleDeleteCaseStudy = (id: string, csTitle: string) => {
    if (window.confirm(`Are you sure you want to delete this case study?\n"${csTitle}"`)) {
      const ok = deleteAdminCaseStudy(id);
      if (ok) {
        setCaseStudies(getAdminCaseStudies());
        onToast?.("Case study deleted successfully", "info");
      }
    }
  };

  const handleDeleteSecAMcq = (id: string, qText: string) => {
    if (window.confirm(`Are you sure you want to delete this Section A MCQ?\n"${qText.slice(0, 60)}..."`)) {
      const ok = deleteAdminSecAMcq(id);
      if (ok) {
        setSecAMcqs(getAdminSecAMcqs());
        onToast?.("Section A MCQ deleted successfully", "info");
      }
    }
  };

  const handleDeleteSprint = (id: string, promptText: string) => {
    if (window.confirm(`Are you sure you want to delete this Sprint Question?\n"${promptText.slice(0, 60)}..."`)) {
      const ok = deleteAdminSprintQuestion(id);
      if (ok) {
        setSprintQuestions(getAdminSprintQuestions());
        onToast?.("Speed Sprint question deleted successfully", "info");
      }
    }
  };

  const handleResetDefaults = () => {
    if (activeCategory === "case_studies") {
      if (window.confirm("Reset all Case Studies to default CBSE Section E blueprints? Any unsaved custom edits will be lost.")) {
        const reset = resetAdminCaseStudiesToDefault();
        setCaseStudies(reset);
        onToast?.("Reset to curated CBSE Section E Case Studies defaults", "success");
      }
      return;
    }
    if (activeCategory === "sec_a_mcqs") {
      if (window.confirm("Reset all Section A MCQs to default drills? Any unsaved edits will be lost.")) {
        const reset = resetAdminSecAMcqsToDefault();
        setSecAMcqs(reset);
        onToast?.("Reset to curated Section A MCQs defaults", "success");
      }
      return;
    }
    if (activeCategory === "speed_sprint") {
      if (window.confirm("Reset all Speed Sprint questions to default 10-minute formulas? Any unsaved edits will be lost.")) {
        const reset = resetAdminSprintQuestionsToDefault();
        setSprintQuestions(reset);
        onToast?.("Reset to curated Speed Sprint defaults", "success");
      }
      return;
    }
    if (activeCategory === "proof_masterclass") {
      if (window.confirm("Reset all Day Masterclass Proofs to default CBSE 10-year forensic curriculums?")) {
        const reset = resetAdminDayPlansToDefault();
        setDayPlans(reset);
        onToast?.("Reset to curated Proof Masterclass defaults", "success");
      }
      return;
    }
    if (window.confirm("Reset all questions to default CBSE blueprint seed data? Any unsaved custom edits will be lost.")) {
      const reset = resetAdminQuestionsToDefault();
      setQuestions(reset);
      onToast?.("Reset to curated CBSE Blueprint defaults", "success");
    }
  };

  const handleExport = () => {
    const jsonStr = exportAdminQuestionsJson();
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bootcamp_questions_backup_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onToast?.("Question bank exported as JSON", "success");
  };

  const handleCopyJson = () => {
    try {
      const jsonStr = exportAdminQuestionsJson();
      navigator.clipboard.writeText(jsonStr);
      onToast?.("JSON copied to clipboard", "success");
    } catch {
      onToast?.("Failed to copy JSON to clipboard", "error");
    }
  };

  return (
    <div className="space-y-4 text-left font-sans select-none">
      {/* 1. Ultra-Clean Minimalist Header Toolbar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-4 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* Left: Brand Identity & Live Counter */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#796AEF] flex items-center justify-center text-white shadow-xs shadow-[#796AEF]/20 shrink-0">
            <FileQuestion className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                Question & Diagram Studio
              </h1>
              <span className="text-[10px] font-bold text-[#796AEF] bg-violet-50 border border-violet-200/80 px-2 py-0.5 rounded-full">
                {metrics.total + metrics.caseStudiesCount + metrics.mcqsTotal + metrics.sprintTotal + metrics.dayPlansTotal} Items Total
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              CBSE Class 10 Maths Standard · 5 Curated Bootcamp Domains
            </p>
          </div>
        </div>

        {/* Right: Cloud Sync & Data Hub + Primary Action */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          {/* Unified Cloud Sync & Data Tools Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDataMenuOpen(!isDataMenuOpen)}
              className={`flex items-center gap-2 h-9.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isDataMenuOpen
                  ? "bg-slate-100 border-slate-300 text-slate-900 shadow-inner"
                  : "bg-slate-50 hover:bg-slate-100 border-slate-200/80 text-slate-700"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  syncInfo.status === "error"
                    ? "bg-rose-500"
                    : isPublishing
                    ? "bg-amber-500 animate-ping"
                    : "bg-emerald-500"
                }`}
              />
              <Cloud className="w-3.5 h-3.5 text-slate-500" />
              <span>{isPublishing ? "Syncing..." : "Cloud & Data"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                  isDataMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu Popover */}
            {isDataMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsDataMenuOpen(false)}
                />
                <div className="absolute right-0 top-full mt-1.5 w-60 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-1.5 space-y-1 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-2.5 py-1.5 flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
                      Cloud Sync (Firestore)
                    </span>
                    <span
                      className={`text-[9.5px] font-bold px-1.5 py-0.2 rounded-full ${
                        syncInfo.status === "error"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {syncInfo.status === "error" ? "Offline" : "Live"}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={isPublishing}
                    onClick={() => {
                      setIsDataMenuOpen(false);
                      handlePublishToCloud();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-emerald-700 bg-emerald-50/70 hover:bg-emerald-100/80 transition-colors text-left cursor-pointer"
                  >
                    <CloudUpload className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Publish to Cloud (Push All)</span>
                  </button>

                  <button
                    type="button"
                    disabled={isPublishing}
                    onClick={() => {
                      setIsDataMenuOpen(false);
                      handlePullFromCloud();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors text-left cursor-pointer"
                  >
                    <CloudDownload className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>Pull Latest from Cloud</span>
                  </button>

                  <div className="px-2.5 py-1 text-[10px] font-black uppercase text-slate-400 tracking-wider pt-1 border-t border-slate-100">
                    Backup & Migration
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsDataMenuOpen(false);
                      handleExport();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors text-left cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>Export JSON Backup</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsDataMenuOpen(false);
                      setIsImportModalOpen(true);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#796AEF] bg-violet-50/60 hover:bg-violet-100/70 transition-colors text-left cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
                    <span>Import JSON File / Text</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsDataMenuOpen(false);
                      handleCopyJson();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors text-left cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>Copy JSON to Clipboard</span>
                  </button>

                  <div className="h-px bg-slate-100 my-1" />

                  <button
                    type="button"
                    onClick={() => {
                      setIsDataMenuOpen(false);
                      handleResetDefaults();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors text-left cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>Reset Active Category</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Primary Action Button */}
          <button
            type="button"
            onClick={() => {
              if (activeCategory === "case_studies") {
                setEditingCaseStudy(null);
                setIsCaseStudyFormOpen(true);
              } else if (activeCategory === "sec_a_mcqs") {
                setEditingSecAMcq(null);
                setIsSecAMcqFormOpen(true);
              } else if (activeCategory === "speed_sprint") {
                setEditingSprint(null);
                setIsSprintFormOpen(true);
              } else if (activeCategory === "proof_masterclass") {
                const plan = selectedDay !== "all" ? dayPlans.find((p) => p.day === selectedDay) || dayPlans[0] : dayPlans[0];
                setEditingDayPlan(plan);
                setIsMasterclassFormOpen(true);
              } else {
                setEditingQuestion(null);
                setIsFormOpen(true);
                onOpenCreateModal?.();
              }
            }}
            className="flex items-center gap-2 h-9.5 px-3.5 rounded-xl bg-gradient-to-r from-[#796AEF] to-[#5b4ec9] hover:from-[#6d5df0] hover:to-[#5042bd] text-white text-xs font-bold active:scale-95 transition-all cursor-pointer shadow-xs shadow-[#796AEF]/25 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>
              {activeCategory === "case_studies"
                ? "Add Case Study (4M)"
                : activeCategory === "sec_a_mcqs"
                ? "Add Section A MCQ (1M)"
                : activeCategory === "speed_sprint"
                ? "Add Speed Sprint Formula"
                : activeCategory === "proof_masterclass"
                ? "Edit Masterclass Proofs"
                : "Add Blueprint Question"}
            </span>
          </button>
        </div>
      </div>

      {/* 2. Ultra-Clean Segmented Category Switcher */}
      <div className="bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/90 flex items-center gap-1.5 shadow-2xs overflow-x-auto no-scrollbar scroll-smooth snap-x">
        <button
          type="button"
          onClick={() => {
            setActiveCategory("blueprints");
            setSelectedDay("all");
          }}
          title="30 Curated CBSE Blueprint Questions"
          className={`flex-1 min-w-[125px] min-h-[38px] py-2 px-3 rounded-xl text-xs font-bold transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#796AEF]/30 ${
            activeCategory === "blueprints"
              ? "bg-white text-slate-900 shadow-xs border border-slate-200/90 font-black"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/60 active:bg-white/80"
          }`}
        >
          <BookOpen className={`w-3.5 h-3.5 shrink-0 ${activeCategory === "blueprints" ? "text-[#796AEF]" : "text-slate-400"}`} />
          <span className="whitespace-nowrap">Blueprints</span>
          <span className={`inline-flex items-center justify-center h-5 px-2 rounded-full text-[10px] font-bold tracking-tight leading-none whitespace-nowrap shrink-0 ${
            activeCategory === "blueprints" ? "bg-violet-100 text-[#796AEF]" : "bg-slate-200/80 text-slate-600"
          }`}>
            {metrics.total}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveCategory("case_studies");
            setSelectedDay("all");
          }}
          title="Section E Case Studies (4 Marks)"
          className={`flex-1 min-w-[135px] min-h-[38px] py-2 px-3 rounded-xl text-xs font-bold transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/30 ${
            activeCategory === "case_studies"
              ? "bg-white text-slate-900 shadow-xs border border-slate-200/90 font-black"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/60 active:bg-white/80"
          }`}
        >
          <Layers className={`w-3.5 h-3.5 shrink-0 ${activeCategory === "case_studies" ? "text-amber-500" : "text-slate-400"}`} />
          <span className="whitespace-nowrap">Case Studies</span>
          <span className={`inline-flex items-center justify-center h-5 px-2 rounded-full text-[10px] font-bold tracking-tight leading-none whitespace-nowrap shrink-0 ${
            activeCategory === "case_studies" ? "bg-amber-100 text-amber-800" : "bg-slate-200/80 text-slate-600"
          }`}>
            {metrics.caseStudiesCount} Labs
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveCategory("sec_a_mcqs");
            setSelectedDay("all");
          }}
          title="Section A Objective Questions (1 Mark)"
          className={`flex-1 min-w-[155px] min-h-[38px] py-2 px-3 rounded-xl text-xs font-bold transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30 ${
            activeCategory === "sec_a_mcqs"
              ? "bg-white text-slate-900 shadow-xs border border-slate-200/90 font-black"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/60 active:bg-white/80"
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 shrink-0 ${activeCategory === "sec_a_mcqs" ? "text-emerald-600" : "text-slate-400"}`} />
          <span className="whitespace-nowrap">Section A MCQs</span>
          <span className={`inline-flex items-center justify-center h-5 px-2 rounded-full text-[10px] font-bold tracking-tight leading-none whitespace-nowrap shrink-0 ${
            activeCategory === "sec_a_mcqs" ? "bg-emerald-100 text-emerald-800" : "bg-slate-200/80 text-slate-600"
          }`}>
            {metrics.mcqsTotal} MCQs
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveCategory("speed_sprint");
            setSelectedDay("all");
          }}
          title="Speed Sprint Formula & Rapid Fire Quests"
          className={`flex-1 min-w-[145px] min-h-[38px] py-2 px-3 rounded-xl text-xs font-bold transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/30 ${
            activeCategory === "speed_sprint"
              ? "bg-white text-slate-900 shadow-xs border border-slate-200/90 font-black"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/60 active:bg-white/80"
          }`}
        >
          <Zap className={`w-3.5 h-3.5 shrink-0 ${activeCategory === "speed_sprint" ? "text-amber-500 fill-amber-500" : "text-slate-400"}`} />
          <span className="whitespace-nowrap">Speed Sprint</span>
          <span className={`inline-flex items-center justify-center h-5 px-2 rounded-full text-[10px] font-bold tracking-tight leading-none whitespace-nowrap shrink-0 ${
            activeCategory === "speed_sprint" ? "bg-amber-100 text-amber-800" : "bg-slate-200/80 text-slate-600"
          }`}>
            {metrics.sprintTotal} Quests
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveCategory("proof_masterclass");
            setSelectedDay("all");
          }}
          title="Proof Masterclass Forensic Curriculums"
          className={`flex-1 min-w-[160px] min-h-[38px] py-2 px-3 rounded-xl text-xs font-bold transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 ${
            activeCategory === "proof_masterclass"
              ? "bg-white text-slate-900 shadow-xs border border-slate-200/90 font-black"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/60 active:bg-white/80"
          }`}
        >
          <Award className={`w-3.5 h-3.5 shrink-0 ${activeCategory === "proof_masterclass" ? "text-blue-600" : "text-slate-400"}`} />
          <span className="whitespace-nowrap">Proof Masterclass</span>
          <span className={`inline-flex items-center justify-center h-5 px-2 rounded-full text-[10px] font-bold tracking-tight leading-none whitespace-nowrap shrink-0 ${
            activeCategory === "proof_masterclass" ? "bg-blue-100 text-blue-800" : "bg-slate-200/80 text-slate-600"
          }`}>
            {metrics.dayPlansTotal} Days
          </span>
        </button>
      </div>

      {/* 3. Sleek Compact 1-Line Metric Strip */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {activeCategory === "blueprints" && (
          <>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <BookOpen className="w-3.5 h-3.5 text-[#796AEF]" />
              <span className="text-slate-900 font-bold">{metrics.total}</span>
              <span className="text-slate-400">Total Blueprints</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <ImageIcon className="w-3.5 h-3.5 text-violet-600" />
              <span className="text-slate-900 font-bold">{metrics.withDiagrams}</span>
              <span className="text-slate-400">With Diagrams</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-slate-900 font-bold">{metrics.total - metrics.customCount}</span>
              <span className="text-slate-400">CBSE Guaranteed</span>
            </div>
            {metrics.customCount > 0 && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-50/70 border border-violet-200/70 rounded-xl text-xs font-medium text-[#796AEF] shadow-2xs shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-[#796AEF]" />
                <span className="font-bold">{metrics.customCount}</span>
                <span>Custom Added</span>
              </div>
            )}
          </>
        )}

        {activeCategory === "case_studies" && (
          <>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Layers className="w-3.5 h-3.5 text-amber-600" />
              <span className="text-slate-900 font-bold">{metrics.caseStudiesCount}</span>
              <span className="text-slate-400">Section E Labs (4M)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <ImageIcon className="w-3.5 h-3.5 text-violet-600" />
              <span className="text-slate-900 font-bold">{metrics.caseStudiesWithDiagrams}</span>
              <span className="text-slate-400">Visual Figures</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-slate-900 font-bold">{metrics.caseStudiesCount * 3}</span>
              <span className="text-slate-400">Sub-Questions</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Award className="w-3.5 h-3.5 text-amber-600" />
              <span className="text-slate-900 font-bold">{metrics.caseStudiesCount * 4}M</span>
              <span className="text-slate-400">Total Marks</span>
            </div>
          </>
        )}

        {activeCategory === "sec_a_mcqs" && (
          <>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-slate-900 font-bold">{metrics.mcqsTotal}</span>
              <span className="text-slate-400">Rapid MCQs (1M)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Layers className="w-3.5 h-3.5 text-violet-600" />
              <span className="text-slate-900 font-bold">{metrics.assertionReasonCount}</span>
              <span className="text-slate-400">Assertion-Reason (Q19/Q20)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
              <span className="text-slate-900 font-bold">{metrics.mcqsTotal}</span>
              <span className="text-slate-400">Exam Traps Tagged</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 font-bold">60s</span>
              <span className="text-slate-400">Target Pace/Q</span>
            </div>
          </>
        )}

        {activeCategory === "speed_sprint" && (
          <>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-slate-900 font-bold">{metrics.sprintTotal}</span>
              <span className="text-slate-400">Speed Formulas</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-slate-900 font-bold">10 Mins/Day</span>
              <span className="text-slate-400">Sprint Target</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-[#796AEF]" />
              <span className="text-slate-900 font-bold">{metrics.sprintTotal}</span>
              <span className="text-slate-400">Formula Anchors</span>
            </div>
          </>
        )}

        {activeCategory === "proof_masterclass" && (
          <>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Award className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-slate-900 font-bold">{metrics.dayPlansTotal}</span>
              <span className="text-slate-400">Curriculum Days</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-slate-900 font-bold">5 PYQs</span>
              <span className="text-slate-400">Forensic Proofs</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-600 shadow-2xs shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-slate-900 font-bold">70+ / 80</span>
              <span className="text-slate-400">Target Score</span>
            </div>
          </>
        )}
      </div>

      {/* 3. Ultra-Clean Search & Filter Control Bar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-3 sm:p-3.5 shadow-xs space-y-2.5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          {/* Search Input with inline clear */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, question statement, or CBSE year..."
              className="w-full h-9 pl-9 pr-8 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/20 focus:border-[#796AEF] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                title="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-all cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto sm:overflow-visible shrink-0">
            {/* Chapter Dropdown */}
            <div className="relative shrink-0">
              <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="h-9 pl-7.5 pr-7 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/20 focus:border-[#796AEF] cursor-pointer appearance-none transition-all"
              >
                <option value="all">All Chapters ({availableChapters.length})</option>
                {availableChapters.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Diagrams Only Toggle Chip */}
            <button
              type="button"
              onClick={() => setFilterDiagramOnly(!filterDiagramOnly)}
              className={`flex items-center gap-1.5 h-9 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                filterDiagramOnly
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs"
                  : "bg-slate-50 border-slate-200/80 text-slate-700 hover:bg-slate-100/70"
              }`}
            >
              <ImageIcon className={`w-3.5 h-3.5 ${filterDiagramOnly ? "text-white" : "text-[#796AEF]"}`} />
              <span>Diagrams</span>
              {filterDiagramOnly && (
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </button>

            {/* Reset Filters Shortcut */}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                title="Reset all active filters"
                className="flex items-center gap-1.5 h-9 px-2.5 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition-all cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-600" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Day Filter Segmented Pills Track */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-2 border-t border-slate-100">
          <span className="text-[10px] font-bold uppercase text-slate-400 mr-1 shrink-0 flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-400" /> Days:
          </span>
          <button
            type="button"
            onClick={() => setSelectedDay("all")}
            className={`h-7.5 px-2.5 rounded-lg text-xs font-semibold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
              selectedDay === "all"
                ? "bg-[#796AEF] text-white shadow-2xs font-bold"
                : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            <span>All Days</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                selectedDay === "all" ? "bg-white/20 text-white" : "bg-slate-200 text-slate-700"
              }`}
            >
              {activeCategory === "case_studies"
                ? metrics.caseStudiesCount
                : activeCategory === "sec_a_mcqs"
                ? metrics.mcqsTotal
                : activeCategory === "speed_sprint"
                ? metrics.sprintTotal
                : activeCategory === "proof_masterclass"
                ? metrics.dayPlansTotal
                : metrics.total}
            </span>
          </button>

          {[1, 2, 3, 4, 5].map((d) => {
            const dayCount =
              activeCategory === "case_studies"
                ? caseStudies.filter((c) => c.day === d).length
                : activeCategory === "sec_a_mcqs"
                ? secAMcqs.filter((m) => m.day === d).length
                : activeCategory === "speed_sprint"
                ? sprintQuestions.filter((s) => s.day === d).length
                : activeCategory === "proof_masterclass"
                ? dayPlans.filter((dp) => dp.day === d).length
                : metrics.byDay[d] || 0;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setSelectedDay(d)}
                className={`h-7.5 px-2.5 rounded-lg text-xs font-semibold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  selectedDay === d
                    ? "bg-[#796AEF] text-white shadow-2xs font-bold"
                    : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                <span>Day {d}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    selectedDay === d ? "bg-white/20 text-white" : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {dayCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Content Area Based on Active Category */}
      {activeCategory === "case_studies" ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-black text-slate-900">
              Showing {filteredCaseStudies.length} of {metrics.caseStudiesCount} Section E Case Studies
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-[11px] font-bold text-[#796AEF] hover:underline cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>

          {filteredCaseStudies.length === 0 ? (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center space-y-2">
              <BookOpen className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700">No matching case studies found</h3>
              <p className="text-xs text-slate-500">
                Try adjusting your search query or reset the filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredCaseStudies.map((cs) => {
                const hasDiagram = !!(cs.diagramSvg || cs.diagramUrl);
                const isSvg = !!cs.diagramSvg;

                return (
                  <div
                    key={cs.id}
                    className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-slate-300 transition-all space-y-3.5"
                  >
                    {/* 1. Top Row: Meta badges */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 rounded-lg">
                          Day {cs.day} · Section E Lab
                        </span>
                        <span className="text-[10px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-lg flex items-center gap-1">
                          <BookOpen className="w-3 h-3 text-slate-400" />
                          <span>{cs.chapter}</span>
                        </span>
                        <span className="text-[10px] font-medium text-slate-500 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-lg">
                          {cs.cbseSourceTag}
                        </span>
                        {cs.isCustom && (
                          <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200/80 px-2 py-0.5 rounded-lg">
                            Custom
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {hasDiagram ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-semibold bg-violet-50 text-[#796AEF] border border-violet-200/70">
                            <ImageIcon className="w-3 h-3 text-[#796AEF]" />
                            <span>{isSvg ? "Vector SVG" : "Image Figure"}</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-lg text-[10px] font-medium text-slate-400 bg-slate-50 border border-slate-200/60">
                            No Diagram
                          </span>
                        )}

                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">
                          4 Marks (1+1+2)
                        </span>
                      </div>
                    </div>

                    {/* 2. Title & Editorial Story Scenario */}
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                        <span>{cs.title}</span>
                      </h4>
                      <div className="mt-2.5 p-3.5 sm:p-4 bg-slate-50/70 rounded-xl border border-slate-200/60 text-xs sm:text-[13px] text-slate-800 leading-relaxed font-serif">
                        <MathSpan text={cs.contextStory} />
                      </div>
                    </div>

                    {/* 3. Diagram Viewer */}
                    {hasDiagram && (
                      <div className="bg-slate-50/60 border border-slate-200/80 rounded-xl p-3">
                        <BootcampDiagramViewer
                          svgMarkup={cs.diagramSvg}
                          imageUrl={cs.diagramUrl}
                          caption={cs.diagramCaption}
                          altText={cs.title}
                        />
                      </div>
                    )}

                    {/* 4. Sub-Questions Breakdown */}
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1">
                          <Layers className="w-3 h-3 text-slate-400" />
                          <span>Sub-Questions Breakdown ({cs.subQuestions?.length || 0} Parts):</span>
                        </span>
                        <span className="text-[10px] font-semibold text-[#796AEF] bg-violet-50 px-2 py-0.5 rounded-full border border-violet-200/60">
                          Part (iii) Internal Choice
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {cs.subQuestions?.map((sub, idx) => (
                          <div
                            key={idx}
                            className="bg-white border border-slate-200/80 rounded-xl p-3 text-xs space-y-1.5 shadow-2xs hover:border-[#796AEF]/40 transition-all"
                          >
                            <div className="flex items-center justify-between gap-1 flex-wrap">
                              <span className="text-[10px] font-bold text-[#796AEF] bg-violet-50 border border-violet-100 px-2 py-0.5 rounded">
                                {sub.partLabel} · {sub.marks} Mark{sub.marks > 1 ? "s" : ""}
                              </span>
                              <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded">
                                Ans: {sub.modelAnswer}
                              </span>
                            </div>
                            <p className="text-[11.5px] text-slate-700 leading-relaxed">
                              <MathSpan text={sub.statement} />
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 5. Examiner Evaluation Tips */}
                    {cs.examinerTips && cs.examinerTips.length > 0 && (
                      <div className="p-3 bg-amber-50/50 border border-amber-200/60 rounded-xl text-xs flex items-start gap-2.5 text-amber-950">
                        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold uppercase text-amber-800 tracking-wider block">
                            CBSE Section E Evaluation Pro-Tips:
                          </span>
                          <span className="text-[11.5px] font-medium leading-relaxed block mt-0.5 text-slate-700">
                            {cs.examinerTips[0]}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* 6. Footer Action Bar */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-medium">
                        <span className="text-slate-500 font-bold">Standard:</span>
                        <span className="text-slate-700 font-semibold">CBSE Class 10 Section E (4 Marks)</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setPreviewCaseStudy(cs)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-violet-100 hover:text-[#796AEF] text-slate-700 text-xs font-semibold active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                          title="Preview in Mobile Simulator"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#796AEF]" />
                          <span>Preview</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setEditingCaseStudy(cs);
                            setIsCaseStudyFormOpen(true);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                          title="Edit Case Study"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteCaseStudy(cs.id, cs.title)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-400 active:scale-95 transition-all cursor-pointer"
                          title="Delete Case Study"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : activeCategory === "blueprints" ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-black text-slate-900">
              Showing {filteredQuestions.length} of {metrics.total} Questions
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-[11px] font-bold text-[#796AEF] hover:underline cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center space-y-2">
              <FileQuestion className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700">No matching questions found</h3>
              <p className="text-xs text-slate-500">
                Try adjusting your search query or reset the filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5">
              {filteredQuestions.map((q) => {
                const hasDiagram = !!(q.hasDiagram || q.diagramSvg || q.diagramUrl);
                const isSvg = !!q.diagramSvg;
                const isUrl = !q.diagramSvg && !!q.diagramUrl;
                const isRubricExpanded = !!expandedRubrics[q.id];
                const isInsightExpanded = !!expandedInsights[q.id];

                return (
                  <div
                    key={q.id}
                    className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-slate-300 transition-all space-y-3"
                  >
                    {/* 1. Top Meta Row */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-bold text-[#796AEF] bg-violet-50/80 border border-violet-200/70 px-2.5 py-0.5 rounded-lg">
                          Day {q.day} · Q{q.questionNumber}
                        </span>
                        <span className="text-[10px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-lg flex items-center gap-1">
                          <BookOpen className="w-3 h-3 text-slate-400" />
                          <span>{q.chapter}</span>
                        </span>
                        <span className="text-[10px] font-medium text-slate-500 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-lg">
                          {q.cbseYearTag}
                        </span>
                        {q.isCustom && (
                          <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200/80 px-2 py-0.5 rounded-lg">
                            Custom
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {hasDiagram ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-semibold bg-violet-50 text-[#796AEF] border border-violet-200/70">
                            <ImageIcon className="w-3 h-3 text-[#796AEF]" />
                            <span>{isSvg ? "Vector SVG" : "Image Figure"}</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-lg text-[10px] font-medium text-slate-400 bg-slate-50 border border-slate-200/60">
                            No Diagram
                          </span>
                        )}

                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">
                          +{q.marks} Marks
                        </span>
                      </div>
                    </div>

                    {/* 2. Topic & Math Statement */}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-snug flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF]" />
                        <span>{q.topic}</span>
                      </h4>
                      <div className="mt-2 p-3.5 bg-slate-50/70 rounded-xl border border-slate-200/60 text-xs sm:text-[13px] text-slate-800 leading-relaxed font-serif">
                        <MathSpan text={q.statement} />
                      </div>
                    </div>

                    {/* 3. Diagram Visual Thumbnail & Quick Inspector Strip */}
                    {hasDiagram && (
                      <div className="bg-slate-50/60 border border-slate-200/80 rounded-xl p-2.5 sm:p-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-lg bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center overflow-hidden shrink-0 p-1">
                            {isSvg && q.diagramSvg ? (
                              <div
                                className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                                dangerouslySetInnerHTML={{ __html: q.diagramSvg }}
                              />
                            ) : isUrl && q.diagramUrl ? (
                              <img
                                src={q.diagramUrl}
                                alt="thumb"
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <ImageIcon className="w-5 h-5 text-slate-300" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                              Board Standard Visual
                            </span>
                            <span className="text-xs text-slate-700 font-semibold truncate block">
                              {q.diagramCaption || "Class 10 CBSE Visual Geometry Figure"}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPreviewItem(q)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#796AEF] hover:bg-violet-50 text-xs font-semibold text-[#796AEF] shadow-2xs active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect</span>
                        </button>
                      </div>
                    )}

                    {/* 4. Progressive Disclosure: Collapsible Examiner Traps & Socratic Guidance */}
                    {(q.examTrapAlert || q.cherryStepHint) && (
                      <div className="border border-slate-200/70 rounded-xl overflow-hidden bg-slate-50/40">
                        <button
                          type="button"
                          onClick={() => toggleInsight(q.id)}
                          className="w-full px-3 py-2 bg-slate-50/80 hover:bg-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                            <span>Examiner Traps & Socratic Guidance</span>
                          </span>
                          <span className="text-slate-400">
                            {isInsightExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </button>

                        {isInsightExpanded && (
                          <div className="p-3 bg-white space-y-2 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.examTrapAlert && (
                              <div className="p-2.5 bg-rose-50/50 border border-rose-200/60 rounded-lg text-xs">
                                <span className="text-[10px] font-bold text-rose-700 uppercase tracking-wider block">
                                  CBSE Examiner Trap
                                </span>
                                <p className="text-[11.5px] text-slate-700 mt-0.5 leading-relaxed">
                                  {q.examTrapAlert}
                                </p>
                              </div>
                            )}
                            {q.cherryStepHint && (
                              <div className="p-2.5 bg-violet-50/50 border border-violet-200/60 rounded-lg text-xs">
                                <span className="text-[10px] font-bold text-[#796AEF] uppercase tracking-wider block">
                                  Cherry Ma'am's Socratic Step
                                </span>
                                <p className="text-[11.5px] text-slate-700 mt-0.5 leading-relaxed">
                                  {q.cherryStepHint}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* 5. Collapsible CBSE Rubric Steps Accordion */}
                    {q.modelSolutionSteps && q.modelSolutionSteps.length > 0 && (
                      <div className="border border-slate-200/70 rounded-xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => toggleRubric(q.id)}
                          className="w-full px-3 py-2 bg-slate-50/80 hover:bg-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>CBSE Marking Rubric ({q.modelSolutionSteps?.length || 0} Steps)</span>
                            {q.correctAnswer && (
                              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200/60 ml-1">
                                Key: {q.correctAnswer}
                              </span>
                            )}
                          </span>
                          <span className="text-slate-400">
                            {isRubricExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </button>

                        {isRubricExpanded && (
                          <div className="p-3 bg-white space-y-2 border-t border-slate-200/70">
                            {(q.modelSolutionSteps || []).map((step, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                                <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-700 font-bold flex items-center justify-center shrink-0 text-[10.5px]">
                                  {idx + 1}
                                </span>
                                <span className="flex-1 mt-0.5 leading-snug">
                                  <MathSpan text={step} />
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* 6. Footer Action Bar */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-medium">
                        <span className="text-slate-500 font-bold">Weightage:</span>
                        <span className="text-slate-700 font-semibold">{q.marks} Marks Standard</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            if (onPreviewQuestion) onPreviewQuestion(q);
                            else setPreviewItem(q);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-violet-100 hover:text-[#796AEF] text-slate-700 text-xs font-semibold active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                          title="Preview in Mobile Simulator"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#796AEF]" />
                          <span>Preview</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setEditingQuestion(q);
                            setIsFormOpen(true);
                            onEditQuestion?.(q);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                          title="Edit question"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(q.id, q.statement)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-400 active:scale-95 transition-all cursor-pointer"
                          title="Delete question"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : activeCategory === "sec_a_mcqs" ? (
        /* Section A 20-MCQs & Assertion-Reasoning Studio */
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-black text-slate-900">
              Showing {filteredSecAMcqs.length} of {metrics.mcqsTotal} Section A Questions
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-[11px] font-bold text-[#796AEF] hover:underline cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>

          {filteredSecAMcqs.length === 0 ? (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center space-y-2">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700">No matching Section A questions found</h3>
              <p className="text-xs text-slate-500">
                Try adjusting your search query or reset the filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredSecAMcqs.map((mcq) => {
                const isAr = mcq.type === "assertion_reason";

                return (
                  <div
                    key={mcq.id}
                    className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-slate-300 transition-all space-y-3.5"
                  >
                    {/* 1. Top Row: Meta tags */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-lg">
                          Day {mcq.day} · Q{mcq.qNumber}
                        </span>
                        <span className="text-[10px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-lg flex items-center gap-1">
                          <BookOpen className="w-3 h-3 text-slate-400" />
                          <span>{mcq.chapter}</span>
                        </span>
                        <span
                          className={`text-[9.5px] font-semibold px-2 py-0.5 rounded-lg border flex items-center gap-1 ${
                            isAr
                              ? "bg-amber-50 text-amber-800 border-amber-200/70"
                              : "bg-indigo-50 text-indigo-700 border-indigo-200/70"
                          }`}
                        >
                          {isAr ? (
                            <>
                              <Layers className="w-2.5 h-2.5 text-amber-600" />
                              <span>Assertion-Reason (Q19/Q20)</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-2.5 h-2.5 text-indigo-600" />
                              <span>Section A Rapid MCQ</span>
                            </>
                          )}
                        </span>
                        {mcq.isCustom && (
                          <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200/80 px-2 py-0.5 rounded-lg">
                            Custom
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-medium text-slate-600 bg-slate-100/90 border border-slate-200/60 px-2 py-0.5 rounded-lg flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{mcq.timeTargetSeconds}s pace</span>
                        </span>
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">
                          1 Mark
                        </span>
                      </div>
                    </div>

                    {/* 2. Question Statement */}
                    <div>
                      <div className="p-3.5 bg-slate-50/70 rounded-xl border border-slate-200/60 text-xs sm:text-[13px] font-medium text-slate-900 leading-relaxed font-serif">
                        <MathSpan text={mcq.questionText} />
                      </div>

                      {/* Assertion & Reason Callout Boxes if AR */}
                      {isAr && (
                        <div className="mt-2.5 space-y-2 bg-amber-50/30 border border-amber-200/60 rounded-xl p-3 text-xs text-slate-900 leading-relaxed">
                          {mcq.assertionText && (
                            <div className="p-2.5 bg-white rounded-lg border border-amber-200/70 shadow-2xs font-medium text-slate-900">
                              <span className="text-amber-800 font-bold mr-1.5">Assertion (A):</span>
                              <MathSpan text={mcq.assertionText.replace(/^Assertion \(A\):\s*/i, "")} />
                            </div>
                          )}
                          {mcq.reasonText && (
                            <div className="p-2.5 bg-white rounded-lg border border-amber-200/70 shadow-2xs font-medium text-slate-900">
                              <span className="text-amber-800 font-bold mr-1.5">Reason (R):</span>
                              <MathSpan text={mcq.reasonText.replace(/^Reason \(R\):\s*/i, "")} />
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* 3. 4 Options Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                      {(mcq.options || []).map((opt) => {
                        const isCorrect = mcq.correctOption === opt.label;
                        return (
                          <div
                            key={opt.label}
                            className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs transition-all ${
                              isCorrect
                                ? "bg-emerald-50/90 border-emerald-300 ring-2 ring-emerald-500/20 text-emerald-950 font-bold shadow-2xs"
                                : "bg-slate-50/70 border-slate-200/70 text-slate-700 hover:bg-slate-100/60"
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                                isCorrect
                                  ? "bg-emerald-600 text-white shadow-xs"
                                  : "bg-slate-200 text-slate-700"
                              }`}
                            >
                              {opt.label}
                            </span>
                            <span className="flex-1 mt-0.5 leading-snug">
                              <MathSpan text={opt.text} />
                            </span>
                            {isCorrect && (
                              <span className="text-[9.5px] font-bold uppercase text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded-md shrink-0 flex items-center gap-1">
                                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-700" />
                                <span>Official Key</span>
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* 4. Silly Trap Warning */}
                    {mcq.sillyTrapWarning && (
                      <div className="p-3 bg-rose-50/50 border border-rose-200/60 rounded-xl text-xs flex items-start gap-2.5 text-rose-950">
                        <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 block">
                            CBSE Silly Trap Warning:
                          </span>
                          <span className="text-[11.5px] font-medium leading-relaxed block mt-0.5 text-slate-700">
                            <MathSpan text={mcq.sillyTrapWarning} />
                          </span>
                        </div>
                      </div>
                    )}

                    {/* 5. Explanation */}
                    {mcq.explanation && (
                      <div className="p-3 bg-violet-50/40 border border-violet-100 rounded-xl text-xs flex items-start gap-2.5 text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-[#796AEF] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#796AEF] block">
                            Model Mathematical Explanation:
                          </span>
                          <span className="text-[11.5px] font-serif leading-relaxed block mt-0.5 text-slate-700">
                            <MathSpan text={mcq.explanation} />
                          </span>
                        </div>
                      </div>
                    )}

                    {/* 6. Bottom Action Bar */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-500 text-[11px] font-medium">
                        <span>Official Key:</span>
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60 font-bold">
                          Option ({mcq.correctOption})
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setPreviewSecAMcq(mcq)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-violet-100 hover:text-[#796AEF] text-slate-700 text-xs font-semibold active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                          title="Preview in Mobile Simulator"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#796AEF]" />
                          <span>Preview</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setEditingSecAMcq(mcq);
                            setIsSecAMcqFormOpen(true);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                          title="Edit Question"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteSecAMcq(mcq.id, mcq.questionText)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-400 active:scale-95 transition-all cursor-pointer"
                          title="Delete Question"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : activeCategory === "speed_sprint" ? (
        /* Speed Sprint Formula Questions Studio */
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-black text-slate-900">
              Showing {filteredSprintQuestions.length} of {metrics.sprintTotal} Formula Sprint Questions
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-[11px] font-bold text-[#796AEF] hover:underline cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>

          {filteredSprintQuestions.length === 0 ? (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center space-y-2">
              <Zap className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700">No matching sprint questions found</h3>
              <p className="text-xs text-slate-500">
                Try adjusting your search query or reset the filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredSprintQuestions.map((sq) => {
                return (
                  <div
                    key={sq.id}
                    className="bg-white border-l-4 border-l-emerald-500 border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all space-y-3.5"
                  >
                    {/* Top Row: Meta badges */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-lg flex items-center gap-1">
                          <Zap className="w-3 h-3 text-emerald-600 fill-emerald-600" />
                          <span>Day {sq.day} · Q{sq.questionNumber}</span>
                        </span>
                        <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>60s Sprint</span>
                        </span>
                        {sq.isCustom && (
                          <span className="text-[9.5px] font-black uppercase px-2 py-0.5 rounded-md border bg-violet-50 text-violet-700 border-violet-200">
                            Custom Formula
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] font-bold text-slate-400">
                        ID: {sq.id}
                      </div>
                    </div>

                    {/* Formula Question Prompt */}
                    <div className="text-sm font-bold text-slate-900 leading-relaxed">
                      <MathSpan text={sq.prompt} />
                    </div>

                    {/* 4 Options Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {(sq.options || []).map((opt) => {
                        const isCorrect = opt.label === sq.correctLabel;
                        return (
                          <div
                            key={opt.label}
                            className={`p-3 rounded-xl border text-xs flex items-center justify-between gap-2 transition-all ${
                              isCorrect
                                ? "border-emerald-300 bg-emerald-50/70 text-emerald-950 font-bold"
                                : "border-slate-200/80 bg-slate-50/60 text-slate-700"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 ${
                                  isCorrect
                                    ? "bg-emerald-600 text-white"
                                    : "bg-slate-200 text-slate-600"
                                }`}
                              >
                                {opt.label}
                              </span>
                              <MathSpan text={opt.text} />
                            </div>
                            {isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Formula Note (Anchor) */}
                    {sq.formulaNote && (
                      <div className="bg-violet-50/60 border border-violet-100 rounded-xl p-3 text-xs text-violet-900 flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-[#796AEF] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#796AEF]">Formula Anchor: </span>
                          <MathSpan text={sq.formulaNote} />
                        </div>
                      </div>
                    )}

                    {/* Explanation */}
                    {sq.explanation && (
                      <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs text-slate-600 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-slate-800">Explanation: </span>
                          <MathSpan text={sq.explanation} />
                        </div>
                      </div>
                    )}

                    {/* Bottom Action Bar */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-500 text-[11px] font-bold">
                        <span>Official Key:</span>
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60 font-black">
                          Option ({sq.correctLabel})
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingSprint(sq);
                            setIsSprintFormOpen(true);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                          title="Edit Sprint Question"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteSprint(sq.id, sq.prompt)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-400 active:scale-95 transition-all cursor-pointer"
                          title="Delete Sprint Question"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Proof Masterclass (Day Forensic Plans) Studio */
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-black text-slate-900">
              Showing {filteredDayPlans.length} of {metrics.dayPlansTotal} Day Forensic Masterclass Plans
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-[11px] font-bold text-[#796AEF] hover:underline cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>

          {filteredDayPlans.length === 0 ? (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center space-y-2">
              <Award className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700">No matching masterclass plans found</h3>
              <p className="text-xs text-slate-500">
                Try adjusting your search query or reset the filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredDayPlans.map((dp) => {
                return (
                  <div
                    key={dp.day}
                    className="bg-white border-l-4 border-l-indigo-600 border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xs hover:shadow-xs transition-all space-y-4"
                  >
                    {/* Top Row: Meta tags */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2.5 py-0.5 rounded-lg flex items-center gap-1">
                          <Award className="w-3 h-3 text-indigo-600" />
                          <span>Day {dp.day} Masterclass</span>
                        </span>
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Target: {dp.targetMarks} Marks</span>
                        </span>
                        <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{dp.durationMins} Mins Session</span>
                        </span>
                        {dp.isCustom && (
                          <span className="text-[9.5px] font-black uppercase px-2 py-0.5 rounded-md border bg-violet-50 text-violet-700 border-violet-200">
                            Custom Curriculum
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] font-bold text-slate-400">
                        {dp.chapters?.join(" · ")}
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="text-base font-black text-slate-900 tracking-tight">
                        {dp.title}
                      </h3>
                      <p className="text-xs text-slate-600 font-medium mt-0.5">
                        {dp.subtitle}
                      </p>
                    </div>

                    {/* Forensic Proof Blueprint Box */}
                    <div className="bg-gradient-to-r from-indigo-50/70 via-purple-50/50 to-white border border-indigo-200/80 rounded-2xl p-4 space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-black text-indigo-900">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        <span>CBSE 10-Year Forensic Proof Blueprint:</span>
                      </div>
                      <div className="text-sm font-black text-slate-900">
                        {dp.pyqProofTitle}
                      </div>

                      {/* PYQ Evidence items */}
                      {dp.pyqProofEvidence && dp.pyqProofEvidence.length > 0 && (
                        <div className="space-y-2 pt-1">
                          <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                            Forensic Board Exam Evidence ({dp.pyqProofEvidence.length} Instances):
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {(dp.pyqProofEvidence || []).map((ev, idx) => (
                              <div
                                key={idx}
                                className="bg-white/80 border border-slate-200/80 rounded-xl p-2.5 text-xs space-y-1"
                              >
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-black text-[#796AEF] bg-violet-50 px-2 py-0.5 rounded">
                                    {ev.year}
                                  </span>
                                  {ev.marksWeightage && (
                                    <span className="font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]">
                                      {ev.marksWeightage}M
                                    </span>
                                  )}
                                </div>
                                <div className="text-slate-800 font-semibold line-clamp-2">
                                  <MathSpan text={ev.questionExcerpt} />
                                </div>
                                <div className="text-[10px] text-slate-500 font-medium italic">
                                  Pattern: {ev.blueprintPattern}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Concept Key Points */}
                    {dp.conceptKeyPoints && dp.conceptKeyPoints.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                          Curated Key Concepts:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(dp.conceptKeyPoints || []).map((concept, cIdx) => (
                            <span
                              key={cIdx}
                              className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200/60"
                            >
                              {concept}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bottom Action Bar */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                      <div className="text-[11px] text-slate-500 font-semibold">
                        Day Plan: {dp.questionsCount || 6} Blueprint Questions
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingDayPlan(dp);
                            setIsMasterclassFormOpen(true);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 border border-indigo-200/60"
                          title="Edit Masterclass Plan"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-indigo-600" />
                          <span>Edit Day Plan & Proofs</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 5. Multi-Format Realistic Student Mobile Viewport Simulator Modal */}
      <AdminMobileQuestionPreviewModal
        isOpen={!!previewItem || !!previewCaseStudy || !!previewSecAMcq}
        question={previewItem}
        caseStudy={previewCaseStudy}
        mcq={previewSecAMcq}
        onClose={() => {
          setPreviewItem(null);
          setPreviewCaseStudy(null);
          setPreviewSecAMcq(null);
        }}
        onEdit={(q) => {
          setEditingQuestion(q);
          setIsFormOpen(true);
        }}
        onEditCaseStudy={(cs) => {
          setEditingCaseStudy(cs);
          setIsCaseStudyFormOpen(true);
        }}
        onEditSecAMcq={(m) => {
          setEditingSecAMcq(m);
          setIsSecAMcqFormOpen(true);
        }}
      />

      {/* 6. Question Form Modal (Create / Edit with Diagram Manager) */}
      <AdminQuestionFormModal
        isOpen={isFormOpen}
        question={editingQuestion}
        onClose={() => setIsFormOpen(false)}
        onSaveSuccess={(saved) => {
          setQuestions(getAdminQuestions());
          onToast?.(`Question "${saved.topic}" saved successfully`, "success");
        }}
      />

      {/* 7. Case Study Form Modal (Section E 4M) */}
      <AdminCaseStudyFormModal
        isOpen={isCaseStudyFormOpen}
        caseStudy={editingCaseStudy}
        onClose={() => setIsCaseStudyFormOpen(false)}
        onSaveSuccess={(saved) => {
          setCaseStudies(getAdminCaseStudies());
          onToast?.(`Case Study "${saved.title}" saved successfully`, "success");
        }}
      />

      {/* 8. Section A MCQ Form Modal (1 Mark each) */}
      <AdminSecAMcqFormModal
        isOpen={isSecAMcqFormOpen}
        mcq={editingSecAMcq}
        onClose={() => setIsSecAMcqFormOpen(false)}
        onSaveSuccess={(saved) => {
          setSecAMcqs(getAdminSecAMcqs());
          onToast?.(`Section A Q${saved.qNumber} saved successfully`, "success");
        }}
      />

      {/* 9. Speed Sprint Question Form Modal */}
      <AdminSprintQuestionFormModal
        isOpen={isSprintFormOpen}
        sprint={editingSprint}
        onClose={() => setIsSprintFormOpen(false)}
        onSaveSuccess={(saved) => {
          setSprintQuestions(getAdminSprintQuestions());
          onToast?.(`Speed Sprint Q${saved.questionNumber} saved successfully`, "success");
        }}
      />

      {/* 10. Proof Masterclass Day Plan Form Modal */}
      <AdminMasterclassFormModal
        isOpen={isMasterclassFormOpen}
        dayPlan={editingDayPlan}
        onClose={() => setIsMasterclassFormOpen(false)}
        onSaveSuccess={(saved) => {
          setDayPlans(getAdminDayPlans());
          onToast?.(`Day ${saved.day} Masterclass Plan saved successfully`, "success");
        }}
      />

      {/* 11. JSON Import Modal */}
      <AdminQuestionImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportSuccess={(totalCount) => {
          setQuestions(getAdminQuestions());
          setCaseStudies(getAdminCaseStudies());
          setSecAMcqs(getAdminSecAMcqs());
          setSprintQuestions(getAdminSprintQuestions());
          setDayPlans(getAdminDayPlans());
          onToast?.(`Question bank updated! Total: ${totalCount} items`, "success");
        }}
      />
    </div>
  );
};
