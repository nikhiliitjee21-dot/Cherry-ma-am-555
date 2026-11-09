import React from "react";
import { UnifiedPosterModule, UnifiedPosterDomain } from "../../../types/unifiedInfographicTypes";
import { InfographicSectionHeader } from "./InfographicSectionHeader";
import { InfographicContrastCardGrid } from "./InfographicContrastCardGrid";
import { InfographicFormulaMatrix } from "./InfographicFormulaMatrix";
import { InfographicSystematicTable } from "./InfographicSystematicTable";
import { InfographicClassifiedCards } from "./InfographicClassifiedCards";
import { InfographicStrategicRoadmap } from "./InfographicStrategicRoadmap";
import { SchematicDiagramDispatcher } from "./schematics/SchematicDiagramDispatcher";
import { InfographicTrapBox, InfographicNoteBox, InfographicTakeawayBox } from "./InfographicSemanticCallouts";
import { InfographicDerivationCascade } from "./InfographicDerivationCascade";
import { InfographicFavourableConditions } from "./blocks/InfographicFavourableConditions";
import { InfographicPositiveNegativeGrid } from "./blocks/InfographicPositiveNegativeGrid";
import { InfographicFactorsAffectingStrip } from "./blocks/InfographicFactorsAffectingStrip";
import { InfographicNumericalCasesTable } from "./blocks/InfographicNumericalCasesTable";
import { InfographicReasoningQuestions } from "./blocks/InfographicReasoningQuestions";
import { InfographicOccurrenceForms } from "./blocks/InfographicOccurrenceForms";
import { renderKatexNode } from "../katexUtils";

export interface InfographicModuleCardProps {
  mod: UnifiedPosterModule;
  idx: number;
  domain: UnifiedPosterDomain;
  chapterTitle?: string;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
  onStartLecture?: (topic: string) => void;
}

