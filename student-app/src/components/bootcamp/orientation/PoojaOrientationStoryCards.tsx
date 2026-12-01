/**
 * PoojaOrientationStoryCards.tsx
 * Ultra-Clean Synchronized Story Cards for Bootcamp Orientation Class.
 * Built with UI Pro Max "dimensional-layering" & progressive disclosure standards.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Features:
 * - 3 High-Impact Visual Pillars (What is Bootcamp / What You Get / 75-Min Daily Routine)
 * - Auto-glow & elevated highlight synchronized with Pooja Ma'am's active spoken chapter
 * - Interactive 1-tap chapter jump when a student taps any card
 * - Zero fluff, punchy bullet points, and clean micro-badges
 */
import React from "react";
import {
  Target,
  PackageCheck,
  Timer,
  CheckCircle2,
  Volume2,
  Sparkles,
} from "lucide-react";

interface PoojaOrientationStoryCardsProps {
  currentChapterIndex: number;
  onSelectChapter: (index: number) => void;
}

interface StoryCardConfig {
  chapterIndex: number;
  icon: React.ReactNode;
  tag: string;
  tagStyle: string;
  title: string;
  subtitle: string;
  bullets: string[];
}

const STORY_CARDS: StoryCardConfig[] = [
  {
    chapterIndex: 1, // Chapter 2: What is Bootcamp
    icon: <Target className="w-4 h-4 text-[#796AEF]" />,
    tag: "Core Secret",
    tagStyle: "bg-purple-100 text-[#5545D6] border-purple-200",
    title: "1. What is Bootcamp?",
    subtitle: "10-Yr CBSE Archive • 30 Fixed Blueprints",
    bullets: [
      "10-Yr CBSE patterns decoded into 30 blueprints",
      "Sirf 2-3 archetypes per chapter se 70+ marks",
      "Zero ratta • 100% precision score",
    ],
  },
  {
    chapterIndex: 2, // Chapter 3: What You Get
    icon: <PackageCheck className="w-4 h-4 text-emerald-600" />,
    tag: "5 Weapons",
    tagStyle: "bg-emerald-100 text-emerald-800 border-emerald-200",
    title: "2. What You Get?",
    subtitle: "5 Scoring Tools in One Integrated System",
    bullets: [
      "30 Mother Question PDFs with CBSE step marking",
      "Daily formula sprints & 4-mark case study labs",
      "24/7 AI Socratic Doubt Solver & Live Score Meter",
    ],
  },
  {
    chapterIndex: 3, // Chapter 4: Daily Routine
    icon: <Timer className="w-4 h-4 text-amber-600" />,
    tag: "Golden Rule",
    tagStyle: "bg-amber-100 text-amber-900 border-amber-200",
    title: "3. Daily 75-Min Routine",
    subtitle: "4 Simple Daily Steps for +16 Marks Daily",
    bullets: [
      "15m Foundation ➔ 35m Blueprint ➔ 10m Drill ➔ 15m Doubts",
      "Pen & Copy Rule: Sath me solve karein",
      "Instant step clues whenever you feel stuck",
    ],
  },
];

export const PoojaOrientationStoryCards: React.FC<PoojaOrientationStoryCardsProps> = ({
  currentChapterIndex,
  onSelectChapter,
}) => {
  return (
    <div className="space-y-2.5 text-left">
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
          <Sparkles className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>Bootcamp 3 Core Pillars</span>
        </div>
        <span className="text-[10px] font-bold text-slate-400">
          Tap card to jump audio
        </span>
      </div>

      <div className="space-y-2">
        {STORY_CARDS.map((card) => {
          const isActive = currentChapterIndex === card.chapterIndex;

          return (
            <div
              key={card.chapterIndex}
              onClick={() => onSelectChapter(card.chapterIndex)}
              className={`p-3 sm:p-3.5 rounded-2xl border-2 transition-all cursor-pointer select-none active:scale-[0.99] relative overflow-hidden ${
                isActive
                  ? "bg-purple-50/80 border-[#796AEF] shadow-sm shadow-[#796AEF]/15 ring-2 ring-[#796AEF]/20"
                  : "bg-white border-slate-200/90 hover:bg-slate-50/70"
              }`}
            >
              {/* Active Indicator Top Line */}
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#796AEF] via-purple-400 to-emerald-400" />
              )}

              {/* Card Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 border ${
                      isActive
                        ? "bg-[#796AEF] text-white border-[#796AEF]"
                        : "bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    {card.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4
                        className={`text-xs sm:text-sm font-black tracking-tight ${
                          isActive ? "text-[#5545D6]" : "text-slate-900"
                        }`}
                      >
                        {card.title}
                      </h4>
                      <span
                        className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${card.tagStyle}`}
                      >
                        {card.tag}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-slate-600 truncate mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                {/* Status Indicator */}
                <div className="shrink-0 mt-0.5">
                  {isActive ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#796AEF] text-white text-[9.5px] font-black shadow-2xs">
                      <Volume2 className="w-3 h-3 animate-pulse" />
                      <span>Speaking</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-400">
                      Tap
                    </span>
                  )}
                </div>
              </div>

              {/* Bullet Points */}
              <div className="mt-2.5 pt-2 border-t border-slate-200/70 space-y-1">
                {card.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-1.5 text-[11px] text-slate-700 font-medium">
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        isActive ? "text-[#796AEF]" : "text-emerald-500"
                      }`}
                    />
                    <span className="leading-snug">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PoojaOrientationStoryCards;
