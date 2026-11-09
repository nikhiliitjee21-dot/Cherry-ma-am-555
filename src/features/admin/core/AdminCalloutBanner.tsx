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
    const testUrl = window.location.origin + "?testStudent=true";
    navigator.clipboard?.writeText(testUrl);
    setCopiedLink(true);
    onToast?.("Test Student Bypass Link copied! 🔗 Open in incognito for instant free entry.", "success");
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="p-3 sm:p-4 pb-0">
      <div className="bg-gradient-to-r from-indigo-700 via-[#796AEF] to-indigo-600 text-white rounded-2xl p-3.5 sm:p-4 shadow-sm border border-indigo-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-100">
              Phase 1, 2, 3 & 4 Live • CRM, Referral Engine & Financial Audit
            </span>
          </div>
          <h2 className="text-sm sm:text-base font-bold text-white leading-tight">
            Student CRM & Live Teaching Controller
          </h2>
          <p className="text-xs text-indigo-100/90 leading-normal max-w-sm">
            Manage enrolled students, verify UPI UTR payment references, inspect quiz mastery, or preview the classroom in one tap.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          {/* Quick Copy Direct Test Student Link */}
          <button
            type="button"
            onClick={handleCopyTestStudentLink}
            className="h-10 px-3.5 bg-indigo-900/60 hover:bg-indigo-900/80 border border-indigo-300/40 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            title="Copy Direct Test Student Link (No Payment / No Permissions)"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? "Link Copied!" : "Copy Test Student Link"}</span>
          </button>

          {onSwitchToStudentView && (
            <button
              onClick={onSwitchToStudentView}
              className="h-10 px-4 bg-white hover:bg-indigo-50 active:scale-95 text-[#796AEF] font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Eye className="w-4 h-4" />
              <span>Switch to Student View</span>
              <ChevronRight className="w-3.5 h-3.5 opacity-70" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCalloutBanner;
