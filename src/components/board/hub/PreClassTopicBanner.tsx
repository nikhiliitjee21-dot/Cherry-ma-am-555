/**
 * PreClassTopicBanner.tsx
 * Modular banner displaying active document / study mode cards before class starts:
 * - Diagnostic Mistake Review card
 * - 10-Year PYQ Solver Ready card with Reports Hub trigger
 * - Standard Syllabus Chapter Ready card
 * - Open Blackboard Direct 1-on-1 Study card
 * Strict < 180 LOC, 100% modular.
 */

import React from "react";
import { Sparkles, AlertCircle, Trophy, Lightbulb, BookOpen } from "lucide-react";

export interface PreClassTopicBannerProps {
  hasActiveDocument: boolean;
  cleanedTopic: string;
  activeDocumentMode?: string;
  isOpenBoard?: boolean;
  isLightBg?: boolean;
  totalTopicsCount?: number;
  diagnosticReviewReadyText: string;
  partsLabelText: string;
  syllabusChapterReadyText: string;
  directStudyTitleText: string;
  liveVoice1on1ClassText: string;
  detectedSubject?: string;
  onOpenPYQReports?: () => void;
  onSelectPrompt?: (promptText: string) => void;
}

export const PreClassTopicBanner: React.FC<PreClassTopicBannerProps> = ({
  hasActiveDocument,
  cleanedTopic,
  activeDocumentMode,
  isOpenBoard = false,
  isLightBg = false,
  totalTopicsCount = 0,
  diagnosticReviewReadyText,
  partsLabelText,
  syllabusChapterReadyText,
  directStudyTitleText,
  liveVoice1on1ClassText,
  detectedSubject,
  onOpenPYQReports,
  onSelectPrompt,
}) => {
  if (hasActiveDocument && cleanedTopic) {
    if (activeDocumentMode === "mistake") {
      return (
        <div
          className={`p-4 rounded-2xl border flex flex-col gap-3 animate-fade-in ${
            isLightBg
              ? "bg-rose-50/70 border-rose-200/90 text-[#1E293B]"
              : "bg-rose-950/30 border-rose-500/30 text-white"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-rose-500/20 flex items-center justify-center shrink-0 text-rose-500">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="text-left truncate">
                <p className="text-[10px] font-sans uppercase font-bold tracking-wider text-rose-500 flex items-center gap-1.5">
                  <span>🔍</span>
                  <span>{diagnosticReviewReadyText}</span>
                </p>
                <p className="text-sm font-sans font-black truncate">{cleanedTopic}</p>
              </div>
            </div>
            <span className="shrink-0 text-[10.5px] font-sans px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-400 font-bold border border-rose-500/30">
              ⚠️ Error Analysis
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-rose-500/15">
            {[
              "Kahan mistake hui samjhao 🔍",
              "Step-by-step correct solution dikhao 📐",
              "Exam me aisi mistake se kaise bachein? 💡",
            ].map((mPrompt, mIdx) => (
              <button
                key={`mistake-prompt-${mIdx}`}
                type="button"
                onClick={() => onSelectPrompt && onSelectPrompt(mPrompt)}
                className={`px-2.5 py-1 text-[10.5px] font-sans font-bold rounded-lg border transition-all duration-200 cursor-pointer active:scale-95 ${
                  isLightBg
                    ? "bg-white hover:bg-rose-100/50 text-rose-900 border-rose-200 shadow-2xs"
                    : "bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 border-rose-500/20"
                }`}
              >
                {mPrompt}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (activeDocumentMode === "pyq") {
      return (
        <div
          className={`p-4 rounded-2xl border flex flex-col gap-3 animate-fade-in ${
            isLightBg
              ? "bg-indigo-50/70 border-indigo-200 text-[#1E293B]"
              : "bg-[#796AEF]/15 border-[#796AEF]/30 text-white"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#796AEF]/20 flex items-center justify-center shrink-0 text-[#796AEF]">
                <Trophy className="w-5 h-5" />
              </div>
              <div className="text-left truncate">
                <p className="text-[10px] font-sans uppercase font-bold tracking-wider text-[#796AEF] flex items-center gap-1.5">
                  <span>🏆</span>
                  <span>10-Year PYQ Solver Ready</span>
                </p>
                <p className="text-sm font-sans font-black truncate">{cleanedTopic || "Board Question Paper"}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {onOpenPYQReports && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPYQReports();
                  }}
                  className="text-[10.5px] font-sans px-2.5 py-1 rounded-lg bg-[#796AEF] text-white font-bold hover:bg-[#6858e0] active:scale-95 transition-all shadow-xs cursor-pointer flex items-center gap-1"
                >
                  <span>📊</span>
                  <span>Reports Hub</span>
                </button>
              )}
              <span className="text-[10.5px] font-sans px-2.5 py-1 rounded-lg bg-[#796AEF]/20 text-[#796AEF] font-bold border border-[#796AEF]/30">
                {totalTopicsCount > 0 ? `${totalTopicsCount} Questions` : "Exam Mode"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#796AEF]/20">
            {[
              "Pehle question ka weightage aur trend kya hai? 📊",
              "Is question ko examiner ke nazar se solve karo ✍️",
              "Is chapter ka 80/20 repeat pattern batao 🎯",
              "Full marks answer presentation tips 💡",
            ].map((pPrompt, pIdx) => (
              <button
                key={`pyq-prompt-${pIdx}`}
                type="button"
                onClick={() => onSelectPrompt && onSelectPrompt(pPrompt)}
                className={`px-2.5 py-1 text-[10.5px] font-sans font-bold rounded-lg border transition-all duration-200 cursor-pointer active:scale-95 ${
                  isLightBg
                    ? "bg-white hover:bg-indigo-100/50 text-indigo-900 border-indigo-200 shadow-2xs"
                    : "bg-[#796AEF]/10 hover:bg-[#796AEF]/20 text-indigo-200 border-[#796AEF]/20"
                }`}
              >
                {pPrompt}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (activeDocumentMode === "doubt") {
      return (
        <div
          className={`p-4 rounded-2xl border flex flex-col gap-3 animate-fade-in ${
            isLightBg
              ? "bg-amber-50/70 border-amber-200/90 text-[#1E293B]"
              : "bg-amber-950/30 border-amber-500/30 text-white"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0 text-amber-500">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div className="text-left truncate">
                <p className="text-[10px] font-sans uppercase font-bold tracking-wider text-amber-500 flex items-center gap-1.5">
                  <span>💡</span>
                  <span>1-on-1 Socratic Doubt Solver Ready</span>
                </p>
                <p className="text-sm font-sans font-black truncate">{cleanedTopic || "Your Uploaded Doubt"}</p>
              </div>
            </div>
            <span className="shrink-0 text-[10.5px] font-sans px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30">
              {totalTopicsCount > 1 ? `${totalTopicsCount} Doubts` : "💡 Doubt Solver"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-amber-500/15">
            {[
              "Is question me given kya hai samjhao 📋",
              "Isme kaunsa formula lagega? 💡",
              "Step-by-step whiteboard solution dikhao 📐",
              "Is concept ka common exam trap kya hai? ⚠️",
            ].map((dPrompt, dIdx) => (
              <button
                key={`doubt-prompt-${dIdx}`}
                type="button"
                onClick={() => onSelectPrompt && onSelectPrompt(dPrompt)}
                className={`px-2.5 py-1 text-[10.5px] font-sans font-bold rounded-lg border transition-all duration-200 cursor-pointer active:scale-95 ${
                  isLightBg
                    ? "bg-white hover:bg-amber-100/50 text-amber-900 border-amber-200 shadow-2xs"
                    : "bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 border-amber-500/20"
                }`}
              >
                {dPrompt}
              </button>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div
        className={`p-4 rounded-2xl border flex flex-col gap-3 animate-fade-in ${
          isLightBg
            ? "bg-indigo-50/70 border-indigo-200/90 text-[#1E293B]"
            : "bg-[#796AEF]/15 border-[#796AEF]/30 text-white"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#796AEF]/20 flex items-center justify-center shrink-0 text-[#796AEF]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="text-left truncate">
              <p className="text-[10px] font-sans uppercase font-bold tracking-wider text-[#796AEF] flex items-center gap-1.5">
                <span>📚</span>
                <span>{syllabusChapterReadyText || "Syllabus Chapter Ready • Class Not Started"}</span>
              </p>
              <p className="text-sm font-sans font-black truncate">{cleanedTopic || "Uploaded Course Document"}</p>
            </div>
          </div>
          <span className="shrink-0 text-[10.5px] font-sans px-2.5 py-1 rounded-lg bg-[#796AEF]/20 text-[#796AEF] font-bold border border-[#796AEF]/30">
            {totalTopicsCount > 1 ? `${totalTopicsCount} Parts` : "📖 Complete Chapter"}
          </span>
        </div>

        {onSelectPrompt && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#796AEF]/15">
            {[
              "Line-by-line concept decode karein ✍️",
              "Is topic ke core formulas samjhaiye 📐",
              "Real-life daily examples se samjhao 🌍",
              "Common board exam traps kya hain? ⚠️",
            ].map((pPrompt, pIdx) => (
              <button
                key={`syllabus-prompt-${pIdx}`}
                type="button"
                onClick={() => onSelectPrompt(pPrompt)}
                className={`px-2.5 py-1 text-[10.5px] font-sans font-bold rounded-lg border transition-all duration-200 cursor-pointer active:scale-95 ${
                  isLightBg
                    ? "bg-white hover:bg-indigo-100/50 text-indigo-900 border-indigo-200 shadow-2xs"
                    : "bg-[#796AEF]/10 hover:bg-[#796AEF]/20 text-indigo-200 border-[#796AEF]/20"
                }`}
              >
                {pPrompt}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (isOpenBoard || !hasActiveDocument) {
    const displayTitle = detectedSubject ? `${detectedSubject} • ${directStudyTitleText}` : directStudyTitleText;
    return (
      <div
        className={`p-4 rounded-2xl border flex flex-col gap-3 animate-fade-in ${
          isLightBg
            ? "bg-indigo-50/70 border-indigo-100/90 text-[#1E293B]"
            : "bg-[#796AEF]/15 border-[#796AEF]/30 text-white"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#796AEF]/20 flex items-center justify-center shrink-0 text-[#796AEF]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-left truncate">
              <p className="text-[10px] font-sans uppercase font-bold tracking-wider text-[#796AEF]">
                {displayTitle}
              </p>
              <p className="text-sm font-sans font-black truncate">
                {liveVoice1on1ClassText}
              </p>
            </div>
          </div>
          <span className="shrink-0 text-[10.5px] font-sans px-2.5 py-1 rounded-lg bg-[#796AEF]/20 text-[#796AEF] font-bold">
            ⚡ 1-on-1 Tuition
          </span>
        </div>

        {onSelectPrompt && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#796AEF]/15">
            {[
              "Board par ek numerical solve karein? 📝",
              "Koi formula derivation samjhao 📐",
              "Mera doubt solve karo ❓",
            ].map((pPrompt, pIdx) => (
              <button
                key={`openboard-prompt-${pIdx}`}
                type="button"
                onClick={() => onSelectPrompt(pPrompt)}
                className={`px-2.5 py-1 text-[10.5px] font-sans font-bold rounded-lg border transition-all duration-200 cursor-pointer active:scale-95 ${
                  isLightBg
                    ? "bg-white hover:bg-indigo-100/50 text-indigo-900 border-indigo-200 shadow-2xs"
                    : "bg-[#796AEF]/10 hover:bg-[#796AEF]/20 text-indigo-200 border-[#796AEF]/20"
                }`}
              >
                {pPrompt}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
};
