import React from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX, Copy, Check, CheckCheck, Square } from "lucide-react";
import { ChatMessage } from "./types";
import { MathRenderer } from "../MathRenderer";
import { VectorDisplay } from "../VectorDisplay";
import { GuideStructuredMessageRenderer } from "./GuideStructuredMessageRenderer";

export interface ProblemGuideMessageBubbleProps {
  msg: ChatMessage;
  copiedId: string | null;
  isSpeaking?: boolean;
  onCopy: (text: string, id: string) => void;
  onStartTaraVoiceDiscussion: (text: string) => void;
  onToggleSpeak?: (text: string, id: string) => void;
}

export const ProblemGuideMessageBubble: React.FC<ProblemGuideMessageBubbleProps> = ({
  msg,
  copiedId,
  isSpeaking = false,
  onCopy,
  onStartTaraVoiceDiscussion,
  onToggleSpeak,
}) => {
  const isUser = msg.sender === "user";

  const renderFormattedMessageText = (rawText: string) => {
    // Universal regex matching fenced SVGs (```xml, ```svg, ```html, or bare ```) OR bare inline <svg>...</svg> OR <diagram> tags
    const svgRegex = /(?:```(?:xml|svg|html)?\s*(<svg[\s\S]*?<\/svg>)\s*```|(<svg[\s\S]*?<\/svg>)|(<diagram[\s\S]*?<\/diagram>)|(<primitive[\s\S]*?<\/primitive>))/gi;
    const parts: Array<{ type: "svg" | "text"; content: string }> = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = svgRegex.exec(rawText)) !== null) {
      if (match.index > lastIndex) {
        const textContent = rawText.substring(lastIndex, match.index);
        if (textContent.trim()) {
          parts.push({ type: "text", content: textContent });
        }
      }
      const svgContent = match[1] || match[2] || match[3] || match[4] || match[0];
      const cleanSvg = svgContent.replace(/```(?:xml|svg|html)?/gi, "").replace(/```/g, "").trim();
      parts.push({ type: "svg", content: cleanSvg });
      lastIndex = svgRegex.lastIndex;
    }

    if (lastIndex < rawText.length) {
      const textContent = rawText.substring(lastIndex);
      if (textContent.trim()) {
        parts.push({ type: "text", content: textContent });
      }
    }

    if (parts.length === 0 && rawText.trim()) {
      parts.push({ type: "text", content: rawText });
    }

    return (
      <div className="space-y-3 text-slate-800">
        {parts.map((part, pIdx) => {
          if (part.type === "svg") {
            return (
              <VectorDisplay
                key={`vector-guide-${pIdx}`}
                rawSvg={part.content}
                index={pIdx}
                isLightBg={true}
              />
            );
          }

          return (
            <GuideStructuredMessageRenderer
              key={`text-guide-${pIdx}`}
              content={part.content}
            />
          );
        })}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
    >
      <div
        className={`max-w-[92%] sm:max-w-[82%] md:max-w-[75%] rounded-2xl p-3.5 sm:p-4 shadow-sm relative group text-left ${
          isUser
            ? "bg-[#796AEF] text-white rounded-tr-none shadow-md shadow-indigo-500/10"
            : "bg-white text-slate-800 rounded-tl-none border border-slate-200/90 shadow-sm"
        }`}
      >
        {/* Sender Header for AI */}
        {!isUser && (
          <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-indigo-50 text-[#796AEF] border border-indigo-200 flex items-center justify-center text-xs font-bold">
                🧭
              </span>
              <span className="text-[11px] font-bold text-indigo-950">
                Tara Ma'am (Problem Guide)
              </span>
            </div>
            <span className="text-[9px] font-mono text-slate-400">
              {msg.timestamp}
            </span>
          </div>
        )}

        {/* Attached Image Preview */}
        {msg.imagePreview && (
          <div className="mb-2.5 rounded-xl overflow-hidden border border-indigo-200/60 bg-white flex flex-col relative shadow-xs text-slate-800">
            {msg.text.toLowerCase().includes("rough work") && (
              <div className="px-2.5 py-1 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between text-[10px] font-semibold text-indigo-700">
                <span className="flex items-center gap-1">
                  <span>✍️</span>
                  <span>Student's Rough Work Pad</span>
                </span>
                <span className="font-mono text-[9px] text-indigo-500 uppercase">Canvas Snapshot</span>
              </div>
            )}
            <div className="p-1 flex items-center justify-center max-h-56 overflow-hidden bg-white">
              <img
                src={msg.imagePreview}
                alt="Problem or Rough Work"
                className="max-h-52 w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        )}

        {/* Formatted Message Content */}
        {isUser ? (
          <p className="text-xs sm:text-sm whitespace-pre-wrap leading-relaxed">
            {msg.text}
          </p>
        ) : (
          renderFormattedMessageText(msg.text)
        )}

        {/* Footer & Actions */}
        <div
          className={`mt-2.5 pt-2 flex items-center justify-between text-[10px] ${
            isUser
              ? "text-indigo-200 border-t border-white/20"
              : "text-slate-400 border-t border-slate-100"
          }`}
        >
          {isUser ? (
            <div className="flex items-center gap-1 ml-auto">
              <span>{msg.timestamp}</span>
              <CheckCheck className="w-3.5 h-3.5 text-white" />
            </div>
          ) : (
            <div className="flex items-center justify-between w-full">
              <span className="font-mono text-[9px]">Socratic Guidance</span>

              <div className="flex items-center gap-1.5">
                {/* Instant Inline TTS Read-Aloud */}
                {onToggleSpeak && (
                  <button
                    type="button"
                    onClick={() => onToggleSpeak(msg.text, msg.id)}
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold text-[11px] transition-all cursor-pointer shadow-2xs active:scale-95 ${
                      isSpeaking
                        ? "bg-rose-50 text-rose-600 border border-rose-200 animate-pulse font-bold"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                    }`}
                    title={isSpeaking ? "Stop speech audio" : "Listen (तारा मैम की आवाज में सुनें)"}
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="w-3 h-3 fill-rose-600 text-rose-600" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-slate-600" />
                        <span>Listen</span>
                      </>
                    )}
                  </button>
                )}

                {/* Live Voice Discussion Trigger */}
                <button
                  type="button"
                  id={`btn-live-voice-${msg.id}`}
                  onClick={() => onStartTaraVoiceDiscussion(msg.text)}
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border border-indigo-200/90 font-semibold text-[11px] transition-all cursor-pointer shadow-2xs group active:scale-95"
                  title="Tara Ma'am ke sath Live Voice Discussion shuru karein 🎙️"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#796AEF] group-hover:scale-110 transition-transform" />
                  <span className="font-medium">Live Discuss</span>
                </button>

                {/* Copy Text */}
                <button
                  type="button"
                  onClick={() => onCopy(msg.text, msg.id)}
                  className="p-1 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors cursor-pointer"
                  title="Copy text"
                >
                  {copiedId === msg.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
