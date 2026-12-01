import React from "react";
import { Sparkles, AlertTriangle, Lightbulb, GraduationCap, Printer, X, FlaskConical, Layers, BookOpen, Target } from "lucide-react";
import { ConceptInfographicData } from "../../../types";
import { renderKatexNode } from "../katexUtils";

export interface UniversalBentoPosterSheetProps {
  data: ConceptInfographicData;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
  onStartLecture?: (topicName: string) => void;
  onClose?: () => void;
  onPrint?: () => void;
  posterRef?: React.RefObject<HTMLDivElement | null>;
}

export const UniversalBentoPosterSheet: React.FC<UniversalBentoPosterSheetProps> = ({
  data,
  renderKatex = renderKatexNode,
  onStartLecture,
  onClose,
  onPrint,
  posterRef,
}) => {
  const mainTitle = data.mainTitle || data.metadata?.title || "Visual Concept Infographic";
  const subtitle = data.definitionPill || data.metadata?.subtitle || "Essential first-principles summary & revision.";
  const subjectBadge = data.header?.subject || data.metadata?.subjectBadge || "SCIENCE";
  const gradeBadge = data.header?.grade || data.metadata?.gradeBadge || "CLASS 10";
  const chapterBadge = data.header?.chapter || data.metadata?.chapterBadge || mainTitle;

  return (
    <div
      ref={posterRef}
      data-poster-root="true"
      className="w-[820px] min-w-[820px] max-w-[820px] min-h-[1160px] bg-white text-slate-900 rounded-3xl border border-slate-200/90 shadow-2xl p-5 sm:p-6 flex flex-col justify-between gap-3 relative overflow-hidden box-border font-sans select-none"
      style={{ width: "820px", minHeight: "1160px", aspectRatio: "820 / 1160" }}
    >
      {/* 1. Top Badges & Control Bar */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#796AEF] animate-pulse shrink-0" />
          <span className="font-extrabold uppercase tracking-wider text-slate-800 text-[11px]">
            {subjectBadge} • {gradeBadge}
          </span>
          <span className="text-slate-300">|</span>
          <span className="font-semibold text-slate-500 text-[11px] truncate max-w-[280px]">
            {chapterBadge}
          </span>
        </div>
        <div className="flex items-center gap-2" data-html2canvas-ignore="true">
          {onStartLecture && (
            <button
              type="button"
              onClick={() => onStartLecture(mainTitle)}
              className="px-3 py-1 bg-[#796AEF] hover:bg-[#6858e0] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              <GraduationCap className="w-3.5 h-3.5 shrink-0" />
              <span>Start Live Lecture</span>
            </button>
          )}
          {onPrint && (
            <button
              type="button"
              onClick={onPrint}
              className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl cursor-pointer active:scale-95 transition-all"
              title="Print Cheat Sheet"
            >
              <Printer className="w-4 h-4" />
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 cursor-pointer active:scale-95 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Hero Title & Subtitle Banner */}
      <div className="bg-gradient-to-r from-indigo-50/90 via-purple-50/40 to-indigo-50/90 p-4 rounded-2xl border border-indigo-100/90 text-left relative overflow-hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 max-w-[620px]">
            <span className="text-[10px] font-black tracking-widest text-[#796AEF] uppercase bg-white/80 px-2 py-0.5 rounded-md border border-indigo-100 inline-block">
              {data.metadata?.tagBadge || "HIGH-YIELD VISUAL CHEAT SHEET"}
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight uppercase">
              {mainTitle}
            </h1>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              {subtitle}
            </p>
          </div>
          {data.metadata?.moleculeFormulaLatex && (
            <div className="bg-white/95 px-3 py-2 rounded-xl border border-indigo-200/80 shadow-2xs text-center shrink-0">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Key Formula</span>
              <div className="text-sm font-bold text-[#796AEF] mt-0.5">
                {renderKatex(data.metadata.moleculeFormulaLatex)}
              </div>
              {data.metadata?.relativeMassOrWeight && (
                <span className="text-[10px] font-semibold text-slate-500 block mt-0.5">
                  {data.metadata.relativeMassOrWeight}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 3. 2-Column Overview Bento Grid */}
      {data.overviewSection && (
        <div className="grid grid-cols-2 gap-2.5 text-left items-stretch">
          {/* Card 1: Occurrence / Taxonomy */}
          <div className="bg-slate-50/90 border border-slate-200/90 rounded-2xl p-3 space-y-2 flex flex-col justify-between">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200/60 pb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
              <span>{data.overviewSection.card1_occurrence.cardTitle}</span>
            </h3>
            <div className="space-y-1.5 flex-1">
              {data.overviewSection.card1_occurrence.bullets.map((b, i) => (
                <div key={i} className="text-[11px] text-slate-700 leading-snug bg-white/70 p-1.5 rounded-lg border border-slate-100">
                  <span className="font-bold text-slate-900">{b.label}: </span>
                  <span>{b.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Forms / Regimes */}
          <div className="bg-slate-50/90 border border-slate-200/90 rounded-2xl p-3 space-y-2 flex flex-col justify-between">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200/60 pb-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{data.overviewSection.card2_forms.cardTitle}</span>
            </h3>
            <div className="space-y-1.5 flex-1">
              {data.overviewSection.card2_forms.items.slice(0, 4).map((item) => (
                <div key={item.id} className="text-[11px] bg-white p-1.5 rounded-lg border border-slate-200/60 shadow-2xs flex items-center justify-between gap-1.5">
                  <div className="truncate">
                    <span className="font-bold text-slate-900">{item.name}</span>
                    <span className="text-slate-600 ml-1 text-[10px]">— {item.description}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[9px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded-md shrink-0">
                      {item.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Lab Prep / Core Governing Derivation Card */}
      {data.labOrPrepSection && (
        <div className="bg-indigo-50/40 border border-indigo-100/90 rounded-2xl p-3 text-left space-y-2">
          <div className="flex items-center justify-between border-b border-indigo-100/70 pb-1">
            <h3 className="text-xs font-black text-[#796AEF] uppercase tracking-wider flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
              <span>{data.labOrPrepSection.sectionTitle}</span>
            </h3>
            {data.labOrPrepSection.reactantsOrInputs && (
              <span className="text-[10px] text-slate-600 font-semibold truncate max-w-[340px]">
                {data.labOrPrepSection.reactantsOrInputs}
              </span>
            )}
          </div>
          {data.labOrPrepSection.reactionEquationLatex && (
            <div className="bg-white p-2.5 rounded-xl border border-indigo-100 shadow-2xs font-mono text-center overflow-x-auto">
              <div className="text-sm font-bold text-slate-900 inline-block">
                {renderKatex(data.labOrPrepSection.reactionEquationLatex, true)}
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
            {data.labOrPrepSection.precautionsAndDrying && (
              <div className="bg-white/80 p-1.5 rounded-lg border border-indigo-100/70">
                <span className="font-bold text-slate-900">Precaution: </span>
                <span>{data.labOrPrepSection.precautionsAndDrying}</span>
              </div>
            )}
            {data.labOrPrepSection.collectionMethod && (
              <div className="bg-white/80 p-1.5 rounded-lg border border-indigo-100/70">
                <span className="font-bold text-slate-900">Collection: </span>
                <span>{data.labOrPrepSection.collectionMethod}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. Industrial Process / Equilibrium Section (If Available) */}
      {data.manufactureOrProcessSection && (
        <div className="bg-emerald-50/40 border border-emerald-100/90 rounded-2xl p-3 text-left space-y-2">
          <div className="flex items-center justify-between border-b border-emerald-100/70 pb-1">
            <h3 className="text-xs font-black text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{data.manufactureOrProcessSection.sectionTitle}</span>
            </h3>
            {data.manufactureOrProcessSection.reactantsRatio && (
              <span className="text-[10px] text-emerald-800 font-semibold">
                Ratio: {data.manufactureOrProcessSection.reactantsRatio}
              </span>
            )}
          </div>
          {data.manufactureOrProcessSection.reactionEquationLatex && (
            <div className="bg-white p-2 rounded-xl border border-emerald-100 text-center font-mono">
              <div className="text-sm font-bold text-emerald-950 inline-block">
                {renderKatex(data.manufactureOrProcessSection.reactionEquationLatex, true)}
              </div>
            </div>
          )}
          {data.manufactureOrProcessSection.favourableConditions && (
            <div className="grid grid-cols-4 gap-1.5 text-center">
              {data.manufactureOrProcessSection.favourableConditions.map((c, i) => (
                <div key={i} className="bg-white/90 p-1 rounded-lg border border-emerald-100 text-[10px]">
                  <span className="font-bold text-emerald-900 block">{c.parameter}</span>
                  <span className="text-emerald-700 font-semibold truncate block">{c.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. 4 Scenario Case Studies (If Available) */}
      {data.caseStudies && data.caseStudies.length > 0 && (
        <div className="space-y-1.5 text-left">
          <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-600 flex items-center gap-1">
            <Target className="w-3 h-3 text-[#796AEF]" />
            <span>Scenario Case Studies & Problem Archetypes</span>
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {data.caseStudies.slice(0, 4).map((c, i) => (
              <div key={i} className="bg-slate-50 p-2 rounded-xl border border-slate-200/70 text-[11px] space-y-0.5">
                <span className="font-bold text-slate-900 block truncate">
                  Case {c.caseNumber || i + 1}: {c.title}
                </span>
                <p className="text-[10px] text-slate-600 line-clamp-2">{c.observation || c.explanation}</p>
                {c.conditionLatex && (
                  <div className="text-[10px] font-mono text-indigo-700 pt-0.5">
                    {renderKatex(c.conditionLatex)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. Exam Pitfalls & Silly Mistakes Box */}
      {data.examTrapsSection && (
        <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-3 text-left space-y-2">
          <h3 className="text-xs font-bold text-rose-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-rose-200/60 pb-1">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
            <span>{data.examTrapsSection.title || "EXAM PITFALLS & SILLY MISTAKES"}</span>
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {data.examTrapsSection.traps.slice(0, 3).map((trap: any, idx: number) => (
              <div key={idx} className="bg-white p-2 rounded-xl border border-rose-100 shadow-2xs text-[11px] space-y-0.5">
                <p className="text-rose-700 font-bold leading-tight">❌ {trap.misconception}</p>
                <p className="text-emerald-700 font-medium leading-tight">✅ {trap.correction || trap.correctConcept}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. Mnemonic Memory Hook Bar */}
      {data.mnemonicSection && (
        <div className="bg-amber-50 border border-amber-200/90 rounded-2xl p-2.5 flex items-center justify-between text-xs text-left">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 bg-amber-500 text-white font-black rounded-lg text-xs shrink-0 tracking-wider">
              {data.mnemonicSection.acronym}
            </span>
            <span className="text-amber-950 font-medium text-[11px] truncate">
              {data.mnemonicSection.explanation}
            </span>
          </div>
          <span className="text-[9px] text-amber-700 font-bold uppercase tracking-wider shrink-0 bg-amber-100/70 px-2 py-0.5 rounded-full">
            10-Sec Recall Hook
          </span>
        </div>
      )}

      {/* 9. Golden Exam Footer Note */}
      {data.footerNote && (
        <div className="text-center pt-1 border-t border-slate-100 text-[10px] text-slate-500 font-medium italic">
          📌 {data.footerNote}
        </div>
      )}
    </div>
  );
};
