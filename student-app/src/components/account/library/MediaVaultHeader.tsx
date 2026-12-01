import React from "react";
import { Camera, Headphones, Search, X, ArrowLeft } from "lucide-react";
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
  subject?: string;
  isEnglish?: boolean;
  onBackToHub?: () => void;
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
  subject,
  isEnglish = false,
  onBackToHub,
}) => {
  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-xs space-y-3">
      {/* Mobile Top Bar with Back Navigation & Student Badge */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 sm:hidden">
        {onBackToHub && (
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/90 text-slate-700 text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-2xs shrink-0 select-none"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{isEnglish ? "My Hub" : "माय हब"}</span>
          </button>
        )}
        <div className="flex items-center gap-1.5 truncate">
          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200/80 shrink-0">
            {board || "CBSE"} {grade ? `• ${grade}` : ""}
          </span>
        </div>
      </div>

      {/* Title, Description & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 sm:pb-3 sm:border-b sm:border-slate-100">
        <div className="space-y-0.5 sm:space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {onBackToHub && (
              <button
                type="button"
                onClick={onBackToHub}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/90 text-slate-700 text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-2xs mr-1 select-none"
              >
                <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>{isEnglish ? "My Hub" : "माय हब"}</span>
              </button>
            )}
            <h2 className="text-base sm:text-2xl font-black text-slate-900 tracking-tight">
              {isEnglish ? "Books & Notes Library" : "नोट्स एवं मीडिया लाइब्रेरी"}
            </h2>
            {board && (
              <span className="hidden sm:inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200/80 shrink-0">
                {board} {grade ? `• ${grade}` : ""}
              </span>
            )}
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
            {isEnglish
              ? "Saved blackboard lecture screenshots & audio podcasts ready for instant download."
              : "सेव किए गए ब्लैकबोर्ड लेक्चर स्क्रीनशॉट्स व ऑडियो पॉडकास्ट्स।"}
          </p>
        </div>

        {/* Search Bar with 42px touch ergonomics */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={isEnglish ? "Search topic or lecture..." : "टॉपिक या लेक्चर खोजें..."}
            className="w-full pl-9 pr-9 py-2 min-h-[42px] rounded-xl bg-slate-50 border border-slate-200/90 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white transition-all shadow-2xs"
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

      {/* 2-Way Segmented Tabs (Touch targets >= 44px, squircle rounded-2xl) */}
      <div className="grid grid-cols-2 gap-2 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/70 max-w-md mx-auto sm:mx-0 shadow-2xs">
        {/* Tab 1: Screenshots */}
        <button
          type="button"
          onClick={() => onTabChange("screenshots")}
          className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2 px-2.5 sm:px-4 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer active:scale-95 select-none ${
            activeTab === "screenshots"
              ? "bg-white text-sky-800 shadow-xs border border-slate-200/70 ring-1 ring-sky-100 font-extrabold"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
          }`}
        >
          <Camera className={`w-4 h-4 shrink-0 ${activeTab === "screenshots" ? "text-sky-600" : "text-slate-400"}`} />
          <span className="truncate">{isEnglish ? "Screenshots" : "स्क्रीनशॉट्स"}</span>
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
              ? "bg-white text-indigo-800 shadow-xs border border-slate-200/70 ring-1 ring-indigo-100 font-extrabold"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
          }`}
        >
          <Headphones className={`w-4 h-4 shrink-0 ${activeTab === "podcasts" ? "text-indigo-600" : "text-slate-400"}`} />
          <span className="truncate">{isEnglish ? "Podcasts" : "पॉडकास्ट्स"}</span>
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
