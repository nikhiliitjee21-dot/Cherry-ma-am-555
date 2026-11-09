import React from "react";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { InfographicHeroBanner } from "./InfographicHeroBanner";
import { InfographicExamChainFooter } from "./InfographicExamChainFooter";
import { InfographicModuleCard } from "./InfographicModuleCard";
import { InfographicReferenceTable } from "./InfographicReferenceTable";
import { buildReferenceTableForPoster } from "./referenceTableDataBuilder";
import { renderKatexNode } from "../katexUtils";

export interface UniversalUnifiedPosterRendererProps {
  data: UnifiedPosterData;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
  onStartLecture?: (topic: string) => void;
}

export const UniversalUnifiedPosterRenderer: React.FC<UniversalUnifiedPosterRendererProps> = ({
  data,
  renderKatex = renderKatexNode,
  onStartLecture,
}) => {
  const { domain, heroHeader, modules, bottomBar } = data;
  const referenceTable = React.useMemo(() => buildReferenceTableForPoster(data), [data]);

  const renderCard = (mod: any, idx: number) => (
    <InfographicModuleCard
      key={mod.id || idx}
      mod={mod}
      idx={idx}
      domain={domain}
      chapterTitle={heroHeader.title}
      renderKatex={renderKatex}
      onStartLecture={onStartLecture}
    />
  );

  // Multi-column publication layout mapper matching the 5 uploaded reference infographics
  const renderOrganizedModules = () => {
    if (!modules || modules.length === 0) return null;

    // 1. Chemistry (Ammonia Reference: 2-column top Occurrence/Forms, then full-width Prep & Haber)
    if (domain === "chemistry" && modules.length >= 4) {
      const isAmmoniaStyle = modules[0].layoutType === "occurrence_forms" || modules[1]?.layoutType === "occurrence_forms";
      if (isAmmoniaStyle) {
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-stretch">
              {modules.slice(0, 2).map((m, i) => renderCard(m, i))}
            </div>
            {modules.slice(2).map((m, i) => renderCard(m, i + 2))}
          </div>
        );
      }
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 items-stretch">
            {modules.slice(0, 3).map((m, i) => renderCard(m, i))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-stretch">
            {modules.slice(3, 5).map((m, i) => renderCard(m, i + 3))}
          </div>
          {modules.length > 5 && (
            <div className="grid grid-cols-1 gap-2.5">
              {modules.slice(5).map((m, i) => renderCard(m, i + 5))}
            </div>
          )}
        </div>
      );
    }

    // 2. Mathematics (Coordinate Geometry Reference: Full-width Core Theorem, Operational strategies, Trisection)
    if (domain === "mathematics" && modules.length >= 3) {
      return (
        <div className="space-y-3">
          {modules.map((m, i) => renderCard(m, i))}
        </div>
      );
    }

    // 3. Physics (Prism / Optics / Mechanics Reference: Full-width stacked modules with internal cascades)
    if (domain === "physics") {
      return (
        <div className="space-y-3">
          {modules.map((m, i) => renderCard(m, i))}
        </div>
      );
    }

    // 4. Social Science / History (Nationalism Reference: 3-column publication grid)
    if (domain === "social_science" && modules.length >= 6) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 items-stretch">
          {modules.map((m, i) => renderCard(m, i))}
        </div>
      );
    }

    // 5. Biology (Human Eye Reference)
    if (domain === "biology" && modules.length >= 3) {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-stretch">
            {modules.slice(0, 2).map((m, i) => renderCard(m, i))}
          </div>
          {modules.length > 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-stretch">
              {modules.slice(2, 4).map((m, i) => renderCard(m, i + 2))}
            </div>
          )}
          {modules.length > 4 && (
            <div className="space-y-2.5">
              {modules.slice(4).map((m, i) => renderCard(m, i + 4))}
            </div>
          )}
        </div>
      );
    }

    // Default: Responsive magazine grid
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {modules.map((m, i) => renderCard(m, i))}
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col gap-3 max-w-4xl mx-auto select-none font-sans p-1 sm:p-2 bg-white">
      {/* 1. Hero Header Banner with One-Sentence Hook & Emblem */}
      <InfographicHeroBanner header={heroHeader} />

      {/* 2. Structured Multi-Column Numbered Pedagogical Modules */}
      {renderOrganizedModules()}

      {/* 3. Bottom Problem Pattern Reference Summary Table (Authentic Reference Style) */}
      {referenceTable && (
        <InfographicReferenceTable
          sectionNumber={modules.length + 1}
          title={referenceTable.title}
          headers={referenceTable.headers}
          rows={referenceTable.rows}
          quickTips={referenceTable.quickTips}
          renderKatex={renderKatex}
        />
      )}

      {/* 4. Bottom Exam Memory Chain & Slogan Bar */}
      <InfographicExamChainFooter bottomBar={bottomBar} />
    </div>
  );
};
