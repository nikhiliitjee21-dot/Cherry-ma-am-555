/**
 * SprintBoosterDayDetail.tsx
 * Active booster day detail card: Key focus topics, 15-min budget breakdown,
 * 10-second golden trick, diagnostic trap, and live chalkboard practice action.
 */
import React from "react";
import { Check, Sparkles, Target, Clock, Zap, ShieldAlert } from "lucide-react";
import { SevenDayBoosterDay } from "./sprintTypes";

interface SprintBoosterDayDetailProps {
  isEng: boolean;
  activeBoosterDay: SevenDayBoosterDay;
  completedBoosterDays: number[];
  toggleBoosterDayComplete: (dayNum: number) => void;
  onDiscussWithCherry?: (params: {
    topic: string;
    subject: string;
    conceptTested?: string;
    hint?: string;
    question?: string;
  }) => void;
  onEnterClassroom?: () => void;
}

export const SprintBoosterDayDetail: React.FC<SprintBoosterDayDetailProps> = ({
  isEng,
  activeBoosterDay,
  completedBoosterDays,
  toggleBoosterDayComplete,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  const isDone = completedBoosterDays.includes(activeBoosterDay.dayNumber);

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4 text-left">
      {/* Active Day Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-indigo-50 text-[#796AEF] border border-indigo-200/70 px-2.5 py-0.5 rounded-md shadow-2xs">
              Day {activeBoosterDay.dayNumber} of 7 • {activeBoosterDay.subject}
            </span>
            <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200/70 px-2.5 py-0.5 rounded-md">
              🎯 +{activeBoosterDay.targetMarks} {isEng ? "Board Marks" : "बोर्ड अंक"}
            </span>
            <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md border border-slate-200/70">
              ⏱️ {activeBoosterDay.minutesBudget}m {isEng ? "Budget" : "समय"}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            {!isEng && activeBoosterDay.hindiTitle ? `${activeBoosterDay.hindiTitle} (${activeBoosterDay.title})` : activeBoosterDay.title}
          </h3>
        </div>

        {/* Complete & Practice Buttons */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={() => toggleBoosterDayComplete(activeBoosterDay.dayNumber)}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 border cursor-pointer select-none ${
              isDone
                ? "bg-emerald-50 text-emerald-800 border-emerald-300 shadow-2xs"
                : "bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100"
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>
              {isDone
                ? (isEng ? "Completed ✓" : "पूर्ण ✓")
                : (isEng ? "Mark Done" : "पूर्ण करें")}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (onDiscussWithCherry) {
                onDiscussWithCherry({
                  topic: activeBoosterDay.title,
                  subject: activeBoosterDay.subject,
                  conceptTested: activeBoosterDay.title,
                  hint:
                    !isEng && activeBoosterDay.hindiHighYieldTrick
                      ? activeBoosterDay.hindiHighYieldTrick
                      : activeBoosterDay.highYieldTrick,
                  question: activeBoosterDay.classroomPrompt,
                });
              } else if (onEnterClassroom) {
                onEnterClassroom();
              }
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#796AEF] hover:bg-indigo-700 text-white text-xs font-mono font-bold transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>
              {isEng
                ? `Sprint Day ${activeBoosterDay.dayNumber} with Cherry 🚀`
                : `मैम के साथ डे ${activeBoosterDay.dayNumber} स्प्रिंट करें 🚀`}
            </span>
          </button>
        </div>
      </div>

      {/* High-Yield Topics & Micro-Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Left: Key Focus Sub-Topics */}
        <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-3.5 space-y-2.5">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>{isEng ? "High-Yield Core Focus:" : "मुख्य उच्च-भार विषय:"}</span>
          </span>
          <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
            {activeBoosterDay.keyTopics.map((topic, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-md bg-indigo-100 text-[#796AEF] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="space-y-0.5">
                  <span className="font-semibold text-slate-900">
                    {!isEng && activeBoosterDay.hindiKeyTopics?.[idx]
                      ? activeBoosterDay.hindiKeyTopics[idx]
                      : topic}
                  </span>
                  {!isEng && activeBoosterDay.hindiKeyTopics?.[idx] && (
                    <p className="text-[10px] text-slate-500 font-mono">{topic}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: 15-Minute Daily Schedule */}
        <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-3.5 space-y-2.5">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>{isEng ? "15-Minute Schedule:" : "15 मिनट का टाइम-बजट:"}</span>
          </span>
          <div className="space-y-1.5 text-xs">
            <div className="p-2 bg-white border border-slate-200/80 rounded-lg flex items-center justify-between shadow-2xs">
              <span className="font-medium text-slate-800">
                {isEng ? "1. Formula Recall" : "1. सूत्र त्वरित स्मरण"}
              </span>
              <span className="font-mono text-amber-700 font-bold">{isEng ? "5 mins" : "5 मिनट"}</span>
            </div>
            <div className="p-2 bg-white border border-slate-200/80 rounded-lg flex items-center justify-between shadow-2xs">
              <span className="font-medium text-slate-800">
                {isEng ? "2. 3 Rapid Questions" : "2. 3 रैपिड प्रश्न"}
              </span>
              <span className="font-mono text-[#796AEF] font-bold">{isEng ? "6 mins" : "6 मिनट"}</span>
            </div>
            <div className="p-2 bg-white border border-slate-200/80 rounded-lg flex items-center justify-between shadow-2xs">
              <span className="font-medium text-slate-800">
                {isEng ? "3. Chalkboard Clearing" : "3. ब्लैकबोर्ड संशय निवारण"}
              </span>
              <span className="font-mono text-emerald-700 font-bold">{isEng ? "4 mins" : "4 मिनट"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 10-Second Golden Trick Callout */}
      <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl space-y-1 text-left">
        <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-700" />
          <span>
            {isEng
              ? `Day ${activeBoosterDay.dayNumber} 10-Second Golden Shortcut:`
              : `डे ${activeBoosterDay.dayNumber} की 10-सेकंड गोल्डन ट्रिक:`}
          </span>
        </span>
        <p className="text-xs font-semibold text-amber-950 leading-relaxed">
          {!isEng && activeBoosterDay.hindiHighYieldTrick
            ? activeBoosterDay.hindiHighYieldTrick
            : activeBoosterDay.highYieldTrick}
        </p>
        {!isEng && activeBoosterDay.hindiHighYieldTrick && (
          <p className="text-[11px] text-amber-900 font-medium font-sans">EN: {activeBoosterDay.highYieldTrick}</p>
        )}
      </div>

      {/* Common Diagnostic Trap */}
      <div className="p-3 bg-rose-50/80 border border-rose-200/80 rounded-xl space-y-1 text-left">
        <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-rose-900 flex items-center gap-1">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-700" />
          <span>{isEng ? "Common Exam Trap:" : "सामान्य परीक्षा ट्रैप:"}</span>
        </span>
        <p className="text-xs text-rose-900 font-medium leading-relaxed">
          {!isEng && activeBoosterDay.hindiDiagnosticTrap
            ? activeBoosterDay.hindiDiagnosticTrap
            : activeBoosterDay.diagnosticTrap}
        </p>
        {!isEng && activeBoosterDay.hindiDiagnosticTrap && (
          <p className="text-[11px] text-rose-800 font-medium font-sans">EN: {activeBoosterDay.diagnosticTrap}</p>
        )}
      </div>

      {/* Daily Practice Challenge Box */}
      <div className="p-3 bg-indigo-50/70 border border-indigo-200/80 rounded-xl space-y-1 text-left">
        <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>
            {isEng
              ? `Day ${activeBoosterDay.dayNumber} Rapid Challenge:`
              : `डे ${activeBoosterDay.dayNumber} रैपिड चैलेंज:`}
          </span>
        </span>
        <p className="text-xs font-semibold text-slate-800 leading-relaxed">
          {activeBoosterDay.drillQuestion}
        </p>
      </div>
    </div>
  );
};
