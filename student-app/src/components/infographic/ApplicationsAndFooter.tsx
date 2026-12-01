import React from "react";
import { renderTextWithKatex } from "./katexUtils";

export interface ExamTrapItem {
  trapTitle: string;
  wrongConcept: string;
  correctConcept: string;
  examTip?: string;
}

export interface ApplicationItem {
  title: string;
  explanation: string;
  type?: string;
}

export interface ApplicationsAndFooterProps {
  examTrapsData: ExamTrapItem[];
  applicationsSection?: {
    title?: string;
    items?: ApplicationItem[];
  };
  mnemonicAcronym?: string;
  mnemonicExplanation?: string;
  cleanGrade: string;
  cleanSubject: string;
}

export const ApplicationsAndFooter: React.FC<ApplicationsAndFooterProps> = ({
  examTrapsData,
  applicationsSection,
  mnemonicAcronym,
  mnemonicExplanation,
  cleanGrade,
  cleanSubject,
}) => {
  const apps = applicationsSection?.items || [
    {
      title: "Industrial Synthesis",
      explanation: "High-yield commercial manufacturing & catalytic conversion.",
      type: "tech",
    },
    {
      title: "Laboratory Analysis",
      explanation: "Quantitative titration, solubility & precipitation tests.",
      type: "lab",
    },
    {
      title: "Environmental & Tech",
      explanation: "Green chemistry pathways and energy-efficient systems.",
      type: "nature",
    },
  ];

  return (
    <>
      <div className="grid grid-cols-12 gap-3.5 items-stretch">
        {/* Bottom-Left: Exam Traps & Silly Mistake Alerts */}
        <div className="col-span-6 rounded-2xl border border-rose-200 bg-rose-50/25 p-3 flex flex-col justify-between gap-2 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="px-3 py-0.5 rounded-md bg-rose-700 text-white text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-xs">
              <span>⚠️</span>
              <span>EXAM TRAPS & SILLY MISTAKE ALERTS</span>
            </span>
            <span className="text-[9.5px] font-semibold text-rose-800 uppercase tracking-tight">
              Top Scoring Red Flags
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {examTrapsData.map((trap, tIdx) => (
              <div
                key={tIdx}
                className="p-2 rounded-xl bg-white border border-rose-100 shadow-xs flex flex-col gap-1 text-[10.5px]"
              >
                <div className="font-bold text-rose-950 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0" />
                  <span className="truncate">{trap.trapTitle}</span>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-[10px] leading-tight">
                  <div className="p-1 rounded-lg bg-red-50 text-rose-900 border border-red-100 flex items-start gap-1">
                    <span className="font-bold text-red-600 shrink-0">❌</span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: renderTextWithKatex(trap.wrongConcept),
                      }}
                    />
                  </div>
                  <div className="p-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-100 flex items-start gap-1">
                    <span className="font-bold text-emerald-600 shrink-0">✅</span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: renderTextWithKatex(trap.correctConcept),
                      }}
                    />
                  </div>
                </div>

                {trap.examTip && (
                  <div className="text-[9.5px] text-slate-600 italic font-mono flex items-center gap-1 pt-0.5">
                    <span className="font-bold text-amber-600 shrink-0">💡 Tip:</span>
                    <span
                      className="truncate"
                      dangerouslySetInnerHTML={{
                        __html: renderTextWithKatex(trap.examTip),
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom-Right: Practical Applications */}
        <div className="col-span-6 rounded-2xl border border-emerald-200 bg-emerald-50/20 p-3 flex flex-col justify-between gap-2 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="px-3 py-0.5 rounded-md bg-emerald-700 text-white text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-xs">
              <span>🌍</span>
              <span>{applicationsSection?.title || "PRACTICAL APPLICATIONS & MODERN RELEVANCE"}</span>
            </span>
            <span className="text-[9.5px] font-semibold text-emerald-800 uppercase tracking-tight">
              Dual-Lens Impact
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {apps.map((app, idx) => (
              <div
                key={idx}
                className="col-span-1 p-2 rounded-xl bg-white border border-slate-100 shadow-xs flex flex-col justify-between gap-1 text-center"
              >
                <div className="text-[10px] font-bold text-emerald-900 line-clamp-1">
                  {app.title}
                </div>

                <div className="w-full h-10 flex items-center justify-center">
                  {idx === 0 ? (
                    <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-sm text-emerald-700">
                      🏭
                    </div>
                  ) : idx === 1 ? (
                    <div className="w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center text-sm text-sky-700">
                      🧪
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center text-sm text-amber-700">
                      ⚡
                    </div>
                  )}
                </div>

                <p
                  className="text-[9px] text-slate-600 leading-tight"
                  dangerouslySetInnerHTML={{
                    __html: renderTextWithKatex(app.explanation),
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mnemonic & Golden Rule Ribbon */}
      {mnemonicAcronym && (
        <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-100 border border-amber-300 shadow-xs flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2.5 py-0.5 rounded-lg bg-amber-600 text-white font-mono font-bold text-[10.5px] uppercase tracking-wider shrink-0 flex items-center gap-1 shadow-xs">
              <span>🧠</span>
              <span>RECALL HOOK:</span>
              <span className="text-yellow-200">{mnemonicAcronym}</span>
            </span>
            <span
              className="text-amber-950 font-medium text-[11px] truncate"
              dangerouslySetInnerHTML={{
                __html: renderTextWithKatex(mnemonicExplanation || ""),
              }}
            />
          </div>

          <div className="flex items-center gap-1 text-[10px] text-amber-900 font-semibold shrink-0">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>10-Sec Instant Recall</span>
          </div>
        </div>
      )}

      {/* Footer Ribbon */}
      <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[9px] font-bold">
            🌐
          </div>
          <span className="font-semibold text-slate-700">Cherry AI Classroom</span>
          <span className="text-slate-400">|</span>
          <span>1-Page Visual Concept & High-Yield Revision Studio</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold font-mono text-[10px]">
            {cleanGrade} • {cleanSubject}
          </span>
        </div>
      </div>
    </>
  );
};
