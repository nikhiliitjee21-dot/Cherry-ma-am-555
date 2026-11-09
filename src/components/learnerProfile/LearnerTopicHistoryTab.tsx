import React from "react";

export interface TopicHistoryItem {
  topicName?: string;
  lastStudied?: string;
  confidenceScore?: number;
  status?: string;
  [key: string]: any;
}

interface LearnerTopicHistoryTabProps {
  topicHistory: TopicHistoryItem[];
}

export const LearnerTopicHistoryTab: React.FC<LearnerTopicHistoryTabProps> = ({
  topicHistory,
}) => {
  return (
    <div className="space-y-3">
      <h3 className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">
        Studied Topics & Mastery Ratings
      </h3>
      {topicHistory.length === 0 ? (
        <p className="text-center text-slate-400 p-6 bg-slate-50 rounded-xl border border-slate-200">
          No session history recorded yet.
        </p>
      ) : (
        <div className="space-y-2">
          {topicHistory.map((topic, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-2xs">
              <div>
                <h4 className="font-bold text-slate-900">{topic.topicName}</h4>
                <p className="text-[10px] text-slate-500">
                  Last studied: {new Date(topic.lastStudied).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-500">Confidence</span>
                  <span className="block text-sm font-black text-indigo-600">{topic.confidenceScore}/10</span>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                  topic.status === "completed"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}>
                  {topic.status === "completed" ? "Mastered 🎓" : "Revisit Needed 📌"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
