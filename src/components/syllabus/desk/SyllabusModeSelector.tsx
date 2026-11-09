import React from "react";
import { LearningUploadMode } from "./syllabusDeskTypes";
import { useLanguage } from "../../../context/LanguageContext";
import { UiTranslations } from "../../../i18n/types";

interface SyllabusModeSelectorProps {
  uploadMode: LearningUploadMode;
  setUploadMode: (mode: LearningUploadMode) => void;
  grade?: string;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
}

interface ModeMeta {
  key: LearningUploadMode;
  icon: string;
  labelKey: keyof UiTranslations;
  descKey: keyof UiTranslations;
  isPyq?: boolean;
}

const MODES: ModeMeta[] = [
  {
    key: "guide",
    icon: "🧭",
    labelKey: "modeGuide",
    descKey: "modeGuideDesc",
  },
  {
    key: "explain",
    icon: "📖",
    labelKey: "modeExplainer",
    descKey: "modeExplainerDesc",
  },
  {
    key: "mistake",
    icon: "🔍",
    labelKey: "modeMistake",
    descKey: "modeMistakeDesc",
  },
  {
    key: "doubt",
    icon: "💡",
    labelKey: "modeDoubt",
    descKey: "modeDoubtDesc",
  },
  {
    key: "homework",
    icon: "📝",
    labelKey: "modeHomework",
    descKey: "modeHomeworkDesc",
  },
  {
    key: "cheatsheet",
    icon: "⚡",
    labelKey: "modeCheatSheet",
    descKey: "modeCheatSheetDesc",
  },
  {
    key: "magicstudio",
    icon: "✨",
    labelKey: "modeMagicStudio",
    descKey: "modeMagicStudioDesc",
  },
  {
    key: "podcast",
    icon: "🎙️",
    labelKey: "modePodcast",
    descKey: "modePodcastDesc",
  },
  {
    key: "pyq",
    icon: "🎯",
    labelKey: "modePyq",
    descKey: "modePyqDesc",
    isPyq: true,
  },
];

export const SyllabusModeSelector: React.FC<SyllabusModeSelectorProps> = ({
  uploadMode,
  setUploadMode,
  grade = "Class 8",
  addToast,
}) => {
  const { t: translate } = useLanguage();
  const isPYQEligible =
    grade === "Class 10" ||
    grade === "Class 12" ||
    grade === "JEE/NEET Prep" ||
    grade === "NEET" ||
    grade === "JEE";

  const visibleModes = MODES.filter((m) => !m.isPyq || isPYQEligible);
  const activeModeMeta =
    MODES.find((m) => m.key === uploadMode) || MODES[1];

  const activeLabel = translate(activeModeMeta.labelKey) || activeModeMeta.key;
  const activeDescription = translate(activeModeMeta.descKey) || "";

  const handleSelectMode = (mode: LearningUploadMode, labelText: string) => {
    setUploadMode(mode);
    addToast?.(`${labelText}! 🚀`, "info");
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-xs text-left space-y-3 select-none">
      {/* Step 2 Header */}
      <div className="flex items-center justify-between px-0.5">
        <h4 className="text-[11px] font-sans font-bold uppercase text-slate-800 tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#796AEF]" />
          <span>{translate("chooseLearningMode") || "CHOOSE LEARNING MODE"}</span>
        </h4>
        <span className="text-[8.5px] bg-indigo-50 text-[#796AEF] font-sans font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-indigo-100">
          {translate("step2Of2") || "Step 2 of 2"}
        </span>
      </div>

      {/* Horizontally Scrollable Modern Learning Mode Pill Strip */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-50/90 rounded-2xl border border-slate-200/80 overflow-x-auto scrollbar-none scroll-smooth">
        {visibleModes.map((item) => {
          const isActive = uploadMode === item.key;
          const modeLabel = translate(item.labelKey) || item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleSelectMode(item.key, modeLabel)}
              className={`shrink-0 py-2.5 px-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer text-center select-none whitespace-nowrap active:scale-95 ${
                isActive
                  ? "bg-[#796AEF] text-white shadow-xs font-bold ring-2 ring-[#796AEF]/20"
                  : "bg-white border border-slate-200/80 text-slate-700 hover:text-slate-900 hover:border-indigo-200 font-semibold shadow-2xs"
              }`}
            >
              <span className="text-sm">{item.icon}</span>
              <span className="text-xs font-bold tracking-tight">{modeLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Clean Dynamic Description Box */}
      <div className="p-2.5 bg-slate-50/80 rounded-xl border border-slate-200/70 text-[11px] text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900 font-bold mr-1">
            {activeLabel}:
          </strong>
          <span>{activeDescription}</span>
        </p>
      </div>
    </div>
  );
};

export default SyllabusModeSelector;
