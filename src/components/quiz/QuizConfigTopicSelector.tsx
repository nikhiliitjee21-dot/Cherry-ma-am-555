/**
 * QuizConfigTopicSelector.tsx
 * Professional, expandable topic accordion list with formula preview & bulk action filters
 * Strict < 160 LOC, 100% modular.
 */
import React, { useState } from "react";
import { ListChecks, CheckCircle2, FileText, Sparkles, Layers, UploadCloud } from "lucide-react";
import { ExtractedTopicItem } from "./quizTypes";
import { QuizTopicAccordionItem } from "./QuizTopicAccordionItem";
import { QuizTopicSourceToggle, QuizTopicSource } from "./QuizTopicSourceToggle";
import { QuizChapterUploadBox } from "./QuizChapterUploadBox";
import { UploadQuizChapterResult } from "../../services/quizDocumentService";

interface QuizConfigTopicSelectorProps {
  extractedTopics: ExtractedTopicItem[];
  selectedTopicIndices: number[];
  handleToggleTopic: (idx: number) => void;
  handleSelectAllTopics: () => void;
  handleSelectDiscussedOnly: () => void;
  handleSelectActiveTopicOnly: () => void;
  selectedSubject?: string;
  topicSource?: QuizTopicSource;
  onSourceChange?: (source: QuizTopicSource) => void;
  onChapterUploaded?: (result: UploadQuizChapterResult) => void;
  uploadedChapterName?: string | null;
  onClearUploadedChapter?: () => void;
  sessionId?: string | null;
  onToast?: (text: string, type: "success" | "info" | "error") => void;
}

export const QuizConfigTopicSelector: React.FC<QuizConfigTopicSelectorProps> = ({
  extractedTopics,
  selectedTopicIndices,
  handleToggleTopic,
  handleSelectAllTopics,
  handleSelectDiscussedOnly,
  handleSelectActiveTopicOnly,
  selectedSubject,
  topicSource = "syllabus",
  onSourceChange,
  onChapterUploaded,
  uploadedChapterName,
  onClearUploadedChapter,
  sessionId,
  onToast,
}) => {
  const [expandedIndices, setExpandedIndices] = useState<number[]>([]);

  const handleToggleExpand = (idx: number) => {
    setExpandedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const hasNotesTopics = extractedTopics.some((t) => t.hasBoardNotes);
  const isAllSelected =
    extractedTopics.length > 0 && selectedTopicIndices.length === extractedTopics.length;

  return (
    <div className="bg-white p-3.5 sm:p-4 border border-slate-200/80 rounded-2xl shadow-2xs space-y-3 text-left select-none">
      {/* 1. Step 2 Header & Subject Context Badge */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-1.5">
            <ListChecks className="w-4 h-4 text-[#796AEF] shrink-0" />
            <h5 className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight truncate">
              Step 2 of 3 · Select Topics
            </h5>
          </div>
          <p className="text-[11px] text-slate-500 font-medium truncate">
            {topicSource === "upload"
              ? "Upload chapter notes or pick extracted topics for quiz:"
              : "Pick syllabus topics or formulas to test in this drill:"}
          </p>
        </div>

        {selectedSubject && (
          <div className="px-2.5 py-1 rounded-xl bg-indigo-50 border border-indigo-100/80 text-[#796AEF] text-[11px] font-bold shrink-0">
            {selectedSubject}
          </div>
        )}
      </div>

      {/* 2. Source Segmented Switcher (Syllabus vs Uploaded Chapter) */}
      {onSourceChange && (
        <QuizTopicSourceToggle
          topicSource={topicSource}
          onSourceChange={onSourceChange}
          hasCustomUpload={Boolean(uploadedChapterName)}
        />
      )}

      {/* 3. Upload Chapter Box (Shown when upload source is active) */}
      {topicSource === "upload" && onChapterUploaded && onClearUploadedChapter && onToast && (
        <QuizChapterUploadBox
          onChapterUploaded={onChapterUploaded}
          uploadedChapterName={uploadedChapterName || null}
          uploadedTopicCount={extractedTopics.length}
          onClearUploadedChapter={onClearUploadedChapter}
          sessionId={sessionId}
          onToast={onToast}
        />
      )}

      {/* 2. Quick Action Filter Bar (Shown only when topics exist) */}
      {extractedTopics.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={handleSelectAllTopics}
            className={`min-h-[32px] px-2.5 py-1 text-[11px] font-bold rounded-xl border transition-all cursor-pointer active:scale-95 ${
              isAllSelected
                ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs"
                : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
            }`}
          >
            {isAllSelected ? "Deselect All" : `Select All (${extractedTopics.length})`}
          </button>

          {topicSource === "syllabus" && hasNotesTopics && (
            <button
              type="button"
              onClick={handleSelectDiscussedOnly}
              className="min-h-[32px] px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1 active:scale-95"
            >
              <FileText className="w-3 h-3 text-emerald-600" />
              <span>Chalk Notes Only</span>
            </button>
          )}

          {topicSource === "syllabus" && (
            <button
              type="button"
              onClick={handleSelectActiveTopicOnly}
              className="min-h-[32px] px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-bold rounded-xl transition-all cursor-pointer active:scale-95"
            >
              Live Topic Only
            </button>
          )}
        </div>
      )}

      {/* 3. Accordion Topics List */}
      {topicSource === "syllabus" ? (
        <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar pr-0.5">
          {extractedTopics.length === 0 ? (
            <div className="py-6 text-center text-slate-400 text-xs font-medium space-y-1">
              <Layers className="w-6 h-6 mx-auto text-slate-300" />
              <p>No classroom topics detected in this session yet.</p>
            </div>
          ) : (
            extractedTopics.map((topic) => (
              <QuizTopicAccordionItem
                key={topic.index}
                topic={topic}
                isSelected={selectedTopicIndices.includes(topic.index)}
                onToggleSelect={() => handleToggleTopic(topic.index)}
                isExpanded={expandedIndices.includes(topic.index)}
                onToggleExpand={() => handleToggleExpand(topic.index)}
              />
            ))
          )}
        </div>
      ) : (
        /* Upload Source: Show topics only once chapter is uploaded and parsed */
        extractedTopics.length > 0 && (
          <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar pr-0.5 animate-fade-in">
            {extractedTopics.map((topic) => (
              <QuizTopicAccordionItem
                key={topic.index}
                topic={topic}
                isSelected={selectedTopicIndices.includes(topic.index)}
                onToggleSelect={() => handleToggleTopic(topic.index)}
                isExpanded={expandedIndices.includes(topic.index)}
                onToggleExpand={() => handleToggleExpand(topic.index)}
              />
            ))}
          </div>
        )
      )}

      {/* 4. Selection Feedback & Guide Banner (Shown when topics exist) */}
      {extractedTopics.length > 0 && (
        <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[11px] font-mono">
          <div className="flex items-center gap-1.5 text-slate-600">
            <Layers className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>Active Selection:</span>
          </div>
          <span
            className={`font-bold px-2 py-0.5 rounded-lg ${
              selectedTopicIndices.length > 0
                ? "bg-indigo-50 text-[#796AEF] border border-indigo-100"
                : "bg-rose-50 text-rose-600 border border-rose-100"
            }`}
          >
            {selectedTopicIndices.length === 0
              ? "Select at least 1 topic"
              : `${selectedTopicIndices.length} of ${extractedTopics.length} Selected`}
          </span>
        </div>
      )}
    </div>
  );
};

export default QuizConfigTopicSelector;
