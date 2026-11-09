import React from "react";
import { TenBlockPosterData } from "../../../types/posterArchitectureTypes";
import { TenBlockPosterHeader } from "./TenBlockPosterHeader";
import { Block1TheBigIdea } from "./Block1TheBigIdea";
import { Block2TurningEffect } from "./Block2TurningEffect";
import { Block3ThrustVsPressure } from "./Block3ThrustVsPressure";
import { Block4SmallAreaHighPressure } from "./Block4SmallAreaHighPressure";
import { Block567FluidsAndDensityRow } from "./Block567FluidsAndDensityRow";
import { Block8910ParadoxAndMapRow } from "./Block8910ParadoxAndMapRow";
import { Block1112SummaryStrips } from "./Block1112SummaryStrips";

export interface TenBlockInfographicPosterSheetProps {
  posterData: TenBlockPosterData;
  mainTitle?: string;
  subject?: string;
  grade?: string;
  posterRef?: React.RefObject<HTMLDivElement | null>;
}

export const TenBlockInfographicPosterSheet: React.FC<TenBlockInfographicPosterSheetProps> = ({
  posterData,
  mainTitle = "FORCE & PRESSURE",
  subject = "PHYSICS",
  grade = "CLASS 8",
  posterRef,
}) => {
  return (
    <div
      ref={posterRef}
      data-poster-root="true"
      className="w-[820px] min-w-[820px] max-w-[820px] min-h-[1160px] bg-slate-50 text-slate-900 rounded-3xl border border-slate-300/90 shadow-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 relative overflow-hidden box-border font-sans"
      style={{ width: "820px", minHeight: "1160px", aspectRatio: "820 / 1160" }}
    >
      {/* 1. Header Banner */}
      <TenBlockPosterHeader
        title={mainTitle}
        subtitleBar={posterData.subtitleBar}
        tagline={posterData.tagline}
        subject={subject}
        grade={grade}
      />

      {/* 2. Row 1: Blocks 1 & 2 (The Big Idea & Turning Effect / Primary Law) */}
      <div className="grid grid-cols-12 gap-3 items-stretch w-full">
        <div className="col-span-5">
          <Block1TheBigIdea data={posterData.bigIdea} />
        </div>
        <div className="col-span-7">
          <Block2TurningEffect data={posterData.primaryLaw} />
        </div>
      </div>

      {/* 3. Row 2: Blocks 3 & 4 (Thrust vs Pressure & Small Area High Pressure) */}
      <div className="grid grid-cols-12 gap-3 items-stretch w-full">
        <div className="col-span-5">
          <Block3ThrustVsPressure data={posterData.contrastSection} />
        </div>
        <div className="col-span-7">
          <Block4SmallAreaHighPressure data={posterData.extremeCases} />
        </div>
      </div>

      {/* 4. Row 3: Blocks 5, 6, 7 (Liquid Pressure, Water Jet Height, Density Insight) */}
      <Block567FluidsAndDensityRow
        block5={posterData.mediumPhenomenon}
        block6={posterData.whyInvestigation}
        block7={posterData.parameterSensitivity}
      />

      {/* 5. Row 4: Blocks 8, 9, 10 (Hydrostatic Paradox, Everyday Applications Table, Problem-Solving Map) */}
      <Block8910ParadoxAndMapRow
        block8={posterData.paradoxSection}
        block9={posterData.everydayApplications}
        block10={posterData.problemSolvingMap}
      />

      {/* 6. Row 5: Summary Strips (★ Exam Memory Formula & 💡 5 High-Value Insights) */}
      <Block1112SummaryStrips
        examMemoryFormulas={posterData.examMemoryFormulas}
        fiveHighValueInsights={posterData.fiveHighValueInsights}
        footerSlogan={posterData.footerSlogan}
      />
    </div>
  );
};
