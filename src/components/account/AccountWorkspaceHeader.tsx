import React from "react";
import { BookOpen, Sparkles, User, Calendar } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { SUBJECT_KEY_MAP } from "../syllabus/desk/SyllabusSubjectBentoGrid";

export interface AccountWorkspaceHeaderProps {
  activeDesktopTab: string;
  subject?: string;
  grade?: any;
}

export const AccountWorkspaceHeader: React.FC<AccountWorkspaceHeaderProps> = ({
  activeDesktopTab,
  subject = "Mathematics",
  grade = "Class 10",
}) => {
  const { t, language } = useLanguage();

  if (activeDesktopTab === "stats") return null;

  const subjectMeta = SUBJECT_KEY_MAP[subject];
  const localizedSubject = subjectMeta ? (t(subjectMeta.key) || subject) : subject;
  const localizedGrade = typeof grade === "string" ? grade.replace(/^Class\s*/i, `${t("classPrefix") || "Class"} `) : grade;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#EFF1F5] pb-2.5 gap-2 shrink-0 select-none">
      <div className="flex items-center gap-2 min-w-0">
        {activeDesktopTab === "profile" ? (
          <>
            <User className="w-4 h-4 text-[#796AEF] shrink-0" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1E293B] truncate">
              {t("profile") || "Profile"} • {t("studentHub") || "Student Hub"}
            </h3>
          </>
        ) : activeDesktopTab === "planner" ? (
          <>
            <Calendar className="w-4 h-4 text-[#796AEF] shrink-0" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1E293B] truncate">
              {language === "hi" ? "स्टडी प्लान" : "Study Plan"} • {language === "hi" ? "साप्ताहिक शेड्यूल" : "AI Schedule"}
            </h3>
          </>
        ) : activeDesktopTab === "referral" ? (
          <>
            <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1E293B] truncate">
              {t("referAndEarn") || "Refer & Earn"} • {t("fiveLevelPlan") || "5-Level Compensation Hub"}
            </h3>
          </>
        ) : activeDesktopTab === "counselor" ? (
          <>
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse shrink-0" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1E293B] truncate">
              {t("kiara") || "Kiara"} • {t("counselorCardTitle") || "Mindset & Counselor"}
            </h3>
          </>
        ) : (
          <>
            <BookOpen className="w-4 h-4 text-[#796AEF] shrink-0" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1E293B] truncate">
              {t("books") || "Books"} • {t("academicNotes") || "Chalkboard Notes"}
            </h3>
          </>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[11px] bg-white text-[#796AEF] border border-[#EFF1F5] px-2.5 py-1 rounded-xl font-bold uppercase tracking-wider shadow-2xs font-sans">
          {localizedSubject} • {localizedGrade}
        </span>
      </div>
    </div>
  );
};
