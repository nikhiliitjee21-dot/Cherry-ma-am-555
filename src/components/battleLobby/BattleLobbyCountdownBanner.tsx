import React from "react";
import { Timer } from "lucide-react";
import { BattleRoomData } from "../../services/battleRoomService";
import { formatBattleScheduledTime } from "../../utils/battleTimeFormatter";
import { useLanguage } from "../../context/LanguageContext";

interface BattleLobbyCountdownBannerProps {
  activeRoom: BattleRoomData;
  timeLeftSeconds: number | null;
  formatCountdown: (totalSecs: number | null) => string;
}

export const BattleLobbyCountdownBanner: React.FC<BattleLobbyCountdownBannerProps> = ({
  activeRoom,
  timeLeftSeconds,
  formatCountdown,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-r from-[#796AEF] via-[#6858E0] to-[#1E293B] rounded-2xl p-3.5 text-white shadow-sm flex items-center justify-between">
      <div className="space-y-0.5">
        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-200">
          <Timer className="w-3.5 h-3.5 text-amber-300" />
          <span>{activeRoom.isInstant ? (t("playInstantly") || "Instant Match Mode") : (t("scheduleLater") || "Battle Scheduled Countdown")}</span>
        </div>
        <p className="text-[11px] text-indigo-100/90">
          {activeRoom.isInstant 
            ? (t("lobbyOpensNow") || "Host can launch whenever players are ready.") 
            : `Scheduled for ${formatBattleScheduledTime(activeRoom)}`}
        </p>
      </div>

      {/* Countdown Badge */}
      <div className="bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-xl text-center shrink-0">
        <span className="text-[9px] font-mono uppercase text-indigo-200 block font-bold">
          {activeRoom.isInstant ? "STATUS" : "STARTS IN"}
        </span>
        <span className="text-lg sm:text-xl font-mono font-black text-amber-300 tracking-wider">
          {activeRoom.isInstant ? "READY" : formatCountdown(timeLeftSeconds)}
        </span>
      </div>
    </div>
  );
};

