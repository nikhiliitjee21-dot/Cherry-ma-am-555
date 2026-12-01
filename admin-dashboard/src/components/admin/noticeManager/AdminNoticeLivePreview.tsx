import React from "react";
import { Clock, Trash2, Flame, AlertTriangle, Megaphone } from "lucide-react";
import { SystemNotice } from "../../../types";

interface AdminNoticeLivePreviewProps {
  activeNotice: SystemNotice | null | undefined;
  isUnpublishing?: boolean;
  onUnpublish?: () => void;
  message?: string;
  title?: string;
  priority?: "info" | "warning" | "urgent";
  actionText?: string;
  actionLink?: string;
}

export const AdminNoticeLivePreview: React.FC<AdminNoticeLivePreviewProps> = ({
  activeNotice,
  isUnpublishing = false,
  onUnpublish = () => {},
}) => {
  if (!activeNotice) {
    return null;
  }

  return (
    <div className="mt-3.5 pt-3 border-t border-slate-100">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Active Live Preview (Visible on Student Dashboard)
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
            <Clock className="w-3 h-3" />
            {activeNotice.updatedAt
              ? new Date(activeNotice.updatedAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "Just now"}
          </span>
          <button
            type="button"
            onClick={onUnpublish}
            disabled={isUnpublishing}
            className="text-[11px] font-bold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-2 py-0.5 rounded-lg border border-rose-200 transition-colors flex items-center gap-1 cursor-pointer"
            title="Unpublish immediately"
          >
            <Trash2 className="w-3 h-3" />
            <span>{isUnpublishing ? "Unpublishing..." : "Unpublish"}</span>
          </button>
        </div>
      </div>

      <div
        className={`p-3 rounded-xl border text-xs sm:text-[13px] ${
          activeNotice.priority === "urgent"
            ? "bg-rose-50/80 border-rose-200 text-rose-900"
            : activeNotice.priority === "warning"
            ? "bg-amber-50/80 border-amber-200 text-amber-900"
            : "bg-indigo-50/80 border-indigo-200 text-indigo-900"
        }`}
      >
        <div className="flex items-start gap-2.5">
          {activeNotice.priority === "urgent" ? (
            <Flame className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          ) : activeNotice.priority === "warning" ? (
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          ) : (
            <Megaphone className="w-4 h-4 text-[#796AEF] shrink-0 mt-0.5" />
          )}
          <div className="flex-1 min-w-0">
            <span className="font-extrabold mr-1.5">{activeNotice.title}:</span>
            <span className="opacity-90">{activeNotice.message}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
