/**
 * ExecutiveStudentSnapshot.tsx
 * Ultra-clean 1-Glance Executive Overview with bold metrics and Today's Priority Action.
 */
import React from "react";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";

export interface ExecutiveStudentSnapshotProps {
  dashboardStats: any;
  isEnglish: boolean;
  onEnterClassroom?: () => void;
  onOpenKiaraVoice?: () => void;
}

export const ExecutiveStudentSnapshot: React.FC<ExecutiveStudentSnapshotProps> = ({
  dashboardStats,
  isEnglish,
  onEnterClassroom,
  onOpenKiaraVoice,
}) => {
  const examReadinessScore = Math.min(
    100,
    Math.max(
      10,
      Math.round(
        dashboardStats.conceptClarity * 0.25 +
          dashboardStats.theoreticalCore * 0.2 +
          dashboardStats.calculationPrecision * 0.25 +
          dashboardStats.formulaRecall * 0.15 +
          dashboardStats.socraticStamina * 0.15
      )
    )
  );

  const topStrength = [
    { name: isEnglish ? "Concept Clarity" : "कॉन्सेप्ट स्पष्टता", score: dashboardStats.conceptClarity, icon: "🎯" },
    { name: isEnglish ? "Theoretical Core" : "सैद्धांतिक आधार", score: dashboardStats.theoreticalCore, icon: "📖" },
    { name: isEnglish ? "Calculations" : "कैलकुलेशन सटीकता", score: dashboardStats.calculationPrecision, icon: "🧮" },
    { name: isEnglish ? "Formula Recall" : "फॉर्मूला स्मरण", score: dashboardStats.formulaRecall, icon: "⚡" },
    { name: isEnglish ? "Socratic Stamina" : "सीखने का स्टैमिना", score: dashboardStats.socraticStamina, icon: "🔥" },
  ].sort((a, b) => b.score - a.score)[0];

  const priorityFocus = [
    {
      name: isEnglish ? "Concept Clarity" : "कॉन्सेप्ट स्पष्टता",
      score: dashboardStats.conceptClarity,
      icon: "🎯",
      tip: isEnglish
        ? "Strengthen conceptual deductions on the live chalkboard"
        : "लाइव ब्लैकबोर्ड पर कॉन्सेप्ट्स को स्टेप-बाय-स्टेप समझें",
    },
    {
      name: isEnglish ? "Theoretical Core" : "सैद्धांतिक आधार",
      score: dashboardStats.theoreticalCore,
      icon: "📖",
      tip: isEnglish
        ? "Revise formal textbook definitions & textbook theorems"
        : "हैंडबुक डेफिनिशन्स व फॉर्मल नोट्स को दोबारा दोहराएं",
    },
    {
      name: isEnglish ? "Calculations" : "कैलकुलेशन सटीकता",
      score: dashboardStats.calculationPrecision,
      icon: "🧮",
      tip: isEnglish
        ? "Verify step-by-step signs, units & arithmetic transposition"
        : "साइन व यूनिट्स के स्टेप्स को ध्यान से चेक करें",
    },
    {
      name: isEnglish ? "Formula Recall" : "फॉर्मूला स्मरण",
      score: dashboardStats.formulaRecall,
      icon: "⚡",
      tip: isEnglish
        ? "Run 5-minute daily flashcard spaced repetition"
        : "स्मार्ट फ़्लैशकार्ड्स से रोज़ 5 मिनट रिवीज़न करें",
    },
    {
      name: isEnglish ? "Socratic Stamina" : "सीखने का स्टैमिना",
      score: dashboardStats.socraticStamina,
      icon: "🔥",
      tip: isEnglish
        ? "Engage with Cherry Ma'am in live sessions regularly"
        : "चेरी मैम के साथ नियमित इंटरएक्टिव सेशन लें",
    },
  ].sort((a, b) => a.score - b.score)[0];

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-5 shadow-xs text-left space-y-3.5">
      {/* 1. Header - Ultra-Clean & Minimalist */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm sm:text-base font-black text-slate-900 font-sans tracking-tight leading-tight truncate">
              {isEnglish ? "Academic Health Check" : "एकेडेमिक हेल्थ चेक"}
            </h4>
            <p className="text-[10.5px] sm:text-[11px] text-slate-400 font-medium truncate">
              {isEnglish ? "Real-time diagnostic summary" : "रीयल-टाइम डायग्नोस्टिक सारांश"}
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`text-[10.5px] font-bold px-2.5 py-1 rounded-full border shadow-2xs ${
              examReadinessScore >= 80
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-[#796AEF]/10 text-[#796AEF] border-[#796AEF]/20"
            }`}
          >
            {examReadinessScore >= 80
              ? (isEnglish ? "High-Score Track" : "टॉप स्कोर ट्रैक")
              : (isEnglish ? "Needs Practice" : "अभ्यास आवश्यक")}
          </span>
        </div>
      </div>

      {/* 2. Hero Card: Board Readiness Index (Full Width on Mobile) */}
      <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-3.5 sm:p-4 space-y-2 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {isEnglish ? "Board Readiness Index" : "बोर्ड रेडीनेस इंडेक्स"}
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
              examReadinessScore >= 80
                ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                : "bg-[#796AEF]/10 text-[#796AEF] border-[#796AEF]/20"
            }`}
          >
            {examReadinessScore >= 80
              ? (isEnglish ? "90%+ Target" : "90%+ लक्ष्य")
              : (isEnglish ? "Solid Progress" : "संतोषजनक प्रगति")}
          </span>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 font-sans">
            {examReadinessScore}
          </span>
          <span className="text-base font-bold text-slate-400">%</span>
        </div>
        <div className="w-full bg-slate-200/80 h-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#796AEF] rounded-full transition-all duration-500"
            style={{ width: `${examReadinessScore}%` }}
          />
        </div>
      </div>

      {/* 3. Focused 2-Pillar Grid: Zero Truncation on Any Mobile Screen */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {/* Top Strength */}
        <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-3 sm:p-3.5 space-y-1 shadow-2xs text-left">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider text-emerald-700 truncate">
              {isEnglish ? "Top Strength" : "मजबूत स्तंभ"}
            </span>
            <span className="text-xs shrink-0">{topStrength.icon}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black tracking-tight text-emerald-600 font-sans">
              {topStrength.score}
            </span>
            <span className="text-xs font-bold text-emerald-600/70">%</span>
          </div>
          <div className="text-xs font-bold text-slate-800 leading-snug line-clamp-1">
            {topStrength.name}
          </div>
          <p className="text-[10px] text-slate-400 font-medium truncate">
            {isEnglish ? "High reliability" : "उच्च सटीकता"}
          </p>
        </div>

        {/* Priority Focus */}
        <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-3 sm:p-3.5 space-y-1 shadow-2xs text-left">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider text-amber-700 truncate">
              {isEnglish ? "Priority Focus" : "सुधार क्षेत्र"}
            </span>
            <span className="text-xs shrink-0">{priorityFocus.icon}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black tracking-tight text-amber-600 font-sans">
              {priorityFocus.score}
            </span>
            <span className="text-xs font-bold text-amber-600/70">%</span>
          </div>
          <div className="text-xs font-bold text-slate-800 leading-snug line-clamp-1">
            {priorityFocus.name}
          </div>
          <p className="text-[10px] text-slate-400 font-medium truncate">
            {isEnglish ? "Score boost target" : "स्कोर बढ़ाने हेतु"}
          </p>
        </div>
      </div>

      {/* 4. Action Hub CTA Card (Ultra-Clean & Unified) */}
      <div className="bg-[#796AEF]/5 border border-[#796AEF]/20 rounded-2xl p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#796AEF]">
              {isEnglish ? "Recommended Focus" : "विशेष सुझाव"}
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-800 leading-tight truncate">
              {priorityFocus.tip}
            </p>
          </div>
        </div>

        {onEnterClassroom && (
          <button
            type="button"
            onClick={onEnterClassroom}
            className="w-full sm:w-auto shrink-0 min-h-[38px] px-3.5 py-2 rounded-xl bg-[#796AEF] hover:bg-[#6857DE] active:scale-[0.98] text-white text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
          >
            <span>{isEnglish ? "Practice with Cherry Ma'am" : "चेरी मैम के साथ अभ्यास"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
