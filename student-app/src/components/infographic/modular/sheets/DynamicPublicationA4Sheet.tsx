import React from "react";
import { Lightbulb, Star, Award, ArrowRight, CheckCircle2 } from "lucide-react";
import { UnifiedPosterData } from "../../../../types/unifiedInfographicTypes";
import { A4ModuleRenderer } from "./A4ModuleRenderer";
import { HybridVisualCenterpiece } from "../schematics/HybridVisualCenterpiece";
import { renderKatexNode } from "../../katexUtils";

export interface DynamicPublicationA4SheetProps {
  data: UnifiedPosterData;
  posterRef?: React.RefObject<HTMLDivElement | null>;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
  onStartLecture?: (topic: string) => void;
  onOpenZoom?: (imageUrl: string) => void;
}

/**
 * Dynamic Publication A4 Sheet:
 * Publication-grade, zero-whitespace 820px × 1160px revision sheet.
 * Dense Bento grid architecture:
 * - Row 1: Big Picture Overview + Hero Centerpiece Schematic Diagram
 * - Row 2: Master Formulas Matrix + Critical Contrast / Analogy Table
 * - Row 3: High-Yield Exam Traps & Reality Checks + Real-World Applications
 * - Row 4: High-Value Exam Insights & Strategic Rules (Zero text overlap)
 * - Row 5: Rapid Recall Memory Chain + Dark Navy Footer Bar
 */
