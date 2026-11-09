import React from "react";
import { GraduationCap } from "lucide-react";

interface AdminStudentCurriculumSectionProps {
  grade: string;
  setGrade: (val: string) => void;
  board: string;
  setBoard: (val: string) => void;
  customBoard: string;
  setCustomBoard: (val: string) => void;
  subject: string;
  setSubject: (val: string) => void;
  mediumOfLearning: string;
  setMediumOfLearning: (val: string) => void;
  customMedium: string;
  setCustomMedium: (val: string) => void;
}

export const AdminStudentCurriculumSection: React.FC<AdminStudentCurriculumSectionProps> = ({
  grade,
  setGrade,
  board,
  setBoard,
  customBoard,
  setCustomBoard,
  subject,
  setSubject,
  mediumOfLearning,
  setMediumOfLearning,
  customMedium,
  setCustomMedium,
}) => {
  return (
    <div className="space-y-3 pt-2 border-t border-slate-100">
      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 uppercase tracking-wider">
        <GraduationCap className="w-3.5 h-3.5 text-[#796AEF]" />
        <span>Academic Curriculum</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Grade / Class</label>
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all cursor-pointer"
          >
            <optgroup label="Secondary Classes (6 - 10)">
              <option value="Class 10">Class 10 (Board Exam Mastery)</option>
              <option value="Class 9">Class 9 (Foundation)</option>
              <option value="Class 8">Class 8</option>
              <option value="Class 7">Class 7</option>
              <option value="Class 6">Class 6</option>
            </optgroup>
            <optgroup label="Senior Secondary &amp; Competitive">
              <option value="Class 11">Class 11 (Science PCM / PCB)</option>
              <option value="Class 12">Class 12 (Boards &amp; Entrance)</option>
              <option value="JEE">JEE (Main &amp; Advanced)</option>
              <option value="NEET">NEET UG (Medical Entrance)</option>
              <option value="Dropper / JEE / NEET">Dropper / Target Batch</option>
              <option value="Foundation / Olympiad">Foundation / Olympiad</option>
            </optgroup>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Educational Board</label>
          <select
            value={board}
            onChange={(e) => setBoard(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all cursor-pointer"
          >
            <optgroup label="National &amp; Central Boards">
              <option value="CBSE">CBSE Board</option>
              <option value="ICSE">ICSE / ISC Board</option>
              <option value="Foundation / Olympiad">Foundation / Olympiad</option>
            </optgroup>
            <optgroup label="State Educational Boards">
              <option value="UP Board">UP Board (Uttar Pradesh)</option>
              <option value="Bihar Board">Bihar Board (BSEB)</option>
              <option value="MP Board">MP Board (Madhya Pradesh)</option>
              <option value="Rajasthan Board">Rajasthan Board (RBSE)</option>
              <option value="Maharashtra Board">Maharashtra Board (MSBSHSE)</option>
              <option value="Jharkhand Board">Jharkhand Board (JAC)</option>
              <option value="West Bengal Board">West Bengal Board (WBBSE/WBCHSE)</option>
              <option value="Odisha Board">Odisha Board (CHSE/BSE)</option>
              <option value="Gujarat Board">Gujarat Board (GSEB)</option>
              <option value="Karnataka Board">Karnataka Board (KSEEB)</option>
              <option value="Tamil Nadu Board">Tamil Nadu State Board (TNBSE)</option>
              <option value="AP / Telangana Board">Andhra Pradesh &amp; Telangana Board</option>
              <option value="Other State Board">Other State Board</option>
              <option value="CUSTOM">✏️ Custom Board (Type Specific Name)...</option>
            </optgroup>
          </select>
          {board === "CUSTOM" && (
            <div className="mt-1.5 animate-in fade-in duration-150">
              <input
                type="text"
                value={customBoard}
                onChange={(e) => setCustomBoard(e.target.value)}
                placeholder="Enter exact Board name (e.g. Haryana Board)"
                className="w-full px-3 py-1.5 bg-white border border-indigo-300 rounded-lg text-xs font-medium text-slate-900 focus:outline-hidden focus:border-[#796AEF] transition-all"
              />
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Subject</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all cursor-pointer"
          >
            <option value="Science">Science (Physics, Chem, Bio)</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Biology">Biology</option>
            <option value="Social Science">Social Science (SST)</option>
            <option value="English">English Core</option>
            <option value="All Subjects">All Subjects (Full Syllabus)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Teaching Medium / Language</label>
          <select
            value={mediumOfLearning}
            onChange={(e) => setMediumOfLearning(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all cursor-pointer"
          >
            <option value="Hinglish">Hinglish (Recommended - Hindi + English)</option>
            <option value="English">English (Pure English Medium)</option>
            <option value="Hindi">Hindi (शुद्ध हिन्दी माध्यम)</option>
            <option value="Bengali">Bengali (বাংলা মাধ্যম)</option>
            <option value="Odisha">Odisha / Odia (ଓଡ଼ିଆ ମାଧ୍ୟମ)</option>
            <option value="Marathi">Marathi (मराठी माध्यम)</option>
            <option value="Gujarati">Gujarati (ગુજરાતી માધ્યમ)</option>
            <option value="Tamil">Tamil (தமிழ் ஊடகம்)</option>
            <option value="Telugu">Telugu (తెలుగు మాధ్యమం)</option>
            <option value="CUSTOM">✏️ Custom Language (Type Specific)...</option>
          </select>
          {mediumOfLearning === "CUSTOM" && (
            <div className="mt-1.5 animate-in fade-in duration-150">
              <input
                type="text"
                value={customMedium}
                onChange={(e) => setCustomMedium(e.target.value)}
                placeholder="Enter exact Language (e.g. Malayalam / Assamese)"
                className="w-full px-3 py-1.5 bg-white border border-indigo-300 rounded-lg text-xs font-medium text-slate-900 focus:outline-hidden focus:border-[#796AEF] transition-all"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
