/**
 * FatigueAndPacingSection.tsx
 * Session Stamina & Cognitive Fatigue curve paired with Predictive Board Exam Score Target Projector.
 */
import React from "react";
import { Activity, Lightbulb, Sparkles, Target } from "lucide-react";
import { StaminaAnalyticsData } from "./agilityTypes";

interface FatigueAndPacingSectionProps {
  isEnglish: boolean;
  subject: string;
  staminaAnalyticsData: StaminaAnalyticsData;
  onDiscussWithCherry?: (topicDetails: {
    topic: string;
    question?: string;
    answer?: string;
    hint?: string;
    conceptTested?: string;
    subject?: string;
  }) => void;
  onEnterClassroom?: () => void;
}

export const FatigueAndPacingSection: React.FC<FatigueAndPacingSectionProps> = ({
  isEnglish,
  subject,
  staminaAnalyticsData,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 text-left">
      {/* Sub-Card 1: Mental Fatigue Degradation Curve (2 Cols) */}
      <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-200/80 gap-2">
          <div>
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-[#796AEF] border border-indigo-100/90 flex items-center justify-center shrink-0 text-xs shadow-2xs">
                <Activity className="w-3.5 h-3.5 text-[#796AEF]" />
              </span>
              <span>
                {isEnglish
                  ? "Session Stamina Curve"
                  : "सत्र सहनशक्ति व थकान वक्र"}
              </span>
            </h4>
            <span className="text-[11px] text-slate-500 font-medium">
              {isEnglish
                ? "45-min concentration & accuracy progression"
                : "45-मिनट सत्र में एकाग्रता व सटीकता प्रगति"}
            </span>
          </div>
          <span className="text-[10.5px] font-mono font-bold text-[#796AEF] bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200/80 shrink-0 self-start sm:self-auto shadow-2xs">
            {isEnglish
              ? `🧠 Peak Focus: ${staminaAnalyticsData.optimalFocusMinutes || 25}m`
              : `🧠 सर्वश्रेष्ठ एकाग्रता: ${staminaAnalyticsData.optimalFocusMinutes || 25}m`}
          </span>
        </div>

        {/* Fatigue Timeline - Responsive 2x2 Grid (No Horizontal Swipe Rail) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          {staminaAnalyticsData.sessionFatigueCurve.map((phase, pIdx) => {
            const isZoneOfGenius = pIdx === 1;
            const isDip = pIdx === 3;

            return (
              <div
                key={pIdx}
                className={`p-3 rounded-xl border space-y-2 transition-all ${
                  isZoneOfGenius
                    ? "bg-emerald-50/70 border-emerald-300/90 shadow-2xs"
                    : isDip
                      ? "bg-rose-50/70 border-rose-300/90 shadow-2xs"
                      : "bg-slate-50/90 border-slate-200/70"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-900 truncate">
                    {phase.phase}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md shrink-0 ${
                      isZoneOfGenius
                        ? "bg-emerald-200/80 text-emerald-900 border border-emerald-300/70"
                        : isDip
                          ? "bg-rose-200/80 text-rose-900 border border-rose-300/70"
                          : "bg-slate-200/80 text-slate-800 border border-slate-300/70"
                    }`}
                  >
                    {phase.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1 text-[10.5px] font-mono text-slate-600">
                  <div className="bg-white/80 p-1.5 rounded-lg border border-slate-200/60 text-center">
                    <span className="block text-[9.5px] text-slate-400 font-semibold">{isEnglish ? "Accuracy" : "सटीकता"}</span>
                    <strong
                      className={`text-xs ${
                        phase.accuracy >= 80
                          ? "text-emerald-700 font-bold"
                          : "text-rose-700 font-bold"
                      }`}
                    >
                      {phase.accuracy}%
                    </strong>
                  </div>
                  <div className="bg-white/80 p-1.5 rounded-lg border border-slate-200/60 text-center">
                    <span className="block text-[9.5px] text-slate-400 font-semibold">{isEnglish ? "Speed" : "गति"}</span>
                    <strong className="text-slate-800 text-xs">
                      {phase.latencySec}s
                    </strong>
                  </div>
                  <div className="bg-white/80 p-1.5 rounded-lg border border-slate-200/60 text-center">
                    <span className="block text-[9.5px] text-slate-400 font-semibold">{isEnglish ? "Load" : "लोड"}</span>
                    <strong className="text-slate-800 text-xs">
                      {phase.cognitiveLoad}%
                    </strong>
                  </div>
                </div>

                <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isZoneOfGenius
                        ? "bg-emerald-500"
                        : isDip
                          ? "bg-rose-500"
                          : "bg-[#796AEF]"
                    }`}
                    style={{ width: `${phase.accuracy}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Advice Banner */}
        <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200/80 flex items-start gap-2.5 text-[11.5px] text-amber-900">
          <Lightbulb className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="font-bold">{isEnglish ? "Strategy Tip:" : "रणनीति सुझाव:"}</strong>{" "}
            {isEnglish
              ? "Take a 3-minute break after 25 minutes of continuous problem solving to reset working memory and prevent late-session silly mistakes."
              : "25 मिनट लगातार प्रश्न हल करने के बाद 3 मिनट का संक्षिप्त ब्रेक लें ताकि वर्किंग मेमोरी रीसेट हो और अंतिम चरण की गलतियों से बचाव हो सके।"}
          </p>
        </div>
      </div>

      {/* Sub-Card 2: Predictive Board Exam Target Projector (1 Col) */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4 flex flex-col justify-between">
        <div className="space-y-1 pb-3 border-b border-slate-200/80">
          <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-50 text-[#796AEF] border border-indigo-100/90 flex items-center justify-center shrink-0 text-xs shadow-2xs">
              <Target className="w-3.5 h-3.5 text-[#796AEF]" />
            </span>
            <span>
              {isEnglish
                ? "Exam Target Forecast"
                : "परीक्षा स्कोर अनुमान"}
            </span>
          </h4>
          <span className="text-[11px] text-slate-500 font-medium">
            {isEnglish
              ? "Projection from speed & precision metrics"
              : "गति व सटीकता पर आधारित अनुमान"}
          </span>
        </div>

        {/* Projected Big Score Dial */}
        <div className="bg-slate-50/90 p-4 rounded-xl text-center text-slate-900 border border-slate-200/70 space-y-1 shadow-2xs">
          <span className="text-[10px] uppercase tracking-widest text-[#796AEF] font-bold block">
            {isEnglish
              ? "Projected Board Score"
              : "अनुमानित बोर्ड स्कोर"}
          </span>
          <div className="text-3xl sm:text-4xl font-black text-[#796AEF] font-mono tracking-tight">
            {staminaAnalyticsData.projectedRawScore}%
          </div>
          <span className="text-[11px] font-mono text-slate-600 block">
            {isEnglish ? "Confidence Margin: " : "विश्वास दायरा: "}
            <strong className="text-slate-900 font-bold">
              {staminaAnalyticsData.projectedRawScore - staminaAnalyticsData.confidenceMargin}% –{" "}
              {staminaAnalyticsData.projectedRawScore + staminaAnalyticsData.confidenceMargin}%
            </strong>
          </span>
        </div>

        {/* Time Allocation Breakdown */}
        <div className="space-y-2 text-[11px] font-mono">
          <div className="flex items-center justify-between">
            <span className="text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              {isEnglish ? "3-Hour Exam Allocation:" : "3-घंटे आदर्श समय विभाजन:"}
            </span>
            <span className="text-[10px] text-slate-400 font-semibold">180m Total</span>
          </div>
          <div className="space-y-1.5 bg-slate-50/90 p-2.5 rounded-xl border border-slate-200/70">
            <div className="flex items-center justify-between text-slate-700">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                <span>{isEnglish ? "Sec A (MCQ / Quick)" : "खण्ड अ (MCQ / त्वरित)"}</span>
              </span>
              <strong className="text-slate-900">35m <span className="text-slate-400 font-normal text-[10px]">(1.5m/q)</span></strong>
            </div>
            <div className="flex items-center justify-between text-slate-700">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-500 shrink-0" />
                <span>{isEnglish ? "Sec B (Short Answer)" : "खण्ड ब (लघु उत्तरीय)"}</span>
              </span>
              <strong className="text-slate-900">55m <span className="text-slate-400 font-normal text-[10px]">(3.5m/q)</span></strong>
            </div>
            <div className="flex items-center justify-between text-slate-700">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-violet-500 shrink-0" />
                <span>{isEnglish ? "Sec C (Long Derivations)" : "खण्ड स (दीर्घ उत्तरीय)"}</span>
              </span>
              <strong className="text-slate-900">60m <span className="text-slate-400 font-normal text-[10px]">(7.5m/q)</span></strong>
            </div>
            <div className="flex items-center justify-between text-emerald-800 font-bold border-t border-slate-200/70 pt-1.5">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>{isEnglish ? "Review & Buffer" : "पुनरीक्षण व बफर"}</span>
              </span>
              <strong>30m</strong>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={() => {
            if (onDiscussWithCherry) {
              onDiscussWithCherry({
                topic: "Exam Time Management & Speed-Accuracy Optimization",
                subject: subject || "Mathematics",
                conceptTested: "Exam Pacing Strategy",
                hint: "Learn 3-pass exam scanning: solve easy flow questions first, then overthink items, leaving roadblocks for last.",
                question:
                  "Cherry Ma'am, how should I manage my time and pacing during the final board exam to avoid silly mistakes and rushing?",
              });
            } else if (onEnterClassroom) {
              onEnterClassroom();
            }
          }}
          className="min-h-[44px] w-full py-2.5 px-3 rounded-xl bg-[#796AEF] hover:bg-indigo-700 text-white text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>{isEnglish ? "Discuss Exam Strategy 🚀" : "परीक्षा रणनीति समझें 🚀"}</span>
        </button>
      </div>
    </div>
  );
};
