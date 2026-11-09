import React from "react";
import { motion } from "motion/react";
import { Sparkles, Copy, Check, Volume2, CheckCheck } from "lucide-react";
import { MathRenderer } from "../MathRenderer";
import { ChatMessage } from "./types";

export interface CounselorMessageBubbleProps {
  msg: ChatMessage;
  studentName: string;
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
  onLiveDiscuss: (text: string) => void;
  onTriggerBreathing: (label: string) => void;
}

export const CounselorMessageBubble: React.FC<CounselorMessageBubbleProps> = ({
  msg,
  studentName,
  copiedId,
  onCopy,
  onLiveDiscuss,
  onTriggerBreathing,
}) => {
  const isUser = msg.sender === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-start ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`relative p-3.5 sm:p-4 text-[13.5px] sm:text-sm font-sans leading-relaxed transition-all ${
          isUser
            ? "bg-[#EEF2FF] text-slate-900 border border-indigo-200/90 rounded-2xl rounded-tr-xs max-w-[86%] sm:max-w-[76%] shadow-2xs"
            : "bg-white text-slate-900 border border-slate-200/90 rounded-2xl rounded-tl-xs w-full max-w-[96%] sm:max-w-[90%] shadow-xs"
        }`}
      >
        {/* Header (Sender Label + Action Bar) */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2 text-[11px] font-mono">
          <span
            className={`font-bold uppercase tracking-wider flex items-center gap-1 ${
              isUser ? "text-indigo-900" : "text-[#796AEF]"
            }`}
          >
            {isUser ? studentName || "You" : "Kiara AI Counselor 👩‍🎓"}
            {!isUser && <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />}
          </span>

          {!isUser && (
            <div className="flex items-center gap-1.5 ml-2">
              <button
                type="button"
                onClick={() => onCopy(msg.text, msg.id)}
                className="hover:text-[#796AEF] text-slate-500 transition-colors p-1 cursor-pointer flex items-center gap-1 font-bold text-[10px] bg-slate-50 hover:bg-indigo-50 px-2 py-0.5 rounded-lg border border-slate-200/80"
                title="Copy response"
              >
                {copiedId === msg.id ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-600 font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onLiveDiscuss(msg.text)}
                className="text-[#796AEF] bg-indigo-50 hover:bg-indigo-100 p-1 px-2 rounded-lg border border-indigo-200/90 cursor-pointer flex items-center gap-1 font-bold text-[10px] shadow-2xs active:scale-95 transition-all group"
                title="Live Voice Discussion with Kiara 🎙️"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#796AEF] group-hover:scale-110 transition-transform" />
                <span>Discuss</span>
              </button>
            </div>
          )}
        </div>

        {/* Formatted Text Body */}
        <div className="space-y-2 font-sans leading-relaxed text-[13.5px] sm:text-sm">
          {msg.text.split("\n\n").map((paragraph, pIdx) => (
            <div key={pIdx} className="leading-relaxed">
              {paragraph.includes("$") || paragraph.includes("\\") ? (
                <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl p-2.5 my-1 text-slate-900">
                  <MathRenderer text={paragraph} isLightBg={true} />
                </div>
              ) : (
                paragraph.split("**").map((chunk, cIdx) =>
                  cIdx % 2 === 1 ? (
                    <strong
                      key={cIdx}
                      className={isUser ? "text-indigo-950 font-extrabold" : "text-slate-900 font-bold"}
                    >
                      {chunk}
                    </strong>
                  ) : (
                    chunk
                  )
                )
              )}
            </div>
          ))}
        </div>

        {/* Stress-Adaptive Counseling Shield Card */}
        {!isUser &&
          msg.sentiment &&
          (msg.sentiment.mood === "anxious" ||
            msg.sentiment.mood === "frustrated" ||
            msg.sentiment.requiresBreathing) && (
            <div className="mt-3 p-3 bg-gradient-to-br from-rose-50/90 to-amber-50/70 border border-rose-200/90 rounded-2xl text-left space-y-2 shadow-2xs">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] font-mono font-bold text-rose-700 uppercase flex items-center gap-1.5">
                  <span>🧠 Emotion Sensing:</span>
                  <span className="font-sans font-extrabold">{msg.sentiment.moodLabel}</span>
                </span>
                <span className="text-[10px] font-mono font-bold bg-white text-rose-800 px-2 py-0.5 rounded-full border border-rose-200 shadow-2xs">
                  Stress: {msg.sentiment.stressLevel.toUpperCase()}
                </span>
              </div>

              {msg.sentiment.actionTip && (
                <p className="text-xs text-slate-700 font-medium italic bg-white/80 p-2 rounded-xl border border-rose-100">
                  💡 "{msg.sentiment.actionTip}"
                </p>
              )}

              <div className="pt-1 flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => onTriggerBreathing(msg.sentiment?.moodLabel || "Stress Relief Reset")}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all shadow-xs cursor-pointer active:scale-95"
                >
                  <span>🧘</span>
                  <span>Take 1-Min Calming Breath</span>
                </button>

                <button
                  type="button"
                  onClick={() => onLiveDiscuss(msg.text)}
                  className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-[11px] px-2.5 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer shadow-2xs active:scale-95"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#796AEF]" />
                  <span>Voice Call Kiara 🎙️</span>
                </button>
              </div>
            </div>
          )}

        {/* Timestamp & Status */}
        <div className="flex items-center justify-end gap-1 mt-1.5 text-[10.5px] text-slate-400 font-sans">
          <span>{msg.timestamp}</span>
          {isUser && <CheckCheck className="w-3.5 h-3.5 text-[#796AEF] font-bold" />}
        </div>
      </div>
    </motion.div>
  );
};
