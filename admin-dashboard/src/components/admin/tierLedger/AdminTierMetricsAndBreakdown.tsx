import React from "react";
import { Layers, Search, Download } from "lucide-react";
import { PlanReferralTier } from "../../../utils/referralStore";

interface TierBreakdownItem {
  tier: PlanReferralTier;
  studentCount: number;
  totalEarnings: number;
  pendingPayouts: number;
  level1Count: number;
  level5Count: number;
}

interface AdminTierMetricsAndBreakdownProps {
  totalCommissionVolume: number;
  currentPendingPayouts: number;
  currentStudentCount: number;
  selectedTierDuration: number | "all";
  setSelectedTierDuration: React.Dispatch<React.SetStateAction<number | "all">>;
  activePlanTiers: PlanReferralTier[];
  tierBreakdown: TierBreakdownItem[];
  studentsCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedLevelFilter: "all" | "1" | "5";
  setSelectedLevelFilter: (filter: "all" | "1" | "5") => void;
  onExportCSV: () => void;
}

export const AdminTierMetricsAndBreakdown: React.FC<AdminTierMetricsAndBreakdownProps> = ({
  totalCommissionVolume,
  currentPendingPayouts,
  currentStudentCount,
  selectedTierDuration,
  setSelectedTierDuration,
  activePlanTiers,
  tierBreakdown,
  studentsCount,
  searchQuery,
  setSearchQuery,
  selectedLevelFilter,
  setSelectedLevelFilter,
  onExportCSV,
}) => {
  return (
    <div className="p-3.5 bg-slate-50 border-b border-slate-200/80 space-y-3">
      {/* 4 Overview Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 bg-white border border-slate-200 rounded-xl text-center shadow-2xs">
          <div className="text-[10px] text-slate-500 font-bold uppercase">Total Disbursed</div>
          <div className="text-sm sm:text-base font-black text-emerald-600 mt-0.5">
            ₹{totalCommissionVolume}
          </div>
          <div className="text-[9px] text-slate-400 font-medium">Filtered volume</div>
        </div>

        <div className="p-2.5 bg-white border border-slate-200 rounded-xl text-center shadow-2xs">
          <div className="text-[10px] text-slate-500 font-bold uppercase">Pending Payouts</div>
          <div className="text-sm sm:text-base font-black text-amber-600 mt-0.5">
            ₹{currentPendingPayouts}
          </div>
          <div className="text-[9px] text-slate-400 font-medium">Awaiting approval</div>
        </div>

        <div className="p-2.5 bg-white border border-slate-200 rounded-xl text-center shadow-2xs">
          <div className="text-[10px] text-slate-500 font-bold uppercase">Scholars Active</div>
          <div className="text-sm sm:text-base font-black text-slate-900 mt-0.5">
            {currentStudentCount} Students
          </div>
          <div className="text-[9px] text-indigo-600 font-medium">In selected tier</div>
        </div>

        <div className="p-2.5 bg-white border border-slate-200 rounded-xl text-center shadow-2xs">
          <div className="text-[10px] text-slate-500 font-bold uppercase">Multipliers (L1/L5)</div>
          <div className="text-xs sm:text-sm font-black text-[#796AEF] mt-0.5 truncate">
            {selectedTierDuration === "all"
              ? `${activePlanTiers[0]?.level1Percent || 22}% - ${activePlanTiers[3]?.level1Percent || 37}% L1`
              : (() => {
                  const t = activePlanTiers.find((x) => x.durationMonths === selectedTierDuration);
                  return t ? `${t.level1Percent}% L1 • ${t.level5Percent}% L5` : "Standard";
                })()}
          </div>
          <div className="text-[9px] text-slate-400 font-medium">
            {selectedTierDuration === "all"
              ? `${activePlanTiers[0]?.totalPercent || 37}% - ${activePlanTiers[3]?.totalPercent || 67}% Max Cap`
              : (() => {
                  const t = activePlanTiers.find((x) => x.durationMonths === selectedTierDuration);
                  return t ? `${t.totalPercent}% Total Cap` : "Max Cap";
                })()}
          </div>
        </div>
      </div>

      {/* Tier Distribution & Multiplier Matrix Cards (1M, 3M, 6M, 12M) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10.5px] font-bold text-slate-500">
          <span className="flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>Tier Distribution, Multipliers &amp; Payout Matrix:</span>
          </span>
          <button
            type="button"
            onClick={() => setSelectedTierDuration("all")}
            className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer transition-all ${
              selectedTierDuration === "all"
                ? "bg-slate-900 text-white"
                : "text-[#796AEF] hover:underline"
            }`}
          >
            Reset / View All ({studentsCount})
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {tierBreakdown.map((tb, tbIdx) => {
            const isSelected = selectedTierDuration === tb.tier.durationMonths;
            return (
              <button
                key={tb.tier.tierId ? `${tb.tier.tierId}_${tbIdx}` : `tier_b_${tbIdx}`}
                type="button"
                onClick={() =>
                  setSelectedTierDuration((prev) =>
                    prev === tb.tier.durationMonths ? "all" : tb.tier.durationMonths
                  )
                }
                className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer relative ${
                  isSelected
                    ? "bg-indigo-50/80 border-[#796AEF] ring-2 ring-indigo-200 shadow-xs"
                    : "bg-white border-slate-200 hover:border-indigo-300"
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className={`text-[9.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                      tb.tier.isMaxVip
                        ? "bg-amber-100 text-amber-800 font-black"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {tb.tier.badge}
                  </span>
                  <span className="text-[10px] font-black text-slate-900 font-mono">
                    {tb.studentCount} {tb.studentCount === 1 ? "Scholar" : "Scholars"}
                  </span>
                </div>

                <div className="text-xs font-black text-slate-900 leading-tight">
                  {tb.tier.label}
                </div>

                <div className="text-[10px] text-emerald-700 font-mono font-bold mt-1">
                  L1: {tb.tier.level1Percent}% • L5: {tb.tier.level5Percent}%
                </div>
                <div className="text-[9px] text-indigo-600 font-semibold">
                  Cap: {tb.tier.totalPercent}% Total
                </div>

                <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-500">Earned:</span>
                  <span className="font-bold text-emerald-600">₹{tb.totalEarnings}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-500">Pending:</span>
                  <span className="font-bold text-amber-600">₹{tb.pendingPayouts}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search and Secondary Controls */}
      <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by scholar name or plan..."
            className="w-full text-xs pl-8 pr-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF]"
          />
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <select
            value={selectedLevelFilter}
            onChange={(e) => setSelectedLevelFilter(e.target.value as any)}
            className="text-xs font-semibold px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-hidden cursor-pointer"
          >
            <option value="all">All Levels (L1 &amp; L5)</option>
            <option value="1">Direct (Level 1)</option>
            <option value="5">Team (Level 5)</option>
          </select>

          <button
            type="button"
            onClick={onExportCSV}
            className="px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-xs font-bold flex items-center gap-1 shadow-2xs transition-all cursor-pointer"
            title="Export filtered records to CSV"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CSV</span>
          </button>
        </div>
      </div>
    </div>
  );
};
