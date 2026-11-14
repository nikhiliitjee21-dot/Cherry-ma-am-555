/**
 * SyllabusCoverageDashboard.tsx
 * Visual Syllabus Mastery & Coverage Matrix with 4 Interactive Buckets:
 * 1. 🟢 Mastered (Solid Accuracy & Retention)
 * 2. 🟡 Revision Due (Ebbinghaus Decay < 70%)
 * 3. 🔴 Active Blindspots (Recent Quiz Traps & Errors)
 * 4. ⚪ Untouched (New Curriculum Syllabus in Queue)
 */
import React, { useState } from "react";
import {
  Layers,
  Sparkles,
  Activity,
  CheckCircle2,
  Clock,
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Search,
  ExternalLink,
  Zap,
} from "lucide-react";
import {
  PlannerCoverageSummary,
  PlannerCoverageStatus,
  PlannerCoverageTopic,
} from "./plannerCoverageTypes";
import { dispatchStudyPlanLaunchQuiz } from "../../../services/events/studyPlanQuizEventBus";

interface SyllabusCoverageDashboardProps {
  coverageSummary: PlannerCoverageSummary;
  subject: string;
  isEnglish?: boolean;
  onDiscussWithCherry?: (topicDetails: {
    topic: string;
    subject?: string;
    question?: string;
    answer?: string;
    hint?: string;
  }) => void;
  onEnterClassroom?: () => void;
  onOpenSpeedSprint?: () => void;
  onLaunchQuiz?: (topic: string, trapTag?: string) => void;
}

