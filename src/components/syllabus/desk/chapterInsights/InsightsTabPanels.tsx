import React from "react";
import {
  Sigma,
  AlertTriangle,
  Lightbulb,
  Palette,
  BookOpen,
  HelpCircle,
  ShieldAlert,
  Layers,
  ArrowRight,
} from "lucide-react";
import { ExtractedChapterInsights } from "../../../../types";
import { MathRenderer } from "../../../MathRenderer";

export type InsightsTabType =
  | "blueprint"
  | "frameworks"
  | "formulas"
  | "jargon"
  | "analysis"
  | "recall"
  | "traps";

interface InsightsTabPanelsProps {
  activeTab: InsightsTabType;
  insights: ExtractedChapterInsights;
}

export const InsightsTabPanels: React.FC<InsightsTabPanelsProps> = ({ activeTab, insights }) => {
  const blueprint = insights.blueprint;

  return (
    <div className="space-y-2 pt-1 max-h-60 overflow-y-auto pr-1 text-xs">
      {/* 1. Stage 2 Blueprint Tab */}
      {activeTab === "blueprint" && blueprint && (
        <div className="space-y-2.5">
          {/* Blueprint Hero Hook */}
          <div className="p-3 bg-indigo-50/70 border border-indigo-200/90 rounded-xl space-y-1">
            <div className="flex items-center justify-between text-[10px] font-bold text-indigo-700 uppercase">
              <span>Section 1: Hero Hook</span>
              <span className="font-mono bg-white px-2 py-0.5 rounded border border-indigo-100">
                Wireframe
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-xs">{blueprint.heroHook?.title}</h4>
            <p className="text-[11px] text-slate-600">{blueprint.heroHook?.subtitle}</p>
          </div>

          {/* Section 2: Visual Centerpiece Framework */}
          {blueprint.coreFramework && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">
                Section 2: Visual Centerpiece ({blueprint.coreFramework.diagramType})
              </span>
              <span className="font-bold text-slate-800 text-xs block">
                {blueprint.coreFramework.frameworkName}
              </span>
              <p className="text-[11px] text-slate-600">{blueprint.coreFramework.description}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {blueprint.coreFramework.componentKeywords?.map((kw, i) => (
                  <span key={i} className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-700">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Section 3: Data Breakdown Cards */}
          {blueprint.keyInsightsCards && blueprint.keyInsightsCards.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">
                Section 3: Data Breakdown (≤25 words per card)
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {blueprint.keyInsightsCards.map((card, i) => (
                  <div key={i} className="p-2.5 bg-white border border-slate-200 rounded-xl space-y-0.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-[11px]">{card.header}</span>
                      <span className="text-[9.5px] font-mono text-indigo-600">{card.iconSuggestion || "Icon"}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">{card.punchySentence}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 4 & 5: Glossary Pillars & Critical Takeaway */}
          {blueprint.criticalTakeawayCallout && (
            <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-xl space-y-0.5">
              <span className="text-[10px] font-bold text-amber-800 uppercase block">
                Section 5: {blueprint.criticalTakeawayCallout.headline}
              </span>
              <p className="text-[11px] text-slate-800 font-medium leading-snug">
                {blueprint.criticalTakeawayCallout.mainLimitationOrRule}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 2. Core Concepts & Frameworks Tab */}
      {activeTab === "frameworks" && (
        <div className="space-y-2">
          {insights.detailedFrameworks && insights.detailedFrameworks.length > 0 ? (
            insights.detailedFrameworks.map((f, i) => (
              <div key={i} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">
                    {i + 1}. {f.name}
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 leading-snug">{f.explanation}</p>
                {f.practicalApplication && (
                  <div className="text-[10.5px] text-indigo-700 bg-indigo-50/60 px-2 py-1 rounded border border-indigo-100">
                    <strong>Application:</strong> {f.practicalApplication}
                  </div>
                )}
              </div>
            ))
          ) : (
            insights.coreConcepts?.map((c, i) => (
              <div key={i} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-xs">
                {i + 1}. {c}
              </div>
            ))
          )}
        </div>
      )}

      {/* 3. Formulas Tab */}
      {activeTab === "formulas" && (
        <div className="space-y-1.5">
          {insights.keyFormulas?.map((f, i) => (
            <div
              key={i}
              className="p-2.5 bg-slate-50 border border-slate-200/90 rounded-xl flex items-center justify-between gap-2"
            >
              <div className="min-w-0 flex-1">
                <span className="font-bold text-slate-800 text-[11px] block">{f.name}</span>
                <div className="font-mono text-indigo-700 text-xs mt-0.5">
                  <MathRenderer text={`$$${f.formulaLatex}$$`} isLightBg={true} />
                </div>
              </div>
              {f.siUnit && (
                <span className="text-[9.5px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 shrink-0">
                  {f.siUnit}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 4. Technical Jargon & Glossary Tab */}
      {activeTab === "jargon" && (
        <div className="space-y-1.5">
          {insights.technicalVocabulary && insights.technicalVocabulary.length > 0 ? (
            insights.technicalVocabulary.map((item, i) => (
              <div key={i} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
                <span className="font-bold text-slate-900 text-[11px] block">{item.term}</span>
                <p className="text-[11px] text-slate-600 leading-snug">{item.definition}</p>
              </div>
            ))
          ) : (
            <p className="text-slate-500 italic p-2 text-center text-xs">Technical terms synthesized into cheat sheet.</p>
          )}
        </div>
      )}

      {/* 5. Critical Analysis & Assumptions Tab */}
      {activeTab === "analysis" && insights.criticalAnalysis && (
        <div className="space-y-2">
          {insights.criticalAnalysis.unstatedAssumptions?.length > 0 && (
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-slate-600 uppercase block">Unstated Assumptions</span>
              <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate-700">
                {insights.criticalAnalysis.unstatedAssumptions.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          )}
          {insights.criticalAnalysis.limitations?.length > 0 && (
            <div className="p-2.5 bg-rose-50/60 border border-rose-200/70 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-rose-700 uppercase block">Methodological Limitations</span>
              <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate-700">
                {insights.criticalAnalysis.limitations.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* 6. Active Recall Questions Tab */}
      {activeTab === "recall" && (
        <div className="space-y-2">
          {insights.activeRecallQuestions && insights.activeRecallQuestions.length > 0 ? (
            insights.activeRecallQuestions.map((q, i) => (
              <div key={i} className="p-2.5 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-1.5">
                <div className="font-bold text-slate-900 text-[11px]">
                  Q{i + 1}: {q.question}
                </div>
                <div className="bg-white p-2 rounded-lg border border-indigo-100 space-y-0.5">
                  <span className="text-[9.5px] font-bold text-indigo-700 uppercase block">Answer Key:</span>
                  <ul className="list-disc pl-4 text-[10.5px] text-slate-600 space-y-0.5">
                    {q.answerKey.map((ans, k) => (
                      <li key={k}>{ans}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))
          ) : (
            <p className="text-slate-500 italic p-2 text-center text-xs">Recall questions available in study session.</p>
          )}
        </div>
      )}

      {/* 7. Exam Traps & Mnemonics Tab */}
      {activeTab === "traps" && (
        <div className="space-y-1.5">
          {insights.examTraps?.map((t, i) => (
            <div key={i} className="p-2.5 bg-rose-50/60 border border-rose-200/70 rounded-xl space-y-1">
              <div className="flex items-center gap-1.5 text-rose-700 font-bold text-[11px]">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>Trap: {t.misconception}</span>
              </div>
              <p className="text-[11px] text-slate-700 pl-5">
                <strong>Correction:</strong> {t.correctConcept}
              </p>
            </div>
          ))}
          {insights.mnemonics?.map((m, i) => (
            <div key={`m-${i}`} className="p-2.5 bg-amber-50/60 border border-amber-200/70 rounded-xl space-y-0.5">
              <span className="font-mono font-bold text-amber-800 text-xs">💡 Acronym: {m.acronym}</span>
              <p className="text-[11px] text-slate-700">{m.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
