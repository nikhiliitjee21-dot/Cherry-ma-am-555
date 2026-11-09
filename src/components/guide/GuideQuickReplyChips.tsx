import React from "react";
import { Sparkles, ArrowRight, PenTool, Lightbulb, CheckCircle2, RotateCcw } from "lucide-react";
import { ChatMessage } from "./types";

interface GuideQuickReplyChipsProps {
  lastMessage: ChatMessage | null;
  isLoading: boolean;
  onSelectPrompt: (promptText: string) => void;
  onOpenRoughWork?: () => void;
  onClearChat?: () => void;
}

interface QuickChip {
  label: string;
  actionText: string;
  icon?: string;
  isAction?: "roughWork" | "clearChat";
}

export const GuideQuickReplyChips: React.FC<GuideQuickReplyChipsProps> = ({
  lastMessage,
  isLoading,
  onSelectPrompt,
  onOpenRoughWork,
  onClearChat,
}) => {
  if (isLoading || !lastMessage || lastMessage.sender !== "ai") {
    return null;
  }

  const text = lastMessage.text.toLowerCase();

  const getContextualChips = (): QuickChip[] => {
    // 1. If Initial Greeting
    if (
      lastMessage.id.startsWith("init-guide") ||
      (text.includes("namaste") && text.includes("welcome to **problem guide"))
    ) {
      return [
        { label: "Optics / Lens Numerical", actionText: "Let's guide a Lens / Mirror numerical problem with focal length and magnification.", icon: "📐" },
        { label: "Electricity / Circuits", actionText: "Let's solve an Electricity numerical with Ohm's law and equivalent resistance.", icon: "⚡" },
        { label: "Chemical Equation / Moles", actionText: "Please guide me to balance a chemical equation and calculate mass.", icon: "🧪" },
        { label: "Rough Work Pad", actionText: "", icon: "✍️", isAction: "roughWork" },
      ];
    }

    // 2. If Problem is Solved / Congratulations
    if (
      text.includes("boxed{") ||
      text.includes("congratulat") ||
      text.includes("badhai") ||
      text.includes("shabash") ||
      text.includes("solved") ||
      text.includes("final answer")
    ) {
      return [
        { label: "Next Question 🎯", actionText: "Awesome! Let's solve another numerical from this chapter.", icon: "🎯" },
        { label: "Exam Pro-Tips 🏆", actionText: "What are the common mistakes to avoid in this topic for board exams?", icon: "🏆" },
        { label: "Practice Similar 📝", actionText: "Can you give me a similar numerical to test my understanding?", icon: "📝" },
      ];
    }

    // 3. If Step 2 / 3 Scaffolding (Calculation Ongoing)
    if (
      text.includes("step 2") ||
      text.includes("step 3") ||
      text.includes("calculation") ||
      text.includes("values put") ||
      text.includes("retry")
    ) {
      return [
        { label: "Got the answer! 🎉", actionText: "I calculated the answer! Here is what I got: ", icon: "🎉" },
        { label: "Next step kya hoga? 👣", actionText: "I've substituted the values. What should I do in the next step?", icon: "👣" },
        { label: "Stuck on calculation 😅", actionText: "I'm having difficulty solving this calculation. Can you give a micro-hint?", icon: "💡" },
        { label: "Rough Work Pad ✍️", actionText: "", icon: "✍️", isAction: "roughWork" },
      ];
    }

    // 4. If Step 1 / Formula Hint Given
    if (
      text.includes("step 1") ||
      text.includes("formula") ||
      text.includes("core concept") ||
      text.includes("खुद से हल") ||
      text.includes("प्रयास करें")
    ) {
      return [
        { label: "Values put kar li! ✍️", actionText: "I have written down the formula and substituted the given values.", icon: "✍️" },
        { label: "Check my formula 🔍", actionText: "Is this the correct formula to use for this question?", icon: "🔍" },
        { label: "Micro-hint please 💡", actionText: "Can you give me a small hint for how to rearrange the formula?", icon: "💡" },
        { label: "Rough Work ✍️", actionText: "", icon: "✍️", isAction: "roughWork" },
      ];
    }

    // 5. Default / Problem Breakdown Given
    return [
      { label: "Ready for Step 1 🚀", actionText: "I understand the given and to-find values! Let's proceed to Step 1.", icon: "🚀" },
      { label: "Formula hint do 💡", actionText: "Which formula applies to these given parameters?", icon: "💡" },
      { label: "Explain Given again 🤔", actionText: "Can you clarify the sign convention for the given values?", icon: "🤔" },
      { label: "Rough Work ✍️", actionText: "", icon: "✍️", isAction: "roughWork" },
    ];
  };

  const chips = getContextualChips();

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 text-xs select-none">
      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1 pl-1">
        <Sparkles className="w-3 h-3 text-[#796AEF]" />
        Quick:
      </span>

      {chips.map((chip, cIdx) => (
        <button
          key={`quick-chip-${cIdx}`}
          type="button"
          onClick={() => {
            if (chip.isAction === "roughWork") {
              onOpenRoughWork?.();
            } else if (chip.isAction === "clearChat") {
              onClearChat?.();
            } else if (chip.actionText) {
              onSelectPrompt(chip.actionText);
            }
          }}
          className="px-2.5 py-1 bg-white hover:bg-indigo-50 hover:text-indigo-700 active:scale-95 text-slate-700 border border-slate-200/90 rounded-full text-[11px] font-semibold shrink-0 cursor-pointer flex items-center gap-1.5 shadow-2xs transition-all"
        >
          {chip.icon && <span>{chip.icon}</span>}
          <span>{chip.label}</span>
        </button>
      ))}
    </div>
  );
};
