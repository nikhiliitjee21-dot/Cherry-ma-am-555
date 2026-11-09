/**
 * StudentPrivateNotifTrigger.tsx
 * Bell icon button with real-time unread badge for students (< 70 LOC)
 * Domain: Student Notifications
 */
import React from "react";
import { Bell } from "lucide-react";
import { usePrivateStudentNotifications } from "../../hooks/usePrivateStudentNotifications";

interface StudentPrivateNotifTriggerProps {
  onOpenInbox: () => void;
  className?: string;
}

export const StudentPrivateNotifTrigger: React.FC<StudentPrivateNotifTriggerProps> = ({
  onOpenInbox,
  className = "",
}) => {
  const { unreadCount, hasUnread } = usePrivateStudentNotifications();

  return (
    <button
      type="button"
      onClick={onOpenInbox}
      className={`relative p-2 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-[#796AEF] text-slate-700 transition-all cursor-pointer flex items-center justify-center ${className}`}
      title="Personal Messages from Admin"
    >
      <Bell className="w-4 h-4" />
      {hasUnread && (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-rose-500 text-[9px] font-black text-white shadow-xs animate-bounce">
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      )}
    </button>
  );
};
