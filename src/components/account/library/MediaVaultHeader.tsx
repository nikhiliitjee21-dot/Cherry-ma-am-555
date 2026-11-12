import React from "react";
import { Camera, Headphones, Search, X } from "lucide-react";
import { MediaVaultTab } from "./libraryTypes";

interface MediaVaultHeaderProps {
  activeTab: MediaVaultTab;
  onTabChange: (tab: MediaVaultTab) => void;
  screenshotsCount: number;
  podcastsCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  studentName?: string;
  grade?: string;
  board?: string;
}

export const MediaVaultHeader: React.FC<MediaVaultHeaderProps> = ({
  activeTab,
  onTabChange,
  screenshotsCount,
  podcastsCount,
  searchQuery,
  onSearchChange,
  studentName,
  grade,
  board,
}) => {
  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 shadow-xs space-y-3.5 sm:space-y-4">
      {/* Top Row: Title, Student Badge & Description */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight">
              Classroom Media Vault
            </h2>
            {board && (
              <span className="text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200/80 shrink-0">
                {board} {grade ? `• ${grade}` : ""}
              </span>
            )}
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
            Saved blackboard lecture screenshots & audio podcasts ready for instant download.
          </p>
        </div>

        {/* Search Bar with 44px touch ergonomics */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search topic or lecture..."
            className="w-full pl-9 pr-9 py-2.5 min-h-[44px] rounded-xl bg-slate-50 border border-slate-200/90 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white transition-all shadow-2xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-slate-600 transition cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 2-Way Segmented Tabs (ui-ux-pro-max touch targets >= 44px) */}
      <div className="grid grid-cols-2 gap-2 bg-slate-100/80 p-1.5 rounded-xl sm:rounded-2xl border border-slate-200/60 max-w-md mx-auto sm:mx-0">
        {/* Tab 1: Screenshots */}
        <button
          type="button"
          onClick={() => onTabChange("screenshots")}
          className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2 px-2.5 sm:px-4 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer active:scale-95 select-none ${
            activeTab === "screenshots"
              ? "bg-white text-sky-700 shadow-xs border border-slate-200/60"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
          }`}
        >
          <Camera className={`w-4 h-4 shrink-0 ${activeTab === "screenshots" ? "text-sky-600" : "text-slate-400"}`} />
          <span className="truncate">Screenshots</span>
          <span
            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
              activeTab === "screenshots"
                ? "bg-sky-100 text-sky-800"
                : "bg-slate-200/80 text-slate-600"
            }`}
          >
            {screenshotsCount}
          </span>
        </button>

        {/* Tab 2: Audio Podcasts */}
        <button
          type="button"
          onClick={() => onTabChange("podcasts")}
          className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2 px-2.5 sm:px-4 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer active:scale-95 select-none ${
            activeTab === "podcasts"
              ? "bg-white text-indigo-700 shadow-xs border border-slate-200/60"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
          }`}
        >
          <Headphones className={`w-4 h-4 shrink-0 ${activeTab === "podcasts" ? "text-indigo-600" : "text-slate-400"}`} />
          <span className="truncate">Podcasts</span>
          <span
            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
              activeTab === "podcasts"
                ? "bg-indigo-100 text-indigo-800"
                : "bg-slate-200/80 text-slate-600"
            }`}
          >
            {podcastsCount}
          </span>
        </button>
      </div>
    </div>
  );
};
