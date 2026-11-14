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
    <div className="relative overflow-hidden bg-gradient-to-r from-[#796AEF] via-[#6857DE] to-[#1E1B4B] text-white p-4 sm:p-5 rounded-3xl border border-[#796AEF]/30 shadow-sm text-left">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div className="space-y-1 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 text-white border border-white/30 backdrop-blur-xs text-[9.5px] font-mono font-black uppercase px-2.5 py-0.5 rounded-lg flex items-center gap-1.5 shadow-2xs">
              <Swords className="w-3 h-3 text-white" /> {t("peerStudyArena") || "Peer Study Arena"}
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

        <div className="flex items-center gap-2.5 shrink-0 bg-white/10 backdrop-blur-xs p-2.5 rounded-2xl border border-white/15">
          <div className="p-2 rounded-xl bg-white text-[#796AEF] font-black text-xs shadow-xs">
            <Flame className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div className="text-left pr-1">
            <div className="text-[10px] font-mono font-bold text-white/90 uppercase">{t("fairPlayBadge") || "100% Fair Play"}</div>
            <div className="text-[10.5px] text-white font-bold">{t("liveSynchronizedQuiz") || "Live Synchronized Quiz"}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
