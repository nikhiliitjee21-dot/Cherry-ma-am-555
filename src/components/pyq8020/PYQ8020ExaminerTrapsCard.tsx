import React from "react";
import { AlertTriangle } from "lucide-react";
import { PYQ8020AnalysisReport } from "../../types";

interface PYQ8020ExaminerTrapsCardProps {
  topTrapsToAvoid: NonNullable<PYQ8020AnalysisReport["topTrapsToAvoid"]>;
}

export const PYQ8020ExaminerTrapsCard: React.FC<PYQ8020ExaminerTrapsCardProps> = ({
  topTrapsToAvoid,
}) => {
  if (!topTrapsToAvoid || topTrapsToAvoid.length === 0) return null;

  return (
    <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-800/40 space-y-3">
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-amber-400" />
        <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider">
          Top Board Examiner Traps to Avoid in Exam Hall
        </h4>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {topTrapsToAvoid.map((item, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
            <div className="text-[10px] font-bold text-slate-400 uppercase">
              {item.topic}
            </div>
            <div className="text-xs font-semibold text-rose-300">
              ⚠️ {item.trap}
            </div>
            <div className="text-xs text-emerald-300/90">
              💡 <strong>Fix:</strong> {item.fix}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
