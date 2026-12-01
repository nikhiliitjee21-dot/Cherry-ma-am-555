/**
 * LanguageSelectionModal.tsx
 * Mobile-First native bottom sheet modal for switching UI language and Indic script typography.
 * Strict < 300 LOC cap compliant.
 */

import React from "react";
import { X, Globe, Check, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { AppLanguage, LanguageOption } from "../../theme/typography/types";

interface LanguageSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLanguageSelected?: (lang: AppLanguage) => void;
}

const SAMPLE_PREVIEWS: Record<AppLanguage, string> = {
  en: "Interactive Live Blackboard & Voice Classroom",
  hi: "इंटरैक्टिव लाइव ब्लैकबोर्ड और चेरी मैम की कक्षा",
  bn: "ইন্টারেক্টিভ লাইভ ব্ল্যাকবোর্ড এবং চেরি ম্যামের ক্লাস",
  or: "ଇଣ୍ଟରାକ୍ଟିଭ୍ ଲାଇଭ୍ ବ୍ଲାକବୋର୍ଡ ଏବଂ ଚେରି ମ୍ୟାଡାମଙ୍କ କ୍ଲାସ୍",
  mr: "परस्परसंवादी लाईव्ह ब्लॅकबोर्ड आणि चेरी मॅडमचा वर्ग",
};

export const LanguageSelectionModal: React.FC<LanguageSelectionModalProps> = ({
  isOpen,
  onClose,
  onLanguageSelected,
}) => {
  const { language, setLanguage, supportedLanguages, t } = useLanguage();

  if (!isOpen) return null;

  const handleSelect = (langCode: AppLanguage) => {
    setLanguage(langCode);
    if (onLanguageSelected) {
      onLanguageSelected(langCode);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-modal-title"
      className="fixed md:absolute inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden flex flex-col max-h-[90dvh] sm:max-h-[85vh] animate-slide-up select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-indigo-50 border border-indigo-100/80 flex items-center justify-center text-[#796AEF]">
              <Globe className="w-5 h-5 text-[#796AEF]" />
            </span>
            <div className="text-left">
              <h3
                id="language-modal-title"
                className="text-base sm:text-lg font-bold text-slate-900 tracking-tight flex items-center gap-1.5"
              >
                <span>{t("uiLanguageModalTitle") || "UI Language & Font"}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-[#796AEF] font-mono font-bold border border-indigo-100">
                  {language.toUpperCase()}
                </span>
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {t("uiLanguageModalDesc") || "English is default. Choose your State Board script anytime."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100 flex items-center justify-center cursor-pointer transition-all active:scale-95 shadow-2xs"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Language Cards Stack */}
        <div className="p-4 sm:p-5 space-y-2.5 overflow-y-auto flex-1 text-left">
          {supportedLanguages.map((option: LanguageOption) => {
            const isSelected = language === option.code;
            const previewText = SAMPLE_PREVIEWS[option.code];

            return (
              <button
                key={option.code}
                type="button"
                onClick={() => handleSelect(option.code)}
                className={`w-full p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col gap-2 relative text-left active:scale-[0.99] ${
                  isSelected
                    ? "bg-indigo-50/60 border-[#796AEF] ring-2 ring-[#796AEF]/20 shadow-md shadow-indigo-100/50"
                    : "bg-white border-slate-200 hover:border-[#796AEF]/40 hover:bg-slate-50/80 shadow-2xs"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-xl font-mono font-bold text-xs flex items-center justify-center uppercase shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#796AEF] text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}
                    >
                      {option.code}
                    </span>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-slate-900 tracking-tight">
                          {option.nativeLabel}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">
                          ({option.name})
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-[#796AEF] font-semibold">
                        {option.boardHint}
                      </span>
                    </div>
                  </div>

                  {isSelected ? (
                    <div className="flex items-center gap-1 text-[11px] font-bold text-[#796AEF] bg-white px-2.5 py-1 rounded-full border border-indigo-200 shadow-2xs">
                      <Check className="w-3.5 h-3.5 text-[#796AEF]" />
                      <span>{t("activeLanguageBadge") || "Active"}</span>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-400 font-mono">
                      {option.script}
                    </span>
                  )}
                </div>

                {/* Typography Preview Sample */}
                <div
                  className={`mt-1 p-2 rounded-xl text-xs leading-relaxed border transition-colors ${
                    option.fontClass
                  } ${
                    isSelected
                      ? "bg-white text-slate-800 border-indigo-100/80 shadow-2xs"
                      : "bg-slate-50 text-slate-600 border-slate-100"
                  }`}
                >
                  <p className="line-clamp-1 italic">
                    &ldquo;{previewText}&rdquo;
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Modal Footer Note */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-100 shrink-0 text-center flex items-center justify-center gap-2 text-xs text-slate-500 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>{t("standardSymbolsNote") || "Formulas & technical symbols remain internationally standardized."}</span>
        </div>
      </div>
    </div>
  );
};
