import React from "react";
import { renderKatexNode } from "../../katexUtils";

export interface FactorColumnItem {
  number: number;
  title: string;
  variableName?: string;
  relationLatex?: string;
  description: string;
  subPoints?: string[];
  hasMiniCurve?: boolean;
}

export interface InfographicFactorsAffectingStripProps {
  bannerTitle?: string;
  columns: FactorColumnItem[];
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

export const InfographicFactorsAffectingStrip: React.FC<InfographicFactorsAffectingStripProps> = ({
  bannerTitle = "FACTORS AFFECTING ANGLE OF DEVIATION (δ)",
  columns,
  renderKatex = renderKatexNode,
}) => {
  return (
    <div className="space-y-2 text-left text-xs">
      {/* Banner Title */}
      <div className="bg-[#0369a1] text-white px-3 py-1 rounded-lg text-center font-black tracking-wide uppercase text-[10.5px] shadow-3xs">
        {bannerTitle}
      </div>

      {/* 4-Column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 items-stretch">
        {columns.map((col, idx) => (
          <div
            key={idx}
            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between space-y-1.5 shadow-3xs hover:border-sky-300 transition-colors"
          >
            <div>
              <div className="flex items-center gap-1.5 pb-1 border-b border-slate-200/80">
                <span className="w-4 h-4 rounded-full bg-sky-700 text-white flex items-center justify-center text-[10px] font-black shrink-0">
                  {col.number}
                </span>
                <span className="font-bold text-slate-900 text-[11px] leading-tight truncate">
                  {col.title}
                </span>
              </div>

              {col.hasMiniCurve && (
                <div className="my-1.5 flex justify-center bg-white p-1 rounded-md border border-slate-200">
                  <svg width="120" height="48" viewBox="0 0 120 48" className="overflow-visible">
                    <line x1="15" y1="5" x2="15" y2="42" stroke="#64748B" strokeWidth="1.2" />
                    <line x1="15" y1="42" x2="110" y2="42" stroke="#64748B" strokeWidth="1.2" />
                    <path
                      d="M 22 10 Q 55 40 102 12"
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth="2"
                    />
                    <circle cx="58" cy="35" r="2.5" fill="#EF4444" />
                    <text x="5" y="15" fontSize="8" fill="#475569" fontWeight="bold">δ</text>
                    <text x="105" y="46" fontSize="8" fill="#475569" fontWeight="bold">i</text>
                    <text x="45" y="46" fontSize="7" fill="#DC2626" fontWeight="bold">δ_min</text>
                  </svg>
                </div>
              )}

              {col.relationLatex && (
                <div className="p-1 rounded bg-white border border-sky-100 text-center font-bold text-xs text-sky-950 my-1">
                  {renderKatex(col.relationLatex, false)}
                </div>
              )}

              <p className="text-[10px] text-slate-700 leading-snug pt-0.5">
                {col.description}
              </p>
            </div>

            {col.subPoints && col.subPoints.length > 0 && (
              <div className="pt-1 border-t border-slate-200/60 space-y-0.5 text-[9.5px] text-slate-600">
                {col.subPoints.map((sp, sIdx) => (
                  <div key={sIdx} className="leading-tight">
                    • {sp}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
