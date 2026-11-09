import React, { useState } from "react";
import {
  Compass,
  Lightbulb,
  Footprints,
  Sparkles,
  AlertTriangle,
  Trophy,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  FileCode,
} from "lucide-react";
import { MathRenderer } from "../MathRenderer";

interface GuideStructuredMessageRendererProps {
  content: string;
}

interface SectionBlock {
  type: "breakdown" | "concept" | "action" | "tip" | "detailed" | "general";
  title?: string;
  body: string;
}

// Dedicated Formula Display Card with 1-click Copy
interface FormulaCardProps {
  formulaText: string;
}

export const FormulaCard: React.FC<FormulaCardProps> = ({ formulaText }) => {
  const [copied, setCopied] = useState(false);

  // Clean formula from delimiters ($$, \[, \])
  const cleanFormula = formulaText
    .replace(/^\s*\$\$|\$\$\s*$/g, "")
    .replace(/^\s*\\\[|\\\]\s*$/g, "")
    .trim();

  const handleCopy = () => {
    navigator.clipboard?.writeText(cleanFormula);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isChem = cleanFormula.includes("\\ce{") || /->|\\rightarrow/i.test(cleanFormula);

  return (
    <div className="my-2.5 rounded-2xl bg-gradient-to-br from-amber-500/10 via-amber-100/35 to-indigo-50/40 border border-amber-200/90 p-3 sm:p-3.5 shadow-2xs relative group select-text text-left">
      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-amber-200/60 mb-2">
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-200/80 text-amber-900 uppercase tracking-wider flex items-center gap-1.5 shadow-2xs">
          <span>{isChem ? "🧪" : "📐"}</span>
          <span>{isChem ? "CHEMICAL EQUATION" : "FORMULA"}</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="px-2 py-0.5 rounded-md bg-white hover:bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-semibold flex items-center gap-1 transition-all cursor-pointer shadow-2xs active:scale-95"
          title="Copy formula text"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-600" />
              <span className="text-emerald-700 font-bold">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 text-amber-800" />
              <span>Copy Formula</span>
            </>
          )}
        </button>
      </div>

      <div className="py-1 text-center font-mono select-all overflow-x-auto text-slate-900">
        <MathRenderer text={`$$${cleanFormula}$$`} isLightBg={true} />
      </div>
    </div>
  );
};

// Circular Step Badge Component
export const StepBadge: React.FC<{ label: string }> = ({ label }) => {
  const numMatch = label.match(/\d+/);
  const num = numMatch ? parseInt(numMatch[0], 10) : 1;
  const circles = ["⓪", "①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩"];
  const circleChar = num <= 10 ? circles[num] : "✦";

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-indigo-600 via-[#796AEF] to-indigo-700 text-white text-[11px] font-bold shadow-xs font-mono mr-1.5 shrink-0 align-middle">
      <span className="text-xs">{circleChar}</span>
      <span>{label}</span>
    </span>
  );
};

// Reusable Collapsible Structured Section Card
interface CollapsibleCardProps {
  title?: string;
  defaultFallbackTitle: string;
  badgeLabel: string;
  icon: React.ReactNode;
  bgClasses: string;
  borderClasses: string;
  badgeClasses: string;
  accentColor: string;
  defaultCollapsed?: boolean;
  children: React.ReactNode;
}

