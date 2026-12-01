/**
 * AdminStudentCrmNotesTab.tsx
 * Tab component for viewing and creating internal Admin CRM notes (< 220 LOC)
 * Domain: Admin CRM
 */
import React, { useState } from "react";
import {
  FileText,
  Plus,
  Trash2,
  Calendar,
  AlertCircle,
  Tag,
  Loader2,
  Clock,
  Sparkles,
} from "lucide-react";
import { StudentCrmNote, CrmNoteTag, CrmNotePriority } from "../../../types";

interface AdminStudentCrmNotesTabProps {
  notes: StudentCrmNote[];
  isLoading: boolean;
  onAddNote: (params: {
    tag: CrmNoteTag;
    content: string;
    priority: CrmNotePriority;
    followUpDate?: string;
  }) => Promise<void>;
  onDeleteNote: (noteId: string) => Promise<void>;
}

const TAG_CONFIG: Record<CrmNoteTag, { label: string; bg: string; text: string }> = {
  academic_intervention: {
    label: "Academic Focus",
    bg: "bg-indigo-50",
    text: "text-[#796AEF] border-indigo-200",
  },
  payment_followup: {
    label: "Payment & UTR",
    bg: "bg-amber-50",
    text: "text-amber-800 border-amber-200",
  },
  parent_query: {
    label: "Parent Query",
    bg: "bg-purple-50",
    text: "text-purple-700 border-purple-200",
  },
  technical_issue: {
    label: "Tech / Cache Issue",
    bg: "bg-rose-50",
    text: "text-rose-700 border-rose-200",
  },
  general: {
    label: "General Remark",
    bg: "bg-slate-100",
    text: "text-slate-700 border-slate-200",
  },
};

export const AdminStudentCrmNotesTab: React.FC<AdminStudentCrmNotesTabProps> = ({
  notes,
  isLoading,
  onAddNote,
  onDeleteNote,
}) => {
  const [content, setContent] = useState("");
  const [tag, setTag] = useState<CrmNoteTag>("academic_intervention");
  const [priority, setPriority] = useState<CrmNotePriority>("normal");
  const [followUpDate, setFollowUpDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    try {
      await onAddNote({
        tag,
        content,
        priority,
        followUpDate: followUpDate || undefined,
      });
      setContent("");
      setFollowUpDate("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Create Note Card */}
      <form onSubmit={handleSubmit} className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>Add Internal Staff Note</span>
          </span>
          <span className="text-[10px] text-slate-400 font-medium">Visible only to Admins</span>
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="e.g. Student struggled with Calculus derivations in recent session. Follow up on next quiz..."
          rows={2}
          required
          className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:border-[#796AEF] outline-none resize-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <select
              value={tag}
              onChange={(e) => setTag(e.target.value as CrmNoteTag)}
              className="h-7 px-2 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 outline-none"
            >
              <option value="academic_intervention">Academic Focus</option>
              <option value="payment_followup">Payment & UTR</option>
              <option value="parent_query">Parent Query</option>
              <option value="technical_issue">Technical Issue</option>
              <option value="general">General Remark</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as CrmNotePriority)}
              className="h-7 px-2 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 outline-none"
            >
              <option value="normal">Normal</option>
              <option value="high">High Priority</option>
              <option value="urgent">Urgent</option>
            </select>

            <input
              type="date"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
              title="Follow-up Date"
              className="h-7 px-2 bg-white border border-slate-200 rounded-lg text-[11px] text-slate-600 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            className="h-7 px-3 bg-[#796AEF] hover:bg-indigo-700 text-white rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Plus className="w-3 h-3" />}
            <span>Save Note</span>
          </button>
        </div>
      </form>

      {/* Notes List */}
      <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
        {isLoading ? (
          <div className="text-center py-6 text-slate-400 text-xs flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#796AEF]" />
            <span>Loading notes...</span>
          </div>
        ) : notes.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-xs">
            No internal staff notes recorded yet for this student.
          </div>
        ) : (
          notes.map((note, nIdx) => {
            const conf = TAG_CONFIG[note.tag] || TAG_CONFIG.general;
            return (
              <div key={`crm-note-${nIdx}-${note.id || nIdx}`} className="p-3 bg-white border border-slate-200 rounded-xl space-y-1.5 shadow-2xs">
                <div className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] border ${conf.bg} ${conf.text}`}>
                      {conf.label}
                    </span>
                    {note.priority !== "normal" && (
                      <span className="px-1.5 py-0.5 rounded-md font-bold text-[9.5px] bg-rose-50 text-rose-700 border border-rose-200">
                        {note.priority.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-[10px]">
                    <span className="flex items-center gap-0.5 font-mono">
                      <Clock className="w-3 h-3" />
                      {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer p-0.5"
                      title="Delete note"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">{note.content}</p>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-50">
                  <span>By {note.authorName} ({note.authorEmail})</span>
                  {note.followUpDate && (
                    <span className="text-indigo-600 font-bold flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Follow-up: {note.followUpDate}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
