/**
 * LanguagePreferencesCard.tsx
 * Consolidated settings card for App Interface Language and Cherry Ma'am's Teaching Medium.
 * Strict < 200 LOC, 100% modular.
 */
import React, { useState, useEffect } from "react";
import { Globe, Mic, Check, Sparkles, Laptop } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { AppLanguage, SUPPORTED_LANGUAGES } from "../../theme/typography/types";
import { SupportedMedium } from "../../backend/websocket/cherry/cherryMediumEngine";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { safeSetItem } from "../../utils/safeStorage";
import {
  resolveMediumToLanguage,
  resolveLanguageToMedium,
  syncLanguagePreference,
} from "../../utils/languageResolver";

export interface LanguagePreferencesCardProps {
  currentMedium?: string;
  currentUser?: any;
  studentName?: string;
  grade?: string;
  board?: string;
  subject?: string;
  onRefreshProfile?: () => void;
}

const TEACHING_MEDIUMS: { id: SupportedMedium; label: string; sublabel: string; badge?: string }[] = [
  { id: "Hinglish", label: "Hinglish", sublabel: "Hindi + English", badge: "Recommended" },
  { id: "Hindi", label: "हिंदी", sublabel: "Hindi Medium" },
  { id: "English", label: "English", sublabel: "English Medium" },
  { id: "Bengali", label: "বাংলা", sublabel: "Bengali Medium" },
  { id: "Odia", label: "ଓଡ଼ିଆ", sublabel: "Odia Medium" },
  { id: "Marathi", label: "मराठी", sublabel: "Marathi Medium" },
];

export const LanguagePreferencesCard: React.FC<LanguagePreferencesCardProps> = ({
  currentMedium = "Hinglish",
  currentUser,
  studentName = "Student",
  grade = "Class 10",
  board = "CBSE",
  subject = "Mathematics",
  onRefreshProfile,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [activeMedium, setActiveMedium] = useState<string>(currentMedium);
  const [isUpdatingMedium, setIsUpdatingMedium] = useState(false);

  useEffect(() => {
    if (currentMedium) {
      setActiveMedium(currentMedium);
    }
  }, [currentMedium]);

  // Synchronize when UI Language button is clicked
  const handleSelectUiLanguage = async (langCode: AppLanguage) => {
    setLanguage(langCode);
    syncLanguagePreference(langCode);

    // Also auto-sync Teaching Medium to match chosen language if appropriate
    const targetMedium = resolveLanguageToMedium(langCode);
    if (targetMedium && targetMedium !== activeMedium && activeMedium !== "Hinglish") {
      await persistMedium(targetMedium as SupportedMedium);
    }
  };

  const persistMedium = async (medium: SupportedMedium) => {
    setActiveMedium(medium);
    setIsUpdatingMedium(true);
    try {
      const profileData = {
        name: studentName,
        grade,
        board,
        subject,
        mediumOfLearning: medium,
      };

      safeSetItem("cherry_student_profile", JSON.stringify(profileData));

      if (currentUser?.uid) {
        safeSetItem(`studentProfile_${currentUser.uid}`, JSON.stringify(profileData));
        if (currentUser.uid !== "local_guest_student" && !currentUser.uid.startsWith("local_")) {
          const profileRef = doc(db, "studentProfiles", currentUser.uid);
          await updateDoc(profileRef, {
            ...profileData,
            updatedAt: serverTimestamp(),
          });
        }
      } else {
        safeSetItem("cherry_learning_medium", medium);
      }
      if (onRefreshProfile) onRefreshProfile();
    } catch (err) {
      console.warn("Failed to persist medium of learning update:", err);
      if (onRefreshProfile) onRefreshProfile();
    } finally {
      setIsUpdatingMedium(false);
    }
  };

  const handleSelectMedium = async (medium: SupportedMedium) => {
    await persistMedium(medium);

    // Auto-sync UI language to match selected teaching medium
    const targetLang = resolveMediumToLanguage(medium);
    if (targetLang && targetLang !== language) {
      setLanguage(targetLang);
      syncLanguagePreference(targetLang);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EFF1F5] shadow-xs space-y-5 text-left">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-[#796AEF] flex items-center justify-center shrink-0">
          <Globe className="w-5 h-5 text-[#796AEF]" />
        </div>
        <div>
          <h3 className="text-sm font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>{t("switchLanguage") || "Language & Learning Medium"}</span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-[#796AEF] text-[10px] font-mono font-bold">
              Global
            </span>
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            {t("uiLanguageModalDesc") || "Set your app interface language and Cherry Ma'am's teaching voice"}
          </p>
        </div>
      </div>

      {/* 1. App Interface Display Language */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Laptop className="w-3.5 h-3.5 text-slate-400" />
            <span>{t("selectUiLanguage") || "App Display Language (UI)"}</span>
          </label>
          <span className="text-[10px] font-mono font-bold text-slate-400">
            Buttons, Tabs & Menus
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {SUPPORTED_LANGUAGES.map((langOpt, lIdx) => {
            const isSelected = language === langOpt.code;
            return (
              <button
                key={`ui-lang-${langOpt.code}-${lIdx}`}
                type="button"
                onClick={() => handleSelectUiLanguage(langOpt.code as AppLanguage)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#796AEF] border-[#796AEF] text-white shadow-xs ring-2 ring-[#796AEF]/20"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-200/80 text-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className={`text-[10px] font-mono font-black uppercase ${isSelected ? "text-indigo-100" : "text-slate-400"}`}>
                    {langOpt.code}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
                <div className="mt-1">
                  <p className="text-xs font-bold tracking-tight">{langOpt.nativeLabel}</p>
                  <p className={`text-[10px] truncate ${isSelected ? "text-indigo-100" : "text-slate-500"}`}>
                    {langOpt.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-slate-100" />

      {/* 2. Cherry Ma'am Teaching Medium */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Mic className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t("mediumLanguageLabel") || "Cherry Ma'am Teaching Medium"}</span>
          </label>
          <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
            Voice & Blackboard
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {TEACHING_MEDIUMS.map((med, mIdx) => {
            const isSelected = activeMedium.toLowerCase() === med.id.toLowerCase();
            return (
              <button
                key={`teaching-med-${med.id}-${mIdx}`}
                type="button"
                disabled={isUpdatingMedium}
                onClick={() => handleSelectMedium(med.id)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between relative ${
                  isSelected
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-xs ring-2 ring-emerald-600/20"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-200/80 text-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  {med.badge ? (
                    <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded-md ${
                      isSelected ? "bg-emerald-700 text-emerald-100" : "bg-amber-100 text-amber-700"
                    }`}>
                      {med.badge}
                    </span>
                  ) : (
                    <span />
                  )}
                  {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
                <div className="mt-1">
                  <p className="text-xs font-bold tracking-tight">{med.label}</p>
                  <p className={`text-[10px] truncate ${isSelected ? "text-emerald-100" : "text-slate-500"}`}>
                    {med.sublabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Helpful Info Footer */}
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
        <Sparkles className="w-4 h-4 text-[#796AEF] shrink-0" />
        <span>
          {t("standardSymbolsNote") || "Preferences are auto-saved and seamlessly applied across all live lessons and blackboard slates."}
        </span>
      </div>
    </div>
  );
};
