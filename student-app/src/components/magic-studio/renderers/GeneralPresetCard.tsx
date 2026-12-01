/**
 * GeneralPresetCard.tsx
 * Versatile renderer for MindMap, ELI5 Analogy, Deep-Dive, and 3D Visual models.
 * Strict < 300 LOC cap and clean presentation layout.
 */
import React from "react";
import { MagicStudioResult } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface GeneralPresetCardProps {
  result: MagicStudioResult;
}

export const GeneralPresetCard: React.FC<GeneralPresetCardProps> = ({ result }) => {
  const { presetId, markdownContent, structuredData } = result;

  // 1. ELI5 View
  if (presetId === "eli5" && structuredData?.eli5Story) {
    const { analogyTitle, story, takeaways } = structuredData.eli5Story;
    return (
      <div className="w-full space-y-3 text-left">
        <div className="p-4 bg-amber-50/80 border border-amber-200/90 rounded-2xl space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xl">🧸</span>
            <h4 className="text-sm font-bold text-amber-950">{analogyTitle}</h4>
          </div>
          <p className="text-xs text-amber-900 leading-relaxed font-sans">{story}</p>
        </div>

        {takeaways && takeaways.length > 0 && (
          <div className="p-3 bg-white border border-slate-200/90 rounded-2xl space-y-1.5 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">
              Key 1-Line Takeaways:
            </span>
            <ul className="space-y-1 pl-4 list-disc text-xs text-slate-700">
              {takeaways.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  // 2. Deep Dive View
  if (presetId === "deepdive" && structuredData?.deepdive) {
    const { observation, scientificQuestion, derivationProof, coreLaw } = structuredData.deepdive;
    return (
      <div className="w-full space-y-2.5 text-left">
        <div className="p-3 bg-teal-50/70 border border-teal-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold text-teal-800 uppercase">1. Observation</span>
          <div className="text-xs text-teal-950">{observation}</div>
        </div>
        <div className="p-3 bg-cyan-50/70 border border-cyan-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold text-cyan-800 uppercase">2. Why? (Core Question)</span>
          <div className="text-xs text-cyan-950">{scientificQuestion}</div>
        </div>
        <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold text-slate-800 uppercase">3. Derivation Proof</span>
          <div className="text-xs text-slate-700 leading-relaxed"><MathRenderer text={derivationProof} isLightBg={true} /></div>
        </div>
        <div className="p-3 bg-indigo-50/70 border border-indigo-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold text-indigo-800 uppercase">4. Fundamental Law</span>
          <div className="text-xs font-bold text-indigo-950"><MathRenderer text={coreLaw} isLightBg={true} /></div>
        </div>
      </div>
    );
  }

  // 3. 3D Visual View
  if (presetId === "visual") {
    return (
      <div className="w-full space-y-3 text-left">
        {structuredData?.visualImageUrl ? (
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#0A1B16] shadow-sm">
            <img
              src={structuredData.visualImageUrl}
              alt="3D Scientific Model"
              className="w-full h-56 sm:h-64 object-contain mx-auto"
            />
            <span className="absolute bottom-2 right-2 bg-slate-900/80 text-white text-[9px] font-bold px-2 py-0.5 rounded-full border border-slate-700">
              3D Octane Model
            </span>
          </div>
        ) : null}
        <div className="p-3.5 bg-white border border-slate-200/90 rounded-2xl shadow-2xs text-xs text-slate-700 leading-relaxed">
          <MathRenderer text={markdownContent} isLightBg={true} />
        </div>
      </div>
    );
  }

  // 4. Default MindMap / Structured Markdown
  return (
    <div className="w-full p-4 bg-white border border-slate-200/90 rounded-2xl shadow-2xs text-left text-xs text-slate-700 leading-relaxed">
      <MathRenderer text={markdownContent} isLightBg={true} />
    </div>
  );
};

export default GeneralPresetCard;
