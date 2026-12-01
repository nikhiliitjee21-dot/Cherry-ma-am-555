import React from "react";
import { Flame, Play, FileText } from "lucide-react";
import { SubjectChapterItem } from "./syllabusDeskTypes";
import { useLanguage } from "../../../context/LanguageContext";

export interface SyllabusChapterGridProps {
  chapters: SubjectChapterItem[];
  onStartSession?: (topic: string, options?: any) => void;
  onOpenInfographic?: (topic: string, rawText?: string, options?: any) => void;
  onOpenCheatSheetStudio?: (topic: string) => void;
}

export const SyllabusChapterGrid: React.FC<SyllabusChapterGridProps> = ({
  chapters,
  onStartSession,
  onOpenInfographic,
  onOpenCheatSheetStudio,
}) => {
  const { t: translate } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {chapters.map((ch, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between gap-4 hover:shadow-sm transition-all"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                {translate("topicWord") || "Unit"} {idx + 1}
              </span>
              {ch.highYield && (
                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200/60 flex items-center gap-1">
                  <Flame className="w-3 h-3 text-amber-500" /> High-Yield
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">{ch.name}</h3>
            <p className="text-xs text-slate-500 mt-1">
              {ch.pyqCount} {translate("navPyq") || "PYQ"}
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-100 flex-wrap">
            <button
              type="button"
              onClick={() => onStartSession?.(ch.name)}
              className="flex-1 min-w-[120px] min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#796AEF] hover:bg-[#6858e0] active:scale-95 text-white text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{translate("startClass") || "Start Class"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (onOpenCheatSheetStudio) {
                  onOpenCheatSheetStudio(ch.name);
                } else {
                  onOpenInfographic?.(ch.name);
                }
              }}
              className="min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 active:scale-95 text-[#796AEF] text-xs font-bold transition-all border border-indigo-100 cursor-pointer"
              title="Open Visual Cheat Sheet Studio"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{translate("modeCheatSheet") || "Visual Cheat Sheet"}</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
