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
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs text-left space-y-4">
      {/* Header - Unboxed Typographic Hierarchy */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#796AEF]" />
            <h4 className="text-sm sm:text-base font-bold text-slate-900 font-sans tracking-tight">
              {isEnglish ? "Academic Health Check" : "एकेडेमिक हेल्थ चेक"}
            </h4>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            {isEnglish
              ? "Multi-dimensional readiness based on your recent chalkboard sessions"
              : "हाल के लेक्चर्स व क्विज़ के आधार पर आपकी वास्तविक तैयारी"}
          </p>
        </div>

        {/* Status & Live Telemetry Badge */}
        <div className="flex items-center gap-2 flex-wrap">
          {dashboardStats.isRealTelemetry ? (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Telemetry • {dashboardStats.totalQuestionsAnalyzed || 0} Questions
            </span>
          ) : (
            <span className="text-[10px] font-mono text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200 shadow-2xs">
              📊 Benchmark Estimate
            </span>
          )}
          <div className="text-xs text-slate-500 font-medium">
            <span>Status: </span>
            <span className="font-semibold text-slate-800">
              {examReadinessScore >= 80
                ? (isEnglish ? "High-Score Track" : "टॉप-स्कोर ट्रैक")
                : (isEnglish ? "Needs Consistent Practice" : "नियमित अभ्यास आवश्यक")}
            </span>
          </div>
        </div>
      </div>

      {/* 3 Clean Minimalist Metric Tiles (Hero Numbers) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Tile 1: Board Readiness */}
        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5 space-y-2">
          <div className="text-[11px] font-medium text-slate-500">
            {isEnglish ? "Board Readiness Index" : "बोर्ड रेडीनेस इंडेक्स"}
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold tracking-tight text-slate-900 font-sans">
              {examReadinessScore}
            </span>
            <span className="text-sm font-semibold text-slate-500">%</span>
          </div>
          <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#796AEF] rounded-full transition-all duration-500"
              style={{ width: `${examReadinessScore}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            {examReadinessScore >= 80
              ? (isEnglish ? "Ready for 90%+ target" : "90%+ स्कोर के अनुकूल")
              : (isEnglish ? "Solid progress, keep pacing" : "संतोषजनक, निरंतर जारी रखें")}
          </p>
        </div>

        {/* Tile 2: Top Strength */}
        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5 space-y-2">
          <div className="text-[11px] font-medium text-slate-500">
            {isEnglish ? "Top Scoring Pillar" : "मजबूत स्तंभ"}
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold tracking-tight text-emerald-600 font-sans">
              {topStrength.score}
            </span>
            <span className="text-sm font-semibold text-emerald-600/70">%</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 truncate">
            <span>{topStrength.icon}</span>
            <span className="truncate">{topStrength.name}</span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            {isEnglish ? "High accuracy & reliability" : "उच्च सटीकता व स्कोरिंग क्षमता"}
          </p>
        </div>

        {/* Tile 3: Priority Area */}
        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5 space-y-2">
          <div className="text-[11px] font-medium text-slate-500">
            {isEnglish ? "Priority Improvement" : "प्राथमिक सुधार क्षेत्र"}
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold tracking-tight text-amber-600 font-sans">
              {priorityFocus.score}
            </span>
            <span className="text-sm font-semibold text-amber-600/70">%</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 truncate">
            <span>{priorityFocus.icon}</span>
            <span className="truncate">{priorityFocus.name}</span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium truncate" title={priorityFocus.tip}>
            {priorityFocus.tip}
          </p>
        </div>
      </div>

      {/* High-Impact "Today's Recommended Action" Card */}
      <div className="bg-gradient-to-r from-indigo-50/70 to-slate-50 border border-indigo-100 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#796AEF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isEnglish ? "Today's Recommended Focus" : "आज का सबसे महत्वपूर्ण सुझाव"}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-800 font-medium">
            {priorityFocus.tip}
          </p>
        </div>

        {onEnterClassroom && (
          <button
            type="button"
            onClick={onEnterClassroom}
            className="shrink-0 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#796AEF] hover:bg-[#6858e0] active:scale-[0.98] text-white text-xs font-bold font-sans flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
          >
            <span>{isEnglish ? "Practice with Cherry Ma'am" : "चेरी मैम के साथ अभ्यास करें"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
