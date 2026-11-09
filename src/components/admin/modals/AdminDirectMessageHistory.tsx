/**
 * AdminDirectMessageHistory.tsx
 * Sent notifications history list for student (< 80 LOC)
 */
import React from "react";
import { Clock } from "lucide-react";
import { StudentPrivateNotification } from "../../../types";

interface AdminDirectMessageHistoryProps {
  pastMessages: StudentPrivateNotification[];
}

export const AdminDirectMessageHistory: React.FC<AdminDirectMessageHistoryProps> = ({
  pastMessages,
}) => {
  if (pastMessages.length === 0) {
    return (
      <div className="text-center py-8 text-slate-400 text-xs">
        No direct messages sent to this student yet.
      </div>
    );
  }

  return (
    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
      {pastMessages.map((msg, mIdx) => (
        <div key={`adm-msg-${mIdx}-${msg.id || mIdx}`} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">{msg.title}</span>
            <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
              <Clock className="w-3 h-3" />
              {new Date(msg.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-xs text-slate-600">{msg.message}</p>
          <div className="flex items-center gap-2 pt-1 text-[10px]">
            <span className={msg.isRead ? "text-emerald-600 font-bold" : "text-amber-600 font-bold"}>
              {msg.isRead ? "✓ Read by student" : "• Unread"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
