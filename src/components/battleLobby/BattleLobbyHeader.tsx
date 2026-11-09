import React from "react";
import { Swords, Radio, X } from "lucide-react";
import { BattleRoomData } from "../../services/battleRoomService";
import { useLanguage } from "../../context/LanguageContext";

interface BattleLobbyHeaderProps {
  activeRoom: BattleRoomData;
  onClose: () => void;
}

export const BattleLobbyHeader: React.FC<BattleLobbyHeaderProps> = ({
  activeRoom,
  onClose,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-r from-[#796AEF] via-[#6858E0] to-[#1E293B] text-white px-5 py-3.5 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="p-2 rounded-xl bg-amber-400 text-[#1E293B] shrink-0 font-black shadow-xs">
          <Swords className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-mono font-black bg-emerald-500/20 border border-emerald-400/40 text-amber-300 px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
              <Radio className="w-2.5 h-2.5 text-emerald-400" />
              {t("liveSynchronizedQuiz") || "PRE-QUIZ LOBBY LIVE"}
            </span>
            <span className="text-[10px] text-indigo-100 font-mono">
              {activeRoom.scheduledTime}
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-black text-white tracking-tight truncate max-w-[260px] sm:max-w-none">
            {activeRoom.title}
          </h3>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="p-1.5 text-white/80 hover:text-white hover:bg-white/20 rounded-xl transition-all cursor-pointer shrink-0"
        title={t("closeBtn") || "Close Lobby"}
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};
