import React from "react";
import { Star, ShieldAlert, ArrowRight, Award } from "lucide-react";
import { UnifiedBottomBar } from "../../../types/unifiedInfographicTypes";

export interface InfographicExamChainFooterProps {
  bottomBar: UnifiedBottomBar;
}

export const InfographicExamChainFooter: React.FC<InfographicExamChainFooterProps> = ({
  bottomBar,
}) => {
  return (
    <div className="space-y-3 pt-2">
      {/* 1. Connected Memory Chain Strip */}
      {bottomBar.memoryChain && bottomBar.memoryChain.length > 0 && (
        <div className="p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs space-y-1.5">
          <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase text-slate-500 tracking-wider">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>EXAM MEMORY CHAIN STRIP</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {bottomBar.memoryChain.map((item, idx) => (
              <React.Fragment key={idx}>
                <div className="shrink-0 p-2 rounded-lg bg-slate-50 border border-slate-200 text-center min-w-[100px] shadow-3xs">
                  <span className="text-[10px] font-mono font-bold uppercase text-indigo-700 block">
                    {item.label}
                  </span>
                  {item.formulaOrRule && (
                    <span className="text-[10.5px] font-semibold text-slate-700">
                      {item.formulaOrRule}
                    </span>
                  )}
                </div>
                {idx < bottomBar.memoryChain.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* 2. High-Value Insights Box */}
      {bottomBar.highValueInsights && bottomBar.highValueInsights.length > 0 && (
        <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 shadow-2xs space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>HIGH-VALUE EXAM INSIGHTS & PITFALLS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-800">
            {bottomBar.highValueInsights.map((ins, i) => (
              <div
                key={i}
                className="flex items-start gap-1.5 p-2 rounded-lg bg-white border border-amber-200/60 leading-snug shadow-3xs"
              >
                <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{ins}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Bottom Dark Slogan Banner */}
      {bottomBar.footerSlogan && (
        <div className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#071D3A] via-[#0A2A54] to-[#071D3A] text-white text-center shadow-xs">
          <span className="text-xs sm:text-sm font-black tracking-wide uppercase font-sans">
            {bottomBar.footerSlogan}
          </span>
        </div>
      )}
    </div>
  );
};
