import React from "react";
import { Key, LogOut, Sparkles } from "lucide-react";
import { StudentProfile } from "../../utils/studentProfileStore";

interface LearnerSettingsTabProps {
  profile: StudentProfile;
  setProfile: React.Dispatch<React.SetStateAction<StudentProfile>>;
  hasCustomKey: boolean;
  onOpenApiKeyModal: () => void;
  onSaveSettings: (profile: StudentProfile) => void;
  onSignOut?: () => void;
  onClose: () => void;
}

export const LearnerSettingsTab: React.FC<LearnerSettingsTabProps> = ({
  profile,
  setProfile,
  hasCustomKey,
  onOpenApiKeyModal,
  onSaveSettings,
  onSignOut,
  onClose,
}) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Student Name</label>
          <input
            type="text"
            value={profile.studentName}
            onChange={(e) => setProfile({ ...profile, studentName: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-indigo-600 font-medium"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Target Exam</label>
          <select
            value={profile.targetExam}
            onChange={(e) => setProfile({ ...profile, targetExam: e.target.value as any })}
            className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-indigo-600 font-medium cursor-pointer"
          >
            <option value="JEE">JEE Main & Advanced</option>
            <option value="NEET">NEET UG</option>
            <option value="CBSE Board">CBSE Board Exam</option>
            <option value="State Board">State Board Exam</option>
            <option value="Foundation">Class 8-10 Foundation</option>
          </select>
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Preferred Spoken Dialect</label>
          <select
            value={profile.preferredLanguage}
            onChange={(e) => setProfile({ ...profile, preferredLanguage: e.target.value as any })}
            className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-indigo-600 font-medium cursor-pointer"
          >
            <option value="Hinglish">Hinglish (Hindi + English Mix)</option>
            <option value="Tanglish">Tanglish (Tamil + English Mix)</option>
            <option value="Benglish">Benglish (Bengali + English Mix)</option>
            <option value="English">Indian English</option>
            <option value="Hindi">Pure Hindi</option>
          </select>
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Grade Level</label>
          <input
            type="text"
            value={profile.gradeLevel}
            onChange={(e) => setProfile({ ...profile, gradeLevel: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-indigo-600 font-medium"
          />
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-purple-50/80 border border-purple-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="p-2 rounded-lg bg-purple-100 text-purple-700 shrink-0 mt-0.5">
            <Key className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-slate-800 text-xs sm:text-sm">Personal Gemini API Key (BYOK)</h4>
              {hasCustomKey ? (
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  Active & Custom
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-medium">
                  Default Free Quota
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
              Use your own free Google AI Studio Gemini API Key for unlimited 1-on-1 teaching, quizzes, and simulation requests without quota limits.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenApiKeyModal}
          className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shrink-0 flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
        >
          <Key className="w-3.5 h-3.5" />
          <span>{hasCustomKey ? "Change API Key" : "Configure API Key"}</span>
        </button>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        {onSignOut ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              onSignOut();
            }}
            className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
          >
            <LogOut className="w-3.5 h-3.5 text-rose-500" />
            <span>Log Out</span>
          </button>
        ) : <div />}
        <button
          onClick={() => onSaveSettings(profile)}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer transition-all active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Save Preferences</span>
        </button>
      </div>
    </div>
  );
};
