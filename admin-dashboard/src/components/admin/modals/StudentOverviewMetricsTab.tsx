/**
 * StudentOverviewMetricsTab.tsx
 * Academic overview metrics and blindspots for Student Report Modal (< 110 LOC)
 * Domain: Admin CRM
 */
import React from "react";
import { CheckCircle2, Check, AlertTriangle, AlertOctagon } from "lucide-react";
import { StudentCRMRecord } from "../types";

interface StudentOverviewMetricsTabProps {
  student: StudentCRMRecord;
  sessionCount: number;
}

export const StudentOverviewMetricsTab: React.FC<StudentOverviewMetricsTabProps> = ({
  student,
  sessionCount,
}) => {
  return (
    <>
      {/* 3 Metric Tiles */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Sessions</p>
          <p className="text-base font-black text-slate-800 mt-0.5">
            {Math.max(student.totalSessions, sessionCount)}
          </p>
        </div>
        <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Quizzes</p>
          <p className="text-base font-black text-slate-800 mt-0.5">
            {student.totalQuizzes}
          </p>
        </div>
        <div className="p-2.5 bg-emerald-50 rounded-2xl border border-emerald-100">
          <p className="text-[10px] font-bold text-emerald-600 uppercase">Accuracy</p>
          <p className="text-base font-black text-emerald-700 mt-0.5">
            {student.quizAccuracy}%
          </p>
        </div>
      </div>

      {/* Mastered Concepts */}
      <div className="space-y-1.5">
        <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Mastered Concepts</span>
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {student.strongTopics.map((topic, i) => (
            <span
              key={i}
              className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-[11px] font-semibold flex items-center gap-1"
            >
              <Check className="w-3 h-3" />
              <span>{topic}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Critical Revision Blindspots */}
      <div className="space-y-1.5">
        <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
          <span>Identified Blindspots (Socratic Focus)</span>
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {student.weakTopics.map((topic, i) => (
            <span
              key={i}
              className="px-2.5 py-1 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-[11px] font-semibold flex items-center gap-1"
            >
              <span>{topic}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Suspension status banner if applicable */}
      {student.isSuspended && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-2 text-rose-800 text-xs">
          <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Account Administratively Frozen</p>
            <p className="text-[11px] text-rose-700 leading-snug">
              Reason: {student.suspensionReason || "Administrative restriction"}
            </p>
          </div>
        </div>
      )}

      {/* Preferences Strip */}
      <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 text-[11px]">
        <div className="flex justify-between">
          <span className="text-slate-500">Learning Language:</span>
          <span className="font-bold text-slate-800">{student.mediumOfLearning}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Educational Board:</span>
          <span className="font-bold text-slate-800">{student.board}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Student Record ID:</span>
          <span className="font-mono text-[10px] text-slate-600">{student.id}</span>
        </div>
      </div>
    </>
  );
};