export const DynamicPublicationA4Sheet: React.FC<DynamicPublicationA4SheetProps> = ({
  data,
  posterRef,
  renderKatex = renderKatexNode,
  onOpenZoom,
}) => {
  const { heroHeader, modules, bottomBar, domain } = data;

  const mod1 = modules?.[0];
  const mod2 = modules?.[1];
  const mod3 = modules?.[2];
  const mod4 = modules?.[3];
  const mod5 = modules?.[4];

  const insights = bottomBar.highValueInsights || [
    "Always verify underlying physical and chemical boundary constraints before calculation.",
    "Pay strict attention to directional sign conventions and standard SI dimensions.",
    "Evaluate limiting cases at extreme parameters to confirm equation validity.",
  ];

  return (
    <div
      ref={posterRef}
      data-poster-root="true"
      className="w-[820px] min-w-[820px] max-w-[820px] h-[1160px] min-h-[1160px] max-h-[1160px] bg-white text-slate-900 rounded-3xl border border-slate-200/90 shadow-2xl p-3 flex flex-col justify-between gap-1.5 relative overflow-hidden box-border font-sans select-none"
      style={{ width: "820px", height: "1160px", maxHeight: "1160px", aspectRatio: "820 / 1160" }}
    >
      {/* 1. Top Header Banner */}
      <div className="w-full bg-[#0B2545] rounded-xl px-4 py-2 text-white flex items-center justify-between text-center relative border border-slate-900 shrink-0">
        <div className="w-32 text-left italic text-[10.5px] font-serif leading-tight text-sky-200 hidden sm:block">
          <span>Simple Rules</span>
          <span className="block text-sky-400 font-sans">➔</span>
          <span className="text-amber-200 font-semibold">Systematic Logic</span>
        </div>

        <div className="flex-1 px-2">
          <h2 className="text-[10px] font-black tracking-widest text-sky-200 uppercase">
            COMPLETE REVISION CHEAT SHEET • {domain.toUpperCase()}
          </h2>
          <h1 className="text-xl sm:text-[22px] font-black tracking-tight text-white uppercase leading-none my-0.5">
            {heroHeader.title}
          </h1>
          <p className="text-[9.5px] text-sky-100/90 font-medium max-w-xl mx-auto leading-tight truncate">
            {heroHeader.subtitle || "Axiomatic taxonomy, governing principles, and examination traps distilled for rapid mastery."}
          </p>
        </div>

        <div className="w-32 text-right italic text-[10.5px] font-serif leading-tight text-sky-200 hidden sm:block">
          <span>Identify</span>
          <span className="block text-sky-400 font-sans">➔ Connect</span>
          <span className="text-emerald-300 font-semibold">➔ Master</span>
        </div>
      </div>

      {/* 2. Compact Bento Grid Architecture (No White Voids!) */}
      <div className="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden justify-between">
        {/* Row 1: Big Picture Overview + Hero Schematic Diagram */}
        <div className="grid grid-cols-2 gap-2 flex-1 min-h-[190px]">
          {/* Left: Module 1 (The Big Picture / Concept Architecture) */}
          <div className="h-full flex flex-col">
            {mod1 ? (
              <A4ModuleRenderer mod={mod1} domain={domain} renderKatex={renderKatex} />
            ) : (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                Concept Overview
              </div>
            )}
          </div>

          {/* Right: Centerpiece Hybrid Visual Diagram (3D Render + Vector Schematic) */}
          <div className="bg-slate-50/90 border border-slate-200/90 rounded-xl p-1.5 h-full flex flex-col justify-between overflow-hidden">
            <HybridVisualCenterpiece
              chapterTitle={heroHeader.title}
              domain={domain}
              moduleTitle={mod1?.title || ""}
              onOpenZoom={onOpenZoom}
            />
          </div>
        </div>

        {/* Row 2: Module 2 (Governing Formulas) + Module 3 (Critical Contrast / Analogy Table) */}
        <div className="grid grid-cols-2 gap-2 flex-1 min-h-[175px]">
          <div className="h-full">
            {mod2 && <A4ModuleRenderer mod={mod2} domain={domain} renderKatex={renderKatex} />}
          </div>
          <div className="h-full">
            {mod3 && <A4ModuleRenderer mod={mod3} domain={domain} renderKatex={renderKatex} />}
          </div>
        </div>

        {/* Row 3: Module 4 (Exam Traps & Reality Checks) + Module 5 (Real-World Demonstrations) */}
        <div className="grid grid-cols-2 gap-2 flex-1 min-h-[175px]">
          <div className="h-full">
            {mod4 && <A4ModuleRenderer mod={mod4} domain={domain} renderKatex={renderKatex} />}
          </div>
          <div className="h-full">
            {mod5 && <A4ModuleRenderer mod={mod5} domain={domain} renderKatex={renderKatex} />}
          </div>
        </div>

        {/* Row 4: High-Value Exam Insights & Strategic Rules */}
        <div className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-2.5 py-1.5 shadow-2xs text-left shrink-0">
          <div className="flex items-center gap-1.5 text-[#0B3B60] mb-1">
            <span className="bg-[#0B3B60] text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase leading-none shrink-0">
              ★
            </span>
            <h3 className="text-[9.5px] font-black uppercase text-slate-900 tracking-tight leading-normal">
              HIGH-VALUE EXAM INSIGHTS & STRATEGIC RULES
            </h3>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[8px] text-slate-700 leading-tight">
            {insights.slice(0, 3).map((ins, i) => (
              <div key={i} className="flex items-start gap-1 bg-white p-1 rounded-md border border-slate-200/80">
                <CheckCircle2 className="w-3 h-3 text-[#796AEF] shrink-0 mt-0.5" />
                <span className="line-clamp-2">{ins}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Bottom Exam Memory Chain & Slogan Bar */}
      <div className="w-full space-y-1 shrink-0 text-left pt-0.5 border-t border-slate-100">
        {/* Rapid Recall Strip */}
        {bottomBar.memoryChain && bottomBar.memoryChain.length > 0 && (
          <div className="px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-1 text-xs min-h-[42px]">
            <div className="flex items-center gap-1 text-[9px] font-mono font-bold uppercase text-slate-600 shrink-0">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>RAPID RECALL:</span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto min-w-0">
              {bottomBar.memoryChain.slice(0, 6).map((item, idx) => (
                <React.Fragment key={idx}>
                  <div className="shrink-0 px-2 py-0.5 rounded bg-white border border-slate-200 text-center shadow-3xs flex flex-col justify-center min-h-[32px]">
                    <span className="text-[8px] font-mono font-bold uppercase text-indigo-700 block leading-tight">
                      {item.label}
                    </span>
                    {item.formulaOrRule && (
                      <span className="text-[7.5px] font-semibold text-slate-700 block leading-tight mt-0.5 whitespace-nowrap">
                        {item.formulaOrRule}
                      </span>
                    )}
                  </div>
                  {idx < Math.min(bottomBar.memoryChain.length, 6) - 1 && (
                    <ArrowRight className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Dark Navy Bar with Cartoon Pill */}
        <div className="w-full bg-[#0B2545] rounded-xl px-3 py-1.5 text-white flex items-center justify-between gap-2 border border-slate-900">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="p-0.5 rounded bg-amber-400/20 text-amber-300 shrink-0">
              <Lightbulb className="w-3 h-3 fill-amber-300" />
            </span>
            <span className="text-[9.5px] font-bold text-sky-100 truncate block">
              {bottomBar.footerSlogan || "QUICK TRICK: “UNDERSTAND THE CONCEPT ➔ SEE THE CONNECTION ➔ SCORE BETTER”"}
            </span>
          </div>

          <div className="shrink-0 bg-white text-slate-900 px-2.5 py-0.5 rounded-full shadow-md transform rotate-[-2deg] border border-amber-300">
            <span className="text-[8px] font-black text-[#0B2545] tracking-tight block whitespace-nowrap">
              {domain === "chemistry"
                ? "Predict • Balance • Master!"
                : domain === "physics"
                ? "Vectors • Laws • Intuition!"
                : domain === "biology"
                ? "Pathways • Cells • Systems!"
                : "Analyze • Derive • Conquer!"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
