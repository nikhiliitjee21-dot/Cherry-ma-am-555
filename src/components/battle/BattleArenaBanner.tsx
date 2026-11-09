import React from "react";
import { Swords, Flame } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export interface BattleArenaBannerProps {
  currentGrade?: string;
  currentSubject?: string;
}

export const BattleArenaBanner: React.FC<BattleArenaBannerProps> = ({
  currentGrade = "Class 10",
  currentSubject = "Mathematics",
}) => {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#796AEF] via-[#6858E0] to-[#1E293B] text-white p-4 sm:p-5 rounded-3xl border border-[#796AEF]/30 shadow-sm text-left">
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div className="space-y-1 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-[#1E293B] text-[9.5px] font-mono font-black uppercase px-2 py-0.5 rounded-md flex items-center gap-1 shadow-xs">
              <Swords className="w-3 h-3" /> {t("peerStudyArena") || "Peer Study Arena"}
            </span>
            <span className="text-[10px] text-indigo-100 font-mono font-bold">
              {currentGrade} • {currentSubject}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
            {t("challengeFriendsTitle") || "Challenge Friends on Your Uploaded Syllabus"}
          </h3>
          <p className="text-[11px] text-indigo-100/90 leading-relaxed">
            {t("challengeFriendsDesc") || "Create a private battle room, upload chapter notes or PDF to extract custom questions, and challenge classmates in real-time or scheduled multiplayer showdowns."}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 bg-white/10 backdrop-blur-xs p-2 rounded-2xl border border-white/10">
          <div className="p-2 rounded-xl bg-amber-400 text-[#1E293B] font-black text-xs shadow-xs">
            <Flame className="w-4 h-4 text-[#1E293B]" />
          </div>
          <div className="text-left pr-1">
            <div className="text-[10px] font-mono font-bold text-amber-300 uppercase">{t("fairPlayBadge") || "100% Fair Play"}</div>
            <div className="text-[10.5px] text-white font-bold">{t("liveSynchronizedQuiz") || "Live Synchronized Quiz"}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
