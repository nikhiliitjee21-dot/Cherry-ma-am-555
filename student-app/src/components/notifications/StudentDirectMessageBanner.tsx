/**
 * StudentDirectMessageBanner.tsx
 * High-visibility banner when student has an unread 1:1 message from Admin (< 120 LOC)
 * Domain: Student Notifications
 */
import React from "react";
import { Mail, ArrowRight, X, AlertTriangle } from "lucide-react";
import { usePrivateStudentNotifications } from "../../hooks/usePrivateStudentNotifications";

interface StudentDirectMessageBannerProps {
  onOpenInbox: () => void;
}

export const StudentDirectMessageBanner: React.FC<StudentDirectMessageBannerProps> = ({
  onOpenInbox,
}) => {
  const { notifications, markAsRead } = usePrivateStudentNotifications();
  const latestUnread = notifications.find((n) => !n.isRead);

  if (!latestUnread) return null;

  const isUtr = latestUnread.type === "utr_issue";

  return (
    <div
      onClick={onOpenInbox}
      className={`w-full p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 shadow-xs mb-3 ${
        isUtr
          ? "bg-rose-50/90 border-rose-200 text-rose-900 hover:bg-rose-100/90"
          : "bg-indigo-50/90 border-indigo-200 text-indigo-900 hover:bg-indigo-100/90"
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
            isUtr ? "bg-rose-200 text-rose-800" : "bg-indigo-200 text-[#796AEF]"
          }`}
        >
          {isUtr ? <AlertTriangle className="w-4 h-4 animate-pulse" /> : <Mail className="w-4 h-4" />}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full ${
                isUtr ? "bg-rose-600 text-white" : "bg-[#796AEF] text-white"
              }`}
            >
              Direct Message
            </span>
            <span className="text-xs font-bold truncate">{latestUnread.title}</span>
          </div>
          <p className="text-[11px] opacity-90 truncate max-w-xs sm:max-w-md">
            {latestUnread.message}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenInbox();
          }}
          className={`px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer ${
            isUtr ? "bg-rose-600 hover:bg-rose-700 text-white" : "bg-[#796AEF] hover:bg-indigo-700 text-white"
          }`}
        >
          <span>View</span>
          <ArrowRight className="w-3 h-3" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            markAsRead(latestUnread.id);
          }}
          className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
          title="Dismiss banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