export const InfographicModuleCard: React.FC<InfographicModuleCardProps> = ({
  mod,
  idx,
  domain,
  chapterTitle,
  renderKatex = renderKatexNode,
  onStartLecture,
}) => {

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-3.5 shadow-2xs space-y-2.5 flex flex-col justify-between">
      <div>
        <InfographicSectionHeader
          number={mod.number}
          title={mod.title}
          subtitle={mod.subtitle}
          colorTheme={mod.colorTheme}
          badgeText={mod.badgeText}
          onStartLecture={onStartLecture}
        />

        <SchematicDiagramDispatcher
          domain={domain}
          idx={idx}
          chapterTitle={chapterTitle}
          moduleTitle={mod.title}
        />

        <div className="pt-1">
          {mod.layoutType === "contrast_grid" && mod.data.conceptA && mod.data.conceptB && (
            <InfographicContrastCardGrid
              conceptA={mod.data.conceptA}
              conceptB={mod.data.conceptB}
              keyRelationships={mod.data.keyRelationships}
              thereforePoints={mod.data.thereforePoints}
              renderKatex={renderKatex}
            />
          )}

          {mod.layoutType === "formula_matrix" && (
            <InfographicFormulaMatrix
              cards={mod.data.cards}
              formulaLatex={mod.data.formulaLatex}
              variablesExplanation={mod.data.variablesExplanation}
              mostImportantInsight={mod.data.mostImportantInsight}
              insightPoints={mod.data.insightPoints}
              unit={mod.data.unit}
              numericalPatterns={mod.data.numericalPatterns}
              deductiveTakeaway={mod.data.deductiveTakeaway}
              renderKatex={renderKatex}
            />
          )}

          {mod.layoutType === "systematic_table" && mod.data.headers && mod.data.rows && (
            <InfographicSystematicTable
              headers={mod.data.headers}
              rows={mod.data.rows}
              operationalInsight={mod.data.operationalInsight}
              renderKatex={renderKatex}
            />
          )}

          {mod.layoutType === "classified_cards" && (
            <InfographicClassifiedCards
              cards={mod.data.cards}
              rules={mod.data.rules}
              categories={mod.data.categories}
              isomerTypes={mod.data.isomerTypes}
              metrics={mod.data.metrics}
            />
          )}

          {mod.layoutType === "metrics_strip" && mod.data.metrics && (
            <InfographicClassifiedCards metrics={mod.data.metrics} />
          )}

          {mod.layoutType === "strategic_roadmap" && (
            <InfographicStrategicRoadmap
              types={mod.data.types}
              steps={mod.data.steps}
              workedExample={mod.data.workedExample}
            />
          )}

          {mod.layoutType === "hybrid_flow" && (
            <div className="space-y-2">
              {mod.data.chain && (
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                  {mod.data.chain.map((c: any, cIdx: number) => (
                    <span
                      key={cIdx}
                      className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold shrink-0 text-[10px]"
                    >
                      {c.label}
                    </span>
                  ))}
                </div>
              )}
              {mod.data.definitionBody && (
                <p className="text-[11px] text-slate-700 leading-relaxed bg-slate-50 p-2 rounded-xl border border-slate-200/80">
                  {mod.data.definitionBody}
                </p>
              )}
              {mod.data.bullets && (
                <ul className="grid grid-cols-1 gap-1 text-[10.5px] text-slate-600 pl-1">
                  {mod.data.bullets.map((b: string, bIdx: number) => (
                    <li key={bIdx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {mod.data.commonVsIupac && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  {mod.data.commonVsIupac.map((sys: any, sIdx: number) => (
                    <div key={sIdx} className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="font-bold text-slate-800 text-[11px] block mb-0.5">{sys.system}</span>
                      <ul className="space-y-0.5 text-[10px] text-slate-600">
                        {sys.points.map((p: string, pIdx: number) => (
                          <li key={pIdx}>• {p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {mod.data.rootWords && (
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {mod.data.rootWords.map((rw: any, rIdx: number) => (
                    <span
                      key={rIdx}
                      className="px-1.5 py-0.5 rounded bg-sky-50 text-sky-900 border border-sky-200 text-[10px] font-mono font-bold"
                    >
                      {rw.c}: {rw.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {mod.layoutType === "derivation_cascade" && (
            <InfographicDerivationCascade
              title={mod.data.title}
              startEquation={mod.data.startEquation}
              steps={mod.data.steps || []}
              finalFormula={mod.data.finalFormula || { primary: "" }}
              compactSummary={mod.data.compactSummary}
              specialCase={mod.data.specialCase}
              renderKatex={renderKatex}
            />
          )}

          {mod.layoutType === "favourable_conditions" && (
            <InfographicFavourableConditions
              reactants={mod.data.reactants}
              reactionLatex={mod.data.reactionLatex}
              reactionNote={mod.data.reactionNote}
              conditions={mod.data.conditions}
              precautions={mod.data.precautions}
              unsuitableWarning={mod.data.unsuitableWarning}
              collectionMethod={mod.data.collectionMethod}
              renderKatex={renderKatex}
            />
          )}

          {mod.layoutType === "positive_negative_contrast" && (
            <InfographicPositiveNegativeGrid
              positiveTitle={mod.data.positiveTitle}
              positivePoints={mod.data.positivePoints || []}
              negativeTitle={mod.data.negativeTitle}
              negativePoints={mod.data.negativePoints || []}
              patternTitle={mod.data.patternTitle}
              patternSteps={mod.data.patternSteps}
              patternFooterNote={mod.data.patternFooterNote}
            />
          )}

          {mod.layoutType === "factors_affecting_strip" && (
            <InfographicFactorsAffectingStrip
              bannerTitle={mod.data.bannerTitle}
              columns={mod.data.columns || []}
              renderKatex={renderKatex}
            />
          )}

          {mod.layoutType === "numerical_cases_table" && (
            <InfographicNumericalCasesTable
              title={mod.data.title}
              givenCondition={mod.data.givenCondition}
              cases={mod.data.cases || []}
              footerNote={mod.data.footerNote}
              showSpectrumBar={mod.data.showSpectrumBar}
              renderKatex={renderKatex}
            />
          )}

          {mod.layoutType === "reasoning_questions" && (
            <InfographicReasoningQuestions
              title={mod.data.title}
              subtitle={mod.data.subtitle}
              questions={mod.data.questions || []}
            />
          )}

          {mod.layoutType === "occurrence_forms" && (
            <InfographicOccurrenceForms
              mode={mod.data.mode || "occurrence"}
              occurrenceItems={mod.data.occurrenceItems}
              formItems={mod.data.formItems}
            />
          )}

          {/* Semantic Callout Highlights (Notes, Traps, Takeaways) */}
          {mod.data.note && (
            <div className="pt-2">
              <InfographicNoteBox
                title={mod.data.noteTitle || "NOTES & SPECIAL CASES"}
                content={mod.data.note}
                points={mod.data.notePoints}
                renderKatex={renderKatex}
              />
            </div>
          )}
          {mod.data.trap && (
            <div className="pt-2">
              <InfographicTrapBox
                title={mod.data.trapTitle || "EXAM PITFALL & MISCONCEPTION"}
                content={mod.data.trap}
                points={mod.data.trapPoints}
                renderKatex={renderKatex}
              />
            </div>
          )}
          {mod.data.takeaway && (
            <div className="pt-2">
              <InfographicTakeawayBox
                title={mod.data.takeawayTitle || "KEY TAKEAWAY"}
                content={mod.data.takeaway}
                points={mod.data.takeawayPoints}
                renderKatex={renderKatex}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
