import React from "react";
import { Sparkles, Send, Trash2, CheckCircle2 } from "lucide-react";
import { NoticePriority, SystemNotice } from "../../../types";

interface AdminNoticeBroadcastFormProps {
  title: string;
  setTitle: (val: string) => void;
  message: string;
  setMessage: (val: string) => void;
  priority: NoticePriority;
  setPriority: (val: NoticePriority) => void;
  activeNotice: SystemNotice | null;
  isPublishing: boolean;
  isUnpublishing: boolean;
  actionStatus: string | null;
  onPublish: (e: React.FormEvent) => void;
  onUnpublish: () => void;
  onApplyPreset: (title: string, message: string, priority: NoticePriority) => void;
}

export const AdminNoticeBroadcastForm: React.FC<AdminNoticeBroadcastFormProps> = ({
  title,
  setTitle,
  message,
  setMessage,
  priority,
  setPriority,
  activeNotice,
  isPublishing,
  isUnpublishing,
  actionStatus,
  onPublish,
  onUnpublish,
  onApplyPreset,
}) => {
  return (
    <form onSubmit={onPublish} className="mt-3.5 space-y-3.5">
      {/* 1-Tap Quick Presets */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#796AEF]" />
            1-Tap Quick Announcement Presets
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() =>
              onApplyPreset(
                "🔴 Live Doubt Class Starting",
                "Socratic interactive doubt clearing session is starting in 10 minutes. Join now with your questions!",
                "urgent"
              )
            }
            className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer"
          >
            🔴 Live Class Alert
          </button>
          <button
            type="button"
            onClick={() =>
              onApplyPreset(
                "🏆 JEE / NEET PYQ Battle Tonight",
                "Join today's Physics & Math speed sprint arena at 8:00 PM. Top ranks win extra streak points!",
                "warning"
              )
            }
            className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 transition-colors cursor-pointer"
          >
            🏆 Battle Arena Alert
          </button>
          <button
            type="button"
            onClick={() =>
              onApplyPreset(
                "✨ New Practice Sets Added",
                "Fresh 2024-2025 past year question blueprints are now unlocked in your Syllabus Desk.",
                "info"
              )
            }
            className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 text-[#796AEF] hover:bg-indigo-100 border border-indigo-200 transition-colors cursor-pointer"
          >
            ✨ Curriculum Update
          </button>
        </div>
      </div>

      {/* Title & Priority Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Headline / Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Live Physics Doubt Class in 15 Mins"
            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 focus:border-[#796AEF] transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Alert Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as NoticePriority)}
            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 focus:border-[#796AEF] transition-all cursor-pointer"
          >
            <option value="info">🔵 Info (General Notice)</option>
            <option value="warning">🟡 Warning (Important)</option>
            <option value="urgent">🔴 Urgent (High Priority)</option>
          </select>
        </div>
      </div>

      {/* Message Content */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          Notice Description / Content <span className="text-rose-500">*</span>
        </label>
        <textarea
          rows={2}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type announcement message here... (e.g., Keep your formula sheets ready for the upcoming electrostatics sprint!)"
          className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 focus:border-[#796AEF] transition-all resize-none"
        />
      </div>

      {/* ACTION BUTTON BAR - HIGH VISIBILITY */}
      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="submit"
          id="admin-broadcast-notice-btn"
          disabled={isPublishing || !message.trim()}
          className={`flex-1 min-h-[48px] flex items-center justify-center gap-2.5 py-3 px-5 rounded-xl text-sm font-extrabold text-white shadow-md transition-all duration-200 active:scale-[0.99] ${
            isPublishing || !message.trim()
              ? "bg-slate-300 text-slate-500 cursor-not-allowed opacity-75 shadow-none"
              : "bg-gradient-to-r from-[#796AEF] via-indigo-600 to-indigo-700 hover:from-[#6858e0] hover:to-indigo-800 shadow-indigo-300/50 hover:shadow-lg cursor-pointer ring-2 ring-[#796AEF]/30"
          }`}
        >
          {isPublishing ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Publishing Live Notice...</span>
            </>
          ) : (
            <>
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
                <Send className="w-4 h-4 text-white" />
              </div>
              <span className="text-[14px] tracking-wide">
                {activeNotice?.isActive || activeNotice?.active
                  ? "📢 Update & Broadcast Notice"
                  : "📢 Broadcast Notice"}
              </span>
              {!(activeNotice?.isActive || activeNotice?.active) && (
                <span className="ml-1.5 text-[10px] uppercase font-black bg-white/25 px-2 py-0.5 rounded-full tracking-wider">
                  Publish Live
                </span>
              )}
            </>
          )}
        </button>

        {(activeNotice?.isActive || activeNotice?.active) && (
          <button
            id="admin-unpublish-notice-btn"
            type="button"
            onClick={onUnpublish}
            disabled={isUnpublishing}
            className="flex items-center justify-center gap-2 min-h-[48px] py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-all active:scale-[0.99] cursor-pointer"
            title="Remove notice from student screen"
          >
            {isUnpublishing ? (
              <>
                <div className="w-4 h-4 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />
                <span>Unpublishing...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4 text-rose-600" />
                <span>Unpublish Notice</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Action Status Toast */}
      {actionStatus && (
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{actionStatus}</span>
        </div>
      )}
    </form>
  );
};
