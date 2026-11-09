/**
 * AdminOverviewTab.tsx
 * Admin Overview, Analytics & System Specs Domain
 */
import React from "react";
import {
  GraduationCap,
  Award,
  Wifi,
  Activity,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { AdminNoticeManager } from "../../../components/AdminNoticeManager";
import { AdminOverviewTabProps } from "./types";

export const AdminOverviewTab: React.FC<AdminOverviewTabProps> = ({
  adminEmail,
  currentUser,
  studentsCount,
  analyticsSummary,
  setActiveTab,
}) => {
  return (
    <div className="space-y-4">
      {/* 📢 Real-Time Broadcast Notice Board */}
      <AdminNoticeManager adminEmail={adminEmail} />

      {/* 4 High-Level KPI Cards Grid */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {/* Card 1: Registered Students */}
        <div
          onClick={() => setActiveTab("students")}
          className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-1 cursor-pointer hover:border-indigo-300 transition-all"
        >
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
              Students
            </span>
            <div className="w-6.5 h-6.5 rounded-lg bg-indigo-50 text-[#796AEF] flex items-center justify-center">
              <GraduationCap className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {studentsCount}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-[#796AEF] font-semibold">
            <span>View CRM Directory</span>
            <ChevronRight className="w-3 h-3" />
          </div>
        </div>

        {/* Card 2: Average Quiz Accuracy */}
        <div
          onClick={() => setActiveTab("analytics")}
          className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-1 cursor-pointer hover:border-indigo-300 transition-all"
        >
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
              Avg Accuracy
            </span>
            <div className="w-6.5 h-6.5 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {analyticsSummary.avgAccuracy}%
          </div>
          <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold">
            <span>Across {analyticsSummary.totalQuizzes} Quizzes</span>
          </div>
        </div>

        {/* Card 3: Live Audio Bridge */}
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
              Voice Bridge
            </span>
            <div className="w-6.5 h-6.5 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Wifi className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-base sm:text-lg font-black text-emerald-600 tracking-tight flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Online</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium truncate">
            Gemini 2.0 Flash Live PCM
          </p>
        </div>

        {/* Card 4: Socratic Sessions */}
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
              Sessions
            </span>
            <div className="w-6.5 h-6.5 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {analyticsSummary.totalSessions}
          </div>
          <p className="text-[10px] text-slate-500 font-medium truncate">
            Recorded Classroom Runs
          </p>
        </div>
      </div>

      {/* Active Admin Identity Card */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#796AEF]" />
            <span className="text-xs font-bold text-slate-900">Current Administrator</span>
          </div>
          <span className="text-[9.5px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
            Super Admin
          </span>
        </div>
        <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl p-3 flex items-center justify-between">
          <div className="truncate pr-2">
            <p className="text-xs font-bold text-[#796AEF] truncate">
              {currentUser?.email || "onlinework0876@gmail.com"}
            </p>
            <p className="text-[10px] text-slate-500 font-medium">
              UID: {currentUser?.uid ? currentUser.uid.slice(0, 14) + "..." : "local-super-admin"}
            </p>
          </div>
          <span className="text-[10px] font-bold bg-[#796AEF] text-white px-2 py-0.8 rounded-lg shrink-0">
            Verified
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewTab;
