import React from "react";
import { RefreshCw } from "lucide-react";
import { ChatMessage } from "./types";
import { CounselorMessageBubble } from "./CounselorMessageBubble";

export interface CounselorChatFeedProps {
  chatContainerRef: React.RefObject<HTMLDivElement | null>;
  messages: ChatMessage[];
  studentName: string;
  copiedId: string | null;
  isLoading: boolean;
  onCopy: (text: string, id: string) => void;
  onLiveDiscuss: (text: string) => void;
  onTriggerBreathing: (label: string) => void;
}

export const CounselorChatFeed: React.FC<CounselorChatFeedProps> = ({
  chatContainerRef,
  messages,
  studentName,
  copiedId,
  isLoading,
  onCopy,
  onLiveDiscuss,
  onTriggerBreathing,
}) => {
  return (
    <div
      ref={chatContainerRef}
      className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3.5 text-left relative bg-slate-50"
      style={{
        backgroundImage: "radial-gradient(#cbd5e1 0.75px, transparent 0.75px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="max-w-3xl mx-auto w-full space-y-3.5">
        <div className="flex justify-center my-1.5">
          <span className="bg-white/90 backdrop-blur-xs border border-slate-200 text-slate-500 text-[11px] font-sans font-medium px-3.5 py-1 rounded-full shadow-2xs text-center max-w-md">
            🔒 Private & Confidential Session with **Kiara AI Counselor**
          </span>
        </div>

        {messages.map((msg) => (
          <CounselorMessageBubble
            key={msg.id}
            msg={msg}
            studentName={studentName}
            copiedId={copiedId}
            onCopy={onCopy}
            onLiveDiscuss={onLiveDiscuss}
            onTriggerBreathing={onTriggerBreathing}
          />
        ))}

        {isLoading && (
          <div className="flex items-center justify-start my-2">
            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs p-3 px-4 flex items-center space-x-2 text-xs text-slate-800 shadow-xs">
              <RefreshCw className="w-4 h-4 text-[#796AEF] animate-spin" />
              <span className="font-medium text-[#796AEF] animate-pulse">
                Kiara is crafting personalized academic advice...
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
