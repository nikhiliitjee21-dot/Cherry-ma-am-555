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
      <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
            activeTab === "overview"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Overview</span>
        </button>

        <button
          onClick={() => setActiveTab("students")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
            activeTab === "students"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Student CRM ({studentsCount})</span>
          {pendingUtrCount > 0 ? (
            <span className="px-1.5 py-0.2 bg-amber-400 text-amber-950 font-black rounded-full text-[9px] animate-pulse shadow-xs">
              {pendingUtrCount} UTR
            </span>
          ) : (
            activeProCount > 0 && (
              <span className="px-1.5 py-0.2 bg-emerald-500/20 text-emerald-800 font-black rounded-full text-[9px]">
                {activeProCount} Pro
              </span>
            )
          )}
        </button>

        <button
          onClick={() => setActiveTab("referrals")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
            activeTab === "referrals"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Gift className="w-3.5 h-3.5" />
          <span>Referrals & Payouts</span>
          {pendingWithdrawalCount > 0 && (
            <span className="px-1.5 py-0.2 bg-amber-400 text-amber-950 font-black rounded-full text-[9px] animate-pulse shadow-xs">
              {pendingWithdrawalCount} Payouts
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("pricing")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
            activeTab === "pricing"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Pricing & Plans</span>
        </button>

        <button
          onClick={() => setActiveTab("audit")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
            activeTab === "audit"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Receipt className="w-3.5 h-3.5" />
          <span>Revenue & Audit</span>
        </button>

        <button
          onClick={() => setActiveTab("analytics")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
            activeTab === "analytics"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Analytics</span>
        </button>

        <button
          onClick={() => setActiveTab("access")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
            activeTab === "access"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Admins</span>
        </button>

        <button
          onClick={() => setActiveTab("specs")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
            activeTab === "specs"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>Specs</span>
        </button>
      </div>
    </div>
  );
};

export default AdminTabsNav;
