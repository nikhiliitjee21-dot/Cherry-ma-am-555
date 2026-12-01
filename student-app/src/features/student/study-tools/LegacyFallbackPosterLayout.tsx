import React from "react";
import { ConceptInfographicData } from "../../../types";
import { PosterDataResult } from "../../../components/infographic/usePosterData";
import { ObservationAndConceptRow } from "../../../components/infographic/ObservationAndConceptRow";
import { CaseStudiesGrid } from "../../../components/infographic/CaseStudiesGrid";
import { ApplicationsAndFooter } from "../../../components/infographic/ApplicationsAndFooter";
import { renderTextWithKatex } from "../../../components/infographic/katexUtils";

export interface LegacyFallbackPosterLayoutProps {
  data: ConceptInfographicData;
  posterData: PosterDataResult;
  copiedSection: string | null;
  onCopyFormula: (formula: string, label: string) => void;
}

export const LegacyFallbackPosterLayout: React.FC<LegacyFallbackPosterLayoutProps> = ({
  data,
  posterData,
  copiedSection,
  onCopyFormula,
}) => {
  return (
    <>
      {/* 2. Main Display Title & Definition Capsule */}
      <div className="flex flex-col items-center text-center gap-1.5 pt-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0d2159] tracking-tight">
          {posterData.cleanMainTitle}
        </h1>
        <div className="flex items-center gap-1.5 py-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          <span className="w-2 h-2 rounded-full bg-indigo-600" />
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
        </div>
        <div
          className="mt-0.5 px-5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-sky-900 text-xs font-medium shadow-xs max-w-2xl text-center"
          dangerouslySetInnerHTML={{
            __html: renderTextWithKatex(posterData.cleanDefPill),
          }}
        />
      </div>

      <div className="flex flex-col gap-3.5 w-full">
        {/* 3. Top Row: Concept Card, Illustrated Diagram, Observation Card */}
        <ObservationAndConceptRow
          conceptSection={data.conceptSection}
          cleanConceptFormula={posterData.cleanConceptFormula}
          centerVisual={data.centerVisual}
          observationSection={data.observationSection}
          cleanObservationFormula={posterData.cleanObservationFormula}
          cleanSubject={posterData.cleanSubject}
          cleanMainTitle={posterData.cleanMainTitle}
          cleanTopicTag={posterData.cleanTopicTag}
          copiedSection={copiedSection}
          onCopyFormula={onCopyFormula}
        />

        {/* 4. Middle Section: Case Studies */}
        {data.caseStudies && data.caseStudies.length > 0 && (
          <CaseStudiesGrid
            caseStudies={data.caseStudies}
            cleanSubject={posterData.cleanSubject}
            cleanMainTitle={posterData.cleanMainTitle}
            cleanTopicTag={posterData.cleanTopicTag}
          />
        )}

        {/* 5. Bottom Section: Exam Traps & Practical Applications */}
        <ApplicationsAndFooter
          examTrapsData={posterData.examTrapsData}
          applicationsSection={data.applicationsSection}
          mnemonicAcronym={posterData.mnemonicAcronym}
          mnemonicExplanation={posterData.mnemonicExplanation}
          cleanGrade={posterData.cleanGrade}
          cleanSubject={posterData.cleanSubject}
        />
      </div>
    </>
  );
};
