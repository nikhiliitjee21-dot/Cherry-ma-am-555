import React from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { ParkedConcept } from "../../utils/studentProfileStore";

interface LearnerWeakTopicsTabProps {
  activeParked: ParkedConcept[];
  resolvedParked: ParkedConcept[];
  onResolve: (id: string) => void;
}

export const LearnerWeakTopicsTab: React.FC<LearnerWeakTopicsTabProps> = ({
  activeParked,
  resolvedParked,
  onResolve,
}) => {
  return (
    <div className="space-y-4">
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-amber-900">What are Parked Concepts?</h4>
          <p className="text-[11px] text-amber-800/90 mt-0.5 leading-relaxed">
            When you struggle with a specific derivation or question during Level 3 Walkthrough, Cherry Ma'am automatically tags it here so you can revisit it with a fresh mind without disrupting your class flow.
          </p>
        </div>
      </div>

      {activeParked.length === 0 ? (
        <div className="p-8 text-center text-slate-500 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2 opacity-80" />
          <p className="font-bold text-sm text-slate-800">No active parked concepts or weak topics!</p>
          <p className="text-xs mt-1 text-slate-500">You are executing all topics with 100% conceptual mastery. Keep it up! 🚀</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          <h3 className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">
            Active Topics Needing Revisit ({activeParked.length})
          </h3>
          {activeParked.map((concept, idx) => (
            <div
              key={concept.id ? `${concept.id}_${idx}` : `active_p_${idx}`}
              className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3 hover:border-indigo-300 transition-colors shadow-2xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">{concept.conceptName}</span>
                  <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[9px] font-mono font-semibold">
                    {concept.reason === "level3_failed" ? "Level-3 Walkthrough Revisit" : "Remedial Concept Fix"}
                  </span>
                </div>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Topic: <span className="text-indigo-600 font-semibold">{concept.topicName}</span> • Tagged: {new Date(concept.dateAdded).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => onResolve(concept.id)}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition-colors flex items-center gap-1 shrink-0 cursor-pointer shadow-xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark Mastered</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {resolvedParked.length > 0 && (
        <div className="space-y-2 pt-4 border-t border-slate-100">
          <h3 className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
            Previously Resolved Concepts ({resolvedParked.length})
          </h3>
          {resolvedParked.map((concept, idx) => (
            <div key={concept.id ? `${concept.id}_${idx}` : `res_p_${idx}`} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 flex items-center justify-between opacity-70">
              <span className="line-through text-slate-600">{concept.conceptName}</span>
              <span className="text-[10px] text-emerald-600 font-bold">Mastered ✓</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
