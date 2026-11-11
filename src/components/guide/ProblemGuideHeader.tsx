import React, { useState } from "react";
import { ArrowLeft, MoreVertical, Trash2, Sparkles, Volume2, Maximize2, Minimize2, BookOpen, PenTool } from "lucide-react";

export interface ProblemGuideHeaderProps {
  grade: string;
  subject?: string;
  onClose?: () => void;
  onClearChat: () => void;
  onSelectSubjectPrompt: (prompt: string) => void;
  onStartVoice?: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onOpenNumericalsDrawer?: () => void;
  activeChapterName?: string;
  onOpenRoughWork?: () => void;
}

export const ProblemGuideHeader: React.FC<ProblemGuideHeaderProps> = ({
  grade,
  subject,
  onClose,
  onClearChat,
  onSelectSubjectPrompt,
  onStartVoice,
  isFullscreen,
  onToggleFullscreen,
  onOpenNumericalsDrawer,
  activeChapterName,
  onOpenRoughWork,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const activeSubjectLower = (subject || "").toLowerCase();

  return (
    <>
      <div className="bg-gradient-to-r from-indigo-700 via-[#796AEF] to-indigo-600 text-white px-3.5 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-3 shrink-0 shadow-sm z-20 relative">
        {/* Contact Info & Back Button */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 -ml-1 hover:bg-white/15 rounded-full text-white transition-colors cursor-pointer shrink-0 flex items-center justify-center"
              title="Back to Study Desk"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          <div className="relative shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/20 flex items-center justify-center text-xl shadow-inner border-2 border-white/40">
              🧭
            </div>
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-indigo-700 rounded-full flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            </span>
          </div>

          <div className="text-left min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white tracking-wide truncate flex items-center gap-1.5">
                <span>Tara Ma'am (तारा मैम)</span>
                <span className="text-indigo-200 font-mono text-xs">• Guide (गाइड)</span>
              </h3>
              <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-white/20 text-white uppercase tracking-wider shrink-0 border border-white/30">
                SOCRATIC
              </span>
            </div>
            <p className="text-[11px] text-indigo-100 truncate flex items-center gap-1.5 font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span>online • {subject ? `${subject} Guide` : "Maths, Physics & Chem"} • {grade}</span>
            </p>
          </div>
        </div>

        {/* Dropdown Menu & Voice Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {onOpenRoughWork && (
            <button
              type="button"
              onClick={onOpenRoughWork}
              className="p-1.5 hover:bg-white/20 active:scale-95 text-white rounded-xl text-xs font-bold flex items-center justify-center cursor-pointer transition-all border border-white/25 shadow-xs"
              title="Open Rough Work Scratchpad (रफ़ वर्क नोट / कैनवास)"
              aria-label="Rough Work Scratchpad"
            >
              <PenTool className="w-4 h-4 text-white" />
            </button>
          )}

          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="p-1.5 hover:bg-white/20 active:scale-95 text-white rounded-xl text-xs font-bold flex items-center justify-center cursor-pointer transition-all border border-white/25 shadow-xs"
              title={isFullscreen ? "Exit Fullscreen Focus (Card View)" : "Fullscreen Focus Mode (Full Page)"}
              aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-white" />
              ) : (
                <Maximize2 className="w-4 h-4 text-white" />
              )}
            </button>
          )}

          {onStartVoice && (
            <button
              type="button"
              onClick={onStartVoice}
              className="px-2.5 py-1.5 bg-white/20 hover:bg-white/30 active:scale-95 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all border border-white/30 shadow-xs"
              title="Start 1-on-1 Live Voice with Tara Ma'am"
            >
              <Volume2 className="w-3.5 h-3.5 text-white animate-pulse" />
              <span className="text-[11px] font-semibold hidden sm:inline">Live Voice</span>
            </button>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-white/15 rounded-full text-white transition-colors cursor-pointer"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50 text-slate-800 text-xs">
                {onOpenRoughWork && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowMenu(false);
                      onOpenRoughWork();
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-indigo-50 text-indigo-700 flex items-center gap-2 font-medium cursor-pointer"
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Rough Work Scratchpad</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setShowMenu(false);
                    onClearChat();
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-rose-50 text-rose-600 flex items-center gap-2 font-medium cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Conversation</span>
                </button>
                <div className="border-t border-slate-100 my-1" />
                <div className="px-4 py-1.5 text-[10px] text-slate-400 font-mono">
                  Socratic Guide v2.0
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subject & Chapter Focus Pills */}
      <div className="bg-white border-b border-slate-200/90 px-3 py-1.5 flex items-center justify-between gap-1.5 overflow-x-auto no-scrollbar shrink-0 text-xs">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#796AEF]" /> Focus:
          </span>
          <button
            type="button"
            onClick={() => onSelectSubjectPrompt("Let's guide a Mathematics numerical problem.")}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold shrink-0 cursor-pointer flex items-center gap-1 transition-all ${
              activeSubjectLower.includes("math")
                ? "bg-[#796AEF] text-white shadow-xs font-bold"
                : "bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200"
            }`}
          >
            <span>📐</span> Maths
          </button>
          <button
            type="button"
            onClick={() => onSelectSubjectPrompt("Let's guide a Physics numerical problem.")}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold shrink-0 cursor-pointer flex items-center gap-1 transition-all ${
              activeSubjectLower.includes("phys")
                ? "bg-[#796AEF] text-white shadow-xs font-bold"
                : "bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200"
            }`}
          >
            <span>⚛️</span> Physics
          </button>
          <button
            type="button"
            onClick={() => onSelectSubjectPrompt("Let's guide a Chemistry numerical/reaction problem.")}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold shrink-0 cursor-pointer flex items-center gap-1 transition-all ${
              activeSubjectLower.includes("chem")
                ? "bg-[#796AEF] text-white shadow-xs font-bold"
                : "bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200"
            }`}
          >
            <span>🧪</span> Chemistry
          </button>

          {activeChapterName && (
            <span className="px-2 py-0.5 rounded-lg bg-indigo-50 border border-indigo-200/90 text-indigo-700 text-[10.5px] font-medium shrink-0 truncate max-w-[200px]" title={activeChapterName}>
              📖 {activeChapterName}
            </span>
          )}
        </div>

        {onOpenNumericalsDrawer && (
          <button
            type="button"
            onClick={onOpenNumericalsDrawer}
            className="px-2.5 py-1 bg-gradient-to-r from-indigo-500 to-[#796AEF] hover:from-indigo-600 hover:to-indigo-700 text-white rounded-xl text-[11px] font-bold shrink-0 cursor-pointer flex items-center gap-1.5 shadow-2xs transition-all active:scale-95 ml-auto"
            title="Browse NCERT & textbook numerical exercises"
          >
            <BookOpen className="w-3 h-3 text-white" />
            <span>Chapter Exercises</span>
          </button>
        )}
      </div>
    </>
  );
};
