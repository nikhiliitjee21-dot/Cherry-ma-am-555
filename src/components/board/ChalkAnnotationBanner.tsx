/**
 * ChalkAnnotationBanner.tsx
 * Live chalkboard callout banner that activates when Cherry circles a variable/term.
 *
 * Strict < 65 LOC, 100% modular architecture.
 */
import React from "react";
import { useChalkAnnotations } from "./chalkAnnotationStore";
import { ChalkCircleSvg } from "./ChalkCircleSvg";

export interface ChalkAnnotationBannerProps {
  isLightBg?: boolean;
}

export const ChalkAnnotationBanner: React.FC<ChalkAnnotationBannerProps> = React.memo(({
  isLightBg = false,
}) => {
  const annotations = useChalkAnnotations();

  if (annotations.length === 0) return null;

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 mb-3 rounded-xl border backdrop-blur-xs animate-fade-in shadow-xs transition-all duration-300 ${
        isLightBg
          ? "bg-amber-500/10 border-amber-500/30 text-amber-900"
          : "bg-amber-400/10 border-amber-400/30 text-amber-300"
      }`}
    >
      <span className="text-[11px] font-mono font-bold tracking-wider uppercase flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        🖍️ CHERRY'S CHALK FOCUS:
      </span>

      <div className="flex flex-wrap items-center gap-3">
        {annotations.map((annot, aIdx) => (
          <ChalkCircleSvg
            key={`annot-${aIdx}-${annot.id || annot.term}`}
            color={annot.color}
            shape={annot.shape}
            label={annot.label}
            isLightBg={isLightBg}
          >
            <span className="text-sm font-mono tracking-wide px-1">{annot.term}</span>
          </ChalkCircleSvg>
        ))}
      </div>
    </div>
  );
});

export default ChalkAnnotationBanner;