const CollapsibleCard: React.FC<CollapsibleCardProps> = ({
  title,
  defaultFallbackTitle,
  badgeLabel,
  icon,
  bgClasses,
  borderClasses,
  badgeClasses,
  accentColor,
  defaultCollapsed = false,
  children,
}) => {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  // Render title with StepBadge if "Step \d+" is found
  const renderTitle = (rawTitle: string, fallback: string) => {
    const stepMatch = rawTitle.match(/(?:Step|चरण)\s*\d+/i);
    if (stepMatch) {
      const stepStr = stepMatch[0];
      const cleanTitle = rawTitle.replace(stepMatch[0], "").replace(/^[(\s:-]+|[)\s:-]+$/g, "").trim();
      return (
        <span className="flex items-center gap-1.5 flex-wrap">
          <StepBadge label={stepStr} />
          <span>{cleanTitle || fallback}</span>
        </span>
      );
    }
    return <span>{rawTitle || fallback}</span>;
  };

  return (
    <div
      className={`${bgClasses} ${borderClasses} rounded-2xl p-3.5 sm:p-4 text-left shadow-2xs transition-all duration-200`}
    >
      <div className="flex items-center justify-between gap-2 cursor-pointer select-none" onClick={() => setCollapsed(!collapsed)}>
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-lg bg-white/90 text-slate-800 flex items-center justify-center text-xs shrink-0 shadow-2xs">
            {icon}
          </div>
          <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 truncate">
            {renderTitle(title || "", defaultFallbackTitle)}
          </h4>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider ${badgeClasses}`}>
            {badgeLabel}
          </span>
          <button
            type="button"
            className="p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-black/5 transition-colors cursor-pointer"
            title={collapsed ? "Expand section" : "Collapse section"}
          >
            {collapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {!collapsed ? (
        <div className="mt-2.5 pt-2 border-t border-black/5 space-y-2">
          {children}
        </div>
      ) : (
        <div
          className="mt-1 text-[11px] text-slate-500 italic cursor-pointer hover:underline"
          onClick={() => setCollapsed(false)}
        >
          Click to view details...
        </div>
      )}
    </div>
  );
};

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
      return [{ type: "general", body: raw.trim() }];
    }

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
        /detailed|derivation|calculation|विस्तृत|deep dive|full step/i.test(titleLower)
      ) {
        type = "detailed";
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

  // Helper to parse body text for display formulas ($$...$$) vs normal lines
  const renderBodyWithFormulaCards = (bodyText: string) => {
    const displayMathRegex = /(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g;
    const segments: Array<{ isFormula: boolean; text: string }> = [];
    let lastIndex = 0;
    let m: RegExpExecArray | null;

    while ((m = displayMathRegex.exec(bodyText)) !== null) {
      if (m.index > lastIndex) {
        const textChunk = bodyText.substring(lastIndex, m.index);
        if (textChunk.trim()) {
          segments.push({ isFormula: false, text: textChunk });
        }
      }
      segments.push({ isFormula: true, text: m[1] });
      lastIndex = displayMathRegex.lastIndex;
    }

    if (lastIndex < bodyText.length) {
      const remaining = bodyText.substring(lastIndex);
      if (remaining.trim()) {
        segments.push({ isFormula: false, text: remaining });
      }
    }

    if (segments.length === 0) {
      return null;
    }

    return segments.map((seg, sIdx) => {
      if (seg.isFormula) {
        return <FormulaCard key={`form-card-${sIdx}`} formulaText={seg.text} />;
      }
      return (
        <div key={`seg-text-${sIdx}`} className="leading-relaxed font-sans text-xs sm:text-sm text-slate-800">
          <MathRenderer text={seg.text} isLightBg={true} />
        </div>
      );
    });
  };

  // Helper to format bullets inside a section body
  const renderSectionBody = (bodyText: string, accentColor: string) => {
    const lines = bodyText.split("\n");
    const hasBullets = lines.some((l) => /^\s*[-*•]\s+/.test(l));

    // If there are display formulas ($$...$$), render with dedicated FormulaCard
    if (/\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]/.test(bodyText) && !hasBullets) {
      return <div className="space-y-2">{renderBodyWithFormulaCards(bodyText)}</div>;
    }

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

          // Check if bullet has step text like "Step 1:" or "चरण 1:"
          const stepMatch = item.text.match(/^(?:\*{0,2})(Step\s*\d+|चरण\s*\d+)(?:\*{0,2})[:\s-]/i);
          let displayContent = item.text;
          let stepPrefix = "";

          if (stepMatch) {
            stepPrefix = stepMatch[1];
            displayContent = item.text.substring(stepMatch[0].length).trim();
          }

          return (
            <div
              key={`bullet-${idx}`}
              className="flex items-start gap-2.5 bg-white/80 rounded-xl p-2.5 sm:p-3 border border-slate-200/70 shadow-2xs text-left transition-all hover:bg-white"
            >
              {stepPrefix ? (
                <StepBadge label={stepPrefix} />
              ) : (
                <div
                  className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${accentColor}`}
                />
              )}
              <div className="flex-1 min-w-0 leading-relaxed font-sans text-xs sm:text-sm text-slate-800">
                <MathRenderer text={displayContent} isLightBg={true} />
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
            <CollapsibleCard
              key={`sec-${idx}`}
              title={sec.title}
              defaultFallbackTitle="Problem Breakdown"
              badgeLabel="DECONSTRUCT"
              icon={<Compass className="w-3.5 h-3.5 text-[#796AEF]" />}
              bgClasses="bg-indigo-50/70"
              borderClasses="border border-indigo-200/90"
              badgeClasses="bg-indigo-200/70 text-indigo-900"
              accentColor="bg-[#796AEF]"
              defaultCollapsed={false}
            >
              {renderSectionBody(sec.body, "bg-[#796AEF]")}
            </CollapsibleCard>
          );
        }

        if (sec.type === "concept") {
          return (
            <CollapsibleCard
              key={`sec-${idx}`}
              title={sec.title}
              defaultFallbackTitle="Core Concept & Formula"
              badgeLabel="FORMULA"
              icon={<Lightbulb className="w-3.5 h-3.5 text-amber-600" />}
              bgClasses="bg-amber-50/70"
              borderClasses="border border-amber-200"
              badgeClasses="bg-amber-200/70 text-amber-900"
              accentColor="bg-amber-500"
              defaultCollapsed={false}
            >
              {renderSectionBody(sec.body, "bg-amber-500")}
            </CollapsibleCard>
          );
        }

        if (sec.type === "detailed") {
          return (
            <CollapsibleCard
              key={`sec-${idx}`}
              title={sec.title}
              defaultFallbackTitle="Detailed Calculation Steps"
              badgeLabel="DEEP DIVE"
              icon={<FileCode className="w-3.5 h-3.5 text-blue-600" />}
              bgClasses="bg-blue-50/60"
              borderClasses="border border-blue-200"
              badgeClasses="bg-blue-200/70 text-blue-900"
              accentColor="bg-blue-600"
              defaultCollapsed={true} // Collapsed by default to avoid wall of text
            >
              {renderSectionBody(sec.body, "bg-blue-600")}
            </CollapsibleCard>
          );
        }

        if (sec.type === "action") {
          return (
            <CollapsibleCard
              key={`sec-${idx}`}
              title={sec.title}
              defaultFallbackTitle="Your Turn / Next Step"
              badgeLabel="TRY THIS"
              icon={<Footprints className="w-3.5 h-3.5 text-emerald-600" />}
              bgClasses="bg-emerald-50/70"
              borderClasses="border border-emerald-200"
              badgeClasses="bg-emerald-200/70 text-emerald-900"
              accentColor="bg-emerald-600"
              defaultCollapsed={false}
            >
              {renderSectionBody(sec.body, "bg-emerald-600")}
            </CollapsibleCard>
          );
        }

        if (sec.type === "tip") {
          return (
            <CollapsibleCard
              key={`sec-${idx}`}
              title={sec.title}
              defaultFallbackTitle="Exam Pro-Tip"
              badgeLabel="PRO-TIP"
              icon={<Trophy className="w-3.5 h-3.5 text-rose-600" />}
              bgClasses="bg-rose-50/70"
              borderClasses="border border-rose-200"
              badgeClasses="bg-rose-200/70 text-rose-900"
              accentColor="bg-rose-600"
              defaultCollapsed={false}
            >
              {renderSectionBody(sec.body, "bg-rose-600")}
            </CollapsibleCard>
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
