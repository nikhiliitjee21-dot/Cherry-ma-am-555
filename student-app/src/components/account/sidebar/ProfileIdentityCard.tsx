import React from "react";
import { Edit3 } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

export interface ProfileIdentityCardProps {
  editingProfile: boolean;
  setEditingProfile: (val: boolean) => void;
  editName: string;
  setEditName: (name: string) => void;
  editGrade: any;
  setEditGrade: (grade: any) => void;
  editBoard: string;
  setEditBoard: (board: string) => void;
  editMediumOfLearning: string;
  setEditMediumOfLearning: (medium: string) => void;
  savingProfile: boolean;
  handleUpdateProfile: (e: React.FormEvent) => void;
  studentName: string;
  grade: any;
  board: string;
  mediumOfLearning: string;
  currentUser: any;
}

export const ProfileIdentityCard: React.FC<ProfileIdentityCardProps> = ({
  editingProfile,
  setEditingProfile,
  editName,
  setEditName,
  editGrade,
  setEditGrade,
  editBoard,
  setEditBoard,
  editMediumOfLearning,
  setEditMediumOfLearning,
  savingProfile,
  handleUpdateProfile,
  studentName,
  grade,
  board,
  mediumOfLearning,
  currentUser,
}) => {
  const { t } = useLanguage();
  const displayGrade = typeof grade === "string" ? grade.replace(/^Class\s*/i, `${t("classPrefix") || "Class"} `) : grade;

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs text-left">
      {editingProfile ? (
        <form onSubmit={handleUpdateProfile} className="space-y-3 text-left">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 font-sans">
              <Edit3 className="w-3.5 h-3.5 text-[#796AEF]" /> {t("editBtn") || "Edit"} {t("profile") || "Profile"}
            </h4>
            <span className="text-[10px] text-slate-400 font-sans">⚙️</span>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-sans text-slate-500 uppercase font-bold tracking-wider">
              {t("studentNameLabel") || "Full Name"}
            </label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200/80 focus:border-[#796AEF] rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/20 transition-all"
              placeholder="Your Name"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-sans text-slate-500 uppercase font-bold tracking-wider">
                {t("classGradeLabel") || "Class / Grade"}
              </label>
              <select
                value={editGrade}
                onChange={(e) => setEditGrade(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200/80 text-slate-900 font-semibold rounded-xl px-2.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#796AEF]/20 cursor-pointer"
              >
                <option value="Class 6">Class 6</option>
                <option value="Class 7">Class 7</option>
                <option value="Class 8">Class 8</option>
                <option value="Class 9">Class 9</option>
                <option value="Class 10">Class 10</option>
                <option value="Class 11">Class 11</option>
                <option value="Class 12">Class 12</option>
                <option value="NEET">NEET</option>
                <option value="JEE">JEE</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-sans text-slate-500 uppercase font-bold tracking-wider">
                {t("boardLabel") || "Board"}
              </label>
              <select
                value={editBoard}
                onChange={(e) => setEditBoard(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200/80 text-slate-900 font-semibold rounded-xl px-2.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#796AEF]/20 cursor-pointer"
              >
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE / ISC</option>
                <option value="UP Board">UP Board</option>
                <option value="MP Board">MP Board</option>
                <option value="Rajasthan Board">RBSE</option>
                <option value="Maharashtra Board">MSBSHSE</option>
                <option value="Bihar Board">BSEB</option>
                <option value="Jharkhand Board">Jharkhand Board (JAC)</option>
                <option value="Odisha Board">Odisha Board (CHSE/BSE)</option>
                <option value="West Bengal Board">West Bengal Board (WBBSE/WBCHSE)</option>
                <option value="Other State Board">Other Board</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-sans text-slate-500 uppercase font-bold tracking-wider">
              {t("mediumLanguageLabel") || "Medium / Language"}
            </label>
            <select
              value={editMediumOfLearning}
              onChange={(e) => setEditMediumOfLearning(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200/80 text-slate-900 font-semibold rounded-xl px-2.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#796AEF]/20 cursor-pointer"
            >
              <option value="Hinglish">Hinglish</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi (हिंदी)</option>
              <option value="Bengali">Bengali (বাংলা)</option>
              <option value="Odisha">Odisha / Odia (ଓଡ଼ିଆ)</option>
              <option value="Marathi">Marathi (मराठी)</option>
            </select>
          </div>

          <div className="flex gap-2 pt-1.5">
            <button
              type="submit"
              disabled={savingProfile}
              className="flex-1 bg-[#796AEF] hover:bg-[#6857DE] text-white text-xs font-bold tracking-wider uppercase py-2.5 rounded-xl transition-all cursor-pointer shadow-xs active:scale-95 disabled:opacity-50"
            >
              {savingProfile ? (t("savingBtn") || "Saving...") : (t("saveUpdatesBtn") || "Save updates")}
            </button>
            <button
              type="button"
              onClick={() => setEditingProfile(false)}
              className="px-3 border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs uppercase font-bold rounded-xl transition-colors cursor-pointer active:scale-95"
            >
              {t("cancelBtn") || "Cancel"}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-3.5">
          {/* Header: Avatar, Name & Edit Button */}
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#796AEF] to-[#6351DE] text-white flex items-center justify-center text-lg font-black shadow-xs ring-2 ring-white">
                  {(studentName || "S").trim().charAt(0).toUpperCase()}
                </div>
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full ring-1 ring-emerald-500/20"
                  title="Active Scholar"
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight truncate">
                    {studentName || "Cherry's Student"}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-[10px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {currentUser?.isAnonymous ? (t("guestProfile") || "Guest") : (t("verifiedScholar") || "Verified")}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                  {displayGrade} · {board} · {mediumOfLearning}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setEditingProfile(true)}
              className="shrink-0 px-2.5 py-1.5 bg-slate-50 hover:bg-[#796AEF]/10 text-slate-700 hover:text-[#796AEF] border border-slate-200/80 hover:border-[#796AEF]/30 rounded-xl transition-all cursor-pointer flex items-center gap-1 text-xs font-bold shadow-2xs group active:scale-95"
              title="Edit Profile Particulars"
            >
              <Edit3 className="w-3 h-3 text-slate-400 group-hover:text-[#796AEF] transition-colors" />
              <span>{t("editBtn") || "Edit"}</span>
            </button>
          </div>

          {/* Meta Badges Grid */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
            <div className="bg-slate-50/80 border border-slate-200/70 rounded-xl p-2 text-center">
              <span className="text-[10px] uppercase font-bold text-[#796AEF] tracking-wider block">
                {t("classLabel") || "Class"}
              </span>
              <span className="text-xs font-extrabold text-slate-900 block truncate mt-0.5">
                {displayGrade}
              </span>
            </div>

            <div className="bg-slate-50/80 border border-slate-200/70 rounded-xl p-2 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                {t("boardLabel") || "Board"}
              </span>
              <span className="text-xs font-extrabold text-slate-900 block truncate mt-0.5">
                {board}
              </span>
            </div>

            <div className="bg-slate-50/80 border border-slate-200/70 rounded-xl p-2 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                {t("mediumLabel") || "Medium"}
              </span>
              <span className="text-xs font-extrabold text-slate-900 block truncate mt-0.5">
                {mediumOfLearning}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
