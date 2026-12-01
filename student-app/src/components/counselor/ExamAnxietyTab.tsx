import React from "react";
import { Heart } from "lucide-react";

export interface ExamAnxietyTabProps {
  onOpenBreathingModal: () => void;
  onAskKiaraExamStress: () => void;
}

const MINDSET_CARDS = [
  {
    title: "4-7-8 Breathing Reset",
    tag: "Instant Anxiety Reduction",
    emoji: "🫁",
    steps:
      "Inhale through nose for 4s → Hold breath for 7s → Exhale slowly through mouth for 8s. Repeat 3 times before starting an exam.",
  },
  {
    title: "The 2-Minute Rule for Blanking Out",
    tag: "Cognitive Reboot",
    emoji: "🧠",
    steps:
      "If you blank out on a question, drink a sip of water, close your eyes, and move to the easiest question first to rebuild momentum.",
  },
  {
    title: "Silly Errors Eraser",
    tag: "Precision Habit",
    emoji: "✏️",
    steps:
      "Underline the target value in the question paper (e.g., 'Find area in cm²') before writing any formula to prevent sign/unit mistakes.",
  },
  {
    title: "Night-Before Exam Mindset",
    tag: "Sleep Protection",
    emoji: "🌙",
    steps:
      "Stop reading new topics after 09:00 PM. Review 1 page of key formulas, hydrate, and go to bed early. Memory consolidates in sleep!",
  },
];

export const ExamAnxietyTab: React.FC<ExamAnxietyTabProps> = ({
  onOpenBreathingModal,
  onAskKiaraExamStress,
}) => {
  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50 relative z-10 text-left">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="bg-white border border-rose-200 rounded-2xl p-4 sm:p-5 text-left space-y-2 shadow-2xs">
          <h4 className="text-sm font-black text-rose-700 font-sans flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-500 animate-pulse" />
            Kiara's Exam Anxiety & Phobia Shield 🧘
          </h4>
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            Academic pressure is completely normal. Here are 4 scientifically backed psychological techniques to calm your mind during exams.
          </p>
        </div>

        {/* Psychological Mindset Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {MINDSET_CARDS.map((card, cIdx) => (
            <div
              key={cIdx}
              className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 text-left shadow-2xs hover:border-rose-300 hover:shadow-xs transition-all"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                <span className="text-[11px] font-mono text-rose-700 uppercase font-bold flex items-center gap-1">
                  <span>{card.emoji}</span> {card.title}
                </span>
                <span className="text-[10.5px] font-mono text-[#796AEF] bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                  {card.tag}
                </span>
              </div>
              <p className="text-[12.5px] sm:text-xs text-slate-700 leading-relaxed font-medium">
                {card.steps}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={onOpenBreathingModal}
            className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold uppercase px-6 py-3 rounded-2xl transition-all cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-2"
          >
            <span>🧘</span>
            <span>Open 1-Min Box Breathing Visualizer</span>
          </button>

          <button
            type="button"
            onClick={onAskKiaraExamStress}
            className="w-full sm:w-auto bg-[#008069] hover:bg-[#006e5a] text-white text-xs font-bold uppercase px-6 py-3 rounded-2xl transition-all cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-2"
          >
            <span>💬</span>
            <span>Talk To Kiara About Exam Stress</span>
          </button>
        </div>
      </div>
    </div>
  );
};
