import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Palette } from "lucide-react";
import { ThemeType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

export interface ThemeSelectorPopoverProps {
  theme: ThemeType;
  handleThemeChange: (newTheme: ThemeType) => void;
  THEME_CONFIGS: Record<ThemeType, any>;
}

const THEME_OPTIONS: Array<{
  key: ThemeType;
  name: string;
  badge: string;
  desc: string;
  color: string;
  accent: string;
  isLight?: boolean;
}> = [
  {
    key: "notebook",
    name: "📖 Ruled Notebook Board",
    badge: "Live Handwriting",
    desc: "Authentic Ruled Paper & Pen Ink",
    color: "#FDFBF7",
    accent: "#1e3a8a",
    isLight: true,
  },
  {
    key: "emerald",
    name: "⬛ Socratic Chalkboard",
    badge: "Classic Slate",
    desc: "Deep Green Slate with Chalk Typing",
    color: "#0a2218",
    accent: "#34d399",
  },
];

export const ThemeSelectorPopover: React.FC<ThemeSelectorPopoverProps> = ({
  theme,
  handleThemeChange,
  THEME_CONFIGS,
}) => {
  const { t: translate } = useLanguage();
  const [showThemePopover, setShowThemePopover] = useState(false);
  const themePopoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: Event) => {
      if (themePopoverRef.current && !themePopoverRef.current.contains(e.target as Node)) {
        setShowThemePopover(false);
      }
    };
    if (showThemePopover) {
      document.addEventListener("pointerdown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [showThemePopover]);

  const isCurrentNotebook = theme === "notebook";

  return (
    <>
      <div className="relative shrink-0" ref={themePopoverRef}>
        <button
          onClick={() => setShowThemePopover(!showThemePopover)}
          className={`w-8 h-8 xs:w-8.5 xs:h-8.5 sm:w-10 sm:h-10 rounded-xl text-[#1E293B] hover:bg-white active:scale-95 cursor-pointer transition-all duration-200 flex items-center justify-center bg-white border border-[#EFF1F5] shadow-2xs shrink-0 ${
            showThemePopover ? "ring-2 ring-[#796AEF] ring-offset-1 text-[#796AEF]" : ""
          }`}
          title="Change Blackboard Theme & Slate"
        >
          <Palette className={`w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-4.5 sm:h-4.5 ${isCurrentNotebook ? "text-[#1e3a8a]" : "text-[#34d399]"}`} />
        </button>

        <AnimatePresence>
          {showThemePopover && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="fixed sm:absolute right-2 sm:right-0 top-14 sm:top-12 z-[100] bg-white rounded-2xl p-4 shadow-xl border border-[#EFF1F5] w-[calc(100vw-1rem)] sm:w-80 text-left space-y-3 max-w-[320px] pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#EFF1F5]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E293B]">
                  <Palette className="w-4 h-4 text-[#796AEF]" />
                  <span>{translate("blackboardThemes") || "Blackboard Theme & Slate"}</span>
                </div>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#796AEF]/10 text-[#796AEF]">
                  2 Themes
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {THEME_OPTIONS.map((item) => {
                  const isSelected = theme === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => {
                        handleThemeChange(item.key);
                        setShowThemePopover(false);
                      }}
                      className={`p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer flex items-center gap-3 relative shadow-2xs ${
                        isSelected
                          ? item.key === "notebook"
                            ? "border-[#1e3a8a] bg-[#FDFBF7] ring-1 ring-[#1e3a8a]/50"
                            : "border-[#34d399] bg-emerald-50/40 ring-1 ring-[#34d399]/50"
                          : "border-[#EFF1F5] hover:border-slate-300 hover:bg-[#F6F7FB]"
                      }`}
                    >
                      <div
                        className="w-7 h-7 rounded-full border border-black/15 shadow-xs flex items-center justify-center relative shrink-0"
                        style={{ backgroundColor: item.color }}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: item.accent }}
                        />
                      </div>
                      <div className="space-y-0.5 min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#1E293B] truncate leading-tight flex items-center justify-between">
                          <span className="truncate">{item.name}</span>
                          {isSelected ? (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 border border-emerald-500/30 shrink-0 ml-1">
                              Active
                            </span>
                          ) : (
                            <span className="text-[9px] font-medium text-slate-400 shrink-0 ml-1">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-[#4A4E5A] font-mono truncate leading-tight">
                          {item.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Direct Color Dot Selector for Ruled Notebook & Socratic Emerald (visible on sm+) */}
      <div className="hidden sm:flex items-center gap-2 px-2.5 border-l border-[#EFF1F5]">
        <button
          key="notebook"
          onClick={() => handleThemeChange("notebook")}
          className={`w-4.5 h-4.5 rounded-full border transition-all hover:scale-125 active:scale-90 cursor-pointer flex items-center justify-center relative ${
            theme === "notebook"
              ? "ring-2 ring-[#1e3a8a] ring-offset-1 scale-110 shadow-xs border-[#1e3a8a]"
              : "border-slate-300 opacity-70 hover:opacity-100"
          }`}
          style={{ backgroundColor: "#FDFBF7" }}
          title="📖 Ruled Notebook Board (Live Handwriting)"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a8a]" />
        </button>

        <button
          key="emerald"
          onClick={() => handleThemeChange("emerald")}
          className={`w-4.5 h-4.5 rounded-full border transition-all hover:scale-125 active:scale-90 cursor-pointer flex items-center justify-center relative ${
            theme === "emerald"
              ? "ring-2 ring-[#34d399] ring-offset-1 scale-110 shadow-xs border-emerald-400"
              : "border-emerald-950/40 opacity-70 hover:opacity-100"
          }`}
          style={{ backgroundColor: "#0a2218" }}
          title="⬛ Socratic Chalkboard (Classic Green Slate)"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
        </button>
      </div>
    </>
  );
};