export const SyllabusCoverageDashboard: React.FC<SyllabusCoverageDashboardProps> = ({
  coverageSummary,
  subject,
  isEnglish = false,
  onDiscussWithCherry,
  onEnterClassroom,
  onOpenSpeedSprint,
  onLaunchQuiz,
}) => {
  const [activeFilter, setActiveFilter] = useState<PlannerCoverageStatus | "all">("all");
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const {
    masteredCount,
    revisionDueCount,
    activeGapCount,
    untouchedCount,
    totalTopics,
    coveragePercent,
    masteryPercent,
    topicsByStatus,
    isRealTelemetry,
    totalQuestionsAnalyzed,
  } = coverageSummary;

  // Filtered topics list based on activeFilter and searchQuery
  const displayedTopics = React.useMemo(() => {
    let list: PlannerCoverageTopic[] = [];
    if (activeFilter === "all") {
      list = [
        ...topicsByStatus.active_gap,
        ...topicsByStatus.revision_due,
        ...topicsByStatus.mastered,
        ...topicsByStatus.untouched,
      ];
    } else {
      list = topicsByStatus[activeFilter] || [];
    }

    if (!searchQuery.trim()) return list;
    const query = searchQuery.toLowerCase().trim();
    return list.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.chapter.toLowerCase().includes(query) ||
        (t.trapTags && t.trapTags.some((tag) => tag.toLowerCase().includes(query)))
    );
  }, [activeFilter, topicsByStatus, searchQuery]);

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-3 sm:p-5 shadow-2xs space-y-3.5 text-left transition-all">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5 font-bold text-emerald-800">
              <Layers className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isEnglish ? "Syllabus Mastery Radar" : "पाठ्यक्रम कवरेज व दक्षता रडार"}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">{subject}</span>
            <span aria-hidden="true">·</span>
            <span>{totalTopics} {isEnglish ? "Topics" : "विषय"}</span>
          </div>

          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight font-sans">
            {isEnglish
              ? "Comprehensive Coverage & Learning Health Matrix"
              : "समग्र पाठ्यक्रम कवरेज व अधिगम स्वास्थ्य मैट्रिक्स"}
          </h3>
        </div>

        {/* Live Telemetry Pill */}
        <div className="shrink-0 self-start sm:self-auto">
          {isRealTelemetry ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <Activity className="w-3 h-3 text-emerald-600" />
              <span>
                {isEnglish
                  ? `Live Telemetry • ${totalQuestionsAnalyzed} Qs`
                  : `लाइव टेलीमेट्री • ${totalQuestionsAnalyzed} प्रश्न`}
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
              <Sparkles className="w-3 h-3 text-slate-400" />
              <span>{isEnglish ? "Curriculum Baseline" : "पाठ्यक्रम बेसलाइन"}</span>
            </span>
          )}
        </div>
      </div>

      {/* Progress Breakdown Bar */}
      <div className="bg-slate-50/80 rounded-2xl p-2.5 sm:p-3 border border-slate-200/60 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono flex-wrap gap-1">
          <span className="font-bold text-slate-700">
            {isEnglish ? "Syllabus Progress:" : "पाठ्यक्रम प्रगति:"}
          </span>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-emerald-700 font-extrabold">
              🟢 {masteryPercent}% {isEnglish ? "Mastered" : "पक्का"}
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-indigo-700 font-bold">
              📚 {coveragePercent}% {isEnglish ? "Covered" : "कवर"}
            </span>
          </div>
        </div>

        {/* Multi-segment stacked progress bar */}
        <div className="w-full h-2.5 bg-slate-200/80 rounded-full overflow-hidden flex shadow-2xs">
          <div
            className="h-full bg-emerald-500 transition-all"
            style={{ width: `${(masteredCount / Math.max(1, totalTopics)) * 100}%` }}
            title={`Mastered: ${masteredCount}`}
          />
          <div
            className="h-full bg-amber-400 transition-all"
            style={{ width: `${(revisionDueCount / Math.max(1, totalTopics)) * 100}%` }}
            title={`Revision Due: ${revisionDueCount}`}
          />
          <div
            className="h-full bg-rose-500 transition-all"
            style={{ width: `${(activeGapCount / Math.max(1, totalTopics)) * 100}%` }}
            title={`Active Gaps: ${activeGapCount}`}
          />
          <div
            className="h-full bg-slate-300 transition-all"
            style={{ width: `${(untouchedCount / Math.max(1, totalTopics)) * 100}%` }}
            title={`Untouched: ${untouchedCount}`}
          />
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-0.5 flex-wrap gap-2">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span>Mastered ({masteredCount})</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
            <span>Revision ({revisionDueCount})</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
            <span>Gaps ({activeGapCount})</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-slate-300 shrink-0" />
            <span>New ({untouchedCount})</span>
          </span>
        </div>
      </div>

      {/* 4 Interactive Bucket Cards Grid (Clean 2x2 on Mobile, 4-col on Desktop) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {/* Bucket 1: Mastered */}
        <button
          type="button"
          onClick={() => {
            setActiveFilter(activeFilter === "mastered" ? "all" : "mastered");
            setIsExpanded(true);
          }}
          className={`min-h-[86px] p-2.5 sm:p-3 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden active:scale-95 flex flex-col justify-between ${
            activeFilter === "mastered"
              ? "bg-emerald-50 border-emerald-400 shadow-xs ring-2 ring-emerald-300/40"
              : "bg-emerald-50/40 border-emerald-200/70 hover:bg-emerald-50/70 hover:border-emerald-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{isEnglish ? "Mastered" : "पक्की पकड़"}</span>
            </span>
            <span className="text-[10.5px] font-mono font-black text-emerald-700 bg-emerald-100/80 px-1.5 py-0.2 rounded">
              {masteredCount}
            </span>
          </div>
          <div className="text-lg sm:text-xl font-black text-emerald-950 font-sans">
            {masteredCount}
            <span className="text-[11px] font-medium text-emerald-700 ml-1">topics</span>
          </div>
          <span className="text-[10px] text-emerald-700/80 block truncate font-medium">
            {isEnglish ? "High Accuracy" : "उच्च सटीकता"}
          </span>
        </button>

        {/* Bucket 2: Revision Due */}
        <button
          type="button"
          onClick={() => {
            setActiveFilter(activeFilter === "revision_due" ? "all" : "revision_due");
            setIsExpanded(true);
          }}
          className={`min-h-[86px] p-2.5 sm:p-3 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden active:scale-95 flex flex-col justify-between ${
            activeFilter === "revision_due"
              ? "bg-amber-50 border-amber-400 shadow-xs ring-2 ring-amber-300/40"
              : "bg-amber-50/40 border-amber-200/70 hover:bg-amber-50/70 hover:border-amber-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-amber-800 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>{isEnglish ? "Revision" : "दोहराव"}</span>
            </span>
            <span className="text-[10.5px] font-mono font-black text-amber-700 bg-amber-100/80 px-1.5 py-0.2 rounded">
              {revisionDueCount}
            </span>
          </div>
          <div className="text-lg sm:text-xl font-black text-amber-950 font-sans">
            {revisionDueCount}
            <span className="text-[11px] font-medium text-amber-700 ml-1">topics</span>
          </div>
          <span className="text-[10px] text-amber-700/80 block truncate font-medium">
            {isEnglish ? "Decay Risk" : "विस्मृति जोखिम"}
          </span>
        </button>

        {/* Bucket 3: Active Blindspots */}
        <button
          type="button"
          onClick={() => {
            setActiveFilter(activeFilter === "active_gap" ? "all" : "active_gap");
            setIsExpanded(true);
          }}
          className={`min-h-[86px] p-2.5 sm:p-3 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden active:scale-95 flex flex-col justify-between ${
            activeFilter === "active_gap"
              ? "bg-rose-50 border-rose-400 shadow-xs ring-2 ring-rose-300/40"
              : "bg-rose-50/40 border-rose-200/70 hover:bg-rose-50/70 hover:border-rose-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-rose-800 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
              <span>{isEnglish ? "Gaps" : "कमज़ोरी"}</span>
            </span>
            <span className="text-[10.5px] font-mono font-black text-rose-700 bg-rose-100/80 px-1.5 py-0.2 rounded">
              {activeGapCount}
            </span>
          </div>
          <div className="text-lg sm:text-xl font-black text-rose-950 font-sans">
            {activeGapCount}
            <span className="text-[11px] font-medium text-rose-700 ml-1">topics</span>
          </div>
          <span className="text-[10px] text-rose-700/80 block truncate font-medium">
            {isEnglish ? "Quiz Traps" : "क्विज़ गलतियां"}
          </span>
        </button>

        {/* Bucket 4: Untouched */}
        <button
          type="button"
          onClick={() => {
            setActiveFilter(activeFilter === "untouched" ? "all" : "untouched");
            setIsExpanded(true);
          }}
          className={`min-h-[86px] p-2.5 sm:p-3 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden active:scale-95 flex flex-col justify-between ${
            activeFilter === "untouched"
              ? "bg-slate-100 border-slate-400 shadow-xs ring-2 ring-slate-300/40"
              : "bg-slate-50 border-slate-200/70 hover:bg-slate-100/70 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{isEnglish ? "Untouched" : "नया पाठ"}</span>
            </span>
            <span className="text-[10.5px] font-mono font-black text-slate-600 bg-slate-200/80 px-1.5 py-0.2 rounded">
              {untouchedCount}
            </span>
          </div>
          <div className="text-lg sm:text-xl font-black text-slate-900 font-sans">
            {untouchedCount}
            <span className="text-[11px] font-medium text-slate-500 ml-1">topics</span>
          </div>
          <span className="text-[10px] text-slate-500 block truncate font-medium">
            {isEnglish ? "Pending in Syllabus" : "आगामी विषय"}
          </span>
        </button>
      </div>

      {/* Accordion Toggle for Detailed Topic Explorer */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full min-h-[42px] py-2 px-3 bg-slate-50 hover:bg-slate-100/90 text-slate-700 rounded-xl border border-slate-200/80 text-xs font-bold font-mono transition-all flex items-center justify-between cursor-pointer active:scale-[0.99]"
        >
          <span className="flex items-center gap-1.5 truncate">
            <Search className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">
              {isExpanded
                ? (isEnglish ? "Hide Topic Matrix Details" : "विस्तृत टॉपिक सूची छुपाएं")
                : (isEnglish
                    ? `Explore All ${totalTopics} Topics (Click to Open)`
                    : `सभी ${totalTopics} विषयों की विस्तृत सूची (खोलें)`)}
            </span>
          </span>
          {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
        </button>
      </div>

      {/* Expanded Topic Explorer Section */}
      {isExpanded && (
        <div className="space-y-3 pt-1 animate-in fade-in-50 duration-200">
          {/* Search bar & filter pills */}
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <div className="relative flex-1 w-full">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEnglish ? "Search topic, chapter, or trap..." : "विषय, अध्याय या ट्रैप खोजें..."}
                className="w-full min-h-[40px] pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto shrink-0 pb-1 sm:pb-0 scrollbar-none">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={`min-h-[34px] px-2.5 py-1 rounded-xl text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
                  activeFilter === "all"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                All ({totalTopics})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("active_gap")}
                className={`min-h-[34px] px-2.5 py-1 rounded-xl text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
                  activeFilter === "active_gap"
                    ? "bg-rose-600 text-white"
                    : "bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200/60"
                }`}
              >
                🔴 Gaps ({activeGapCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("revision_due")}
                className={`min-h-[34px] px-2.5 py-1 rounded-xl text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
                  activeFilter === "revision_due"
                    ? "bg-amber-600 text-white"
                    : "bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200/60"
                }`}
              >
                🟡 Revision ({revisionDueCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("mastered")}
                className={`min-h-[34px] px-2.5 py-1 rounded-xl text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
                  activeFilter === "mastered"
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/60"
                }`}
              >
                🟢 Mastered ({masteredCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("untouched")}
                className={`min-h-[34px] px-2.5 py-1 rounded-xl text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
                  activeFilter === "untouched"
                    ? "bg-slate-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                }`}
              >
                ⚪ New ({untouchedCount})
              </button>
            </div>
          </div>

          {/* Topics List */}
          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {displayedTopics.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500 font-mono bg-slate-50 rounded-2xl border border-slate-200/60">
                {isEnglish ? "No topics found matching current filter." : "इस फिल्टर के अनुसार कोई विषय नहीं मिला।"}
              </div>
            ) : (
              displayedTopics.map((topic) => (
                <div
                  key={topic.id}
                  className="p-3 bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-left transition-all"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-[9.5px] font-mono font-bold px-2 py-0.2 rounded-md border ${topic.statusColor}`}>
                        {topic.statusLabel}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 font-semibold truncate">
                        • {topic.chapter}
                      </span>
                      {topic.accuracy !== undefined && (
                        <span className="text-[10px] font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.2 rounded">
                          {topic.accuracy}% acc
                        </span>
                      )}
                      {topic.retentionPercent !== undefined && (
                        <span className="text-[10px] font-mono font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.2 rounded">
                          {topic.retentionPercent}% retention
                        </span>
                      )}
                    </div>

                    <h5 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                      {topic.name}
                    </h5>

                    {topic.trapTags && topic.trapTags.length > 0 && (
                      <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-rose-700 bg-rose-50/80 px-2 py-0.5 rounded-md border border-rose-200/60 inline-flex">
                        <span>⚠️ Trap: {topic.trapTags[0]}</span>
                      </div>
                    )}

                    <p className="text-[11px] text-slate-500 leading-relaxed font-sans line-clamp-1">
                      {topic.reason}
                    </p>
                  </div>

                  {/* 1-Click Action Loop Launcher (Full width on mobile, inline on desktop) */}
                  <div className="shrink-0 flex items-center gap-1.5 w-full sm:w-auto flex-wrap">
                    {/* Active Gap 1-Tap Re-Test Trigger */}
                    {topic.status === "active_gap" && (
                      <button
                        type="button"
                        onClick={() => {
                          if (onLaunchQuiz) {
                            onLaunchQuiz(topic.name, topic.trapTags?.[0]);
                          } else {
                            dispatchStudyPlanLaunchQuiz({
                              subject: topic.subject || subject,
                              topic: topic.name,
                              taskTitle: `Retest Trap: ${topic.name}`,
                              chapter: topic.chapter,
                              trapTag: topic.trapTags?.[0],
                              sourceCategory: "remedial_gap",
                              autoStart: true,
                            });
                          }
                        }}
                        className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-[#796AEF] hover:bg-[#6857ea] text-white rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer shrink-0"
                        title={isEnglish ? "Launch 1-Tap Trap Breaker Quiz" : "सोलो क्विज़ में ट्रैप टेस्ट करें"}
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>{isEnglish ? "Retest Trap 🎯" : "ट्रैप टेस्ट 🎯"}</span>
                      </button>
                    )}

                    {topic.status === "active_gap" && onDiscussWithCherry && (
                      <button
                        type="button"
                        onClick={() => {
                          onDiscussWithCherry({
                            topic: topic.name,
                            subject: topic.subject,
                            question: `Cherry Ma'am, please explain "${topic.name}" on the chalkboard. I made errors on this topic and need step-by-step clarity.`,
                            hint: topic.keyTakeaway,
                          });
                        }}
                        className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{isEnglish ? "Chalkboard Help 🚀" : "मैम से समझें 🚀"}</span>
                      </button>
                    )}

                    {/* Revision Due 1-Tap Quiz Trigger */}
                    {topic.status === "revision_due" && (
                      <button
                        type="button"
                        onClick={() => {
                          if (onLaunchQuiz) {
                            onLaunchQuiz(topic.name);
                          } else {
                            dispatchStudyPlanLaunchQuiz({
                              subject: topic.subject || subject,
                              topic: topic.name,
                              taskTitle: `Revision: ${topic.name}`,
                              chapter: topic.chapter,
                              sourceCategory: "study_plan",
                              autoStart: true,
                            });
                          }
                        }}
                        className="w-full sm:w-auto min-h-[40px] px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1 shadow-2xs active:scale-95 cursor-pointer shrink-0"
                        title={isEnglish ? "Verify with Quiz" : "क्विज़ से जांचें"}
                      >
                        <Zap className="w-3.5 h-3.5 text-amber-700" />
                        <span>{isEnglish ? "Quiz 🎯" : "क्विज़ 🎯"}</span>
                      </button>
                    )}

                    {topic.status === "revision_due" && onDiscussWithCherry && (
                      <button
                        type="button"
                        onClick={() => {
                          onDiscussWithCherry({
                            topic: topic.name,
                            subject: topic.subject,
                            question: `Cherry Ma'am, give me a quick 3-minute active recall drill on "${topic.name}" to prevent forgetting.`,
                            hint: topic.keyTakeaway,
                          });
                        }}
                        className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{isEnglish ? "Revise Recall 🧠" : "दोहराव करें 🧠"}</span>
                      </button>
                    )}

                    {topic.status === "mastered" && onOpenSpeedSprint && (
                      <button
                        type="button"
                        onClick={onOpenSpeedSprint}
                        className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{isEnglish ? "Speed Sprint ⚡" : "स्पीड स्प्रिंट ⚡"}</span>
                      </button>
                    )}

                    {topic.status === "untouched" && onEnterClassroom && (
                      <button
                        type="button"
                        onClick={onEnterClassroom}
                        className="w-full sm:w-auto min-h-[38px] px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{isEnglish ? "Start Lesson 📖" : "शुरू करें 📖"}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
