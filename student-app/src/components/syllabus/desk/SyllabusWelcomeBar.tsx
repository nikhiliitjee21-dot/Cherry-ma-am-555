import React from "react";
import { User, FlaskConical, Swords } from "lucide-react";
import { StudentDetailsSummary } from "./syllabusDeskTypes";
import { useLanguage } from "../../../context/LanguageContext";

export interface SyllabusWelcomeBarProps {
  studentDetails?: StudentDetailsSummary;
  onOpenLearnerProfile?: () => void;
  onOpenVirtualLab?: () => void;
  onOpenPeerBattle?: () => void;
}

export const SyllabusWelcomeBar: React.FC<SyllabusWelcomeBarProps> = ({
  studentDetails,
  onOpenLearnerProfile,
  onOpenVirtualLab,
  onOpenPeerBattle,
}) => {
  const { t: translate } = useLanguage();
  const rawName = studentDetails?.name?.trim() || "";
  const isInvalidStudentName = !rawName || rawName.toLowerCase().includes("admin");
  const displayName = !isInvalidStudentName ? rawName : (translate("scholar") || "Scholar");
  const rawGrade = studentDetails?.grade || "Class 10";
  const gradeText = rawGrade.replace(/^Class\s*/i, `${translate("classPrefix") || "Class"} `);

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#0a3641] to-[#124e5d] text-[#c4f500] flex items-center justify-center shadow-xs font-bold text-lg">
          {displayName.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {translate("welcomeGreeting") || "Namaste"}, {displayName}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            {gradeText} • {studentDetails?.board || "CBSE"} • {translate("studyRoomDesc") || "Ready to excel today"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={onOpenLearnerProfile}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
        >
          <User className="w-4 h-4 text-slate-600" />
          <span>{translate("navProfile") || "Profile & Pass"}</span>
        </button>
        <button
          onClick={onOpenVirtualLab}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0a3641] hover:bg-[#124e5d] text-[#c4f500] text-xs font-bold transition-all shadow-xs cursor-pointer"
        >
          <FlaskConical className="w-4 h-4" />
          <span>{translate("navStemLab") || "Virtual Lab"}</span>
        </button>
        <button
          onClick={onOpenPeerBattle}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#796AEF] hover:bg-[#6858e0] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
        >
          <Swords className="w-4 h-4" />
          <span>{translate("navBattle") || "1v1 Battle"}</span>
        </button>
      </div>
    </div>
  );
};
