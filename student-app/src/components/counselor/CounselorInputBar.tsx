import React from "react";
import { Sparkles, Send } from "lucide-react";

export interface CounselorInputBarProps {
  inputText: string;
  setInputText: (val: string) => void;
  isLoading: boolean;
  onSendMessage: (text?: string) => void;
  subject: string;
  promptCategory: "topics" | "moods";
  setPromptCategory: (cat: "topics" | "moods") => void;
  quickPrompts: Array<{ emoji: string; label: string; prompt: string }>;
  onOpenBreathingModal: () => void;
}

export const CounselorInputBar: React.FC<CounselorInputBarProps> = ({
  inputText,
  setInputText,
  isLoading,
  onSendMessage,
  subject,
  promptCategory,
  setPromptCategory,
  quickPrompts,
  onOpenBreathingModal,
}) => {
  return (
    <>
      {/* Unified Smart Context & Prompt Ribbon */}
      <div className="px-2 py-1.5 sm:px-3 bg-white border-t border-slate-200/90 shrink-0 text-left shadow-2xs">
        <div className="max-w-3xl mx-auto w-full flex items-center gap-2 min-w-0">
          {/* Category Switcher Tabs */}
          <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-xl shrink-0 border border-slate-200/80">
            <button
              type="button"
              onClick={() => setPromptCategory("topics")}
              className={`text-[11px] font-bold px-2 py-1 rounded-lg transition-all cursor-pointer ${
                promptCategory === "topics"
                  ? "bg-white text-[#796AEF] shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              ⚡ Topics
            </button>
            <button
              type="button"
              onClick={() => setPromptCategory("moods")}
              className={`text-[11px] font-bold px-2 py-1 rounded-lg transition-all cursor-pointer ${
                promptCategory === "moods"
                  ? "bg-white text-[#796AEF] shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              🧠 Moods
            </button>
          </div>

          {/* Horizontal Scrolling Pills */}
          <div className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar min-w-0">
            {promptCategory === "topics" ? (
              quickPrompts.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSendMessage(item.prompt)}
                  className="shrink-0 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-900 text-[11px] font-semibold px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer shadow-2xs active:scale-95"
                >
                  <span>{item.emoji}</span>
                  <span>{item.label}</span>
                </button>
              ))
            ) : (
              [
                { emoji: "😰", label: "Exam Anxiety", prompt: "Kiara, mujhe bohot exam anxiety aur darr lag raha hai ki exam me sab bhool jaunga. Please mujhe calm karo aur guide karo." },
                { emoji: "😤", label: "Stuck & Frustrated", prompt: "Kiara, mujhse tough questions solve nahi ho rahe hain aur bohot frustration ho rahi hai. Main kya karoon?" },
                { emoji: "🥱", label: "Mental Fatigue", prompt: "Kiara, mera dimag bohot thak gaya hai aur padhai me bilkul focus nahi ho pa raha. Mujhe recharge routine batao." },
                { emoji: "🚀", label: "High Motivation", prompt: "Kiara, I am energetic today! Mujhe 95%+ score karne ka fast-track revision strategy batao." },
              ].map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSendMessage(item.prompt)}
                  className="shrink-0 bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-700 hover:text-rose-900 text-[11px] font-semibold px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer shadow-2xs active:scale-95"
                >
                  <span>{item.emoji}</span>
                  <span>{item.label}</span>
                </button>
              ))
            )}
          </div>

          {/* Pinned 1-Min Calmer Button */}
          <button
            type="button"
            onClick={onOpenBreathingModal}
            className="shrink-0 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[11px] font-bold px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer shadow-2xs active:scale-95"
            title="Open 1-Minute Calming Box Breathing"
          >
            <span>🧘</span>
            <span className="hidden xs:inline">1-Min</span>
          </button>
        </div>
      </div>

      {/* Clean Floating Input Bar */}
      <div className="px-3 py-2 sm:py-2.5 bg-white border-t border-slate-200/80 shrink-0 text-left relative z-20 w-full box-border pb-[max(8px,env(safe-area-inset-bottom))]">
        <div className="max-w-3xl mx-auto w-full">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSendMessage();
            }}
            className="flex items-center gap-2 w-full min-w-0"
          >
            <div className="flex-1 min-w-0 bg-slate-50 hover:bg-slate-100/60 focus-within:bg-white rounded-2xl border border-slate-200/90 focus-within:border-[#796AEF] focus-within:ring-2 focus-within:ring-indigo-100 flex items-center px-3 py-1.5 shadow-2xs transition-all overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  onSendMessage(
                    "Kiara, give me pro tips for study timetables, stress management, and formula tricks!"
                  )
                }
                className="text-slate-400 hover:text-[#796AEF] p-1 rounded-full transition-colors cursor-pointer shrink-0"
                title="Get Pro Tips from Kiara"
              >
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Ask Kiara about ${subject} study strategies, timetables, formulas, stress...`}
                className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-[13.5px] sm:text-sm font-medium focus:outline-none px-2 py-1"
              />
            </div>

            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-[#796AEF] hover:bg-[#6855ea] disabled:opacity-40 text-white flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
              title="Send message to Kiara"
            >
              <Send className="w-4 h-4 text-white ml-0.5" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
