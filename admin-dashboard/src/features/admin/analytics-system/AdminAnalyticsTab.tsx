/**
 * AdminAnalyticsTab.tsx
 * Admin Overview, Analytics & System Specs Domain
 */
import React from "react";
import { BarChart3, AlertTriangle } from "lucide-react";
import { AdminAnalyticsTabProps } from "./types";

export const AdminAnalyticsTab: React.FC<AdminAnalyticsTabProps> = ({ students = [] }) => {
  const safeStudents = Array.isArray(students) ? students : [];

  return (
    <div className="space-y-3.5">
      {/* Grade Distribution Breakdown */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#796AEF]" />
            <h3 className="text-xs font-bold text-slate-900">Grade Distribution</h3>
          </div>
          <span className="text-[10px] text-slate-500 font-semibold">{safeStudents.length} Total</span>
        </div>

        <div className="space-y-2">
          {[
            { grade: "Class 10", count: safeStudents.filter((s) => s.grade === "Class 10").length, color: "bg-indigo-600" },
            { grade: "Class 12", count: safeStudents.filter((s) => s.grade === "Class 12").length, color: "bg-emerald-600" },
            { grade: "Class 9", count: safeStudents.filter((s) => s.grade === "Class 9").length, color: "bg-amber-500" },
            { grade: "Class 11", count: safeStudents.filter((s) => s.grade === "Class 11").length, color: "bg-rose-500" },
          ].map((item) => {
            const pct = safeStudents.length > 0 ? Math.round((item.count / safeStudents.length) * 100) : 0;
            return (
              <div key={item.grade} className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-slate-700">{item.grade}</span>
                  <span className="text-slate-500">{item.count} students ({pct}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subject Popularity & Socratic Traps */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <h3 className="text-xs font-bold text-slate-900">Most Frequent Doubt Traps (80/20 PYQ)</h3>
        </div>
        <p className="text-[11px] text-slate-500 leading-normal">
          Concepts where Cherry AI students requested Socratic repetition and clarification:
        </p>

        <div className="space-y-2 pt-1">
          {[
            { topic: "Sign Convention for Concave/Convex Mirrors", subject: "Science (Class 10)", frequency: "42% of sessions" },
            { topic: "Balancing Redox Reactions by Ion-Electron Method", subject: "Chemistry (Class 11)", frequency: "38% of sessions" },
            { topic: "Quadratic Roots Discriminant when D < 0", subject: "Mathematics (Class 10)", frequency: "29% of sessions" },
            { topic: "Gauss's Law Closed Surface Charge Localization", subject: "Physics (Class 12)", frequency: "26% of sessions" },
          ].map((trap, idx) => (
            <div key={idx} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-start justify-between gap-2">
              <div className="space-y-0.5 min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate">{trap.topic}</p>
                <p className="text-[10px] text-slate-500">{trap.subject}</p>
              </div>
              <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md shrink-0 border border-rose-100">
                {trap.frequency}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAnalyticsTab;
