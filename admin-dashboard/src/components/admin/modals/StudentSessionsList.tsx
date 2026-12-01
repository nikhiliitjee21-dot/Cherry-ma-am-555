/**
 * StudentSessionsList.tsx
 * Visual rendering of live classroom history & doubt transcripts for Admin CRM
 * Domain: Admin Modals & Student Analytics (< 150 LOC)
 */
import React from "react";
import { BookOpen, Clock, HelpCircle, Sparkles, Loader2 } from "lucide-react";
import { ClassSessionRecord } from "../hooks/useStudentSessionsLog";

interface StudentSessionsListProps {
  sessions: ClassSessionRecord[];
  isLoading: boolean;
}

export const StudentSessionsList: React.FC<StudentSessionsListProps> = ({ sessions, isLoading }) => {
  if (isLoading) {
    return (
      <div className="py-8 flex flex-col items-center justify-center gap-2 text-slate-400">
        <Loader2 className="w-5 h-5 animate-spin text-[#796AEF]" />
        <span className="text-xs font-medium">Fetching class sessions from Firestore...</span>
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="py-6 text-center text-slate-400 text-xs">
        No live classroom sessions recorded yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sessions.map((sess) => (
        <div
          key={sess.sessionId}
          className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5 transition-all hover:border-indigo-200 hover:bg-indigo-50/20"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-6 h-6 rounded-lg bg-indigo-100 text-[#796AEF] flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-800 leading-tight">
                  {sess.subject} • {sess.grade}
                </p>
                <p className="text-[10px] text-slate-500 font-medium">{sess.createdAt}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-white px-2 py-0.5 rounded-md border border-slate-200 shadow-2xs">
              <Clock className="w-3 h-3 text-[#796AEF]" />
              <span>{sess.durationMinutes}m</span>
            </div>
          </div>

          {/* Topics learned */}
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Topics Covered</span>
            </p>
            <div className="flex flex-wrap gap-1">
              {sess.topics.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 bg-white border border-slate-200 text-slate-700 text-[10px] font-medium rounded-md shadow-2xs"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Doubts Asked */}
          {sess.doubts.length > 0 && (
            <div className="space-y-1 pt-1 border-t border-slate-200/60">
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wide flex items-center gap-1">
                <HelpCircle className="w-3 h-3" />
                <span>Doubts Asked ({sess.doubts.length})</span>
              </p>
              <div className="space-y-1">
                {sess.doubts.map((doubt, dIdx) => (
                  <div
                    key={dIdx}
                    className="p-1.5 bg-white border border-indigo-100 rounded-lg text-[10px] text-slate-700 italic flex items-start gap-1.5"
                  >
                    <span className="text-[#796AEF] font-bold">Q:</span>
                    <span>&ldquo;{doubt}&rdquo;</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
