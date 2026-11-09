import React from "react";

export interface InfographicSectionHeaderProps {
  number: number | string;
  title: string;
  subtitle?: string;
  colorTheme?: "navy" | "emerald" | "purple" | "cyan" | "rose" | "amber";
  badgeText?: string;
  onStartLecture?: (sectionTitle: string) => void;
}

const themeStyles: Record<
  string,
  { bar: string; badge: string; text: string; subBorder: string; badgeNumber: string }
> = {
  navy: {
    bar: "bg-[#0B2545] text-white",
    badge: "bg-white text-[#0B2545]",
    badgeNumber: "bg-[#0B2545] text-white border-2 border-white",
    text: "text-[#0B2545]",
    subBorder: "border-sky-200 bg-sky-50/60",
  },
  emerald: {
    bar: "bg-[#1E8449] text-white",
    badge: "bg-white text-[#1E8449]",
    badgeNumber: "bg-[#1E8449] text-white border-2 border-white",
    text: "text-[#1E8449]",
    subBorder: "border-emerald-200 bg-emerald-50/60",
  },
  purple: {
    bar: "bg-[#5B2C6F] text-white",
    badge: "bg-white text-[#5B2C6F]",
    badgeNumber: "bg-[#5B2C6F] text-white border-2 border-white",
    text: "text-[#5B2C6F]",
    subBorder: "border-purple-200 bg-purple-50/60",
  },
  cyan: {
    bar: "bg-[#0E6251] text-white",
    badge: "bg-white text-[#0E6251]",
    badgeNumber: "bg-[#0E6251] text-white border-2 border-white",
    text: "text-[#0E6251]",
    subBorder: "border-cyan-200 bg-cyan-50/60",
  },
  rose: {
    bar: "bg-[#922B21] text-white",
    badge: "bg-white text-[#922B21]",
    badgeNumber: "bg-[#922B21] text-white border-2 border-white",
    text: "text-[#922B21]",
    subBorder: "border-rose-200 bg-rose-50/60",
  },
  amber: {
    bar: "bg-[#BA4A00] text-white",
    badge: "bg-white text-[#BA4A00]",
    badgeNumber: "bg-[#BA4A00] text-white border-2 border-white",
    text: "text-[#BA4A00]",
    subBorder: "border-amber-200 bg-amber-50/60",
  },
};

export const InfographicSectionHeader: React.FC<InfographicSectionHeaderProps> = ({
  number,
  title,
  subtitle,
  colorTheme = "navy",
  badgeText,
  onStartLecture,
}) => {
  const currentTheme = themeStyles[colorTheme] || themeStyles.navy;

  return (
    <div className="w-full space-y-1.5 text-left">
      {/* Primary Numbered Color Band */}
      <div
        className={`w-full px-3 py-1.5 rounded-xl flex items-center justify-between gap-2 shadow-xs ${currentTheme.bar}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Circle Number Badge */}
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center font-black text-xs shrink-0 shadow-sm ${currentTheme.badge}`}
          >
            {number}
          </span>
          <h3 className="text-xs sm:text-[13px] font-black tracking-wide uppercase truncate font-sans">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {badgeText && (
            <span className="text-[9px] uppercase tracking-wider font-extrabold bg-white/20 px-2 py-0.5 rounded-md shrink-0">
              {badgeText}
            </span>
          )}

          {onStartLecture && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStartLecture(title);
              }}
              className="no-print text-[9.5px] uppercase tracking-wider font-bold bg-white/20 hover:bg-white/30 active:scale-95 text-white px-2 py-0.5 rounded-md shrink-0 transition flex items-center gap-1 cursor-pointer"
              title={`Ask Cherry Ma'am about ${title}`}
            >
              <span>🎙️</span>
              <span className="hidden sm:inline">Ask Cherry</span>
            </button>
          )}
        </div>
      </div>

      {/* Subtitle / Objective Pill Bar (if present) */}
      {subtitle && (
        <div
          className={`px-3 py-1 rounded-lg text-[10.5px] font-medium text-slate-700 border ${currentTheme.subBorder}`}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
