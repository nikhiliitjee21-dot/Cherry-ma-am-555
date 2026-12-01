import React from "react";
import { Clock } from "lucide-react";
import { SmartExamDayTimeStrategy } from "./types";

interface PYQExamDayTimeStrategyProps {
  smartExamDayTimeStrategy: SmartExamDayTimeStrategy;
}

export const PYQExamDayTimeStrategy: React.FC<PYQExamDayTimeStrategyProps> = ({
  smartExamDayTimeStrategy,
}) => {
  return (
    <div className="bg-gradient-to-br from-[#0a3641] to-slate-900 text-white rounded-2xl p-6 sm:p-7 shadow-lg space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <Clock className="w-5 h-5 text-cyan-300" />
          <h3 className="text-sm sm:text-base font-black uppercase font-mono tracking-wider text-cyan-200">
            Smart Exam Day 3-Hour Time Execution Strategy
          </h3>
        </div>
        <span className="text-xs font-mono font-bold bg-cyan-400 text-slate-950 px-2.5 py-0.5 rounded-full">
          100/100 Protocol
        </span>
      </div>

      {/* 15 Mins Reading Strategy */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-cyan-300 font-mono uppercase tracking-wider">
          📖 15-Minute Reading Time Checklist (Before Writing):
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {smartExamDayTimeStrategy.readingTime15MinsPlan.map((plan, pIdx) => (
            <div key={pIdx} className="bg-white/5 border border-white/10 p-3 rounded-xl text-xs text-slate-200 leading-relaxed">
              <span className="font-bold text-cyan-400 mr-1 font-mono">0{pIdx + 1}.</span> {plan}
            </div>
          ))}
        </div>
      </div>

      {/* 5-Phase Section Order Roadmap */}
      <div className="space-y-2 pt-2">
        <div className="text-xs font-bold text-cyan-300 font-mono uppercase tracking-wider">
          🚀 Recommended Writing Phase Order:
        </div>
        <div className="space-y-2">
          {smartExamDayTimeStrategy.sectionOrderSuggestion.map((order, oIdx) => (
            <div key={oIdx} className="flex items-center gap-3 bg-white/5 border border-white/10 p-3 rounded-xl text-xs font-mono text-slate-200">
              <span className="w-6 h-6 rounded-lg bg-cyan-400 text-slate-950 font-black flex items-center justify-center shrink-0">
                {oIdx + 1}
              </span>
              <span className="leading-snug">{order}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
