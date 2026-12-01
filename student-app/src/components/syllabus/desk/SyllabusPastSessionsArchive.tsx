import React from "react";
import { Clock } from "lucide-react";

export interface SyllabusPastSessionsArchiveProps {
  pastSessions: any[];
  handleLoadPastSession?: (sess: any) => void;
}

export const SyllabusPastSessionsArchive: React.FC<SyllabusPastSessionsArchiveProps> = ({
  pastSessions,
  handleLoadPastSession,
}) => {
  if (!pastSessions || pastSessions.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-500" /> Recent Whiteboard Sessions
        </h3>
        <span className="text-xs text-slate-400">{pastSessions.length} sessions saved</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
        {pastSessions.slice(0, 6).map((sess, i) => (
          <div
            key={i}
            onClick={() => handleLoadPastSession?.(sess)}
            className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 cursor-pointer transition-all flex flex-col justify-between gap-2"
          >
            <span className="text-xs font-bold text-slate-800 truncate">
              {sess.activeDocumentName || sess.topicTitle || "Study Session"}
            </span>
            <span className="text-[10px] text-slate-400">
              {sess.timestamp ? new Date(sess.timestamp).toLocaleDateString() : "Saved session"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
