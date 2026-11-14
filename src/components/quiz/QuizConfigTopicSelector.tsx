/**
 * QuizConfigTopicSelector.tsx
 * Goal-Oriented topic configuration with 3 Action Modes:
 * 1. Quick Chapter Drill with Universal Chapter Chips & Suggestions
 * 2. Scan Notes / School Paper Upload
 * 3. Sync from Study Plan
 * Mobile-first, responsive, and fully modular.
 */
import React, { useState } from "react";
import {
  ListChecks,
  FileText,
  Layers,
  Plus,
  X,
  Target,
  Sparkles,
  CheckCircle2,
  Calendar,
  Lightbulb
} from "lucide-react";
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
  customTopicChips?: string[];
  onAddCustomTopic?: (topic: string) => void;
  onRemoveCustomTopic?: (topic: string) => void;
  subjectSuggestions?: string[];
  plannerTasksCount?: number;
  activeDayPlan?: any;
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
  customTopicChips = [],
  onAddCustomTopic,
  onRemoveCustomTopic,
  subjectSuggestions = [],
  plannerTasksCount = 0,
  activeDayPlan,
}) => {
  const [expandedIndices, setExpandedIndices] = useState<number[]>([]);
  const [customInputText, setCustomInputText] = useState("");

  const handleToggleExpand = (idx: number) => {
    setExpandedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleAddChipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInputText.trim() || !onAddCustomTopic) return;
    onAddCustomTopic(customInputText.trim());
    setCustomInputText("");
  };

  const hasNotesTopics = extractedTopics.some((t) => t.hasBoardNotes);
  const isAllSelected =
    extractedTopics.length > 0 && selectedTopicIndices.length === extractedTopics.length;

  return (
    <div className="bg-white p-3.5 sm:p-4 border border-slate-200/80 rounded-2xl shadow-xs space-y-3.5 text-left select-none">
      {/* 1. Step 2 Header & Subject Context Badge */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-1.5">
            <ListChecks className="w-4 h-4 text-[#796AEF] shrink-0" />
            <h5 className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight truncate">
              Step 2 of 3 · Select Topics & Goal
            </h5>
          </div>
          <p className="text-[11px] text-slate-500 font-medium truncate">
            {topicSource === "planner"
              ? "Testing today's personalized study plan tasks:"
              : topicSource === "upload"
              ? "Upload notes/exam paper for targeted testing:"
              : "Pick syllabus chapters or add custom topic chips:"}
          </p>
        </div>

        {selectedSubject && (
          <div className="px-2.5 py-1 rounded-xl bg-indigo-50 border border-indigo-100/80 text-[#796AEF] text-[11px] font-bold shrink-0">
            {selectedSubject}
          </div>
        )}
      </div>

      {/* 2. Goal-Oriented Action Cards Toggle */}
      {onSourceChange && (
        <QuizTopicSourceToggle
          topicSource={topicSource}
          onSourceChange={onSourceChange}
          hasCustomUpload={Boolean(uploadedChapterName)}
          plannerTaskCount={plannerTasksCount}
        />
      )}

      {/* 3. Strategy Guidance Banner */}
      <div className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-200/60 text-[11px] text-slate-600 flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          {topicSource === "planner" && (
            <p>
              <strong>Study Plan Mode:</strong> Aapke active weekly schedule se aaj ke target concepts auto-load kiye gaye hain. Test dekar progress track karein.
            </p>
          )}
          {topicSource === "upload" && (
            <p>
              <strong>Exam Paper / Notes Mode:</strong> PDF ya photos scan karke school test questions ko auto-convert karein 7-layer diagnostic quiz me.
            </p>
          )}
          {topicSource === "syllabus" && (
            <p>
              <strong>Quick Drill Mode:</strong> Standard syllabus chapters select karein ya niche chip me chapter ka naam type karke instant test banayein.
            </p>
          )}
        </div>
      </div>

      {/* 4. MODE SPECIFIC VIEWS */}

      {/* A. PLANNER MODE */}
      {topicSource === "planner" && (
        <div className="space-y-2.5 animate-fade-in">
          {activeDayPlan && (
            <div className="p-3 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50/70 border border-amber-200/80 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                  {activeDayPlan.icon || "🎯"}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {activeDayPlan.day}: {activeDayPlan.title}
                  </div>
                  <div className="text-[10px] text-slate-600 truncate">
                    Focus: {activeDayPlan.focus}
                  </div>
                </div>
              </div>
              <div className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold shrink-0">
                {extractedTopics.length} Tasks
              </div>
            </div>
          )}

          {/* Quick Bulk Selection for Planner */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={handleSelectAllTopics}
              className={`min-h-[30px] px-2.5 py-1 text-[11px] font-bold rounded-xl border transition-all cursor-pointer ${
                isAllSelected
                  ? "bg-[#796AEF] text-white border-[#796AEF]"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {isAllSelected ? "Deselect All" : `Select All Tasks (${extractedTopics.length})`}
            </button>
          </div>

          {/* Planner Tasks List */}
          <div className="space-y-1.5 max-h-72 overflow-y-auto no-scrollbar pr-0.5">
            {extractedTopics.map((topic) => {
              const isSelected = selectedTopicIndices.includes(topic.index);
              return (
                <div
                  key={topic.index}
                  onClick={() => handleToggleTopic(topic.index)}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 active:scale-[0.99] ${
                    isSelected
                      ? "bg-indigo-50/70 border-[#796AEF]/60 text-slate-900 ring-1 ring-[#796AEF]/30"
                      : "bg-white border-slate-200/80 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#796AEF] border-[#796AEF] text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </div>
                    <span className="text-xs font-medium truncate">{topic.title}</span>
                  </div>
                  {topic.badge && (
                    <span
                      className={`text-[9px] px-2 py-0.5 rounded-full font-bold shrink-0 ${
                        topic.isCompletedInPlan
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {topic.badge}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* B. UPLOAD MODE */}
      {topicSource === "upload" && onChapterUploaded && onClearUploadedChapter && onToast && (
        <div className="space-y-3 animate-fade-in">
          <QuizChapterUploadBox
            onChapterUploaded={onChapterUploaded}
            uploadedChapterName={uploadedChapterName || null}
            uploadedTopicCount={extractedTopics.length}
            onClearUploadedChapter={onClearUploadedChapter}
            sessionId={sessionId}
            onToast={onToast}
          />

          {extractedTopics.length > 0 && (
            <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar pr-0.5">
              <div className="flex items-center justify-between pb-1">
                <span className="text-xs font-bold text-slate-800">
                  Extracted from Document ({extractedTopics.length})
                </span>
                <button
                  type="button"
                  onClick={handleSelectAllTopics}
                  className="text-[11px] font-bold text-[#796AEF] hover:underline"
                >
                  {isAllSelected ? "Deselect All" : "Select All"}
                </button>
              </div>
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
          )}
        </div>
      )}

      {/* C. QUICK DRILL / SYLLABUS MODE */}
      {topicSource === "syllabus" && (
        <div className="space-y-3 animate-fade-in">
          {/* Universal Chapter Chips Adder */}
          {onAddCustomTopic && (
            <div className="space-y-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#796AEF]" />
                  <span>Custom Chapter / Topic Input:</span>
                </span>
                <span className="text-slate-400 font-normal">Type & press Add</span>
              </div>

              <form onSubmit={handleAddChipSubmit} className="flex gap-1.5">
                <input
                  type="text"
                  value={customInputText}
                  onChange={(e) => setCustomInputText(e.target.value)}
                  placeholder="e.g. Rotational Motion, Moment of Inertia..."
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#796AEF] shadow-2xs"
                />
                <button
                  type="submit"
                  disabled={!customInputText.trim()}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#796AEF] hover:bg-[#6858E0] disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95 shrink-0 shadow-2xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Chip</span>
                </button>
              </form>

              {/* Suggestions row */}
              {subjectSuggestions.length > 0 && (
                <div className="space-y-1 pt-1">
                  <div className="text-[10px] text-slate-500 font-medium">Quick suggestions:</div>
                  <div className="flex flex-wrap gap-1">
                    {subjectSuggestions.slice(0, 6).map((sug) => {
                      const isAdded = customTopicChips.includes(sug);
                      return (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => {
                            if (!isAdded && onAddCustomTopic) onAddCustomTopic(sug);
                          }}
                          disabled={isAdded}
                          className={`text-[10px] px-2 py-0.8 rounded-lg font-medium border transition-all cursor-pointer active:scale-95 ${
                            isAdded
                              ? "bg-indigo-50 border-indigo-200 text-[#796AEF] opacity-70 cursor-default"
                              : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
                          }`}
                        >
                          + {sug}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Added Custom Chips display */}
              {customTopicChips.length > 0 && onRemoveCustomTopic && (
                <div className="flex flex-wrap gap-1.5 pt-1.5 border-t border-slate-200/60">
                  {customTopicChips.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/30 text-[#796AEF] text-xs font-bold"
                    >
                      <span>{chip}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveCustomTopic(chip)}
                        className="hover:text-rose-600 cursor-pointer"
                        title="Remove chip"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Quick Action Filter Bar (Horizontal scrollable on mobile) */}
          {extractedTopics.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 pt-0.5 touch-pan-x">
              <button
                type="button"
                onClick={handleSelectAllTopics}
                className={`min-h-[34px] px-3 py-1 text-[11px] font-bold rounded-xl border transition-all cursor-pointer active:scale-95 shrink-0 ${
                  isAllSelected
                    ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                }`}
              >
                {isAllSelected ? "Deselect All" : `Select All (${extractedTopics.length})`}
              </button>

              {hasNotesTopics && (
                <button
                  type="button"
                  onClick={handleSelectDiscussedOnly}
                  className="min-h-[34px] px-3 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1 active:scale-95 shrink-0"
                >
                  <FileText className="w-3 h-3 text-emerald-600" />
                  <span>Chalk Notes Only</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleSelectActiveTopicOnly}
                className="min-h-[34px] px-3 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-bold rounded-xl transition-all cursor-pointer active:scale-95 shrink-0"
              >
                Live Topic Only
              </button>
            </div>
          )}

          {/* Accordion Topics List */}
          <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar pr-0.5">
            {extractedTopics.length === 0 ? (
              <div className="py-6 text-center text-slate-400 text-xs font-medium space-y-1">
                <Layers className="w-6 h-6 mx-auto text-slate-300" />
                <p>No syllabus topics found. Type a custom chapter above!</p>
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
        </div>
      )}

      {/* 5. Selection Feedback & Counter */}
      {extractedTopics.length > 0 && (
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] sm:text-xs font-mono">
          <div className="flex items-center gap-1.5 text-slate-600">
            <Layers className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>Active Selection:</span>
          </div>
          <span
            className={`font-bold px-2.5 py-1 rounded-xl ${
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
