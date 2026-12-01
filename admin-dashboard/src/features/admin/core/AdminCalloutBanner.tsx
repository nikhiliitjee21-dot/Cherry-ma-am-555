/**
 * AdminCalloutBanner.tsx
 * Admin Core Domain
 */
import React, { useState } from "react";
import { Eye, ChevronRight, Copy, Check, Sparkles } from "lucide-react";
import { AdminCalloutBannerProps } from "./types";

export const AdminCalloutBanner: React.FC<AdminCalloutBannerProps> = ({
  onSwitchToStudentView,
  onToast,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyTestStudentLink = () => {
    const studentOrigin = (import.meta.env.VITE_STUDENT_URL || "http://localhost:5173").replace(/\/+$/, "");
    const testUrl = studentOrigin + "/?testStudent=true";
    navigator.clipboard?.writeText(testUrl);
    setCopiedLink(true);
    onToast?.("Test Student Bypass Link copied! 🔗 Open in incognito for instant free entry.", "success");
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-indigo-500/20 flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        {/* Content Block */}
        <div className="space-y-1.5 relative z-10">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Live Operations Desk • System Operational</span>
          </div>

          <h2 className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
            <span>Cherry AI Operations & CRM Hub</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed max-w-2xl font-medium">
            Manage enrolled scholars, verify UPI UTR payments, audit live platform metrics, and broadcast instantaneous announcements.
          </p>
        </div>

        {/* Action Strip */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 relative z-10 shrink-0">
          {/* Quick Copy Direct Test Student Link */}
          <button
            type="button"
            onClick={handleCopyTestStudentLink}
            className="h-10 px-4 bg-white/10 hover:bg-white/15 active:scale-95 border border-white/20 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-xs whitespace-nowrap"
            title="Copy Direct Test Student Link (No Payment / No Permissions)"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400 shrink-0" /> : <Copy className="w-4 h-4 text-indigo-300 shrink-0" />}
            <span>{copiedLink ? "Link Copied!" : "Copy Test Student Link"}</span>
          </button>

          {onSwitchToStudentView && (
            <button
              type="button"
              onClick={onSwitchToStudentView}
              className="h-10 px-4 bg-gradient-to-r from-indigo-500 to-[#796AEF] hover:from-indigo-600 hover:to-indigo-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap border border-indigo-300/30"
              title="Preview Student Experience"
            >
              <Eye className="w-4 h-4 text-white shrink-0" />
              <span>Preview Student App</span>
              <ChevronRight className="w-3.5 h-3.5 opacity-80 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCalloutBanner;
