import React from "react";
import { User, Award, BookOpen, Sparkles, Key, LogOut, ArrowRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { SUBJECT_KEY_MAP } from "../syllabus/desk/SyllabusSubjectBentoGrid";
import { LanguagePreferencesCard } from "./LanguagePreferencesCard";

export interface StudentProfileDashboardViewProps {
  studentName?: string;
  grade?: any;
  subject?: string;
  board?: string;
  mediumOfLearning?: string;
  totalSessionsCount?: number;
  allSnapshotsCount?: number;
  currentUser?: any;
  onRefreshProfile?: () => void;
  onOpenReportCard?: () => void;
  onOpenKiaraVoice?: () => void;
  onOpenKiaraChat?: () => void;
  onOpenReferral?: () => void;
  onOpenApiKeyModal?: () => void;
  onOpenLogoutConfirm?: () => void;
}

export const StudentProfileDashboardView: React.FC<StudentProfileDashboardViewProps> = ({
  studentName = "Student",
  grade = "Class 10",
  subject = "Mathematics",
  board = "CBSE",
  mediumOfLearning = "Hinglish",
  totalSessionsCount = 0,
  allSnapshotsCount = 0,
  currentUser,
  onRefreshProfile,
  onOpenReportCard,
  onOpenKiaraVoice,
  onOpenKiaraChat,
  onOpenReferral,
  onOpenApiKeyModal,
  onOpenLogoutConfirm,
}) => {
  const { t } = useLanguage();
  const initial = (studentName || "S").trim().charAt(0).toUpperCase();

  const subjectMeta = SUBJECT_KEY_MAP[subject];
  const localizedSubject = subjectMeta ? (t(subjectMeta.key) || subject) : subject;
  const localizedGrade = typeof grade === "string" ? grade.replace(/^Class\s*/i, `${t("classPrefix") || "Class"} `) : grade;

  return (
    <div className="space-y-4 animate-fade-in text-left">
      {/* 1. Primary Student Identity Card */}
      <div className="bg-white rounded-2xl p-5 border border-[#EFF1F5] shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-[#796AEF] text-white flex items-center justify-center text-xl font-black shadow-md shadow-[#796AEF]/25 shrink-0">
              {initial}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight truncate">
                  {studentName}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/60 text-[10px] font-bold flex items-center gap-1 shrink-0">
                  <ShieldCheck className="w-3 h-3 text-emerald-500" />
                  {currentUser?.isAnonymous ? (t("guestProfile") || "Guest Profile") : (t("verifiedScholar") || "Verified Scholar")}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                {currentUser?.email || (t("studentHub") || "Student Account")} • {mediumOfLearning}
              </p>
            </div>
          </div>

          {/* Quick Badges */}
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <span className="px-3 py-1 bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/20 rounded-xl text-xs font-bold font-mono">
              {localizedGrade}
            </span>
            <span className="px-3 py-1 bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold">
              {board}
            </span>
            <span className="px-3 py-1 bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold">
              {localizedSubject}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Academic Milestones Summary (3-Card Bento Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-[#EFF1F5] shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {t("classesCount") || "Classes"}
            </span>
            <BookOpen className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {totalSessionsCount}
          </div>
          <p className="text-[10px] text-slate-400">{t("academicProgress") || "Total Socratic Sessions Attended"}</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#EFF1F5] shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {t("slidesSavedCount") || "Saved Snapshots"}
            </span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {allSnapshotsCount}
          </div>
          <p className="text-[10px] text-slate-400">{t("academicNotes") || "Board Formulas & Chalk Slates"}</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#EFF1F5] shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {t("mediumLabel") || "Learning Medium"}
            </span>
            <Sparkles className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono truncate">
            {mediumOfLearning}
          </div>
          <p className="text-[10px] text-slate-400">{t("liveBadge") || "Active Instruction"}</p>
        </div>
      </div>

      {/* 3. Consolidated Language & Learning Preferences Hub */}
      <LanguagePreferencesCard
        currentMedium={mediumOfLearning}
        currentUser={currentUser}
        studentName={studentName}
        grade={grade}
        board={board}
        subject={subject}
        onRefreshProfile={onRefreshProfile}
      />

      {/* 4. Quick Action Hub Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {onOpenKiaraVoice && (
          <button
            type="button"
            onClick={onOpenKiaraVoice}
            className="bg-white p-4 rounded-2xl border border-[#EFF1F5] hover:border-[#796AEF]/40 transition-all text-left flex items-center justify-between gap-3 shadow-2xs group cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/60 text-amber-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-amber-500" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{t("kiara") || "Kiara AI"}</p>
                <p className="text-[11px] text-slate-500 truncate">{t("counselorCardTitle") || "Mindset & Counselor"}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#796AEF] group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>
        )}

        {onOpenReportCard && (
          <button
            type="button"
            onClick={onOpenReportCard}
            className="bg-white p-4 rounded-2xl border border-[#EFF1F5] hover:border-[#796AEF]/40 transition-all text-left flex items-center justify-between gap-3 shadow-2xs group cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-[#796AEF]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{t("analytics") || "Academic Report Card"}</p>
                <p className="text-[11px] text-slate-500 truncate">{t("academicProgress") || "Performance Scorecard"}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#796AEF] group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>
        )}

        {onOpenReferral && (
          <button
            type="button"
            onClick={onOpenReferral}
            className="bg-white p-4 rounded-2xl border border-[#EFF1F5] hover:border-[#796AEF]/40 transition-all text-left flex items-center justify-between gap-3 shadow-2xs group cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/60 text-emerald-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{t("referAndEarn") || "Refer & Earn"}</p>
                <p className="text-[11px] text-slate-500 truncate">{t("fiveLevelPlan") || "5-Level Plan"}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#796AEF] group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>
        )}

        {onOpenApiKeyModal && (
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="bg-white p-4 rounded-2xl border border-[#EFF1F5] hover:border-[#796AEF]/40 transition-all text-left flex items-center justify-between gap-3 shadow-2xs group cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
                <Key className="w-5 h-5 text-[#796AEF]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{t("apiKeyCardTitle") || "Gemini API Key"}</p>
                <p className="text-[11px] text-slate-500 truncate">{t("connectApiKey") || "Configure BYOK Access"}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#796AEF] group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>
        )}
      </div>

      {/* 4. Logout / Session End Card */}
      {onOpenLogoutConfirm && (
        <div className="pt-2">
          <button
            type="button"
            onClick={onOpenLogoutConfirm}
            className="w-full py-3 px-4 rounded-xl border border-rose-200/80 bg-rose-50/50 hover:bg-rose-50 text-rose-600 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]"
          >
            <LogOut className="w-4 h-4 text-rose-500" />
            <span>{t("logoutBtn") || "Sign Out of Account"}</span>
          </button>
        </div>
      )}
    </div>
  );
};
