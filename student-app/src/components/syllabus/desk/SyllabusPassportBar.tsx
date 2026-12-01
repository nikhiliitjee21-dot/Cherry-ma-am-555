import React from "react";
import { Flame } from "lucide-react";
import { StudentDetailsSummary } from "./syllabusDeskTypes";
import { StudentPrivateNotifTrigger } from "../../notifications/StudentPrivateNotifTrigger";
import { LanguageSwitchPill } from "../../header/LanguageSwitchPill";
import { useLanguage } from "../../../context/LanguageContext";
import { SUBJECT_KEY_MAP } from "./SyllabusSubjectBentoGrid";
import { normalizeSubjectName } from "./subjectMetadata";

interface SyllabusPassportBarProps {
  studentDetails: StudentDetailsSummary;
  onOpenProfile: () => void;
  onNavigateHome?: () => void;
  onOpenNotifications?: () => void;
  streakDays?: number;
}

export const SyllabusPassportBar: React.FC<SyllabusPassportBarProps> = ({
  studentDetails,
  onOpenProfile,
  onNavigateHome,
  onOpenNotifications,
  streakDays = 1,
}) => {
  const { t: translate } = useLanguage();
  const rawName = studentDetails.name?.trim() || "";
  const isInvalidStudentName = !rawName || rawName.toLowerCase().includes("admin");
  const displayName = !isInvalidStudentName ? rawName : (translate("scholar") || "Scholar");
  const firstInitial = displayName.charAt(0).toUpperCase() || "S";
  const rawGrade = studentDetails.grade || "Class 8";
  const gradeText = rawGrade.replace(/^Class\s*/i, `${translate("classPrefix") || "Class"} `);
  const rawSubject = normalizeSubjectName(studentDetails.subject || "Mathematics");
  const subjectMeta = SUBJECT_KEY_MAP[rawSubject];
  const subjectText = subjectMeta ? (translate(subjectMeta.key) || rawSubject) : rawSubject;

  return (
    <div className="w-full space-y-3.5 select-none">
      {/* 1. TOP NATIVE HEADER (Clean, Uncluttered Mobile Bar) */}
      <div className="h-[52px] bg-white border border-slate-200/90 rounded-2xl px-3 sm:px-4 flex items-center justify-between shadow-2xs">
        {/* Left: App Title / Study Room Indicator */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-50/80 border border-indigo-100 flex items-center justify-center text-base shadow-2xs">
            🍒
          </div>
          <span className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight font-sans whitespace-nowrap">
            {translate("studyDesk") || "Study Desk"}
          </span>
        </div>

        {/* Right: Quick Language Switcher, Notifications & Profile Avatar */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitchPill compact={true} />

          {onOpenNotifications && (
            <StudentPrivateNotifTrigger onOpenInbox={onOpenNotifications} />
          )}

          <button
            type="button"
            onClick={onOpenProfile}
            className="flex items-center gap-1.5 p-0.5 rounded-full hover:bg-slate-50 transition-all cursor-pointer group"
            title="Open Learner Profile & Settings"
          >
            <div className="w-8 h-8 rounded-full bg-[#796AEF] text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-xs group-hover:scale-105 transition-transform">
              {firstInitial}
            </div>
            <span className="hidden sm:inline-flex text-[11px] font-bold bg-indigo-50 text-[#796AEF] border border-indigo-200/60 px-2 py-0.5 rounded-full shadow-2xs">
              {gradeText}
            </span>
          </button>
        </div>
      </div>


      {/* 2. ACTIVE STUDY ROOM HERO BANNER CARD (Compact Vertical Height with Brand Primary Violet Theme) */}
      <div className="bg-[#796AEF] rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-md shadow-[#796AEF]/20 text-left relative overflow-hidden space-y-2.5">
        {/* Top Header Row with Active Badge & White Streak Card */}
        <div className="flex items-start justify-between gap-2">
          {/* Active Study Room Badge (Translucent Frosted Pill) */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-white text-[9.5px] sm:text-[10.5px] font-black uppercase tracking-wider backdrop-blur-xs shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{translate("activeStudyRoom") || "ACTIVE STUDY ROOM"}</span>
          </div>

          {/* 1 Day STREAK Card (Compact Crisp White Card) */}
          <div className="bg-white rounded-xl p-1 sm:p-1.5 px-2.5 text-center min-w-[65px] sm:min-w-[70px] shadow-xs flex flex-col items-center justify-center shrink-0">
            <div className="flex items-center justify-center gap-1">
              <Flame className="w-3 h-3 text-amber-500 fill-amber-500 animate-pulse" />
              <span className="text-xs font-black text-slate-900 leading-none">
                {streakDays} {translate("dayUnit") || "Day"}
              </span>
            </div>
            <span className="text-[8px] font-black text-amber-600 tracking-wider uppercase mt-0.5 leading-none">
              {translate("streak") || "STREAK"}
            </span>
          </div>
        </div>

        {/* Greeting & Introductory Subtext in Crisp White */}
        <div className="space-y-0.5 pr-2">
          <h2 className="text-base sm:text-lg font-black text-white tracking-tight flex items-center gap-1.5 leading-snug">
            <span>{translate("welcomeGreeting") || "Namaste"}, {displayName}!</span>
            <span className="text-base">👋</span>
          </h2>
          <p className="text-xs text-white/85 leading-normal font-normal">
            {translate("studyRoomDesc") || "Welcome to your interactive study room! Choose a subject, upload homework notes or start a direct class below."}
          </p>
        </div>

        {/* Bottom Chips Strip: Grade, Subject & System Live */}
        <div className="flex items-center justify-between gap-2 flex-wrap pt-1.5 border-t border-white/15">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-white text-[#796AEF] text-[10.5px] font-bold shadow-xs">
              <span className="text-[11px]">🎓</span>
              <span>{gradeText}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-white text-[#796AEF] text-[10.5px] font-bold shadow-xs">
              <span className="text-[11px]">{subjectMeta?.icon || "📖"}</span>
              <span>{subjectText}</span>
            </span>
          </div>

          {/* System Live Indicator (Translucent Frosted Pill) */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-white text-[9px] font-black uppercase tracking-wider backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{translate("systemLive") || "SYSTEM LIVE"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SyllabusPassportBar;
