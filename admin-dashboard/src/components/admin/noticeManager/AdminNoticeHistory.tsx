/**
 * AdminNoticeHistory.tsx
 * List of previously broadcasted announcements with quick re-publish option
 * Domain: Notice Manager (< 100 LOC)
 */
import React from "react";
import { History, RefreshCw, Flame, AlertTriangle, Megaphone } from "lucide-react";
import { SystemNotice } from "../../../types";

interface AdminNoticeHistoryProps {
  history: SystemNotice[];
  onSelectNotice: (notice: SystemNotice) => void;
}

export const AdminNoticeHistory: React.FC<AdminNoticeHistoryProps> = ({
  history,
  onSelectNotice,
}) => {
  if (history.length === 0) return null;

  return (
    <div className="pt-3 border-t border-slate-100 space-y-2">
      <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
        <History className="w-3 h-3 text-[#796AEF]" />
        <span>Recent Broadcasts ({history.length})</span>
      </div>

      <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
        {history.map((item, hIdx) => (
          <div
            key={`notice-hist-${hIdx}-${item.id || hIdx}`}
            className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 hover:bg-indigo-50/30 transition-colors"
          >
            <div className="flex items-center gap-2 min-w-0">
              {item.priority === "urgent" ? (
                <Flame className="w-3.5 h-3.5 text-rose-500 shrink-0" />
              ) : item.priority === "warning" ? (
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              ) : (
                <Megaphone className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
              )}
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate">{item.title}</p>
                <p className="text-[10px] text-slate-500 truncate">{item.message}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectNotice(item)}
              className="px-2 py-1 bg-white border border-slate-200 hover:border-indigo-200 hover:text-[#796AEF] text-slate-600 rounded-lg text-[10px] font-bold flex items-center gap-1 shrink-0 cursor-pointer shadow-2xs transition-all"
            >
              <RefreshCw className="w-2.5 h-2.5" />
              <span>Use</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
