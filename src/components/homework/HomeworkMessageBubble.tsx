import React from "react";
import { motion } from "motion/react";
import { Sparkles, Copy, Check, Volume2, VolumeX, CheckCheck } from "lucide-react";
import { ChatMessage } from "./homeworkTypes";
import { cleanHomeworkText } from "./homeworkUtils";
import { MathRenderer } from "../MathRenderer";
import { VectorDisplay } from "../VectorDisplay";

export interface HomeworkMessageBubbleProps {
  msg: ChatMessage;
  studentName?: string;
  copiedId: string | null;
  speakingMessageId: string | null;
  onCopy: (text: string, msgId: string) => void;
  onSpeech: (text: string, msgId: string) => void;
}

export const HomeworkMessageBubble: React.FC<HomeworkMessageBubbleProps> = ({
  msg,
  studentName,
  copiedId,
  speakingMessageId,
  onCopy,
  onSpeech,
}) => {
  const isUser = msg.sender === "user";

  const renderFormattedMessageText = (rawText: string) => {
    const textToRender = cleanHomeworkText(rawText);
    const svgRegex = /```(?:xml|svg)?\s*(<svg[\s\S]*?<\/svg>)\s*```/gi;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = svgRegex.exec(textToRender)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: "text", content: textToRender.substring(lastIndex, match.index) });
      }
      parts.push({ type: "svg", content: match[1] });
      lastIndex = svgRegex.lastIndex;
    }

    if (lastIndex < textToRender.length) {
      parts.push({ type: "text", content: textToRender.substring(lastIndex) });
    }

    return (
      <div className="space-y-3 text-slate-800">
        {parts.map((part, pIdx) => {
          if (part.type === "svg") {
            return (
              <VectorDisplay 
                key={pIdx} 
                rawSvg={part.content} 
                index={pIdx} 
                isLightBg={true} 
              />
            );
          }

          return (
            <div key={pIdx} className="leading-relaxed font-sans text-xs sm:text-sm whitespace-pre-wrap text-slate-900">
              <MathRenderer text={part.content} isLightBg={true} />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-start ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`relative p-3.5 sm:p-4 text-xs sm:text-sm shadow-sm font-sans leading-relaxed ${
          msg.sender === "user"
            ? "bg-[#796AEF] text-white rounded-2xl rounded-tr-none shadow-md shadow-indigo-500/10 max-w-[88%] sm:max-w-[78%]"
            : "bg-white text-slate-800 border border-slate-200/90 rounded-2xl rounded-tl-none w-full max-w-[96%] sm:max-w-[90%]"
        }`}
      >
        {/* Message Header (AI Sender Label or Subject Tag) */}
        {!isUser && (
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2 text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-indigo-50 text-[#796AEF] border border-indigo-200 flex items-center justify-center text-xs font-bold">
                📝
              </span>
              <span className="font-bold text-indigo-950">
                Cherry Homework Assistant
              </span>
              <Sparkles className="w-3 h-3 text-amber-500" />
            </div>

            {/* AI Action Toolbar (Copy & Audio) */}
            <div className="flex items-center gap-1.5 ml-2">
              <button
                type="button"
                onClick={() => onCopy(msg.text, msg.id)}
                className="hover:bg-indigo-100 text-[#796AEF] transition-colors p-1 cursor-pointer flex items-center gap-1 font-bold text-[9.5px] bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-200/80 active:scale-95"
                title="Copy solution text for notebook"
              >
                {copiedId === msg.id ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-600">Copied!</span>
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
                onClick={() => onSpeech(msg.text, msg.id)}
                className="hover:bg-amber-100 text-slate-600 hover:text-amber-700 transition-colors bg-slate-100 p-1 rounded-lg border border-slate-200 cursor-pointer active:scale-95"
                title="Listen to audio"
              >
                {speakingMessageId === msg.id ? (
                  <VolumeX className="w-3 h-3 text-amber-600 animate-pulse" />
                ) : (
                  <Volume2 className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>
        )}

        {/* User Attached Photo Preview */}
        {msg.imagePreview && (
          <div className="mb-2.5 rounded-xl overflow-hidden border border-slate-200 max-w-xs shadow-sm bg-slate-900">
            <img src={msg.imagePreview} alt="Attached Homework Question" className="w-full max-h-48 object-cover" />
          </div>
        )}

        {/* Message Content Body */}
        {msg.sender === "user" ? (
          <div className="leading-relaxed whitespace-pre-wrap text-white font-sans text-xs sm:text-sm">
            <MathRenderer text={msg.text} isLightBg={false} />
          </div>
        ) : (
          renderFormattedMessageText(msg.text)
        )}

        {/* Footer Timestamp & Delivery Indicator */}
        <div className={`flex items-center justify-end gap-1 mt-2 text-[10px] ${
          msg.sender === "user" ? "text-indigo-200" : "text-slate-400"
        }`}>
          <span>{msg.timestamp}</span>
          {msg.sender === "user" && (
            <CheckCheck className="w-3.5 h-3.5 text-white" />
          )}
        </div>
      </div>
    </motion.div>
  );
};
