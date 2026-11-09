/**
 * ChalkboardLearnDesk.tsx
 * Interactive student response bar and Socratic learn desk.
 * Faithfully cloned from Cherry-AI reference core teaching architecture.
 *
 * Strict < 200 LOC, 100% modular.
 */
import React, { useState } from "react";
import { Sparkles, HelpCircle, Send } from "lucide-react";

export interface ChalkboardLearnDeskProps {
  teachingPhase?: string;
  state: string;
  onSelectPrompt?: (promptText: string) => void;
  isLightBg?: boolean;
}

export const ChalkboardLearnDesk: React.FC<ChalkboardLearnDeskProps> = ({
  teachingPhase = "intro",
  state,
  onSelectPrompt,
  isLightBg = false,
}) => {
  const [isDeskExpanded, setIsDeskExpanded] = useState(false);
  const [customDoubtText, setCustomDoubtText] = useState("");
  const isConnected = state === "speaking" || state === "listening" || state === "idle";

  const handlePromptClick = (text: string) => {
    if (!isConnected || !onSelectPrompt) return;
    onSelectPrompt(text);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDoubtText.trim() || !isConnected || !onSelectPrompt) return;
    onSelectPrompt(customDoubtText.trim());
    setCustomDoubtText("");
  };

  return (
    <div className={`w-full border-t transition-all duration-300 z-20 ${
      isLightBg ? "bg-[#F8F9FD] border-[#EFF1F5]" : "bg-[#0b1013]/90 border-white/10 backdrop-blur-md"
    }`}>
      {/* Expanded Quick Response Drawer */}
      {isDeskExpanded && (
        <div className="p-3 sm:p-4 border-b border-white/5 space-y-3">
          <div className="text-left space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" /> Socratic Mastery Feedback:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { label: "🌟 100% Clear!", desc: "Mastery achieved!", text: "Haan Ma'am, bilkul crystal-clear ho gaya! Koi doubt nahi hai, dynamic concept completely clear. Let's move to the next topic! 🚀" },
                { label: "🧐 75% Clear!", desc: "Need practical example", text: "Ma'am, 75% thoda-thoda samajh aya, but is concept ka real-life application example dubaara ek baar samjhao na please! 🔄" },
                { label: "⚠️ 50% Clear!", desc: "Formula is confusing", text: "Ma'am, concept me maza toh aya par whiteboard pe jo mathematical formula likha hai use dubaara expand karke batao na, thoda doubt hai." },
              ].map((lvl, index) => (
                <button
                  key={index}
                  type="button"
                  disabled={!isConnected}
                  onClick={() => handlePromptClick(lvl.text)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    isLightBg
                      ? "bg-white border-[#EFF1F5] hover:border-[#796AEF]/50 text-slate-800"
                      : "bg-white/[0.04] border-white/10 hover:border-amber-400/50 hover:bg-amber-400/10 text-zinc-200"
                  }`}
                >
                  <div className="text-[11px] font-bold text-amber-300">{lvl.label}</div>
                  <div className="text-[9px] text-zinc-400 mt-0.5">{lvl.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Interactive Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-2.5 sm:px-4 gap-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDeskExpanded(!isDeskExpanded)}
            className={`px-3 py-1.5 rounded-xl border text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
              isDeskExpanded
                ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                : isLightBg
                ? "bg-white border-[#EFF1F5] text-[#4A4E5A] hover:text-[#1E293B]"
                : "bg-white/5 border-white/10 text-zinc-300 hover:text-white hover:border-white/20"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{isDeskExpanded ? "Close Learn Desk" : "Open Learn Desk"}</span>
          </button>
          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">
            Phase: {teachingPhase}
          </span>
        </div>

        {/* Quick Question Chips */}
        <div className="flex-1 flex flex-wrap gap-1.5 items-center justify-start sm:justify-center">
          {[
            { label: "🔄 Explain Again", text: "Ma'am, ye concept dubaara samjhao na? 🔄" },
            { label: "🎨 Draw Diagram", text: "Can you draw a quick diagram or SVG schematic on the blackboard to show this? 🎨" },
            { label: "⚡ Math Shortcut", text: "Isko solve karne ki mathematical shortcut trick bataiye na ⚡" },
            { label: "🌍 Real Use", text: "Is topic ka daily life practical application kya hai? 🌍" },
          ].map((chip) => (
            <button
              key={chip.label}
              type="button"
              disabled={!isConnected}
              onClick={() => handlePromptClick(chip.text)}
              className={`px-2.5 py-1 text-[10.5px] font-semibold border rounded-lg transition-all text-left truncate max-w-[170px] ${
                isConnected
                  ? isLightBg
                    ? "bg-white border-[#EFF1F5] hover:border-[#796AEF] text-slate-700 cursor-pointer"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:text-white hover:border-amber-400 hover:bg-amber-400/10 cursor-pointer"
                  : "border-transparent bg-transparent text-zinc-600 cursor-not-allowed"
              }`}
              title={chip.text}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Custom Doubt Form */}
        <form
          onSubmit={handleCustomSubmit}
          className={`flex items-center border rounded-xl px-2.5 py-1 gap-2 min-w-[220px] ${
            isLightBg ? "bg-white border-[#EFF1F5] focus-within:border-[#796AEF]" : "bg-white/5 border-white/10 focus-within:border-amber-400/80"
          }`}
        >
          <input
            type="text"
            value={customDoubtText}
            onChange={(e) => setCustomDoubtText(e.target.value)}
            disabled={!isConnected}
            placeholder={isConnected ? "Ask Cherry Ma'am..." : "Connecting..."}
            className="bg-transparent text-[11px] text-zinc-100 placeholder-zinc-500 focus:outline-none flex-1 font-sans disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!customDoubtText.trim() || !isConnected}
            className="p-1 rounded-lg text-amber-400 hover:text-amber-300 disabled:opacity-30 cursor-pointer"
            title="Send Doubt"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
