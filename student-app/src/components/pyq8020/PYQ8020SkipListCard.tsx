import React from "react";
import { AlertTriangle, Clock, ArrowRight, ShieldCheck } from "lucide-react";
import { SkipOrDoLaterItem } from "../../types";

interface PYQ8020SkipListCardProps {
  skipList?: SkipOrDoLaterItem[];
}

export const PYQ8020SkipListCard: React.FC<PYQ8020SkipListCardProps> = ({ skipList = [] }) => {
  if (!skipList || skipList.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/60 text-center text-slate-400 text-xs">
        No topics flagged to skip or defer.
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/40 via-slate-900 to-amber-950/40 border border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <h4 className="text-sm font-bold text-white tracking-wide">
              The 'Skip or Do Later' List (Low-ROI Time Traps)
            </h4>
          </div>
          <p className="text-xs text-slate-300">
            These topics consume 10–20 hours of tedious struggle but carry very few marks or appear only in rare optional choices. Defer them until core topics are 100% mastered.
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-xs font-mono font-bold text-rose-300 shrink-0">
          <Clock className="w-3.5 h-3.5" />
          <span>Save ~25 Study Hours</span>
        </div>
      </div>

      {/* Skip Cards List */}
      <div className="space-y-3">
        {skipList.map((item, idx) => (
          <div
            key={`skip-item-${idx}`}
            className="p-4 rounded-2xl bg-slate-900/80 border border-rose-500/20 hover:border-rose-500/40 transition-all space-y-3 text-left"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                <h5 className="text-sm font-bold text-slate-100">{item.topicName}</h5>
              </div>
              <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700 w-fit">
                {item.chapterName}
              </span>
            </div>

            {/* Why Defer */}
            <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-900/30 text-xs text-rose-200/90 space-y-1">
              <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-rose-400 block">
                ⚠️ Why Defer or Skip:
              </span>
              <p className="leading-relaxed font-sans">{item.reasonToDefer}</p>
            </div>

            {/* What to study instead */}
            {item.alternativePriority && (
              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/30 text-xs text-emerald-200/90 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-emerald-400 block">
                    ✨ High-Yield Alternative to Master First:
                  </span>
                  <p className="leading-relaxed font-sans">{item.alternativePriority}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PYQ8020SkipListCard;
