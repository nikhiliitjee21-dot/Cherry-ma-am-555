import React from "react";
import { ArrowLeft, MoreVertical, Trash2 } from "lucide-react";

export interface HomeworkHeaderProps {
  grade: string;
  board: string;
  subject?: string;
  onClose?: () => void;
  showMenu: boolean;
  setShowMenu: (show: boolean) => void;
  onClearChat: () => void;
}

export const HomeworkHeader: React.FC<HomeworkHeaderProps> = ({
  grade,
  board,
  subject,
  onClose,
  showMenu,
  setShowMenu,
  onClearChat,
}) => {
  return (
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
            📝
          </div>
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-indigo-700 rounded-full flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          </span>
        </div>

        <div className="text-left min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm sm:text-base font-bold text-white tracking-wide truncate flex items-center gap-1.5">
              <span>Homework Maker</span>
              <span className="text-indigo-200 font-mono text-xs hidden xs:inline">• Copy Ready</span>
            </h3>
            {subject ? (
              <span className="text-[9px] font-sans font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 uppercase tracking-wider shrink-0 shadow-xs">
                {subject}
              </span>
            ) : (
              <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-white/20 text-white uppercase tracking-wider shrink-0 border border-white/30">
                OFFICIAL
              </span>
            )}
          </div>
          <p className="text-[11px] text-indigo-100 truncate flex items-center gap-1.5 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>online • {grade} ({board}){subject ? ` • ${subject}` : " • Auto Subject Detection"}</span>
          </p>
        </div>
      </div>

      {/* Header Action Icons */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-white/15 rounded-full text-white transition-colors cursor-pointer"
            title="More options"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50 text-left text-xs font-semibold">
              <button
                type="button"
                onClick={onClearChat}
                aria-label="Clear chat"
                className="w-full px-4 py-2 hover:bg-rose-50 text-rose-600 flex items-center gap-2 text-left cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Chat
              </button>
              <div className="border-t border-slate-100 my-1" />
              <div className="px-4 py-1.5 text-[10px] text-slate-400 font-mono font-normal">
                Homework Maker v2.0
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
