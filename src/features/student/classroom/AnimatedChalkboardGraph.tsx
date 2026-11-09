import React from "react";
import { useGraphAnimation } from "../../../components/chalkboardGraph/useGraphAnimation";
import { GraphFormulaBar } from "../../../components/chalkboardGraph/GraphFormulaBar";
import { GraphSvgBoard } from "../../../components/chalkboardGraph/GraphSvgBoard";
import { GraphControlFooter } from "../../../components/chalkboardGraph/GraphControlFooter";

export const AnimatedChalkboardGraph: React.FC = () => {
  const {
    isAnimating,
    pathD,
    integralAreaD,
    currentMetrics,
    equationsHtml,
    togglePlayPause,
  } = useGraphAnimation();

  return (
    <div className="space-y-4">
      <GraphFormulaBar equationsHtml={equationsHtml} />
      <GraphSvgBoard
        pathD={pathD}
        integralAreaD={integralAreaD}
        currentMetrics={currentMetrics}
        equationsHtml={equationsHtml}
      />
      <GraphControlFooter
        isAnimating={isAnimating}
        onTogglePlayPause={togglePlayPause}
      />
    </div>
  );
};

export default AnimatedChalkboardGraph;
