import React from "react";
import {
  Compass,
  Lightbulb,
  Footprints,
  Sparkles,
  AlertTriangle,
  Trophy,
  CheckCircle,
  HelpCircle,
} from "lucide-react";
import { MathRenderer } from "../MathRenderer";

interface GuideStructuredMessageRendererProps {
  content: string;
}

interface SectionBlock {
  type: "breakdown" | "concept" | "action" | "tip" | "general";
  title?: string;
  body: string;
}

export const GuideStructuredMessageRenderer: React.FC<GuideStructuredMessageRendererProps> = ({
  content,
}) => {
  if (!content || !content.trim()) return null;

  // Split content into blocks based on Markdown Headings (##, ###, ####)
  const parseSections = (raw: string): SectionBlock[] => {
    const headingRegex = /^#{2,4}\s+(.+)$/gm;
    const blocks: SectionBlock[] = [];
    const matches: Array<{ title: string; index: number; length: number }> = [];

    let m: RegExpExecArray | null;
    while ((m = headingRegex.exec(raw)) !== null) {
      matches.push({
        title: m[1].trim(),
        index: m.index,
        length: m[0].length,
      });
    }

    if (matches.length === 0) {
      // No explicit headers; return as a single general block
      return [{ type: "general", body: raw.trim() }];
    }

    // Check if there is pre-header text
    if (matches[0].index > 0) {
      const preText = raw.substring(0, matches[0].index).trim();
      if (preText) {
        blocks.push({ type: "general", body: preText });
      }
    }

    for (let i = 0; i < matches.length; i++) {
      const current = matches[i];
      const startBodyIndex = current.index + current.length;
      const endBodyIndex = i < matches.length - 1 ? matches[i + 1].index : raw.length;
      const body = raw.substring(startBodyIndex, endBodyIndex).trim();

      const titleLower = current.title.toLowerCase();
      let type: SectionBlock["type"] = "general";

      if (
        /breakdown|given|to find|data|deconstruct|दिया गया|ज्ञात करना/i.test(titleLower)
      ) {
        type = "breakdown";
      } else if (
        /concept|formula|principle|सूत्र|सिद्धांत|law|equation/i.test(titleLower)
      ) {
        type = "concept";
      } else if (
        /your turn|step|try|solve|question|task|hint|प्रयास|खुद से|हल/i.test(titleLower)
      ) {
        type = "action";
      } else if (
        /pro-tip|tip|caution|mistake|warning|सावधानी|सुझाव|exam|instruction|congrat/i.test(titleLower)
      ) {
        type = "tip";
      }

      blocks.push({
        type,
        title: current.title,
        body,
      });
    }

    return blocks;
  };

  const sections = parseSections(content);

  // Helper to format bullets inside a section body
  const renderSectionBody = (bodyText: string, accentColor: string) => {
    // Check if body has markdown list items (- or * or numbered 1.)
    const lines = bodyText.split("\n");
    const hasBullets = lines.some((l) => /^\s*[-*•]\s+/.test(l));

    if (!hasBullets) {
      return (
        <div className="leading-relaxed font-sans text-xs sm:text-sm text-slate-800">
          <MathRenderer text={bodyText} isLightBg={true} />
        </div>
      );
    }

    // Render list items with stylized icons
    const bulletItems: Array<{ isBullet: boolean; text: string }> = [];
    let currentRegular: string[] = [];

    lines.forEach((line) => {
      const bulletMatch = line.match(/^\s*[-*•]\s+(.*)$/);
      if (bulletMatch) {
        if (currentRegular.length > 0) {
          bulletItems.push({ isBullet: false, text: currentRegular.join("\n") });
          currentRegular = [];
        }
        bulletItems.push({ isBullet: true, text: bulletMatch[1] });
      } else {
        currentRegular.push(line);
      }
    });

    if (currentRegular.length > 0) {
      bulletItems.push({ isBullet: false, text: currentRegular.join("\n") });
    }

    return (
      <div className="space-y-2">
        {bulletItems.map((item, idx) => {
          if (!item.isBullet) {
            return item.text.trim() ? (
              <div
                key={`reg-${idx}`}
                className="leading-relaxed font-sans text-xs sm:text-sm text-slate-800"
              >
                <MathRenderer text={item.text} isLightBg={true} />
              </div>
            ) : null;
          }

          return (
            <div
              key={`bullet-${idx}`}
              className="flex items-start gap-2.5 bg-white/70 rounded-xl p-2 sm:p-2.5 border border-slate-200/60 shadow-2xs text-left"
            >
              <div
                className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${accentColor}`}
              />
              <div className="flex-1 min-w-0 leading-relaxed font-sans text-xs sm:text-sm text-slate-800">
                <MathRenderer text={item.text} isLightBg={true} />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-3.5 text-slate-800 select-text">
      {sections.map((sec, idx) => {
        if (sec.type === "breakdown") {
          return (
            <div
              key={`sec-${idx}`}
              className="bg-indigo-50/70 border border-indigo-200/90 rounded-2xl p-3.5 sm:p-4 text-left space-y-2.5 shadow-2xs"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#796AEF] text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <Compass className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-xs sm:text-[13px] font-bold text-indigo-950 flex items-center gap-1.5 min-w-0">
                  <span className="truncate">{sec.title || "Problem Breakdown"}</span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-indigo-200/60 text-indigo-800 font-semibold uppercase tracking-wider shrink-0">
                    DECONSTRUCT
                  </span>
                </h4>
              </div>
              {renderSectionBody(sec.body, "bg-[#796AEF]")}
            </div>
          );
        }

        if (sec.type === "concept") {
          return (
            <div
              key={`sec-${idx}`}
              className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3.5 sm:p-4 text-left space-y-2.5 shadow-2xs"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <Lightbulb className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-xs sm:text-[13px] font-bold text-amber-950 flex items-center gap-1.5 min-w-0">
                  <span className="truncate">{sec.title || "Core Concept & Formula"}</span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-amber-200/60 text-amber-800 font-semibold uppercase tracking-wider shrink-0">
                    FORMULA
                  </span>
                </h4>
              </div>
              {renderSectionBody(sec.body, "bg-amber-500")}
            </div>
          );
        }

        if (sec.type === "action") {
          return (
            <div
              key={`sec-${idx}`}
              className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3.5 sm:p-4 text-left space-y-2.5 shadow-2xs"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <Footprints className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-xs sm:text-[13px] font-bold text-emerald-950 flex items-center gap-1.5 min-w-0">
                  <span className="truncate">{sec.title || "Your Turn / Next Step"}</span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-200/60 text-emerald-800 font-semibold uppercase tracking-wider shrink-0">
                    TRY THIS
                  </span>
                </h4>
              </div>
              {renderSectionBody(sec.body, "bg-emerald-600")}
            </div>
          );
        }

        if (sec.type === "tip") {
          return (
            <div
              key={`sec-${idx}`}
              className="bg-rose-50/70 border border-rose-200 rounded-2xl p-3.5 sm:p-4 text-left space-y-2.5 shadow-2xs"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-rose-600 text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <Trophy className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-xs sm:text-[13px] font-bold text-rose-950 flex items-center gap-1.5 min-w-0">
                  <span className="truncate">{sec.title || "Exam Pro-Tip"}</span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-rose-200/60 text-rose-800 font-semibold uppercase tracking-wider shrink-0">
                    PRO-TIP
                  </span>
                </h4>
              </div>
              {renderSectionBody(sec.body, "bg-rose-600")}
            </div>
          );
        }

        // General Block
        return (
          <div
            key={`sec-${idx}`}
            className="leading-relaxed font-sans text-xs sm:text-sm whitespace-pre-wrap text-slate-900 text-left"
          >
            {sec.title && (
              <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 mb-1.5 flex items-center gap-1">
                <span>{sec.title}</span>
              </h4>
            )}
            <MathRenderer text={sec.body} isLightBg={true} />
          </div>
        );
      })}
    </div>
  );
};
