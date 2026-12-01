/**
 * AdminTabsNav.tsx
 * Admin Core Domain
 */
import React from "react";
import {
  Layers,
  Users,
  Gift,
  CreditCard,
  Receipt,
  BarChart3,
  Lock,
  Cpu,
  FileQuestion,
} from "lucide-react";
import { AdminTabsNavProps } from "./types";

export const AdminTabsNav: React.FC<AdminTabsNavProps> = ({
  activeTab,
  setActiveTab,
  pendingUtrCount,
  pendingWithdrawalCount,
  activeProCount,
  studentsCount,
}) => {
  return (
    <div className="w-full shrink-0">
      <div className="flex items-center gap-1.5 p-1.5 bg-white border border-slate-200/90 rounded-2xl shadow-xs overflow-x-auto scroll-smooth no-scrollbar">
        <button
          type="button"
          onClick={() => setActiveTab("overview")}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap active:scale-95 ${
            activeTab === "overview"
              ? "bg-gradient-to-r from-indigo-600 to-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Overview</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("students")}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap active:scale-95 ${
            activeTab === "students"
              ? "bg-gradient-to-r from-indigo-600 to-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Student CRM</span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
            activeTab === "students" ? "bg-white/20 text-white" : "bg-slate-100 text-slate-700"
          }`}>
            {studentsCount}
          </span>
          {pendingUtrCount > 0 ? (
            <span className="px-2 py-0.5 bg-amber-400 text-amber-950 font-black rounded-full text-[10px] animate-pulse shadow-2xs">
              {pendingUtrCount} UTR
            </span>
          ) : (
            activeProCount > 0 && (
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-800 font-bold rounded-full text-[10px]">
                {activeProCount} Pro
              </span>
            )
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("referrals")}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap active:scale-95 ${
            activeTab === "referrals"
              ? "bg-gradient-to-r from-indigo-600 to-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
          }`}
        >
          <Gift className="w-4 h-4" />
          <span>Referrals & Payouts</span>
          {pendingWithdrawalCount > 0 && (
            <span className="px-2 py-0.5 bg-amber-400 text-amber-950 font-black rounded-full text-[10px] animate-pulse shadow-2xs">
              {pendingWithdrawalCount} Payouts
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("questions")}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap active:scale-95 ${
            activeTab === "questions"
              ? "bg-gradient-to-r from-indigo-600 to-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
          }`}
        >
          <FileQuestion className="w-4 h-4" />
          <span>Questions & Diagrams</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("pricing")}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap active:scale-95 ${
            activeTab === "pricing"
              ? "bg-gradient-to-r from-indigo-600 to-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Pricing & Plans</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("audit")}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap active:scale-95 ${
            activeTab === "audit"
              ? "bg-gradient-to-r from-indigo-600 to-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
          }`}
        >
          <Receipt className="w-4 h-4" />
          <span>Revenue & Audit</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("analytics")}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap active:scale-95 ${
            activeTab === "analytics"
              ? "bg-gradient-to-r from-indigo-600 to-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Mastery Analytics</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("access")}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap active:scale-95 ${
            activeTab === "access"
              ? "bg-gradient-to-r from-indigo-600 to-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Admin Access</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("specs")}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap active:scale-95 ${
            activeTab === "specs"
              ? "bg-gradient-to-r from-indigo-600 to-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Specs & Arch</span>
        </button>
      </div>
    </div>
  );
};

export default AdminTabsNav;
