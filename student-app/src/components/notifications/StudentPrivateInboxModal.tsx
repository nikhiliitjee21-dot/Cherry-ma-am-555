/**
 * StudentPrivateInboxModal.tsx
 * Student private inbox modal to view direct 1:1 notifications from Admin (< 200 LOC)
 * Domain: Student Notifications
 */
import React from "react";
import {
  X,
  Mail,
  CheckCheck,
  Trash2,
  ExternalLink,
  AlertCircle,
  Sparkles,
  ShieldAlert,
  Bell,
  Clock,
} from "lucide-react";
import { StudentPrivateNotification } from "../../types";

interface StudentPrivateInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: StudentPrivateNotification[];
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export const StudentPrivateInboxModal: React.FC<StudentPrivateInboxModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onDelete,
}) => {
  if (!isOpen) return null;

  const getTypeStyle = (type: string) => {
    switch (type) {
      case "utr_issue":
        return {
          icon: <AlertCircle className="w-4 h-4 text-rose-600" />,
          pill: "bg-rose-50 text-rose-700 border-rose-200",
          tag: "UTR Issue",
        };
      case "academic_praise":
        return {
          icon: <Sparkles className="w-4 h-4 text-amber-500" />,
          pill: "bg-amber-50 text-amber-800 border-amber-200",
          tag: "Milestone",
        };
      case "inactivity_warning":
        return {
          icon: <ShieldAlert className="w-4 h-4 text-indigo-600" />,
          pill: "bg-indigo-50 text-[#796AEF] border-indigo-200",
          tag: "Study Reminder",
        };
      default:
        return {
          icon: <Mail className="w-4 h-4 text-[#796AEF]" />,
          pill: "bg-slate-50 text-slate-700 border-slate-200",
          tag: "Direct Message",
        };
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl p-5 space-y-4 animate-in fade-in zoom-in-95 duration-200 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 text-[#796AEF] flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Personal Notifications</h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Direct messages from Cherry AI Admin Office
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Notification List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {notifications.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <Mail className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs font-semibold text-slate-600">No messages yet</p>
              <p className="text-[11px] text-slate-400">
                You're all caught up! Direct notices from teachers and admins will appear here.
              </p>
            </div>
          ) : (
            notifications.map((item, nIdx) => {
              const style = getTypeStyle(item.type);
              return (
                <div
                  key={`notif-${nIdx}-${item.id || nIdx}`}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    item.isRead
                      ? "bg-slate-50/70 border-slate-200/70 text-slate-600 opacity-90"
                      : "bg-white border-indigo-100 shadow-xs text-slate-900 ring-1 ring-indigo-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${style.pill}`}>
                      {style.icon}
                      <span>{style.tag}</span>
                    </span>

                    <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3" />
                      {new Date(item.createdAt).toLocaleDateString([], {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3 whitespace-pre-wrap">
                    {item.message}
                  </p>

                  {/* Action Link & Controls Footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                    {item.actionText ? (
                      <a
                        href={item.actionLink || "#"}
                        onClick={(e) => {
                          if (!item.actionLink) e.preventDefault();
                          onMarkAsRead(item.id);
                        }}
                        className="inline-flex items-center gap-1 font-bold text-[#796AEF] hover:text-indigo-800"
                      >
                        <span>{item.actionText}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[10px] text-slate-400">Cherry AI Administration</span>
                    )}

                    <div className="flex items-center gap-2">
                      {!item.isRead && (
                        <button
                          type="button"
                          onClick={() => onMarkAsRead(item.id)}
                          className="text-[#796AEF] hover:text-indigo-800 flex items-center gap-1 font-bold cursor-pointer text-[10.5px]"
                          title="Mark as read"
                        >
                          <CheckCheck className="w-3.5 h-3.5" />
                          <span>Mark Read</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer p-0.5"
                        title="Delete message"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
