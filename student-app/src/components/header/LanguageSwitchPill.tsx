/**
 * LanguageSwitchPill.tsx
 * Compact, tactile quick-action pill to inspect and switch active UI language and script font.
 * Strict < 100 LOC.
 */

import React, { useState } from "react";
import { Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { LanguageSelectionModal } from "../modals/LanguageSelectionModal";

interface LanguageSwitchPillProps {
  compact?: boolean;
}

export const LanguageSwitchPill: React.FC<LanguageSwitchPillProps> = ({ compact = false }) => {
  const { language, languageConfig } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={
          compact
            ? "h-8.5 px-2 rounded-xl bg-slate-100/90 hover:bg-indigo-50 hover:text-[#796AEF] text-slate-700 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 shrink-0 select-none"
            : "h-8.5 sm:h-10 px-2 sm:px-2.5 rounded-xl bg-white border border-[#EFF1F5] hover:border-[#796AEF]/40 hover:bg-[#EEF2FF]/40 text-slate-800 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-2xs shrink-0 select-none"
        }
        title="Change UI Language & Script Font"
        aria-label="Change UI Language"
      >
        <Globe className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />

        <span className="text-[11px] font-mono font-bold tracking-tight uppercase text-slate-800 shrink-0">
          {language.toUpperCase()}
        </span>

        {!compact && (
          <>
            <span className="hidden sm:inline text-[11px] font-sans text-slate-500 font-medium truncate max-w-[50px]">
              {languageConfig.nativeLabel}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
          </>
        )}
      </button>

      {isOpen && (
        <LanguageSelectionModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};
