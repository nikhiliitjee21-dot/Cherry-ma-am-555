/**
 * AdminDirectMessageModal.tsx
 * Admin modal for sending 1:1 direct private messages to individual students (< 220 LOC)
 * Domain: Admin CRM
 */
import React, { useState, useEffect } from "react";
import { X, Send, Mail, Loader2, MessageSquare } from "lucide-react";
import { StudentCRMRecord } from "../types";
import { StudentNotificationType, StudentPrivateNotification } from "../../../types";
import {
  sendDirectStudentNotification,
  fetchStudentDirectNotifications,
} from "../../../services/studentNotificationService";
import { AdminDirectMessageHistory } from "./AdminDirectMessageHistory";

interface AdminDirectMessageModalProps {
  student: StudentCRMRecord | null;
  onClose: () => void;
  onSuccess?: (message: string) => void;
}

const TEMPLATES: Array<{
  label: string;
  type: StudentNotificationType;
  title: string;
  message: string;
  actionText?: string;
  actionLink?: string;
}> = [
  {
    label: "Invalid UTR Alert",
    type: "utr_issue",
    title: "Action Required: Invalid UTR Submission",
    message: "Your recent UPI payment UTR could not be verified by the banking ledger. Please re-enter the correct 12-digit transaction UTR number or contact support.",
    actionText: "Verify Subscription",
  },
  {
    label: "Academic Milestone",
    type: "academic_praise",
    title: "Outstanding Quiz Progress! 🌟",
    message: "Your mentor noticed exceptional accuracy in your recent learning sessions. Keep up the high standard!",
    actionText: "View Quiz Report",
  },
  {
    label: "Inactivity Check",
    type: "inactivity_warning",
    title: "Your Mentor Cherry Misses You!",
    message: "It has been a few days since your last live classroom session. Join today to stay on track with your NCERT syllabus!",
    actionText: "Start Live Session",
  },
];

export const AdminDirectMessageModal: React.FC<AdminDirectMessageModalProps> = ({
  student,
  onClose,
  onSuccess,
}) => {
  if (!student) return null;

  const [title, setTitle] = useState(TEMPLATES[0].title);
  const [message, setMessage] = useState(TEMPLATES[0].message);
  const [type, setType] = useState<StudentNotificationType>(TEMPLATES[0].type);
  const [actionText, setActionText] = useState(TEMPLATES[0].actionText || "");
  const [actionLink, setActionLink] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [pastMessages, setPastMessages] = useState<StudentPrivateNotification[]>([]);
  const [activeTab, setActiveTab] = useState<"compose" | "history">("compose");

  useEffect(() => {
    if (student.id) {
      fetchStudentDirectNotifications(student.id).then(setPastMessages);
    }
  }, [student.id]);

  const handleApplyTemplate = (tmpl: typeof TEMPLATES[0]) => {
    setTitle(tmpl.title);
    setMessage(tmpl.message);
    setType(tmpl.type);
    setActionText(tmpl.actionText || "");
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;

    setIsSending(true);
    try {
      await sendDirectStudentNotification({
        studentId: student.id,
        studentName: student.name,
        studentEmail: student.email,
        title,
        message,
        type,
        actionText: actionText || undefined,
        actionLink: actionLink || undefined,
        senderName: "Administrator",
      });

      onSuccess?.(`Direct notification sent to ${student.name}`);
      const updated = await fetchStudentDirectNotifications(student.id);
      setPastMessages(updated);
      setActiveTab("history");
    } catch (err: any) {
      console.error("Direct notification send error:", err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-5 space-y-4 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 text-[#796AEF] flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Direct Message to Student</h3>
              <p className="text-[11px] text-slate-500 font-medium">
                {student.name} ({student.grade} • {student.subject})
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

        {/* Tab switch: Compose vs History */}
        <div className="flex bg-slate-100 p-1 rounded-xl gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("compose")}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === "compose"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Compose Message
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("history")}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === "history"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Sent History ({pastMessages.length})</span>
          </button>
        </div>

        {activeTab === "compose" ? (
          <form onSubmit={handleSend} className="space-y-3">
            {/* Quick Templates */}
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                Quick Preset Templates
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TEMPLATES.map((tmpl, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleApplyTemplate(tmpl)}
                    className="px-2.5 py-1 bg-slate-50 hover:bg-indigo-50 hover:text-[#796AEF] border border-slate-200 hover:border-indigo-200 rounded-lg text-[11px] font-semibold text-slate-700 transition-all cursor-pointer"
                  >
                    {tmpl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Subject / Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Notification title..."
                required
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-[#796AEF] outline-none"
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Message Body</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write direct private message to student..."
                rows={3}
                required
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-[#796AEF] outline-none resize-none"
              />
            </div>

            {/* Action button text */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Action Button Text</label>
                <input
                  type="text"
                  value={actionText}
                  onChange={(e) => setActionText(e.target.value)}
                  placeholder="e.g. Re-enter UTR"
                  className="w-full h-8 px-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-[#796AEF] outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Action Link (Optional)</label>
                <input
                  type="text"
                  value={actionLink}
                  onChange={(e) => setActionLink(e.target.value)}
                  placeholder="e.g. /subscription"
                  className="w-full h-8 px-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-[#796AEF] outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full h-10 bg-[#796AEF] hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{isSending ? "Sending Notification..." : "Send Private Message Now"}</span>
            </button>
          </form>
        ) : (
          <AdminDirectMessageHistory pastMessages={pastMessages} />
        )}
      </div>
    </div>
  );
};

