import React, { useEffect } from "react";
import { Sparkles } from "lucide-react";
import { doc, setDoc } from "firebase/firestore";
import { StudentDetailsSummary } from "./syllabusDeskTypes";
import { useLanguage } from "../../../context/LanguageContext";
import { UiTranslations } from "../../../i18n/types";
import {
  SUBJECT_METADATA,
  normalizeSubjectName,
  getBaseSubjectsForGrade,
  getSubjectScope,
} from "./subjectMetadata";

interface SyllabusSubjectBentoGridProps {
  studentDetails: StudentDetailsSummary;
  setStudentDetails: React.Dispatch<React.SetStateAction<any>>;
  onOpenProfile: () => void;
  detectedSubject?: string;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
  auth?: any;
  db?: any;
}

// Backward-compatible export for passport bar & other desk views
export const SUBJECT_KEY_MAP: Record<string, { icon: string; key: keyof UiTranslations }> = Object.fromEntries(
  Object.entries(SUBJECT_METADATA).map(([k, v]) => [k, { icon: v.icon, key: v.i18nKey }])
);

export const SyllabusSubjectBentoGrid: React.FC<SyllabusSubjectBentoGridProps> = ({
  studentDetails,
  setStudentDetails,
  onOpenProfile,
  detectedSubject,
  addToast,
  auth,
  db,
}) => {
  const { t: translate, language } = useLanguage();
  const currentGrade = studentDetails.grade || "Class 10";
  const currentBoard = studentDetails.board || "CBSE";

  // Normalize any legacy/phantom subject (e.g., "Science & Math" -> "Science")
  const rawSubject = studentDetails.subject || "Mathematics";
  const selectedSubject = normalizeSubjectName(rawSubject);

  // Auto-heal legacy student profile if it had "Science & Math" or "All Science"
  useEffect(() => {
    if (studentDetails.subject && studentDetails.subject !== selectedSubject) {
      setStudentDetails((prev: any) => ({ ...prev, subject: selectedSubject }));
    }
  }, [studentDetails.subject, selectedSubject, setStudentDetails]);

  // Clean curriculum-aligned subject listing based on grade & board
  const baseSubjects = getBaseSubjectsForGrade(currentGrade, currentBoard);
  const normalizedDetected = detectedSubject ? normalizeSubjectName(detectedSubject) : undefined;

  const subjectList: string[] = [];
  [...baseSubjects, normalizedDetected].filter(Boolean).forEach((s) => {
    if (s && !subjectList.some((existing) => existing.toLowerCase() === s.toLowerCase())) {
      subjectList.push(s);
    }
  });

  // Ensure active selectedSubject is always selectable
  if (!subjectList.some((s) => s.toLowerCase() === selectedSubject.toLowerCase())) {
    subjectList.push(selectedSubject);
  }

  const handleSelectSubject = async (subj: string) => {
    const cleanSubj = normalizeSubjectName(subj);
    setStudentDetails((prev: any) => ({ ...prev, subject: cleanSubj }));

    // Sync to Firestore student profile if logged in
    try {
      const currentUser = auth?.currentUser;
      if (currentUser && !currentUser.isAnonymous && db) {
        const profileRef = doc(db, "studentProfiles", currentUser.uid);
        await setDoc(profileRef, { subject: cleanSubj, updatedAt: new Date().toISOString() }, { merge: true });
      }
    } catch (err) {
      console.warn("Could not sync subject to Firestore:", err);
    }

    addToast?.(`Subject set to ${cleanSubj}! 📚`, "success");
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3 sm:p-3.5 shadow-xs text-left space-y-2.5 select-none">
      {/* Step 1 Header */}
      <div className="flex items-center justify-between">
        <h4 className="text-[11px] font-sans font-bold uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#796AEF]" />
          <span>{translate("chooseSubject") || "CHOOSE SUBJECT"}</span>
        </h4>
        <span className="text-[8.5px] bg-indigo-50 text-[#796AEF] font-sans font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-indigo-100">
          {translate("step1Of2") || "Step 1 of 2"}
        </span>
      </div>

      {/* Board & Grade Indicator Strip with Change Profile Button */}
      <div className="flex items-center justify-between bg-slate-50/80 border border-slate-200/80 rounded-xl px-2.5 py-1 text-[9.5px] text-slate-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[8.5px] font-bold bg-white text-slate-800 px-2 py-0.5 rounded-lg border border-slate-200/80 font-sans uppercase shadow-2xs">
            🏛️ {currentBoard}
          </span>
          <span className="text-[8.5px] font-bold bg-white text-[#796AEF] px-2 py-0.5 rounded-lg border border-slate-200/80 font-sans shadow-2xs">
            🎓 {currentGrade}
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenProfile}
          className="text-[9px] font-bold text-[#796AEF] hover:text-indigo-700 transition-all font-sans shrink-0 cursor-pointer flex items-center gap-1 hover:underline"
        >
          <span>{translate("changeProfile") || "Change Profile"}</span>
          <span>✏️</span>
        </button>
      </div>

      {/* 2-Column Bento Grid: Compact Mobile-First Ergonomics */}
      <div className="grid grid-cols-2 gap-2">
        {subjectList.map((subj, idx) => {
          const itemMeta = SUBJECT_METADATA[subj];
          const icon = itemMeta ? itemMeta.icon : "📚";
          const localizedName = itemMeta?.i18nKey ? translate(itemMeta.i18nKey) : subj;
          const isSelected = selectedSubject.toLowerCase() === subj.toLowerCase();
          const isAutoDetected = !baseSubjects.includes(subj);
          const isEnglish = language === "en";

          return (
            <button
              key={`subj-card-${idx}-${subj}`}
              type="button"
              onClick={() => handleSelectSubject(subj)}
              className={`py-2 px-2.5 sm:py-2.5 sm:px-3 min-h-[48px] sm:min-h-[50px] border rounded-xl sm:rounded-2xl transition-all duration-200 font-bold cursor-pointer flex items-center gap-2 text-left leading-tight active:scale-[0.98] group relative overflow-hidden ${
                isSelected
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs ring-2 ring-[#796AEF]/25 ring-offset-1"
                  : "bg-slate-50/70 border-slate-200/80 text-slate-900 hover:bg-white hover:border-indigo-200 hover:shadow-xs"
              }`}
            >
              {/* Subject Icon Box with Subject Category Tint */}
              <div
                className={`w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center text-sm sm:text-base shrink-0 transition-transform group-hover:scale-105 ${
                  isSelected
                    ? "bg-white/20 text-white shadow-inner"
                    : `${itemMeta?.accentClass || "bg-white text-slate-800 border-slate-200/80"} border shadow-2xs`
                }`}
              >
                {icon}
              </div>

              {/* Subject Titles */}
              <div className="min-w-0 flex-1">
                <p
                  className={`text-[10.5px] sm:text-[11px] font-bold truncate flex items-center gap-1 leading-tight ${
                    isSelected ? "text-white" : "text-slate-900"
                  }`}
                >
                  <span>{isEnglish ? subj : (localizedName || subj)}</span>
                  {isAutoDetected && (
                    <Sparkles className="w-2.5 h-2.5 text-[#796AEF] animate-pulse" />
                  )}
                </p>
                <p
                  className={`text-[8px] sm:text-[8.5px] font-sans mt-0.5 leading-[1.2] line-clamp-1 ${
                    isSelected ? "text-white/85" : "text-slate-500 font-medium"
                  }`}
                  title={getSubjectScope(subj, language)}
                >
                  {getSubjectScope(subj, language)}
                </p>
              </div>

              {/* Selected Checkmark Badge */}
              {isSelected && (
                <div className="w-4 h-4 rounded-full bg-white/30 border border-white/40 flex items-center justify-center shrink-0 text-white text-[9px] font-black shadow-xs">
                  ✓
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SyllabusSubjectBentoGrid;
